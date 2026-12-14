// Network first so updates arrive; the saved copy is used when offline.
const C="consult-check-1",FILES=["./","index.html","app.js","manifest.webmanifest","icon-180.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})
 .catch(()=>caches.match(e.request,{ignoreSearch:true})))});
