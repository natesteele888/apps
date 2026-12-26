// NFL Imperialism: network first, so updates show up right away; falls back to the last saved copy when offline.
// The game in progress lives in localStorage, never here.
const CACHE = "imperialism-v5";
const SHELL = ["./", "manifest.json", "/apps/icons/imperialism-192.png", "/apps/icons/imperialism-512.png", "/apps/install.js", "/apps/health.js"];
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(new Request(u, {cache: "reload"})).catch(() => {})))));
});
// All the apps on this site share one Cache Storage, so only ever delete our own caches.
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("imperialism-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== self.location.origin) return;
  const savedOr = () => caches.open(CACHE).then(c => c.match(r, {ignoreSearch: true}));
  const net = fetch(r, {cache: "no-cache"});
  e.waitUntil(net.then(res => { if (res.ok) { const copy = res.clone(); return caches.open(CACHE).then(c => c.put(r, copy)); } }, () => {}));
  // One weak bar of signal: after 3 seconds the saved copy shows instead, if there is one.
  e.respondWith(new Promise(resolve => {
    let done = false;
    const give = res => { if (!done && res) { done = true; resolve(res); } };
    const t = setTimeout(() => savedOr().then(give), 3000);
    net.then(res => { clearTimeout(t); give(res); },
      () => { clearTimeout(t); savedOr().then(m => { give(m); if (!done) { done = true; resolve(Response.error()); } }); });
  }));
});
