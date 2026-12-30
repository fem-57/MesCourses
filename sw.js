const CACHE='mes-courses-v2-2';
const SDK='https://www.gstatic.com/firebasejs/13.5.1/';
const FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png',...['app','auth','firestore'].map(x=>SDK+'firebase-'+x+'.js')];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mes-courses-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!(u.origin===self.location.origin||r.url.startsWith(SDK)))return;if(u.origin===self.location.origin&&!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;e.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(r);if(res.ok)await c.put(r,res.clone());return res;}catch{return await c.match(r)|| (r.mode==='navigate'?await c.match('./index.html'):null)||Response.error();}})());});
