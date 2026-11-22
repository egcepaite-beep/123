#!/usr/bin/env python3
"""Rank past offers / banner creatives from a performance CSV. Stdlib only.

Subcommands
  offers     Rank offers (or campaigns) inside a past-season window.
  creatives  Rank banners/ads by CTR/CVR with confidence (Wilson lower bound),
             and flag statistically meaningful winners.
  samplesize How many impressions per variant an A/B test needs.

Column names are matched case-insensitively with common aliases, e.g.
offer|campaign|name, date|day, spend|cost, impressions|impr, clicks,
orders|conversions|purchases, revenue|sales|value, channel|source, creative|banner|ad.

Examples
  analyze.py offers  data.csv --from 2025-11-20 --to 2025-12-02
  analyze.py offers  data.csv --season 11-20:12-02 --year 2025 --by offer,channel
  analyze.py creatives banners.csv --min-impressions 2000
  analyze.py samplesize --baseline 0.012 --lift 0.20
"""
import argparse
import csv
import json
import math
import sys
from collections import defaultdict
from datetime import date, datetime

ALIASES = {
    "offer": ["offer", "campaign", "campaign_name", "name", "promo"],
    "channel": ["channel", "source", "platform", "medium"],
    "creative": ["creative", "banner", "ad", "ad_name", "creative_name"],
    "date": ["date", "day", "start_date"],
    "spend": ["spend", "cost", "amount_spent"],
    "impressions": ["impressions", "impr", "views", "reach"],
    "clicks": ["clicks", "link_clicks"],
    "orders": ["orders", "conversions", "purchases", "results", "sales_count"],
    "revenue": ["revenue", "sales", "value", "purchase_value", "conversion_value"],
}


def num(x):
    if x is None:
        return 0.0
    s = str(x).strip().replace(" ", "").replace(" ", "")
    if not s:
        return 0.0
    # tolerate "1.234,56" and "1,234.56" and "12,5"
    if "," in s and "." in s:
        s = s.replace(",", "") if s.rfind(".") > s.rfind(",") else s.replace(".", "").replace(",", ".")
    elif "," in s:
        s = s.replace(",", ".")
    s = s.strip("€$%")
    try:
        return float(s)
    except ValueError:
        return 0.0


def parse_date(x):
    for fmt in ("%Y-%m-%d", "%Y/%m/%d", "%d.%m.%Y", "%m/%d/%Y", "%d/%m/%Y"):
        try:
            return datetime.strptime(str(x).strip()[:10], fmt).date()
        except ValueError:
            pass
    return None


def load(path):
    with open(path, newline="", encoding="utf-8-sig") as f:
        sample = f.read(4096)
        f.seek(0)
        try:
            dialect = csv.Sniffer().sniff(sample, delimiters=",;\t")
        except csv.Error:
            dialect = csv.excel
        rd = csv.DictReader(f, dialect=dialect)
        header = {h.strip().lower(): h for h in rd.fieldnames or []}
        cmap = {}
        for key, names in ALIASES.items():
            for n in names:
                if n in header:
                    cmap[key] = header[n]
                    break
        rows = []
        for r in rd:
            rec = {k: (r[v] if v in r else None) for k, v in cmap.items()}
            rows.append(rec)
    return rows, cmap


def metrics(a):
    imp, clk, ordr, rev, sp = a["impressions"], a["clicks"], a["orders"], a["revenue"], a["spend"]
    return {
        "spend": round(sp, 2), "revenue": round(rev, 2), "orders": int(ordr),
        "impressions": int(imp), "clicks": int(clk),
        "ctr_%": round(100 * clk / imp, 2) if imp else None,
        "cvr_%": round(100 * ordr / clk, 2) if clk else None,
        "aov": round(rev / ordr, 2) if ordr else None,
        "roas": round(rev / sp, 2) if sp else None,
        "cpa": round(sp / ordr, 2) if ordr else None,
        "profit_proxy": round(rev - sp, 2),
    }


def wilson_lower(k, n, z=1.96):
    if n == 0:
        return 0.0
    p = k / n
    d = 1 + z * z / n
    c = p + z * z / (2 * n)
    m = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))
    return (c - m) / d


def two_prop_p(k1, n1, k2, n2):
    if min(n1, n2) == 0:
        return 1.0
    p = (k1 + k2) / (n1 + n2)
    se = math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2)) or 1e-9
    z = abs(k1 / n1 - k2 / n2) / se
    return math.erfc(z / math.sqrt(2))


def aggregate(rows, keys, d_from=None, d_to=None):
    agg = defaultdict(lambda: defaultdict(float))
    for r in rows:
        if d_from or d_to:
            d = parse_date(r.get("date"))
            if d is None or (d_from and d < d_from) or (d_to and d > d_to):
                continue
        k = tuple((r.get(c) or "—").strip() for c in keys)
        for f in ("spend", "impressions", "clicks", "orders", "revenue"):
            agg[k][f] += num(r.get(f))
    return agg


def cmd_offers(a):
    rows, cmap = load(a.csv)
    keys = [k.strip() for k in a.by.split(",")]
    missing = [k for k in keys if k not in cmap]
    if missing:
        sys.exit(f"Missing column(s) {missing}. Found: {sorted(cmap)}")
    if a.season:
        s, e = a.season.split(":")
        y = a.year or date.today().year - 1
        d_from = date(y, int(s[:2]), int(s[3:]))
        d_to = date(y, int(e[:2]), int(e[3:]))
    else:
        d_from = parse_date(a.date_from) if a.date_from else None
        d_to = parse_date(a.date_to) if a.date_to else None
    agg = aggregate(rows, keys, d_from, d_to)
    if not agg:
        sys.exit("No rows in that window. Check dates / --season / --year.")
    tot_sp = sum(v["spend"] for v in agg.values())
    tot_rev = sum(v["revenue"] for v in agg.values())
    prior_roas = tot_rev / tot_sp if tot_sp else 0
    out = []
    for k, v in agg.items():
        m = metrics(v)
        m["key"] = " | ".join(k)
        # shrink ROAS toward the window average so low-spend flukes don't win
        w = v["spend"] / (v["spend"] + a.shrink_spend) if a.shrink_spend else 1
        m["adj_roas"] = round(w * (v["revenue"] / v["spend"] if v["spend"] else 0) + (1 - w) * prior_roas, 2)
        m["confidence"] = "high" if v["orders"] >= 30 else "medium" if v["orders"] >= 10 else "low"
        m["revenue_share_%"] = round(100 * v["revenue"] / tot_rev, 1) if tot_rev else None
        out.append(m)
    out.sort(key=lambda m: (m["adj_roas"], m["revenue"]), reverse=True)
    out = out[: a.top]
    if a.json:
        print(json.dumps({"window": [str(d_from), str(d_to)], "baseline_roas": round(prior_roas, 2), "rows": out}, indent=2))
        return
    print(f"Window: {d_from or 'start'} → {d_to or 'end'}   baseline ROAS {prior_roas:.2f}   total revenue {tot_rev:,.0f}\n")
    hdr = ["key", "revenue", "spend", "orders", "aov", "roas", "adj_roas", "ctr_%", "cvr_%", "cpa", "revenue_share_%", "confidence"]
    print(" | ".join(hdr))
    for m in out:
        print(" | ".join(str(m[h]) for h in hdr))


def cmd_creatives(a):
    rows, cmap = load(a.csv)
    if "creative" not in cmap:
        sys.exit(f"Need a creative/banner/ad column. Found: {sorted(cmap)}")
    agg = aggregate(rows, ["creative"])
    items = []
    for (name,), v in agg.items():
        if v["impressions"] < a.min_impressions:
            continue
        items.append({
            "creative": name, "impressions": int(v["impressions"]), "clicks": int(v["clicks"]),
            "orders": int(v["orders"]),
            "ctr_%": round(100 * v["clicks"] / v["impressions"], 3),
            "ctr_lower_95_%": round(100 * wilson_lower(v["clicks"], v["impressions"]), 3),
            "cvr_%": round(100 * v["orders"] / v["clicks"], 2) if v["clicks"] else None,
            "_k": v["clicks"], "_n": v["impressions"],
        })
    if not items:
        sys.exit("No creative met --min-impressions.")
    items.sort(key=lambda i: i["ctr_lower_95_%"], reverse=True)
    best = items[0]
    for i in items:
        p = two_prop_p(best["_k"], best["_n"], i["_k"], i["_n"]) if i is not best else None
        i["vs_best_p"] = None if p is None else round(p, 4)
        i["verdict"] = "WINNER (vs field)" if p is None else ("clearly worse" if p < 0.05 else "indistinguishable from best")
    for i in items:
        del i["_k"], i["_n"]
    print(json.dumps(items, indent=2, ensure_ascii=False) if a.json else "\n".join(
        f"{i['creative']}: CTR {i['ctr_%']}% (≥{i['ctr_lower_95_%']}%), CVR {i['cvr_%']}%, p={i['vs_best_p']} → {i['verdict']}" for i in items))


def cmd_samplesize(a):
    p1, p2 = a.baseline, a.baseline * (1 + a.lift)
    za, zb = 1.96, 0.8416  # alpha .05 two-sided, power 80%
    pb = (p1 + p2) / 2
    n = ((za * math.sqrt(2 * pb * (1 - pb)) + zb * math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2) / (p1 - p2) ** 2
    n = math.ceil(n)
    print(f"Per variant: {n:,} impressions (baseline {p1:.2%} → {p2:.2%}, 95% conf, 80% power)")
    if a.daily:
        print(f"At {a.daily:,} impressions/day/variant ≈ {math.ceil(n / a.daily)} days")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    o = sub.add_parser("offers")
    o.add_argument("csv")
    o.add_argument("--from", dest="date_from")
    o.add_argument("--to", dest="date_to")
    o.add_argument("--season", help="MM-DD:MM-DD, e.g. 11-20:12-02")
    o.add_argument("--year", type=int, help="year for --season (default: last year)")
    o.add_argument("--by", default="offer", help="comma list: offer,channel,creative")
    o.add_argument("--top", type=int, default=15)
    o.add_argument("--shrink-spend", type=float, default=200.0,
                   help="spend at which an offer's own ROAS gets 50%% weight vs the window average")
    o.add_argument("--json", action="store_true")
    o.set_defaults(fn=cmd_offers)
    c = sub.add_parser("creatives")
    c.add_argument("csv")
    c.add_argument("--min-impressions", type=int, default=1000)
    c.add_argument("--json", action="store_true")
    c.set_defaults(fn=cmd_creatives)
    s = sub.add_parser("samplesize")
    s.add_argument("--baseline", type=float, required=True, help="e.g. 0.012 for 1.2%% CTR")
    s.add_argument("--lift", type=float, default=0.2, help="relative lift to detect, 0.2 = +20%%")
    s.add_argument("--daily", type=int, help="impressions per day per variant")
    s.set_defaults(fn=cmd_samplesize)
    a = ap.parse_args()
    a.fn(a)


if __name__ == "__main__":
    main()
