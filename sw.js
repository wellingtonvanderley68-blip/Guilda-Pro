// Guilda Pro - service worker simples: sempre tenta a internet primeiro,
// e usa a cópia guardada só quando está sem internet.
var CACHE="guilda-pro-v1";
self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
  var r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==self.location.origin)return;
  e.respondWith(fetch(r).then(function(res){
    var cp=res.clone();caches.open(CACHE).then(function(c){c.put(r,cp)});
    return res;
  }).catch(function(){return caches.match(r).then(function(m){return m||caches.match("./")})}));
});
