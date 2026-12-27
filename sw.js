// Small service worker so Chrome treats the page as an app you can install.
// It keeps a copy of the page shell only; everything else always loads live from Google.
const CACHE = "jkw-timesheet-v1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin || e.request.method !== "GET") return; // never touch Google requests
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
