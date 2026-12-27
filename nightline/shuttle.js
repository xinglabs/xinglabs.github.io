// Only registered by the offline switch, scoped to this application.
// Travel plans never pass through this worker. Every cached URL is a build asset.
const here=self.registration.scope
const prefix='nightline-assets@'+here+'@'
const bundle=prefix+'86d3831ea06c06893f'
const list=["mark.svg","index.html","ride.css","app.webmanifest","touch-192.png","touch-512.png","ride.js","media/bay-cover.webp","media/bay-m.webp","media/bay.webp","media/bell.mp3","media/boarding.webp","media/city.mp3","media/dm.woff2","media/dusk-cover.webp","media/dusk-m.webp","media/dusk.webp","media/hill.mp3","media/rail.mp3","media/rain-cover.webp","media/rain-m.webp","media/rain.webp","media/sea.mp3","media/snow-cover.webp","media/snow-m.webp","media/snow.webp","media/stations.woff2","media/sun.mp3","media/window.bin","media/xl06.bin","workshop/bench.css","workshop/index.html","workshop/paint-0.webp","workshop/paint-1.webp","workshop/paint-2.webp","workshop/paint-3.webp","workshop/paint-4.webp","workshop/paint-5.webp","workshop/stand.bin","workshop/still.webp","workshop/type.woff2","workshop/works.js","paper/index.html","paper/label.woff2","paper/latin.woff2","paper/paper.css","paper/paper.js","paper/plates.bin","paper/print.bin","paper/title.woff2","island/cover.jpg","island/day.m4a","island/frames.webp","island/guide.pdf","island/heading.woff2","island/index.html","island/island.css","island/island.js","island/plan-tall.webp","island/plan-wide.webp","island/visits.webp","island/world.bin"].map(filename=>new URL(filename,here).href)
const allowed=new Set(list)
const index=new URL('index.html',here).href
const shop=new URL('workshop/',here).href
const paper=new URL('paper/',here).href
const island=new URL('island/',here).href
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
  const key=address===here?index:address===shop||address===paper||address===island?address+'index.html':address
  if(!allowed.has(key))return
  event.respondWith((async()=>{
    try{
      const match=await caches.match(key,{cacheName:bundle,ignoreVary:true})
      if(match)return match
    }catch{}
    return fetch(req)
  })())
})
