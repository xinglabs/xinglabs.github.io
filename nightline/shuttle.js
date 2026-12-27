// Only registered by the offline switch, scoped to this application.
// Travel plans never pass through this worker. Every cached URL is a build asset.
const here=self.registration.scope
const prefix='nightline-assets@'+here+'@'
const bundle=prefix+'ac6990082575c31cf0'
const list=["mark.svg","index.html","ride.css","app.webmanifest","touch-192.png","touch-512.png","ride.js","media/bay-cover.webp","media/bay-m.webp","media/bay.webp","media/bell.mp3","media/city.mp3","media/dm.woff2","media/dusk-cover.webp","media/dusk-m.webp","media/dusk.webp","media/hill.mp3","media/rail.mp3","media/rain-cover.webp","media/rain-m.webp","media/rain.webp","media/sea.mp3","media/snow-cover.webp","media/snow-m.webp","media/snow.webp","media/stations.woff2","media/sun.mp3","media/window.bin","media/xl06.bin"].map(filename=>new URL(filename,here).href)
const allowed=new Set(list)
const index=new URL('index.html',here).href
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    try{
      const cache=await caches.open(bundle)
      await cache.addAll(list.map(url=>new Request(url,{cache:'reload',credentials:'omit'})))
    }catch(error){
      await caches.delete(bundle)
      throw error
    }
  })())
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const old=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==bundle)
    for(const k of old)await caches.delete(k)
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET'||req.headers.has('Range'))return
  const key=req.url===here?index:req.url
  if(!allowed.has(key))return
  event.respondWith((async()=>{
    try{
      const match=await caches.match(key,{cacheName:bundle,ignoreVary:true})
      if(match)return match
    }catch{}
    return fetch(req)
  })())
})
