// sw.js - Zwischenspeicher fuer die VGATES-Webseite (v2.5, 19.12.2026)
// Seite: erst aus dem Netz (damit Updates ankommen), ohne Netz aus dem Speicher.
// Kartenkacheln: erst aus dem Speicher, sonst aus dem Netz und dann merken (max. ~3000 Kacheln).
const SEITE = "vgates-seite-v28", KARTE = "vgates-karte-v1";
const DATEIEN = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(SEITE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("vgates-seite-") && k !== SEITE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  const kachel = /arcgisonline\.com|tile\.openstreetmap\.org/.test(u.hostname);
  if (kachel) {
    e.respondWith(caches.open(KARTE).then(async c => {
      const hit = await c.match(e.request); if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok || r.type === "opaque") { c.put(e.request, r.clone()); c.keys().then(ks => { if (ks.length > 3000) for (let i = 0; i < 200; i++) c.delete(ks[i]); }); }
      return r;
    }).catch(() => fetch(e.request)));
    return;
  }
  if (u.origin === location.origin) {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(SEITE).then(c => c.put(e.request, k)); } return r; })
      .catch(() => caches.match(e.request).then(h => h || caches.match("./index.html"))));
  }
});
