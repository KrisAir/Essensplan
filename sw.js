// Merkt sich die App-Dateien, damit sie auch ohne Empfang startet
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!="GET"||(u.origin!=location.origin&&u.host!="www.gstatic.com"))return;
  e.respondWith(caches.open("essensplan").then(c=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request))));
});
