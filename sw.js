var C="notes-v9";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./"])}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin||/licences\.json$/.test(new URL(q.url).pathname))return;
e.respondWith(fetch(q).then(function(r){var cp=r.clone();caches.open(C).then(function(c){c.put(q,cp)});return r}).catch(function(){return caches.match(q).then(function(m){return m||caches.match("./")})}))});
