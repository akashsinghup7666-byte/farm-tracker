const CACHE="mushroom-farm-v3-2";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE))});
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener("fetch",e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
