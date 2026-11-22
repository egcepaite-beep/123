---
name: seasonal-playbook
description: My Solo Marketer — mines last year's campaign data to pick the best-performing offers for the same season (Black Friday, Christmas, summer sale, etc.), adapts them for this year/this month, and helps create and evaluate banner creatives (generate similar-or-better variants from uploaded banners, rank past banners, plan A/B tests). Use when the user mentions last year's results, "what worked", Black Friday/seasonal promos, adapting an offer, or uploads banners/ads and wants better ones or a winner picked. Reply in the user's language (Lithuanian by default).
---

# Seasonal Playbook (My Solo Marketer)

Two jobs: **A. Offer recycling** (last year's data → this year's plan) and **B. Banner lab** (uploaded banners → better variants + how to pick winners).

Always answer in the user's language (the user writes Lithuanian). Be explicit about what is measured fact vs. my judgement.

## Ground rules (do not skip)
- **Never invent numbers.** If data is missing, say so and ask for it or proceed with clearly labeled assumptions.
- **I cannot simulate real audience behaviour.** "Testing how banners would perform" = (1) heuristic pre-scoring to shortlist, (2) a live A/B test plan with sample size and stop rules. Say this plainly; never present a prediction as a result.
- Same calendar window ≠ same conditions. Always compare *event-aligned* windows (e.g. Black Friday −7d … Cyber Monday +1d of each year, not identical dates) and note changes in budget, prices, audience, tracking.
- Small samples lie. Respect the confidence column; do not call a winner on <10 orders / <1–2k impressions.

## A. Offer recycling workflow

1. **Collect input.** Ask for (or find in the repo/Drive/connectors): a CSV/export of last year's campaigns with date, offer/campaign, channel, spend, impressions, clicks, orders, revenue (aliases accepted). Also ask: this year's event dates, margin or discount floor, stock constraints, budget, brand tone. Optional: last year's email/SMS stats, landing-page conversion.
2. **Rank.** Run the helper (event-aligned window):
   ```
   python3 .claude/skills/seasonal-playbook/scripts/analyze.py offers DATA.csv --season 11-20:12-02 --year 2025 --by offer
   python3 .claude/skills/seasonal-playbook/scripts/analyze.py offers DATA.csv --season 11-20:12-02 --year 2025 --by offer,channel
   ```
   `adj_roas` shrinks low-spend offers toward the window average; trust it over raw ROAS. Run `--json` if you need to post-process. (Adjust the script path to the checkout root.)
3. **Diagnose each top and bottom offer** — *why* it worked: mechanic (% off, bundle, free shipping, gift, tiered, countdown/limited stock), AOV vs. discount depth, channel fit, timing (early-access vs. day-of), creative. Separate offer effect from channel/budget effect using the `--by offer,channel` view.
4. **Adapt for this year.** For each keeper produce: *keep as is / tweak / retire / new test*, with the concrete change (copy angle, discount depth, bundle composition, timing, channel mix, budget weight) and the reason tied to the data. Include a calendar (teaser → early access → peak → last-call → post-event extension) for the current month. Add 1–2 **new experiments** clearly marked as untested.
5. **Output** (concise, in this order): ① What worked last year (table: offer, revenue, ROAS, adj_roas, AOV, confidence) ② Why ③ This year's plan table (offer, change, channel, budget share, expected KPI range with stated basis, risk) ④ Timeline ⑤ Success metrics + decision rules ⑥ Data gaps. Offer to save it as a doc/artifact and to draft copy via the `marketing:*` skills.

## B. Banner lab workflow

**Uploaded banners (images):** read them with the Read tool and analyse.

1. **Audit each banner**: single focal point, offer clarity within ~2s (what, how much, until when), CTA contrast/size, text share and legibility at mobile size, brand consistency, safe zones per placement (e.g. 4:5 feed is cropped to a centered 1:1 in some placements — keep key content inside; see `subs_4x5.py` in the repo for the project's safe-area convention), urgency/social proof, platform policy risks (e.g. text-heavy, misleading claims).
2. **If performance data exists** for these banners, rank them (CTR lower bound + significance, not raw CTR):
   ```
   python3 .claude/skills/seasonal-playbook/scripts/analyze.py creatives BANNERS.csv --min-impressions 2000
   ```
   Extract the *pattern* of winners (layout, colour, headline type, offer framing) before designing anything new.
3. **Create variants** "similar or better": keep what the data says works, change **one variable class per variant** (headline/offer framing, visual focal point, CTA, colour/contrast, format). 3–5 variants per source banner. Produce them as editable HTML/SVG (render to PNG with the preinstalled Playwright/Chromium) or via the Canva connector if it is available; include required sizes (1080×1080, 1080×1350, 1200×628, 1080×1920 as relevant). State that the visuals are drafts for the designer/ad platform.
4. **Pre-score** the variants vs. originals with the audit rubric (explain scores; they are heuristics, not predictions).
5. **Test plan** — compute sample size and duration:
   ```
   python3 .claude/skills/seasonal-playbook/scripts/analyze.py samplesize --baseline 0.012 --lift 0.2 --daily 5000
   ```
   Specify: hypothesis, metric (CTR for creative, CVR/ROAS for offer), equal budget split, min runtime (≥ 3–7 days and full weekly cycle when possible; for a short event like Black Friday use early-access days as the test and scale the winner for the peak), stop rule, and what to do on "indistinguishable" (keep cheaper/simpler one). Avoid peeking-then-stopping early.
6. **After the test**, rerun `creatives` on the new export and report winner + learnings; append them to the playbook so next season starts smarter.

## Memory / feedback loop
Keep a short `seasonal-learnings.md` (ask before creating) with per-event results: offer, mechanic, channel, outcome, caveats. Next year's run of this skill should read it first.

## Data format cheat-sheet
Columns (case-insensitive, aliases accepted): `date, offer|campaign, channel, creative|banner, spend, impressions, clicks, orders|conversions|purchases, revenue|sales`. Comma/semicolon/tab separated; `1.234,56` and `1,234.56` both parse. Missing columns just reduce which metrics are shown.
