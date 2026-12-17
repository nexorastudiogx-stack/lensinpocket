const fs=require('fs'),path=require('path'),crypto=require('crypto');
const hash=crypto.createHash('sha256');
const files=['index.html','style.css','motion.css','mobile.css','editorial.css','theme.css','app.js','photos.js','install.js','manifest.webmanifest','sw-template.js','public'];
function include(name){
  const file=path.join(__dirname,name), stat=fs.statSync(file);
  if(stat.isDirectory()){
    for(const child of fs.readdirSync(file).sort())include(path.join(name,child));
  }else{
    hash.update(name.replaceAll('\\','/'));hash.update(fs.readFileSync(file));
  }
}
files.forEach(include);
const version=hash.digest('hex').slice(0,16);
fs.writeFileSync(path.join(__dirname,'sw.js'),fs.readFileSync(path.join(__dirname,'sw-template.js'),'utf8').replace('__BUILD_HASH__',version));
console.log('App version '+version);
