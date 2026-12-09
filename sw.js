const C="sgtrip-v5";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(name=>name.startsWith("sgtrip-")&&name!==C).map(name=>caches.delete(name)));
  await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return; // never touch GitHub API calls
  const asset=/\/(photos|maps|dmaps|act)\/|icon-\d+\.png$/.test(u.pathname);
  e.respondWith(asset
    ? caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(e.request,c));return res}))
    : fetch(e.request).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(e.request,c));return res}).catch(()=>caches.match(e.request)));
});
