/* Offline-Betrieb. Im Speicher liegt nur die verschlüsselte App. */
const C='wartung-app',FEST=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FEST)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 if(u.pathname.endsWith('.enc'))return e.respondWith((async()=>{const c=await caches.open(C),da=await c.match(e.request);if(da)return da;
  try{const r=await fetch(e.request);if(r.ok){await c.put(e.request,r.clone());for(const k of await c.keys())if(k.url.endsWith('.enc')&&k.url!==u.href)await c.delete(k)}return r}
  catch(x){for(const k of await c.keys())if(k.url.endsWith('.enc'))return c.match(k);throw x}})());
 const seite=e.request.mode==='navigate';
 e.respondWith((async()=>{const c=await caches.open(C),key=seite?'./':e.request,netz=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(key,r.clone());return r}),alt=await c.match(key);
  if(!alt)return netz;netz.catch(()=>{});return Promise.race([netz.catch(()=>alt),new Promise(r=>setTimeout(()=>r(alt),4000))])})())});
