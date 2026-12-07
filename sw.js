const C='leave-v4';
const A=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./jspdf.umd.min.js'].concat(['kannada','latin'].flatMap(s=>[400,600,700].map(w=>'./noto-sans-kannada-'+s+'-'+w+'-normal.woff2')));
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>{
 if(r){fetch(q).then(res=>{if(res&&res.ok)caches.open(C).then(c=>c.put(q,res))}).catch(()=>{});return r}
 return fetch(q).catch(()=>q.mode==='navigate'?caches.match('./index.html'):Response.error())}))});
