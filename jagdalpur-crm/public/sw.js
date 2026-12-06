const CACHE='jpm-shell-v1',ASSETS=['/','/style.css','/app.js','/supabase.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('jpm-shell-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method==='GET'&&u.origin===location.origin&&ASSETS.includes(u.pathname))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
