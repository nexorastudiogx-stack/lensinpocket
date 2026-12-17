const CACHE='lens-in-pocket-883675a0d5ccd396';
const MEDIA='lens-pocket-media-v1';
const ASSETS=["/public/featured/hero-01.jpg","/public/featured/hero-02.jpg","/public/featured/hero-03.jpg","/public/featured/hero-04.jpg","/public/featured/hero-05.jpg","/public/featured/hero-06.jpg","/public/featured/honey-bee.jpg","/public/featured/portrait-01.jpg","/public/featured/portrait-02.jpg","/public/featured/portrait-03.jpg","/public/featured/portrait-04.jpg","/public/fonts/BebasNeue.woff2","/public/fonts/Satoshi-Bold.woff2","/public/fonts/Satoshi-Medium.woff2","/public/fonts/Satoshi-Regular.woff2","/public/images/app-192.png","/public/images/app-512.png","/public/images/hero.png","/public/images/hoysala-still.jpg","/public/images/leica-mark.png","/public/images/mark.svg","/public/images/official-logo.jpg","/public/images/reel-still-0.jpg","/public/images/reel-still-1.jpg","/public/images/reel-still-2.jpg","/public/images/reel-still-3.jpg","/public/images/reel-still-4.jpg","/public/images/reel-still-5.jpg","/public/images/reel-still-6.jpg","/public/images/reel-still-7.jpg","/public/images/xiaomi15-4k.webp","/public/images/xiaomi15-mobile.webp","/public/images/xiaomi15-white-rear.png","/public/photos/photo-01.jpg","/public/photos/photo-02.jpg","/public/photos/photo-03.jpg","/public/photos/photo-04.jpg","/public/photos/photo-05.jpg","/public/photos/photo-06.jpg","/public/photos/photo-07.jpg","/public/photos/photo-08.jpg","/public/photos/photo-09.jpg","/public/photos/photo-10.jpg","/public/photos/photo-11.jpg","/public/photos/photo-12.jpg","/public/photos/photo-13.jpg","/public/photos/photo-14.jpg","/public/photos/photo-15.jpg","/public/photos/photo-16.jpg","/public/photos/photo-17.jpg","/public/photos/photo-18.jpg","/public/photos/photo-19.jpg","/public/photos/photo-20.jpg","/public/photos/photo-21.jpg","/public/photos/photo-22.jpg","/public/photos/photo-23.jpg","/public/photos/photo-24.jpg","/public/photos/photo-25.jpg","/public/photos/photo-26.jpg","/public/photos/photo-27.jpg","/public/photos/photo-28.jpg","/public/photos/photo-29.jpg","/public/photos/photo-30.jpg","/public/photos/photo-31.jpg","/public/photos/photo-32.jpg","/public/photos/photo-33.jpg","/public/photos/photo-34.jpg","/public/photos/photo-35.jpg","/public/photos/photo-36.jpg","/public/photos/photo-37.jpg","/public/photos/photo-38.jpg","/public/photos/photo-39.jpg","/public/photos/photo-40.jpg","/public/photos/photo-41.jpg","/public/photos/photo-42.jpg","/public/photos/photo-43.jpg","/public/photos/photo-44.jpg","/public/photos/photo-45.jpg","/public/photos/photo-46.jpg","/public/photos/photo-47.jpg","/public/see-take/1-1.jpg","/public/see-take/1-2.jpg","/public/see-take/2-1.jpg","/public/see-take/2-2.jpg","/public/see-take/3-1.jpg","/public/see-take/3-2.jpg","/public/see-take/4-1.jpg","/public/see-take/4-2.jpg","/public/see-take/4-3.jpg","/public/see-take/5-1.jpg","/public/see-take/5-2.jpg","/public/videos/previews/colour-ready-wide.mp4","/public/videos/previews/grassland.mp4","/public/videos/previews/green-ready-wide.mp4","/public/videos/previews/heritage-ready-wide.mp4","/public/videos/previews/honey-bee.mp4","/public/videos/previews/hoysala-wide.mp4","/public/videos/previews/motion-ready.mp4","/public/videos/previews/sunset-ready-wide.mp4","/public/videos/previews/train-ready-wide.mp4","/public/videos/previews/valley.mp4"];
const VIDEOS=[{"url":"/public/videos/colour-ready-wide.mp4","size":1910471,"hash":"e46802cb5c7b55b7"},{"url":"/public/videos/grassland.mp4","size":2032291,"hash":"f675d8c3c1a7f465"},{"url":"/public/videos/green-ready-wide.mp4","size":1694806,"hash":"9b7dbe48cb75f5b3"},{"url":"/public/videos/heritage-ready-wide.mp4","size":10129650,"hash":"9b5c040722e664c1"},{"url":"/public/videos/honey-bee.mp4","size":4246630,"hash":"2c1b16842cd0abbf"},{"url":"/public/videos/hoysala-wide.mp4","size":16803695,"hash":"85eca275524464aa"},{"url":"/public/videos/motion-ready.mp4","size":5460176,"hash":"c66d2127d0531407"},{"url":"/public/videos/sunset-ready-wide.mp4","size":1130986,"hash":"fe90bf2323d67ddf"},{"url":"/public/videos/train-ready-wide.mp4","size":1172229,"hash":"70a78ea6ce568137"},{"url":"/public/videos/valley.mp4","size":932772,"hash":"c016f3b1f8b28640"}];
const CORE=['/','/index.html','/style.css','/motion.css','/mobile.css','/editorial.css','/theme.css','/app.js','/photos.js','/install.js','/manifest.webmanifest'];
const marker='/__lens_offline_enabled__';
const videoKey=v=>v.url+'?offline-version='+v.hash;
const byPath=new Map(VIDEOS.map(v=>[v.url,v]));
async function pool(items,fn,limit=4){
  let next=0;
  await Promise.all(Array.from({length:limit},async()=>{
    while(next<items.length){const item=items[next++];await fn(item)}
  }));
}
async function saveUrl(cache,url,key=url){
  const response=await fetch(new Request(url,{cache:'reload'}));
  if(!response.ok||response.status!==200)throw Error('Download failed');
  await cache.put(key,response);
}
async function saveVideos(onProgress){
  const cache=await caches.open(MEDIA);
  let count=0;
  await pool(VIDEOS,async v=>{
    const key=videoKey(v);
    if(!await cache.match(key))await saveUrl(cache,v.url,key);
    onProgress(++count,VIDEOS.length);
  },3);
  await cache.put(marker,new Response('enabled'));
  const valid=new Set(VIDEOS.map(v=>new URL(videoKey(v),self.location.origin).href));
  for(const request of await cache.keys()){
    if(new URL(request.url).pathname!==marker&&!valid.has(request.url))await cache.delete(request);
  }
}
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(CORE.map(url=>new Request(url,{cache:'reload'})));
    await pool(ASSETS,async url=>{
      try{if(!await cache.match(url))await saveUrl(cache,url)}catch{}
    });
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()){
      if(key.startsWith('lens-in-pocket-')&&key!==CACHE)await caches.delete(key);
    }
    await self.clients.claim();
    const media=await caches.open(MEDIA);
    if(await media.match(marker)){try{await saveVideos(()=>{})}catch{}}
  })());
});
async function ranged(response,header){
  const bytes=await response.arrayBuffer(),size=bytes.byteLength;
  const match=/^bytes=(\d*)-(\d*)$/.exec(header||'');
  if(!match||(!match[1]&&!match[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  let start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]));
  let end=match[1]&&match[2]?Math.min(Number(match[2]),size-1):size-1;
  if(start>=size||start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  const headers=new Headers(response.headers);
  headers.set('Content-Range','bytes '+start+'-'+end+'/'+size);
  headers.set('Content-Length',String(end-start+1));
  headers.set('Accept-Ranges','bytes');
  return new Response(bytes.slice(start,end+1),{status:206,statusText:'Partial Content',headers});
}
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||url.pathname==='/sw.js')return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const video=byPath.get(url.pathname);
    const saved=video
      ?await (await caches.open(MEDIA)).match(videoKey(video))
      :await cache.match(url.pathname==='/'?'/':url.pathname);
    const range=request.headers.get('range');
    if(range&&saved)return ranged(saved,range);
    if(range)return fetch(request);
    if(request.mode==='navigate'||/\.(html|css|js|webmanifest)$/.test(url.pathname)){
      try{
        const response=await fetch(request,{cache:'no-cache'});
        if(response.ok&&response.status===200)await cache.put(url.pathname,response.clone());
        return response;
      }catch{
        return saved||(request.mode==='navigate'?await cache.match('/index.html'):null)||Response.error();
      }
    }
    if(saved)return saved;
    try{
      const response=await fetch(request);
      if(!video&&response.ok&&response.status===200)await cache.put(url.pathname,response.clone());
      return response;
    }catch{return Response.error()}
  })());
});
self.addEventListener('message',event=>{
  const port=event.ports[0];
  if(!port||!event.data)return;
  event.waitUntil((async()=>{
    try{
      if(event.data.type==='OFFLINE_STATUS'){
        const media=await caches.open(MEDIA),cache=await caches.open(CACHE);
        const checks=await Promise.all(VIDEOS.map(v=>media.match(videoKey(v))));
        const assets=await Promise.all(ASSETS.map(url=>cache.match(url)));
        port.postMessage({type:'status',enabled:Boolean(await media.match(marker)),assetsReady:assets.every(Boolean),complete:checks.every(Boolean)&&assets.every(Boolean),bytes:VIDEOS.reduce((n,v)=>n+v.size,0)});
      }else if(event.data.type==='SAVE_OFFLINE'){
        const cache=await caches.open(CACHE);
        let done=0,total=ASSETS.length+VIDEOS.length;
        const progress=()=>port.postMessage({type:'progress',done:++done,total});
        await pool(ASSETS,async url=>{if(!await cache.match(url))await saveUrl(cache,url);progress()});
        await saveVideos(progress);
        port.postMessage({type:'complete'});
      }else if(event.data.type==='REMOVE_OFFLINE'){
        await caches.delete(MEDIA);
        port.postMessage({type:'removed'});
      }
    }catch{port.postMessage({type:'error'})}
  })());
});
