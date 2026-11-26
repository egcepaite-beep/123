---
name: setup
description: Walks the user through the one-time setup of their personal brand system, one question at a time, saving progress so they can stop and continue. Use when brand/brief.md is still the sample, when the user says "set up", or when data/setup.json is incomplete.
---

# Setup (resumable)

Goal: collect the 13 answers once, so everything later (hooks, captions, plans) sounds like the user and looks like their brand.

**Language:** talk to the user in `ui_language`; the wizard writes content rules for `content_language` (settings.json).

## How
1. Run `python3 marketer.py setup --status` to see what is answered and what is missing.
2. Ask **one question at a time** in chat (never all at once). Order: business, audience, offer, action, comment_word, accounts, tone, voice_samples, fonts, colors, photos, admired, content_language.
3. After each answer save it: `python3 marketer.py setup --set key="value"`. Use `-` as the value to skip a question.
4. When all 13 are answered the command writes `brand/brief.md`, `brand/voice.md`, `brand/design.json`, `brand/inspiration.md` and `settings.json`. Tell the user what was created.
5. If the user stops, nothing is lost: `data/setup.json` holds the answers. Next time continue from the first missing key.

## Good answers
- **comment_word:** one short capitalised word, easy to spell (GLAZE, START).
- **voice_samples:** two or three sentences the user really wrote. If they have none, ask them to say one thing out loud about their work and write it down as they said it. Never invent samples.
- **admired:** public Instagram handles. You cannot read Instagram, so later ask the user to paste those accounts' recent posts.

## Rules
- Never make up answers. If the user is unsure, offer two or three examples and let them choose.
- Do not publish or schedule anything during setup.
- After setup, offer the next step: `python3 marketer.py new-month`.
