const C='juzamma-v1',SUARA='juzamma-suara-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','gaya.css','data.js','durasi.js','isi.js','suara.js','taman.js','latihan.js','main.js','app.js','manifest.json','icon-180.png','icon-192.png','fonts/arab.woff2','fonts/judul.woff2','fonts/andika-latin-400.woff2','fonts/andika-latin-700.woff2','fonts/andika-latin-ext-400.woff2','fonts/andika-latin-ext-700.woff2'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('juzamma-')&&x!==C&&x!==SUARA).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // rekaman qari: sekali diunduh, dipakai terus
  if(u.pathname.includes('/audio/')){e.respondWith(caches.open(SUARA).then(async c=>{const h=await c.match(u.pathname);if(h)return h;const r=await fetch(u.pathname);if(r.status===200)await c.put(u.pathname,r.clone());return r}));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
