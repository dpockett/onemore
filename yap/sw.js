const V='yap-7';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','favicon.png','app.js','slang.js','lessons.js','lesson-engine.js','tts.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('yap-')&&k!==V&&k!==V+'-ext').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(/translate\.google|youtube|ytimg|googlevideo/.test(u.hostname)||u.pathname.includes('/audio/'))return;
 if(u.origin!==location.origin){e.respondWith(caches.open(V+'-ext').then(async c=>{const m=await c.match(r);const net=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque'))c.put(r,x.clone());return x}).catch(()=>m);return m||net}));return}
 if(r.mode==='navigate'||/\/(index\.html|manifest\.webmanifest|app\.js|slang\.js|lessons\.js|lesson-engine\.js|tts\.js)$/.test(u.pathname)){const key=r.mode==='navigate'?'index.html':r;e.respondWith(fetch(r.url,{cache:'no-store'}).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(key,y))}return x}).catch(()=>caches.match(key,{ignoreSearch:true})));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x})))});
