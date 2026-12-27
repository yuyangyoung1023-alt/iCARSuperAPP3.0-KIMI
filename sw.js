const CACHE_PREFIX='icar-claw-v3-';
const CACHE='icar-claw-v3-guanjia1';
const ASSETS=["./", "./index.html", "./manifest.webmanifest?v=guanjia1", "./assets/icon.svg", "./assets/home-motion.css?v=14.8", "./assets/home-motion.js?v=14.8", "./assets/v3.css", "./assets/discover.css?v=dazi2", "./assets/v3-polish.css?v=3.6", "./assets/v3.js?v=guanjia1", "./assets/scenes-v3.js?v=dazi2", "./assets/brand/v25-cutout.png", "./assets/brand/pavilion-min.png", "./assets/brand/卡基狗.png"];
const APP_URLS=new Set(ASSETS.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([...APP_URLS].map(url=>new Request(url,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  // Scene links load the same HTML shell. Revalidate them just like the home page.
  const url=new URL(request.url);
  if(request.mode==='navigate')url.searchParams.delete('scene');
  if(!APP_URLS.has(url.href))return;
  const revalidate=['document','script','style'].includes(request.destination);
  event.respondWith(fetch(request,revalidate?{cache:'no-cache'}:{}).then(response=>{
    if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(url.href,copy)))}
    return response;
  }).catch(async()=>{
    const cache=await caches.open(CACHE),hit=await cache.match(url.href);
    return hit||(event.request.mode==='navigate'?await cache.match('./index.html'):null)||Response.error();
  }));
});
