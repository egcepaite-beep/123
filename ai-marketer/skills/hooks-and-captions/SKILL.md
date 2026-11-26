---
name: hooks-and-captions
description: Writes hooks (first lines) and captions for Instagram and other platforms in the user's own voice. Use when asked for a hook, caption, first line, cover line, or call to action. Write in the content language set in settings.json (content_language).
---

# Hooks and captions

A hook is the first line people see (a carousel cover, or the first words of a reel). A caption is the text under the post.
Goal: a stranger stops, understands, and comments one word.

**Language:** write in `content_language` from `settings.json`. Talk to the user in `ui_language`.

## 1. Know the business (ask once)
Before the first hook you need four things. If `brand/brief.md` or the chat does not have them, ask in one short message:
what do you sell, who is it for, what is the one action you want, what is your comment word. Then remember them.

## 2. Hooks
Write **6 options** in different shapes, name the one you would pick and why (one line). **The person decides, not you.**
Shapes: the mistake plus why; the insider claim; the gap; the flip; the question they really ask; how-to plus for whom.

Rules (check every option):
- Whole sentences, never a run of short fragments.
- A stranger understands it with zero context (no inside words).
- It names the mistake or the claim, and hints at the why.
- Plain words.
- 3 to 10 words.
- Warm, never scary.
- No promises about income, results or time.

## 3. Captions
After a hook is picked:
1. The hook line.
2. One insider point.
3. An example they can picture (an object, a moment, a before and after).
4. The turn ("And here is the thing:") that says what it means for them.
5. One call to action with the comment word in CAPITALS.

Short lines, an empty line between blocks, under 500 characters, 0 to 5 hashtags, 0 to 2 emoji (never in the hook line), no long dashes.

## Comment word and auto-DM
- One word per post, short and easy to spell. A new post gets a new word when possible, so you can see which post brought each person.
- The link goes **on the button**, never written in the text.
- File: `content/captions/<item id>.md`; the DM part follows a `---dm---` line and ends with `button: Label | https://...` (`mygtukas:` also works).

## Before you show it
Run `python3 marketer.py check`. Fix anything it flags and never show a failed version.
The checker cannot judge meaning, so you also check by hand: does a stranger understand it, and is it warm.

## Feedback
Change only what was asked. If the user says "too salesy" or "sounds like AI", offer to save it as a rule (`python3 marketer.py rule "..."`).
