const fs=require('fs'),path=require('path'),crypto=require('crypto');
const hash=crypto.createHash('sha256');
const files=['index.html','style.css','motion.css','mobile.css','editorial.css','theme.css','app.js','photos.js','install.js','manifest.webmanifest','sw-template.js','build.js'];
const assets=[],videos=[];
function include(name){
  const file=path.join(__dirname,name),stat=fs.statSync(file);
  if(stat.isDirectory()){
    for(const child of fs.readdirSync(file).sort())include(path.join(name,child));
    return;
  }
  const normalized=name.replaceAll('\\','/'),bytes=fs.readFileSync(file);
  hash.update(normalized);hash.update(bytes);
  if(normalized.startsWith('public/')){
    const url='/'+encodeURI(normalized);
    if(normalized.startsWith('public/videos/')&&!normalized.startsWith('public/videos/previews/')&&normalized.endsWith('.mp4')){
      videos.push({url,size:bytes.length,hash:crypto.createHash('sha256').update(bytes).digest('hex').slice(0,16)});
    }else assets.push(url);
  }
}
files.forEach(include);include('public');
const version=hash.digest('hex').slice(0,16);
const template=fs.readFileSync(path.join(__dirname,'sw-template.js'),'utf8');
fs.writeFileSync(path.join(__dirname,'sw.js'),template.replace('__BUILD_HASH__',version)
  .replace('__ASSET_LIST__',JSON.stringify(assets)).replace('__VIDEO_LIST__',JSON.stringify(videos)));
console.log('App version '+version+' · '+assets.length+' offline assets · '+videos.length+' full videos');
