// Only registered by the offline switch, scoped to this application.
// Travel plans never pass through this worker. Every cached URL is a build asset.
const here=self.registration.scope
const prefix='nightline-assets@'+here+'@'
const bundle=prefix+'ad3164f5db2886dce9'
const list=["mark.svg","index.html","ride.css","app.webmanifest","touch-192.png","touch-512.png","ride.js","media/bay-cover.webp","media/bay-m.webp","media/bay.webp","media/bell.mp3","media/boarding.webp","media/city.mp3","media/dm.woff2","media/dusk-cover.webp","media/dusk-m.webp","media/dusk.webp","media/hill.mp3","media/rail.mp3","media/rain-cover.webp","media/rain-m.webp","media/rain.webp","media/sea.mp3","media/snow-cover.webp","media/snow-m.webp","media/snow.webp","media/stations.woff2","media/sun.mp3","media/window.bin","media/xl06.bin","workshop/bench.css","workshop/index.html","workshop/paint-0.webp","workshop/paint-1.webp","workshop/paint-2.webp","workshop/paint-3.webp","workshop/paint-4.webp","workshop/paint-5.webp","workshop/stand.bin","workshop/still.webp","workshop/type.woff2","workshop/works.js","paper/index.html","paper/label.woff2","paper/latin.woff2","paper/paper.css","paper/paper.js","paper/plates.bin","paper/print.bin","paper/title.woff2","island/cover.jpg","island/day.m4a","island/frames.webp","island/guide.pdf","island/heading.woff2","island/index.html","island/island.css","island/island.js","island/plan-tall.webp","island/plan-wide.webp","island/visits.webp","island/world.bin","time/index.html","time/time.css","time/time.js","time/pictures/arch-1005-tall.webp","time/pictures/arch-1005.webp","time/pictures/arch-1088-tall.webp","time/pictures/arch-1088.webp","time/pictures/arch-1103-tall.webp","time/pictures/arch-1103.webp","time/pictures/arch-1142-tall.webp","time/pictures/arch-1142.webp","time/pictures/arch-120-tall.webp","time/pictures/arch-120.webp","time/pictures/arch-1235-tall.webp","time/pictures/arch-1235.webp","time/pictures/arch-305-tall.webp","time/pictures/arch-305.webp","time/pictures/arch-345-tall.webp","time/pictures/arch-345.webp","time/pictures/arch-380-tall.webp","time/pictures/arch-380.webp","time/pictures/arch-440-tall.webp","time/pictures/arch-440.webp","time/pictures/arch-600-tall.webp","time/pictures/arch-600.webp","time/pictures/arch-840-tall.webp","time/pictures/arch-840.webp","time/pictures/island-1005-tall.webp","time/pictures/island-1005.webp","time/pictures/island-1088-tall.webp","time/pictures/island-1088.webp","time/pictures/island-1103-tall.webp","time/pictures/island-1103.webp","time/pictures/island-1142-tall.webp","time/pictures/island-1142.webp","time/pictures/island-120-tall.webp","time/pictures/island-120.webp","time/pictures/island-1235-tall.webp","time/pictures/island-1235.webp","time/pictures/island-305-tall.webp","time/pictures/island-305.webp","time/pictures/island-345-tall.webp","time/pictures/island-345.webp","time/pictures/island-380-tall.webp","time/pictures/island-380.webp","time/pictures/island-440-tall.webp","time/pictures/island-440.webp","time/pictures/island-600-tall.webp","time/pictures/island-600.webp","time/pictures/island-840-tall.webp","time/pictures/island-840.webp","time/pictures/stop-1005-tall.webp","time/pictures/stop-1005.webp","time/pictures/stop-1088-tall.webp","time/pictures/stop-1088.webp","time/pictures/stop-1103-tall.webp","time/pictures/stop-1103.webp","time/pictures/stop-1142-tall.webp","time/pictures/stop-1142.webp","time/pictures/stop-120-tall.webp","time/pictures/stop-120.webp","time/pictures/stop-1235-tall.webp","time/pictures/stop-1235.webp","time/pictures/stop-305-tall.webp","time/pictures/stop-305.webp","time/pictures/stop-345-tall.webp","time/pictures/stop-345.webp","time/pictures/stop-380-tall.webp","time/pictures/stop-380.webp","time/pictures/stop-440-tall.webp","time/pictures/stop-440.webp","time/pictures/stop-600-tall.webp","time/pictures/stop-600.webp","time/pictures/stop-840-tall.webp","time/pictures/stop-840.webp"].map(filename=>new URL(filename,here).href)
const allowed=new Set(list)
const index=new URL('index.html',here).href
const shop=new URL('workshop/',here).href
const paper=new URL('paper/',here).href
const island=new URL('island/',here).href
const clock=new URL('time/',here).href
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
  // A hash fragment selects a station and a paint. It does not change the file.
  const address=req.url.split('#')[0]
  const key=address===here?index:address===shop||address===paper||address===island||address===clock?address+'index.html':address
  if(!allowed.has(key))return
  event.respondWith((async()=>{
    try{
      const match=await caches.match(key,{cacheName:bundle,ignoreVary:true})
      if(match)return match
    }catch{}
    return fetch(req)
  })())
})
