/* Offline support. Always tries the network first, so testers get the newest version. */
const CACHE='sass-demo-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE&&x.startsWith('sass-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET'||!e.request.url.startsWith('http')) return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok||r.type==='opaque'){ const c=r.clone(); caches.open(CACHE).then(x=>x.put(e.request,c)).catch(()=>{}); } return r; }).catch(()=>caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'}).then(r=>r||Response.error()))); });
self.addEventListener('notificationclick',e=>{ e.notification.close(); const u=new URL('app/'+(e.notification.data?.hash||'#/today'),self.registration.scope).href; e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{ const w=l.find(c=>c.url.includes('/app/')); return w?w.focus():self.clients.openWindow(u); })); });
