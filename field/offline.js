// Last update for the retired /field/ scope. Do not interrupt an open
// journey. Only future navigations need to go to the common entry point.
const home=new URL('../',self.registration.scope);
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    await self.clients.claim();
    await self.registration.unregister();
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith('bleam-play-field::')).map(k=>caches.delete(k)));
  })());
});
self.addEventListener('fetch',event=>{
  if(event.request.mode==='navigate')event.respondWith(Response.redirect(home.href,302));
});
