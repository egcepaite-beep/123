"""Packs the buyer's ZIP: the planner, START-HERE.txt and LICENSE.txt.

Usage (build.sh calls it): python3 tools/make_zip.py "<shop name>" "<claude link>"
Either argument may be empty. Run from the project folder.
"""
import sys
import zipfile

shop = sys.argv[1].strip() if len(sys.argv) > 1 else ""
claude = sys.argv[2].strip() if len(sys.argv) > 2 else ""

lic = open("buyer/LICENSE.txt", encoding="utf-8").read().replace("YOUR SHOP NAME", shop or "YOUR SHOP NAME")
start = open("buyer/START-HERE.txt", encoding="utf-8").read()

if claude:
    if not claude.startswith("https://"):
        sys.exit("CLAUDE_URL must start with https://")
    old = ("   - If your order message includes a Claude link, you can also use the\n"
           "     planner as an app of its own through the Claude desktop app\n"
           "     (Mac, Windows or Linux). A free Claude account is enough.\n")
    new = ("   - Your Claude link: " + claude + "\n"
           "     With it you can also use the planner as an app of its own through\n"
           "     the Claude desktop app (Mac, Windows or Linux). A free Claude\n"
           "     account is enough.\n")
    if old not in start:
        sys.exit("START-HERE.txt: the Claude paragraph was not found")
    start = start.replace(old, new)

with zipfile.ZipFile("dist/Firstlight-2027.zip", "w", zipfile.ZIP_DEFLATED) as z:
    z.write("dist/firstlight-2027.html", "Firstlight-2027/Firstlight-2027.html")
    z.writestr("Firstlight-2027/START-HERE.txt", start)
    z.writestr("Firstlight-2027/LICENSE.txt", lic)

print("ok dist/Firstlight-2027.zip" + (" (with Claude link)" if claude else ""))
