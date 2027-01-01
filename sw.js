// Offline support: use the network when available, the saved copy when not.
const CACHE='larsen-v1';
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.add(new Request('./',{cache:'reload'}))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate') return;
  e.respondWith(
    fetch(e.request,{cache:'no-cache'}).then(r=>{
      if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put('./',copy)));}
      return r;
    }).catch(()=>caches.match('./'))
  );
});
