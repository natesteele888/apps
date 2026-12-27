#!/bin/bash
# Gathers the files for Cage Night's own address, cagenight.web.app, into public/. The app itself comes from ../cagenight.
# Only needed again if index.src, sw.src or firebase.json change: every other update reaches that address by itself.
set -e; cd "$(dirname "$0")"; rm -rf ./public; mkdir -p public/apps/icons
cp index.src public/index.html; cp sw.src public/sw.js; cp ../cagenight/index.html public/page.html
for f in gate.js r10.js fake-r10.js teams.js watchfeed.js app.js cards.js park3d.js crowd.webm roar.webm crowd.m4a roar.m4a bebas-neue.woff2 dm-sans.woff2 manifest.json; do cp ../cagenight/$f public/; done
cp ../icons/cagenight-swing-{48,180,192,512,maskable}.png public/apps/icons/
find public -type f | wc -l; du -sh public
