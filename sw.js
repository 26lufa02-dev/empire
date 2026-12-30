const PREFIX="empire-gold-"+self.registration.scope+"-";
const CACHE=PREFIX+"6.3-gold-1";
const FILES=["./","./index.html","./style.css","./game.js","./soundtrack.mp3","./effects.mp3","./manifest.json","./icon-192.png","./icon-512.png","./icon-180.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=="GET"||!url.href.startsWith(self.registration.scope)||url.origin!==self.location.origin)return;
  const analyticsPath=new URL("./analytics/",self.registration.scope).pathname;
  if(url.pathname===analyticsPath.slice(0,-1)||url.pathname.startsWith(analyticsPath))return;
  const allowed=FILES.some(path=>new URL(path,self.registration.scope).pathname===url.pathname);
  if(!allowed&&request.mode!=="navigate")return;
  event.respondWith(fetch(request).then(response=>{
    if(response.ok&&allowed){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(request,copy)))}
    return response;
  }).catch(async()=>await caches.match(request)||(request.mode==="navigate"?await caches.match(new URL("./index.html",self.registration.scope).href):null)||Response.error()));
});
