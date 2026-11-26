#!/usr/bin/env python3
"""From 0 to Brand: asmeninio prekės ženklo turinio sistema (prototipas).

Viskas yra failai aplanke. Šis įrankis juos tikrina, keičia būsenas, daro
savaitinę peržiūrą ir sugeneruoja valdymo skydelį (dashboard/index.html).
Kūrybą (hook'us, tekstus, taisymus) atlieka Claude pokalbyje, kuris skaito
CLAUDE.md ir brand/ aplanką.

Komandos:
  python3 marketer.py setup              vedlys (išsaugo progresą): brief, balsas, dizainas, įkvėpimas
  python3 marketer.py new-month [YYYY-MM]  mėnesio planas (3 įrašai per savaitę, Instagram)
  python3 marketer.py export-plan [YYYY-MM] [--all]  CSV su patvirtintais įrašais (output/)
  python3 marketer.py build              sugeneruoja dashboard/index.html
  python3 marketer.py check              patikrina laiškus ir tekstus pagal balso taisykles
  python3 marketer.py status ID BŪSENA   keičia vieneto būseną (patvirtinimo vartai)
  python3 marketer.py new-week [YYYY-Www]  sukuria tuščią savaitės planą iš kampanijų fazių
  python3 marketer.py review [YYYY-Www]  savaitinė peržiūra pagal metrics/*.csv
  python3 marketer.py rule "tekstas"     prideda taisyklę į brand/rules.md
  python3 marketer.py lesson "tekstas"   prideda pamoką į brand/lessons.md
  python3 marketer.py serve [PORT]       paleidžia studiją (http://127.0.0.1:8765)
  python3 marketer.py export-carousel ID eksportuoja karuselę į PNG (output/ID/)
"""
import argparse
import csv
import datetime as dt
import html
import json
import re
import statistics
import sys
from pathlib import Path

from i18n import t, status_label, type_label, day_names, get_lang, get_content_lang, LANGS

ROOT = Path(__file__).resolve().parent
BRAND = ROOT / "brand"
DATA = ROOT / "data"
PLAN = DATA / "plan"
METRICS = ROOT / "metrics"
REVIEWS = ROOT / "reviews"
DASH = ROOT / "dashboard"

STATUSES = ["idea", "making", "needs_ok", "scheduled", "posted"]


# ---------- įkėlimas ----------

def load_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def save_json(path, obj):
    Path(path).write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def campaigns():
    return load_json(DATA / "campaigns.json")["campaigns"]


def voice():
    return load_json(BRAND / "voice.json")


def plan_files():
    return sorted(PLAN.glob("*.json"))


def current_week():
    y, w, _ = dt.date.today().isocalendar()
    return f"{y}-W{w:02d}"


def week_monday(week):
    y, w = week.split("-W")
    return dt.date.fromisocalendar(int(y), int(w), 1)


def parse_email(path):
    text = Path(path).read_text(encoding="utf-8")
    m = re.match(r"---\n(.*?)\n---\n(.*)", text, re.S)
    if not m:
        return {}, text
    meta = {}
    for line in m.group(1).split("\n"):
        if ":" in line:
            k, v = line.split(":", 1)
            meta[k.strip()] = v.strip()
    return meta, m.group(2).strip()


# ---------- tikrinimai ----------

def check_text(label, text, v):
    issues = []
    for ch in v["banned_chars"]:
        if ch in text:
            issues.append(t("banned_char", label=label, ch=ch))
    low = text.lower()
    phrases = v["banned_phrases"]
    if isinstance(phrases, dict):
        phrases = phrases.get(get_content_lang(), [])
    for ph in phrases:
        if ph.lower() in low:
            issues.append(t("banned_phrase", label=label, ph=ph))
    for s in re.split(r"(?<=[.!?])\s+", text):
        n = len(s.split())
        if n > v["max_sentence_words"]:
            issues.append(t("long_sentence", label=label, n=n, s=s[:40]))
    return issues


def check_email(path, v):
    issues = []
    rel = str(Path(path).relative_to(ROOT))
    meta, body = parse_email(path)
    e = v["email"]
    for key in ("subject", "preview", "send"):
        if not meta.get(key):
            issues.append(t("email_field", label=rel, key=key))
    if len(meta.get("subject", "")) > e["subject_max"]:
        issues.append(t("subject_long", label=rel, n=e["subject_max"]))
    if len(meta.get("preview", "")) > e["preview_max"]:
        issues.append(t("preview_long", label=rel, n=e["preview_max"]))
    words = len(body.split())
    if not e["words_min"] <= words <= e["words_max"]:
        issues.append(t("words_range", label=rel, n=words, lo=e["words_min"], hi=e["words_max"]))
    if meta.get("send"):
        try:
            dt.datetime.strptime(meta["send"], "%Y-%m-%d %H:%M")
        except ValueError:
            issues.append(t("send_format", label=rel))
    issues += check_text(rel, meta.get("subject", "") + ". " + body, v)
    return issues


EMOJI_RE = re.compile("[\U0001F300-\U0001FAFF☀-➿]")
URL_RE = re.compile(r"https?://|www\.", re.I)


def check_hook(label, hook, v):
    """Hook'o taisyklės (brand/voice.json, skills/hooks-and-captions): ilgis ir nuotrupų eilutė."""
    h = v["hook"]
    issues = []
    n = len(hook.split())
    if not h["words_min"] <= n <= h["words_max"]:
        issues.append(t("hook_words", label=label, n=n, lo=h["words_min"], hi=h["words_max"]))
    run = 0
    for s in re.split(r"(?<=[.!?])\s+", hook.strip()):
        run = run + 1 if s and len(s.split()) <= h["fragment_words"] else 0
        if run >= h["max_fragment_run"]:
            issues.append(t("hook_fragments", label=label))
            break
    return issues


def check_caption(it, v):
    """content/captions/ID.md: caption, po `---dm---` automatinė žinutė su mygtuku."""
    f = ROOT / "content" / "captions" / f"{it['id']}.md"
    label = f"{it['id']} caption"
    if not f.exists():
        return [t("cap_missing", label=label, id=it["id"])] if it["type"] in ("reel", "carousel") else []
    text = f.read_text(encoding="utf-8")
    cap, _, dm = text.partition("---dm---")
    cap, c = cap.strip(), v["caption"]
    issues = check_text(label, cap, v)
    if len(cap) > c["max_chars"]:
        issues.append(t("cap_chars", label=label, n=len(cap), max=c["max_chars"]))
    if URL_RE.search(cap):
        issues.append(t("cap_url", label=label))
    if len(re.findall(r"#\w+", cap)) > c["max_hashtags"]:
        issues.append(t("cap_hashtags", label=label))
    if len(EMOJI_RE.findall(cap)) > c["max_emoji"] or EMOJI_RE.search(cap.split("\n")[0]):
        issues.append(t("cap_emoji", label=label, max=c["max_emoji"]))
    word = it.get("comment_word", "")
    if word and len(re.findall(rf"\b{re.escape(word)}\b", cap)) != 1:
        issues.append(t("cap_word", label=label, word=word))
    if dm.strip():
        is_btn = lambda l: l.lower().startswith(("mygtukas:", "button:"))
        body = [l for l in dm.strip().splitlines() if not is_btn(l)]
        if URL_RE.search("\n".join(body)):
            issues.append(t("dm_url", label=label))
        if not any(is_btn(l) for l in dm.splitlines()):
            issues.append(t("dm_button", label=label))
    return issues


def all_issues():
    v = voice()
    issues = []
    for p in sorted((ROOT / "emails").rglob("*.md")):
        issues += check_email(p, v)
    for pf in plan_files():
        for it in load_json(pf)["items"]:
            if it["status"] in ("needs_ok", "scheduled") and not it.get("hook"):
                issues.append(t("no_hook", id=it["id"], status=it["status"]))
            issues += check_text(it["id"], it.get("hook", ""), v)
            if it.get("hook") and it["type"] != "email":
                issues += check_hook(it["id"], it["hook"], v)
            if it["status"] in ("needs_ok", "scheduled"):
                issues += check_caption(it, v)
            if it.get("file") and not (ROOT / it["file"]).exists():
                issues.append(t("missing_file", id=it["id"], file=it["file"]))
    return issues


# ---------- komandos ----------

def cmd_check(_):
    issues = all_issues()
    for i in issues:
        print("•", i)
    print("\n" + t("check_found", n=len(issues)) if issues else t("check_ok"))
    return 1 if issues else 0


def cmd_status(a):
    if a.state not in STATUSES:
        sys.exit(t("status_bad", list=", ".join(STATUSES)))
    for pf in plan_files():
        d = load_json(pf)
        for it in d["items"]:
            if it["id"] == a.id:
                if a.state in ("scheduled", "posted") and it["status"] not in ("needs_ok", "scheduled", "posted"):
                    sys.exit(t("status_gate"))
                it["status"] = a.state
                save_json(pf, d)
                print(f"{a.id}: {status_label(a.state)}")
                return 0
    sys.exit(t("item_missing", id=a.id))


def append_md(path, line):
    with open(path, "a", encoding="utf-8") as f:
        f.write(f"- {line}\n")


def cmd_rule(a):
    append_md(BRAND / "rules.md", a.text)
    print(t("rule_saved"))


def cmd_lesson(a):
    append_md(BRAND / "lessons.md", f"{dt.date.today()}: {a.text}")
    print(t("lesson_saved"))


RHYTHMS = {
    "full": {0: "reel", 1: "story", 2: "reel", 3: "carousel", 4: "reel", 5: "story", 6: "email"},
    "ig": {0: "reel", 2: "carousel", 4: "story"},
}


def make_week(week, rhythm):
    """Sukuria tuščią savaitės planą. Kampanija be fazių laikoma nuolatine (evergreen)."""
    monday = week_monday(week)
    items, n = [], 1
    for c in campaigns():
        phase = None
        if not c["phases"]:
            phase = "evergreen"
        for off in range(7):
            day = monday + dt.timedelta(days=off)
            for ph in c["phases"]:
                if ph["start"] <= str(day) <= ph["end"]:
                    phase = ph["name"]
        if phase is None:
            continue
        pillars = [p["id"] for p in c["pillars"]]
        for off, typ in RHYTHMS[rhythm].items():
            day = monday + dt.timedelta(days=off)
            items.append({"id": f"{week[-3:].lower()}-{n:02d}", "day": str(day), "time": "18:00",
                          "type": typ, "campaign": c["id"], "pillar": pillars[(n - 1) % len(pillars)],
                          "hook": "", "comment_word": "", "status": "idea", "phase": phase})
            n += 1
    save_json(PLAN / f"{week}.json", {"week": week, "items": items})
    return len(items)


def cmd_new_week(a):
    week = a.week or current_week()
    target = PLAN / f"{week}.json"
    if target.exists():
        sys.exit(t("week_exists", name=target.name))
    n = make_week(week, a.rhythm)
    print(t("week_created", path=target.relative_to(ROOT), n=n))
    print(t("week_hint"))


def cmd_new_month(a):
    if a.month:
        y, m = map(int, a.month.split("-"))
    else:
        nxt = dt.date.today().replace(day=28) + dt.timedelta(days=4)
        y, m = nxt.year, nxt.month
    month = f"{y}-{m:02d}"
    d, weeks = dt.date(y, m, 1), []
    while d.month == m:
        if d.weekday() == 0:
            iso = d.isocalendar()
            weeks.append(f"{iso[0]}-W{iso[1]:02d}")
        d += dt.timedelta(days=1)
    made = posts = 0
    for w in weeks:
        if (PLAN / f"{w}.json").exists():
            print(t("nm_skip", week=w))
            continue
        posts += make_week(w, a.rhythm)
        made += 1
    print(t("nm_created", month=month, weeks=made, posts=posts))
    print(t("nm_hint"))


def caption_text(item_id):
    f = ROOT / "content" / "captions" / f"{item_id}.md"
    return f.read_text(encoding="utf-8").partition("---dm---")[0].strip() if f.exists() else ""


def cmd_export_plan(a):
    month = a.month or dt.date.today().strftime("%Y-%m")
    rows = []
    for pf in plan_files():
        for it in load_json(pf)["items"]:
            if it["day"].startswith(month) and (a.all or it["status"] == "scheduled"):
                rows.append({"date": it["day"], "time": it.get("time", ""), "type": it["type"], "campaign": it["campaign"],
                             "pillar": it["pillar"], "hook": it.get("hook", ""), "caption": caption_text(it["id"]),
                             "comment_word": it.get("comment_word", ""), "status": it["status"], "id": it["id"]})
    if not rows:
        print(t("ex_none", month=month))
        return 1
    rows.sort(key=lambda r: (r["date"], r["time"]))
    out = ROOT / "output" / f"plan-{month}.csv"
    out.parent.mkdir(exist_ok=True)
    with out.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]))
        w.writeheader()
        w.writerows(rows)
    print(t("ex_done", n=len(rows), path=out.relative_to(ROOT)))


def score(row):
    g = lambda k: float(row.get(k) or 0)
    return g("views") + 5 * g("saves") + 10 * g("replies") + 20 * g("clicks")


def cmd_review(a):
    week = a.week or max(p.stem for p in METRICS.glob("*.csv"))
    mfile = METRICS / f"{week}.csv"
    if not mfile.exists():
        sys.exit(t("no_metrics", path=mfile.relative_to(ROOT)))
    rows = {r["id"]: r for r in csv.DictReader(mfile.open(encoding="utf-8"))}
    plan = {}
    pf = PLAN / f"{week}.json"
    if pf.exists():
        plan = {i["id"]: i for i in load_json(pf)["items"]}
    scored = [(i, score(r)) for i, r in rows.items()]
    if len(scored) < 2:
        sys.exit(t("too_little"))
    med = statistics.median(s for _, s in scored)
    lines = [t("rev_title", week=week), "", t("rev_threshold", med=med), "",
             t("rev_head"), "|---|---|---|---|---|"]
    by_pillar, by_type = {}, {}
    for i, sc in sorted(scored, key=lambda x: -x[1]):
        it = plan.get(i, {})
        ok = sc >= med
        lines.append(f"| {i}: {it.get('hook', '')[:40]} | {it.get('type', '?')} | {it.get('pillar', '?')} | {sc:.0f} | {t('rev_worked') if ok else t('rev_didnt')} |")
        by_pillar.setdefault(it.get("pillar", "?"), []).append(ok)
        by_type.setdefault(it.get("type", "?"), []).append(ok)
    lines += ["", t("rev_lessons"), ""]
    sug = []
    for kind, d in ((t("rev_pillar"), by_pillar), (t("rev_format"), by_type)):
        for k, oks in d.items():
            if all(oks):
                sug.append(t("rev_more", kind=kind, k=k))
            elif not any(oks):
                sug.append(t("rev_less", kind=kind, k=k))
    lines += [f"- {x}" for x in sug] or [f"- {t('rev_none')}"]
    lines += ["", t("rev_save")]
    out = REVIEWS / f"{week}.md"
    out.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    print("\n" + t("rev_written", path=out.relative_to(ROOT)))


def ask(q, default=""):
    suffix = f" [{default}]" if default else ""
    ans = input(f"{q}{suffix}: ").strip()
    return ans or default


SETUP_STEPS = ["business", "audience", "offer", "action", "comment_word", "accounts", "tone",
               "voice_samples", "fonts", "colors", "photos", "admired", "content_language"]
SETUP_DEFAULTS = {"fonts": "Georgia, Inter", "colors": "#1d1a17, #ffffff", "photos": "photos",
                  "tone": "plain, warm, direct", "content_language": "en"}
SETUP_FILE = DATA / "setup.json"


def setup_answers():
    return load_json(SETUP_FILE)["answers"] if SETUP_FILE.exists() else {}


def save_setup(ans):
    save_json(SETUP_FILE, {"answers": ans})


def split_list(v):
    return [x.strip() for x in re.split(r"[,\n]", v) if x.strip()]


def finalize_setup(ans):
    lang = ans.get("content_language", "en")
    lang = lang if lang in LANGS else "en"
    ans = dict(ans, content_language=lang)
    (BRAND / "brief.md").write_text(t("su_brief", **ans), encoding="utf-8")
    quotes = "\n".join(f"> {l}" for l in ans.get("voice_samples", "").splitlines() if l.strip()) or "> -"
    (BRAND / "voice.md").write_text(t("su_voice", **dict(ans, voice_samples=quotes)), encoding="utf-8")
    save_json(BRAND / "design.json", {"fonts": split_list(ans.get("fonts", "")), "colors": split_list(ans.get("colors", "")),
                                      "photos_folder": ans.get("photos", "photos")})
    handles = [h if h.startswith("@") else "@" + h for h in split_list(ans.get("admired", ""))]
    (BRAND / "inspiration.md").write_text(t("su_inspo") + "\n".join(f"- {h}" for h in handles) + "\n", encoding="utf-8")
    (ROOT / "settings.json").write_text(json.dumps(
        {"ui_language": get_lang(), "content_language": lang, "accounts": split_list(ans.get("accounts", ""))}, indent=2) + "\n", encoding="utf-8")
    print(t("su_done"))
    print(t("su_next"))


def cmd_setup(a):
    if a.reset:
        SETUP_FILE.unlink(missing_ok=True)
        print(t("su_reset"))
        return 0
    ans = setup_answers()
    for kv in a.set or []:
        key, _, val = kv.partition("=")
        if key not in SETUP_STEPS:
            sys.exit(t("su_unknown", key=key, keys=", ".join(SETUP_STEPS)))
        ans[key] = "" if val.strip() == "-" else val.strip()
        save_setup(ans)
        print(t("su_saved", key=key))
    missing = [k for k in SETUP_STEPS if k not in ans]
    interactive = not a.set and not a.status and sys.stdin.isatty()
    if interactive and missing:
        print(t("su_intro"))
        for k in missing:
            n = SETUP_STEPS.index(k) + 1
            val = ask(t("su_step", n=n, total=len(SETUP_STEPS)) + t(f"su_q_{k}"), SETUP_DEFAULTS.get(k, ""))
            ans[k] = "" if val == "-" else val
            save_setup(ans)
        missing = []
    if missing:
        print(t("su_status", n=len(ans), total=len(SETUP_STEPS), missing=", ".join(missing)))
        return 0
    if not a.status:
        finalize_setup(ans)
    else:
        print(t("su_status", n=len(ans), total=len(SETUP_STEPS), missing="-"))


# ---------- skydelis ----------

CSS = """
:root{--bg:#f6f2ea;--card:#fffdf8;--ink:#1c1a17;--mut:#6b655c;--line:#e3dccd;--ok:#2e8b57;--warn:#d9a21b;--bad:#c0392b;--acc:#2f5bff}
@media(prefers-color-scheme:dark){:root{--bg:#161512;--card:#1f1d19;--ink:#f1ece2;--mut:#a49d90;--line:#34312b}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,sans-serif}
.wrap{max-width:1200px;margin:0 auto;padding:20px 16px}
h1{font:600 28px/1.2 Georgia,serif;margin:0 0 4px}h1 em{font-style:italic}.sub{color:var(--mut);margin:0 0 18px}
nav{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:18px}
nav button{border:1px solid var(--line);background:var(--card);color:var(--ink);padding:8px 14px;border-radius:999px;cursor:pointer;font:inherit}
nav button.on{background:var(--ink);color:var(--bg)}
section{display:none}section.on{display:block}
.steps{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}
.step{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 14px;min-width:120px}
.step b{display:block;font-size:22px}
.grid{display:grid;grid-template-columns:repeat(7,minmax(130px,1fr));gap:8px;overflow-x:auto}
.day{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px;min-height:120px}
.day h4{margin:0 0 6px;font-size:13px;color:var(--mut)}
.item{border-left:4px solid var(--c);background:var(--bg);border-radius:8px;padding:6px 8px;margin-bottom:6px;font-size:13px}
.item small{color:var(--mut);display:block}
.chip{display:block;width:max-content;font-size:11px;padding:1px 8px;border-radius:999px;color:#fff;margin-top:3px}
.s-idea{background:#8a8478}.s-making{background:var(--warn)}.s-needs_ok{background:var(--bad)}.s-scheduled{background:var(--acc)}.s-posted{background:var(--ok)}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px;margin-bottom:12px}
.bar{height:8px;background:var(--line);border-radius:4px;overflow:hidden}.bar i{display:block;height:100%;background:var(--acc)}
table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:6px 8px;border-bottom:1px solid var(--line);font-size:14px}
.issue{color:var(--bad)}.good{color:var(--ok)}ul{padding-left:18px}
.big{font:600 34px/1 Georgia,serif}
.dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:4px}
.mini{font-size:12px;padding:4px 6px;margin-bottom:4px}
.month td{vertical-align:top;border:1px solid var(--line);min-width:110px}
@media(max-width:700px){.grid{grid-template-columns:repeat(7,150px)}}
"""

JS = """document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
document.querySelectorAll('nav button,section').forEach(e=>e.classList.remove('on'));
b.classList.add('on');document.getElementById(b.dataset.t).classList.add('on')});
document.querySelector('nav button').click();"""


def e(s):
    return html.escape(str(s))


def short(text, n=34):
    return text if len(text) <= n else text[:n].rsplit(" ", 1)[0] + "…"


def md_list(path):
    if not path.exists():
        return []
    return [l[2:].strip() for l in path.read_text(encoding="utf-8").splitlines() if l.startswith("- ")]


def cmd_build(_):
    DASH.mkdir(exist_ok=True)
    camps = {c["id"]: c for c in campaigns()}
    plans = [load_json(p) for p in plan_files()]
    week = current_week()
    cur = next((p for p in plans if p["week"] == week), plans[-1] if plans else {"week": week, "items": []})
    items = cur["items"]
    counts = {s: sum(1 for i in items if i["status"] == s) for s in STATUSES}
    all_items_all = [i for p in plans for i in p["items"]]

    # savaitė
    steps = "".join(f'<div class="step"><b>{counts[s]}</b>{e(status_label(s))}</div>' for s in STATUSES)
    monday = week_monday(cur["week"]) if items or plans else dt.date.today()
    cols = []
    for off in range(7):
        d = monday + dt.timedelta(days=off)
        cards = []
        for it in sorted((i for i in items if i["day"] == str(d)), key=lambda x: x.get("time", "")):
            c = camps.get(it["campaign"], {})
            cards.append(
                f'<div class="item" style="--c:{e(c.get("color", "#888"))}"><b>{e(type_label(it["type"]))}</b> {e(it.get("time", ""))}'
                f'<br>{e(it.get("hook") or t("d_nohook"))}'
                f'{"<small>" + t("d_word") + ": " + e(it["comment_word"]) + "</small>" if it.get("comment_word") else ""}'
                f'<span class="chip s-{e(it["status"])}">{e(status_label(it["status"]))}</span></div>')
        cols.append(f'<div class="day"><h4>{day_names()[off]} {d.strftime("%m-%d")}</h4>{"".join(cards)}</div>')
    week_html = f'<div class="steps">{steps}</div><div class="grid">{"".join(cols)}</div>'
    needs = [i for i in items if i["status"] == "needs_ok"]
    if needs:
        week_html += '<div class="card"><b>' + t("d_needs") + '</b><ul>' + "".join(
            f'<li>{e(i["id"])}: {e(i["hook"])} <code>python3 marketer.py status {e(i["id"])} scheduled</code></li>' for i in needs) + "</ul></div>"

    # mėnuo
    mkey = str(monday)[:7]
    rows_by_monday = {}
    for it in all_items_all:
        if it["day"].startswith(mkey):
            d = dt.date.fromisoformat(it["day"])
            rows_by_monday.setdefault(d - dt.timedelta(days=d.weekday()), []).append(it)
    mrows = ""
    for mon in sorted(rows_by_monday):
        cells = ""
        for off in range(7):
            d = mon + dt.timedelta(days=off)
            cell = "".join(
                f'<div class="item mini" style="--c:{e(camps.get(i["campaign"], {}).get("color", "#888"))}">'
                f'<span class="dot s-{e(i["status"])}"></span><b>{e(type_label(i["type"]))}</b><br>{e(short(i.get("hook") or ""))}</div>'
                for i in sorted(rows_by_monday[mon], key=lambda x: x.get("time", "")) if i["day"] == str(d))
            cells += f"<td>{'<small>' + d.strftime('%m-%d') + '</small>' if cell or d.month == monday.month else ''}{cell}</td>"
        mrows += f"<tr>{cells}</tr>"
    month_html = (f'<div class="card"><h3>{mkey}</h3><table class="month"><tr>' + "".join(f"<th>{e(n)}</th>" for n in day_names())
                  + f"</tr>{mrows}</table></div>")

    # kampanijos
    all_items = all_items_all
    camp_html = []
    for c in camps.values():
        rows = ""
        for p in c["pillars"]:
            n = sum(1 for i in all_items if i["campaign"] == c["id"] and i["pillar"] == p["id"])
            pct = min(100, round(100 * n / p["target"])) if p["target"] else 0
            rows += f'<tr><td>{e(p["name"])}</td><td>{t("d_of", n=n, t=p["target"])}</td><td style="width:40%"><div class="bar"><i style="width:{pct}%"></i></div></td></tr>'
        today = str(dt.date.today())
        phs = "".join(f'<li{" class=good" if ph["start"] <= today <= ph["end"] else ""}>{e(ph["name"])}: {e(ph["start"])} – {e(ph["end"])}</li>' for ph in c["phases"])
        camp_html.append(
            f'<div class="card"><div class="big">{e(c["metric_value"])}</div><div class="sub">{e(c["metric_name"])}</div>'
            f'<h3>{e(c["name"])}</h3><p>{e(c["goal"])}</p><ul>{phs}</ul>'
            f'<table><tr><th>{t("d_pillar")}</th><th>{t("d_units")}</th><th></th></tr>{rows}</table></div>')

    # laiškai
    em = []
    for p in sorted((ROOT / "emails").rglob("*.md")):
        meta, body = parse_email(p)
        em.append(f'<tr><td>{e(meta.get("send", ""))}</td><td>{e(meta.get("subject", ""))}</td><td>{len(body.split())} {t("d_wordsunit")}</td><td>{e(p.name)}</td></tr>')
    email_html = f'<div class="card"><table><tr><th>{t("d_send")}</th><th>{t("d_subject")}</th><th>{t("d_length")}</th><th>{t("d_file")}</th></tr>{"".join(em)}</table></div>'

    # taisyklės, pamokos, patikra
    issues = all_issues()
    chk = (f'<p class="good">{t("d_allpass")}</p>' if not issues else
           '<ul class="issue">' + "".join(f"<li>{e(i)}</li>" for i in issues) + "</ul>")
    rules = "".join(f"<li>{e(r)}</li>" for r in md_list(BRAND / "rules.md")) or f"<li>{t('d_none')}</li>"
    lessons = "".join(f"<li>{e(r)}</li>" for r in md_list(BRAND / "lessons.md")) or f"<li>{t('d_none')}</li>"
    learn_html = (f'<div class="card"><h3>{t("d_checks")}</h3>{chk}</div><div class="card"><h3>{t("d_rules")}</h3><ul>{rules}</ul></div>'
                  f'<div class="card"><h3>{t("d_lessons")}</h3><ul>{lessons}</ul></div>')

    page = f"""<!doctype html><html lang="{get_lang()}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>From 0 to Brand</title><style>{CSS}</style></head><body><div class="wrap">
<h1>From 0 to <em>Brand</em></h1><p class="sub">{e(t("d_sub", week=cur["week"]))}</p>
<nav><button data-t="t1">{t("d_tab1")}</button><button data-t="t5">{t("d_tab5")}</button><button data-t="t2">{t("d_tab2")}</button><button data-t="t3">{t("d_tab3")}</button><button data-t="t4">{t("d_tab4")}</button></nav>
<section id="t1">{week_html}</section><section id="t2">{"".join(camp_html)}</section>
<section id="t5">{month_html}</section><section id="t3">{email_html}</section><section id="t4">{learn_html}</section>
</div><script>{JS}</script></body></html>"""
    out = DASH / "index.html"
    out.write_text(page, encoding="utf-8")
    print(t("d_build", path=out.relative_to(ROOT)))


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    for name in ("setup", "onboard"):
        s = sub.add_parser(name)
        s.add_argument("--set", action="append", metavar="KEY=VALUE")
        s.add_argument("--status", action="store_true")
        s.add_argument("--reset", action="store_true")
        s.set_defaults(f=cmd_setup)
    sub.add_parser("build").set_defaults(f=cmd_build)
    sub.add_parser("check").set_defaults(f=cmd_check)
    s = sub.add_parser("status"); s.add_argument("id"); s.add_argument("state"); s.set_defaults(f=cmd_status)
    s = sub.add_parser("new-week"); s.add_argument("week", nargs="?"); s.add_argument("--rhythm", choices=list(RHYTHMS), default="full"); s.set_defaults(f=cmd_new_week)
    s = sub.add_parser("new-month"); s.add_argument("month", nargs="?"); s.add_argument("--rhythm", choices=list(RHYTHMS), default="ig"); s.set_defaults(f=cmd_new_month)
    s = sub.add_parser("export-plan"); s.add_argument("month", nargs="?"); s.add_argument("--all", action="store_true"); s.set_defaults(f=cmd_export_plan)
    s = sub.add_parser("review"); s.add_argument("week", nargs="?"); s.set_defaults(f=cmd_review)
    s = sub.add_parser("rule"); s.add_argument("text"); s.set_defaults(f=cmd_rule)
    s = sub.add_parser("lesson"); s.add_argument("text"); s.set_defaults(f=cmd_lesson)
    s = sub.add_parser("serve"); s.add_argument("port", nargs="?", type=int, default=8765)
    s.set_defaults(f=lambda a: __import__("studio").serve(a.port))
    s = sub.add_parser("export-carousel"); s.add_argument("id")
    s.set_defaults(f=lambda a: __import__("studio").export_carousel(a.id))
    a = p.parse_args()
    sys.exit(a.f(a) or 0)


if __name__ == "__main__":
    main()
