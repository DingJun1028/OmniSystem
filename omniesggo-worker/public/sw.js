const CACHE_NAME='omniesggo-saas-v2';
const STATIC_ASSETS=['./index.html','./intel_radar.html','./report_preview.html','./offline_queue.js','./manifest.json','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(STATIC_ASSETS)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(u.pathname.startsWith('/api/')||u.pathname==='/health'){e.respondWith(fetch(e.request).catch(()=>new Response(JSON.stringify({offline:true,queued:true}),{status:503,headers:{'Content-Type':'application/json'}})));return;}
 e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request)));});
