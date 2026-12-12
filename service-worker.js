const prefix='gaze-pro-'+self.registration.scope+'-',key=prefix+'tablet12-babyicon';
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./favicon.ico','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
e.respondWith(caches.open(key).then(async c=>(await c.match(u.pathname===new URL(self.registration.scope).pathname?'./index.html':r,{ignoreSearch:true}))||fetch(r)));
});
