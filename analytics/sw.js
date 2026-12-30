"use strict";
const CACHE="empire-analytics-shell-v1";
const FILES=["./","./index.html","./analytics.css","./analytics.js","./manifest.json","./icon-192.png","./icon-512.png","./icon-180.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("empire-analytics-shell-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==self.location.origin||!FILES.some(f=>new URL(f,self.registration.scope).pathname===url.pathname))return;
 e.respondWith(fetch(req).catch(()=>caches.open(CACHE).then(c=>c.match(req,{ignoreSearch:true})).then(r=>r||Response.error())));
});
