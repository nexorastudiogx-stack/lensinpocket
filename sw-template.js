const CACHE='lens-in-pocket-__BUILD_HASH__';
const MEDIA='lens-pocket-media-v1';
const ASSETS=__ASSET_LIST__;
const VIDEOS=__VIDEO_LIST__;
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
