// The site's previous theme installed a service worker that kept serving saved
// copies of old pages. This replaces it: it clears those copies, removes itself
// and reloads any open page. Keep it for returning visitors.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
  })());
});
