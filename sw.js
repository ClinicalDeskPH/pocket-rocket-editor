// Change the version whenever releasing new app files.
const prefix='pocket-rocket-editor:'+self.registration.scope+':';
const cacheName=prefix+'56';
const files=['index.html','manifest.webmanifest','icons/rocket-icon-192.png','icons/rocket-icon-512.png','icons/rocket-icon-maskable-512.png','icons/rocket-apple-touch-icon.png',"poisoning-320-0.json", "poisoning-320-1.json", "poisoning-320-2.json", "poisoning-320-3.json", "poisoning-320-4.json", "poisoning-320-5.json", "poisoning-320-6.json", "poisoning-320-7.json", "poisoning-320-8.json", "poisoning-320-9.json"];
const absolute=path=>new URL(path,self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  await cache.addAll(files.map(path=>new Request(absolute(path),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  url.search='';url.hash='';
  const key=url.href===absolute('./')?absolute('index.html'):url.href;
  if(!files.some(f=>absolute(f)===key))return;
  event.respondWith((async()=>{
    // Prefer the deployed reader on a new visit. Never redirect a running case.
    if(req.mode==='navigate'&&key===absolute('index.html')){
      const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),4500);
      try{
        const live=await fetch(key,{cache:'no-store',signal:ctl.signal,redirect:'error'});
        if(live.status===200&&!live.redirected&&live.headers.get('content-type')?.includes('text/html')
           &&(await live.clone().text()).includes('id="releaseStatus"'))return live;
      }catch{}finally{clearTimeout(timer)}
      const saved=await caches.match(key,{cacheName});
      return saved||Response.error()
    }
    try{const hit=await caches.match(key,{cacheName});if(hit)return hit}catch{}
    const response=await fetch(req);
    if(response.ok&&!response.redirected)try{await (await caches.open(cacheName)).put(key,response.clone())}catch{}
    return response
  })());
});

