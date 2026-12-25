/* Fin de la version de test : vide son cache et se retire. Les réglages (localStorage) ne sont pas touchés. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('differe-malin-pro-')).map(k=>caches.delete(k)))).then(()=>self.registration.unregister())));
