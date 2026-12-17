// App shell cache-first, data network-first. Bump VERSION when shell files change.
const VERSION = "ironlog-v28";
const SHELL = ["./", "index.html", "css/app.css", "js/app.js", "js/store.js", "js/fx.js", "js/posters.js", "js/art.js", "js/secret.js", "js/gallery.js", "js/demos.js", "js/bodystats.js", "js/forecast.js", "manifest.webmanifest", "icons/icon.svg", "icons/apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname === "api.github.com") return; // always live
  const isData = url.origin === location.origin && url.pathname.includes("/data/");
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (isData || req.mode === "navigate" || url.origin === location.origin) {
    // network first, fall back to cache (offline at the gym)
    e.respondWith(
      fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); const key = isData ? url.origin + url.pathname : req; caches.open(VERSION).then((c) => c.put(key, copy)); }
        return res;
      }).catch(() => caches.match(isData ? url.origin + url.pathname : req, { ignoreSearch: true }).then((r) => r || caches.match("index.html")))
    );
  } else if (isFont) {
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })));
  }
});
