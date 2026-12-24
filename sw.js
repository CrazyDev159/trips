/* keeps the shell and the fonts on the phone */
const C='trips-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add('./')).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const nav=r.mode==='navigate',font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!nav&&!font)return;
 e.respondWith(caches.open(C).then(async c=>{const k=nav?'./':r,hit=await c.match(k),net=fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(k,x.clone());return x});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
