/* مكتب مجدي خليفه — service worker (pass-through, no caching) */
self.addEventListener("install", function(e){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("message", function(e){ if(e.data === "skipWaiting") self.skipWaiting(); });
/* no fetch handler on purpose: every request goes straight to the network,
   so a new version is served as soon as it is published. */
