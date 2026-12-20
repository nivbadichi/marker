/* Serves the unlocked pages under p/ from the cache assets/gate.js filled.
   Every other request goes to the network exactly as without it. */
var CACHE = 'p1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var root = self.registration.scope, url = e.request.url.split('#')[0].split('?')[0];
  if (url.indexOf(root + 'p/') !== 0) return;
  var rest = url.slice((root + 'p/').length);
  if (rest.indexOf('assets/') === 0) { e.respondWith(fetch(root + rest)); return; }   // the shared design and engine
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(root + 'p/' + (rest || 'index.html')).then(function (hit) { return hit || Response.redirect(root); });
  }));
});
