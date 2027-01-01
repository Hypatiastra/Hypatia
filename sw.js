const CACHE='hypatia-v5';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./vendor/supabase.js", "./vendor/pdf.min.js", "./vendor/pdf.worker.min.js", "./vendor/mammoth.browser.min.js", "./img/banner-m.jpg", "./img/banner.jpg", "./img/biblio.jpg", "./img/bureau.jpg", "./img/crane.jpg", "./img/echecs.jpg", "./img/enseigne.jpg", "./img/etude.jpg", "./img/faculte.jpg", "./img/foret.jpg", "./img/livres.jpg", "./img/machine.jpg", "./img/manuscrit.jpg", "./img/philomath.jpg", "./img/savoir.jpg", "./img/statues.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{caches.open(CACHE).then(c=>c.put(e.request,res.clone()));return res}).catch(()=>caches.match('./index.html'))));
});
