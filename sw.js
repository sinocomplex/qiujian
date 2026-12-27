const cache='qiujian-2.0-'+self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./index.html','./app.webmanifest','./192.png','./512.png']))));
self.addEventListener('fetch',e=>{let u=new URL(e.request.url);if(e.request.method==='GET'&&u.href.startsWith(self.registration.scope))e.respondWith(caches.open(cache).then(c=>c.match(e.request.mode==='navigate'?'./index.html':e.request)).then(r=>r||fetch(e.request)))});
