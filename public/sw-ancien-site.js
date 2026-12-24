/* Nettoyage de l'ancien site (PWA) resté en cache chez les visiteurs.
 * Servi à la place de /sw.js uniquement sur ambulances.ma (sans www), voir next.config.mjs.
 * Supprime les copies gardées, se désinstalle, puis recharge les onglets ouverts sur le nouveau site.
 * À garder en ligne : un ancien visiteur peut revenir des mois plus tard.
 */
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    const tabs = await self.clients.matchAll({ type: "window" });
    await self.registration.unregister();
    // Pas de waitUntil sur la navigation : elle attend elle-même la fin de l'activation.
    tabs.forEach((t) => { t.navigate(t.url).catch(() => {}); });
  })());
});
