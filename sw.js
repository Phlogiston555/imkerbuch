// Das Imkerbuch ist umgezogen: Dieser Service Worker löst den alten ab, leert nur dessen Datei-Zwischenspeicher
// und meldet sich ab. Daten und Schlüssel fasst er nicht an, das entscheidet der Nutzer auf der Umzugsseite.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("imkerbuch-")) await caches.delete(k);
    await self.clients.claim();
    await self.registration.unregister();
  })());
});
