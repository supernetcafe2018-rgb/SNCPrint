// Install ke liye service worker. Kuch cache nahi karta, taaki update turant dikhe.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
