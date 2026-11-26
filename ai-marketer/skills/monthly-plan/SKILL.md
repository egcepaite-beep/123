---
name: monthly-plan
description: Plans, writes and prepares a whole month of Instagram posts for the user to approve. Use when the user asks to "plan next month", "plan my posts", or after setup is complete.
---

# Monthly plan

Flow: plan the month, write hooks, write captions, user approves, export. Next month it repeats.

**Language:** content in `content_language`, conversation in `ui_language` (settings.json).

## 1. Prepare
Read `brand/brief.md`, `brand/voice.md`, `brand/design.json`, `brand/rules.md`, `brand/lessons.md`, `brand/inspiration.md`.
If a `reviews/` file for last month exists, use what worked and what did not.

## 2. Create the empty month
`python3 marketer.py new-month YYYY-MM` creates 3 posts per week (reel, carousel, story).
Make sure `data/campaigns.json` has a campaign with 2 to 3 pillars (use an empty `"phases": []` for an always-on month). Propose pillars from the brief and let the user approve them.

## 3. Hooks
For every empty post write **6 hook options** following `skills/hooks-and-captions/SKILL.md`. Show them for a few posts at a time (not the whole month at once). The user picks. Save the pick into the post's `hook` and set a different `comment_word` per post.

## 4. Captions and visuals
- Reels: a short script (hook, point, call to action) and filming instructions. You do not film or edit video.
- Carousels: `content/carousels/<id>.json` using the colours and fonts in `design.json`; the user can tweak them with `python3 marketer.py serve`.
- Captions: `content/captions/<id>.md` with the DM and button.
Mark finished posts `needs_ok`.

## 5. Approval and export
Show what is waiting (`python3 marketer.py build`, dashboard "Month" tab). Only after the user says yes to a post run `python3 marketer.py status <id> scheduled`.
Then `python3 marketer.py export-plan YYYY-MM` writes `output/plan-YYYY-MM.csv` (date, time, type, hook, caption, comment word) that the user can upload to their scheduling tool or post by hand.

## Every Monday
Ask the user to paste the latest posts of the accounts in `brand/inspiration.md`, summarise what to borrow, skip and change, and save it in `reviews/inspiration-<week>.md`.

## Rules
- Run `python3 marketer.py check` before showing anything and fix what it flags.
- Never schedule or post without a clear yes. Never invent numbers or testimonials.
- Each correction from the user can become a rule: offer `python3 marketer.py rule "..."`.
