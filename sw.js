const C="pb-v2";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match("/"))))});
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch{d={body:e.data?e.data.text():""}}
e.waitUntil(self.registration.showNotification(d.title||"PB Treino",{body:d.body||"",icon:"/icon-192.png",badge:"/icon-192.png",data:{url:d.url||"/"},tag:"lembrete"}))});
self.addEventListener("notificationclick",e=>{e.notification.close();
e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{for(const c of l){if("focus" in c)return c.focus()}return clients.openWindow((e.notification.data&&e.notification.data.url)||"/")}))});
