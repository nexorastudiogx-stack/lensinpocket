const CACHE='lens-in-pocket-0bc08fe277ee1c5a';
const CORE=['/','/index.html','/style.css','/motion.css','/mobile.css','/editorial.css','/theme.css','/app.js','/photos.js','/install.js','/manifest.webmanifest','/public/images/mark.svg','/public/images/app-192.png','/public/images/app-512.png','/public/photos/photo-11.jpg','/public/photos/photo-09.jpg'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('lens-in-pocket-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request, url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||request.headers.has('range')||url.pathname==='/sw.js')return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const isDocument=request.mode==='navigate';
    const isCode=isDocument||/\.(html|css|js|webmanifest)$/.test(url.pathname);
    if(!isCode){
      const saved=await cache.match(request);
      if(saved)return saved;
    }
    try{
      const response=await fetch(request,{cache:isCode?'no-cache':'default'});
      if(response.ok&&response.status===200)await cache.put(request,response.clone());
      return response;
    }catch{
      return await cache.match(request)||(isDocument?await cache.match('/index.html'):null)||Response.error();
    }
  })());
});
