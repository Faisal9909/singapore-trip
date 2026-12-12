const C="phuket-trip-v6";
const CORE=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
const PHOTOS=["act/pk_airport.jpg","act/pk_andamanda.jpg","act/pk_carnival.jpg","act/pk_central.jpg","act/pk_centrico.jpg","act/pk_chicknchill.jpg","act/pk_chillva.jpg","act/pk_commune.jpg","act/pk_efe.jpg","act/pk_elephant.jpg","act/pk_freedom.jpg","act/pk_hadramout.jpg","act/pk_hanuman_atv.jpg","act/pk_hanuman_luge.jpg","act/pk_jamesbond.jpg","act/pk_kamala.jpg","act/pk_karonbeach.jpg","act/pk_karonview.jpg","act/pk_kata.jpg","act/pk_kuwait.jpg","act/pk_layali.jpg","act/pk_madoobua.jpg","act/pk_maikhao.jpg","act/pk_malin.jpg","act/pk_marush.jpg","act/pk_naiharn.jpg","act/pk_naiyang.jpg","act/pk_naka.jpg","act/pk_oldtown.jpg","act/pk_omtala.jpg","act/pk_patong_beach.jpg","act/pk_patongwalk.jpg","act/pk_phiphi.jpg","act/pk_phuketique.jpg","act/pk_porto.jpg","act/pk_promthep.jpg","act/pk_radisson.jpg","act/pk_rawai.jpg","act/pk_samet.jpg","act/pk_similan.jpg","act/pk_sunday.jpg","act/pk_surin.jpg","act/pk_threemonkeys.jpg","act/pk_treebay.jpg","act/pk_tribe.jpg","act/pk_wyndham.jpg","act/pk_yemen2.jpg"];
self.addEventListener("install",e=>e.waitUntil((async()=>{
  const c=await caches.open(C);
  // one failed photo must not block the install
  await Promise.all(CORE.concat(PHOTOS).map(u=>c.add(new Request(u,{cache:"reload"})).catch(()=>{})));
  await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(n=>(n.startsWith("sgtrip-")||n.startsWith("phuket-trip-"))&&n!==C).map(n=>caches.delete(n)));
  await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return; // never touch GitHub API calls
  const asset=/\/(photos|maps|dmaps|act)\/|icon-\d+\.png$/.test(u.pathname);
  e.respondWith(asset
    ? caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(e.request,c));return res}))
    : fetch(e.request).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(e.request,c));return res}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
