if('serviceWorker' in navigator&&window.isSecureContext){
  const wasControlled=Boolean(navigator.serviceWorker.controller);
  let reloading=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(wasControlled&&!reloading){reloading=true;location.reload()}
  });
  window.addEventListener('load',async()=>{
    try{
      const registration=await navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'});
      const check=()=>registration.update().catch(()=>{});
      document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});
      window.addEventListener('online',check);
      check();
    }catch{}
  });
}
