#!/usr/bin/env bash
# Builds Firstlight 2027 from src/ into dist/:
#   dist/firstlight-2027.html       the product (full planner)
#   dist/firstlight-2027-demo.html  public demo: sample data only, "Get your own copy" button
#   dist/Firstlight-2027.zip        what the buyer downloads (planner + START-HERE + LICENSE)
# Optional settings:
#   SHOP_URL="https://..."     link for the demo's "Get your own copy" button (hidden when empty)
#   SHOP_NAME="My Shop"        shop name written into LICENSE.txt in the ZIP
#   CLAUDE_URL="https://..."   your shared Claude link for the full planner, written into
#                              START-HERE.txt (buyers can install it as an app from there)
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p dist

build() { # $1 = output file, $2 = demo-only (true/false), $3 = shop url
  local shop
  shop=$(node -e 'process.stdout.write(JSON.stringify(process.argv[1]||""))' "$3")
  {
    cat src/head.html
    printf '<script id="app">\n(function(){"use strict";\nconst BUILD={demoOnly:%s,shop:%s};\n' "$2" "$shop"
    for f in i18n content core views-a views-b dream boot; do cat "src/$f.js"; printf '\n'; done
    printf '})();\n</script>\n'
    cat src/tail.html
  } > "$1"
  # syntax check of the app script
  node -e '
const fs=require("fs");const h=fs.readFileSync(process.argv[1],"utf8");
const m=h.match(/<script id="app">\n([\s\S]*?)<\/script>\n<\/body>/);if(!m){console.error("script block not found");process.exit(1);}
try{new Function(m[1]);}catch(e){console.error("SYNTAX:",e.message);process.exit(1);}
console.log("ok",process.argv[1],(h.length/1024).toFixed(1)+" KB");' "$1"
}

build dist/firstlight-2027.html false ""
build dist/firstlight-2027-demo.html true "${SHOP_URL:-}"

python3 tools/make_zip.py "${SHOP_NAME:-}" "${CLAUDE_URL:-}"
