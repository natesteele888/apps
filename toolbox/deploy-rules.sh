#!/bin/bash
# Publishes toolbox/firestore.rules to the live nates-toolbox Firebase project, with the owner's sign-in email put back
# in place of OWNER_EMAIL (the address is never committed here). Run it on the Mac, from a checkout of main:
#   bash toolbox/deploy-rules.sh you@example.com
# The first time, Firebase opens the browser to sign in. Everything in this file goes live, so test first: npm test
set -euo pipefail
cd "$(dirname "$0")"
EMAIL="${1:-}"
[[ "$EMAIL" =~ ^[^@[:space:]/\\]+@[^@[:space:]/\\]+\.[a-z]+$ ]] || { echo "Give your Toolbox sign-in email: bash toolbox/deploy-rules.sh you@example.com"; exit 1; }
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
sed "s/OWNER_EMAIL/$EMAIL/g" firestore.rules > "$T/firestore.rules"
if grep -q OWNER_EMAIL "$T/firestore.rules"; then echo "OWNER_EMAIL is still in the rules; stopping."; exit 1; fi
echo '{"firestore":{"rules":"firestore.rules"}}' > "$T/firebase.json"
cd "$T"
FB="npx --yes firebase-tools@15"
$FB projects:list >/dev/null 2>&1 || $FB login
$FB deploy --only firestore:rules --project nates-toolbox
echo "Published. The rules for every app in this file are live now."
