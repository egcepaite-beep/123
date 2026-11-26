"""Vertimai / translations (lt, en). Kalba: settings.json {"language": "lt" | "en"} arba aplinkos kintamasis MARKETER_LANG."""
import json
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent
LANGS = ("lt", "en")


def _setting(env, key):
    val = os.environ.get(env)
    if not val:
        try:
            val = json.loads((ROOT / "settings.json").read_text(encoding="utf-8")).get(key)
        except (OSError, ValueError):
            val = None
    return val if val in LANGS else None


def get_lang():
    """Sąsajos kalba (skydelis, pranešimai, klausimynas): settings.json ui_language."""
    return _setting("MARKETER_LANG", "ui_language") or "lt"


def get_content_lang():
    """Turinio kalba (pagal ją tikrinami hook'ai, laiškai): settings.json content_language."""
    return _setting("MARKETER_CONTENT_LANG", "content_language") or get_lang()


S = {
    # --- patikros pranešimai / check messages ---
    "banned_char": {"lt": "{label}: rastas draudžiamas ženklas „{ch}“ (ilgas brūkšnys)",
                    "en": "{label}: forbidden character “{ch}” (long dash)"},
    "banned_phrase": {"lt": "{label}: draudžiama frazė „{ph}“", "en": "{label}: forbidden phrase “{ph}”"},
    "long_sentence": {"lt": "{label}: per ilgas sakinys ({n} žodžių): „{s}…“",
                      "en": "{label}: sentence too long ({n} words): “{s}…”"},
    "email_field": {"lt": "{label}: trūksta lauko „{key}“", "en": "{label}: missing field “{key}”"},
    "subject_long": {"lt": "{label}: tema ilgesnė nei {n} ženklų", "en": "{label}: subject longer than {n} characters"},
    "preview_long": {"lt": "{label}: peržiūros tekstas ilgesnis nei {n} ženklų",
                     "en": "{label}: preview text longer than {n} characters"},
    "words_range": {"lt": "{label}: {n} žodžių, turi būti {lo}–{hi}", "en": "{label}: {n} words, must be {lo}-{hi}"},
    "send_format": {"lt": "{label}: siuntimo laikas turi būti YYYY-MM-DD HH:MM",
                    "en": "{label}: send time must be YYYY-MM-DD HH:MM"},
    "hook_words": {"lt": "{label}: hook'e {n} žodžių, turi būti {lo}–{hi}", "en": "{label}: hook has {n} words, must be {lo}-{hi}"},
    "hook_fragments": {"lt": "{label}: hook'as sudarytas iš trumpų nuotrupų, rašyk pilnus sakinius",
                       "en": "{label}: hook is a run of short fragments, write whole sentences"},
    "cap_missing": {"lt": "{label}: nėra failo content/captions/{id}.md", "en": "{label}: missing file content/captions/{id}.md"},
    "cap_chars": {"lt": "{label}: {n} ženklų, daugiausia {max}", "en": "{label}: {n} characters, max {max}"},
    "cap_url": {"lt": "{label}: nuoroda caption'e, ji turi būti tik ant DM mygtuko",
                "en": "{label}: link in the caption, it belongs only on the DM button"},
    "cap_hashtags": {"lt": "{label}: per daug hashtag'ų", "en": "{label}: too many hashtags"},
    "cap_emoji": {"lt": "{label}: emoji daugiau nei {max} arba hook'o eilutėje",
                  "en": "{label}: more than {max} emoji, or an emoji in the hook line"},
    "cap_word": {"lt": "{label}: komentaro žodis „{word}“ DIDŽIOSIOMIS turi būti lygiai vieną kartą",
                 "en": "{label}: comment word “{word}” in CAPITALS must appear exactly once"},
    "dm_url": {"lt": "{label}: DM tekste parašyta nuoroda, ji turi būti ant mygtuko",
               "en": "{label}: link written in the DM text, it belongs on the button"},
    "dm_button": {"lt": "{label}: DM neturi mygtuko (eilutė „mygtukas: Tekstas | nuoroda“)",
                  "en": "{label}: DM has no button (line “button: Text | link”)"},
    "no_hook": {"lt": "{id}: nėra hook'o, bet būsena „{status}“", "en": "{id}: no hook, but status is “{status}”"},
    "missing_file": {"lt": "{id}: nerastas failas {file}", "en": "{id}: file not found {file}"},
    "check_found": {"lt": "Rasta problemų: {n}", "en": "Problems found: {n}"},
    "check_ok": {"lt": "Viskas tvarkoje.", "en": "All good."},
    # --- komandos ---
    "status_bad": {"lt": "Būsena turi būti viena iš: {list}", "en": "Status must be one of: {list}"},
    "status_gate": {"lt": "Į „scheduled“ galima pereiti tik iš „needs_ok“, po tavo patvirtinimo.",
                    "en": "You can only move to “scheduled” from “needs_ok”, after your approval."},
    "item_missing": {"lt": "Nerastas vienetas {id}", "en": "Item not found: {id}"},
    "rule_saved": {"lt": "Taisyklė išsaugota.", "en": "Rule saved."},
    "lesson_saved": {"lt": "Pamoka išsaugota.", "en": "Lesson saved."},
    "week_exists": {"lt": "{name} jau yra.", "en": "{name} already exists."},
    "week_created": {"lt": "Sukurta {path} su {n} tuščiais vienetais.", "en": "Created {path} with {n} empty items."},
    "week_hint": {"lt": "Dabar paprašyk Claude: „užpildyk savaitės hook'us pagal fazę ir taisykles“.",
                  "en": "Now ask Claude: “fill in this week's hooks following the phase and the rules”."},
    # --- peržiūra / review ---
    "no_metrics": {"lt": "Nėra {path}", "en": "Missing {path}"},
    "too_little": {"lt": "Per mažai duomenų peržiūrai.", "en": "Not enough data for a review."},
    "rev_title": {"lt": "# Savaitės {week} peržiūra", "en": "# Weekly review {week}"},
    "rev_threshold": {"lt": "Slenkstis (mediana): {med:.0f} taškų. Taškai = peržiūros + 5×išsaugojimai + 10×atsakymai + 20×paspaudimai.",
                      "en": "Threshold (median): {med:.0f} points. Points = views + 5×saves + 10×replies + 20×clicks."},
    "rev_head": {"lt": "| Vienetas | Tipas | Ramstis | Taškai | Rezultatas |", "en": "| Item | Type | Pillar | Points | Result |"},
    "rev_worked": {"lt": "suveikė", "en": "worked"}, "rev_didnt": {"lt": "nesuveikė", "en": "didn't work"},
    "rev_lessons": {"lt": "## Siūlomos pamokos (išsaugomos tik po tavo „taip“)", "en": "## Suggested lessons (saved only after your “yes”)"},
    "rev_pillar": {"lt": "ramstis", "en": "pillar"}, "rev_format": {"lt": "formatas", "en": "format"},
    "rev_more": {"lt": "Daugiau: {kind} „{k}“ suveikė.", "en": "More: {kind} “{k}” worked."},
    "rev_less": {"lt": "Mažiau: {kind} „{k}“ nesuveikė.", "en": "Less: {kind} “{k}” did not work."},
    "rev_none": {"lt": "Aiškių išvadų nėra, reikia daugiau duomenų.", "en": "No clear conclusions yet, more data is needed."},
    "rev_save": {"lt": "Išsaugoti: `python3 marketer.py lesson \"...\"`", "en": "Save one: `python3 marketer.py lesson \"...\"`"},
    "rev_written": {"lt": "(įrašyta į {path})", "en": "(written to {path})"},
    # --- onboard ---
    "ob_intro": {"lt": "From 0 to Brand: atsakyk trumpai, vienu sakiniu.\n", "en": "From 0 to Brand: answer briefly, one sentence each.\n"},
    "ob_q1": {"lt": "1. Kuo užsiimi ir ką myli daryti?", "en": "1. What do you do and love doing?"},
    "ob_q2": {"lt": "2. Kokį rezultatą žmonės gauna iš tavęs?", "en": "2. What result do people get from you?"},
    "ob_q3": {"lt": "3. Kam tai skirta (auditorija)?", "en": "3. Who is it for (audience)?"},
    "ob_q4": {"lt": "4. Ką siūlai arba ką nori pasiūlyti pirmiausia?", "en": "4. What do you offer, or want to offer first?"},
    "ob_q5": {"lt": "5. Kokiose platformose esi?", "en": "5. Which platforms are you on?"},
    "ob_d5": {"lt": "Instagram, TikTok, LinkedIn, el. paštas", "en": "Instagram, TikTok, LinkedIn, email"},
    "ob_q6": {"lt": "6. Kalba (lt arba en)", "en": "6. Language (lt or en)"},
    "ob_q7": {"lt": "7. Kaip kalbi? (3 žodžiai)", "en": "7. How do you sound? (3 words)"},
    "ob_d7": {"lt": "paprastai, šiltai, tiesiai", "en": "plain, warm, direct"},
    "ob_brief": {"lt": "# Brief\n\n- **Kas aš ir ką myliu daryti:** {who}\n- **Rezultatas žmonėms:** {out}\n- **Auditorija:** {aud}\n- **Pirmas pasiūlymas:** {offer}\n- **Platformos:** {plat}\n- **Kalba:** {lang}\n- **Veiksmas (CTA):** komentuok žodį ir gausi nuorodą\n",
                 "en": "# Brief\n\n- **Who I am and what I love doing:** {who}\n- **Result for people:** {out}\n- **Audience:** {aud}\n- **First offer:** {offer}\n- **Platforms:** {plat}\n- **Language:** {lang}\n- **Action (CTA):** comment a word and get the link\n"},
    "ob_voice": {"lt": "# Mano balsas\n\nTonas: {tone}.\n\n- Pilni, trumpi sakiniai.\n- Konkretus pavyzdys vietoje bendrų frazių.\n- Be ilgų brūkšnių.\n- Vienas raginimas veikti kiekviename vienete.\n- Pasiūlymas ateina paskutinis.\n",
                 "en": "# My voice\n\nTone: {tone}.\n\n- Whole, short sentences.\n- A concrete example instead of general phrases.\n- No long dashes.\n- One call to action per piece.\n- The offer comes last.\n"},
    "ob_saved": {"lt": "\nIšsaugota brand/brief.md, brand/voice.md ir settings.json.", "en": "\nSaved brand/brief.md, brand/voice.md and settings.json."},
    "ob_next": {"lt": "Toliau paprašyk Claude: „sukurk kampaniją, pilierius ir pirmos savaitės planą pagal brief“.",
                "en": "Next ask Claude: “create the campaign, pillars and the first weekly plan from the brief”."},
    # --- skydelis / dashboard ---
    "d_build": {"lt": "Sugeneruota {path}", "en": "Generated {path}"},
    "d_sub": {"lt": "Savaitė {week}. Pakeitimus rašyk Claude pokalbyje, skydelis tik rodo.",
              "en": "Week {week}. Type changes in Claude's chat, the dashboard only displays."},
    "d_tab1": {"lt": "Ši savaitė", "en": "This week"}, "d_tab2": {"lt": "Kampanijos", "en": "Campaigns"},
    "d_tab3": {"lt": "Laiškai", "en": "Emails"}, "d_tab4": {"lt": "Taisyklės ir patikra", "en": "Rules and checks"},
    "d_nohook": {"lt": "(be hook'o)", "en": "(no hook)"}, "d_word": {"lt": "žodis", "en": "word"},
    "d_needs": {"lt": "Laukia tavo „taip“:", "en": "Waiting for your “yes”:"},
    "d_of": {"lt": "{n} iš {t}", "en": "{n} of {t}"},
    "d_pillar": {"lt": "Ramstis", "en": "Pillar"}, "d_units": {"lt": "Vienetai", "en": "Items"},
    "d_send": {"lt": "Siuntimas", "en": "Send"}, "d_subject": {"lt": "Tema", "en": "Subject"},
    "d_length": {"lt": "Ilgis", "en": "Length"}, "d_file": {"lt": "Failas", "en": "File"},
    "d_wordsunit": {"lt": "žodž.", "en": "words"},
    "d_checks": {"lt": "Patikra", "en": "Checks"}, "d_rules": {"lt": "Išmoktos taisyklės", "en": "Learned rules"},
    "d_lessons": {"lt": "Pamokos iš rezultatų", "en": "Lessons from results"},
    "d_allpass": {"lt": "Visos patikros praeina.", "en": "All checks pass."}, "d_none": {"lt": "Dar nėra.", "en": "None yet."},
}

STATUS = {"lt": {"idea": "Idėja", "making": "Gaminama", "needs_ok": "Laukia tavo „taip“", "scheduled": "Suplanuota", "posted": "Paskelbta"},
          "en": {"idea": "Idea", "making": "In progress", "needs_ok": "Needs your “yes”", "scheduled": "Scheduled", "posted": "Posted"}}
TYPES = {"lt": {"reel": "Reel", "carousel": "Karuselė", "story": "Story", "email": "Laiškas"},
         "en": {"reel": "Reel", "carousel": "Carousel", "story": "Story", "email": "Email"}}
DAYS = {"lt": ["Pir", "Antr", "Treč", "Ketv", "Penk", "Šešt", "Sekm"], "en": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}


def t(key, **kw):
    return S[key][get_lang()].format(**kw)


def status_label(s):
    return STATUS[get_lang()][s]


def type_label(s):
    return TYPES[get_lang()].get(s, s)


def day_names():
    return DAYS[get_lang()]
