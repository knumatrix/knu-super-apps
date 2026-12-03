/* PWA KNU Launcher: cache hanya aset launcher, bukan sesi/Absensi */
const CACHE='knu-launcher-static-v5';
const STATIC=['./','./index.html','./config.js','./manifest.webmanifest','./knu-home-192-v4.png','./knu-home-512-v4.png','./knu-logo-header-v4.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(STATIC)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(x=>x.startsWith('knu-launcher-static-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const u=new URL(request.url);
  if(u.origin!==self.location.origin || !u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
  event.respondWith(fetch(request).then(response=>{if(response.ok && response.type==='basic') {const copy=response.clone();caches.open(CACHE).then(c=>c.put(request,copy));}return response;}).catch(()=>caches.match(request)));
});
