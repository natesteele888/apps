// Cage Night: network first, so updates show up right away; falls back to the last saved copy when offline.
// Only the app's own files, its fonts, pictures, park and crowd sounds, and Google's sign-in scripts are cached, so it opens at a cage with no signal
// (players and hits live in localStorage, never here).
const CACHE = "cagenight-v132";
// Cage Night's own address (cagenight.web.app) runs this same file and gets every app file from here, so one update reaches both.
// There, FROM is this folder's address; its own files are only a spare for when this folder can't be reached.
const FROM = self.FROM || "";
const real = r => { const u = new URL(r.url); return !FROM || u.origin !== self.location.origin || u.pathname.startsWith("/__/") ? "" : (u.pathname.startsWith("/apps/") ? new URL(FROM).origin + u.pathname : FROM + u.pathname.slice(1)); };
const reach = (r, cache) => { const u = real(r); return !u ? fetch(r, {cache}) : fetch(u, {cache, credentials: "omit"}).then(x => { if (!x.ok) throw new Error("not there"); return new Response(x.body, {status: 200, headers: {"content-type": x.headers.get("content-type") || "application/octet-stream"}}); }); };
const FB = "https://www.gstatic.com/firebasejs/11.6.0/firebase-";
const SHELL = ["./", "gate.js", "r10.js", "fake-r10.js", "teams.js", "watchfeed.js", "app.js", "cards.js", "parks.js", "tour.js", "park3d.js", "kids.glb", "folks.bin", "crowd.webm", "roar.webm", "crowd.m4a", "roar.m4a", "field.webm", "field.m4a", "outside.webm", "outside.m4a", "folks.webm", "folks.m4a", "bebas-neue.woff2", "dm-sans.woff2", "home-hero.webp", "home-bucket.webp", "home-game.webp", "home-derby.webp", "home-wide-bucket.webp", "home-wide-game.webp", "home-wide-derby.webp", "setup-tv.webp", "setup-phone.webp", "manifest.json", "/apps/icons/cagenight-swing-192.png", "/apps/icons/cagenight-swing-512.png", "/apps/icons/cagenight-swing-180.png", "/apps/icons/cagenight-swing-48.png"];
// The app can't open without its pages and scripts, so a new version only takes over once every one of them is saved. If the signal drops
// partway, the last saved version stays whole and the browser tries again next time. A picture, font or sound that didn't come is taken from the last version.
const must = u => u === "./" || u.endsWith(".js");
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => { const r = new Request(u); return reach(r, "reload").then(x => { if (!x.ok) throw new Error("not there"); return c.put(r, x); }).catch(async err => { if (must(u)) throw err; const was = await caches.match(r); if (was) await c.put(r, was); }); })
    .concat(["app", "auth", "firestore"].map(n => { const r = new Request(FB + n + "-compat.js", {mode: "no-cors"}); return fetch(r).catch(async err => { const was = await caches.match(r); if (!was) throw err; return was; }).then(x => c.put(r, x)); }))))
    .then(() => self.skipWaiting(), async err => { await caches.delete(CACHE); throw err; }));
});
// All the apps on this site share one Cache Storage, so only ever delete our own caches.
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("cagenight-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
const cacheable = u => u.origin === self.location.origin || u.hostname === "www.gstatic.com" || u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com";
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (!cacheable(u)) return;
  const r = e.request;
  const savedOr = () => caches.match(r, {ignoreSearch: true}), spare = m => m || (real(r) ? fetch(r).catch(() => undefined) : undefined);
  const net = reach(r, "no-cache");
  // Refresh the saved copy from the network's answer. waitUntil is called now, while the event runs: a call made
  // later, after the saved copy has already gone out, can be refused and the copy would never refresh.
  e.waitUntil(net.then(res => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); return caches.open(CACHE).then(c => c.put(r, copy)); }
  }, () => {}));
  // One weak bar of signal: a fetch can hang a long time without failing. After 3 seconds the saved copy
  // shows instead (if there is one); with nothing saved, keep waiting for the network.
  e.respondWith(new Promise(resolve => {
    let done = false;
    const give = res => { if (!done && res) { done = true; resolve(res); } };
    const t = setTimeout(() => savedOr().then(give), 3000);
    net.then(res => { clearTimeout(t); give(res); },
      () => { clearTimeout(t); savedOr().then(spare).then(m => { give(m); if (!done) { done = true; resolve(Response.error()); } }); });
  }));
});
