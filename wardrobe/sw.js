// Keeps the wardrobe on the device. Touches only its own caches.
const PRE='wardrobe-app-',NAME=PRE+'ace2f136ac',FILES=['index.html','pack.bin','manifest.webmanifest','icons/180.png','icons/192.png','icons/512.png'],ROOT=new URL('./',self.location).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(ROOT+f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PRE)&&k!==NAME)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(ROOT))return;const u=new URL(q.url);u.search='';u.hash='';const k=q.mode==='navigate'?ROOT+'index.html':u.href;e.respondWith((async()=>(await(await caches.open(NAME)).match(k))||fetch(q))())});
