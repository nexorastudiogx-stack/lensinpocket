const frames = [
  ['Grassland Light','Nature','Sunlit grasses beneath a wide, cloud-filled sky.','reel/DhCdgWRNBBB'],
  ['Misty Valley','Nature','A forested valley softened by drifting clouds.','reel/DhBmXa7TqbT'],
  ['Last Light','Nature','The horizon at dusk, framed by silhouetted leaves.','reel/Dg1fuVLtr2h'],
  ['Hibiscus in Light','Nature','A close view of a hibiscus, its petals catching the light.','reel/Dgy7VWiThfJ'],
  ['The Passing Train','Street','Railway lines and a train in motion.','reel/Dgw7HOzt4Q_'],
  ['Quiet Green','Nature','A quiet patch of light in an open green landscape.','reel/Dgu_MX2NQbf'],
  ['Heritage Lines','Heritage','Historic architecture seen through a mobile lens.','reel/DasHhDXseLA'],
  ['Festival Fire','Mobile studies','A glowing fire fills the foreground of a lively evening scene.','reel/DajjBUiMSnb'],
  ['Sun Through the Clouds','Mobile studies','A bright sun finds a gap in heavy, textured clouds.','p/DZuxSQApreP'],
  ['Rain on the Road','Street','A city road seen through a rain-darkened window.','p/DZhknAnsqTV'],
  ['Carved Guardians','Heritage','Sculpted figures and ornament fill the upper levels of a temple.','p/DZFa7rlDMXL'],
  ['Pond Inside Udupi Sri Krishna Temple','Heritage','The pond inside Udupi Sri Krishna Temple reflects the surrounding buildings.','p/DZDam2ak4Bv']
].map(([title, category, caption, post], i) => ({title, category, caption, url:'https://www.instagram.com/lens_inpocket/'+post+'/', image:i<8?'public/images/reel-still-'+i+'.jpg':'public/photos/photo-'+String([3,1,20,31][i-8]).padStart(2,'0')+'.jpg',wide:i>=2&&i<=6}));
const articles = [
  {title:'Evening at Udupi Sri Krishna Temple',tag:'LIGHT STUDY · FIELD NOTE',image:'public/photos/photo-11.jpg',body:['I love how the evening light changes a place. At Udupi Sri Krishna Temple, the warm glow falls across the buildings while the sky slowly turns blue.','The temple surroundings were lively, but the light caught my eye first. I wanted to keep both the people and the quiet sky in the same photo.','The best part was how quickly the scene changed. A few minutes later, the colours would have looked completely different.']},
  {title:'A journey through the window',tag:'STREET NOTES · FIELD NOTE',image:'public/photos/photo-01.jpg',body:['A window can turn an everyday journey into a photograph. Here, the dark window frame draws my eye towards the road and the traffic outside.','I like the layers in this shot. The glass is close, the vehicles are further away, and the city fades into the cloudy distance.','It feels like a small moment from a long journey. Sometimes the view right in front of us is enough for a story.']},
  {title:'Finding stories in stone',tag:'HERITAGE · FIELD NOTE',image:'public/photos/photo-32.jpg',body:['The stone columns stood out to me in this frame. Their curved edges lead the eye towards the courtyard beyond.','I chose black and white to keep the focus on the shapes, shadows and old textures. The darker column gives the scene a sense of depth.','I like how the photograph leaves a little space to explore. There is always another detail to notice in these old structures.']}
];
const lessons = [
  ['Rule of thirds','Imagine a 3 × 3 grid. Place your main subject near an intersection, then compare it with a centred version. Choose the framing that tells the story best.'],
  ['Leading lines','Use roads, rails or shadows to guide attention towards your subject. Check the corners for distracting lines that pull the eye away.'],
  ['Light and direction','Side light reveals texture, backlight creates silhouettes and soft light reduces harsh shadows. Photograph the same object from three directions.'],
  ['Exposure and highlights','Tap to focus and expose. If bright areas turn white, reduce exposure a little. Review the image at full size before moving on.'],
  ['Depth and framing','Include a foreground, subject and background where possible. A doorway or a branch can frame the scene and create depth.'],
  ['Mobile focal lengths','Try wide, main and telephoto views where available. Move your feet to compare perspective and avoid excessive digital zoom.'],
  ['Focus and stability','Tap your subject to focus, brace your hands and use a short burst for movement. Check that the intended detail is sharp.'],
  ['Colour and editing','Adjust white balance, brightness and contrast gently. Keep skin tones and natural colours believable, and compare the edit with the original.'],
  ['Visual storytelling','Build a small sequence with a wide establishing frame, a medium view and a detail. Arrange them to suggest a beginning, middle and end.'],
  ['Photo ethics','Ask permission for close portraits, respect private spaces and local rules, and avoid disturbing wildlife for a shot.']
];
const $ = s => document.querySelector(s);
const compactGallery=matchMedia('(max-width: 760px)');
const stage = $('.gallery-stage'), rail = $('.gallery-scroll'), gallery = $('.gallery');
const portraitFrames=frames.filter(f=>!f.wide);
let selected = portraitFrames.slice(), position = 0, target = 0, active = 0, dragging = false, suppressClick = false, downX = 0, startY = 0, pointerId = null, travel = 1;
const viewer = $('#viewer'), content = $('#viewer-content');
const videoFiles=['grassland','valley','sunset-ready','colour-ready','train-ready','green-ready','heritage-ready','motion-ready'];
function videoFor(f){if(f.file)return 'public/videos/'+f.file+'.mp4';const i=frames.indexOf(f);return i>=0&&i<videoFiles.length?'public/videos/'+videoFiles[i]+(f.wide?'-wide':'')+'.mp4':null}
function openViewer(html) { content.innerHTML = html; if (!viewer.open) viewer.showModal(); }
function openFrame(i) {
  openMedia(selected[i]);
}
function openMedia(f){
  if(!f)return;
  const video=videoFor(f);
  const media=video?'<video class="viewer-video" controls autoplay playsinline src="'+video+'" poster="'+f.image+'"></video>':'<img src="'+f.image+'" alt="'+f.title+'">';
  openViewer(media+'<div class="viewer-copy"><h3>'+f.title+'</h3><p>'+f.caption+'</p><a href="'+f.url+'" target="_blank" rel="noopener">View original Instagram post ↗</a></div>');
  content.querySelector('video')?.play().catch(()=>{});
}
viewer.addEventListener('close',()=>{content.querySelectorAll('video').forEach(v=>v.pause());content.innerHTML='';syncVideos()});
$('.close-dialog').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',e=>{if(e.target===viewer) viewer.close()});
const menu=$('.menu-button'), nav=$('#navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.hidden=true}
menu.addEventListener('click',()=>{const open=nav.hidden;nav.hidden=!open;menu.setAttribute('aria-expanded',String(open))});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))closeMenu()});
const categories=['All frames','Nature','Street','Heritage','Mobile studies'];
$('.filters').innerHTML=categories.map((c,i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+c+'</button>').join('');
function measure(){
  travel=Math.max(1,(selected.length-1)*Math.max(150,innerHeight*.62));
  rail.style.setProperty('--travel',travel+'px');
}
function buildFrames(){
  gallery.querySelectorAll('video').forEach(v=>v.pause());
  gallery.innerHTML=selected.map((f,i)=>{
    const video=videoFor(f);
    const preview=video?video.replace('public/videos/','public/videos/previews/'):null;
    const media=video?'<video muted playsinline loop preload="none" poster="'+f.image+'" src="'+preview+'"></video>':'<img draggable="false" src="'+f.image+'" alt="" />';
    return '<button type="button" class="gallery-frame" data-frame="'+i+'" aria-label="View '+f.title+'">'+media+'<span class="frame-overlay"><span class="frame-type">'+(video?'▶  REEL PREVIEW':'PHOTO')+'</span><strong>'+f.title+'</strong><span>'+(video?'Play full video ↗':'Open photo ↗')+'</span></span></button>';
  }).join('');
  gallery.querySelectorAll('video').forEach(v=>{
    v.muted=true;
    v.addEventListener('timeupdate',()=>{if(v.currentTime>=Math.min(5,Number.isFinite(v.duration)?v.duration:5))v.currentTime=0});
  });
  $('#frame-count').textContent=selected.length+' FRAMES';
  gallery.scrollLeft=0; measure(); position=target=active=0; paint();
}
let galleryVisible=false;
function syncVideos(){
  gallery.querySelectorAll('video').forEach((v,i)=>{
    const play=galleryVisible&&!viewer.open&&Math.abs(i-position)<1.15&&!reduce.matches;
    if(play&&v.paused)v.play().catch(()=>{});
    else if(!play&&!v.paused)v.pause();
  });
}
new IntersectionObserver(entries=>{galleryVisible=entries[0].isIntersecting;syncVideos()},{threshold:.1}).observe(stage);
function goTo(i){
  i=Math.max(0,Math.min(selected.length-1,i));
  if(compactGallery.matches){
    const card=gallery.children[i];
    if(card)gallery.scrollTo({left:card.offsetLeft-gallery.children[0].offsetLeft,behavior:reduce.matches?'instant':'smooth'});
    return;
  }
  const top=rail.getBoundingClientRect().top+scrollY;
  window.scrollTo({top:top+(selected.length>1?i/(selected.length-1)*travel:0),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
$('.filters').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  selected=b.textContent==='All frames'?portraitFrames.slice():portraitFrames.filter(f=>f.category===b.textContent);
  buildFrames();
});
function paint(){
  const width=stage.clientWidth, step=width*(width<760?.69:.38);
  const nodes=gallery.children;
  for(let i=0;i<nodes.length;i++){
    const d=i-position, el=nodes[i], distance=Math.abs(d);
    el.style.transform='translate(-50%, -50%) translateX('+d*step+'px) rotate('+(-Math.sign(d)*Math.min(distance,1)*10)+'deg) scale('+(1-Math.min(distance,1)*.08)+')';
    el.style.opacity=distance>2.2?'0':String(1-Math.min(distance,1)*.12);
    el.style.visibility=distance>2.3?'hidden':'visible';
    el.style.zIndex=String(10-Math.round(distance*3));
    el.tabIndex=i===Math.round(position)?0:-1;
    el.classList.toggle('active',i===Math.round(position));
  }
  active=Math.max(0,Math.min(selected.length-1,Math.round(position)));
  syncVideos();
  const f=selected[active]; if(!f)return;
  if($('#active-title').textContent!==f.title){
    $('#active-title').textContent=f.title;$('#active-caption').textContent=f.caption;
    if(!reduce.matches)$('#active-title').animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:'ease-out'});
    $('#active-index').textContent=String(active+1).padStart(2,'0')+' / '+String(selected.length).padStart(2,'0');
  }
  $('#prev-frame').disabled=active===0;$('#next-frame').disabled=active===selected.length-1;
}
$('#prev-frame').addEventListener('click',()=>goTo(active-1));
$('#next-frame').addEventListener('click',()=>goTo(active+1));
stage.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();goTo(active+(e.key==='ArrowRight'?1:-1))}
});
stage.addEventListener('click',e=>{
  if(suppressClick){e.preventDefault();e.stopPropagation();suppressClick=false;return}
  const f=e.target.closest('[data-frame]');if(f){const i=Number(f.dataset.frame);if(i===active)openFrame(i);else goTo(i)}
});
stage.addEventListener('pointerdown',e=>{
  if(compactGallery.matches)return;
  if(e.target.closest('.gallery-controls')||e.button!==0)return;
  downX=e.clientX;startY=scrollY;pointerId=e.pointerId;dragging=false;suppressClick=false;
});
stage.addEventListener('pointermove',e=>{
  if(pointerId!==e.pointerId)return;
  const dx=e.clientX-downX;
  if(!dragging&&Math.abs(dx)>8){dragging=true;suppressClick=true;stage.classList.add('dragging');stage.setPointerCapture(e.pointerId)}
  if(dragging){
    const perFrame=Math.max(150,innerHeight*.62);
    const pixels=stage.clientWidth*(stage.clientWidth<760?.69:.38);
    window.scrollTo({top:startY-dx/pixels*perFrame,behavior:'instant'});
  }
});
function endDrag(e){
  if(pointerId!==e.pointerId)return;
  if(dragging&&e.type==='pointerup'){
    const top=rail.getBoundingClientRect().top+scrollY;
    const current=Math.max(0,Math.min(selected.length-1,(scrollY-top)/travel*(selected.length-1)));
    const start=Math.max(0,Math.min(selected.length-1,(startY-top)/travel*(selected.length-1)));
    let index=Math.round(current);
    if(index===Math.round(start)&&Math.abs(e.clientX-downX)>35)index+=Math.sign(downX-e.clientX);
    goTo(index);
  }
  pointerId=null;dragging=false;stage.classList.remove('dragging');
  if(suppressClick)setTimeout(()=>{suppressClick=false},100);
}
stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',endDrag);
$('#articles').innerHTML=articles.map((a,i)=>'<button class="article reveal" data-article="'+i+'"><img src="'+a.image+'" alt=""><span class="tag">'+a.tag+'</span><h3>'+a.title+'</h3><span class="text-link">Read story ↗</span></button>').join('');
$('#articles').addEventListener('click',e=>{
  const b=e.target.closest('[data-article]');if(!b)return;const a=articles[Number(b.dataset.article)];
  openViewer('<img src="'+a.image+'" alt=""><div class="viewer-copy"><span class="tag">'+a.tag+'</span><h3>'+a.title+'</h3>'+a.body.map(p=>'<p>'+p+'</p>').join('')+'</div>');
});
$('#lessons').innerHTML=lessons.map(([title,body],i)=>'<details><summary><span>'+String(i+1).padStart(2,'0')+'</span>'+title+'</summary><p>'+body+'</p></details>').join('');
$('#year').textContent=new Date().getFullYear();
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
if(!reduce.matches){
  document.documentElement.classList.add('js-motion');
  const observer=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){x.target.classList.add('visible');observer.unobserve(x.target)}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(x=>observer.observe(x));
}
const manifesto=$('.manifesto'), inner=$('.manifesto-inner'), heroImage=$('.hero-image');
let scheduled=false;
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(tick)}}
function tick(){
  scheduled=false;
  const pr=$('.process-track').getBoundingClientRect();
  const lp=Math.max(0,Math.min(1,(-pr.top+innerHeight*.32)/Math.max(1,pr.height)));
  $('.lens-art').style.setProperty('--lens-angle',(lp*210)+'deg');
  const step=Math.min(3,Math.floor(lp*4));
  document.querySelectorAll('.steps article').forEach((el,i)=>el.classList.toggle('current',i===step));
  $('#lens-step').textContent=String(step+1).padStart(2,'0')+' / 04';
  const rect=rail.getBoundingClientRect();
  if(!compactGallery.matches&&rect.bottom>0&&rect.top<innerHeight){
    target=selected.length>1?Math.max(0,Math.min(selected.length-1,-rect.top/travel*(selected.length-1))):0;
    position=reduce.matches?target:position+(target-position)*.16;
    if(Math.abs(target-position)<.001)position=target;
    paint();
    if(position!==target)schedule();
  }
  if(!reduce.matches){
    const y=scrollY;
    if(y<innerHeight)heroImage.style.setProperty('--hero-scroll',y*.12+'px');
    const m=manifesto.getBoundingClientRect(), p=Math.max(0,Math.min(1,-m.top/Math.max(1,m.height-innerHeight)));
    const split=Math.min(1,p*3);
    inner.style.setProperty('--split-progress',split);
    inner.style.setProperty('--manifesto-opacity',Math.min(1,p*5));
  }
}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',()=>{measure();schedule()});
gallery.addEventListener('scroll',()=>{
  if(!compactGallery.matches||!gallery.children.length)return;
  const step=gallery.children.length>1?gallery.children[1].offsetLeft-gallery.children[0].offsetLeft:1;
  position=target=Math.max(0,Math.min(selected.length-1,gallery.scrollLeft/Math.max(1,step)));
  paint();
},{passive:true});
compactGallery.addEventListener('change',()=>{position=target=active=0;gallery.scrollLeft=0;paint();schedule()});
buildFrames();schedule();

const wideGrid=$('#wide-grid');
const wideFrames=[...frames.filter(f=>f.wide),{
  title:'The Art of Hoysala Dynasty',category:'Heritage',
  caption:'A journey through the intricate temple architecture of Belur, Karnataka.',
  url:'https://www.instagram.com/lens_inpocket/reel/DY5BOJhzFxQ/',
  image:'public/images/hoysala-still.jpg',file:'hoysala-wide',wide:true
}];
wideGrid.innerHTML=wideFrames.map((f,i)=>{
  const preview=videoFor(f).replace('public/videos/','public/videos/previews/');
  return '<button class="wide-card" data-wide="'+i+'" type="button"><video muted loop playsinline preload="none" poster="'+f.image+'" src="'+preview+'"></video><span class="frame-overlay"><span class="frame-type">▶ WIDE REEL</span><strong>'+f.title+'</strong><span>Play full video ↗</span></span></button>';
}).join('');
const wideObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  const v=entry.target.querySelector('video');
  if(entry.isIntersecting&&!reduce.matches){v.muted=true;v.play().catch(()=>{})}else v.pause();
}),{threshold:.3});
wideGrid.querySelectorAll('.wide-card').forEach(card=>wideObserver.observe(card));
wideGrid.addEventListener('click',e=>{const card=e.target.closest('[data-wide]');if(card)openMedia(wideFrames[Number(card.dataset.wide)])});

const scenes=[...document.querySelectorAll('.feature-scene')];
function moveScenes(){
  if(reduce.matches)return;
  scenes.forEach(scene=>{
    const rect=scene.getBoundingClientRect();
    if(rect.bottom<0||rect.top>innerHeight)return;
    const p=Math.max(-1,Math.min(1,(rect.top+rect.height/2-innerHeight/2)/innerHeight));
    scene.querySelector('img').style.transform='translateY('+(-p*5)+'%) scale(1.12)';
  });
}
window.addEventListener('scroll',moveScenes,{passive:true});
window.addEventListener('resize',moveScenes);
moveScenes();

const photos=window.POCKET_PHOTOS||[];
let archiveMode='All', archiveLimit=12, archiveSelection=[], archiveIndex=0;
const archiveGrid=$('#archive-grid'), archiveFilters=$('.archive-filters'), morePhotos=$('.archive-more');
const orientations=['All','Nature','Street','Architecture','People'];
function renderArchive(){
  archiveSelection=photos.filter(p=>archiveMode==='All'||p.category===archiveMode);
  archiveFilters.innerHTML=orientations.map(x=>'<button type="button" aria-pressed="'+(x===archiveMode)+'" data-mode="'+x+'">'+x+'</button>').join('');
  archiveGrid.innerHTML=archiveSelection.slice(0,archiveLimit).map((p,i)=>{
    const n=photos.indexOf(p)+1;
    return '<button class="archive-card" type="button" data-photo="'+i+'" aria-label="Open '+p.title+'"><img loading="lazy" decoding="async" src="'+p.file+'" width="'+p.width+'" height="'+p.height+'" alt="'+p.caption+'"><span><small>'+p.category+' · '+String(n).padStart(2,'0')+'</small><strong>'+p.title+'</strong><i>↗</i></span></button>';
  }).join('');
  morePhotos.hidden=archiveLimit>=archiveSelection.length;
}
function openArchive(i){
  const p=archiveSelection[i];if(!p)return;
  archiveIndex=i;
  const n=photos.indexOf(p)+1;
  openViewer('<img class="archive-full" src="'+p.file+'" alt="'+p.caption+'"><div class="viewer-copy"><span class="tag">'+p.category+'</span><h3>'+p.title+'</h3><p>'+p.caption+'</p><div class="archive-nav"><button type="button" data-archive-prev '+(i===0?'disabled':'')+'>← Previous</button><span>'+(i+1)+' / '+archiveSelection.length+'</span><button type="button" data-archive-next '+(i===archiveSelection.length-1?'disabled':'')+'>Next →</button></div></div>');
}
archiveFilters.addEventListener('click',e=>{const b=e.target.closest('[data-mode]');if(b){archiveMode=b.dataset.mode;archiveLimit=12;renderArchive()}});
archiveGrid.addEventListener('click',e=>{const b=e.target.closest('[data-photo]');if(b)openArchive(Number(b.dataset.photo))});
morePhotos.addEventListener('click',()=>{archiveLimit+=12;renderArchive()});
content.addEventListener('click',e=>{
  if(e.target.closest('[data-archive-prev]'))openArchive(archiveIndex-1);
  if(e.target.closest('[data-archive-next]'))openArchive(archiveIndex+1);
});
viewer.addEventListener('keydown',e=>{
  if(!content.querySelector('.archive-full'))return;
  if(e.key==='ArrowLeft'&&archiveIndex>0)openArchive(archiveIndex-1);
  if(e.key==='ArrowRight'&&archiveIndex<archiveSelection.length-1)openArchive(archiveIndex+1);
});
renderArchive();

;
// Pull down from the top of the page to fetch the latest portfolio.
(()=>{
  if(!('ontouchstart' in window))return;
  const indicator=document.createElement('div');
  indicator.className='pull-refresh';
  indicator.setAttribute('role','status');
  indicator.setAttribute('aria-live','polite');
  indicator.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 1-2.3-5.7L20 8M20 3v5h-5"/></svg><span>Pull to refresh</span>';
  document.body.appendChild(indicator);
  const label=indicator.querySelector('span');
  let start=null,pulling=false,distance=0,refreshing=false;
  const reset=()=>{
    start=null;pulling=false;distance=0;
    if(!refreshing){
      indicator.classList.remove('is-pulling','is-ready');
      indicator.style.removeProperty('--pull');
      label.textContent='Pull to refresh';
    }
  };
  document.addEventListener('touchstart',e=>{
    if(refreshing||e.touches.length!==1||window.scrollY>1||
      document.querySelector('dialog[open], .menu-button[aria-expanded="true"]')||
      e.target.closest('dialog, .gallery, .gallery-stage, .site-header')){reset();return}
    const t=e.touches[0];start={x:t.clientX,y:t.clientY};
  },{passive:true});
  document.addEventListener('touchmove',e=>{
    if(!start||refreshing)return;
    if(e.touches.length!==1){reset();return}
    const t=e.touches[0],dy=t.clientY-start.y,dx=Math.abs(t.clientX-start.x);
    if(!pulling){
      if(dy< -8||dx>Math.max(12,dy*.7)){reset();return}
      if(dy<12||window.scrollY>1)return;
      pulling=true;
    }
    if(e.cancelable)e.preventDefault();
    distance=Math.max(0,dy);
    indicator.style.setProperty('--pull',Math.min(1,distance/85));
    indicator.classList.add('is-pulling');
    indicator.classList.toggle('is-ready',distance>=85);
    label.textContent=distance>=85?'Release to refresh':'Pull to refresh';
  },{passive:false});
  document.addEventListener('touchend',()=>{
    if(pulling&&distance>=85&&!refreshing){
      refreshing=true;
      indicator.classList.add('is-refreshing');
      label.textContent='Refreshing…';
      if('serviceWorker' in navigator&&window.isSecureContext){
        navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{});
      }
      setTimeout(()=>location.reload(),180);
      return;
    }
    reset();
  },{passive:true});
  document.addEventListener('touchcancel',reset,{passive:true});
  window.addEventListener('pageshow',()=>{refreshing=false;indicator.classList.remove('is-refreshing');reset()});
})();

;
// Manage the full offline collection, including playable films.
(()=>{
  const links=document.querySelector('.footer-links');
  if(!links)return;
  const panel=document.createElement('section');
  panel.className='offline-panel';
  panel.setAttribute('aria-label','Offline portfolio');
  panel.innerHTML='<div><strong>Offline collection</strong><p class="offline-status" role="status" aria-live="polite">Preparing offline access…</p></div><div class="offline-actions"><button type="button" class="offline-save" disabled>Save for offline</button><button type="button" class="offline-remove" hidden>Remove films</button></div><progress max="100" value="0" hidden aria-label="Offline download progress"></progress>';
  links.insertAdjacentElement('afterend',panel);
  const status=panel.querySelector('.offline-status'),save=panel.querySelector('.offline-save');
  const remove=panel.querySelector('.offline-remove'),progress=panel.querySelector('progress');
  if(location.protocol==='file:'){
    status.textContent='The bundled collection is available offline.';
    save.hidden=true;remove.hidden=true;return;
  }
  if(!('serviceWorker' in navigator)||!window.isSecureContext){
    status.textContent='Offline storage requires a secure browser connection.';
    save.hidden=true;return;
  }
  let worker=null,busy=false;
  function send(type,onMessage){
    if(!worker)return;
    const channel=new MessageChannel();
    channel.port1.onmessage=e=>{
      onMessage(e.data);
      if(e.data.type!=='progress')channel.port1.close();
    };
    worker.postMessage({type},[channel.port2]);
  }
  function refreshStatus(){
    send('OFFLINE_STATUS',data=>{
      if(data.type!=='status')return;
      const mb=Math.ceil(data.bytes/1048576);
      save.disabled=Boolean(data.enabled&&data.complete);
      save.hidden=Boolean(data.enabled&&data.complete);
      remove.hidden=!data.enabled;
      status.textContent=data.enabled&&data.complete
        ?'Full collection and films are saved on this device.'
        :data.assetsReady
          ?'Photos and previews are saved. Download full films ('+mb+' MB) for offline playback.'
          :'Save the full collection and films ('+mb+' MB of films) for offline access.';
    });
  }
  navigator.serviceWorker.ready.then(reg=>{
    worker=reg.active;
    if(!worker){status.textContent='Offline storage is not ready yet.';return}
    save.disabled=false;refreshStatus();
  }).catch(()=>{status.textContent='Offline storage is unavailable in this browser.'});
  save.addEventListener('click',()=>{
    if(busy||!worker)return;
    busy=true;save.disabled=true;remove.disabled=true;progress.hidden=false;progress.value=0;
    status.textContent='Saving the collection… keep this page open.';
    if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
    send('SAVE_OFFLINE',data=>{
      if(data.type==='progress'){progress.value=Math.round(data.done/data.total*100);return}
      busy=false;remove.disabled=false;progress.hidden=true;
      if(data.type==='complete')refreshStatus();
      else{save.disabled=false;status.textContent='Download interrupted. Check your connection or storage and try again.'}
    });
  });
  remove.addEventListener('click',()=>{
    if(busy)return;
    remove.disabled=true;
    send('REMOVE_OFFLINE',data=>{
      remove.disabled=false;
      if(data.type==='removed')refreshStatus();
      else status.textContent='Could not remove saved films. Try again.';
    });
  });
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(!busy&&navigator.serviceWorker.controller){worker=navigator.serviceWorker.controller;refreshStatus()}
  });
})();
;
// Leica Monochrome gallery
(()=>{
  const items=photos.filter(p=>p.monochrome);
  const feature=items.find(p=>p.file.endsWith('photo-31.jpg'))||items[0];
  const ordered=[feature,...items.filter(p=>p!==feature)].filter(Boolean);
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const card=(p,i)=>'<button class="mono-card" type="button" data-mono-index="'+i+'"><img loading="lazy" decoding="async" src="'+p.file+'" width="'+p.width+'" height="'+p.height+'" alt="'+escape(p.caption)+'"><span><small>FRAME '+String(i+1).padStart(2,'0')+'</small><strong>'+escape(p.title)+'</strong><i>↗</i></span></button>';
  const lead=document.querySelector('#mono-feature'),grid=document.querySelector('#mono-grid');
  if(!lead||!grid||!ordered.length)return;
  lead.innerHTML='<div class="mono-lead">'+card(ordered[0],0)+'<div class="mono-lead-copy"><small>LEICA MONOCHROME / 01</small><h3>Light, shadow, and detail.</h3><p>Step into the frame. Open any photograph to see it in full.</p></div></div>';
  grid.innerHTML=ordered.slice(1).map((p,i)=>card(p,i+1)).join('');
  document.querySelector('#mono-count').textContent=ordered.length+' FRAMES';
  let current=0;
  function open(i){
    const p=ordered[i];if(!p)return;current=i;
    openViewer('<img class="mono-full" src="'+p.file+'" alt="'+escape(p.caption)+'"><div class="viewer-copy"><span class="tag">Leica Monochrome</span><h3>'+escape(p.title)+'</h3><p>'+escape(p.caption)+'</p>'+(p.source?'<a href="'+p.source+'" target="_blank" rel="noopener">View original on Instagram ↗</a>':'')+'<div class="archive-nav"><button type="button" data-mono-prev '+(i===0?'disabled':'')+'>← Previous</button><span>'+(i+1)+' / '+ordered.length+'</span><button type="button" data-mono-next '+(i===ordered.length-1?'disabled':'')+'>Next →</button></div></div>');
  }
  [lead,grid].forEach(el=>el.addEventListener('click',e=>{let b=e.target.closest('[data-mono-index]');if(b)open(+b.dataset.monoIndex)}));
  content.addEventListener('click',e=>{if(e.target.closest('[data-mono-prev]'))open(current-1);if(e.target.closest('[data-mono-next]'))open(current+1)});
  viewer.addEventListener('keydown',e=>{if(!content.querySelector('.mono-full'))return;if(e.key==='ArrowLeft')open(current-1);if(e.key==='ArrowRight')open(current+1)});
})();

;
// Paired scene and final-frame studies
(()=>{
  const pairs=[['1-1','1-2'],['2-1','2-2'],['3-1','3-2'],['4-1','4-3'],['4-2','4-3'],['5-1','5-2']];
  const host=document.querySelector('#see-pair'),prev=document.querySelector('#see-prev'),next=document.querySelector('#see-next');
  if(!host)return;
  let index=0;
  function render(){
    host.innerHTML=pairs[index].map((id,i)=>'<button class="see-frame" type="button" data-see-file="'+id+'"><img src="public/see-take/'+id+'.jpg" alt="'+(i?'Marked composition':'Photograph detail')+'"><span><small>STUDY '+String(index+1).padStart(2,'0')+'</small><strong>'+(i?'What I See':'What I Take')+'</strong><i>↗</i></span></button>').join('');
    document.querySelector('#see-number').textContent=(index+1)+' / '+pairs.length;
    prev.disabled=index===0;next.disabled=index===pairs.length-1;
  }
  prev.addEventListener('click',()=>{if(index>0){index--;render()}});
  next.addEventListener('click',()=>{if(index<pairs.length-1){index++;render()}});
  host.addEventListener('click',e=>{const b=e.target.closest('[data-see-file]');if(b)openViewer('<img class="mono-full" src="public/see-take/'+b.dataset.seeFile+'.jpg" alt="Photography composition study"><div class="viewer-copy"><h3>What I See / What I Take</h3><p>Study '+(index+1)+'</p></div>')});
  render();
})();
;

;
// Shuffle the photographs every ten seconds while the page is visible.
(()=>{
  const stage=document.querySelector('.hero .hero-image');if(!stage)return;
  const sources=['public/photos/photo-39.jpg','public/photos/photo-37.jpg','public/photos/photo-36.jpg','public/photos/photo-45.jpg','public/photos/photo-44.jpg',...Array.from({length:6},(_,i)=>'public/featured/hero-0'+(i+1)+'.jpg')];
  const layers=sources.map(()=>{const el=document.createElement('div');el.className='hero-photo-slide';el.setAttribute('aria-hidden','true');stage.append(el);return el});
  let current=-1,queue=[],timer=0,request=0;
  const ready=new Map();
  function load(i){
    if(i===-1)return Promise.resolve();
    if(!ready.has(i))ready.set(i,new Promise((resolve,reject)=>{
      const image=new Image();image.onload=()=>{layers[i].style.backgroundImage='url("'+sources[i]+'")';resolve()};
      image.onerror=()=>{ready.delete(i);reject()};image.src=sources[i];
    }));
    return ready.get(i);
  }
  function next(){
    if(!queue.length){
      queue=Array.from({length:sources.length},(_,i)=>i).filter(i=>i!==current);
      for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}
      queue.push(current);
    }
    return queue.shift();
  }
  function schedule(){clearTimeout(timer);if(!document.hidden)timer=setTimeout(advance,10000)}
  async function advance(){
    const i=next(),ticket=++request;
    try{await load(i)}catch{schedule();return}
    if(ticket!==request)return;
    current=i;layers.forEach((el,n)=>el.classList.toggle('is-active',n===i));
    if(queue.length)load(queue[0]).catch(()=>{});
    schedule();
  }
  document.addEventListener('visibilitychange',schedule);
  schedule();
})();

(()=>{
  let animation=0;
  function top(){
    cancelAnimationFrame(animation);
    const start=window.scrollY;
    if(reduce.matches||start<2){window.scrollTo({top:0,left:0,behavior:'instant'});return}
    const duration=Math.min(1600,Math.max(650,Math.sqrt(start)*13));
    let began=0;
    function step(time){
      if(!began)began=time;
      const p=Math.min(1,(time-began)/duration);
      const ease=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
      window.scrollTo({top:Math.round(start*(1-ease)),left:0,behavior:'instant'});
      if(p<1)animation=requestAnimationFrame(step);
      else animation=0;
    }
    animation=requestAnimationFrame(step);
  }
  const cancel=()=>{if(animation){cancelAnimationFrame(animation);animation=0}};
  window.addEventListener('wheel',cancel,{passive:true});
  window.addEventListener('touchstart',cancel,{passive:true});
  window.addEventListener('keydown',cancel); 
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href="#top"]');if(!link)return;
    e.preventDefault();top();
    if(location.hash){try{history.replaceState(null,'',location.pathname+location.search)}catch{}}
  });
})();

 ;
// Portrait stories
(()=>{
  const grid=document.querySelector('#portrait-grid');if(!grid)return;
  const entries=photos.filter(p=>p.file.includes('/portrait-'));
  grid.innerHTML=entries.map((p,i)=>'<button type="button" class="portrait-card" data-portrait="'+i+'"><img loading="lazy" src="'+p.file+'" width="760" height="1440" alt="'+p.caption+'"><span><small>PORTRAIT 0'+(i+1)+'</small><strong>'+p.title+'</strong><i>↗</i></span></button>').join('');
  let current=0;
  function open(i){
    const p=entries[i];if(!p)return;current=i;
    openViewer('<img class="mono-full" src="'+p.file+'" alt="'+p.caption+'"><div class="viewer-copy"><span class="tag">Portrait Stories</span><h3>'+p.title+'</h3><p>'+p.caption+'</p><a href="'+p.source+'" target="_blank" rel="noopener">Original Instagram post ↗</a><div class="archive-nav"><button type="button" data-portrait-prev '+(i===0?'disabled':'')+'>← Previous</button><span>'+(i+1)+' / '+entries.length+'</span><button type="button" data-portrait-next '+(i===entries.length-1?'disabled':'')+'>Next →</button></div></div>');
  }
  grid.addEventListener('click',e=>{const b=e.target.closest('[data-portrait]');if(b)open(+b.dataset.portrait)});
  content.addEventListener('click',e=>{if(e.target.closest('[data-portrait-prev]'))open(current-1);if(e.target.closest('[data-portrait-next]'))open(current+1)});
})();

;
// Enter transitions for editorial sections and a lightweight reading progress bar.
(()=>{
  const progress=document.createElement('div');
  progress.className='page-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
  let pending=false;
  function update(){
    pending=false;
    const range=document.documentElement.scrollHeight-innerHeight;
    progress.style.transform='scaleX('+(range>0?Math.min(1,Math.max(0,scrollY/range)):0)+')';
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);update();
  if(reduce.matches||!('IntersectionObserver' in window))return;
  const elements=document.querySelectorAll('.section-heading,.mono-heading,.portrait-heading,.mono-card,.portrait-card,.wide-card,.see-frame');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('entered');observer.unobserve(entry.target)}
  }),{threshold:.08,rootMargin:'0px 0px -3% 0px'});
  elements.forEach(el=>{el.classList.add('scroll-enter');observer.observe(el)});
  document.documentElement.classList.add('scroll-ready');
})();
;
// Share the canonical portfolio URL from the web or Android app.
(()=>{
  const button=document.querySelector('.share-portfolio'),status=document.querySelector('.share-status');
  if(!button||!status)return;
  const url='https://lensinpocket.vercel.app/';
  button.addEventListener('click',async()=>{
    status.textContent='';
    if(window.LensNative&&typeof window.LensNative.sharePortfolio==='function'){
      window.LensNative.sharePortfolio();return;
    }
    if(navigator.share){
      try{await navigator.share({title:'Lens in Pocket',url});return}
      catch(e){if(e.name==='AbortError')return}
    }
    try{await navigator.clipboard.writeText(url);status.textContent='Portfolio link copied.';return}
    catch{}
    const field=document.createElement('input');field.value=url;field.readOnly=true;field.className='share-link-field';field.setAttribute('aria-label','Portfolio link');
    status.replaceChildren(document.createTextNode('Copy this link: '),field);field.focus();field.select();
  });
})();
