/* Keeps a copy of the whole atlas for when there is no connection. The network always comes first, so an update still shows on the next refresh.
   files.js is the list of pages, written by tools/export.js. */
importScripts('files.js');
const NAME='time-atlas',base=self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(base+f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||!u.href.startsWith(base)||u.href.startsWith(base+'api'))return;u.search=u.hash='';if(u.pathname.endsWith('/'))u.pathname+='index.html';
  e.respondWith(fetch(r).then(a=>{if(a.status==200&&!a.redirected){const b=a.clone();e.waitUntil(caches.open(NAME).then(c=>c.put(u.href,b)))}return a},async x=>{const a=await caches.match(u.href);if(a)return a;throw x}))});
