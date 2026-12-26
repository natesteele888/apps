// Cage Night: network first, so updates show up right away; falls back to the last saved copy when offline.
// Only the app's own files, its fonts, park and crowd sounds, and Google's sign-in scripts are cached, so it opens at a cage with no signal
// (players and hits live in localStorage, never here).
const CACHE = "cagenight-v26";
const FB = "https://www.gstatic.com/firebasejs/11.6.0/firebase-";
const SHELL = ["./", "gate.js", "r10.js", "fake-r10.js", "app.js", "cards.js", "park3d.js", "crowd.webm", "roar.webm", "crowd.m4a", "roar.m4a", "bebas-neue.woff2", "dm-sans.woff2", "manifest.json", "/apps/icons/cagenight-192.png", "/apps/icons/cagenight-512.png"];
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(new Request(u, {cache: "reload"})).catch(() => {}))
    .concat(["app", "auth", "firestore"].map(n => { const r = new Request(FB + n + "-compat.js", {mode: "no-cors"}); return fetch(r).then(x => c.put(r, x)).catch(() => {}); })))));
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
  const savedOr = () => caches.match(r, {ignoreSearch: true});
  const net = fetch(r, {cache: "no-cache"});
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
      () => { clearTimeout(t); savedOr().then(m => { give(m); if (!done) { done = true; resolve(Response.error()); } }); });
  }));
});
