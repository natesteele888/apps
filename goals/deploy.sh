#!/bin/bash
# Publishes Season Goals to its own free Firebase Hosting address (season-goals.web.app, or the first free name below),
# as a site inside the existing nates-toolbox Firebase project. Free on the Spark plan; nothing is billed.
# Run it from a checkout of main, on the Mac or in Cloud Shell:
#   bash goals/deploy.sh
# The first time, Firebase asks you to sign in. Run it again after any change to goals/ to publish the change.
# DRY=1 bash goals/deploy.sh only builds the folder it would publish and prints where it is.
set -euo pipefail
cd "$(dirname "$0")/.."
PROJECT=nates-toolbox
NAMES="season-goals steele-season-goals season-goals-app"   # keep in step with HOMES in goals/index.html

# The folder to publish: the app, its icons beside it, and moved.json, which tells the old github.io copy
# that the new address is up so it can offer to move saved goals over.
OUT="$(mktemp -d)"
[ -n "${DRY:-}" ] || trap 'rm -rf "$OUT"' EXIT
cp goals/index.html goals/manifest.json goals/sw.js "$OUT/"
mkdir "$OUT/icons"; cp icons/goals-192.png icons/goals-512.png icons/goals-maskable.png "$OUT/icons/"
for f in index.html manifest.json sw.js; do sed -i.bak 's#/apps/icons/goals-#icons/goals-#g' "$OUT/$f" && rm "$OUT/$f.bak"; done
echo '{"app":"season-goals"}' > "$OUT/moved.json"
if [ -n "${DRY:-}" ]; then echo "Built in $OUT"; exit 0; fi

FB="npx --yes firebase-tools@15"
$FB projects:list >/dev/null 2>&1 || $FB login --no-localhost

SITE=""
for n in $NAMES; do
  if $FB hosting:sites:get "$n" --project "$PROJECT" >/dev/null 2>&1; then SITE="$n"; break; fi
  if $FB hosting:sites:create "$n" --project "$PROJECT" --non-interactive >/dev/null 2>&1; then SITE="$n"; break; fi
  echo "$n.web.app is taken, trying the next name."
done
[ -n "$SITE" ] || { echo "None of these names were free: $NAMES"; exit 1; }

cat > "$OUT/firebase.json" <<JSON
{"hosting":{"site":"$SITE","public":".","ignore":["firebase.json"],
 "headers":[
  {"source":"**/*.@(html|js|json)","headers":[{"key":"Cache-Control","value":"no-cache"}]},
  {"source":"/","headers":[{"key":"Cache-Control","value":"no-cache"}]},
  {"source":"/moved.json","headers":[{"key":"Access-Control-Allow-Origin","value":"https://natesteele888.github.io"}]}]}}
JSON
(cd "$OUT" && $FB deploy --only hosting --project "$PROJECT" --non-interactive)
echo "Season Goals is live at https://$SITE.web.app/"
