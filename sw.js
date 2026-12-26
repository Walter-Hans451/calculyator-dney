const V='china90-v2-gps',FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('china90-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 const path=new URL(e.request.url).pathname,scope=new URL(self.registration.scope).pathname;
 if(!path.startsWith(scope))return;
 e.respondWith(caches.open(V).then(async c=>{
  if(e.request.mode==='navigate'){
   try{const r=await fetch(e.request,{cache:'no-store'});if(r.ok){await c.put('./index.html',r.clone());return r}}catch{}
   return (await c.match('./index.html'))||Response.error();
  }
  return (await c.match(e.request,{ignoreSearch:true}))||fetch(e.request);
 }));
});
