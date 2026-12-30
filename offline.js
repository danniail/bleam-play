// Generated per release. Scope is restricted to /bleam-play/. Never cache
// saves, unknown URLs, other games or arbitrary fetches from the browser.
const family='bleam-play::';
const name=family+'09957408f0d5715bdc6467';
const files=[{"url":"/bleam-play/app.webmanifest","digest":"d42db1b58c3ce272be9a3ac4c0c3ba6c496a95eb24f9685b851ce11221ea7763"},{"url":"/bleam-play/assets/audio-tkEDuhdB.js","digest":"6e7eb0d19d2781abed009ef475277568cc712bcc46756d1b297fb5b115b5bf3f"},{"url":"/bleam-play/assets/campaign-DuyOt98n.js","digest":"cb934e4d2e4882b8c34c5d74dbb4aab05a83cd866dd7eef43b28a487e3eb7f33"},{"url":"/bleam-play/assets/campaign-LGVj3txo.css","digest":"4198a2130d109d173eba49c22f0bcc622f2b6d605f197c6f54cbb255cd0b1b77"},{"url":"/bleam-play/assets/cleft-CL7jIH8W.webp","digest":"8c30b1d5402867da585df2d1ab1f107ceac0c8de26b4c33692faab2ed321faf7"},{"url":"/bleam-play/assets/deep-CpzNoefd.webp","digest":"506ad6abf97d37e634634b1727f8c847d5770f49634b76d30441b875252b4499"},{"url":"/bleam-play/assets/figure-oONDFccR.css","digest":"a1bbf4f05d6ec89591db7bb2f42be365dcb7cac82f52a96c692b256e1c59c837"},{"url":"/bleam-play/assets/figure-pLwgjBR_.js","digest":"a7714ca33edbf2c57c5a6c8bda29a9712ee47f732a8598392cc7926219013690"},{"url":"/bleam-play/assets/kiln-CTkDjKlp.webp","digest":"b4723b4ec6400fcccd607accd2fea344fc7627f5d46319cf63e904bd82748970"},{"url":"/bleam-play/assets/lesson-C4aZyLgt.webp","digest":"3f844f3bc696a51bde3945b65bc7cf59bc6d7c499950d9e092506ebf431717e4"},{"url":"/bleam-play/assets/locale-Dra4GRtr.js","digest":"2046a5ed11b5801837136b97aa2d3eb99e189f04990aa720ae31e8fe8ad6326e"},{"url":"/bleam-play/assets/mark-BkBjPhjc.svg","digest":"9a6303e76b99bc91bf5f0cacc7efca654f3993df1f2af0aaaa82c0e796ed0091"},{"url":"/bleam-play/assets/rookery-DIp-1WpU.webp","digest":"c78471522bfbc598f9e9e332321f29fb2255256ef5374246fb49c9c989344ad4"},{"url":"/bleam-play/assets/spine-D1K4AVah.webp","digest":"fdae70ba49bdd5332130c62f1b79626e912171a77a6401bdf05fd9e8d266e599"},{"url":"/bleam-play/assets/tenements-CcvEHJWr.webp","digest":"dfab5db52f0f862935631121854a55de34361daf264b5da208f7f0dedf29d789"},{"url":"/bleam-play/assets/three.module-DwSJD7Oa.js","digest":"baca92fe4f59e42bbec2906a755643fcdd343d075a9111cc5590a0acf698c80e"},{"url":"/bleam-play/assets/vault-CmKLDXd8.webp","digest":"d023a810cd4b2584b4caea0642f32b51c232a44c2e64dfa4a08012cb1f76bdba"},{"url":"/bleam-play/assets/waterworks-DBzdF-JW.webp","digest":"e4f1ab81aec3a95d7bdd010bbdfd8c7dc9838f5c5c78d13b0d5ee3ccf2f2bf71"},{"url":"/bleam-play/assets/well-DN_d2KXF.webp","digest":"a41ea70d29fefedff35e245b281840a749e495a42c1362993133a1aa213ca249"},{"url":"/bleam-play/campaign/blocks.worker-DaSjFe3t.js","digest":"5cd54d866045e0c76be61c132a7f7b50a0df9d3c1ce4c624e48200d5ce5af23b"},{"url":"/bleam-play/credits.html","digest":"8e221a558ed3bf2507504c5787f211179b1ca9f52ec5f427fe625c5626f113ee"},{"url":"/bleam-play/figure.html","digest":"93d4ef6a70a8b13cb47af08d635a1db2961680d70359010296b34e5175056d7e"},{"url":"/bleam-play/icon-192.png","digest":"a48a6e966e77f522925637bc3347b3198e5549214ec5fcba5f3b291f31411fe1"},{"url":"/bleam-play/icon-512.png","digest":"abfce57807fdc60b97372a5f2e2b589ffab6c3128e3a9af9da48b9f949fff32f"},{"url":"/bleam-play/index.html","digest":"f08927111303ab83e64c86ee1aba8f2f20fd9e7974abacd3ae0da1fa1d992cb0"},{"url":"/bleam-play/safe-512.png","digest":"fb239877855b4359df0c561f3e14970032c674e4a26daadc38cd7ad94024c41f"},{"url":"/bleam-play/start.html","digest":"f08927111303ab83e64c86ee1aba8f2f20fd9e7974abacd3ae0da1fa1d992cb0"}];
const list=new Set(files.map(f=>f.url));
const entry='/bleam-play/index.html';
const gamePaths=new Set(['/bleam-play/',entry,'/bleam-play/start.html']);
const digest=async response=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await response.arrayBuffer()))).map(n=>n.toString(16).padStart(2,'0')).join('');
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const pages=await Promise.all(files.map(async({url,digest:expected})=>{
      const response=await fetch(url,{cache:'reload',redirect:'error'});
      if(!response.ok||await digest(response.clone())!==expected)throw Error('Incomplete campaign release '+url);
      return [url,response];
    }));
    const fresh=!await caches.has(name);
    const shelf=await caches.open(name);
    try{
      await Promise.all(pages.map(([path,response])=>shelf.put(path,response)));
    }catch(error){
      if(fresh)await caches.delete(name);
      throw error;
    }
  })());
});
self.addEventListener('activate',event=>{
  // Old pages that lack an update button still switch after closing.
  // Only remove the campaign's previous release caches on activation.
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
  const file=gamePaths.has(u.pathname)?entry:u.pathname;
  if(!list.has(file))return;
  event.respondWith((async()=>{
    const saved=await caches.match(file,{cacheName:name});
    // Ship HTML and hashed modules as a unit. A broken new HTML page
    // must not strand the viewer before the new worker has installed.
    // Navigations still trigger the browser's worker update check.
    return saved||fetch(r);
  })());
});

// Read the label from this exact release, including while it is waiting.
// Never use the network, the active page's build time or a different cache.
async function release(checkAll=false){
  const state={name,count:0,ready:false,version:''};
  if(!await caches.has(name))return state;
  const shelf=await caches.open(name);
  const keys=await shelf.keys();
  state.count=keys.length;
  const urls=new Set(keys.map(k=>k.url));
  if(keys.length!==list.size||files.some(f=>!urls.has(new URL(f.url,location.origin).href)))return state;
  const checks=checkAll?files:files.filter(f=>f.url===entry);
  const valid=await Promise.all(checks.map(async f=>{
    const response=await shelf.match(f.url);
    if(!response?.ok||await digest(response.clone())!==f.digest)return false;
    if(f.url===entry){
      const html=await response.text();
      state.version=html.match(/<meta\s+name="campaign-version"\s+content="(v\d{4}\.\d{2}\.\d{2}\.\d{6})"\s*\/?>/)?.[1]??'';
    }
    return true;
  }));
  state.ready=!!state.version&&valid.every(Boolean);
  return state;
}
function inScope(client){
  return client?.type==='window'&&client.url.startsWith(self.registration.scope);
}
function gameWindow(client){
  return inScope(client)&&gamePaths.has(new URL(client.url).pathname);
}
function waiting(){
  const pending=self.registration.waiting;
  return !!pending&&(!self.serviceWorker||pending===self.serviceWorker);
}
async function apply(source,target,deadline){
  if(target!==name||!gameWindow(source)||!waiting())return 'invalid';
  if(!(await release(true)).ready)return 'invalid';
  // Include newly opened pages and the figure viewer. A dedicated geometry
  // worker is part of the requesting game, not a second player window.
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  if(!waiting()||!windows.some(c=>c.id===source.id&&gameWindow(c)))return 'invalid';
  if(windows.some(c=>c.id!==source.id&&inScope(c)))return 'busy';
  // Do not perform a delayed takeover after the requesting page has
  // timed out and allowed its player to continue.
  if(!Number.isFinite(deadline)||Date.now()>=deadline)return 'invalid';
  await self.skipWaiting();
  return 'ok';
}
self.addEventListener('message',event=>{
  const port=event.ports[0];
  if(!port)return;
  if(event.data==='campaign:state'){
    event.waitUntil(release().catch(()=>({name,count:0,ready:false,version:''})).then(state=>port.postMessage(state)));
  }else if(event.data?.type==='campaign:apply'){
    event.waitUntil(apply(event.source,event.data.name,event.data.deadline).catch(()=>'invalid').then(result=>port.postMessage({result})));
  }
});
