// Generated per release. Scope is restricted to /bleam-play/field/. Never cache
// saves, unknown URLs, other games or arbitrary fetches from the browser.
const family='bleam-play-field::';
const name=family+'0067d42a76813ea3818bb1';
const files=[{"url":"/bleam-play/field/app.webmanifest","digest":"ba76f6b509eee92aeca0d9e424c0ab4ed58c0a6707b4075cb6841dfb86c91d0e"},{"url":"/bleam-play/field/assets/audio-xNJNIwUt.js","digest":"14c4ed3cf821967bbaef1d7ed1ee5508470a0592bee87936e7b825c2c3fb3523"},{"url":"/bleam-play/field/assets/campaign-Cci3b8p-.css","digest":"71025a407473c947e3ad01ed86d492eafdb16b92a124445b669e9c8e00ecb086"},{"url":"/bleam-play/field/assets/campaign-DV4v1BB6.js","digest":"7e4f83aedbc2f47a331778552cfafb69b38c33e8c902244d6b842c5093a18e80"},{"url":"/bleam-play/field/assets/cleft-CL7jIH8W.webp","digest":"8c30b1d5402867da585df2d1ab1f107ceac0c8de26b4c33692faab2ed321faf7"},{"url":"/bleam-play/field/assets/deep-CpzNoefd.webp","digest":"506ad6abf97d37e634634b1727f8c847d5770f49634b76d30441b875252b4499"},{"url":"/bleam-play/field/assets/figure-DZ6ZGxN-.js","digest":"611ebc0803867f9fc1e818194a5207b595475f6396d740cb6dbfaeeaa78ffa54"},{"url":"/bleam-play/field/assets/figure-oONDFccR.css","digest":"a1bbf4f05d6ec89591db7bb2f42be365dcb7cac82f52a96c692b256e1c59c837"},{"url":"/bleam-play/field/assets/kiln-CTkDjKlp.webp","digest":"b4723b4ec6400fcccd607accd2fea344fc7627f5d46319cf63e904bd82748970"},{"url":"/bleam-play/field/assets/lesson-C4aZyLgt.webp","digest":"3f844f3bc696a51bde3945b65bc7cf59bc6d7c499950d9e092506ebf431717e4"},{"url":"/bleam-play/field/assets/locale-BqrV4WiG.js","digest":"1061b12e4f2e06572e4719a83b7ad376af5703d0e12628a42f06f68c0b57d3bb"},{"url":"/bleam-play/field/assets/mark-BkBjPhjc.svg","digest":"9a6303e76b99bc91bf5f0cacc7efca654f3993df1f2af0aaaa82c0e796ed0091"},{"url":"/bleam-play/field/assets/rookery-DIp-1WpU.webp","digest":"c78471522bfbc598f9e9e332321f29fb2255256ef5374246fb49c9c989344ad4"},{"url":"/bleam-play/field/assets/spine-D1K4AVah.webp","digest":"fdae70ba49bdd5332130c62f1b79626e912171a77a6401bdf05fd9e8d266e599"},{"url":"/bleam-play/field/assets/tenements-CcvEHJWr.webp","digest":"dfab5db52f0f862935631121854a55de34361daf264b5da208f7f0dedf29d789"},{"url":"/bleam-play/field/assets/three.module-B0PYFgR9.js","digest":"0e4c96174e64974eca469d7a88873a44df1de1a8206b9796cc99307329eb7042"},{"url":"/bleam-play/field/assets/vault-CmKLDXd8.webp","digest":"d023a810cd4b2584b4caea0642f32b51c232a44c2e64dfa4a08012cb1f76bdba"},{"url":"/bleam-play/field/assets/waterworks-DBzdF-JW.webp","digest":"e4f1ab81aec3a95d7bdd010bbdfd8c7dc9838f5c5c78d13b0d5ee3ccf2f2bf71"},{"url":"/bleam-play/field/assets/well-DN_d2KXF.webp","digest":"a41ea70d29fefedff35e245b281840a749e495a42c1362993133a1aa213ca249"},{"url":"/bleam-play/field/campaign/blocks.worker-CikpiZZM.js","digest":"19e4a3edcca125e424d966774ed039c73fd21eda9b6b6591bc0a301e6ffac076"},{"url":"/bleam-play/field/credits.html","digest":"8e221a558ed3bf2507504c5787f211179b1ca9f52ec5f427fe625c5626f113ee"},{"url":"/bleam-play/field/figure.html","digest":"1aea309acdd90cdf22e0989957a4e9d091731af5e266c34ac8cda52ec1de19b3"},{"url":"/bleam-play/field/icon-192.png","digest":"a48a6e966e77f522925637bc3347b3198e5549214ec5fcba5f3b291f31411fe1"},{"url":"/bleam-play/field/icon-512.png","digest":"abfce57807fdc60b97372a5f2e2b589ffab6c3128e3a9af9da48b9f949fff32f"},{"url":"/bleam-play/field/index.html","digest":"afff1d1ebcef0aed70d934aadc4ba084b4e52abde302fb728c96fe70c48d97ac"},{"url":"/bleam-play/field/safe-512.png","digest":"fb239877855b4359df0c561f3e14970032c674e4a26daadc38cd7ad94024c41f"}];
const list=new Set(files.map(f=>f.url));
const digest=async response=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await response.arrayBuffer()))).map(n=>n.toString(16).padStart(2,'0')).join('');
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const pages=await Promise.all(files.map(async({url,digest:expected})=>{
      const response=await fetch(url,{cache:'reload',redirect:'error'});
      if(!response.ok||await digest(response.clone())!==expected)throw Error('Incomplete campaign release '+url);
      return [url,response];
    }));
    const shelf=await caches.open(name);
    await Promise.all(pages.map(([path,response])=>shelf.put(path,response)));
  })());
});
self.addEventListener('activate',event=>{
  // Let an existing tab finish using its current JS and art revision.
  // No skipWaiting(), forced reloads or modifications to local game data.
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith(family)&&k!==name).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET'||r.headers.has('range'))return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  const file=u.pathname==='/bleam-play/field/'?'/bleam-play/field/index.html':u.pathname;
  if(!list.has(file))return;
  event.respondWith((async()=>{
    const saved=await caches.match(file,{cacheName:name});
    // Ship HTML and hashed modules as a unit. A broken new HTML page
    // must not strand the viewer before the new worker has installed.
    // Navigations still trigger the browser's worker update check.
    return saved||fetch(r);
  })());
});
self.addEventListener('message',event=>{
  if(event.data!=='campaign:state'||!event.ports[0])return;
  event.waitUntil((async()=>{
    const shelf=await caches.open(name);
    const count=(await shelf.keys()).length;
    event.ports[0].postMessage({name,count,ready:count===list.size});
  })());
});
