// Generated per release. Scope is restricted to /bleam-play/. Never cache
// saves, unknown URLs, other games or arbitrary fetches from the browser.
const family='bleam-play::';
const name=family+'2463fe78eb3a9c780d47fe';
const files=[{"url":"/bleam-play/assets/audio-tkEDuhdB.js","digest":"6e7eb0d19d2781abed009ef475277568cc712bcc46756d1b297fb5b115b5bf3f","bytes":881662},{"url":"/bleam-play/assets/campaign-4Pr69cnf.js","digest":"532c9ffc1aec70f943b8040e9efb12103594bb093e9afdbd36dbdc6f1e104b70","bytes":1845934},{"url":"/bleam-play/assets/campaign-CnlUn4dN.css","digest":"33cfee133a6a75f4d746920c14ee6cdebdfeebaa00d2041eaf7d1b154f90b3ce","bytes":66424},{"url":"/bleam-play/assets/cleft-CL7jIH8W.webp","digest":"8c30b1d5402867da585df2d1ab1f107ceac0c8de26b4c33692faab2ed321faf7","bytes":19236},{"url":"/bleam-play/assets/deep-CpzNoefd.webp","digest":"506ad6abf97d37e634634b1727f8c847d5770f49634b76d30441b875252b4499","bytes":15222},{"url":"/bleam-play/assets/figure-BOm8of7r.js","digest":"29e4712cd6fc44dd6ba1bd73173427a774a01eed83bde0735b938fa70a809970","bytes":18245},{"url":"/bleam-play/assets/figure-oONDFccR.css","digest":"a1bbf4f05d6ec89591db7bb2f42be365dcb7cac82f52a96c692b256e1c59c837","bytes":6917},{"url":"/bleam-play/assets/kiln-CTkDjKlp.webp","digest":"b4723b4ec6400fcccd607accd2fea344fc7627f5d46319cf63e904bd82748970","bytes":28550},{"url":"/bleam-play/assets/lesson-C4aZyLgt.webp","digest":"3f844f3bc696a51bde3945b65bc7cf59bc6d7c499950d9e092506ebf431717e4","bytes":21380},{"url":"/bleam-play/assets/locale-BTWZGdoE.js","digest":"6583d18e5e7d614cc901da96516e3e6027a6970fe360977053b24dd001d699df","bytes":1139244},{"url":"/bleam-play/assets/mark-BkBjPhjc.svg","digest":"9a6303e76b99bc91bf5f0cacc7efca654f3993df1f2af0aaaa82c0e796ed0091","bytes":208},{"url":"/bleam-play/assets/rookery-DIp-1WpU.webp","digest":"c78471522bfbc598f9e9e332321f29fb2255256ef5374246fb49c9c989344ad4","bytes":24218},{"url":"/bleam-play/assets/spine-D1K4AVah.webp","digest":"fdae70ba49bdd5332130c62f1b79626e912171a77a6401bdf05fd9e8d266e599","bytes":31182},{"url":"/bleam-play/assets/tenements-CcvEHJWr.webp","digest":"dfab5db52f0f862935631121854a55de34361daf264b5da208f7f0dedf29d789","bytes":23644},{"url":"/bleam-play/assets/three.module-DwSJD7Oa.js","digest":"baca92fe4f59e42bbec2906a755643fcdd343d075a9111cc5590a0acf698c80e","bytes":610568},{"url":"/bleam-play/assets/vault-CmKLDXd8.webp","digest":"d023a810cd4b2584b4caea0642f32b51c232a44c2e64dfa4a08012cb1f76bdba","bytes":14858},{"url":"/bleam-play/assets/waterworks-DBzdF-JW.webp","digest":"e4f1ab81aec3a95d7bdd010bbdfd8c7dc9838f5c5c78d13b0d5ee3ccf2f2bf71","bytes":18784},{"url":"/bleam-play/assets/well-DN_d2KXF.webp","digest":"a41ea70d29fefedff35e245b281840a749e495a42c1362993133a1aa213ca249","bytes":27112},{"url":"/bleam-play/app.webmanifest","digest":"d42db1b58c3ce272be9a3ac4c0c3ba6c496a95eb24f9685b851ce11221ea7763","bytes":825},{"url":"/bleam-play/campaign/blocks.worker-Aj0F5LYZ.js","digest":"153e2549eafe4471002fdf37f259d124f949dfcc10e1df9b2d7b8068f2bb325d","bytes":348587},{"url":"/bleam-play/figure.html","digest":"3963e80162db5659a30f40ca2edfa8081e391914d8b7db1c6ca365090323fa2d","bytes":4322},{"url":"/bleam-play/icon-192.png","digest":"a48a6e966e77f522925637bc3347b3198e5549214ec5fcba5f3b291f31411fe1","bytes":599},{"url":"/bleam-play/icon-512.png","digest":"abfce57807fdc60b97372a5f2e2b589ffab6c3128e3a9af9da48b9f949fff32f","bytes":2972},{"url":"/bleam-play/index.html","digest":"12f60801ff7bfd45e129208cfde7f0c0f81bfe45d49bfcc72d66ab9c82a507e7","bytes":2226},{"url":"/bleam-play/safe-512.png","digest":"fb239877855b4359df0c561f3e14970032c674e4a26daadc38cd7ad94024c41f","bytes":2517},{"url":"/bleam-play/start.html","digest":"12f60801ff7bfd45e129208cfde7f0c0f81bfe45d49bfcc72d66ab9c82a507e7","bytes":2226},{"url":"/bleam-play/credits.html","digest":"8e221a558ed3bf2507504c5787f211179b1ca9f52ec5f427fe625c5626f113ee","bytes":4153}];
const list=new Set(files.map(f=>f.url));
const entry='/bleam-play/index.html';
const gamePaths=new Set(['/bleam-play/',entry,'/bleam-play/start.html','/bleam-play/update.html']);
const hash=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).map(n=>n.toString(16).padStart(2,'0')).join('');
const digest=async response=>hash(await response.arrayBuffer());

// Installation runs before there is a waiting version to offer. A tab
// that attaches partway through receives the last measured snapshot.
let latest,reported=0;
const observers=new Map();
function subscribe(client){
  if(!gameWindow(client)||!client.postMessage)return;
  observers.set(client.id,client);
  if(latest)client.postMessage(latest);
}
function progress(phase,done,total,force=false){
  const previous=latest;
  latest={type:'campaign:progress',phase,done,total};
  if(!force&&previous?.phase===phase&&done<total&&Date.now()-reported<80)return;
  reported=Date.now();
  for(const [id,client] of observers){
    try{client.postMessage(latest);}catch{observers.delete(id);}
  }
}

// Only reuse bytes from this game's own cache, at the exact URL and
// after comparison with the new manifest. Never change the active shelf.
async function reuse(file,keys){
  for(const cacheName of keys){
    try{
      const response=await caches.match(file.url,{cacheName});
      if(response?.ok&&await digest(response.clone())===file.digest)return response;
    }catch{ /* Corrupt or evicted data must be fetched again. */ }
  }
}
async function download(file,advance,firstVisit){
  // Hashed assets may already have loaded with the page on a first visit.
  const immutable=/\-[\w-]{8,}\.[\w]+$/.test(file.url);
  const options={cache:firstVisit&&immutable?'default':'reload',redirect:'error',signal:AbortSignal.timeout(120000)};
  const response=await fetch(file.url,options);
  if(!response.ok)throw Error('Incomplete campaign release '+file.url);
  // These are decoded bytes. HTTP Content-Length can describe a compressed
  // body instead, so use the sizes recorded by the packager.
  const copy=response.clone();
  const bytes=new Uint8Array(file.bytes);
  let offset=0;
  if(copy.body){
    const reader=copy.body.getReader();
    for(;;){
      const {done,value}=await reader.read();
      if(done)break;
      if(offset+value.length>bytes.length)throw Error('Incomplete campaign release '+file.url);
      bytes.set(value,offset);offset+=value.length;advance(value.length);
    }
  }
  if(offset!==file.bytes||await hash(bytes)!==file.digest)throw Error('Incomplete campaign release '+file.url);
  return response;
}
async function install(){
  const old=(await caches.keys()).filter(k=>k.startsWith(family)&&k!==name);
  const pages=new Map();
  let count=0;
  progress('reuse',0,files.length);
  await Promise.all(files.map(async file=>{
    const saved=await reuse(file,old);
    if(saved)pages.set(file.url,saved);
    progress('reuse',++count,files.length);
  }));
  const missing=files.filter(f=>!pages.has(f.url));
  const total=missing.reduce((sum,f)=>sum+f.bytes,0);
  let received=0;
  if(total)progress('download',0,total);
  const advance=n=>{received+=n;progress('download',received,total,received===n);};
  await Promise.all(missing.map(async file=>{
    pages.set(file.url,await download(file,advance,!old.length));
  }));
  const fresh=!await caches.has(name);
  const shelf=await caches.open(name);
  let written=0;
  progress('store',0,files.length);
  try{
    const writes=await Promise.allSettled(files.map(async f=>{
      await shelf.put(f.url,pages.get(f.url));
      progress('store',++written,files.length);
    }));
    const failure=writes.find(w=>w.status==='rejected');
    if(failure)throw failure.reason;
  }catch(error){
    if(fresh)await caches.delete(name);
    throw error;
  }
}
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    try{
      for(const tab of await self.clients.matchAll({type:'window',includeUncontrolled:true}))subscribe(tab);
      await install();
    }finally{observers.clear();}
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
async function release(checkAll=false,onCheck){
  const state={name,count:0,ready:false,version:''};
  if(!await caches.has(name))return state;
  const shelf=await caches.open(name);
  const keys=await shelf.keys();
  state.count=keys.length;
  const urls=new Set(keys.map(k=>k.url));
  if(keys.length!==list.size||files.some(f=>!urls.has(new URL(f.url,location.origin).href)))return state;
  const checks=checkAll?files:files.filter(f=>f.url===entry);
  let checked=0;
  const valid=await Promise.all(checks.map(async f=>{
    const response=await shelf.match(f.url);
    if(!response?.ok||await digest(response.clone())!==f.digest)return false;
    onCheck?.(++checked,checks.length);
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
async function apply(source,target,deadline,onCheck){
  if(target!==name||!gameWindow(source)||!waiting())return 'invalid';
  if(!(await release(true,onCheck)).ready)return 'invalid';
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
  if(event.data==='campaign:progress'){
    if(self.registration.installing===self.serviceWorker)subscribe(event.source);
    return;
  }
  const port=event.ports[0];
  if(!port)return;
  if(event.data==='campaign:state'){
    event.waitUntil(release().catch(()=>({name,count:0,ready:false,version:''})).then(state=>port.postMessage(state)));
  }else if(event.data?.type==='campaign:apply'){
    // Older clients expect a single, final reply on this port.
    const onCheck=event.data.progress===true?(done,total)=>port.postMessage({phase:'verify',done,total}):undefined;
    event.waitUntil(apply(event.source,event.data.name,event.data.deadline,onCheck).catch(()=>'invalid').then(result=>port.postMessage({result})));
  }
});
