#!/usr/bin/env python3
"""From 0 to Brand: asmeninio prekės ženklo turinio sistema (prototipas).

Viskas yra failai aplanke. Šis įrankis juos tikrina, keičia būsenas, daro
savaitinę peržiūrą ir sugeneruoja valdymo skydelį (dashboard/index.html).
Kūrybą (hook'us, tekstus, taisymus) atlieka Claude pokalbyje, kuris skaito
CLAUDE.md ir brand/ aplanką.

Komandos:
  python3 marketer.py onboard            klausimynas: sukuria brief.md ir voice.md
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

ROOT = Path(__file__).resolve().parent
BRAND = ROOT / "brand"
DATA = ROOT / "data"
PLAN = DATA / "plan"
METRICS = ROOT / "metrics"
REVIEWS = ROOT / "reviews"
DASH = ROOT / "dashboard"

STATUSES = ["idea", "making", "needs_ok", "scheduled", "posted"]
STATUS_LT = {"idea": "Idėja", "making": "Gaminama", "needs_ok": "Laukia tavo „taip“",
             "scheduled": "Suplanuota", "posted": "Paskelbta"}
TYPE_LT = {"reel": "Reel", "carousel": "Karuselė", "story": "Story", "email": "Laiškas"}
DAYS_LT = ["Pir", "Antr", "Treč", "Ketv", "Penk", "Šešt", "Sekm"]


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
            issues.append(f"{label}: rastas draudžiamas ženklas „{ch}“ (ilgas brūkšnys)")
    low = text.lower()
    for ph in v["banned_phrases"]:
        if ph.lower() in low:
            issues.append(f"{label}: draudžiama frazė „{ph}“")
    for s in re.split(r"(?<=[.!?])\s+", text):
        n = len(s.split())
        if n > v["max_sentence_words"]:
            issues.append(f"{label}: per ilgas sakinys ({n} žodžių): „{s[:40]}…“")
    return issues


def check_email(path, v):
    issues = []
    rel = str(Path(path).relative_to(ROOT))
    meta, body = parse_email(path)
    e = v["email"]
    for key in ("subject", "preview", "send"):
        if not meta.get(key):
            issues.append(f"{rel}: trūksta lauko „{key}“")
    if len(meta.get("subject", "")) > e["subject_max"]:
        issues.append(f"{rel}: tema ilgesnė nei {e['subject_max']} ženklų")
    if len(meta.get("preview", "")) > e["preview_max"]:
        issues.append(f"{rel}: peržiūros tekstas ilgesnis nei {e['preview_max']} ženklų")
    words = len(body.split())
    if not e["words_min"] <= words <= e["words_max"]:
        issues.append(f"{rel}: {words} žodžių, turi būti {e['words_min']}–{e['words_max']}")
    if meta.get("send"):
        try:
            dt.datetime.strptime(meta["send"], "%Y-%m-%d %H:%M")
        except ValueError:
            issues.append(f"{rel}: siuntimo laikas turi būti YYYY-MM-DD HH:MM")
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
        issues.append(f"{label}: hook'e {n} žodžių, turi būti {h['words_min']}–{h['words_max']}")
    run = 0
    for s in re.split(r"(?<=[.!?])\s+", hook.strip()):
        run = run + 1 if s and len(s.split()) <= h["fragment_words"] else 0
        if run >= h["max_fragment_run"]:
            issues.append(f"{label}: hook'as sudarytas iš trumpų nuotrupų, rašyk pilnus sakinius")
            break
    return issues


def check_caption(it, v):
    """content/captions/ID.md: caption, po `---dm---` automatinė žinutė su mygtuku."""
    f = ROOT / "content" / "captions" / f"{it['id']}.md"
    label = f"{it['id']} caption"
    if not f.exists():
        return [f"{label}: nėra failo content/captions/{it['id']}.md"] if it["type"] in ("reel", "carousel") else []
    text = f.read_text(encoding="utf-8")
    cap, _, dm = text.partition("---dm---")
    cap, c = cap.strip(), v["caption"]
    issues = check_text(label, cap, v)
    if len(cap) > c["max_chars"]:
        issues.append(f"{label}: {len(cap)} ženklų, daugiausia {c['max_chars']}")
    if URL_RE.search(cap):
        issues.append(f"{label}: nuoroda caption'e, ji turi būti tik ant DM mygtuko")
    if len(re.findall(r"#\w+", cap)) > c["max_hashtags"]:
        issues.append(f"{label}: per daug hashtag'ų")
    if len(EMOJI_RE.findall(cap)) > c["max_emoji"] or EMOJI_RE.search(cap.split("\n")[0]):
        issues.append(f"{label}: emoji daugiau nei {c['max_emoji']} arba hook'o eilutėje")
    word = it.get("comment_word", "")
    if word and len(re.findall(rf"\b{re.escape(word)}\b", cap)) != 1:
        issues.append(f"{label}: komentaro žodis „{word}“ DIDŽIOSIOMIS turi būti lygiai vieną kartą")
    if dm.strip():
        body = [l for l in dm.strip().splitlines() if not l.startswith("mygtukas:")]
        if URL_RE.search("\n".join(body)):
            issues.append(f"{label}: DM tekste parašyta nuoroda, ji turi būti ant mygtuko")
        if not any(l.startswith("mygtukas:") for l in dm.splitlines()):
            issues.append(f"{label}: DM neturi mygtuko (eilutė „mygtukas: Tekstas | nuoroda“)")
    return issues


def all_issues():
    v = voice()
    issues = []
    for p in sorted((ROOT / "emails").rglob("*.md")):
        issues += check_email(p, v)
    for pf in plan_files():
        for it in load_json(pf)["items"]:
            if it["status"] in ("needs_ok", "scheduled") and not it.get("hook"):
                issues.append(f"{it['id']}: nėra hook'o, bet būsena „{it['status']}“")
            issues += check_text(it["id"], it.get("hook", ""), v)
            if it.get("hook") and it["type"] != "email":
                issues += check_hook(it["id"], it["hook"], v)
            if it["status"] in ("needs_ok", "scheduled"):
                issues += check_caption(it, v)
            if it.get("file") and not (ROOT / it["file"]).exists():
                issues.append(f"{it['id']}: nerastas failas {it['file']}")
    return issues


# ---------- komandos ----------

def cmd_check(_):
    issues = all_issues()
    for i in issues:
        print("•", i)
    print(f"\nRasta problemų: {len(issues)}" if issues else "Viskas tvarkoje.")
    return 1 if issues else 0


def cmd_status(a):
    if a.state not in STATUSES:
        sys.exit(f"Būsena turi būti viena iš: {', '.join(STATUSES)}")
    for pf in plan_files():
        d = load_json(pf)
        for it in d["items"]:
            if it["id"] == a.id:
                if a.state in ("scheduled", "posted") and it["status"] not in ("needs_ok", "scheduled", "posted"):
                    sys.exit("Į „scheduled“ galima pereiti tik iš „needs_ok“, po tavo patvirtinimo.")
                it["status"] = a.state
                save_json(pf, d)
                print(f"{a.id}: {STATUS_LT[a.state]}")
                return 0
    sys.exit(f"Nerastas vienetas {a.id}")


def append_md(path, line):
    with open(path, "a", encoding="utf-8") as f:
        f.write(f"- {line}\n")


def cmd_rule(a):
    append_md(BRAND / "rules.md", a.text)
    print("Taisyklė išsaugota.")


def cmd_lesson(a):
    append_md(BRAND / "lessons.md", f"{dt.date.today()}: {a.text}")
    print("Pamoka išsaugota.")


def cmd_new_week(a):
    week = a.week or current_week()
    target = PLAN / f"{week}.json"
    if target.exists():
        sys.exit(f"{target.name} jau yra.")
    monday = week_monday(week)
    items = []
    n = 1
    for c in campaigns():
        phase = None
        for off in range(7):
            day = monday + dt.timedelta(days=off)
            for ph in c["phases"]:
                if ph["start"] <= str(day) <= ph["end"]:
                    phase = ph["name"]
        if phase is None:
            continue
        pillars = [p["id"] for p in c["pillars"]]
        # numatytasis ritmas: reel P/Tr/Pn, story Ant/Pn/Št, karuselė Ket, laiškas Pr/Sk
        rhythm = {0: "reel", 1: "story", 2: "reel", 3: "carousel", 4: "reel", 5: "story", 6: "email"}
        for off, typ in rhythm.items():
            day = monday + dt.timedelta(days=off)
            items.append({"id": f"{week[-3:].lower()}-{n:02d}", "day": str(day), "time": "18:00",
                          "type": typ, "campaign": c["id"], "pillar": pillars[(n - 1) % len(pillars)],
                          "hook": "", "comment_word": "", "status": "idea", "phase": phase})
            n += 1
    save_json(target, {"week": week, "items": items})
    print(f"Sukurta {target.relative_to(ROOT)} su {len(items)} tuščiais vienetais.")
    print("Dabar paprašyk Claude: „užpildyk savaitės hook'us pagal fazę ir taisykles“.")


def score(row):
    g = lambda k: float(row.get(k) or 0)
    return g("views") + 5 * g("saves") + 10 * g("replies") + 20 * g("clicks")


def cmd_review(a):
    week = a.week or max(p.stem for p in METRICS.glob("*.csv"))
    mfile = METRICS / f"{week}.csv"
    if not mfile.exists():
        sys.exit(f"Nėra {mfile.relative_to(ROOT)}")
    rows = {r["id"]: r for r in csv.DictReader(mfile.open(encoding="utf-8"))}
    plan = {}
    pf = PLAN / f"{week}.json"
    if pf.exists():
        plan = {i["id"]: i for i in load_json(pf)["items"]}
    scored = [(i, score(r)) for i, r in rows.items()]
    if len(scored) < 2:
        sys.exit("Per mažai duomenų peržiūrai.")
    med = statistics.median(s for _, s in scored)
    lines = [f"# Savaitės {week} peržiūra", "",
             f"Slenkstis (mediana): {med:.0f} taškų. Taškai = peržiūros + 5×išsaugojimai + 10×atsakymai + 20×paspaudimai.", "",
             "| Vienetas | Tipas | Ramstis | Taškai | Rezultatas |", "|---|---|---|---|---|"]
    by_pillar, by_type = {}, {}
    for i, s in sorted(scored, key=lambda x: -x[1]):
        it = plan.get(i, {})
        ok = s >= med
        lines.append(f"| {i}: {it.get('hook', '')[:40]} | {it.get('type', '?')} | {it.get('pillar', '?')} | {s:.0f} | {'suveikė' if ok else 'nesuveikė'} |")
        by_pillar.setdefault(it.get("pillar", "?"), []).append(ok)
        by_type.setdefault(it.get("type", "?"), []).append(ok)
    lines += ["", "## Siūlomos pamokos (išsaugomos tik po tavo „taip“)", ""]
    sug = []
    for name, d in (("ramstis", by_pillar), ("formatas", by_type)):
        for k, oks in d.items():
            if all(oks):
                sug.append(f"Daugiau: {name} „{k}“ suveikė.")
            elif not any(oks):
                sug.append(f"Mažiau: {name} „{k}“ nesuveikė.")
    lines += [f"- {s}" for s in sug] or ["- Aiškių išvadų nėra, reikia daugiau duomenų."]
    lines += ["", "Išsaugoti: `python3 marketer.py lesson \"...\"`"]
    out = REVIEWS / f"{week}.md"
    out.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    print(f"\n(įrašyta į {out.relative_to(ROOT)})")


def ask(q, default=""):
    suffix = f" [{default}]" if default else ""
    ans = input(f"{q}{suffix}: ").strip()
    return ans or default


def cmd_onboard(_):
    print("From 0 to Brand: atsakyk trumpai, vienu sakiniu.\n")
    who = ask("1. Kuo užsiimi ir ką myli daryti?")
    out = ask("2. Kokį rezultatą žmonės gauna iš tavęs?")
    aud = ask("3. Kam tai skirta (auditorija)?")
    offer = ask("4. Ką siūlai arba ką nori pasiūlyti pirmiausia?")
    plat = ask("5. Kokiose platformose esi?", "Instagram, TikTok, LinkedIn, el. paštas")
    lang = ask("6. Kalba", "lietuvių")
    tone = ask("7. Kaip kalbi? (3 žodžiai)", "paprastai, šiltai, tiesiai")
    (BRAND / "brief.md").write_text(
        f"# Brief\n\n- **Kas aš ir ką myliu daryti:** {who}\n- **Rezultatas žmonėms:** {out}\n"
        f"- **Auditorija:** {aud}\n- **Pirmas pasiūlymas:** {offer}\n- **Platformos:** {plat}\n"
        f"- **Kalba:** {lang}\n- **Veiksmas (CTA):** komentuok žodį ir gausi nuorodą\n", encoding="utf-8")
    (BRAND / "voice.md").write_text(
        f"# Mano balsas\n\nTonas: {tone}.\n\n- Pilni, trumpi sakiniai.\n- Konkretus pavyzdys vietoje bendrų frazių.\n"
        "- Be ilgų brūkšnių.\n- Vienas raginimas veikti kiekviename vienete.\n- Pasiūlymas ateina paskutinis.\n", encoding="utf-8")
    print("\nIšsaugota brand/brief.md ir brand/voice.md.")
    print("Toliau paprašyk Claude: „sukurk kampaniją, pilierius ir pirmos savaitės planą pagal brief“.")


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
@media(max-width:700px){.grid{grid-template-columns:repeat(7,150px)}}
"""

JS = """document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
document.querySelectorAll('nav button,section').forEach(e=>e.classList.remove('on'));
b.classList.add('on');document.getElementById(b.dataset.t).classList.add('on')});
document.querySelector('nav button').click();"""


def e(s):
    return html.escape(str(s))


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

    # savaitė
    steps = "".join(f'<div class="step"><b>{counts[s]}</b>{e(STATUS_LT[s])}</div>' for s in STATUSES)
    monday = week_monday(cur["week"]) if items or plans else dt.date.today()
    cols = []
    for off in range(7):
        d = monday + dt.timedelta(days=off)
        cards = []
        for it in sorted((i for i in items if i["day"] == str(d)), key=lambda x: x.get("time", "")):
            c = camps.get(it["campaign"], {})
            cards.append(
                f'<div class="item" style="--c:{e(c.get("color", "#888"))}"><b>{e(TYPE_LT.get(it["type"], it["type"]))}</b> {e(it.get("time", ""))}'
                f'<br>{e(it.get("hook") or "(be hook\'o)")}'
                f'{"<small>žodis: " + e(it["comment_word"]) + "</small>" if it.get("comment_word") else ""}'
                f'<span class="chip s-{e(it["status"])}">{e(STATUS_LT[it["status"]])}</span></div>')
        cols.append(f'<div class="day"><h4>{DAYS_LT[off]} {d.strftime("%m-%d")}</h4>{"".join(cards)}</div>')
    week_html = f'<div class="steps">{steps}</div><div class="grid">{"".join(cols)}</div>'
    needs = [i for i in items if i["status"] == "needs_ok"]
    if needs:
        week_html += '<div class="card"><b>Laukia tavo „taip“:</b><ul>' + "".join(
            f'<li>{e(i["id"])}: {e(i["hook"])} <code>python3 marketer.py status {e(i["id"])} scheduled</code></li>' for i in needs) + "</ul></div>"

    # kampanijos
    all_items = [i for p in plans for i in p["items"]]
    camp_html = []
    for c in camps.values():
        rows = ""
        for p in c["pillars"]:
            n = sum(1 for i in all_items if i["campaign"] == c["id"] and i["pillar"] == p["id"])
            pct = min(100, round(100 * n / p["target"])) if p["target"] else 0
            rows += f'<tr><td>{e(p["name"])}</td><td>{n} iš {p["target"]}</td><td style="width:40%"><div class="bar"><i style="width:{pct}%"></i></div></td></tr>'
        today = str(dt.date.today())
        phs = "".join(f'<li{" class=good" if ph["start"] <= today <= ph["end"] else ""}>{e(ph["name"])}: {e(ph["start"])} – {e(ph["end"])}</li>' for ph in c["phases"])
        camp_html.append(
            f'<div class="card"><div class="big">{e(c["metric_value"])}</div><div class="sub">{e(c["metric_name"])}</div>'
            f'<h3>{e(c["name"])}</h3><p>{e(c["goal"])}</p><ul>{phs}</ul>'
            f'<table><tr><th>Ramstis</th><th>Vienetai</th><th></th></tr>{rows}</table></div>')

    # laiškai
    em = []
    for p in sorted((ROOT / "emails").rglob("*.md")):
        meta, body = parse_email(p)
        em.append(f'<tr><td>{e(meta.get("send", ""))}</td><td>{e(meta.get("subject", ""))}</td><td>{len(body.split())} žodž.</td><td>{e(p.name)}</td></tr>')
    email_html = f'<div class="card"><table><tr><th>Siuntimas</th><th>Tema</th><th>Ilgis</th><th>Failas</th></tr>{"".join(em)}</table></div>'

    # taisyklės, pamokos, patikra
    issues = all_issues()
    chk = ('<p class="good">Visos patikros praeina.</p>' if not issues else
           '<ul class="issue">' + "".join(f"<li>{e(i)}</li>" for i in issues) + "</ul>")
    rules = "".join(f"<li>{e(r)}</li>" for r in md_list(BRAND / "rules.md")) or "<li>Dar nėra.</li>"
    lessons = "".join(f"<li>{e(r)}</li>" for r in md_list(BRAND / "lessons.md")) or "<li>Dar nėra.</li>"
    learn_html = (f'<div class="card"><h3>Patikra</h3>{chk}</div><div class="card"><h3>Išmoktos taisyklės</h3><ul>{rules}</ul></div>'
                  f'<div class="card"><h3>Pamokos iš rezultatų</h3><ul>{lessons}</ul></div>')

    page = f"""<!doctype html><html lang="lt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>From 0 to Brand</title><style>{CSS}</style></head><body><div class="wrap">
<h1>From 0 to <em>Brand</em></h1><p class="sub">Savaitė {e(cur["week"])}. Pakeitimus rašyk Claude pokalbyje, skydelis tik rodo.</p>
<nav><button data-t="t1">Ši savaitė</button><button data-t="t2">Kampanijos</button><button data-t="t3">Laiškai</button><button data-t="t4">Taisyklės ir patikra</button></nav>
<section id="t1">{week_html}</section><section id="t2">{"".join(camp_html)}</section>
<section id="t3">{email_html}</section><section id="t4">{learn_html}</section>
</div><script>{JS}</script></body></html>"""
    out = DASH / "index.html"
    out.write_text(page, encoding="utf-8")
    print(f"Sugeneruota {out.relative_to(ROOT)}")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("onboard").set_defaults(f=cmd_onboard)
    sub.add_parser("build").set_defaults(f=cmd_build)
    sub.add_parser("check").set_defaults(f=cmd_check)
    s = sub.add_parser("status"); s.add_argument("id"); s.add_argument("state"); s.set_defaults(f=cmd_status)
    s = sub.add_parser("new-week"); s.add_argument("week", nargs="?"); s.set_defaults(f=cmd_new_week)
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
