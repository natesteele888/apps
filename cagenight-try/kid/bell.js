/* Shows the one alert this page ever gets, and opens the page when it's tapped. It holds no name and no number. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
const pages = () => self.clients.matchAll({ type: "window", includeUncontrolled: true });
self.addEventListener("push", e => e.waitUntil(Promise.all([
  self.registration.showNotification("Your round is done", { body: "Tap to see your top hits.", icon: "icon.png", tag: "round", renotify: true }),
  pages().then(l => l.forEach(c => c.postMessage({ bell: "rang" })))])));
self.addEventListener("notificationclick", e => { e.notification.close(); e.waitUntil(pages().then(l => l[0] ? l[0].focus().then(c => (c || l[0]).postMessage({ bell: "look" })).catch(() => self.clients.openWindow("./")) : self.clients.openWindow("./"))); });
