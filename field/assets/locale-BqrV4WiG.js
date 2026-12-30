import{$ as e,B as t,Bt as n,D as r,Dt as i,It as a,J as o,Lt as s,M as c,Mt as l,N as u,Q as d,Qt as f,Rt as p,St as m,Zt as h,b as g,bt as _,en as v,g as y,i as b,in as x,k as S,kt as C,lt as w,mt as T,nn as E,o as D,ot as O,r as k,rn as A,sn as j,st as ee,tn as te,u as ne,v as re,vt as ie,w as ae,wt as oe,x as se,xt as ce,zt as le}from"./three.module-B0PYFgR9.js";var ue={state:`none`,invite:void 0,standalone:()=>window.matchMedia(`(display-mode:standalone)`).matches};function de(){!window.isSecureContext||!(`serviceWorker`in navigator)?ue.state=`unavailable`:(window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),ue.invite=e}),window.addEventListener(`appinstalled`,()=>{ue.invite=void 0}),ue.state=`installing`,(async()=>{let e=await navigator.serviceWorker.register(`/bleam-play/field/offline.js`,{scope:`/bleam-play/field/`,updateViaCache:`none`}),t=0;try{ue.state=await new Promise((n,r)=>{let i=()=>{let t=e.active;if(!t||t.state!==`activated`)return;let r=new MessageChannel;r.port1.onmessage=e=>{r.port1.close(),n(e.data?.ready===!0)},t.postMessage(`campaign:state`,[r.port2])};if(e.active?.state===`activated`)i();else{let t=e.installing??e.waiting??e.active;t?.addEventListener(`statechange`,()=>{t.state===`activated`?i():t.state===`redundant`&&r()})}t=window.setTimeout(()=>r(),45e3)})?`ready`:`unavailable`}finally{clearTimeout(t)}})().catch(()=>{ue.state=`unavailable`}))}async function fe(){let e=ue.invite;return e?(ue.invite=void 0,await e.prompt(),(await e.userChoice).outcome===`accepted`):!1}var M=(e=0,t=0,n=0)=>({x:e,y:t,z:n}),N=(e,t=0,n=0,r=0)=>M(e.x+t,e.y+n,e.z+r),P=(e,t,n)=>N(e,t.x*n,t.y*n,t.z*n),pe=(e,t)=>(e.x-t.x)**2+(e.y-t.y)**2+(e.z-t.z)**2,F=(e,t)=>Math.sqrt(pe(e,t)),I=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),L=(e,t,n)=>M(V(e.x,t.x,n),V(e.y,t.y,n),V(e.z,t.z,n)),R=(e,t)=>M(t.x-e.x,t.y-e.y,t.z-e.z);function me(e){let t=Math.hypot(e.x,e.y,e.z)||1;return M(e.x/t,e.y/t,e.z/t)}var z=(e,t)=>Math.atan2(t.x-e.x,e.z-t.z),B=e=>Math.atan2(Math.sin(e),Math.cos(e)),he=e=>(Math.round(e*180/Math.PI)%360+360)%360,ge=(e,t=0)=>M(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)),V=(e,t,n)=>e+(t-e)*n,H=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),U=e=>H(e)**2*(3-2*H(e)),W=(e,t,n,r)=>V(e,t,1-Math.exp(-n*r)),_e=(e,t=2)=>e.toString().padStart(t,`0`),ve=e=>_e(Math.floor(Math.max(0,e)/60))+`:`+_e(Math.floor(Math.max(0,e))%60);function ye(e,t,n=0){return Math.abs(e.x-t.x)<=t.w*.5+n&&Math.abs(e.z-t.z)<=t.d*.5+n}var be=(e,t,n,r,i)=>({...t,w:n,h:r,d:i,id:e});function xe(...e){let t=0x811c9dc5,n=e.join(`/`);for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t=Math.imul(t^t>>>16,0x7feb352d),((t=Math.imul(t^t>>>15,0x846ca68b))^t>>>16)>>>0}var Se=class{state;constructor(e){this.state=e}next(){this.state=this.state+0x6d2b79f5>>>0;let e=this.state;return e=Math.imul(e^e>>>15,1|e),(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/4294967296}range(e,t){return V(e,t,this.next())}int(e,t){return Math.floor(this.range(e,t+1))}pick(e){return e[this.int(0,e.length-1)]}shuffle(e){let t=e.slice();for(let e=t.length-1;e>0;--e){let n=this.int(0,e);[t[e],t[n]]=[t[n],t[e]]}return t}};function Ce({origin:e,dir:t},n,r=1/0){let i=0,a=r;for(let r of[`x`,`y`,`z`]){let o=(r===`x`?n.w:r===`y`?n.h:n.d)*.5,s=n[r]-e[r],c=t[r];if(Math.abs(c)<1e-8){if(Math.abs(s)>o)return 1/0;continue}let l=(s-o)/c,u=(s+o)/c;if(i=Math.max(i,Math.min(l,u)),(a=Math.min(a,Math.max(l,u)))<i)return 1/0}return i}function we({origin:e,dir:t},n,r){let i=n.x-e.x,a=n.y-e.y,o=n.z-e.z,s=i*t.x+a*t.y+o*t.z,c=r*r-(i*i+a*a+o*o-s*s);return c<0||s<0?1/0:Math.max(0,s-Math.sqrt(c))}function Te(e){let t=``;for(let n=0;n<7;n++)t=`0123456789ABCDEFGHJKMNPQRSTVWXYZ`[e&31]+t,e>>>=5;return t.slice(0,3)+`-`+t.slice(3)}function Ee(e){let t=0,n=e.trim().toUpperCase().replaceAll(`-`,``);if(!n)return null;for(let e of n){let n=`0123456789ABCDEFGHJKMNPQRSTVWXYZ`.indexOf(e);if(n<0)return null;t=32*t+n}return t>0xffffffff?null:t}function G(e,t){return!e.includes(t)&&(e.push(t),!0)}var et=e=>e===`cleaner`||e===`scout`,tt=e=>et(e)?.62:e===`heavy`||e===`matriarch`?1.4:.86,nt=.299;function rt(e,t){return e.released===void 0||e.released>t||e.stunned||e.hurt||e.hp<=0||e.wind?0:Math.max(0,nt-(t-e.released))}function it(e,t){return!et(e.kind)||e.stunned||e.hurt||e.hp<=0?0:e.wind>0?U(1-e.wind/(tt(e.kind)*.452)):U(rt(e,t)/nt)}function at(e,t){let n=ge(e.yaw),r=t.x-e.pos.x,i=t.z-e.pos.z,a=r*n.x+i*n.z,o=r*n.z-i*n.x,s=e.kind===`cleaner`,c=Math.max(0,a-(s?1.51:1.592)),l=t.y-e.pos.y;return a>.015&&l<(s?.545:1.09)&&l>-.78&&c*c+o*o<(s?.421:.495)**2}var ot=e=>e===`heavy`?.319:e===`courier`?.123:e===`hunter`||e===`sentinel`?.267:.195,st=e=>e===`guard`||e===`courier`||e===`heavy`||e===`sentinel`||e===`hunter`;function ct(e){return e===`heavy`?M(.188,.661,-.361):e===`courier`?M(.085,.682,-.332):e===`sentinel`||e===`hunter`?M(.105,.747,-.351):M(.11,.679,-.36)}function lt(e,t,n){let r=ge(e.yaw),i=ct(e.kind),a=N(e.pos,(-r.z*i.x-r.x*i.z)*n,i.y*n,(r.x*i.x-r.z*i.z)*n),o=me(R(a,t));return{wrist:a,dir:o,origin:P(a,o,Math.min((ot(e.kind)+.009)*n,Math.max(0,F(a,t)-.12)))}}var ut=[`tenements`,`waterworks`,`kiln`,`spine`,`vault`,`rookery`],dt=e=>ut.includes(e),ft=e=>dt(e)||e===`deep`,pt={survey:[`测绘校准`,`聚焦缩短至 0.36 秒，交汇扇区收窄四分之一。`],sink:[`散热校准`,`散热加快 20%，强制泄压缩短半秒。`],syntax:[`界面口令`,`携带两格构造带宽。可以让施工体接桥或封门。`],inertia:[`惯性校准`,`跌落损伤降低 30%，减轻开火后的滑移和撞击。`],quiet:[`静默校准`,`扫描与深扫留下的网络信号降低 20%。`],afterimage:[`残像校准`,`重构后，在测绘带上保留最后一段走过的路。`]},mt={old:`旧居带`,growth:`生长带`,hive:`集积带`,ivory:`终端井`},ht={walker:`滤尘者`,patrol:`巡猎者`,husk:`融巢巨像`},gt=[`keeper`,`rivet`,`scribe`,`warden`],_t={keeper:[`守灯人`,`灯座 · 旧维护廊`,`脉搏 58。右手指腹有陈旧灼痕。`],rivet:[`铆钉`,`焊工 · 折叠工坊`,`左臂有两套神经总线。其中一套反复掉线。`],scribe:[`抄写员`,`户籍备份 · 只读端口`,`运算源不在本层。机箱里有七十六张纸。`],warden:[`归线者`,`临时警卫 · 早已过期`,`主电源早已失效。胸口的辅机还在供电。`],post:[`收信人`,`过境 · 信袋`,`袋内有数百封未拆的信。`],surveyor:[`测线师`,`过境 · 回声测距`,`双目失明。测距线接在听骨上。`],water:[`汲水者`,`过境 · 冷凝车`,`水箱余量百分之九。滤芯仍在旋转。`],fisher:[`老渔工`,`断潮营 · 避风`,`甲胄内侧有五个刻下的名字。`],tide:[`潮头`,`断潮营 · 旧供电夹层`,`五份生命读数。漏电正流向一台滤水机。`],mender:[`纫线工`,`施工面 · 夹层`,`金属线从指缝穿过，接着背后的水管。`],steward:[`执事`,`聚落 · 代为保管`,`胸口检出数条不同年代的身份记录。`],runner:[`拾荒者`,`下层 · 短期停留`,`鞋底嵌着尚未凝固的碎陶。`],relay:[`窗后人`,`残存服务端`,`信号在墙面和舱顶之间往复。`],blackbox:[`死信箱`,`非登记 · 接触有风险`,`箱壁有活动的指节。看不见收信方。`],engineer:[`吊车工`,`结构维护 · 换班`,`护目镜熔在脸上，颌下有一只气阀。`],diver:[`潜井人`,`旧泵房 · 第六班`,`肺部进水。一根导管连向上层。`],hermit:[`养蜂人`,`传讯巢 · 失联`,`有两颗心脏的声纹，节拍不同。`]},vt={cleaner:`清除型`,guard:`标准驱逐系`,heavy:`重装驱逐系`,courier:`巡线兵`,shield:`织盾机`,repair:`修复回收体`,scout:`硅基斥候`,weaver:`缚网者`,matriarch:`猎团首领`,hunter:`上位追猎者`,sentinel:`上位安全警卫 · 执行体`},yt={bloom:[`活性施工`,`生长前沿提早开始，缩短空闲周期。`],noisy:[`薄壳`,`死区的掩护范围减半。`],apex:[`遗骸升举`,`真实样本都保存在高处的冷架上。`],tracking:[`监听`,`深扫越过安静期即触发定位。`],arrival:[`提前过境`,`巨像提前靠港。`],redline:[`红线`,`增援装填提前，回收体的抢修速度提高。`],arctic:[`冷阱`,`被动散热加快，蒸汽更密。`],hunger:[`匮乏`,`残骸箱只剩一个构件。`]},bt={lesson:{title:`倾斜的房间`,mark:`00`,ring:0,theme:`old`,promise:`校准层 · 找到一条能带回去的信号。`,log:`一封回信用了三十七年。发信地址和收信地址相同。`},dock:{title:`零号泊位`,mark:`Ø`,ring:0,theme:`old`,promise:`在灯还亮着的地方停一会儿。`,log:`升降井还认得你的通行码。`},tenements:{title:`倒悬住区`,mark:`01`,ring:1,theme:`old`,giant:`walker`,promise:`窗灯挂在天花板上。下层有人在借电。`,log:`水往下流，晾衣绳却在头顶。`},waterworks:{title:`干海`,mark:`02`,ring:1,theme:`old`,giant:`walker`,promise:`沿倒空的水库，追踪仍在呼吸的冷库。`,log:`最后一次泄洪，冲走了整条街的门牌。`},kiln:{title:`造骨场`,mark:`03`,ring:2,theme:`growth`,giant:`walker`,promise:`一座拱桥正在合拢。用施工体改写支路。`,log:`陶壳里有气泡。气泡里有尚未修完的楼。`},spine:{title:`背风脊`,mark:`04`,ring:2,theme:`growth`,giant:`patrol`,promise:`沿巨型肋骨上行。断电可以使重装停摆。`,log:`原定七十天的工程，至今没有停机。`},vault:{title:`垂直档案`,mark:`05`,ring:3,theme:`hive`,giant:`patrol`,promise:`在下载阵列与巡猎者之间找出死区。`,log:`每一扇窗都是一份尚未注销的命令。`},rookery:{title:`寄巢`,mark:`06`,ring:3,theme:`hive`,giant:`husk`,promise:`两套猎群在争夺同一条供能线。`,log:`黑壳向城市深处长出第三座钟楼。`},well:{title:`千层之喉`,mark:`07`,ring:4,theme:`ivory`,promise:`下到井心，拆除守卫体内外的锁。`,log:`井底可以手动封存。临时密钥的权限仅限本阶域。`},cleft:{title:`无声长阶`,mark:`08`,ring:4,theme:`old`,promise:`在两堵水泥墙之间，沿石像登上 194 米高的长阶。`,log:`慢走过桥。在三道桥心的圆环内停步，长按扫描，能让上层的守卫保持沉寂。顶层可深扫归档，不计入六域密钥。`},deep:{title:`深层阶域`,mark:`∞`,ring:5,theme:`hive`,promise:`沿分岔的升降井深入。阶域代码决定本次异变协议。`,log:`没有图册的下一页。`}},xt={submit:[`接入`,`第十一年，井里寄来一份薄薄的名册。`,`所有在册住民都分到了水。灯下还有十七双没有主人的鞋。`],scatter:[`分发`,`第十六年，七座聚落同时要求建设者停工。`,`在它们的边界上，一扇门每天打开两次，又被另一座城焊死。`],seal:[`封存`,`第三十二年，有人把烧黑的井盖改成一张桌子。`,`没有命令抵达。桌子下面又开始长出一条走廊。`],entrust:[`交付`,`第四年，没人值守的接口发来一段不完整的呼吸。`,`门只开了八秒。脚印从门的两边同时开始。`]};function St(e){let t=new Se(xe(`deep`,e));return{source:t.pick(ut),protocols:t.shuffle(Object.keys(yt)).slice(0,t.int(1,5))}}var Ct=e=>Object.hasOwn(bt,e),wt=[`静默`,`回声`,`追踪`,`定位`,`清剿`],Tt=(e,t=75,n=100)=>e>=n?4:e>=t?3:e>=40?2:+(e>=10),Et=e=>[N(e,.42,0,-3.47),N(e,1.67,0,-1.77),N(e,1.64,0,1.44),N(e,.33,0,3.48)],en=e=>e.kind===`contact`&&e.value===0,tn=(e,t)=>en(t)&&!e.s.used.includes(`camp-fled`);function nn(e){if(e.s.used.includes(`camp-fled`))return`abandoned`;let t=e.stage===`deep`?void 0:e.h.stories[0];if(t?.route===`bypass`||e.s.task.includes(`backup`))return`diverted`;let n=e.s.devices[`cable-0`];return n&&(n.hp<=0||n.disabled>0)||t?.route===`dry`||e.s.track.hits.includes(`power-0`)||e.s.track.hits.includes(`relay-0`)?`dark`:`lit`}var rn={x:3.33,y:2.44,z:1.153},an=[`断潮 · 旧渔网`,`五个信号从测绘带上消失了。岸边只剩一截旧渔网。`],on=(e,t)=>e.stage===`tenements`&&t.id===`contact`&&t.value===1&&e.h.stories[0]?.status===`missed`,sn=e=>N(e,-rn.z,rn.y,rn.x),cn=e=>M(Math.round(e.x*10)/10,Math.round(e.y*10)/10,Math.round(e.z*10)/10);function ln(e,t,n){if(!e.length)return;let r=[0];e.length>1&&r.push(e.length-1);let i=0;for(let t=1;t<e.length;t++)i+=F(e[t-1],e[t]);let a=[];function o(t,n){let r=e[t],i=e[n],o=.65**2,s=-1,c=i.x-r.x,l=i.y-r.y,u=i.z-r.z,d=Math.max(1e-9,pe(r,i));for(let a=t+1;a<n;a++){let t=e[a],n=pe(t,L(r,i,H(((t.x-r.x)*c+(t.y-r.y)*l+(t.z-r.z)*u)/d)));n>o&&(s=a,o=n)}s>0&&a.push({a:t,b:n,peak:s,error:o})}for(o(0,e.length-1);r.length<96&&a.length;){a.sort((e,t)=>e.error-t.error);let{a:e,b:t,peak:n}=a.pop();r.push(n),o(e,n),o(n,t)}return{elapsed:Math.round(t),sites:n,meters:Math.round(i),points:r.sort((e,t)=>e-t).map(t=>cn(e[t]))}}var un=e=>ut.filter(t=>e.archive[t]>0),dn=e=>ut.reduce((t,n)=>t+e.archive[n],0),fn=e=>ut.every(t=>e.archive[t]>0),pn=e=>e.echoes.length===4&&[0,1,2,3].every(t=>e.echoes.includes(t)),mn=`寻找携带网络终端遗传因子的人。`,hn=`网络终端遗传因子 · 未确认`,gn=`雾亥离开了这一层。搜寻仍在继续。`;function _n(e){let t=un(e).length;return e.ending===`seal`&&!fn(e)?`井底的接口已经封存。其余样本仍可归档。`:e.ending?`越过这座井，临时密钥就失效了。`:t?t===1?`样本中有一段访问序列。其余部分缺失。`:t<4?`几份样本都指向同一座井。`:t<6?`井底的仲裁节点还在工作。它只识别本地的序列。`:dn(e)>6?`多出的序列指向同一座井。密钥的范围没有扩大。`:`六处记录吻合。临时密钥仅在这片阶域有效。`:`回信在重复。来源不明。`}var vn=[`序列归档`,`校准与权限`,`纪元推进`,`城市变化`];function yn(e=20261222){return{schema:2,seed:e>>>0,training:!1,runs:0,lifetime:0,year:0,deaths:0,epochs:Object.fromEntries(Object.keys(bt).map(e=>[e,0])),archive:Object.fromEntries(ut.map(e=>[e,0])),cleftClears:0,deepClears:0,deepSeed:xe(`below`,e),checkpoint:0,tideStep:0,tideCheckpoint:!1,tideSettled:!1,endings:[],selected:[],pieces:0,repairs:2,effects:[],sales:{},contacts:{},stories:{},heard:[],carries:[],echoes:[],traces:[],journal:[],history:[],memories:{},discovered:[],deepRecords:[],stats:{shots:[0,0,0],breaches:0,breaks:0,scans:0,deep:0,spent:0,steps:0,keys:0}}}var bn=(e,t)=>Ct(t),xn=e=>function(e,t){return[`survey`,`sink`,`syntax`,`inertia`,`quiet`,`afterimage`].slice(0,Math.min(6,+!!t+e.length))}(un(e),e.training),Sn=(e,t)=>{if(!xn(e).includes(t))return!1;if(e.selected.includes(t))e.selected=e.selected.filter(e=>e!==t);else if(e.selected.length===2)return!1;else e.selected.push(t);return!0},Cn=(e,t)=>{e.pieces=H(e.pieces+t,0,99)};function wn(e,t,n,r){let i={epoch:e.runs,title:t,body:n};r&&(i.rows=r),e.journal.push(i),e.journal.length>512&&e.journal.shift()}function Tn(e,t,n,r){let i=e.history.at(-1);if(i?.body===n&&i.title===t&&i.job===r&&i.epoch===e.runs)return!1;let a={epoch:e.runs,title:t,body:n};return r!==void 0&&(a.job=r),e.history.push(a),e.history.length>360&&e.history.shift(),!0}function En(e,t){return e.contacts[t]??(e.contacts[t]={step:0,exchanges:0})}function er(e,t){let n=e.stories[0]?.verdict,r={seed:t===`deep`?e.deepSeed:e.seed,stage:t,epoch:t===`deep`?0:e.epochs[t]};if(ft(t)&&(r.streets=3),t===`dock`)r.warden=e.archive.kiln>0||e.archive.spine>0,r.visitor=function(e){if(e.training||un(e).length||e.runs)return[`post`,`surveyor`,`water`][e.runs%3]}(e),r.camp=n===`dock`;else if(dt(t)){let i=ut.indexOf(t)*2,a=e.stories[i],o=e.stories[i+1],s=a?.status===`settled`||a?.status===`missed`,c=o?.status===`settled`||o?.status===`missed`;r.story=s&&!c?i+1:c&&!s?i:i+e.epochs[t]%2,i===0&&(r.story=+!!s),r.camp=n===`stay`}return r}function tr(e,t){let{stage:n,kind:r,tag:i}=t;if(r===`extract`&&!(t.buffered>0))throw Error(`没有可归档的序列`);if(r===`ending`&&(!t.ending||n!==`well`||e.checkpoint!==4||t.ending!==`seal`&&!fn(e)||t.ending===`entrust`&&!pn(e)))throw Error(`终端锁仍在工作`);let a=r===`death`,o=new Se(xe(e.seed,e.runs,n,i)),s=t.clock,c=xn(e),l=e.runs,u=_n(e),d=n===`lesson`,f=r===`extract`?t.buffered:0;f>0&&(dt(n)&&(e.archive[n]+=f),n===`cleft`&&e.cleftClears++,n===`deep`&&(e.deepClears++,function(e,t){let n=e.findIndex(e=>e.code===t.code),r=n<0?1:(e.splice(n,1)[0].visits??1)+1;e.unshift({...t,visits:r}),e.length=Math.min(100,e.length)}(e.deepRecords,{code:i,count:f,route:ln(t.track,s,t.sites??0)}),e.deepSeed=xe(e.deepSeed,e.deepClears)));let p=n===`deep`,m=a&&!p?o.int(3,17):0,h=a?m+` 年`:o.int(2,17)+` 周`;if(d)e.training=!0;else if(p)e.epochs.deep++,a&&e.deaths++;else{e.lastStage=n,e.runs++,e.epochs[n]++,e.year+=m,e.sales={},e.carries=e.carries.filter(e=>e!==`letter`),a&&(e.deaths++,e.repairs=1);{let r={};for(let[e,n]of Object.entries(t.damage))e===`heart-plate`||!n.scars.length||o.next()<.5||(r[e]={...n,folded:!1,scars:n.scars.slice(-4).map(e=>({...e,kind:`scorch`,life:0,at:-200,growth:void 0}))});e.memories[n]=r}if(a&&e.selected.includes(`afterimage`)?e.after={stage:n,track:t.track.slice(-100)}:n===e.after?.stage&&delete e.after,t.story!==void 0){let r=t.story,i=e.stories[r];r===0&&n===`tenements`&&!i&&(e.stories[r]={status:`missed`,epoch:e.runs-1},wn(e,...an)),i&&(i.status===`undertaken`||i.status===`ready`||i.status===`heard`)&&(i.status=`missed`,wn(e,r===0?`断潮 · 未竟`:`联系中断`,`等你回来，电台已经换了频率。`))}for(let n of t.scans)G(e.discovered,n);r===`ending`&&t.ending&&(e.ending=t.ending,G(e.endings,t.ending),wn(e,`井底 · `+xt[t.ending][0],[...xt[t.ending].slice(1),...nr(e),gn,hn].join(`
`)))}e.lifetime+=s,delete e.quick,delete e.resume;let g=xn(e).filter(e=>!c.includes(e));for(let t of g)e.selected.length<2&&e.selected.push(t);let _=d?`校准结束`:a?`重构完成`:r===`ending`?`井底回声`:r===`recall`?`主动撤回`:`序列归档`,v=d?r===`skip`?`已接入零号泊位。可从升降井重访校准层。`:`校准样本入库。任选一处阶域开始取证。`:p?f?`深层记录已保存。构件与修复单元留在原层。`:`记录中断。仍可沿原路重试。`:a?`跨过 `+h+`。缓冲丢失 `+t.buffered+` 条。原路已不复存在。`:r===`ending`?gn:n===`cleft`&&f?`上门的序列已经归档。石阶下的回声渐渐消失。`:f>0?`归档 `+f+` 条。离开 `+h+`。新支路已经焊上。`:`缓冲丢失 `+t.buffered+` 条。井门关闭了 `+h+`。`,y=g.map(e=>pt[e][0]),b=d?f?`校准样本 · 不计入阶域`:`跳过校准`:f?(n===`deep`?`深层记录 +`:n===`cleft`?`长阶记录 +`:`真序列 +`)+f:t.buffered?`缓冲丢失 `+t.buffered+` 条`:`没有携带序列`,x=n===`deep`?0:Object.keys(e.memories[n]??{}).length,S=d?`零号泊位已接通`:r===`ending`&&t.ending?xt[t.ending][0]:n===`deep`?f?`下一组协议已生成`:`协议与路线保留`:n===`well`?e.checkpoint?`井内检查点保留`:`井壁重新封合`:n===`cleft`?`长阶记录不计入六域密钥`:x?`保留 `+x+` 处旧灼痕`:`支路重新焊接`,C=[b,y.join(` · `)||`已获得的权限保留`,d?`校准层不推进纪元`:p?`深层补给已归还`:_e(l,3)+` → `+_e(e.runs,3)+`    /    `+h,S];if(!p){let t=f&&dt(n)&&_n(e)!==u?`
`+hn+`
`+_n(e):``;wn(e,bt[n].title+` · `+_,v+t,C)}return{title:_,summary:v,elapsed:m,opened:g,n:f,rows:C}}function nr(e){let t=[];for(let n of gt){let r=e.contacts[n];if(!r||r.step<3)continue;let i=r.choice,a=n===`keeper`?i===`truth`?`她把旧约定刻在了灯座下面。`:`她又给那个不露面的换芯人留了一双手套。`:n===`rivet`?i===`give`?`两只手同时握住了焊枪。`:i===`sell`?`厨房的铲子自己翻了面。她在门外看了一会儿。`:`只有右手还记得要熄灯。`:n===`scribe`?i===`wall`?`名册第七行的字被改过一次。`:`名册封存，机器删除了自己的名字。`:i===`restore`?`上行缆传来一声迟到的「准予换岗」。`:i===`cut`?`旧哨兵第一次走到了桥的另一端。`:`旧命令过期后的又一年。他仍在这里。`;t.push(_t[n][0]+`　`+a)}return e.heard.includes(`lamp-left-on`)&&t.push(`保育冷库　灯芯换过了一次。值班簿上多出一行铅笔字。`),e.stories[0]?.status===`missed`&&t.push(`断潮营　五根绝缘杆从水面上消失了。`),e.stories[0]?.verdict===`stay`&&t.push(`断潮营　泵房换了新叶轮。水里还是有铁味。`),e.stories[0]?.verdict===`dock`&&t.push(`断潮营　零号泊位的甲板边，多了五根绝缘杆。`),t}var rr={extend:`延伸`,close:`封闭`,coat:`添构`};function ir(e){for(let t of e.layout.fronts)e.s.growth.push({id:t.id,action:t.type,timer:t.start,phase:`idle`,manual:!1,halt:0,warned:!1})}function ar(e){return N(e.position,e.gate.w>.8?e.gate.w*.5+1.6:0,3,e.gate.d>.8?e.gate.d*.5+1.6:0)}function or(e){return e.phase===`complete`?1:e.phase===`working`?1-e.timer/12:0}function sr(e,t,n){let r=e.s.growth[t],i=e.layout.fronts[t];return!r||!i||e.s.bandwidth<1||r.halt>0||r.phase===`dead`||r.phase===`complete`||n===`close`&&i.type===`extend`||n===`extend`&&i.type!==`extend`?!1:(r.phase=`warning`,r.action=n,r.timer=11,r.manual=!0,r.warned=!1,e.s.bandwidth--,e.sound(`confirm`),e.note(`已发送口令 · `+rr[n],`chime`),!0)}function cr(e,t,n){let r=e.s.growth[t];r&&r.phase!==`complete`&&(n?(r.phase=`dead`,e.note(`接头熔断 · 本纪元停止施工`,`chime`,4,{icon:`builder`,label:`施工面`,then:`cut`})):(r.halt=60,e.note(`模板暂停 60 秒`,`quiet`,4,{icon:`builder`,value:`60 s`,then:`wait`})),e.burst(`spark`,ar(e.layout.fronts[t])),G(e.s.task,`build`))}function lr(e,t){for(let[n,r]of e.layout.fronts.entries()){let i=e.s.growth[n];if(!(i.phase===`dead`||F(e.p,r.position)>120)){if(i.halt>0)i.halt=Math.max(0,i.halt-t);else if(!(e.player.hold?.type===`exit`&&e.player.hold.required-e.player.hold.elapsed<=4)&&(i.phase!==`complete`||i.action===`close`)&&(i.timer=Math.max(0,i.timer-t),i.phase===`warning`&&!i.warned&&(i.warned=!0,e.note(`施工预警 · `+rr[i.action]+` · 11 秒`,`alert`,5,{icon:`builder`,label:rr[i.action],value:`11 s`,then:`alert`}),e.sound(`tower-detect`,r.position)),!(i.timer>0)))switch(i.phase){case`idle`:i.phase=`warning`,i.timer=11,i.warned=!1;break;case`warning`:i.phase=`working`,i.timer=12,e.sound(`door`,r.position);break;case`working`:if(i.action!==`extend`&&(ye(e.p,r.gate,1.5)||e.s.enemies.some(e=>ye(e.pos,r.gate,.95)))){i.timer=.5;break}if(i.action===`extend`)e.terrain.raised.add(i.id);else{let t={...r.gate};i.action===`coat`&&(t.d>t.w?(t.z+=t.d*.32,t.d*=.36):(t.x+=t.w*.32,t.w*=.36)),e.terrain.gates.set(i.id,t)}i.phase=`complete`,i.timer=45,e.sound(`door`,r.position),e.burst(`dust`,r.position,2),(i.manual||F(e.p,r.position)<40)&&G(e.s.task,`build`),e.note(`结构完成 · `+rr[i.action],`quiet`,4,{icon:`builder`,label:rr[i.action],then:`check`});break;case`complete`:e.terrain.gates.delete(i.id),i.phase=`cooling`,i.timer=e.layout.protocols.includes(`bloom`)?28:85;break;case`cooling`:i.phase=`idle`,i.timer=18,i.manual=!1,i.action=r.type}}}}function ur(e){for(let[t,n]of e.layout.fronts.entries()){let r=e.s.growth[t];if(r.phase!==`complete`||r.action===`extend`)continue;let i={...n.gate};r.action===`coat`&&(i.d>i.w?(i.z+=i.d*.32,i.d*=.36):(i.x+=i.w*.32,i.w*=.36)),e.terrain.gates.set(r.id,i)}}var dr={tap:.05,pierce:.64,breach:2.4},fr={scorch:`熔痕`,bore:`穿孔`,door:`可通行破口`,crater:`盲坑 · 不可穿`},pr=e=>({id:e.id,folded:!1,scars:[],revision:0}),mr=e=>e.axis===`x`?e.d:e.w,hr=e=>e.axis===`x`?e.w:e.d,gr=(e,t,n,r=0)=>N(e,e.axis===`x`?t:r,n,e.axis===`x`?r:t),_r={glass:`玻璃板`,steel:`合金肋板`,cement:`混凝土`,ceramic:`陶瓷夹层`,pipe:`管线井`},vr={glass:.52,steel:1.14,cement:1,ceramic:.89,pipe:.84};function yr(e,t,n=dr[t]){let r=mr(e)*vr[e.skin];return t===`tap`||n<.06?{kind:`scorch`,cost:r,through:!1}:e.grade===`shell`||n+1e-5<r?{kind:`crater`,cost:r,through:!1,tier:t}:{kind:t===`breach`&&n>=Math.max(.88,r)?`door`:`bore`,cost:r,through:!0}}var br=.88,xr=1.12,Sr=.82;function Cr(e){return e.grade===`laminate`&&e.yield&&e.h>=4.1&&hr(e)>6}var wr=(e,t)=>Cr(e)&&Math.abs(t)<.56,Tr=(e,t)=>t.folded?t.scars.find(t=>t.kind===`door`&&wr(e,t.u)):void 0;function Er(e,t,n,r,i,a){let o=r.kind,s=o===`door`,c=s?2.19:o===`bore`?.49:o===`crater`?r.tier===`breach`?.86:.38:.25,l=s?2.7:c,u=H(e.axis===`x`?n.x-e.x:n.z-e.z,(c-hr(e))/2,(hr(e)-c)/2),d=s?(-e.h+l)*.5-.002:H(n.y-e.y,(l-e.h)/2,(e.h-l)/2);if(r.through){let e=t.scars.find(e=>e.kind===o&&Math.abs(e.u-u)<.001&&Math.abs(e.v-d)<.001);if(e)return e}let f=a&&(e.axis===`x`?a.z:a.x),p=f?-Math.sign(f):(e.axis===`x`?n.z>=e.z:n.x>=e.x)?1:-1,m={kind:o,u,v:d,w:c,h:l,at:i,side:p,depth:r.through?mr(e):o===`crater`?Math.min(r.tier===`breach`?2.13:1.18,mr(e)*.68):.045,life:s?42:o===`bore`?19:o===`crater`?27:7};if(t.scars=t.scars.filter(t=>o===`crater`&&t.kind===`crater`&&t.side===p&&Math.hypot(t.u-u,t.v-d)<.42?(m.depth=Math.min(mr(e)*.9,2.5,t.depth+.62),!1):ei(t)||!r.through&&(t.side!==p||t.kind===`crater`&&o!==`crater`)?!0:!(Math.abs(t.u-u)+t.w*.5<=c*.5+.001&&Math.abs(t.v-d)+t.h*.5<=l*.5+.001)),o===`crater`)for(let n of t.scars)n.kind===`crater`&&n.side!==p&&Math.abs(n.u-u)*2<c+n.w&&Math.abs(n.v-d)*2<l+n.h&&(m.depth=Math.min(m.depth,Math.max(.01,mr(e)-n.depth-.057)));return!r.through&&t.scars.filter(e=>!ei(e)).length>=20&&t.scars.splice(t.scars.findIndex(e=>!ei(e)),1),s&&wr(e,u)&&(t.folded=!0),t.scars.push(m),t.revision++,m}var ei=e=>e.kind===`bore`||e.kind===`door`,ti=e=>e.scars.some(e=>ei(e)&&(e.growth??1)>=.42),ni=e=>e.scars.some(e=>e.kind===`door`&&(e.growth??1)>=.94);function ri(e,t,n){let r=Math.max(e.left,t.left),i=Math.min(e.right,t.right),a=Math.max(e.bottom,t.bottom),o=Math.min(e.top,t.top),s=Math.max(e.back,t.back),c=Math.min(e.front,t.front);r>=i||a>=o||s>=c?n.push(e):(e.bottom<a&&n.push({...e,top:a}),e.top>o&&n.push({...e,bottom:o}),e.left<r&&n.push({...e,right:r,bottom:a,top:o}),e.right>i&&n.push({...e,left:i,bottom:a,top:o}),e.back<s&&n.push({...e,left:r,right:i,bottom:a,top:o,front:s}),e.front>c&&n.push({...e,left:r,right:i,bottom:a,top:o,back:c}))}function ii(e,t){let n=t.growth??1,r=t.kind===`door`,i=r?12:7,a=new Se(xe(e.id,t.u,t.v)),o=t.h*n,s=t.v-o*.5,c=r?[.89,.94,.95,.99,.97,1,.99,.96,.9,.8,.66,.42]:[.53,.82,.96,1,.96,.81,.54],l=[];for(let e=0;e<i;e++){let u=r&&e<9,d=(u?.958+.042*c[e]:c[e])*t.w*.5*n,f=u?.954:.86;l.push({left:t.u-d*a.range(f,1),right:t.u+d*a.range(f,1),bottom:s+o*e/i,top:s+o*(e+1)/i})}if(r&&n>=1&&wr(e,t.u)){let e=s+o;for(let e=9;e<12;e++){let t=l[e],n=(12-e)*.036;t.left=Math.min(t.left,-.88-n),t.right=Math.max(t.right,br+n)}l.push({left:-.88,right:br,bottom:e,top:e+xr})}return l}function ai(e,t){let n=hr(e)/2,r=e.h/2,i=mr(e)/2,a=[{left:-n,right:n,bottom:-r,top:r,back:-i,front:i}];for(let n of t.scars)if(n.kind!==`scorch`)for(let t of ii(e,n)){let e={...t,back:-i,front:i};if(!ei(n)||(n.growth??1)<.42){let t=n.growth??1,r=n.depth*(ei(n)?t:Math.min(1,t*1.44));n.side>0?e.back=i-r:e.front=-i+r}let r=[];for(let t of a)ri(t,e,r);a=r}return a.map((t,n)=>{let r=gr(e,(t.left+t.right)*.5,(t.bottom+t.top)*.5,(t.back+t.front)*.5),i=t.right-t.left,a=t.front-t.back;return be(e.id+`.`+n,r,e.axis===`x`?i:a,t.top-t.bottom,e.axis===`x`?a:i)})}var oi=class{walls;fragments=new Map;damage={};constructor(e,t){this.walls=e;for(let n of e)this.damage[n.id]=t?.[n.id]?structuredClone(t[n.id]):pr(n),this.damage[n.id].scars.some(e=>e.growth!==void 0)&&this.active.add(n),this.refresh(n)}refresh(e){this.fragments.set(e.id,ai(e,this.damage[e.id]))}cast(e,t=1/0){let n=[];for(let r of this.walls){if(Ce(e,r,t)===1/0)continue;let i=1/0;for(let n of this.fragments.get(r.id))i=Math.min(i,Ce(e,n,t));i!==1/0&&n.push({wall:r,t:i})}return n.sort((e,t)=>e.t-t.t)}active=new Set;advance(e){for(let t of this.active){let n=this.damage[t.id],r=!1,i=!1;for(let t of n.scars){if(t.growth===void 0)continue;let n=(e-t.at)/(t.kind===`door`?Sr:.51),a=n<.16?.15:n<.34?.32:n<.62?.49:n<1?.76:1;a===t.growth?i=!0:(a>=1?delete t.growth:(t.growth=a,i=!0),r=!0)}i||this.active.delete(t),r&&(n.revision++,this.refresh(t))}}hurt(e,t,n,r,i=!1,a){let o=this.damage[e.id],s=o.revision,c=Er(e,o,t,n,r,a);return o.revision===s||(i&&c.kind!==`scorch`&&(c.growth=.15,this.active.add(e)),this.refresh(e)),c}},si=[1.84,3.23,4.62,6.01],ci=.686;function li(e,t,n){let r=e.skin===`pipe`;if(!ei(t)||!r&&e.skin!==`cement`)return;let i=r?6.68:1.72;if(n<.16||n>=i)return;let a=mr(e)*.5,o=H((n-.16)/.48)*H((i-n)/.71),s=r?1.52:t.kind===`door`?1.39:.92,c=H(t.v,1.12-e.h/2,e.h/2-.4),l={w:e,cut:t,center:gr(e,t.u,c+.37,r?t.side*(a+.4):-.31*t.side),radius:o*s,life:i,age:n};if(r){let n=t.side*(e.axis===`x`?1:-1);Math.abs(t.u+n*(t.w*.5+.106))>hr(e)/2&&(n=-n),l.jet=gr(e,t.u+n*t.w*.45,t.v+t.h*.225,t.side*(a+.052)),l.pool=gr(e,t.u+n*(t.w*.5+.304),.034-e.h*.5,t.side*(a+.98))}return l}function ui(e,t,n,r){for(let i of e){if(i.radius<.23)continue;let e=R(t,i.center),a=e.x*n.x+e.y*n.y+e.z*n.z;if(a<-i.radius||a>r+i.radius)continue;let o=i.radius*i.radius-e.x*e.x-e.y*e.y-e.z*e.z+a*a;if(o<=0)continue;let s=Math.sqrt(o);a+s>.001&&(r=Math.min(r,Math.max(0,a-s)))}return r}function di(e,t,n){if(!e.terrain.clear(t,n))return!1;if(!e.clouds.length)return!0;let r=F(t,n);return ui(e.clouds,t,me(R(t,n)),r)>=r}function fi(e,t){return e.pool&&Math.abs(e.pool.y-t.y)<.18&&I(e.pool,t)<.686}function pi(e,t){let n=t.pool;e.sound(`beacon-break`,n,.49,`地面积水放电`),e.burst(`arc`,n,.55),e.player.ground&&!e.player.lift&&fi(t,e.p)&&(e.wound(7,`漏电`,!1,R(n,e.p)),e.player.slow=Math.max(e.player.slow,.42));for(let n of e.s.enemies)n.hp>0&&fi(t,n.pos)&&(n.stunned=Math.max(n.stunned,1.05),n.wind=n.signal=0,e.burst(`arc`,N(n.pos,0,.44),.56))}function mi(e,t,n,r,i){let a=n.kind===`door`?.308:.205,o=a+Math.sqrt(Math.max(.04,(t.h*.5+n.v)*2/9.81)),s=e=>r>=e&&r-i<e,c=n.kind===`door`;if(s(a)){let r=gr(t,n.u,n.v,-n.side*(mr(t)/2+.13));e.fx.push({type:`spall`,source:t.skin,at:r,power:c?1.68:.84}),t.skin===`pipe`?(e.sound(`vent`,r,.82,`管线爆裂`),F(r,e.p)<19&&e.note(`蒸汽遮蔽视线 · 避开漏电的积水`,`alert`,4.82,{icon:`waves`,label:`漏电`,then:`alert`})):(t.skin===`glass`||t.skin===`ceramic`)&&e.sound(`beacon-break`,r,.71,`面板迸裂`)}if(s(o)){let r=gr(t,n.u,.046-t.h*.5,-n.side*(mr(t)/2+1.14));e.sound(t.skin===`steel`?`door`:`land`,r,c?.83:.39,`碎料落地`),t.skin===`cement`&&e.burst(`dust`,r,c?.87:.41);for(let t of e.s.enemies)t.hp<=0||t.alert>1||t.kind===`repair`||t.stunned||F(t.pos,r)>(c?23:14)||(t.alert=2.62,t.goal={...r})}}function hi(e,t=0){e.clouds.length=0;let n=e.terrain.walls;for(let r of n.walls)for(let i of n.damage[r.id].scars){if(!ei(i))continue;let n=e.now-i.at;if(n>=6.68||n<0)continue;t&&n<1.8&&mi(e,r,i,n,t);let a=li(r,i,n);a&&(e.clouds.push(a),t&&a.pool&&si.some(e=>n>=e&&n-t<e)&&pi(e,a))}}function gi(e,t){let n=Math.max(t.w,t.d),r=n-(t.id===`e7-12`?Math.min(47,n*.59):0),i=-n*.5;return{start:i,ceiling:4.82+xe(e.seed,t.id,`arch`)%170*.01,end:i+r,mid:i+r*.5,len:r,parts:Math.ceil(r/7.6)}}var _i=(e,t)=>t.kind===`corridor`&&dt(e.source),vi=.144,yi=1.07,bi=.095,xi=.27,Si=.82;function Ci(e,t,n,r){let i=n*Math.PI*.5,a=Math.round(Math.sin(i)),o=Math.round(Math.cos(i)),s=e.edges.find(n=>{if(n.from!==t.id&&n.to!==t.id)return!1;let r=e.nodes[n.from===t.id?n.to:n.from];return(r.x-t.x)*a+(r.z-t.z)*o>5}),c=e.decks.find(e=>e.id===s?.deck);return!s&&(_i(e,t)||e.stage===`cleft`)?{entry:s,dx:a,dz:o,post:0}:e.stage===`lesson`&&t.id===1&&n===3?{entry:s,dx:a,dz:o,post:r<0?5.83:5.01}:c?{entry:s,dx:a,dz:o,post:Math.min(c.w,c.d)*.5-vi}:{entry:s,dx:a,dz:o,post:(s?2.32:1.5+xe(t.id,n,r,e.key)%300*.01)+.32}}var wi=(e,t)=>e.stage!==`dock`&&!(e.stage===`lesson`&&[0,2].includes(t.id))&&!(e.stage===`well`&&t.id>2);function Ti(e,t,n,r){let{entry:i,dx:a,dz:o,post:s}=Ci(e,t,n,r),c=!!i&&i.kind!==`seam`&&i.kind!==`lift`,l=wi(e,t);if(!l&&!c)return;let u=(n%2?t.d:t.w)/2-.58;return{entry:i,dx:a,dz:o,post:s,extent:l?u:Math.min(u,s+1.68),depth:(n%2?t.w:t.d)/2-xi,bridge:c}}function Ei(e,t){let n=[];for(let r=0;r<4;r++)for(let i of[-1,1]){let a=Ti(e,t,r,i);if(!a)continue;let{dx:o,dz:s,post:c,extent:l,depth:u,bridge:d}=a,f=(l+c)*.5*i,p=l-c,m=`rim-`+t.id+`-`+r+`-`+i,h=(e,n)=>N(t,s*e+o*u,n,-o*e+s*u);p>.01&&n.push(be(m,h(f,yi*.5),o?.083:p,yi,o?p:.083)),d&&n.push(be(m+`-joint`,h(c*i,.66),o?Si:.29,1.32,o?.29:Si))}return n}function ea(e,t){let n=[],r=[],i=t.w>t.d,a=Math.max(t.w,t.d),o=Math.min(t.w,t.d),s=(e,a,o,s,c,l,u=!0)=>{let d=M(t.x+(i?o:e),t.y+a,t.z+(i?-e:o)),f=be(t.id+`-rib`+n.length,d,i?l:s,c,i?s:l);n.push(f),u&&r.push(f)};for(let e of[-1,1])t.rails&&s((o*.5-vi)*e,yi*.5,0,bi,yi,a-.22,!1);if(t.tunnel){let{ceiling:n,len:r,mid:i,parts:a,start:c}=gi(e,t);s(0,n+.37,i,o+.51,.61,r);for(let e of[-1,1]){let t=(o*.5-.163)*e;s(t,1.19,i,.34,2.38,r),s(t,n-.36,i,.71,.84,r);for(let t=0;t<a;t++)(t+ +(e===1))%3!=1&&s(e*o*.5,n*.5,c+(t+.5)*r/a,.48,n,r/a-.13)}}return{parts:n,structure:r}}var ta={tenements:{"e1-2":16,"e0-5":-18,"e10-35":12,"e17-32":-13},waterworks:{"e1-2":-9,"e0-3":32,"e8-9":-21,"e10-32":14},kiln:{"e1-2":9,"e6-38":-23,"e10-15":18,"e14-19":-16},spine:{"e2-3":-23,"e8-12":12,"e10-17":16,"e20-21":-19,"e21-22":12},vault:{"e2-41":21,"e0-1":-19,"e37-38":25,"e33-34":-22},rookery:{"e2-47":23,"e1-2":-17,"e0-31":17,"e14-33":-18},deep:{"e2-3":-21,"e5-15":26,"e13-16":-24,"e17-19":16}},na={tenements:.19,waterworks:-.16,kiln:.13,vault:-.21,rookery:.23,deep:-.11};function ra(e,t){let n=ta[e]?.[t.id];if(!n)return 0;let r=Math.max(t.w,t.d),i=Math.sign(n)*Math.min(Math.abs(n),r*.152),a=Math.ceil(r/14)*4,o=[],s=Math.max(.049,5.2/r);for(let t=0;t<=a;t++){let n=H((t/a-s)/(1-2*s)),r=Math.sin(2*Math.PI*n),c=n+(na[e]??0)*n*(1-n)*r*r,l=c<.5?1:-.78,u=c<.5?c:1-c,d=Math.min(1,4*u),f=1-d,p=Math.max(0,4*u-1),m=l*d*d*(1+2*f);o.push(i*(m*(1-p*p*(3-2*p))+Math.sign(l)*1.27*p*p*(1-p)))}t.tunnel=!1,t.bow={offsets:o,extent:Math.abs(i)};let c=Math.hypot(r,t.riseX+t.riseZ)/a,l=0;for(let e=1;e<=a;e++)l+=Math.hypot(c,o[e]-o[e-1])-c;return l}var ia=(e,t)=>.5+(e.w>e.d?(t.x-e.x)/e.w:(t.z-e.z)/e.d);function aa(e,t){if(!e.bow)return 0;let n=e.bow.offsets,r=H(t)*(n.length-1),i=Math.min(n.length-2,Math.floor(r));return V(n[i],n[i+1],r-i)}function oa(e,t,n=0){if(!e.bow)return ye(t,e,n);let r=ia(e,t),i=e.w>e.d?t.z-e.z:t.x-e.x;return Math.abs(r-.5)*Math.max(e.w,e.d)<=Math.max(e.w,e.d)*.5+n+1e-8&&Math.abs(i-aa(e,r))<=Math.min(e.w,e.d)*.5+n}function sa(e,t,n,r,i,a){let o=e.w>e.d,s=ia(e,t),c=o?e.w:e.d,l=e.y+(e.riseX+e.riseZ)*(s-.5);if(s<=0||s>=1||t.y>=l+1.07-.016||t.y+a<=l+.006)return;let u=o?n:r,d=o?r:n,f=(o?e.d:e.w)*.5-vi-bi*.5-i,p=o?t.z-e.z:t.x-e.x,m=aa(e,s);if(f<.01||Math.abs(p-m)>f+.002)return;let h=aa(e,s+u/c),g=p+d-h,_=Math.abs(g)>f;if(_){let t=Math.abs(u)>1e-4?(h-m)/u:(aa(e,s+.01/c)-m)*100,n=(g-H(g,-f,f))/(1+t*t);u+=t*n;let r=aa(e,s+u/c)-p;d=H(d-n,r-f,r+f)}return{to:N(t,o?u:d,0,o?d:u),hit:_}}function ca(e){if(!e.bow)return e;let t=e.bow.extent*2;return{x:e.x,z:e.z,w:e.w+(e.w>e.d?0:t),d:e.d+(e.w>e.d?t:0)}}function la(e,t,n=0){let r=t-.5,i=aa(e,t)+n;return N(e,e.w>e.d?e.w*r:i,(e.riseX+e.riseZ)*r,e.w>e.d?i:e.d*r)}function ua(e,t,n=1){if(!e.bow)return[];let r=e.bow.offsets.length-1,i=ia(e,t)<.5,a=[];for(let t=0;t<r;t+=n)a.push(la(e,i?t/r:1-t/r));return a.push(la(e,+!!i)),a}function da(e,t,n,r=!1){let i=t.w>t.d,a=i?t.w:t.d,o=i?t.d:t.w,s=e.origin,c=e.dir,l=(t.riseX+t.riseZ)/a,u=i?s.x-t.x:s.z-t.z,d=i?c.x:c.z,f=M(i?s.z-t.z:s.x-t.x,s.y-t.y-u*l,u),p=M(i?c.z:c.x,c.y-d*l,d),m=r?.535:-.21,h=r?1.23:.42,g=be(``,M(0,m),o+t.bow.extent*2+.4,h,a);if(Ce({origin:f,dir:p},g,n)===1/0)return 1/0;let _=t.bow.offsets,v=_.length-1,y=a/v,b=1/0;for(let e=0;e<v;e++){let t=_[e],i=(_[e+1]-t)/y,s=e*y-a*.5,c={origin:M(f.x-t-(f.z-s)*i,f.y,f.z-s),dir:M(p.x-i*p.z,p.y,d)};if(!r)b=Math.min(b,Ce(c,be(``,M(0,m,y*.5),o,h,y+1e-6),Math.min(b,n)));else for(let e of[-1,1])b=Math.min(b,Ce(c,be(``,M(e*(o/2-vi),m,y*.5),.279,h,y+1e-6),Math.min(b,n)))}return b}var fa={tower:`监视塔`,relay:`调度中继`,power:`供能节点`,spawner:`造换塔`,cable:`供能缆束`,nest:`孵化舱`},pa={tower:2,relay:2,power:2,spawner:3,cable:1,nest:2},ma={cleaner:1,guard:2,courier:1,heavy:3,shield:1,repair:1,scout:1,weaver:2,matriarch:3,hunter:2,sentinel:2},ha=e=>e===`scout`||e===`weaver`||e===`matriarch`,ga=e=>({cleaner:.56,guard:1.85,courier:1.92,heavy:3.4,shield:1.84,repair:.95,scout:1.9,weaver:2.42,matriarch:3.72,hunter:2.25,sentinel:2.6})[e],_a=e=>N(e.pos,0,ga(e.kind)*.56),va=(e,t,n)=>e.s.devices[n+`-`+t],ya=e=>!!e&&e.hp>0&&e.disabled<=0,ba=(e,t)=>ya(va(e,t,`power`))&&ya(va(e,t,`cable`))&&e.s.net[t].mute<=0,xa=(e,t)=>ba(e,t)&&ya(va(e,t,`relay`)),Sa=(e,t)=>t.chain>=0&&t.chain<2,Ca=(e,t)=>t.kind===`spawner`&&Sa(e,t)&&(e.s.net[t.chain].offline>0||e.s.net[t.chain].mute>0||!ya(va(e,t.chain,`cable`))),wa=e=>e.stage===`well`?14:e.severity===4?20:16,Ta=e=>e.s.strikes.filter(e=>e.drop&&e.eta>0).length+e.layout.targets.filter(t=>e.s.devices[t.id].queue>0).length,Ea=e=>e===`heavy`||e===`matriarch`?.6:.34;function eo(e,t,n,r,i=!1){if(e.s.enemies.length>=wa(e)||ft(e.stage)&&I(n,e.layout.origin)<40)return;let a=M(n.x,n.y,n.z);if(!e.terrain.free(a,Ea(t),ga(t))||Math.abs(e.terrain.floor(a)-n.y)>.4)return;let o={key:e.s.next++,kind:t,chain:r,pos:a,hp:ma[t],yaw:e.random.range(-2,2),wait:e.random.range(.7,2),wind:0,hurt:0,flee:0,alert:0,stunned:0,signal:0,phase:e.random.range(0,6.28),distance:0,state:`idle`,boss:i};return e.s.enemies.push(o),o}function to(e){for(let t of e.layout.targets)for(e.s.devices[t.id]={id:t.id,hp:pa[t.kind],broken:0,disabled:0,queue:0,wait:t.kind===`tower`?0:5,waves:0,repair:0,sent:!1,pulse:0,azimuth:-1.15+t.chain*1.62,track:0};e.s.net.length<=t.chain;)e.s.net.push({id:e.s.net.length,mute:0,offline:0,surge:0,memory:0,lastHit:-999,hits:[],calm:!1});for(let t of e.layout.spawns){if(e.stage===`tenements`&&t.kind===`cleaner`&&t.beat&&(e.h.tideCheckpoint||e.h.resume===`tenements`&&e.h.tideStep===1))continue;let n=eo(e,t.kind,t,t.chain);n&&t.beat&&(n.beat=t.beat,n.waypoint=1,n.yaw=z(n.pos,t.beat[1]))}}function no(e,t,n){return{text:e,icon:t,value:n}}function ro(e,t){let n=e.s.devices[t.id],r=e.s.net[t.chain];if(n.hp<=0){if(n.repair>0){let e=Math.floor(n.repair/15*100)+`%`;return no(`抢修 `+e,`tool`,e)}return n.broken>0?no(`停机 `+ve(n.broken),`stop`,ve(n.broken)):no(`断裂`,`cut`)}if(n.disabled>0)return no(`断电 `+ve(n.disabled),`cut`,ve(n.disabled));if(r.mute>0)return no(`静默 `+ve(r.mute),`stop`,ve(r.mute));if(Ca(e,t)){let n=ve(Math.max(r.offline,va(e,t.chain,`cable`)?.broken??0));return no(`断链 `+n,`cut`,n)}return n.queue>0?no(`下载 `+n.queue.toFixed(1)+` 秒`,`alert`,n.queue.toFixed(1)+` s`):t.kind===`relay`&&ba(e,t.chain)?no(`有盾 · 从背后穿射`,`lock`):t.kind===`spawner`&&n.waves===3?no(`装填 `+ve(n.wait),`wait`,ve(n.wait)):t.kind===`tower`&&!ba(e,t.chain)?no(`失电`,`cut`):t.kind===`cable`?no(`轻射切断`,`tap`):t.kind===`power`?no(`连至护盾`,`link`):no(`在线`)}function io(e,t){return fa[t.kind]+`  `+String.fromCharCode(65+t.chain)+`  /  `+ro(e,t).text}function ao(e,t,n=e.p){return t.kind===`relay`&&ba(e,t.chain)&&(n.z-t.z)*Math.cos(t.yaw)+(n.x-t.x)*Math.sin(t.yaw)>0}function oo(e,t,n,r=e.p){let i=e.s.devices[t.id],a=e.s.net[t.chain];if(!i||i.hp<=0)return!1;if(i.pulse=.28,n===`pierce`&&ao(e,t,r)||n===`tap`&&t.kind===`relay`&&ba(e,t.chain))return e.note(`天线正面有盾 · 切断供能或绕后穿射`,`alert`,2.6,{icon:`relay`,label:`供能节点`,then:`pierce`}),!1;if(t.kind===`power`&&n===`tap`)return e.note(`节点有装甲 · 轻射可切开细缆`,`quiet`,4,{icon:`power`,then:`pierce`}),!1;if(i.queue>0&&(po(i,e),i.wait=12,e.note(`下载中断`,`chime`,4,{icon:`spawner`,then:`cut`})),i.hp-=n===`breach`?4:n===`pierce`?2:1,i.hp>0)return!0;if(i.hp=0,i.queue=0,e.burst(`break`,ic(t),2),e.sound(t.kind===`spawner`?`spawner-break`:`tower-break`,t),t.kind===`cable`){let n=va(e,t.chain,`spawner`);n&&po(n,e),i.broken=16,e.note(`裸缆切断 · 重装停摆 16 秒`,`chime`,4,{icon:`cut`,value:`16 s`,then:`spawner`})}else if(t.kind===`nest`)i.broken=240,G(e.s.task,`nest`),e.note(`孵化舱熄灭 · 猎团失去补充`,`chime`,4,{icon:`nest`,label:`孵化舱`,then:`cut`});else{if(G(e.s.task,t.kind),e.h.stats.breaks++,t.kind===`spawner`)i.broken=240,i.sent=!1,i.waves=0,i.repair=0,e.alert(-10),e.note(`造换塔停机 04:00 · 一分钟后可能抢修`,`chime`,5,{icon:`spawner`,value:`04:00`,then:`tool`});else if(t.kind===`relay`||t.kind===`power`){a.offline=Math.max(a.offline,120),e.alert(t.kind===`relay`?-18:-8),e.note((t.kind===`power`?`断电 · 护盾熄灭`:`断链 · 区域失去指挥`)+` · 同链停机 02:00`,`chime`,5,{icon:t.kind===`power`?`power`:`relay`,label:`断链`,value:`02:00`,then:`cut`});for(let n of e.layout.targets)if(n.chain===t.chain&&n.kind===`spawner`){let t=e.s.devices[n.id];po(t,e),t.wait=Math.max(t.wait,6)}}else e.alert(-12),a.memory=0,e.note(`监视中止 · 视域断开`,`chime`,4,{icon:`tower`,label:`监视塔`,then:`cut`});if(e.s.squad=0,G(e.s.track.hits,t.id),e.now-a.lastHit>95&&(a.hits=[]),a.lastHit=e.now,G(a.hits,t.kind),a.hits.length===4&&!a.mute){a.mute=e.random.int(300,480);for(let n of e.s.enemies)n.chain===t.chain&&(n.wind=n.signal=n.alert=0);e.note(`四层网络静默 · `+ve(a.mute),`chime`,6,{icon:`cut`,label:`静默`,value:ve(a.mute)}),e.alert(-32)}}return t.kind!==`cable`&&G(e.s.collected,`salvage-`+i.id)&&(e.supplies.pieces=Math.min(99,e.supplies.pieces+1)),!0}function so(e,t){let n=e.s.devices[t.id];n.hp=pa[t.kind],n.broken=0,n.disabled=0,n.wait=5,n.repair=0,n.sent=!1,n.pulse=1;let r=e.s.net[t.chain];r.hits=r.hits.filter(e=>e!==t.kind),F(t,e.p)<95&&t.kind!==`cable`&&e.note(fa[t.kind]+`重新上线`,`alert`,4,{icon:t.kind,label:`重新上线`})}function co(e,t,n){let r=e.s.net[t.chain];if(!(!r||r.mute>0)){if(xa(e,t.chain)){r.seen={...n},r.memory=15,e.alert(7,`system`);let i=va(e,t.chain,`spawner`);i&&(i.wait=Math.min(i.wait,1.7))}else e.alert(1,`system`)}}function lo(e){return ft(e.stage)&&(I(e.layout.origin,e.p)<40||e.now<25&&e.s.lastNoise<0)}function uo(e,t){if(e.severity<3||e.s.erosion>0||!xa(e,t))return!1;let n=e.s.enemies.filter(e=>e.kind===`hunter`),r=e.severity===4&&!e.rules.soft?2:1;return n.length<r&&!n.some(e=>e.chain===t)}function fo(e,t,n){return t.kind===`nest`?[`scout`,`weaver`]:t.id===`belly`?[`cleaner`,`guard`]:xa(e,t.chain)?n.dispatch&&n.order&&uo(e,t.chain)?e.rules.soft?[`hunter`]:e.rules.early?[`hunter`,`shield`,`guard`]:[`hunter`,`courier`]:e.rules.early&&n.order&&e.severity>=2&&!e.s.enemies.some(e=>e.kind===`shield`&&e.chain===t.chain)?[`shield`,`guard`,n.waves%2?`heavy`:`courier`]:e.s.attention>60&&e.layout.theme!==`old`?[`guard`,`heavy`]:[`cleaner`,`guard`,`cleaner`]:[`cleaner`]}function po(e,t){t&&e.dispatch&&(t.s.erosion=Math.max(t.s.erosion,12)),e.queue=0,delete e.order,delete e.dispatch}function mo(e,t,n){let r=e.s.net[t.chain],i=xa(e,t.chain),a=n.order??(r.memory>0?r.seen:void 0),o=fo(e,t,n),s=0,c,l=function(e){let t=e.node===16?-2.6:2.6;return[0,-1.8,1.8].flatMap(n=>[N(e,n,0,t),N(e,n,0,-t)])}(t);for(let n of o){let r;for(let i of l)if(!(e.s.enemies.some(e=>F(e.pos,i)<1.22)||F(e.p,i)<1.35)&&(r=eo(e,n,i,t.kind===`nest`?-1:t.chain,t.id===`belly`)))break;r&&(s++,c&&(r.escort=c.key),(a||t.id===`belly`||t.kind===`nest`)&&(r.alert=r.kind===`hunter`?74:12,r.goal={...a??e.p}),r.kind===`hunter`&&(c=r,e.s.erosion=e.rules.early?23:e.rules.soft?65:41,e.note(`追猎者接入 · 切断中继或藏进死区`,`alert`,4.6,{icon:`relay`,label:`追猎者`,then:`shadow`})))}po(n),s?(n.waves++,n.wait=n.waves>=3?e.layout.protocols.includes(`redline`)?32:i?45:70:e.random.range(20,30)*(r.surge>0?.67:1),e.burst(`spark`,ic(t),2),e.sound(`spawner-wave`,t)):n.wait=6}var ho=.343;function go(e,t){let n=e.s.devices[t.id];return F(e.p,t)<48&&!e.dark&&ba(e,t.chain)&&ya(n)&&(I(t,e.p)<2.9||Math.abs(B(z(t,e.p)-n.azimuth))<=.343)&&di(e,ic(t),N(e.p,0,1.4))}function _o(e,t,n,r,i){if(!ba(e,t.chain)){n.track=0;return}n.track=Math.max(0,n.track-i);let a=r.memory>0&&r.seen&&xa(e,t.chain)?r.seen:void 0,o=!e.quiet&&F(t,e.p)<57||n.track>0?e.p:a;if(o){let e=B(z(t,o)-n.azimuth);n.azimuth=B(n.azimuth+H(e,-2.5*i,2.5*i))}else n.azimuth=B(n.azimuth+(t.chain?-.51:.46)*i);n.wait=Math.max(0,n.wait-i),go(e,t)&&(n.wait<=0&&(n.wait=4,e.sound(`tower-detect`,t),n.pulse=1,e.alert(6,`system`)),n.track=1.05,xa(e,t.chain)&&(r.seen={...e.p},r.memory=8))}function vo(e,t,n){let r=e.s,i;if(ft(e.stage)){if(r.erosion=Math.max(0,r.erosion-t),n||e.dark||e.now-(r.observed??-20)>6)r.squad=0;else if((r.squad+=t)>=90){r.squad=0;for(let t of r.net)if(xa(e,t.id)){t.surge=26;let n=va(e,t.id,`tower`);ya(n)&&(n.track=3)}e.note(`长时间交火 · 调度加速，脱离或切中继`,`alert`,5,{icon:`alert`,label:`中继`,then:`cut`})}if(!(n||e.severity<3||e.quiet||e.dark)){for(let t of r.enemies)t.kind===`hunter`&&xa(e,t.chain)&&F(e.p,t.pos)>38&&(t.goal={...e.p},t.alert=Math.max(t.alert,67));if(!(r.erosion>0||e.layout.targets.some(e=>r.devices[e.id].dispatch))){for(let n of e.layout.targets){if(n.kind!==`spawner`||!uo(e,n.chain)||Ca(e,n))continue;let a=r.devices[n.id];!ya(a)||a.wait>t||a.queue>0||(!i||F(n,e.p)<F(i,e.p))&&(i=n)}return i}}}}function yo(e,t){let{s:n,layout:r}=e;if(e.stage===`dock`)return;let i=lo(e),a=e.rules.decay;e.quiet&&e.alert(-t*(e.dark?6:e.now-n.lastNoise>8?.47:0)*a,`system`);let o=vo(e,t,i),s=Ta(e);for(let i of n.net)if(i.surge=Math.max(0,i.surge-t),i.offline=Math.max(0,i.offline-t),i.memory=Math.max(0,i.memory-t),i.mute>0&&(i.mute=Math.max(0,i.mute-t),i.mute<=0)){for(let t of r.targets)t.chain===i.id&&t.kind!==`nest`&&so(e,t);i.hits=[]}for(let a of r.targets){let c=n.devices[a.id],l=n.net[a.chain],u=F(e.p,a);if(c.pulse=Math.max(0,c.pulse-t),l.mute>0&&a.kind!==`nest`)continue;if(c.hp<=0){if(c.broken>0&&(c.broken=Math.max(0,c.broken-t),!c.broken)){so(e,a);continue}if(c.sent&&!n.enemies.some(e=>e.repairId===c.id)&&(c.repair=0),a.kind===`spawner`&&c.broken<=180&&!c.sent&&xa(e,a.chain)&&ya(va(e,a.chain,`tower`))&&u<128&&r.targets.find(e=>e.kind===`relay`&&e.chain===a.chain)&&n.enemies.filter(e=>e.kind===`repair`).length<4){let t=eo(e,`repair`,N(a,-4.5,0,-2),a.chain);t&&(c.sent=!0,t.repairId=c.id,e.sound(`repairer`,a),e.note(`回收体接近造换塔 · 可以打断`,`alert`,4,{icon:`tool`,label:`造换塔`,then:`tap`}))}continue}if(c.disabled=Math.max(0,c.disabled-t),!ya(c)||i){a.kind===`tower`&&(c.track=0);continue}if(a.kind===`tower`){u<80?_o(e,a,c,l,t):c.track=0;continue}if(a.kind!==`spawner`&&a.kind!==`nest`)continue;if(Ca(e,a)){po(c,e);continue}let d=a.id===`belly`;if(d&&![`wall`,`cavity`,`maw`].includes(n.throat.phase))continue;let f=a.kind===`nest`;f&&(!n.enemies.some(e=>e.kind===`matriarch`)||n.enemies.filter(e=>ha(e.kind)).length>=4)||(c.queue>0?(c.queue=Math.max(0,c.queue-t),c.queue||mo(e,a,c)):(c.wait=Math.max(0,c.wait-t),c.wait>0||s>=2||n.enemies.length>=wa(e)-1||a!==o&&u>(d?125:85)||!d&&!f&&(n.attention<40&&l.memory<=0||e.dark&&l.surge<=0)||(c.waves===3&&(c.waves=0),a===o&&(c.dispatch=!0),a===o||!e.quiet&&!e.dark&&F(e.p,a)<68?c.order={...e.p}:l.seen&&l.memory>0&&(c.order={...l.seen}),c.queue=2.35,s++,e.sound(`spawner-alarm`,a),e.note(f?`孵化舱开启`:a===o?`造换塔正在下载追猎者`:`造换塔下载 · 命中可中断`,`alert`,2.3,{icon:f?`nest`:`spawner`,label:a===o?`追猎者`:f?`孵化舱`:`造换塔`,value:`2.3 s`,then:`tap`}))))}}var bo=[`e1-2`,`e3-4`,`e5-6`],xo=2.35,So=e=>Math.round(Math.abs(e.riseZ)*5);function Co(e){let t=new Se(xe(`arcade`,e.id)),n=Math.sign(e.x),r=Math.max(2,Math.round(e.d/13.9)),i=Math.sign(e.riseZ);return Array.from({length:r},(a,o)=>{let s=i*e.d*((o+.57)/r-.5),c=s*e.riseZ/e.d,l=(e.w/2+2.213)*n,u=t.range(.949,1.295),d=o===2&&e.id===`e0-1`||o===1&&e.id===`e4-5`,f=o===1&&e.id===`e0-1`||e.id===`e9-10`&&o===4;return{i:o,s:n,x:l,y:c,z:s,dir:i,scale:u,lean:f,broken:d}})}var wo=M(.76,-14.2,-70.49),To=M(-25,129,-7.71);function Eo(e){let t=e.l,n=(t,n,r,i,a,o)=>e.platform(M(t,n,r),i,a,n===0?`entry`:n===194?`exit`:`junction`,o),r=[n(-24,0,52,22,26,`下门`),n(-24,40,-52,20,20,`北廊 · 低桥`),n(24,40,-52,22,20,`折返台`),n(24,72,26,18,16,`敞廊 · 中桥`),n(-13,72,26,16,16,`断柱台`),n(-13,106,-54,25,22,`北廊 · 高桥`),n(26,106,-54,19,20,`上廊`),n(26,129,4,16,14,`侧廊`),n(26,148,57,20,19,`听壁`),n(-23,148,57,21,18,`最后的长阶`),n(-23,194,-55,22,24,`天隙`),n(21,194,-55,30,30,`上门`),n(-25,129,4,20,18,`无首像`)],i=[7.2,5.6,5.7,4.8,7.9,5.1,6,5.5,6.2,8.6,6.8];for(let t=0;t<11;t++){let n=e.edge(r[t],r[t+1],i[t]);if(n.riseZ){n.stairs=!0;for(let{x:t,y:r,z:i,s:a,scale:o,dir:s,broken:c,lean:l}of Co(n)){let u=N(n,t,r,i);e.block(`prop`,N(u,-a*.232,-.56),4.88,2.52,3.91);let d=(c?9.8:11.8)*o;e.block(`prop`,N(u,l?-.28:0,d*.5+.7,l?.93:0),2.52*o,d,2.24*o),e.block(`prop`,N(u,0,.7+o*8.18,(l?1.41:0)-s*.44),3.41*o,2.67*o,2.43*o)}}}e.edge(r[7],r[12],4.4,`side`);for(let t of[-1,1])e.block(`prop`,M(45*t,80,0),8,670,160),e.block(`prop`,M(0,80,t*80),82,670,8);e.block(`prop`,N(wo,0,-57),19.2,114,10),e.block(`prop`,N(wo,0,31),14.73,62,12.9),e.block(`prop`,N(wo,0,51.8,2.1),19.28,17.9,14.11),e.block(`prop`,N(wo,0,69.2,1.12),8.74,13.93,9.06),e.block(`prop`,N(To,0,-8.39),7.21,16.78,4.83),e.block(`prop`,N(To,.51,10.35),5.15,20.7,4.37),e.block(`prop`,N(r[0],0,3.93,15.8),8.8,8.82,1.64),t.origin=N(r[0],0,0,4),e.site(`recall`,`recall`,N(r[0],-4,0,5),`入口井 · 主动撤回`),e.site(`anchor`,`choir-base`,N(r[2],4,0,-3),`折返台 · 锚点`),e.site(`anchor`,`choir-top`,N(r[6],4,0,-2),`上廊 · 锚点`),e.site(`cache`,`votive`,N(r[12],-1,0,2),`残骸箱`),e.site(`anchor`,`choir-west`,N(r[12],-3,0,-3),`无首像 · 锚点`),e.site(`solve`,`crown-west`,N(r[10],3,0,3),`天隙 · 解算台`),e.site(`solve`,`crown-east`,N(r[11],-3,0,5),`上门 · 解算台`),e.candidate(0,N(r[11],-3,0,-5),!0,2,[`crown-west`,`crown-east`]),e.site(`exit`,`upper`,N(r[11],7,0,7),`上门 · 归档井`),t.spawns.push({...N(r[3],3,0,1),kind:`guard`,chain:-1})}function es(e,t=0){if(e.stage===`cleft`)return e.layout.decks.find(n=>bo.includes(n.id)&&!e.s.used.includes(n.id)&&Math.abs(e.p.y-n.y)<2.8&&ye(e.p,n,t))}var ts=e=>bo.filter(t=>e.s.used.includes(t)).length;function ns(e,t){return e.player.ground&&F(e.p,t)<=2.35}function rs(e){let t=es(e);t&&ns(e,t)&&(e.player.speed>=.5||e.now-e.player.fired<.45?e.note(`先停步，再聚焦`,`alert`,2,{icon:`stop`,then:`focus`}):(e.s.used.push(t.id),e.s.resonance=0,e.burst(`dust`,t,1.6),e.sound(`confirm`,t),e.note(ts(e)===3&&!e.s.used.includes(`upper-watch`)?`三处听孔沉寂 · 上桥守卫停机`:`听孔沉寂 · `+ts(e)+` / 3`,`chime`,4,{icon:`ring`,then:`check`,value:ts(e)+` / 3`})))}function is(e,t){let n=e.s,r=es(e);r&&!n.used.includes(`heard-`+r.id)&&(n.used.push(`heard-`+r.id),e.note(`桥下有回声 · 放慢脚步，桥心停步聚焦`,`quiet`,4.6,{icon:`walk`,then:`ring`}));let i=n.resonance??0;if(n.resonance=r&&(e.player.speed>2.95||e.now-e.player.fired<.46||!e.player.ground)?H(i+t*.87,-1,1):Math.max(0,i-t*1.64),r&&i<.34&&n.resonance>=.34&&(e.sound(`tower-detect`,r,.39),e.note(`石桥震动 · 停步`,`alert`,1.02,{icon:`waves`,then:`stop`})),r&&n.resonance>=1&&(n.resonance=-1,e.burst(`slam`,e.p,1.18),e.sound(`boss-stomp`,e.p,.6),e.wound(18*e.rules.fall,`桥面共振`)),e.p.y<143||n.used.includes(`upper-watch`))return;let a=e.layout.nodes[9],o=3-ts(e);n.used.push(`upper-watch`);for(let t=0;t<o;t++){let n=N(a,-3+3*t,0,t%2==0?-4:3);eo(e,t===0?`guard`:`cleaner`,n,-1)&&e.burst(`dust`,n,1.2)}o&&e.note(`回声惊动了上桥的守卫`,`alert`,3.5)}function as(e){if(e.stage!==`cleft`)return;let t=e.layout;for(let n of e.terrain.decks.at(e.p)){if(!ye(e.p,n))continue;let r=n.y+n.riseZ*(e.p.z-n.z)/n.d;if(Math.abs(r-e.p.y)>2.4)continue;if(n.type===`landing`){let e=Number(n.id.slice(1));return e===11?void 0:t.nodes[e===12?7:e+1]}let i=t.edges.find(e=>e.deck===n.id);if(i)return t.nodes[i.kind===`side`?i.from:i.to]}}function os(e){if(e.s.buffered)return`将序列带到上门 · 长按归档`;if(e.p.y>=193.7)return`过桥到上门 · 靠近候选，长按深扫`;let t=es(e,3);return t?ns(e,t)?`停稳后长按扫描 · 关闭听孔`:`轻步过桥 · 桥心圆环可以聚焦`:`沿石像登阶至顶层 · `+Math.max(0,Math.floor(e.p.y))+` / 194 m`}var ss={waterworks:{call:`开启泄洪闸`,brief:`干海 · 越过水头，开两道闸，再登白梯泄压。`,result:`水位回落 · 低处的冷雾可以遮蔽监视`},kiln:{call:`接合烧结钳`,brief:`造骨场 · 趁压钳落下时穿射卡销，合拢两座施工桥。`,result:`压钳合拢 · 可延伸的桥面已接通`},spine:{call:`展开避雷架`,brief:`背风脊 · 站进支架，引导巨像锁定，再躲开轰击。`,result:`三座支架断裂 · 两处供能节点停摆`},vault:{call:`接通索引塔`,brief:`垂直档案 · 避开巡扫光幕，在两台读取器聚焦后返回索引塔。`,result:`索引已读取 · 阵列位置写入手记，下载暂停三分钟`},rookery:{call:`切断育巢管`,brief:`寄巢 · 击落空中的卵鞘，漏掉的必须在地面清除。`,result:`育巢管脱落 · 孵化舱停止补充`},deep:{call:`激活回授环`,brief:`深层阶域 · 按环上的亮格选择火力，依次断开三处回授。`,result:`回授中断 · 注意力消散，修复匣已补充`}},cs=e=>Object.hasOwn(ss,e);function ls(e){let t=e.l,n=t.stage;if(!cs(n))return;let r=t.nodes[7],[i,a]={waterworks:[-8.3,12.4],kiln:[5.9,6.9],spine:[-6.7,-13.4],vault:[-3.7,8.9],rookery:[4.9,-8.6],deep:[-5.8,-12.6]}[n];e.site(`summon`,`summon`,N(r,i,0,a),ss[n].call);let o=(t,n,i,a)=>e.site(`station`,`station-`+t,N(r,n,0,i),a,{value:t});if(n===`waterworks`){o(0,-13.1,-4.26,`西泄洪轮`),o(1,6.8,-13.8,`东泄洪轮`);let n=t.decks.find(e=>e.id===`sieve`);e.site(`station`,`station-2`,N(n,-1.58,0,-2.88),`清洁平台 · 总泄压阀`,{value:2,node:7})}else n===`spine`?(o(0,-12.7,-3.24,`西侧支架`),o(1,4.9,-12.5,`前部支架`),o(2,-2.3,12.1,`后部支架`)):n===`vault`&&(o(0,-12.8,-3.8,`西读取器`),o(1,6.92,-13.61,`东读取器`))}var us={tenements:{size:[38,50,38,49],width:[6.4,7.6,8.6,10],tunnel:.16,platforms:[[-340,306,25],[-144,306,12],[0,306,0],[160,306,-9],[356,306,-19],[-340,152,39],[-144,152,20],[0,152,8],[160,152,-12],[356,152,-25],[-340,-14,51],[-224,-14,37],[0,-14,7],[234,-14,-14],[356,-14,-26],[-340,-146,40],[-224,-146,26],[0,-302,22],[234,-146,7],[356,-146,-4],[-340,-302,21],[-224,-302,18],[-112,-302,16],[234,-302,25],[356,-302,14],[-224,152,32],[234,152,-18],[-144,-14,27],[160,-14,-8],[-112,-414,29],[0,-414,31],[110,-414,37],[110,-302,28],[-224,306,20],[234,306,-12],[-469,-14,59],[-469,-146,55],[234,-412,28],[356,-412,16]],routes:[[2,7,12],[2,3,34,4,9,26,8,7,6,25,5],[0,33,1,2],[0,5],[5,10,15,20,21,22,17,32,23,24,19,14,9],[11,16,21],[13,18,23],[10,11,27,12,28,13,14],[22,29,30,31,32],[17,30],[10,35,36,15],[23,37,38,24]],alternates:[[1,6],[8,28],[3,8],[6,27]],works:[[15,16],[16,18],[18,19],[13,26]]},waterworks:{size:[44,52,39,47],width:[7.8,8.8,10,11],tunnel:.06,platforms:[[-110,456,16],[-110,345,-3],[0,345,0],[130,456,17],[130,250,-12],[-420,136,-49],[-262,136,-35],[0,136,-29],[269,136,-39],[458,136,-64],[-530,-15,-76],[-262,-15,-67],[0,-15,-66],[269,-15,-60],[458,-15,-88],[-420,-15,-75],[-420,-155,-91],[-110,-155,-97],[130,-155,-95],[576,-15,-98],[-262,-155,-83],[-110,-285,-89],[0,-285,-93],[130,-285,-80],[458,-155,-107],[-110,250,-11],[-110,136,-24],[130,136,-30],[-110,-15,-57],[130,-15,-60],[269,-155,-94],[0,-155,-90],[-530,136,-55],[576,136,-80],[-530,-155,-108],[576,-155,-124],[130,345,3],[-262,250,-20],[-262,345,-12],[0,250,-17]],routes:[[2,39,7,12,31],[1,2],[36,4],[27,7],[6,26],[8,9],[38,1],[38,37,6],[32,5,6],[9,33],[32,10,34,16,20,17,31,18],[30,24,35,19,33],[10,15,11,28,12],[29,13,14,19],[17,21,22,23,18],[1,25,26],[11,20],[13,30],[0,3,36],[0,1],[27,8],[4,27],[5,15],[9,14],[25,37],[18,29],[25,39,4]],alternates:[[27,29],[15,16],[26,28],[14,24]],works:[[17,28],[8,13],[12,29],[22,31]]},kiln:{size:[40,47,43,51],width:[5.7,6.6,8.2,9.4],tunnel:.28,platforms:[[-96,350,2],[94,350,12],[0,350,0],[94,188,30],[-96,188,26],[-332,6,16],[-208,188,32],[0,188,22],[208,188,28],[332,6,16],[-332,-192,55],[-208,-192,39],[0,6,18],[208,-197,49],[332,-197,35],[-332,-358,74],[-208,-358,65],[0,-283,69],[208,-358,79],[332,-358,70],[-460,-358,80],[-96,-283,72],[0,-431,90],[94,-283,60],[452,-358,80],[-96,6,28],[94,6,26],[0,-110,43],[-96,-110,46],[94,-110,40],[-460,-192,55],[452,-197,38],[-96,-431,103],[94,-431,90],[-332,-110,39],[-208,-110,31],[208,-110,32],[332,-110,32],[-208,6,15],[208,6,10],[-460,-110,51],[-460,6,33]],routes:[[2,7,12,27,17,22],[0,2,1],[3,7,4,0],[1,3],[5,38,25,12,26,39,9],[5,34,10,15,16],[38,35,11,16],[39,36,13,18,19,14,37,9],[20,15],[20,30,10],[24,19],[24,31,14],[25,28,21,32,22,33,23,29],[26,29],[4,25],[3,26],[6,38],[6,4],[39,8,3],[34,40,41,5]],alternates:[[10,11],[36,37],[34,35],[13,14]],works:[[35,28],[27,28],[29,36],[27,29]]},spine:{size:[38,44,40,47],width:[4.7,5.2,5.9,7.3],tunnel:.14,platforms:[[-120,404,12],[-120,92,79],[-47,404,0],[128,404,9],[128,250,38],[-236,250,57],[-120,250,39],[0,250,37],[128,92,75],[-236,92,81],[-120,-162,136],[0,-162,137],[0,92,76],[128,-162,118],[240,-162,111],[-236,-162,142],[-120,-36,106],[-120,-314,171],[0,-36,110],[240,-36,100],[-236,-314,173],[-236,-468,205],[-120,-468,206],[0,-468,201],[128,-468,198],[128,-36,104],[240,92,84],[-236,-36,111],[0,-314,169],[128,-314,157],[-120,-569,209],[0,-569,215],[-120,327,24],[128,327,23],[-236,-240,158],[128,-240,136],[128,-569,226],[240,-569,242],[240,-468,213],[-357,-240,163],[-357,-314,182],[-47,327,16],[0,327,22]],routes:[[2,41,42,7,12],[0,2,3],[0,32,6,5,9],[3,33,4],[4,7,6,1],[1,12,8,26,19,14,13],[8,25,18,16,1],[16,10,17,22,30,31,23],[13,35,29,28,23],[28,17,20],[29,24,23],[22,23],[18,11,28],[31,36],[37,38,24],[36,37],[10,15,34,20,21,22],[1,9],[16,27,15],[34,39,40,20],[32,41],[42,33]],alternates:[[4,8],[11,13],[19,25],[24,36]],works:[[10,11],[13,25],[12,18],[14,38]]},vault:{size:[41,49,39,48],width:[5.2,6,7.4,8.8],tunnel:.65,platforms:[[-326,285,-46],[-152,285,-12],[-76,285,0],[156,285,19],[352,285,50],[-326,154,-73],[-152,154,-41],[0,154,-15],[156,154,15],[352,154,72],[-326,0,-106],[-152,0,-66],[0,0,-32],[156,0,-7],[352,0,61],[-326,-149,-128],[-152,-149,-68],[0,-149,-37],[156,-149,-8],[352,-149,27],[-326,-295,-124],[-152,-295,-105],[0,-295,-70],[156,-295,-41],[352,-295,-7],[-76,154,-24],[78,154,0],[-76,-149,-53],[78,-149,-23],[-326,222,-58],[352,222,62],[-76,-295,-88],[78,-295,-55],[512,0,96],[512,154,93],[-475,0,-135],[-475,-149,-146],[-326,-445,-156],[-152,-445,-134],[-76,222,-10],[78,222,14],[78,285,14]],routes:[[2,39,25,7,12],[2,1,0,29,5,10,35,36,15,20,21,31,22,32,23,24,19,14,33,34,9,30,4,3,41,2],[6,25],[12,17],[5,6],[18,19],[16,21],[10,15],[9,14],[20,37,38,21],[39,40,26],[41,40],[7,26,8,13,18,28,17,27,16,11,6]],alternates:[[1,6],[18,23],[3,8],[17,22]],works:[[25,27],[26,28],[27,31],[28,32]]},rookery:{size:[39,51,40,48],width:[4.8,5.5,7.2,10],tunnel:.32,platforms:[[-332,231,-42],[-150,231,-23],[0,231,0],[112,318,-25],[298,318,-53],[-332,117,-64],[-150,117,-50],[0,117,-32],[112,117,-43],[298,117,-78],[-541,117,-96],[-332,-23,-92],[0,-40,-62],[112,-40,-86],[470,117,-112],[298,469,-81],[-150,-40,-76],[0,-211,-102],[298,-237,-151],[470,-87,-145],[-332,-146,-120],[-150,-211,-95],[0,-380,-138],[112,-211,-112],[298,-87,-130],[-150,-380,-124],[112,-380,-137],[-541,231,-80],[-541,-23,-128],[-541,-146,-147],[590,-87,-156],[-332,410,-58],[-541,410,-94],[470,318,-84],[470,469,-108],[470,-237,-176],[590,117,-132],[-150,-505,-148],[0,-505,-167],[-438,117,-79],[-438,-23,-110],[-438,-146,-131],[-438,231,-59],[-438,410,-75],[0,-294,-118],[112,-294,-123],[-150,-294,-110],[0,414,1],[112,414,-22],[0,176,-6],[-48,176,-17],[-48,117,-32],[48,176,-15],[48,117,-34]],routes:[[2,49,50,51,7,12,17,44,22],[2,1,0,31,43,32,27,10,28,40,11,5,0],[10,39,5,6,51],[12,16,21,17,23,13,12],[21,46,25,22,26,45,23],[20,41,29,28],[20,11],[6,16],[8,3,4,15,34,33,14],[4,9],[14,36,30,19,24,18,35,19],[25,37,38,22],[8,13],[9,24],[0,42,27],[2,47,48,3],[53,8,9,14]],parallel:[49,52,53,7],alternates:[[1,6],[4,33],[39,42],[40,41]],works:[[39,40],[42,43],[14,19],[44,45]]},deep:{size:[39,48,38,50],width:[4.8,6.9,8.8,11],tunnel:.43,platforms:[[-467,324,15],[-467,170,40],[-304,324,0],[-138,324,-36],[-138,170,-52],[-467,12,21],[-138,12,-48],[-304,170,-18],[20,324,-71],[20,170,-81],[-304,-215,16],[-138,-215,-22],[-304,12,-10],[20,12,-66],[187,170,-103],[-467,-215,41],[20,-215,-43],[187,12,-102],[187,-215,-69],[345,12,-113],[20,-337,-12],[-138,-337,-5],[-304,-337,26],[345,-337,-54],[488,-215,-90],[187,324,-97],[345,170,-131],[345,-215,-82],[187,-337,-43],[488,12,-135],[488,-337,-65],[20,-490,10],[187,-490,-19],[-304,244,-16],[-467,244,27],[-232,244,-8],[-232,170,-28]],routes:[[2,33,35,36,7,12],[0,34,1,5,12,10,15,5],[36,4,6,12],[2,3,8,25,14,17],[4,9,8],[9,14,26,19,29,24,30,23,28,20,21,22,10],[10,11,16],[13,16],[13,17],[18,27],[27,23],[20,31,32,28],[27,24],[6,11],[11,21],[33,34]],alternates:[[3,4],[18,28],[17,19],[16,20]],works:[[6,13],[9,13],[16,18],[17,18]]}},ds={tenements:{width:36,depth:44,gate:6,lanes:[8.6]},waterworks:{width:54,depth:48,gate:6,lanes:[12.4,8.4]},kiln:{width:46,depth:52,gate:6,lanes:[6.8]},spine:{width:32,depth:36,gate:15.7,lanes:[4.8,6.2,5.4]},vault:{width:42,depth:54,gate:-16,lanes:[6.1,5.6,5.2],cover:1},rookery:{width:48,depth:46,gate:17.5,lanes:[4.4,5.2,5.1,4.8]},deep:{width:39,depth:41,gate:-9,lanes:[7.8,4.6,4.8,6.2],cover:0}};function fs(e,t,n){let r=us[e],i=new Se(xe(`district`,e,t)),a=i.range(.987,1.017)*(i.next()<.5?-1:1),o=i.range(.986,1.015),s=(e,n,r)=>Math.round(e*n)+(e===0?0:xe(t,r,e)%5-2),[c,l,u,d]=r.size,f=r.platforms.map(([e,t,n],r)=>({pos:M(s(e,a,`x`),r===2?0:n+i.int(-1,1),s(t,o,`z`)),w:r>=25?i.int(14,16):r===12?64:r===2?36:i.int(c,l),d:r>=25?i.int(14,16):r===12?56:i.int(u,d)})),p=ds[e];Object.assign(f[2],{w:p.width,d:p.depth});let m=[];function h(e,t){m.push({a:Math.min(e,t),b:Math.max(e,t)})}for(let e of r.parallel?[...r.routes,r.parallel]:r.routes)for(let t=1;t<e.length;t++)h(e[t-1],e[t]);let g=(i.int(0,1)+n)%2*2;for(let[e,t]of r.alternates.slice(g,g+2))h(e,t);let _=f.map(()=>[]);for(let{a:e,b:t}of m.slice(0,-2))_[e].push(t),_[t].push(e);let v=new Set([...r.alternates,...r.works].flat()),y=_.map((e,t)=>{if(t<25||v.has(t)||e.length!==2)return!1;let[n,r]=e.map(e=>f[e].pos);return n.x!==r.x&&n.z!==r.z});return{gate:p.gate,approach:(e,t)=>{for(let n of[r.routes[0],r.parallel]){if(!n)continue;let i=n.findIndex((n,r,i)=>n===e&&i[r+1]===t||n===t&&i[r+1]===e);if(i<0)continue;let a=n===r.routes[0];if(!(a&&i>=p.lanes.length))return{wide:a?p.lanes[i]:5.4,covered:a?i===p.cover:i===1,primary:a,leadTo:n[i+1]}}},bends:y,platforms:f,roads:m,width:r.width,tunnel:r.tunnel,works:r.works.map(([e,t])=>e+`-`+t)}}var ps={tenements:{west:1,north:[0,-1],apron:1,side:[-16,-4,0,9,4],rise:[0,7,0,-13,6],corners:[`悬楼廊`,`采光井`]},waterworks:{west:-1,north:[-1,-1],apron:0,side:[15,3,0,-12,-7],rise:[0,-12,-35,-56,-29],corners:[`溢流室`,`虹吸楼`]},kiln:{west:-1,north:[1,0],apron:0,side:[-11,7,0,16,4],rise:[0,19,8,35,64],corners:[`拉坯台`,`半拱`]},spine:{west:0,north:[1,2],apron:-1,side:[-22,-9,0,10,24],rise:[0,23,45,76,106],corners:[`模架`,`脊柱`]},vault:{west:1,north:[-1,-1],apron:1,side:[47,20,0,-22,-49],rise:[0,-9,10,-18,-45],corners:[`母塔`,`索引塔`]},rookery:{west:1,north:[0,1],apron:-1,side:[-23,-4,0,16,26],rise:[0,-21,-39,-71,-101],corners:[`密网`,`沉钟`]}};function ms(e,t,n,r,i){let a=new Se(xe(`ward`,e,t)),o=ps[e],s=a.pick([-1,1]),c=a.int(39,53),l=a.int(41,58),u=o.side,d=a.pick([-1,1]);n[0]=n[1]-a.int(169,185),n[4]=n[3]+a.int(172,188),r[3]=-a.int(163,176),r[4]=r[3]-a.int(125,156);let f=[0,0,0,...o.north].map(e=>e*s*c),p=Math.min(o.apron*a.int(36,46),-n[1]-98),m=o.west*l*a.pick([-1,1]);return(e,t,a)=>{let s=n[e]+f[t]+(t===0&&e<2?p:0),c=r[t]+(e===0?m:0);return M(s*i,a+o.rise[t]+u[e]*d,c)}}var hs=(e,t)=>e.x!==t.x&&e.z!==t.z,gs=[10,11,13,14,17,19,20,21,22,23,24];function _s(e,t){let n=new Set([2,6,8,15,...gs]),r=e.map(()=>[]),i=new Float64Array(t.length);t.forEach(({a:t,b:n},a)=>{r[t].push(a),r[n].push(a);let o=e[t],s=e[n];i[a]=Math.hypot(Math.abs(o.x-s.x)+Math.abs(o.z-s.z),o.y-s.y)});let a=new Uint8Array(t.length),o=new Int8Array(e.length),s=o.slice(),c=new Float64Array(e.length),l=[];function u(e){c.fill(1/0),l.length=0;for(let t of e)c[t]=0,l.push(t);for(let e=0;e<l.length;e++){let n=l[e];for(let e of r[n]){if(a[e])continue;let{a:r,b:o}=t[e],s=r+o-n,u=c[n]+i[e];u<c[s]&&(c[s]=u,l.push(s))}}}function d(e,t){u(e);let n=c.map(e=>Math.max(t,e));return()=>(u(e),gs.every(e=>c[e]<=n[e]+.001))}let f=d([2],1100),p=d([6,8],795),m=0,h=!0;function g(e,i){s[e]=o[e]=++m;let c=n.has(e);for(let n of r[e]){if(a[n]||n===i)continue;let{a:r,b:l}=t[n],u=r+l-e;if(o[u])s[e]=Math.min(s[e],o[u]);else{let t=g(u,n);t&&s[u]>o[e]&&(h=!1),c||=t,s[e]=Math.min(s[e],s[u])}}return c}return{remove:function(t){a[t]=1,m=0,h=!0,o.fill(0),g(2,-1);let n=h&&m===e.length&&f()&&p();return n||(a[t]=0),n},taken:a}}function vs(e,t,n){let{remove:r,taken:i}=_s(e,t),a=[],o=0,s=t.map((e,t)=>t).filter(e=>t[e].score>-2).reverse(),c=s.filter(n=>!hs(e[t[n].a],e[t[n].b]));function l(e){if(a.length===4)return!0;for(let t=e;t<=c.length-4+a.length;t++){let e=c[t];if(r(e)){if(a.push(e),l(t+1))return!0;a.pop(),i[e]=0}}return!1}l(0);let u=a.length;for(let n of s){if(i[n])continue;let{a:s,b:c}=t[n],l=hs(e[s],e[c]);if(!(l&&o>=4)&&r(n)&&(l?o++:a.push(n),++u===8))break}let d=Math.min(2,Math.floor(a.length/2));for(let e=0;e<d;e++)i[a[((d>=2?n:Math.floor(n/2))+e)%a.length]]=0;return t.filter((e,t)=>!i[t])}function ys(e,t,n){let r=[],i=[],a=e.map(e=>e.id);for(let e of t){let t=a[e.a],n=a[e.b];if(t===n)i.push(e);else{r.push(e);for(let e=0;e<a.length;e++)a[e]===n&&(a[e]=t)}}return r.concat(Array.from({length:6},(e,t)=>i[(t+n)%i.length]))}function bs(e,t,n,r){let i=new Se(xe(e.l.seed,r,t.id,n.id,`elbow`)),a=Math.abs(n.x-t.x)>Math.abs(n.z-t.z),o=a?`x`:`z`,s=a?`z`:`x`,c=a?`w`:`d`,l=Math.sign(n[o]-t[o]),u=i.int(14,19),d=i.int(14,19),f=a?u:d,p=t[o]+(t[c]+f)*l*.5,m=n[o]-(n[c]+f)*l*.5,h=a?Math.round((t.x+n.x)/2)+i.int(-6,6):Math.round(V(p,m,i.range(.36,.64))),g=Math.abs(h-p),_=Math.abs(h-m),v=Math.abs(n[s]-t[s])-(a?d:u),y=g+v+_,b=(i,a,s)=>{let c=M(i.x,V(t.y,n.y,a),i.z);return c[o]=h,e.platform(c,u,d,`corridor`,ps[r].corners[s])},x=b(t,g/y,0),S=b(n,(g+v)/y,1),C=i.pick([4.2,5.4,6.8,7.8]),w=i.pick([0,1,2,-1]);e.edge(t,x,C,`main`,w===0),e.edge(x,S,i.pick([3.7,4.6,5.9]),`main`,w===1),e.edge(S,n,C,`main`,w===2)}function xs(e,t,n,r,i,a){let o=new Se(xe(n,`walk`)),s=o.shuffle(gs),c=s.map(e=>{let n=Math.min(i[e],a[e]),s=Math.max(0,500-r[e],r[e]-1100),c=Math.max(0,300-n,n-800);return(s+c>0?1e3:0)+(s+c)*20+(t.includes(e)?0:18)+o.range(0,23)}),l=[],u=t,d=1/0;function f(n,r){if(!(r>=d)){if(l.length===t.length)d=r,u=l.slice();else for(let i=n;i<=s.length-t.length+l.length;i++){let t=s[i];l.some(n=>I(e[n],e[t])<180)||(l.push(t),f(i+1,r+c[i]),l.pop())}}}return f(0,0),u}var Ss=[[`门内的第二道门`,`居室的门框从外面焊死。门后还有一扇门。`,`内门的焊缝朝着屋里。墙上最后一行字写着「风从上面来」。`],[`排水管上的家`,`三代焊缝。一排用刀尖划下的身高。`,`净水器被拆成了零件。最上面那道刻痕，是站在它上面划的。`],[`邻居的灯`,`定时开关累计接通四千一百二十九次。`,`相邻两间的用电都记在同一户名下。亮灯的那间很久没有开过门了。`],[`结构说明书`,`维修贴纸换过六种文字，最后两张是手写的。`,`「不要相信会自己长出来的路。」下面的小字是「过桥的时候别停」。`],[`水线`,`椅子倒扣在天花板下，绑绳里的盐已经结晶。`,`最高水位还在上面十三米。有人把一只空杯子捆在了椅子腿上。`],[`轮到你了`,`两只连着细线的旧听筒。线的中段被砌进了墙。`,`听筒的外壳上刻着「等我敲两下」。墙的另一面没有房间。`],[`一天的拱`,`一排巴掌大的拱模。每一只都比前一只多一节。`,`最后一只两端没有合拢。注记写着「明天再试」。`],[`冷却三班`,`挂钩上还剩三副隔热手套。左手都磨穿了。`,`操作台只有一把右手用的拉杆。他们用左手扶住什么？`],[`鳍上的鸟`,`薄陶片折成带翅膀的东西，串在降温管上。`,`逆风时它们会碰在一起。这是上一个工程队留下的换班铃。`],[`借来的影子`,`热土里半埋着一只保温箱，箱盖向着日光。`,`测温条每隔几天就骤降一次。有人按巨像的脚步来计算阴凉。`],[`对面`,`一截残桥朝着实墙伸出去。有人往断口抹了白灰。`,`墙上白灰的成分完全相同。两层原本是连着的。`],[`空安全带`,`吊带内侧缝着少量人造头发。带扣仍然扣紧。`,`下方有六百米净空。卷扬机每晚准时把吊带送下去一次。`],[`拒收`,`下载座旁堆着一捆小片。每片都是同一个姓名。`,`末片没有接电的触点。有人在上面用针刻了一个「不」字。`],[`同一个梦`,`三个并联的头托向内弯曲，仿佛要听见彼此。`,`三个端口都在发送。没有一个在接收。`],[`孵化记录`,`七枚壳，六道由内向外的裂缝。`,`第七枚曾经被人打开，再用铜线缝好。里面放着一把钥匙。`],[`敌人的工具`,`两套刀具互不兼容。第三把的握柄上钻了两组孔。`,`工具的磨损连续了十一年。操作它的手换过许多次。`],[`缺席者`,`储存柜被逐个清空。每扇门背后都沾着拆封的指纹。`,`第八柜没有门，只有一张从内侧伸出来的纸签。`],[`在此静默`,`铜钟没有舌。表面连一处击痕也没有。`,`钟内记录着大量求援信号。它一直用人耳听不到的频率呼叫。`],[`当天有效`,`一张盖着红印的临时通行证。`,`背面有一百多张重叠的日期贴。这个人每天都走了过去。`],[`分母`,`四根导线里只有三根通电。第四根留出了一个人站立的位置。`,`操作说明只有一句话。「要让他们都到场。」`],[`接缝处`,`井壁有一条手工修过的划痕。`,`修补材料来自更早的井。井壁在保留自己被修补过的证据。`],[`空名册`,`夹板上写满了编号，姓名栏没有一个字。`,`斜光下能辨出笔尖留下的压痕。上面那一张被人撕走了。`],[`一口气`,`应急呼吸机没有接在任何人身上。`,`一根软管伸进井壁。每过三分钟，井会借走一口气。`],[`未定`,`终端旁放着一把折叠椅，铰链上没有灰尘。`,`椅子对着回去的方向。坐在这里的人一直能看到那座桥。`],[`倾斜的吊床`,`固定扣曾向上挪过两次。`,`每次屋子再斜一点，他们就把床的另一端抬高一点。`],[`退件章`,`原址，七层十四室。新址，七层十四室。`,`两枚地址章之间，整整盖了三十七个年戳。最后一个还没干。`],[`半截铅笔`,`投递筒里掉出来一支铅笔。尾端刻着一个很小的「上」字。`,`削过的木屑还夹在信封里。拿反了，才看清那是个门牌。`],[`值夜簿`,`「妈，回来的时候别开顶灯，我换夜班了。」`,`同一行字写了两遍。下面那遍压得深，用掉了半张纸。`],[`三十七年的回信`,`信纸背后有几个朝上指的箭头。`,`「一直没开。床绳给你收紧了两格。」`]],Cs=[[`迟到的自检`,`如果你能听见我，帮我数一数墙上有几个接口。`,`别接最亮的那个。我已经在那里试过一次。`],[`备份的代价`,`施工体记得上一座桥的尺寸。我让它照着修，省掉了三年。`,`桥下那排门可能还会用到。你过来时，替我看看。`],[`同名进程`,`有两个我在要求写入。她比我早醒七分钟。`,`我切断了她的电。假如你先听见的是她，她大概会给你同样的解释。`],[`收信地址`,`井里那把锁只认一段时间内的权限。给我一小部分就够。`,`至于门那边是谁，我也要等它开了才知道。`]],ws=[{read:`五个接口。第二个有电，外壳内侧熔穿。第三个插口没有积灰。`,skip:`好。少接一次，我就能多留一会儿。`,aft:`你数到了五个？我走的时候，那里只有四个。`},{read:`上一座桥的工程图上，十一扇门标成了同一个房间。`,skip:`等等。桥底下有一排……`,aft:`如果门还在，就别告诉我门后有什么。`},{read:`相同签名。左侧进程比右侧早启动四百二十秒。电源由第三处切断。`,skip:`你也想把我关掉。至少等我备完这一段。`,aft:`我没说那是第一次。你听见几遍了？`},{read:`收信端请求临时权限。通信只能维持一次。无法核实接收者身份。`,skip:`来不及了。把地址留下。`,aft:`你只要开一次。别替我把门撑着。`}];function Ts(e){let{nodes:t,seams:n,edges:r}=e.l,i=(t,i,a,o,s=!1)=>{let c=Math.abs(t.z-i.z)-(t.d+i.d)*.5,l=N(t,0,0,-t.d*.5+(o?2:.88));e.seam(a,l,i.y-t.y,o,o?0:c+1.76),o&&e.deck(`lid-`+a,n.at(-1).top,4,4,`shaft`),s&&(n.at(-1).dynamic=a),r.push({kind:o?`lift`:`seam`,from:t.id,to:i.id,length:F(t,i),deck:a})},a=e.platform(M(44,9,-14),17,16,`signal`,`近端测距台`),o=e.platform(M(96,13,-14),17,16,`signal`,`远端测距台`),s=e.platform(M(96,13,-57),17,20,`gate`,`吊篮底座`),c=e.platform(M(96,34,-76),22,18,`archive`,`回程分拣台`);e.edge(t[1],a,4.85,`side`),e.edge(a,o,4.4,`side`),e.edge(o,s,4.8,`side`),i(s,c,`post-cage`,!0);for(let[t,n]of[a,o].entries())e.site(`solve`,`mail-base-`+t,n,n.name,{value:-1});e.block(`shutter`,M(96,15.2,-24),5.5,4.4,.8,`mail-bearing`),e.site(`post`,`address`,N(c,0,0,-3.8),Ss[25][0],{value:25}),e.site(`optic`,`mail-reader`,M(5,5,-62.38),`隔板后的读码头`),e.block(`shutter`,M(8.9,7.7,-50),.69,5.4,5.28,`mail-bore`);let l=e.platform(M(33,5,-50),13,13,`workshop`,`检票廊`),u=e.platform(M(70,3,-50),18,18,`yard`,`气动投递井`);e.site(`optic`,`mail-eye`,u,`悬挂收讯灯`),e.edge(t[2],l,5.05,`side`),e.edge(l,u,5.05,`side`),e.site(`post`,`packet`,N(u,1.8,0,-3.96),Ss[26][0],{value:26});let d=e.platform(M(-30,3,-99),16,18,`gate`,`七号货梯`),f=e.platform(M(-30,0,-72),12,13,`corridor`,`低压回廊`),p=e.platform(M(-72,5,-72),14,13,`workshop`,`信袋支架`),m=e.platform(M(-107,6,-72),16,16,`gate`,`投递竖井`),h=e.platform(M(-107,36,-88),18,16,`gate`,`投递竖井 · 井口`),g=e.platform(M(-107,36,-114),22,20,`archive`,`空置值班室`),_=e.platform(M(-30,36,-114),17,12,`gate`,`七号货梯 · 上层`);e.edge(t[3],d,5.16,`side`),e.edge(d,f,4.64,`side`),e.edge(f,p,4.32,`side`,!0),e.edge(p,m,3.85,`side`),i(m,h,`post-stairs`,!1),e.edge(h,g,5,`side`),e.edge(g,_,4.6,`side`),i(d,_,`post-7`,!0,!0),e.site(`post`,`call-seven`,N(d,-3.12,0,-6.62),`货梯 · 接入一格带宽`,{yaw:1.01}),e.site(`post`,`send-seven`,N(_,-2.52,0,4.51),`从上层接通货梯`,{yaw:1.91}),e.site(`post`,`handwriting`,N(g,0,0,-6.08),Ss[27][0],{value:27});for(let t of[`address`,`handwriting`]){let n=e.l.sites.find(e=>e.id===t),r=t===`address`?10.6:5.3;e.block(`prop`,N(n,0,r/2,-1.96),13.8,r,1.94),e.block(`prop`,N(n,0,4.6,.88),14.44,.812,5.51);for(let t of[-1,1])e.block(`prop`,N(n,t*5.96,2.1,1.187),1.68,4.2,4.38)}e.block(`prop`,N(u,1.8,3.84,-5.62),3.16,7.68,2.13),e.block(`prop`,M(5,6.48,-62.77),2.34,2.96,.755),e.site(`post`,`return-address`,N(t[4],5.21,0,-1),Ss[28][0],{value:28,yaw:-.9}),ec(e)}var Es={lip:-13.82,far:-17.1,high:5.64,low:2.15,axis:-14};function ec(e){let{lip:t,far:n,high:r,low:i,axis:a}=Es;e.deck(`feed-lip`,M((-8+t)/2,5,a),-8-t,3.47,`fragment`),e.deck(`feed-bay`,M(n-4.6,r,a+.57),9.2,9.08,`fragment`),e.deck(`feed-sill`,M((-8+n)/2,(5+r)/2,a+4.4),-8-n,.57,`scaffold`,{riseX:5-r}),e.deck(`feed-tray`,M((t+n)/2,i,a-1.6),t-n,8.04,`scaffold`),e.deck(`feed-ramp`,M((-8+t)/2,(5+i)/2,a-4.23),-8-t,2.78,`ramp`,{riseX:5-i,rails:!0}),e.block(`prop`,M(-25,r+3.1,a),2.59,6.2,7.32),e.site(`cache`,`feed-box`,M(-21.74,r,a-.51),`折叠工具箱`,{yaw:1.47})}var tc=(e,t,n)=>e.y+e.riseX*H((t-e.x)/e.w,-.5,.5)+e.riseZ*H((n-e.z)/e.d,-.5,.5),nc=(e,t,n=0)=>e.decks.some(e=>!e.dynamic&&oa(e,t,-n)&&Math.abs(tc(e,t.x,t.z)-t.y)<.05),rc={spawner:1.85,tower:3.1,power:1.45,relay:3.6,cable:.78,nest:1.5},ic=e=>N(e,0,rc[e.kind]),ac=(e,t)=>e.sites.find(e=>e.id===t);function oc(e,t=0){let{stage:n,seed:r,epoch:i}=e,a=St(r),o=n===`deep`?a.source:n,s=xe(2,n,r,i,t);return{stage:n,theme:bt[o].theme,source:o,seed:r,epoch:i,key:s,tag:Te(n===`deep`?r:s),protocols:n===`deep`?a.protocols:[],origin:M(),yaw:0,nodes:[],edges:[],decks:[],blocks:[],walls:[],sites:[],targets:[],candidates:[],spawns:[],seams:[],fronts:[],locks:[],anchorStarts:[],retry:t}}var sc=class{l;constructor(e){this.l=e}deck(e,t,n,r,i=`landing`,a={}){let o={...M(t.x,t.y,t.z),id:e,w:n,d:r,type:i,riseX:0,riseZ:0,...a};return this.l.decks.push(o),o}platform(e,t,n,r,i){let a={...M(e.x,e.y,e.z),id:this.l.nodes.length,w:t,d:n,kind:r,name:i};return this.l.nodes.push(a),this.deck(`n`+a.id,a,t,n),a}edge(e,t,n,r=`main`,i=!1){let a=Math.abs(e.x-t.x)>Math.abs(e.z-t.z),[o,s]=(a?e.x<t.x:e.z<t.z)?[e,t]:[t,e],c=a?o.x+o.w*.5:o.z+o.d*.5,l=a?s.x-s.w*.5:s.z-s.d*.5,u=L(o,s,.5);a?u.x=(c+l)*.5:u.z=(c+l)*.5;let d=s.y-o.y,f=`e`+e.id+`-`+t.id,p=this.deck(f,u,a?l-c:n,a?n:l-c,r===`side`?`causeway`:`span`,{riseX:a?d:0,riseZ:a?0:d,rails:!0,tunnel:i});return this.l.edges.push({deck:f,from:e.id,to:t.id,kind:r,length:F(o,s)}),p}site(e,t,n,r,i={}){let a={...M(n.x,n.y,n.z),kind:e,id:t,name:r,node:this.closest(n).id,...i};return this.l.sites.push(a),a}closest(e){return this.l.nodes.reduce((t,n)=>F(e,n)<F(e,t)?n:t)}block(e,t,n,r,i,a,o=`b`+this.l.blocks.length){let s={...be(o,t,n,r,i),surface:e,...a?{lock:a}:{}};return this.l.blocks.push(s),s}wall(e,t,n,r,i,a,o=`x`,s=!1){let c={screen:.13,concrete:.36,laminate:.8,shell:4}[i],l={...be(e,N(t,0,r*.5),o===`x`?n:c,r,o===`x`?c:n),grade:i,skin:a,axis:o,yield:s};return this.l.walls.push(l),l}target(e,t,n,r=e+`-`+n,i=0){let a={...M(t.x,t.y,t.z),id:r,kind:e,chain:n,node:this.closest(t).id,yaw:i};return this.l.targets.push(a),a}seam(e,t,n,r=!1,i=2){this.l.seams.push({id:e,foot:M(t.x,t.y,t.z),top:N(t,0,n,-i),lift:r})}grow(e,t,n,r,i){let a=n.w>n.d,o=tc(n,t.x,t.z),s=be(e+`-gate`,M(t.x,o+2,t.z),a?.68:n.w,4,a?n.d:.68);this.l.fronts.push({id:e,deck:n.id,position:M(t.x,o,t.z),start:i,type:r,gate:s})}candidate(e,t,n,r,i){let a=`sample-`+e,o=this.closest(t).id,s=r>1?`相位稳定`:r<1?`相位抖动`:`相位游移`,c=n?[`冷库仍在耗电`,`旧管线通向保育舱`,`近期换过的滤片`,`有极慢的呼吸`][e%4]:[`导管被齐根切断`,`拓扑闭环，接在死网`,`维护日期从未改变`,`心跳与水泵同频`][e%4];this.l.candidates.push({...M(t.x,t.y,t.z),id:a,node:o,trueSignal:n,clues:[s,c],confidence:r,solves:i}),this.site(`sample`,a,t,`候选 `+String(e+1).padStart(2,`0`),{value:e}),this.site(`clue`,a+`-a`,N(t,-3.7,0,1.5),s,{value:e}),this.site(`clue`,a+`-b`,N(t,3.4,0,-1.3),c,{value:e})}};function cc(e,t){let n=e.l;n.origin=M(0,0,5.3),e.platform(M(),21,18,`sanctum`,`零号泊位`),e.block(`skin`,M(0,3,9),21,6,.45);for(let t of[-1,1])e.block(`skin`,M(t*10.45,3,0),.5,6,18),e.block(`frame`,M(t*6.5,2.85,-8.75),8,5.7,.4),e.block(`pillar`,M(t*2.8,3,-7),.72,6,.9),e.block(`frame`,M(t*6.3,2.6,.9),.67,5.2,.62),e.block(`sill`,M(t*7.6,.45,7.9),4.5,.9,1.5);e.block(`prop`,M(0,5.31,-8.74),5.22,2.2,.55),e.block(`prop`,M(-4.38,.42,-3.86),3.08,.84,1.27),e.block(`prop`,M(7.92,.43,-3.42),1.08,.86,3.36),e.block(`prop`,M(6.52,.86,-7.46),4.77,1.72,1.02),e.block(`prop`,M(-6.68,1.07,-7.67),5.72,2.14,1.12),e.block(`prop`,M(-8.85,.43,1.55),1.15,.88,2.91),e.block(`prop`,M(3.2,.51,4.5),1.58,1.02,2.08),e.block(`prop`,M(-3.8,.51,6.6),1.94,1.02,1.55),e.block(`gate`,M(0,2.1,-8.65),5,4.2,.42),e.block(`skin`,M(0,6.55,0),21,.62,18),e.site(`gate`,`lift`,M(0,0,-6.8),`升降井 · 选择阶域`),e.site(`terminal`,`terminal`,M(3.2,0,4.5),`维护台 · 校准与存档`,{yaw:-1.2}),e.site(`atlas`,`journal`,M(-3.8,0,6.6),`档案桌 · 手记与年表`,{yaw:2.6});function r(t,n,r,i){e.site(`npc`,t,M(n,0,r),``,{person:t,yaw:i})}r(`keeper`,-3.1,-2,.75),r(`rivet`,6.5,-3.4,-1.05),r(`scribe`,-8.25,-4.9,1.02),t.warden&&r(`warden`,3.7,-6.3,-.5),t.visitor&&r(t.visitor,-7,4.4,2),t.camp&&t.visitor!==`fisher`&&r(`fisher`,7.2,4,-1.9)}function lc(e){let t=e.l;t.origin=M(0,0,8),e.platform(M(0,0,3),14,18,`cell`,`倾斜的房间`),e.platform(M(0,5,-14),16,15,`signal`,`旧测距台`),e.platform(M(0,5,-50),18,28,`yard`,`废弃施工面`),e.platform(M(0,3,-99),25,22,`reservoir`,`保育冷库`),e.platform(M(0,3,-148),22,22,`exit`,`归档井`),e.seam(`lesson-rail`,M(0,0,-5.15),5),t.edges.push({deck:`lesson-rail`,from:0,to:1,kind:`seam`,length:20}),e.edge(t.nodes[1],t.nodes[2],5,`main`),e.edge(t.nodes[2],t.nodes[3],6,`main`,!0),e.edge(t.nodes[3],t.nodes[4],4.8,`main`);for(let t of[-1,1])e.block(`skin`,M(t*7,2.7,3),.5,5.4,18),e.block(`skin`,M(t*4.4,3,-6),5.4,6,.6),e.block(`frame`,M(t*5.82,2.7,4.2),1.8,5.4,.9),t<0?e.block(`skin`,M(-8.9,8,-50),.6,6,28):(e.block(`skin`,M(8.9,8,-41.68),.6,6,11.36),e.block(`skin`,M(8.9,8,-58.32),.6,6,11.36)),e.block(`frame`,M(t*5.6,7.6,-42),6.2,5.2,1.1);e.block(`skin`,M(0,2.8,12.2),14,5.6,.55),e.block(`skin`,M(0,6.5,6),14,.54,13),e.block(`sill`,M(0,.36,2),13.7,.72,.94),e.block(`prop`,M(5.78,.463,6.08),1.59,.926,2.47),e.block(`prop`,M(4.88,.935,-4.45),2.59,1.87,1.76),e.block(`prop`,M(-5.61,1.884,-3.47),1.21,3.77,3.39),e.block(`prop`,M(-4.04,.43,6.09),2.44,.86,.838),e.block(`shutter`,M(0,7.25,-42),5.6,4.5,.78,`motor`),e.site(`motor`,`motor`,M(0,5,-41.4),`施工体 · 闭锁核心`),e.site(`solve`,`solve-0`,M(0,5,-16),`解算台 · 短距`),e.site(`solve`,`solve-1`,M(2.5,5,-54),`解算台 · 冷库`),e.candidate(0,M(-2,5,-51),!1,0,[`solve-0`,`solve-1`]),e.candidate(1,M(2,3,-99),!0,2,[`solve-0`,`solve-1`]),e.site(`cache`,`cache-0`,M(-4,5,-12.5),`折叠工具箱`),e.site(`anchor`,`anchor-0`,M(-4,3,-106),`暂存锚点`),e.site(`exit`,`exit-0`,M(0,3,-149),`归档井 · 零号泊位`),e.site(`trace`,`trace-0`,M(-4,0,6),Ss[24][0],{value:24}),e.wall(`practice`,M(5,5,-58),5,3.6,`concrete`,`cement`),e.wall(`shard`,M(-5,3,-105),4,3.2,`screen`,`glass`,`z`),Ts(e)}var uc={tenements:{height:[0,7,0,-9,2],bias:1,station:[`悬楼廊`,`采光井`,`配电台`,`旧供水栈`,`隔离房`],sets:[[10,14,22,20],[21,13,10,19]]},waterworks:{height:[0,-12,-28,-34,-24],bias:-1,station:[`溢流室`,`泵机厅`,`虹吸楼`,`塘底`,`干船坞`],sets:[[11,19,20,22],[10,14,23,21]]},kiln:{height:[0,19,8,25,46],bias:0,station:[`烧结床`,`拉坯台`,`热泥池`,`半拱`,`冷却鳍`],sets:[[10,14,22,20],[21,13,10,19]]},spine:{height:[0,23,45,67,83],bias:1,station:[`模架`,`窄梯`,`新壳房`,`溶接室`,`脊柱`],sets:[[10,14,17,24],[21,13,10,19]]},vault:{height:[0,-9,10,-4,-21],bias:-1,station:[`盲文库`,`母塔`,`空书架`,`胶片仓`,`索引塔`],sets:[[11,19,20,22],[10,14,23,21]]},rookery:{height:[0,-21,-39,-60,-81],bias:0,station:[`饲育台`,`孵化层`,`密网`,`沉钟`,`脱壳廊`],sets:[[10,14,17,24],[21,13,10,19]]}},dc={entry:`升降井`,exit:`归档井`,sanctum:`维护锚`,signal:`观测台`,court:`沉默庭`},fc={tenements:[0,1],waterworks:[2,3],kiln:[4,5],spine:[6,7],vault:[8,9],rookery:[10,11]},pc=[`tide`,`steward`,`diver`,`runner`,`mender`,`engineer`,`relay`,`hermit`,`relay`,`blackbox`,`runner`,`hermit`],mc=[`西`,`西南`,`南`,`东南`,`东`,`西侧`,`下游`,`中央`,`上游`,`东侧`,`外廊`,`背廊`,`主台`,`明廊`,`高廊`,`背侧`,`廊端`,`中层`,`侧间`,`末端`,`西北`,`北侧`,`尽头`,`东北`,`北`];function hc(e,t){let n=e.x-t.x,r=e.z-t.z;return!n&&!r?`中央`:[`北`,`东北`,`东`,`东南`,`南`,`西南`,`西`,`西北`][(Math.round(Math.atan2(n,-r)*4/Math.PI)+8)%8]}function gc(e,t){let n=e.l,r=n.source,i=uc[r],a=new Se(xe(`mass`,r,n.seed,n.retry)),o=new Se(n.key),s=[-a.int(278,307),-a.int(130,148),0,a.int(130,148),a.int(278,300)],c=[a.int(280,300),a.int(130,145),0,-a.int(130,149),-a.int(280,301)],l=a.pick([-1,1])*(r===`spine`?10:r===`kiln`?8:r===`vault`?9:5),u=a.next()<.5,d=t.streets===void 0||t.streets===3?fs(n.stage===`deep`?`deep`:r,n.seed,t.epoch):void 0,f=t.streets===2?ms(r,n.seed,s,c,u?-1:1):void 0,p=!!d||!!f,m=p?[6,8]:[5,9],h=p?[5,9]:[6,8];for(let t=0;t<(d?.platforms.length??25);t++){let n=d?.platforms[t],r=t%5,o=Math.floor(t/5),p=n?n.pos.y:i.height[o]+(r-2)*l+(t===2?0:a.int(-3,3)),h=n?.w??(t===12?64:t===2?36:a.int(38,53)),g=n?.d??(t===12?56:a.int(38,53)),_=t>=25?d?.bends[t]?`corridor`:`junction`:t===2?`entry`:t===12?`court`:t===7?`signal`:m.includes(t)?`exit`:t===1||t===18?`sanctum`:a.pick([`yard`,`workshop`,`reservoir`,`stack`,`archive`,`court`]),v=n?.pos??(f?f(r,o,p-i.height[o]-(r-2)*l):M(s[r]*(u?-1:1),p,c[o])),y=d?hc(v,d.platforms[12].pos):mc[t],b=(dc[_]??i.station[(r+o*2)%5])+` · `+y;e.platform(v,h,g,_,b)}let g=n.nodes,_=g[2];n.origin=N(_,0,0,10),e.site(`recall`,`recall`,N(_,-4,0,10),`入口井 · 主动撤回`);let v=d?.gate??6;d&&(n.gateZ=v),v<12&&e.block(`frame`,N(_,0,3,16),33,6,1.4);let y=d&&(n.stage===`vault`||n.stage===`deep`);for(let t of[-1,1]){if(e.block(`pillar`,N(_,t*5,5.5,v),1.55,11,1.8),y||e.block(`frame`,N(_,t*9.5,3.7,v),8,7.4,1.9),!d)continue;let r=(n,r,i,a,o,s)=>e.block(`prop`,N(_,r*t,o/2,i),a,o,s,void 0,`inlet-`+t+`-`+n);if(n.stage===`vault`)for(let e=0;e<4;e++)r(e,8.2+e*2.61,v+1.64*e,1.67,32+t*9+e*6,3.21);n.stage===`rookery`&&(r(0,7.8,-9,3.42,t<0?10:15,3.29),r(1,13,7.6,3.18,t<0?21:8,2.86)),n.stage===`deep`&&r(0,t<0?11:13,v,t<0?8.6:4.3,t<0?37:9,4.62)}y?e.block(`arch`,N(_,0,8.74,v),11.41,.62,1.13):e.block(`arch`,N(_,0,9.8,v),23,3.1,2.1);let b=new Set(d?.works??[`6-11`,`13-14`,`16-17`,`22-23`]),x=[];if(!d)for(let e=0;e<25;e++)for(let t of[e+1,e+5]){if(t>=25||t===e+1&&e%5==4||b.has(e+`-`+t))continue;let n=e===2&&t===7||e===7&&t===12||e===11&&t===12||e===12&&t===13?-2:a.next()+(t===e+5?1:-1)*i.bias*.17;x.push({a:e,b:t,score:p&&hs(g[e],g[t])?n-.13:n})}x.sort((e,t)=>e.score-t.score);let S=d?0:a.int(0,x.length-g.length)+t.epoch*2,C=d?.roads??(f?vs(g,x,S):ys(g,x,S));for(let{a:t,b:i}of C){if(f&&hs(g[t],g[i])){bs(e,g[t],g[i],r);continue}let a=new Se(xe(n.seed,r,t,i)),o=d?.approach(t,i),s=!!o||t===2&&i===7,c=d&&(d.bends[t]||d.bends[i]),l=o?.wide??a.pick(c?[4.8,5.6,6.4,7.2]:d?.width??[5.2,6.4,7.4,9,11]),u=e.edge(g[t],g[i],s&&!d?7.6:l,`main`,o?.covered??(!s&&(t===7&&i===12||a.next()<(d?.tunnel??.29))));if(d&&!s&&(n.edges[n.edges.length-1].length+=ra(n.stage,u),u.bow))continue;o&&(u.approach=o.primary,u.leadTo=o.leadTo);let p=u.w>u.d;for(let t of[-1,1]){let n=(t>0?.24:-.2)*(p?u.w:u.d),r=N(u,p?n:t*l*.32,0,p?t*l*.32:n);if(r.y=tc(u,r.x,r.z),!s&&a.next()<.59){let n=l>=7.4;n&&(p?r.z=u.z+t*l*.277:r.x=u.x+t*l*.277),e.block(`case`,N(r,0,.5),p===n?1.15:2.6,1.32,p===n?2.6:1.15)}}}let w=0;for(let t of b){let[r,i]=t.split(`-`).map(Number),a=e.edge(g[r],g[i],5.6,`front`),s=a.w>a.d,c=s?a.w:a.d,l=[`close`,`extend`,`coat`,`extend`][w],u=`front-`+w;if(l===`extend`){let t=(c-12)/2;for(let n of[-1,1]){let r=n*(t+12)*.5,i=N(a,s?r:0,0,s?0:r);i.y=tc(a,i.x,i.z),e.deck(u+`-`+n,i,s?t:a.w,s?a.d:t,`scaffold`,{riseX:a.riseX*t/c,riseZ:a.riseZ*t/c,rails:!0})}a.dynamic=u,a.type=`grow`,a.riseX*=12/c,a.riseZ*=12/c,s?a.w=12:a.d=12}e.grow(u,a,a,l,n.protocols.includes(`bloom`)?12:o.int(30,120));for(let t of[-1,1]){let n=N(a,s?t*9:1.88,0,s?1.88:t*9);n.y=a.y+t*9*(a.riseX+a.riseZ)/(s?a.w:a.d),e.site(`front`,u+(t>0?`-r`:`-l`),n,`建设者信标`,{value:w})}w++}let T=o.shuffle(o.pick(i.sets)).slice(0,bt[r].ring>1?4:3),E=p?xs(g,T,n.key,el(n,2),el(n,m[0]),el(n,m[1])):T,D=o.shuffle(E).slice(0,2),O=bt[r].ring-1;for(let t=0;t<E.length;t++){let r=g[E[t]],i=D.includes(E[t]),a=n.protocols.includes(`apex`)&&i,s=a?10:0,c=N(r,0,s,-5),l=[0,1].map(e=>`solve-`+(t*2+e)),u=i?o.next()<.8?2:1:o.next()<.2?2:o.pick([0,1]);a&&(e.deck(`loft-`+t,N(r,0,s,-6),28,17,`mezzanine`),e.seam(`climb-`+t,N(r,-9,0,3.35),s)),e.candidate(t,c,i,u,l),e.block(`skin`,N(c,0,6,4.15),11,12,.64),e.block(`arch`,N(c,0,6,-1.8),16,.8,11.6);for(let n of[0,1]){let r=n===0?-1:1,i=N(c,r*11.8,0,n===0?-4:4.55);e.site(`solve`,l[n],i,`解算台 · `+(r<0?`西`:`东`),{value:t}),e.block(`pillar`,N(c,r*7.1,3,-6.6),1.2,6,1.2)}e.site(`cache`,`pocket-`+t,N(r,11,0,10),`储备箱`)}e.site(`solve`,`baseline`,N(g[7],0,0,4),`远基线测绘仪`,{value:-1}),e.site(`solve`,`baseline-2`,N(g[12],0,0,1),`横向基线测绘仪`,{value:-1});for(let[t,n]of m.map(e=>g[e]).entries())e.site(`exit`,`exit-`+t,N(n,0,0,2),n.x<0?`归档井 · 西`:`归档井 · 东`),e.site(`dead`,`shadow-`+t,N(g[h[t]],0,0,0),`断网壳 · 死区`);for(let[t,n]of[g[1],g[18],g[7]].entries())e.site(`anchor`,`anchor-`+t,N(n,-7,0,5),`储备锚点`),e.site(`cache`,`cache-`+t,t===2?N(n,-11,0,7):N(n,9,0,-5),`回收匣`);let k=N(g[15],-6,9,-8);e.deck(`echo-balcony`,k,17,14,`mezzanine`),e.seam(`echo`,N(g[15],-3.2,0,.1),9);let A=e.site(`echo`,`echo`,N(k,-2,0,-1),`残响 · 0`+(O+1),{value:O});e.block(`prop`,N(A,0,2.86,-3.829),10.622,5.72,1.614,void 0,`echo-alcove`),e.block(`skin`,N(k,0,4,-6.2),17,8,1.2),e.block(`arch`,N(k,0,7,-.4),17,.5,13);let j=bt[r].ring,ee=[12,o.pick([h[1],p&&E.includes(17)?16:17,16])];for(let[t,r]of ee.entries()){let i=g[r],a=t===0?1:-1;e.target(`spawner`,N(i,a*10,0,-10),t),e.target(`tower`,N(i,a*11,0,9),t),e.target(`relay`,N(i,-a*13,0,-9),t),e.target(`power`,N(i,-a*10,0,9),t),e.target(`cable`,N(i,-a*12,0,1),t),e.wall(`shroud-`+t,N(i,a*9,0,-4.8),6.4,3.4,`concrete`,t===0?`cement`:`pipe`),e.wall(`feed-`+t,N(i,-a*9,0,1),6.4,3.4,`screen`,t===0?`steel`:`glass`,`z`),e.site(`backup`,`backup-`+t,N(i,-a*11,0,-1.8),`滤水机 · 备用联接`,{value:t});let o=d&&n.stage===`rookery`&&t===0?4:a*6;n.spawns.push({...N(i,o,0,r===16?-10:-6),kind:`guard`,chain:t},{...N(i,-a*3,0,8),kind:`courier`,chain:t}),j>=2&&n.spawns.push({...N(i,a*7,0,7),kind:`heavy`,chain:t},{...N(i,-a*8,0,-6),kind:`shield`,chain:t})}if(j>=3){let t=g[12];e.target(`nest`,N(t,21,0,4),0,`nest`);for(let[e,r]of[`scout`,`weaver`,`matriarch`].entries())n.spawns.push({...N(t,18-e*2,0,e*4),kind:r,chain:-1,nest:0});n.spawns.push({...N(g[22],-8,0,8),kind:`sentinel`,chain:1})}let te=fc[r];n.story=t.story??te[t.epoch%2],n.alternateStory=te[1-t.epoch%2],n.storyNode=7;let ne=(t,n,r,i)=>{let a=e.site(`contact`,t,N(g[7],11.3,0,r),t===`camp`?`断潮营`:`有人回应`,{person:i,value:n,yaw:-1.22}),o=(n,r,i,o,s,c,l)=>e.block(`prop`,N(a,-o,i,r),l,c,s,void 0,t+`-`+n);o(`rear`,0,1.81,-3.92,9.4,3.62,.4),o(`shelf`,0,.51,-3.07,8.94,1.02,1.42),o(`shade`,0,3.83,-1.66,9.4,.42,5.12);for(let e of[-1,1])o(`side`+e,e*4.47,1.74,-1.39,.32,3.48,4.65)};ne(`contact`,n.story,-6,pc[n.story]),t.camp&&r===`tenements`&&n.story!==0&&ne(`camp`,0,6.24,`fisher`),e.site(`letter`,`letter`,N(g[7],-9,0,-9),`裂开的信箱`),e.site(`radio`,`radio`,N(g[18],8,0,8),`中转电台`),n.theme===`old`&&(e.wall(`lamp-door`,N(g[h[0]],-9,0,3),8,4,`screen`,`pipe`),e.site(`coil`,`coil`,N(g[h[0]],-9,0,.15),`维护体 · 灯芯库`),e.site(`ledger`,`ledger`,N(g[h[1]],7,0,-7),`第七个名字`)),n.theme===`growth`&&e.site(`alloy`,`alloy`,N(g[11],7,0,7),`滤尘者 · 冷却鳍`),n.theme===`hive`&&(e.wall(`uplink-shroud`,N(g[16],7,0,10),5.8,3.4,`concrete`,`pipe`),e.site(`uplink`,`uplink`,N(g[16],7,0,7.2),`过期的上行缆`)),n.story===8&&(e.wall(`voice-wall`,N(g[h[0]],7,0,-5),7.4,3.25,`screen`,`steel`),e.site(`radio`,`voice-port`,N(g[h[0]],7,0,-7.9),`盲文库 · 刻声板`));for(let[t,n]of[3,h[0],7,11,18,24].entries()){let r=N(g[n],t===2?7:-13,0,t===2?12:11);e.site(`trace`,`trace-`+t,r,Ss[O*6+t][0],{value:O*6+t})}for(let[t,n]of[0,3,4,11,16,24].entries()){let r=g[n];e.wall(`housing-`+t,N(r,-8,0,-6),8.4,4.4,t===4?`shell`:t%2==0?`laminate`:`concrete`,t%2==0?`ceramic`:`cement`,`x`,t===0||t===2).grade!==`shell`&&e.site(`cache`,`fuse-`+t,N(r,-8,0,-10),`旧式回收匣`)}let re=g[7],ie=n.protocols.includes(`arrival`)?6:o.int(19,37);if(n.route={type:bt[r].giant,a:N(re,-330,0,-50),b:N(re,330,0,-50),perch:N(re,0,0,-50),start:ie,stop:32,duration:176},n.route.type===`walker`){let t=N(re,12.62,0,-re.d*.5+2.52),r=N(t,0,10,-6.34);e.deck(`sieve`,r,6.55,10.6,`mezzanine`),e.deck(`sieve-lip`,N(r,0,0,-8.2),3.6,5.8,`scaffold`,{dynamic:`sieve`,rails:!0}),n.seams.push({id:`sieve`,foot:t,top:N(t,0,10,-2.1),lift:!1,dynamic:`sieve`}),e.site(`solve`,`baseline-sieve`,r,`滤尘者 · 清洁平台`,{value:-1})}r===`tenements`&&e.site(`beacon`,`beacon`,N(g[7],-9,0,-14),`牧潮 · 逆潮控制信标`),d&&ls(e),yc(e,a),_c(n,j),p&&vc(n);let ae=n.seams.find(e=>e.id===`sieve`);if(ae&&e.block(`prop`,N(ae.foot,0,4.74,-1.463),2.419,9.48,1.324,void 0,`sieve-mast`),n.stage===`tenements`||n.stage===`waterworks`){let t=d&&n.stage===`waterworks`,r=t?-12.74:8.73;e.block(`prop`,N(_,r,.3,t?-12.41:-7.42),12.16,.6,5.16,void 0,`range`),e.block(`prop`,N(_,r,1.91,t?-15.11:-10.12),12.16,3.82,.3,void 0,`range-back`)}}function _c(e,t){let n=new Se(xe(e.key,`watch`)),r=n.shuffle(e.candidates.map(e=>e.node).filter(t=>t!==22&&!e.targets.some(e=>e.node===t)));for(let[i,a]of r.slice(0,2).entries()){let r=e.nodes[a],o=n.next()<.5?1:-1,s=I(r,e.targets[0])<I(r,e.targets[5])?0:1,c=[N(r,o*9,0,6),N(r,-o*9,0,6),N(r,-o*9,0,-3.8),N(r,-o*3,0,-10),N(r,o*4,0,-10),N(r,o*9,0,-3.8)];a===11&&c.splice(2,4,N(r,-o*9,0,-3.6),N(r,-o*9,0,6));let l=c[0];e.spawns.push({...l,beat:c,chain:s,kind:i===0||t>=2?`guard`:`courier`})}if(t===3){let t=e.spawns.findIndex(e=>e.kind===`courier`&&e.chain===1);t>=0&&e.spawns.splice(t,1)}let i=e.nodes[n.pick(e.sites.filter(e=>e.kind===`exit`)).node],a=[N(i,-11,0,-8),N(i,8,0,-8),N(i,8,0,8),N(i,-11,0,8)];e.spawns.push({...a[0],kind:`courier`,chain:1,beat:a})}function vc(e){if(e.stage===`tenements`&&e.sites.some(e=>e.kind===`contact`&&e.value===0)){let t=e.nodes[7],n=Math.max(-16,4.2-t.w*.5),r=[[-14,-12],[-6,-12],[-6,-4],[-14,-4],[-14,4],[-14,12],[-6,12],[-6,9],[n,9],[n,-12]].map(([e,n])=>N(t,e,0,n));for(let t of[0,3,6]){let n=[...r.slice(t),...r.slice(0,t)];e.spawns.push({...n[0],kind:`cleaner`,chain:0,beat:n})}}}function yc(e,t){let n=e.l;for(let r of n.nodes){if(r.id===2||r.kind===`corridor`||r.kind===`junction`)continue;let i=n.candidates.some(e=>e.node===r.id)||n.targets.some(e=>e.node===r.id);for(let n of[-1,1])for(let a of[-1,1]){let o=N(r,n*(r.w*.5-2),0,a*(r.d*.5-2));if(t.next()>.42||r.id===7){let n=t.pick([7.2,12,16,19,26]);e.block(`pillar`,N(o,0,n/2),2.6,n,2.6)}!i&&r.id!==15&&t.next()<.46&&e.block(`frame`,N(o,0,2.8,-a*4),2.8,5.6,8)}!i&&[0,3,4,6,8,9].includes(r.id)&&(r.kind!==`exit`||r.id!==6&&r.id!==8)&&(e.block(`tank`,N(r,13,3,-11),5.8,6,5.8),e.block(`arch`,N(r,0,8,-10),r.w,.92,4.6))}}var bc=M(0,0,227),xc=[`wall`,`cavity`,`maw`],Sc=[-12,1,14,38],Cc=[M(0,-12,45),M(0,-12,33),M(0,-12,32),M(9.5,38,10),M(0,38,10)];function wc(e,t,n,r,i,a){let o=e.l.seams.find(e=>e.id===`viscera-`+a).top,s=n.z-i*.5,c=n.z+i*.5,l=n.x-r*.5,u=n.x+r*.5,d=o.x-2,f=o.x+2,p=o.z-2,m=o.z+2;e.deck(t,M(n.x,n.y,(s+p)/2),r,p-s),e.deck(t+`-back`,M(n.x,n.y,(m+c)/2),r,c-m),e.deck(t+`-west`,M((l+d)*.5,n.y,o.z),d-l,4),e.deck(t+`-east`,M((f+u)*.5,n.y,o.z),u-f,4),e.deck(`lid-viscera-`+a,o,4,4,`shaft`)}function Tc(e){let t=e.l;t.origin=M(bc.x,bc.y,bc.z);let n=e.platform(M(0,0,221),30,26,`entry`,`黏连层 · 井口`),r=e.platform(M(0,-4,153),46,40,`gate`,`第一道门 · 能源`),i=e.platform(M(0,-9,91),42,36,`gate`,`第二道门 · 感知`),a=e.platform(M(0,-12,42),34,22,`well`,`外环 · 井心`),o=e.platform(M(-41,-12,42),17,22,`well`,`外环 · 落足`),s=e.platform(M(41,-12,42),17,22,`well`,`外环 · 捕网`),c=e.platform(M(-41,-12,0),17,27,`well`,`外环 · 左腕`),l=e.platform(M(41,-12,0),17,27,`well`,`外环 · 右腕`),u=e.platform(M(-41,-12,-42),17,17,`well`,`外环 · 旧阀`),d=e.platform(M(41,-12,-42),17,17,`well`,`外环 · 冷井`),f=e.platform(M(0,-12,-42),24,17,`well`,`外环 · 后脊`);e.edge(n,r,9,`main`,!0);let p=e.edge(r,i,7,`main`),m=e.edge(i,a,8,`main`,!0);for(let[t,n]of[[a,o],[a,s],[o,c],[s,l],[c,u],[l,d],[u,f],[d,f]])e.edge(t,n,7.8,`main`);for(let[n,a]of[r,i].entries()){let r=n===0?p:m;e.block(`gate`,N(r,0,3),r.w+2.2,7,1,`grate-`+n),e.site(`relayDoor`,`grate-`+n,N(r,0,r.riseZ*1.4/r.d,1.4),n===0?`供能门 · 切掉节点或中继`:`感知门 · 拆掉监视塔或造换塔`,{value:n}),e.target(`tower`,N(a,13,0,9),n),e.target(`spawner`,N(a,13,0,-8),n),e.target(`power`,N(a,-12,0,8),n),e.target(`relay`,N(a,-12,0,-7),n),e.target(`cable`,N(a,-10,0,-1),n),e.wall(`guard-`+n,N(a,8,0,1),6,3.4,`laminate`,`ceramic`),e.site(`cache`,`cache-`+n,N(a,-7,0,-12),`电介质储箱`),t.spawns.push({...N(a,5,0,-6),kind:n?`sentinel`:`heavy`,chain:n}),t.spawns.push({...N(a,8,0,5),kind:`guard`,chain:n});for(let t of[-1,1])e.block(`pillar`,N(a,t*18,14,11),2.2,28,3.2),e.block(`pillar`,N(a,t*18,14,-11),2.2,28,3.2)}e.site(`recall`,`recall`,N(n,5,0,0),`入口井 · 返回`);let h=e.site(`echo`,`echo`,N(n,-9,0,-6),`残响 · 04`,{value:3});e.block(`prop`,N(h,0,2.86,-3.829),9.713,5.72,1.614,void 0,`echo-alcove`),e.site(`key`,`key`,M(0,-12,41),`井心 · 访问接口`),e.site(`anchor`,`anchor-0`,M(-9,-12,45),`外环锚点`),t.anchorStarts=Cc.map(e=>({...e}));for(let[t,o]of[N(n,9,0,6),N(r,5,0,11),N(i,-5,0,8),N(a,10,0,4),N(c,-4,0,0),N(d,3,0,2)].entries())e.site(`trace`,`trace-`+t,o,Ss[18+t][0],{value:18+t});e.target(`spawner`,N(f,0,0,2),2,`belly`),e.wall(`outer-west`,M(-36,-12,7),5,4.1,`concrete`,`cement`,`z`),e.wall(`outer-east`,M(36,-12,-6),5,4.1,`screen`,`pipe`,`z`),e.wall(`guard-rib`,M(11,-12,36),6,4,`shell`,`ceramic`),e.deck(`mouth`,M(0,-12,23.5),10,15,`passage`),e.block(`gate`,M(0,-8,29),12,8,1,`mouth`),e.block(`prop`,M(0,-5.37,22.8),9.37,1.26,15.72),e.wall(`heart-plate`,M(0,-12,22),11,5.6,`laminate`,`ceramic`,`x`,!0);for(let t of[-1,1])e.block(`skin`,M(t*5.15,-8,23.6),.95,8,13);for(let t=0;t<3;t++){let n=Sc[t];t===0?e.deck(`stomach-`+t,M(0,n,1),32,30,`landing`):wc(e,`stomach-`+t,M(0,n,1),32,30,t-1);for(let t of[-1,1])e.block(`skin`,M(t*15.9,n+6.4,1),.75,12.8,30),e.block(`pillar`,M(t*11.8,n+6.4,-11),2.1,12.8,2.2);if(e.block(`skin`,M(0,n+6.4,-14),32,12.8,1),!t)for(let t of[-1,1])e.block(`skin`,M(10.5*t,-5.6,16),11,12.8,.87);t>0&&e.block(`skin`,M(0,n+6.4,16),32,12.8,1);for(let t of[-1,1])e.block(`prop`,M(t*14.76,n+2.06,1),1,4.12,27.6);e.site(`cache`,`cavity-cache-`+t,M(-4,n,-9),`高压储罐`),t===1&&e.wall(`cavity-seal`,M(0,n,1),10,4,`screen`,`pipe`,`z`);let r=t===1?-9.5:9.5,i=Sc[t+1]-n,a=M(r,n,10);e.seam(`viscera-`+t,a,i,!0,0);for(let t of[-1,1]){e.block(`prop`,N(a,t*1.84,i/2),.27,i,3.45);for(let n of[0,i])e.block(`prop`,N(a,t*1.93,n+1.075,-1.66),.62,2.15,.76),e.block(`prop`,N(a,t*1.84,n+.485,1.737),.29,.97,.284)}}e.site(`anchor`,`anchor-1`,M(-4,-12,32),`腔室锚点`),e.site(`anchor`,`anchor-2`,M(-7,38,14),`核心锚点`),wc(e,`core-rim`,M(0,38,12),40,18,2),e.deck(`core-bridge`,M(0,38,-2),13,10,`span`),e.deck(`core-apron`,M(0,38,-13),45,12,`landing`);for(let t of[-1,1])e.deck(`rib-`+t,M(t*16.5,38,-2),6,10,`fragment`,{dynamic:`rib-`+t}),e.block(`case`,M(t*14,38.65,6),3,1.3,1.8);let g={wall:[M(-28,-2,9),M(0,3.5,26.9),M(28,-2,9)],cavity:[M(-9,-8,-6),M(10,5,-6),M(-9,18,-6)],maw:[M(-17,45,-21),M(0,48,-20.7),M(17,45,-21)]};for(let e of xc)for(let[n,r]of g[e].entries())t.locks.push({...r,id:e+n,region:e,radius:e===`wall`?3.6:e===`maw`?2.8:1.95});e.site(`submit`,`submit`,M(-12,38,-13),`统治局接口 · 接入`),e.site(`scatter`,`scatter`,M(12,38,-13),`广播阵列 · 拆下井盖`),e.site(`entrust`,`entrust`,M(0,38,4),`残响终端 · 交付`),e.site(`beam`,`seal`,M(0,38,-17),`控制晶格 · 禁压封存`)}function Ec(e){for(let t=0;t<=3;t++){let n=oc(e,t),r=new sc(n);if(e.stage===`dock`?cc(r,e):e.stage===`lesson`?lc(r):e.stage===`well`?Tc(r):e.stage===`cleft`?Eo(r):gc(r,e),!ft(n.stage))return n;let i=rl(n);if(!i.length)return n;if(t===3)throw Error(`Invalid layer `+n.tag+` `+i.join(`, `))}throw Error(`Unreachable`)}function el(e,t,n=-1){let r=e.nodes.map(()=>1/0);r[t]=0;let i=e.nodes.map(()=>[]);for(let{from:t,to:r,kind:a,length:o}of e.edges)a!==`front`&&t!==n&&r!==n&&(i[t].push([r,o]),i[r].push([t,o]));let a=[t];for(let e=0;e<a.length;e++){let t=a[e];for(let[e,n]of i[t])r[e]>r[t]+n&&(r[e]=r[t]+n,a.push(e))}return r}function tl(e){let t=[e.nodes[2]],n=new Set([2]),r=new Set(e.decks.filter(e=>e.approach||e.id===`e2-7`).map(e=>e.id));for(;r.size;){let i=t[t.length-1],a=e.edges.filter(e=>e.kind===`main`&&r.has(e.deck)&&(e.from===i.id||e.to===i.id));if(a.length!==1)return[];let o=a[0],s=e.nodes[o.from===i.id?o.to:o.from];if(!s||n.has(s.id)||s.x===i.x==(s.z===i.z))return[];r.delete(o.deck),n.add(s.id),t.push(s)}return t[t.length-1].id===7?t:[]}function nl(e){let t=tl(e);if(!t.length)return!1;let n=F(e.origin,t[0])/4.75;for(let r=1;r<t.length;r++){let i=t[r-1],a=t[r],o=e.edges.find(e=>e.from===i.id&&e.to===a.id||e.from===a.id&&e.to===i.id),s=e.decks.find(e=>e.id===o.deck),c=i.x===a.x?s.d:s.w;n+=(I(i,a)-c+Math.hypot(c,a.y-i.y))/4.75,r>1&&i.x===a.x!=(i.x===t[r-2].x)&&(n+=.7)}return n<120}function rl(e){let t=[];if(!ft(e.stage))return t;let n=e.sites.filter(e=>e.kind===`exit`),r=el(e,2);n.length===2&&e.candidates.filter(e=>e.trueSignal).length===2&&r.every(Number.isFinite)||t.push(`G1`);for(let n of e.edges.filter(e=>e.kind===`main`)){let r=e.decks.find(e=>e.id===n.deck);(r.w<3||r.d<3||Math.hypot(r.riseX/r.w,r.riseZ/r.d)>.56)&&t.push(`G2`)}for(let n of e.candidates){let i=n.solves.map(t=>ac(e,t));(i.length<2||i.some(t=>!t||!nc(e,t,.42))||!n.clues[0]||!n.clues[1])&&t.push(`G3.solve`);let a=N(i[0],0,1.58),o=N(n,0,1.25);e.blocks.some(e=>Ce({origin:a,dir:me(R(a,o))},e,F(a,o))<1/0)&&t.push(`G3.los`),(e.candidates.some(e=>e!==n&&I(e,n)<180)||r[n.node]<380)&&t.push(`G4.distance`)}(e.targets.some(t=>I(t,e.origin)<40)||e.spawns.some(t=>I(t,e.origin)<40))&&t.push(`G4.entry`),e.fronts.some(t=>!e.edges.some(e=>e.deck===t.deck&&e.kind===`front`))&&t.push(`G5`),e.fronts.some(e=>e.start<10||n.some(t=>I(t,e.position)<12))&&t.push(`G6`),(!nl(e)||!e.route||e.route.start>=120||!e.decks.some(e=>e.id===`e7-12`&&e.tunnel))&&t.push(`G7`),Number.isFinite(e.key)||t.push(`G8`);let i=e.sites.map(e=>e.id);(i.length!==new Set(i).size||e.sites.some(e=>!e.name&&!e.person)||!nc(e,e.origin,.4))&&t.push(`G9`),(!e.route||e.route.stop<15||e.route.stop>40)&&t.push(`G11`),(e.targets.filter(e=>e.kind===`spawner`).length>3||e.targets.length>12||e.spawns.length>16)&&t.push(`G12`);let a=e.sites.find(e=>e.kind===`contact`);return(!a||!a.person||Math.abs(a.x-e.nodes[a.node].x)<6||!nc(e,a))&&t.push(`G13`),t}var il=class{l;links;remaining=[];spans=new Map;constructor(e){this.l=e,this.links=e.nodes.map(()=>[]);for(let t of e.edges)this.spans.set(t.deck,t),(t.kind===`main`||e.stage===`cleft`&&t.kind===`side`)&&(this.links[t.from].push(t),this.links[t.to].push(t))}costs(e){return this.remaining[e]??(this.remaining[e]=el(this.l,e))}},al=new WeakMap;function ol(e,t,n,r){let i=e.nodes[t],a=e.nodes[n];return N(i,Math.sign(a.x-i.x)*(i.w*.5+r),0,Math.sign(a.z-i.z)*(i.d*.5+r))}function sl(e,t,n){for(let r of e.terrain.decks.at(n)){if(!oa(r,n,.05)||Math.abs(tc(r,n.x,n.z)-n.y)>1.87)continue;if(r.type===`landing`)return Number(r.id.slice(1));let e=t.spans.get(r.id);if(e)return e}return e.layout.nodes.reduce((e,t)=>F(n,e)<F(n,t)?e:t).id}var cl=(e,t)=>e.from===t?e.to:e.from;function ll(e,t,n){let r=e.layout,i=al.get(r);i||(i=new il(r),al.set(r,i));let a=sl(e,i,t),o=sl(e,i,n),s=typeof a==`number`?void 0:r.decks.find(e=>e.id===a.deck&&e.bow),c=e=>{if(!s)return e;let n=ia(s,t),r=ia(s,e),i=5.4/Math.max(s.w,s.d);return Math.abs(n-r)<i?e:la(s,n+Math.sign(r-n)*i)};if(a===o)return c(n);let l=e=>i.costs(e),u=e=>typeof o==`number`?l(o)[e]:Math.min(l(o.from)[e]+F(n,r.nodes[o.from]),l(o.to)[e]+F(n,r.nodes[o.to]));if(typeof a!=`number`){let e=u(a.from)+F(t,r.nodes[a.from])<u(a.to)+F(t,r.nodes[a.to])?a.from:a.to;return c(ol(r,e,cl(a,e),-1.8))}let d=-1;if(typeof o!=`number`&&(o.from===a||o.to===a))d=cl(o,a);else{let e=1/0;for(let t of i.links[a]){let n=cl(t,a),r=u(n)+t.length;r<e&&(d=n,e=r)}}if(d===-1)return n;let f=ol(r,a,d,-.95);return I(t,f)<1.55?ol(r,a,d,3):f}function ul(e,t,n,r,i){let a=t.pos,o=I(a,n);if(o<.66)return n;let s=N(a,0,.44),c=me(M(n.x-a.x,0,n.z-a.z)),l=Math.min(2.5,o-.15),u;for(let t of e.terrain.nearby(a)){if(t.y+t.h*.5<a.y+.32||t.y-t.h*.5>a.y+i-.02)continue;let e=t.w+2*r+.068,n=t.d+2*r+.068;if(Math.abs(a.x-t.x)>e*.5+l||Math.abs(a.z-t.z)>n*.5+l)continue;let o={...t,w:e,d:n,y:s.y,h:1},d=Ce({origin:s,dir:c},o,l);d<l&&(u=o,l=d)}if(!u||ye(n,u))return n;let d=u,f=(e,t)=>{let n=I(e,t),r=me(M(t.x-e.x,0,t.z-e.z));return Ce({origin:M(e.x,s.y,e.z),dir:r},d,n)===1/0},p=1/0,m=n;for(let t of[-1,1])for(let o of[-1,1]){let c=M(u.x+t*(u.w*.5+.27),a.y,u.z+o*(u.d*.5+.27)),l=I(a,c);if(l<.31||l>12)continue;let d=me(R(a,c));if(Ce({origin:s,dir:d},u,l)<l-.01)continue;let h=P(a,d,Math.min(l,.74));if(!e.terrain.free(h,r,i)||Math.abs(e.terrain.floor(h,r*.6)-a.y)>.48)continue;let g=I(c,n);if(!f(c,n)){g=1/0;for(let e of[M(2*u.x-c.x,c.y,c.z),M(c.x,c.y,2*u.z-c.z)])f(e,n)&&(g=Math.min(g,I(c,e)+I(e,n)))}l+g<p&&(m=c,p=l+g)}return m}var dl={keeper:{title:`灯芯`,item:`coil`,intro:`你来的时候，灯亮着吗？`,ask:`每晚有人来换灯芯。手套搁在那儿，几十年了，还没沾过灰。你下去时，替我看看灯座。`,wait:`旧居带的断网壳里。顺着旧电线走，检修板薄得很。`,find:`检修板后，一台拇指大的维护体在卷钨丝。指令只有一条。「她睡以后，替我留灯。」`,bring:`记录换芯指令`,ready:`这声音……我听过。还有人和它一起过来吗？`,answers:[{id:`truth`,verb:`放出旧录音`,line:`是他的声音。都过了这么久，还是不肯说完那句晚安。`},{id:`gloves`,verb:`把手套留在灯边`,line:`那就还放一双吧。他手小，总爱套两层。`}],later:`要是不嫌绕，回来时从亮着的那头走。`},rivet:{title:`替身`,item:`alloy`,intro:`搭把手。左边这只，刚才忘了怎么松开。`,ask:`再换一副身体，没准连你也忘了。生长带的冷却鳍上有活性合金。完整的回收体执行器也行。`,wait:`摸过冷却鳍，趁它没冷透，掰最薄的那一片。别割伤手。`,find:`一片金属正随冷却液收缩。钳口张合时，它也跟着动。`,bring:`取下活性合金`,ready:`接口正好。你枪里的散热片也裂了，要不要先给你补上？`,answers:[{id:`give`,verb:`放进她的左手`,line:`别动。你看，它记得该怎么握手了。`},{id:`keep`,verb:`修补散热片`,line:`够你往返一次了。锤子递给我，右边这只手还行。`},{id:`sell`,verb:`托来客转卖`,line:`三片构件，托人带上来了。账两清。左手这事，回头再说。`}],later:`焊枪放远点儿。上回有个客人把自己的影子点着了。`},scribe:{title:`错位的名字`,item:`ledger`,intro:`姓名。……不必了。你在第七行站了七秒。`,ask:`旧居带有面刻名的墙。它记得第七个人，我的名册把那一行留给了我。带一份拓本回来。`,wait:`去另一座断网壳。字在墙面最下方，离地一只手掌。`,find:`墙上刻着「弥」。备份中同一行却写着「抄录者」。两份都带有实验室的校验印。`,bring:`拓下第七行`,ready:`只剩一行空位。请指定以哪一份为准。`,answers:[{id:`wall`,verb:`把拓本压在名册上`,line:`弥。已登记。第七行……我现在可以把这个名字念给你听了。`},{id:`index`,verb:`合上名册`,line:`我没有出生日期。作为录入设备，我会注销自己。拓本留在封套里。`}],later:`名字被念到的时候，人可以不在这里。`},warden:{title:`还站在这里的人`,item:`uplink`,intro:`请留步。你上次经过这里，是在一年前，还是十年前？`,ask:`来换岗的人没到。集积带有一束上行缆，外壳还能打开。请替我看看命令有没有到期。`,wait:`那根线在孵化层的上行侧。打开外壳，读一下最后一条命令。`,find:`「换岗申请，已受理。」报文重复了十万次。收件端已拆除。`,bring:`接回最后一条报文`,ready:`请下令。我知道你没有权限。我的权限也早过期了。`,answers:[{id:`restore`,verb:`修复回路`,line:`准予换岗。……很久以前，我就让过一个没有通行码的孩子过桥。`},{id:`cut`,verb:`拔掉线缆`,line:`第一次擅离岗位，是为了送那个孩子过桥。这一次，我想去看看桥那边。`},{id:`guard`,verb:`把报文交还给他`,line:`上次放行没有通行码的孩子，日志里记着错误。今天我把那条记录改成了值勤。`}],later:`通行许可仍然有效。慢走。`}},fl={post:[`你知道给死人送信，最难的是什么吗？`,`有时候送到了。有人签收。然后你得去找寄件人。`],surveyor:[`走过来。再近一步。`,`空响和实响差半拍。眼睛坏了以后，反而没再走错楼层。`],water:[`杯子别放下。`,`这一滴要等三分钟。以前下头有个海，听说有人在上面睡觉。`],fisher:[`你们的灯，一晚吃多少电？`,`甲胄里有四个旧字。东亚重工。没听过？我也没去过。`]},pl=e=>gt.includes(e),ml=e=>gt.find(t=>dl[t].item===e);function hl(e,t){let n=dl[t];return e.heard.includes(`met-`+t)||e.history.some(e=>e.title===_t[t][0])||e.journal.some(e=>e.title===n.title&&e.body.startsWith(n.ask))}function gl(e,t){let n=e.contacts[t];return n?.step===3?`托付`:n?.step===2?`记得你`:n?.step===1?`已应允`:n?.exchanges?`交换过`:e.history.some(e=>e.title===_t[t][0])?`相识`:`陌生`}function _l(e,t){let n=En(e.h,t),r=dl[t];return e.stage!==`dock`||n.step?!1:(n.step=e.h.carries.includes(r.item)?2:1,wn(e.h,r.title,r.ask+` `+r.wait),e.sound(`quest-accept`),e.store(`base`),!0)}var vl=`齿轮还在转。从回收体上拆下来的执行器，插针还很完整。`;function yl(e,t,n=!1){if(e.stage===`deep`)return!1;let r=e.h,i=En(r,t),a=dl[t];if(i.step===3||r.carries.includes(a.item)||!e.s.task.includes(a.item)||a.item===`alloy`&&r.carries.length>=3)return!1;if(a.item===`alloy`)G(r.carries,a.item);else if(!G(r.heard,`dossier-`+t))return!1;return i.step=2,n&&G(r.heard,`actuator`),wn(r,a.title,n?vl:a.find),e.sound(`quest-update`),!0}function bl(e,t,n){let r=e.h,i=dl[t],a=En(r,t),o=i.answers.find(e=>e.id===n);if(!o||a.step!==2||e.stage!==`dock`)return!1;if(t===`rivet`){if(!r.carries.includes(`alloy`)||n===`sell`&&(r.pieces>96||!e.layout.sites.some(e=>e.person===`post`||e.person===`water`||e.person===`surveyor`))||n===`keep`&&r.effects.includes(`cool`))return!1;r.carries=r.carries.filter(e=>e!==`alloy`),n===`keep`&&G(r.effects,`cool`),n===`sell`&&Cn(r,3)}return a.step=3,a.choice=n,wn(r,i.title+` · `+o.verb,o.line),e.sound(`quest-complete`),e.store(`base`),!0}var xl=e=>e.stage!==`deep`&&!e.h.carries.includes(`alloy`)&&(e.h.contacts.rivet?.step??0)<2;function Sl(e,t,n){if(!xl(e)||t.hp>0||t.kind!==`repair`||!t.repairId)return;if(e.s.enemies.some(e=>e!==t&&e.kind===`repair`&&e.hp>0)||(e.notices=e.notices.filter(e=>e.text!==`回收体接近造换塔 · 可以打断`)),n===`breach`){e.note(`禁压熔穿了执行器 · 试试轻射`,`quiet`,4,{icon:`actuator`,label:`熔穿`,then:`tap`});return}let r=e.terrain.floor(t.pos);if(!Number.isFinite(r)||Math.abs(r-t.pos.y)>3)return;let i=e.s.salvage??=[],a=M(t.pos.x,r,t.pos.z),o=e.layout.targets.find(e=>e.id===t.repairId),s=o?z(o,a):z(a,e.p),c=a;for(let t of[1.46,1.12,.76]){let n=[0,.47,-.47,1.02,-1.02,1.67,-1.67].map(e=>P(a,ge(s+e),t)).find(t=>{let n=e.terrain.floor(t);return!Number.isFinite(n)||Math.abs(n-r)>.18||o&&I(t,o)<2.83?!1:(t.y=n,e.terrain.free(t,.49,.64)&&e.terrain.clear(N(a,0,.53),N(t,0,.25),.11))});if(n){c=n;break}}i.length>=4||i.some(e=>F(e,c)<.65)||(i.push(c),e.note(`执行器脱落 · 靠近拾取`,`chime`,6,{icon:`actuator`,label:`执行器`,then:`hand`}))}function Cl(e){return!e.s.salvage?.length||!xl(e)?[]:e.s.salvage.map((e,t)=>({...e,kind:`scrap`,value:t,node:-1,id:`scrap-`+t,name:`拾取回收体执行器`}))}function wl(e,t){let n=e.s.salvage?.[t.value??-1];!n||!xl(e)||F(n,e.p)>2.38||!e.terrain.clear(N(e.p,0,1.45),N(n,0,.3),.1)||(e.h.carries.length>=3?e.note(`物品袋已满`,`quiet`,4,{icon:`carry`,label:`物品袋已满`}):(G(e.s.task,`alloy`),yl(e,`rivet`,!0)&&(delete e.s.salvage,e.sound(`pickup`),e.note(`回收体执行器仍完整`,`chime`,5,{icon:`actuator`,label:`执行器`,then:`reply`}))))}var Tl=.436,El=[[`tower`,M(-9.69,0,-.815)],[`relay`,M(-3.65,0,-1.776)],[`spawner`,M(2.67,0,-1.794)],[`power`,M(9.472,0,-.54)],[`cable`,M(6.67,0,2.83)]],eu=(e,t)=>N(e,t.x*Tl,t.y*Tl,t.z*Tl),tu=2.738,nu=1.128,ru=1.564,iu=3.943,au=(e,t)=>e*1e4+t,ou=e=>au(Math.floor(e.x/48),Math.floor(e.z/48)),su=class{cells=new Map;constructor(e,t,n){for(let r of e){let e=n?n(r):r;for(let n=Math.floor((e.x-e.w*.5-t)/48);n<=Math.floor((e.x+e.w*.5+t)/48);n++)for(let i=Math.floor((e.z-e.d*.5-t)/48);i<=Math.floor((e.z+e.d*.5+t)/48);i++){let e=au(n,i);this.cells.has(e)||this.cells.set(e,[]),this.cells.get(e).push(r)}}}at(e){return this.cells.get(ou(e))??[]}},cu=e=>e.stairs?.92:e.type===`landing`?.88:.42;function lu(e,t,n=1/0){if(t.bow)return da(e,t,n);let r=t.riseX/t.w,i=t.riseZ/t.d,a=e.origin,o=e.dir,s=cu(t);return Ce({origin:N(a,0,-uu(a.x-t.x,a.z-t.z,r,i)),dir:N(o,0,-uu(o.x,o.z,r,i))},be(t.id,N(t,0,-s/2),t.w,s,t.d),n)}function uu(e,t,n,r){return e*n+t*r}var du=.34,fu=1.892,pu=.34,mu=class{l;walls;decks;boxes;car;setCar(e,t){this.car={id:`lid-`+e,x:t.x,y:t.y,z:t.z,w:3.81,d:3.81,type:`shaft`,riseX:0,riseZ:0}}unlocked=new Set;raised=new Set;gates=new Map;headframes=[];berthFittings=[];members=new Map;corridors=[];constructor(e,t){this.l=e,this.decks=new su(e.decks,3,ca);let n=[],r=(e,t,r,i=1)=>{let[a,o,s]={spawner:[2.52,3.5,1.61],power:[1.92,2.36,1.87],relay:[1.39,4.08,1.42],tower:[1.16,2.6,1.16],nest:[2.51,2.61,2.43],cable:[.47,.87,.57]}[r];n.push({...be(`rig-`+e,N(t,0,o*.5*i),a*i,o*i,s*i),surface:`prop`})};for(let t of e.targets)r(t.id,t,t.kind);let i=e.blocks.find(e=>e.id===`range`);if(i){let e=N(i,0,i.h*.5);for(let[t,n]of El)r(`model-`+t,eu(e,n),t,Tl);let t=(t,r,i,a,o,s,c)=>n.push({...be(`range-`+t,N(e,r,i,a),o,s,c),surface:`prop`});t(`roof`,0,2.98,-2.139,12.24,.49,1.46),t(`reset`,0,.19,2.622,.72,.396,.312);for(let e of[-1,1])t(`post`+e,5.85*e,1.282,-2.34,.46,3.78,.646),t(`rail`+e,5.85*e,.142,0,.442,.329,5.051)}for(let t of e.sites){if([`submit`,`scatter`,`beam`,`entrust`].includes(t.kind)){let e=t.kind===`beam`;n.push({...be(`station-`+t.id,N(t,0,e?.532:1.07),e?2.12:1.48,e?1.064:2.14,e?2.12:1.11),surface:`prop`})}if(t.kind===`exit`){let e=[be(t.id+`-yoke`,N(t,0,4.864),tu*2-nu,1.842,ru),...[-1,1].map(e=>be(t.id+`-upright-`+e,N(t,e*tu,2.931),nu,5.862,ru))];this.headframes.push(...e);for(let t of e)n.push({...t,surface:`prop`})}if(t.kind===`summon`&&n.push({...be(t.id,N(t,0,.94),1.73,1.88,1.26),surface:`prop`}),t.kind===`station`&&e.stage===`waterworks`&&n.push({...be(t.id,N(t,0,.92,.07),1.31,1.84,1.29),surface:`prop`}),t.kind===`post`&&n.push({...be(t.id,N(t,0,.865),1.21,1.73,1.13),surface:`prop`}),t.kind===`echo`&&n.push({...be(`echo-plinth`,N(t,0,1.027),1.644,2.054,1.23),surface:`prop`}),t.kind===`contact`&&(this.berthFittings.push(be(t.id+`-lamps`,N(t,1.47,3.545),5.85,1.29,9.63),be(t.id+`-bench`,N(t,3.02,1.876),1.997,3.78,9.21),...[-1,1].map(e=>be(t.id+`-brace-`+e,N(t,.21,2.982,e*4.18),2.75,1.599,.718))),t.value===1&&this.berthFittings.push(be(`ward-lamp`,N(t,-.301,2.98,-1.712),.667,1.441,.68))),en(t)&&Et(t).forEach((e,r)=>{n.push({...be(t.id+`-crew-`+r,N(e,0,.837),.56,1.674,.56),surface:`prop`,lock:`camp-fled`})}),t.kind===`sample`&&(n.push({...be(`body-`+t.id,N(t,0,1.58),1.842,3.16,1.69),surface:`prop`}),dt(e.source)&&n.push({...be(`rack-`+t.id,N(t,0,2.82,3.655),10.364,5.64,.362),surface:`prop`})),t.kind===`clue`){let e=t.id.endsWith(`-a`);n.push({...be(`body-`+t.id,N(t,0,e?.814:.626),e?.938:.704,e?1.628:1.252,e?.732:.707),surface:`prop`}),e||n.push({...be(`drum-`+t.id,N(t,.66,.587,-.44),.727,1.174,.725),surface:`prop`})}if(t.person||[`cache`,`anchor`,`key`].includes(t.kind)){let e=t.person?[`blackbox`,`relay`,`scribe`].includes(t.person)?.97:.472:t.kind===`cache`?.992:1.122,r=t.person?1.66:t.kind===`cache`?.71:1.27;n.push({...be(`body-`+t.id,N(t,0,r*.5),e,r,e*.859),surface:`prop`,lock:t.kind===`key`?t.id:en(t)?`camp-fled`:t.id===`contact`?`vacant`:void 0})}}for(let t of e.nodes)for(let r of Ei(e,t))n.push({...r,surface:`rail`});for(let t of e.decks)if(t.rails||t.tunnel){let n=ea(e,t);this.members.set(t,n),t.tunnel&&this.corridors.push({deck:t,bounds:be(`roof`,N(t,0,3.62),t.w+1,8,t.d+1),pieces:n.structure})}this.boxes=new su([...e.blocks,...n],3),this.walls=new oi(e.walls,t);for(let t of e.decks)t.type===`fragment`&&t.dynamic&&this.raised.add(t.dynamic)}available(e){return this.car?.id!==e.id&&(!e.dynamic||this.raised.has(e.dynamic))}stands(e){return!e.lock||!this.unlocked.has(e.lock)}nearby(e){let t=this.boxes.at(e).filter(e=>this.stands(e));for(let n of this.decks.at(e)){let r=this.members.get(n);if(!r||!this.available(n))continue;let i=tc(n,e.x,e.z)-n.y;if(n.bow){let a=aa(n,ia(n,e));for(let o of r.parts){let r=N(o,n.w>n.d?0:a,i,n.w>n.d?a:0),s={...o,...r};ye(e,s,2.75)&&t.push(s)}}else for(let n of r.parts)ye(e,n,2.75)&&t.push({...n,y:n.y+i})}for(let n of this.gates.values())ye(e,n,3)&&t.push(n);for(let n of this.l.walls)ye(e,n,3)&&t.push(...this.walls.fragments.get(n.id));return t}floor(e,t=.16,n=.37,r=this.nearby(e)){let i=this.car&&ye(e,this.car,t)&&this.car.y<=e.y+n?this.car.y:-1/0;for(let r of this.decks.at(e)){if(!this.available(r)||!oa(r,e,t))continue;let a=tc(r,e.x,e.z);a<=e.y+n&&a>i&&(i=a)}for(let a of r){if(!ye(e,a,Math.max(t,.34)))continue;let r=a.y+a.h*.5;r<=e.y+n&&r>i&&(i=r)}return i}free(e,t=du,n=fu,r=this.nearby(e)){for(let i of r)if(ye(e,i,t-1e-4)&&e.y<i.y+i.h*.5-.016&&e.y+n>i.y-i.h*.5+.006)return!1;for(let t of this.decks.at(e)){if(!this.available(t)||!oa(t,e,.02))continue;let r=tc(t,e.x,e.z);if(r>e.y+.05&&r-cu(t)<e.y+n)return!1}return!0}move(e,t,n,r,i=du,a=fu,o=!1){let s=Math.max(1,Math.ceil(Math.hypot(t,n)/.18)),c=!1,l=this.nearby(e),u=s>8||this.decks.at(e).some(e=>e.bow);for(let d=0;d<s;d++){if(d>0&&(u||d%8==0)&&(l=this.nearby(e)),u){let l=this.decks.at(e).find(t=>t.bow&&t.rails&&this.available(t)&&oa(t,e)&&Math.abs(tc(t,e.x,e.z)-e.y)<a+1),u=l&&sa(l,e,t/s,n/s,i,a);if(u){let t=u.to,n=this.nearby(t),s=this.floor(t,i*.68,pu,n);if(r&&s>=e.y-pu&&(t.y=s),!(o&&s<e.y-.44)&&this.free(t,i,a,n)){c||=u.hit,Object.assign(e,t);continue}}}for(let d of[`x`,`z`]){let f=(d===`x`?t:n)/s;if(!f)continue;let p={...e};p[d]+=f;let m=u?this.nearby(p):l,h=this.floor(p,i*.68,pu,m);r&&h>=e.y-pu&&(p.y=h),o&&h<e.y-.44||!this.free(p,i,a,m)?c=!0:(e[d]=p[d],e.y=p.y)}}return c}vertical(e,t,n){let r=this.floor(e,du*.68,.08);if(t<=0&&e.y+t*n<=r)return e.y=r,{vy:0,ground:!0};if(t>0){let r=e.y+fu,i=1/0;for(let t of this.decks.at(e)){if(!this.available(t)||!oa(t,e,.06))continue;let n=tc(t,e.x,e.z)-cu(t);n>=r-.01&&(i=Math.min(i,n))}for(let t of this.nearby(e)){let n=t.y-t.h*.5;ye(e,t,.34)&&n>=r-.01&&(i=Math.min(i,n))}if(r+t*n>i)return e.y=i-fu,{vy:0,ground:!1}}return e.y+=t*n,{vy:t,ground:!1}}cast(e,t=1/0,n=!0,r=!0){let i=t;for(let t of this.headframes)i=Math.min(i,Ce(e,t,i));for(let t of this.l.blocks)this.stands(t)&&(i=Math.min(i,Ce(e,t,i)));for(let t of this.gates.values())i=Math.min(i,Ce(e,t,i));if(r&&this.car&&(i=Math.min(i,lu(e,this.car,i))),r)for(let t of this.l.decks)this.available(t)&&(i=Math.min(i,lu(e,t,i)));if(r)for(let t of this.corridors){let n=t.deck;if(!this.available(n))continue;let r=n.riseX/n.w,a=n.riseZ/n.d,o={origin:N(e.origin,0,-uu(e.origin.x-n.x,e.origin.z-n.z,r,a)),dir:N(e.dir,0,-uu(e.dir.x,e.dir.z,r,a))};if(Ce(o,t.bounds,i)!==1/0)for(let e of t.pieces)i=Math.min(i,Ce(o,e,i))}if(n)for(let t of this.walls.cast(e,i))i=Math.min(i,t.t);return i}tornNet(e){this.berthFittings.push(be(`frayed-net`,N(e,-rn.z-.132,rn.y,rn.x-.121),.772,2.889,2.461))}boom(e,t){let n=this.cast(e,t);for(let t of this.berthFittings)n=Math.min(n,Ce(e,t,n));for(let t of this.decks.at(e.origin)){let r=this.members.get(t);if(!r||!t.rails||!this.available(t))continue;if(t.bow){n=Math.min(n,da(e,t,n,!0));continue}let i=t.riseX/t.w,a=t.riseZ/t.d,o={origin:N(e.origin,0,-uu(e.origin.x-t.x,e.origin.z-t.z,i,a)),dir:N(e.dir,0,-uu(e.dir.x,e.dir.z,i,a))};for(let e=0;e<2;e++){let t=r.parts[e];n=Math.min(n,Ce(o,{...t,w:t.w+.164,d:t.d+.164,h:t.h+.143},n))}}for(let t of this.boxes.at(e.origin)){if(!this.stands(t))continue;let r=t.surface===`frame`||t.surface===`skin`;if(!r&&t.surface!==`prop`&&t.surface!==`rail`)continue;let i=r?.31:.16;n=Math.min(n,Ce(e,{...t,w:t.w+i,d:t.d+i,h:t.h+.134},n))}return n}clear(e,t,n=.07){let r=F(e,t)-n;return r<=0||this.cast({origin:e,dir:me(R(e,t))},r)>=r}},hu={up:`KeyW`,left:`KeyA`,down:`KeyS`,right:`KeyD`,sprint:`ShiftLeft`,walk:`KeyC`,jump:`Space`,scan:`KeyQ`,use:`KeyE`,fire:`Mouse0`,aim:`Mouse2`,push:`KeyF`,repair:`KeyR`,journal:`Tab`,pin:`KeyM`,gi:`KeyG`,pause:`Escape`,lookLeft:`ArrowLeft`,lookRight:`ArrowRight`,lookUp:`ArrowUp`,lookDown:`ArrowDown`},gu={up:`向前`,left:`向左`,down:`后退`,right:`向右`,sprint:`冲刺`,walk:`慢行`,jump:`跨越 / 攀爬`,scan:`扫描 / 聚焦`,use:`交互 / 深扫`,fire:`开火 / 蓄压`,aim:`屏息瞄准`,push:`近身推击`,repair:`修复`,journal:`测绘与手记`,pin:`标下脚边`,gi:`全局光照`,pause:`暂停`,lookLeft:`向左看`,lookRight:`向右看`,lookUp:`抬头`,lookDown:`低头`},_u={sprint:10,jump:0,scan:4,use:2,fire:7,aim:6,push:1,repair:12,journal:8,pin:13,gi:15,pause:9},vu=()=>({difficulty:`standard`,response:1,fall:1,cooling:1,deepTime:5,help:!1,map:!1,focusSlow:!1,memo:!0,instructions:!1,quality:`high`,edges:`samples`,adaptive:!0,gi:!0,reflections:!0,haze:!0,bloom:!0,contact:!0,localShadows:!0,grain:!0,depth:!0,blur:!1,chromatic:!1,motion:!0,bob:!0,roll:!0,fov:68,brightness:1,contrast:1,gamma:1,ui:1,text:1,highContrast:!1,subtitles:!0,color:`ice`,trail:!0,sensitivity:1,inverted:!1,deadzone:.16,sticky:!1,stickyShot:!1,swapSticks:!1,language:`zh`,volume:.52,soundscape:.65,music:.68,mono:!1,voices:!1,keys:{...hu},gamepad:{..._u}});function yu(e,t){e.quality=t,t!==`custom`&&(e.gi=!0,e.reflections=t===`high`,e.edges=t===`high`?`samples`:t===`medium`?`contour`:`off`,e.haze=e.contact=e.localShadows=t!==`low`,e.bloom=!0)}function bu(e){e.motion=e.bob=e.roll=e.depth=e.grain=e.blur=e.chromatic=!1,e.fov=78}function xu(e,t=!1){let n=vu();return/iP(?:ad|hone|od)|Android|Mobile/i.test(e)?yu(n,`low`):/Version\/[\d.]+ .*Safari\//.test(e)&&!/(Chrom|CriOS|FxiOS|EdgiOS)/.test(e)&&yu(n,`medium`),t&&bu(n),n}var Su=e=>({rise:e.difficulty===`custom`?e.response:e.difficulty===`quiet`?.75:e.difficulty===`inspect`?1.2:1,fall:e.difficulty===`custom`?e.fall:1,cooling:e.difficulty===`custom`?e.cooling:1,scan:e.difficulty===`custom`?e.deepTime:5,decay:e.difficulty===`quiet`?1.25:e.difficulty===`inspect`?.75:1,locate:e.difficulty===`quiet`?93:e.difficulty===`inspect`?65:75,purge:e.difficulty===`inspect`?88:100,early:e.difficulty===`inspect`,soft:e.difficulty===`quiet`,help:e.help||e.difficulty===`quiet`}),Cu=`bleam-play:field:unmapped_settings_2`,wu={volume:[0,1,.05],soundscape:[0,1,.05],music:[0,1,.05],response:[.5,1.5,.05],fall:[0,2,.1],cooling:[.5,2,.05],deepTime:[2,8,.5],ui:[.8,1.25,.05],text:[.9,1.4,.05],deadzone:[.04,.4,.01],fov:[60,100,1],brightness:[.6,1.6,.05],contrast:[.7,1.4,.05],gamma:[.7,1.35,.05],sensitivity:[.15,3,.05]};function Tu(e){let t=vu();if(!e||typeof e!=`object`)return t;let n=e,r={language:[`zh`,`en`,`ja`],difficulty:[`standard`,`quiet`,`inspect`,`custom`],quality:[`high`,`medium`,`low`,`custom`],edges:[`off`,`contour`,`samples`],color:[`ice`,`amber`,`scarlet`]};for(let e of Object.keys(t)){let i=n[e],a=wu[e];a&&typeof i==`number`&&Number.isFinite(i)&&Object.assign(t,{[e]:H(i,a[0],a[1])}),typeof t[e]==`boolean`&&typeof i==`boolean`&&Object.assign(t,{[e]:i}),typeof i==`string`&&r[e]?.includes(i)&&Object.assign(t,{[e]:i})}if(t.quality===`low`&&(t.localShadows=!1),n.keys&&typeof n.keys==`object`){let e={...n.keys};if(e.walk===void 0){let t=new Set(Object.values(e));e.walk=Array.from(`CVXZBHLTPNYUIOJKASDWEFGRMQ`,e=>`Key`+e).find(e=>!t.has(e))??hu.walk}let r=Object.keys(hu);if(r.every(t=>typeof e[t]==`string`&&/^[A-Za-z0-9]{1,24}$/.test(e[t]))&&new Set(r.map(t=>e[t])).size===r.length)for(let n of r)t.keys[n]=e[n]}if(n.gamepad&&typeof n.gamepad==`object`){let e=n.gamepad,r=Object.keys(hu).filter(t=>t in e);if(Object.keys(_u).every(t=>t in e)&&r.every(t=>Number.isInteger(e[t])&&e[t]>=0&&e[t]<32)&&new Set(r.map(t=>e[t])).size===r.length)for(let n of r)t.gamepad[n]=e[n]}return t}var Eu=.82,ed=11/60,td=()=>({x:0,z:0,sprint:!1,aim:!1,fire:!1,held:!1,focus:!1});function nd(e,t=0){return{pos:{...e},velocity:M(),knock:M(),yaw:t,pitch:0,torso:t,ground:!0,hp:100,pressure:0,vent:0,cool:0,recover:0,fireWait:0,charge:-1,recoil:0,aimed:!1,zoom:0,raise:0,grace:0,buffer:0,flight:0,landing:-10,impact:0,speed:0,fired:-10,lastTier:`tap`,moving:0,sprinting:!1,walk:0,foot:0,space:0,flinch:0,shove:0,repair:0,invincible:0,slow:0}}function rd(e,t){let n=nd(e.origin,e.yaw);e.stage===`cleft`&&(n.pitch=.197);let r=e.stage===`well`||dt(e.stage)?t.effects.splice(0):[];return{...e.stage===`cleft`?{resonance:0}:{},time:0,attention:0,lastNoise:-50,bandTime:-10,scanStart:-10,scanUntil:-10,focus:!1,activeView:[],buffered:0,read:[],collected:[],effects:r,bandwidth:t.selected.includes(`syntax`)?2:+!!r.includes(`permit`),used:[],signalRecords:[],player:n,track:{path:[{...e.origin}],seen:[],pins:[],solved:[],investigated:[],found:[],hits:[]},devices:{},net:[],enemies:[],bullets:[],strikes:[],growth:[],throat:{phase:`sleep`,broken:[],time:0,wait:5,cycle:0,adds:1,warn:!1,lid:!1,awake:0,read:!1,lifted:!1},giant:{t:0,phase:`far`,nodes:[],angry:0,delay:0,foot:0,wave:0,tide:0,coreHits:0,pins:[],advance:0,cooldown:0},next:1,rng:xe(e.key,`sim`),chamber:0,quiet:0,lastCheckpoint:``,tutorial:0,meter:0,erosion:0,strikeCamera:0,lastContact:0,squad:0,savedExit:{},reduced:[],task:[],weather:0}}var id=class{h;opt;range;layout;terrain;vacant;req;s;random;fx=[];notices=[];receipt;bearingTarget;screen;reading=0;travelIntent=0;talkQueue;over;clouds=[];saveRequest=`none`;constructor(e,t,n,r,i){this.h=e,this.opt=t,this.req=r?.req??er(e,n),this.layout=i??Ec(this.req),this.terrain=new mu(this.layout,r?.damage??e.memories[n]);for(let e of this.layout.sites)on(this,e)&&this.terrain.tornNet(e);this.s=r?.state??rd(this.layout,e),n===`deep`&&(this.s.fieldLog??={heard:[],history:[],journal:[]},this.s.pack??=r?{pieces:e.pieces,repairs:e.repairs,sales:{...e.sales}}:{pieces:0,repairs:2,sales:{}});let a=this.layout.story,o=a!==void 0&&dt(n)?e.stories[a]:void 0;if(o?.status===`missed`&&o.epoch<e.runs&&(this.vacant=this.layout.sites.find(e=>e.id===`contact`&&e.value===a)),this.random=new Se(this.s.rng),r&&hi(this),r){let e=this.s.player.lift;e?.mechanical&&e.time>=e.approach&&this.terrain.setCar(e.id,this.s.player.pos),this.terrain.unlocked.clear(),this.terrain.raised.clear();for(let e of r.unlocks)this.terrain.unlocked.add(e);for(let e of r.raised)this.terrain.raised.add(e);this.s.used.includes(`camp-fled`)&&this.terrain.unlocked.add(`camp-fled`)}this.vacant?this.terrain.unlocked.add(`vacant`):this.terrain.unlocked.delete(`vacant`)}get player(){return this.s.player}get p(){return this.player.pos}get book(){return this.s.fieldLog?{...this.h,...this.s.fieldLog}:this.h}get supplies(){return this.s.pack??this.h}get stage(){return this.layout.stage}get now(){return this.s.time}get rules(){return Su(this.opt)}get quiet(){return this.now-this.s.lastNoise>1.5}get dark(){return this.s.quiet>0||this.stage===`waterworks`&&this.s.used.includes(`summon`)&&this.p.y<this.layout.nodes[7].y-9||this.layout.sites.some(e=>e.kind===`dead`&&F(this.p,e)<(this.layout.protocols.includes(`noisy`)?12:26))||this.layout.targets.some(e=>e.kind===`relay`&&this.s.net[e.chain]?.mute>0&&F(this.p,e)<110)}get committed(){return!!this.player.vault||this.player.shove>.5469999999999999}get handsFree(){return!(this.committed||this.over||this.screen||this.player.lift||this.player.trigger!==void 0||this.player.recover>0||this.player.hold)}get scanning(){return this.s.scanUntil>this.now}get armed(){return this.stage!==`dock`&&!this.over}get pressureTier(){let e=this.player.charge;return e>=1.2&&this.player.pressure<=1?`breach`:e>=.6?`pierce`:`tap`}get severity(){let e=this.rules;return Tt(this.s.attention,e.locate,e.purge)}get level(){return wt[this.severity]}noticesAt(e){return this.notices.filter(t=>t.type===e)}link(e,t=4,n={icon:`cut`,label:`接入中断`}){this.notices=this.notices.filter(e=>!e.link),e&&(this.note(e,`alert`,t,n),this.notices.at(-1).link=!0)}note(e,t=`news`,n=4,r){e&&(this.notices=this.notices.filter(t=>t.text!==e),this.notices.push({text:e,type:t,time:n,mark:r}),this.notices.length>6&&this.notices.shift())}once(e,t,n){G(this.book.heard,e)&&this.note(t,`quiet`,6,n)}sound(e,t=this.p,n=1,r){this.fx.push({type:`sound`,at:{...t},power:n,audio:e,caption:r})}burst(e,t,n=1){this.fx.push({type:e,at:{...t},power:n})}open(e){delete this.talkQueue,this.screen=e,this.player.hold=void 0,this.player.charge=-1,delete this.player.trigger,this.s.scanStart=-1}stop(e,t){this.over||(this.over={reason:e,ending:t},this.screen=void 0)}alert(e,t=`act`){if(this.stage===`dock`)return;let n=this.level;e>0&&(t===`scan`&&this.h.selected.includes(`quiet`)&&(e*=.8),this.s.effects.includes(`shadow`)&&this.now<155&&(e*=.55),this.s.quiet>0&&t!==`system`&&(e*=.35),e*=this.rules.rise,t!==`system`&&(this.s.lastNoise=this.now)),this.s.attention=H(this.s.attention+e,0,this.stage===`lesson`?39:100),n!==this.level&&(this.s.bandTime=this.now,this.severity>=3&&n!==`清剿`&&this.sound(`tower-detect`))}wound(e,t,n=!1,r){let i=this.player;this.over||this.stage===`dock`||!n&&i.invincible>0||Math.round(e)<=0||this.s.throat.phase!==`open`&&(i.hold?.type===`exit`&&this.rules.soft&&(this.s.savedExit[i.hold.target]=i.hold.elapsed*.5),i.hold&&this.link(`接入中断 · `+t,2.8),delete i.hold,delete this.talkQueue,i.strikeYaw=r?Math.atan2(r.x,-r.z):i.torso,i.strikeLoad=H(.41+e/46,.46,1.125),i.hp=Math.max(0,i.hp-Math.round(e)),i.invincible=.5,i.flinch=.5,this.sound(`player-hurt`),this.s.strikeCamera=.16,i.hp>0||(this.stage===`lesson`?this.recover():this.s.effects.includes(`rescue`)&&!n?(this.s.effects=this.s.effects.filter(e=>e!==`rescue`),i.hp=45,i.invincible=3,this.note(`灯还亮着 · 应急修复已用`,`chime`)):(this.sound(`player-death`),this.stop(`death`))))}recover(){let e=this.layout,t=this.s.tutorial,n=e.stage===`lesson`?e.nodes[this.s.lastLanding??(t>=6?3:t>=5?2:+(t>=2))]:e.origin;this.reading=0,this.s.player=nd(M(n.x,n.y,n.z)),this.player.invincible=4,this.note(`校准保护 · 已牵回平台`,`quiet`,3)}store(e){(e!==`base`||this.saveRequest===`none`)&&(this.saveRequest=e)}snapshot(){this.s.rng=this.random.state;let e=structuredClone({req:this.req,state:this.s,damage:this.terrain.walls.damage,unlocks:[...this.terrain.unlocked],raised:[...this.terrain.raised]}),t=e.state.player;return t.charge=-1,delete t.trigger,delete t.hold,t.sprinting=!1,t.aimed=!1,t.velocity=M(),t.knock=M(),t.invincible=Math.max(t.invincible,1),e.state.scanStart=-1,e}};function ad(e,t,n,r,i){for(let a of[1,.64])for(let o of[0,.48,-.48,1.24]){let s=ge(n+o+Math.PI*.5),c=[];for(let n of[-1,1]){let o=P(t,s,r*a*n),l=e.terrain.floor(o,.017,.55);if(Math.abs(t.y-l)>.75||(o.y=l+.036,!e.terrain.free(o,.184,i+.06))||(o.y+=i,!e.terrain.clear(N(t,0,.7),o)))break;c.push(o)}if(c.length===2)return c}}function od(e,t,n){t.spool=Math.max(0,(t.spool??0)-n),t.stunned>0||!ba(e,t.chain)?t.posts=void 0:t.spool>0||(t.posts?.some(n=>F(n,t.pos)>7.45||!e.terrain.clear(_a(t),n))&&(t.posts=void 0),t.posts||(t.posts=ad(e,t.pos,t.yaw,2.47,1.34),t.posts||(t.spool=.65)))}function sd(e,t){return t.kind===`shield`&&t.hp>0&&t.posts?.length===2&&t.stunned<=0&&ba(e,t.chain)}function cd(e){let t=[];for(let n of e.s.enemies)sd(e,n)&&n.posts.forEach((e,r)=>{t.push({key:`post-`+n.key+`-`+r,at:e,name:`织盾桩 · 轻射`,shield:n})});for(let n of e.s.strikes)n.type===`web`&&n.eta>-3.8&&n.knots&&n.knots.forEach((e,r)=>{t.push({key:`knot-`+n.id+`-`+r,at:e,name:`丝结 · 轻射`,net:n})});return t}function ld(e,t){if(t.shield){let n=t.shield;n.posts=void 0,n.spool=16,n.stunned=1.2,n.alert=6,e.note(`织盾桩断开 · 共享盾解除 16 秒`,`chime`)}if(t.net){let n=t.net;n.knots=void 0,n.eta=-5,n.caught=!1,e.s.strikes.some(e=>e.caught&&e.eta>-3.8)||(e.player.slow=0),e.note(`丝结断开`,`chime`)}e.sound(`tower-break`,t.at,.51),e.burst(`arc`,t.at,.86)}function ud(e,t,n,r,i,a,o,s){let c={id:e.s.next++,type:t,from:{...n},center:{...r},radius:i,eta:a,span:a,power:o,caster:s};if(t===`arm`&&(c.armSide=n.x+r.x<0?-1:1),!(t===`web`&&(c.knots=function(e,t){return ad(e,t.center,z(t.from,t.center),t.radius*.85,.71)}(e,c),!c.knots)))return e.s.strikes.push(c),t===`warning`||I(e.p,r)<90&&(e.sound(t===`beam`||t===`arm`?`boss-sweep`:t===`web`?`tower-detect`:`boss-stomp`,r,.5),e.opt.subtitles&&e.note(t===`beam`?`重力束 · 离开扫线`:t===`arm`?`横扫 · 越过扫线`:t===`web`?`缚网 · 远离网心`:t===`steam`?`高温排气`:`重压 · 移出投影`,`alert`,a)),c}function dd(e,t,n,r,i=21,a){let o=ga(t.kind),s=N(t.pos,0,o*.66),c=st(t.kind)?lt(t,n,o):void 0,l=s;if(c){if(!e.terrain.clear(s,c.wrist,0)||!e.terrain.clear(c.wrist,c.origin,0)){e.burst(`spark`,s,.38),e.sound(`enemy-shoot`,t.pos,.33);return}I(t.pos,n)>I(t.pos,c.origin)+.139&&(l=c.origin)}let u=me(R(l,n));e.s.bullets.push({key:e.s.next++,pos:l,vel:M(u.x*i,u.y*i,u.z*i),life:3.8,damage:r,enemy:a,web:t.kind===`weaver`,owner:t.key}),e.sound(`enemy-shoot`,t.pos,.54),e.burst(`spark`,l,.4)}var fd=1.164,pd=.999,md=e=>e.type===`beam`&&e.caster!==void 0;function hd(e,t){if(!md(t))return t;let n=N(t.from,0,fd),r=N(t.center,0,pd),i=F(n,r);if(i<.001)return t;let a={origin:n,dir:me(R(n,r))},o=e.terrain.cast(a,i);if(o>=i-.001)return t;let s=P(n,a.dir,o);return{...t,center:N(s,0,-.999)}}function gd(e,t,n){return Math.abs(t.center.y-n.y)>=3.4||_d(t,n)>=t.radius?!1:!md(t)||e.terrain.clear(N(t.from,0,1.164),N(n,0,.999),.01)}function _d(e,t){if(![`arm`,`beam`,`slash`].includes(e.type))return I(t,e.center);let n=e.center.x-e.from.x,r=e.center.z-e.from.z,i=H(((t.x-e.from.x)*n+(t.z-e.from.z)*r)/(n*n+r*r||1));return Math.hypot(t.x-e.from.x-n*i,t.z-e.from.z-r*i)}var vd=.119,yd=(e,t=e.eta)=>L(e.from,e.center,U(.5-t/(e.span*2*vd)));function bd(e,t,n){let r=t.span*vd;if(t.eta>r||t.eta+n<-r)return;let i={...t,from:yd(t,t.eta+n),center:yd(t)},a=t.hitKeys??=[];!a.includes(-1)&&e.p.y-t.center.y<=.67&&e.p.y>t.center.y-3.4&&_d(i,e.p)<t.radius&&(a.push(-1),e.wound(t.power,`结构冲击`,!1,R(t.from,t.center)));for(let n of e.s.enemies)a.includes(n.key)||Math.abs(n.pos.y-t.center.y)>=3||_d(i,n.pos)>=t.radius||(a.push(n.key),n.stunned=1.7,n.hp--);t.eta<=0&&t.eta+n>0&&F(e.p,i.center)<85&&(e.burst(`slam`,i.center,1.21),e.s.strikeCamera=Math.max(e.s.strikeCamera,.34),e.sound(`boss-stomp`,i.center,.73))}function xd(e,t){let n=e.s;for(let r of n.strikes){if(r.eta-=t,r.type===`arm`){bd(e,r,t);continue}if(r.eta>0||r.eta+t<=0)continue;if(r.caster!==void 0&&!n.enemies.some(e=>e.key===r.caster&&e.hp>0&&e.stunned<=0)){r.eta=-5,r.knots=void 0;continue}if(r.type===`warning`){if(r.reinforcement&&e.stage===`well`&&ya(n.devices.belly)){let t=eo(e,r.reinforcement,r.center,2,!0);t&&(t.alert=7,t.goal={...e.p},e.burst(`arc`,r.center,.76),e.sound(`door`,r.center,.58))}continue}let i=hd(e,r);if(i!==r&&(r.center=i.center,e.burst(`spark`,N(r.center,0,pd),.88)),gd(e,r,e.p)){if(r.type===`web`&&(r.caught=!0,e.player.slow=3.8),r.type===`pulse`||r.type===`quake`||r.type===`blast`){let t=me(R(r.from,e.p));e.player.knock=M(t.x*11,1.8,t.z*11)}e.wound(r.power,r.type===`web`?`束缚丝`:`结构冲击`,!1,R(r.from,e.p))}F(e.p,r.center)<85&&(e.burst(r.type===`web`?`arc`:`slam`,r.center,Math.min(2.3,r.radius*.36)),r.type!==`web`&&(n.strikeCamera=Math.max(n.strikeCamera,.34)));for(let t of n.enemies)t.key!==r.caster&&Math.abs(t.pos.y-r.center.y)<3&&gd(e,r,t.pos)&&(t.stunned=1.7,t.hp-=r.type===`web`?0:1)}n.strikes=n.strikes.filter(e=>e.eta>(e.caught?-3.8:-.45));for(let r of n.bullets){r.life-=t;let i=r.pos,a=P(r.pos,r.vel,t),o=me(r.vel),s=F(i,a),c=e.terrain.cast({origin:i,dir:o},s+.001),l=!1;if(r.enemy===void 0)for(let t of[.43,.96,1.51]){let n=N(e.p,0,t);if(!(we({origin:i,dir:o},n,.39)>Math.min(c,s))){e.wound(r.damage,`压制射击`,!1,r.vel),r.web&&(e.player.slow=3.4),l=!0;break}}else{let e=n.enemies.find(e=>e.key===r.enemy);e&&we({origin:i,dir:o},_a(e),Math.max(.53,ga(e.kind)*.4))<=Math.min(c,s)&&(--e.hp,e.strikeYaw=Math.atan2(r.vel.x,-r.vel.z),e.hurt=.18,e.alert=3,l=!0)}r.pos=a,(l||c<=s)&&(e.burst(`spark`,i,.25),r.life=0)}n.bullets=n.bullets.filter(e=>e.life>0)}function Sd(e,t){return t.kind===`sentinel`||t.kind===`hunter`?t.stunned<=0:t.chain<0||!ba(e,t.chain)?!1:t.kind===`shield`?sd(e,t):t.kind===`heavy`||e.s.enemies.some(n=>sd(e,n)&&n.chain===t.chain&&F(n.pos,t.pos)<11&&e.terrain.clear(_a(n),_a(t)))}function Cd(e,t,n,r,i){let a=Sd(e,t),o=Math.cos(z(t.pos,r)-t.yaw)<-.2,s=t.kind===`sentinel`||t.kind===`hunter`,c=i.y>t.pos.y+ga(t.kind)*.81;t.kind===`sentinel`?n===`breach`&&(!a||o||c)?(t.stunned=13,t.flee=12,t.alert=0,t.wind=0,e.note(`执行体退回授权区`,`quiet`,4,{icon:`alert`,label:vt.sentinel,then:`exit`})):(e.note(`上位安全警卫 · 无法注销。断网后脱离`,`alert`,4,{icon:`lock`,label:vt.sentinel,then:`cut`}),e.burst(`arc`,i)):a&&!o&&(n===`tap`||n===`pierce`&&!c)?(e.sound(`hit-enemy`,i,.6),e.burst(`arc`,i,.75),e.once(`shielded`,s?`偏转场 · 瞄准头部授权缝`:`正面护盾 · 切电或绕到背后`)):(t.hp-=n===`tap`?1:n===`pierce`?2:5,t.strikeYaw=z(r,t.pos),t.hurt=.22,t.stunned=n===`tap`?.38:1.5,t.wind=t.signal=0,t.wait=1,t.alert=7,t.goal={...e.p},e.sound(`hit-enemy`,i),e.burst(`spark`,i,.7),t.hp>0&&t.kind!==`heavy`&&!s&&(t.flee=2.2),t.kind===`repair`&&t.repairId&&(e.s.devices[t.repairId].repair=0,Sl(e,t,n)))}function wd(e){let t=e.player;!e.handsFree||t.shove>0||!e.armed||t.charge>=0||(t.shove=Eu,e.alert(1))}function Td(e){let t=e.player,n=!1;for(let r of e.s.enemies){let i=F(e.p,r.pos),a=i<.02?t.torso:z(e.p,r.pos);if(r.hp<=0||i>2.65||Math.cos(a-t.torso)<.34||!e.terrain.clear(N(e.p,0,1.26),_a(r)))continue;n=!0;let o=15.625*(r.kind===`heavy`||r.kind===`matriarch`?.32:r.kind===`hunter`||r.kind===`sentinel`?.58:1)*H(2.21-i*.78,.36,1);r.impulse=P(M(),ge(a),o),r.strikeYaw=a,r.stunned=1.45,r.signal=r.wind=0,r.wait=.9,r.hurt=.22,e.burst(`spark`,P(_a(r),ge(a),-Ea(r.kind)),.42),r.repairId&&(e.s.devices[r.repairId].repair=0)}e.sound(n?`hit-enemy`:`enemy-melee`,e.p,n?.79:.23),n&&(e.s.strikeCamera=Math.max(e.s.strikeCamera,.142))}function Ed(e,t,n){let r=t.impulse,i=Math.exp(-7.99*n),a=(1-i)/7.99,o={...t.pos},s=e.terrain.move(t.pos,r.x*a,r.z*a,!0,Ea(t.kind),ga(t.kind)*.91,!0);t.distance+=I(o,t.pos),r.x*=i,r.z*=i,(s||Math.hypot(r.x,r.z)<.28)&&delete t.impulse}function ef(e,t,n,r,i,a=0){let o=I(t.pos,n);if(o<.25)return;let s=t.kind===`heavy`||t.kind===`matriarch`,c=s?.6:.34,l=ga(t.kind)*.91;a===0&&(ft(e.stage)||e.stage===`cleft`)&&(o>12&&(n=ll(e,t.pos,n)),n=ul(e,t,n,c,l));let u=z(t.pos,n)+a;t.yaw+=B(u-t.yaw)*Math.min(1,i*(s?4:10));let d=r*i,f=t.key%2==0?-1:1;for(let n of[0,.5,-.5,1.2,-1.2,1.56,-1.56]){let r=ge(u+n*f),i=N(t.pos,r.x*.7,0,r.z*.7),a=e.terrain.floor(i,c*.65,.49);if(Math.abs(t.pos.y-a)>.48||(i.y=a,!e.terrain.free(i,c,l)))continue;let o={...t.pos};e.terrain.move(t.pos,r.x*d,r.z*d,!0,c,l,!0),t.distance+=I(o,t.pos);return}}function tf(e,t,n){let r=e.layout.targets.find(e=>e.id===t.repairId);if(!r){t.hp=0;return}let i=e.s.devices[r.id];i.hp>0||e.s.net[r.chain].mute>0?t.hp=0:!xa(e,r.chain)||!ya(va(e,r.chain,`tower`))?(t.state=`wait`,i.repair=0):I(t.pos,r)>2.4?(t.state=`chase`,ef(e,t,r,2.6,n)):(t.state=`repair`,t.yaw=z(t.pos,r),i.repair+=n*(e.layout.protocols.includes(`redline`)?1.4:1),i.repair>=15&&(so(e,r),t.hp=0))}function nf(e,t,n){let r=e.layout.targets.find(n=>n.chain===t.chain&&(n.kind===`relay`||n.kind===`spawner`)&&ya(e.s.devices[n.id]));t.state=`retreat`,t.wind=0,r&&xa(e,t.chain)&&!ha(t.kind)?ef(e,t,r,3,n):ef(e,t,e.p,3.4,n,Math.PI)}function rf(e,t){if(t.kind===`repair`||t.kind===`sentinel`||t.kind===`hunter`)return;let n=28,r;for(let i of e.s.enemies){if(i.hp<=0||ha(t.kind)===ha(i.kind)||i.kind===`sentinel`)continue;let a=F(t.pos,i.pos);a<n&&e.terrain.clear(_a(t),_a(i))&&(n=a,r=i)}return r}function af(e,t,n){if(t.kind!==`guard`||I(t.pos,n)<5)return;let r=z(t.pos,n),i=t.key%2==0?1:-1,a=_a(t);for(let o of[1.55,3.2,5.1])for(let s of[1,-1]){let c=ge(r+i*s*1.72),l=P(t.pos,c,o);if(l.y=e.terrain.floor(l,.28,.48),!Number.isFinite(l.y)||Math.abs(l.y-t.pos.y)>.4||!e.terrain.free(l,.36,1.76))continue;let u=N(l,0,1.03);if(e.terrain.clear(a,u)&&!e.terrain.clear(u,n)){t.peek={...t.pos},t.cover=l,t.duck=1.6+o*.25;return}}}function of(e,t,n,r){if(!t.peek||!t.cover||!t.duck)return!1;t.duck-=r;let i=e.terrain.clear(N(t.cover,0,1.03),n);if(t.duck<=-1.46||i||I(n,t.pos)<4||t.duck<.02&&I(t.peek,t.pos)<.4)return t.duck=0,delete t.peek,delete t.cover,!1;t.state=`cover`;let a=t.duck>0?t.cover:t.peek,o=t.yaw;return I(a,t.pos)>.28&&ef(e,t,a,3.65,r),t.yaw=o+B(z(t.pos,n)-o)*Math.min(1,r*8.5),!0}function sf(e,t,n){if(!t.beat)return;let r=t.waypoint??0,i=t.beat[r];t.watch&&t.watch>0?(t.watch-=n,t.yaw+=B(z(t.pos,i)-t.yaw)*Math.min(1,n*1.45)):I(t.pos,i)<.63?(t.waypoint=(r+1)%t.beat.length,t.watch=t.kind===`courier`?.75:1.8):ef(e,t,i,t.kind===`courier`?2.85:1.62,n)}function cf(e,t,n,r,i,a){if(!i||e.rules.soft||t.kind!==`guard`&&t.kind!==`heavy`||!e.player.ground||r<6)return n;let o=e.player.velocity,s=Math.hypot(o.x,o.z);if(s<2)return n;let c=me(R(t.pos,n)),l=o.x*c.z-o.z*c.x;if(Math.abs(l)<1)return n;let u=t.kind===`heavy`?15:21,d=a+r/u;for(let e=0;e<3;e++){let e=N(n,o.x*d,0,o.z*d);d=a+F(lt({...t,yaw:z(t.pos,e)},e,ga(t.kind)).origin,e)/u}d=Math.min(d,17/s);let f=N(n,o.x*d,0,o.z*d);return e.terrain.clear(_a(t),f)?f:n}function lf(e,t,n,r){let i=xa(e,t.chain),a=e.s.net[t.chain],o=t.kind===`courier`,s=t.kind===`sentinel`||t.kind===`hunter`,c=et(t.kind),l=t.kind===`heavy`||t.kind===`matriarch`,u=e.layout.theme===`hive`?rf(e,t):void 0,d=F(t.pos,e.p),f=u&&(r||d>9||F(t.pos,u.pos)<d*.75)?u:void 0,p=f?_a(f):N(e.p,0,1),m=f?f.pos:e.p,h=F(t.pos,m),g=t.kind===`cleaner`&&t.beat&&t.alert<=0,_=g?i?12:8:i?32:21,v=r||e.s.throat.phase===`open`||e.player.lift&&e.stage===`well`,y=t.alert>0||!t.beat||h<5.25||Math.cos(z(t.pos,m)-t.yaw)>.1,b=(!!f||!v&&y)&&h<(s?53:l?44:_+Math.min(12,e.s.attention*.14))&&di(e,_a(t),p);if(i&&a.memory>0&&a.seen&&d<68&&!v&&!e.dark&&(t.goal={...a.seen},t.alert=Math.max(t.alert,3)),b?(t.alert=6,t.goal={...m},!f&&!v&&(e.s.observed=e.now)):(!v&&!e.quiet&&d<(e.dark?10:e.severity>=3?48:23)||g&&!v&&!e.quiet&&d<13&&e.s.enemies.some(n=>n!==t&&n.kind===`cleaner`&&n.hp>0&&n.chain===t.chain&&I(n.pos,t.pos)<3&&F(n.pos,e.p)<10&&e.terrain.clear(_a(n),_a(t))))&&(t.alert=3,t.goal={...e.p}),r&&!f){t.alert=0,t.wind=0,t.state=`idle`;return}if(t.wind>0&&t.aim){if(t.wind=Math.max(0,t.wind-n),t.wind>0)return;t.released=e.now;let r=t.enemy===void 0?void 0:e.s.enemies.find(e=>e.key===t.enemy&&e.hp>0),a=t.aim,o=N(a,0,-1);if(c){let n=r?.pos??e.p,i=(t.enemy===void 0||!!r)&&at(t,n)&&e.terrain.clear(_a(t),N(n,0,.774));i&&(r?--r.hp:v||e.wound(10,vt[t.kind],!1,R(t.pos,e.p))),e.sound(`enemy-melee`,t.pos,i?1:.3)}else if(t.kind===`weaver`&&t.enemy===void 0)ud(e,`web`,_a(t),o,2.4,1.25,7,t.key);else if(s&&t.enemy===void 0){let n=P(o,ge(t.yaw),4);ud(e,`beam`,t.pos,n,1.65,1.65,29,t.key)}else dd(e,t,a,l?26:13,l?15:21,t.enemy);t.state=`chase`,t.wait=(c?2.5:l?4.6:s?6.8:3.2)+e.random.range(0,.75),!i&&!ha(t.kind)&&(t.wait+=.8),t.enemy===void 0&&af(e,t,a);return}if(of(e,t,p,n))return;if(t.flee>0){nf(e,t,n);return}if(t.alert<=0){if(t.state=`idle`,t.signal=0,t.beat&&sf(e,t,n),ha(t.kind)){let r=e.layout.targets.find(e=>e.kind===`power`&&e.chain===0);r&&I(r,t.pos)>4?ef(e,t,r,1.25,n):r&&ya(va(e,0,`cable`))&&(va(e,0,`cable`).disabled=8)}return}let x=t.escort===void 0?void 0:e.s.enemies.find(e=>e.key===t.escort&&e.hp>0&&e.kind===`hunter`&&i);if(!b){if(x&&x.alert>0){t.state=`search`,t.signal=0;let r=I(t.pos,x.pos),i=t.kind===`shield`?2.8:5.3;r>i?ef(e,t,x.pos,H(6.75+(r-i)*.24,2,7.52),n):t.yaw+=B(x.yaw-t.yaw)*Math.min(1,n*4);return}t.state=`search`,t.signal=0,t.kind===`hunter`&&t.goal&&I(t.pos,t.goal)<=1.55&&(t.alert=Math.min(t.alert,4.5),t.yaw+=n*1.3),t.goal&&F(t.pos,t.goal)>1.55&&ef(e,t,t.goal,c?4.7:s?6.75:t.kind===`courier`?4.15:2.9,n)}else if((o||t.kind===`guard`)&&!f&&t.signal>=0&&(!i||a.memory<1))t.state=`call`,t.signal+=n,o&&h<12&&ef(e,t,m,2.7,n,Math.PI),t.signal>(i?1.5:3)&&(co(e,t,e.p),t.signal=-1,o&&(t.flee=4.8),e.sound(`tower-detect`,t.pos,.55));else if(t.kind===`shield`){t.yaw+=B(z(t.pos,m)-t.yaw)*Math.min(1,n*3.2);let r=x??e.s.enemies.find(e=>e.kind===`heavy`&&e.chain===t.chain);r&&I(t.pos,r.pos)>4.8&&ef(e,t,r.pos,2.5,n),t.state=`cover`}else if(t.state=`chase`,h<(c?1.78:l?37:s?31:27)&&t.wait<=0)t.state=`strike`,t.wind=tt(t.kind),t.yaw=z(t.pos,m),t.aim={...f?p:cf(e,t,p,h,i,t.wind)},t.yaw=z(t.pos,t.aim),t.enemy=f?.key,!f&&t.kind!==`cleaner`&&e.sound(`gbe-charge`,t.pos,.23);else if(h>(c?1.4:l?16:10)){let r=i&&h>6&&h<20?t.key%2==0?.44:-.44:0;ef(e,t,m,c?5.35:l?1.25:s?4.35:2.6,n,r)}else!c&&h<7?ef(e,t,m,2.1,n,Math.PI):t.yaw+=B(z(t.pos,m)-t.yaw)*n*6}function uf(e,t,n){if(t.state===`dormant`||t.wind>0)return;let r=0,i=0,a=df(t);for(let n of e.s.enemies){if(n===t||n.hp<=0||Math.abs(n.pos.y-t.pos.y)>1.3)continue;let e=I(t.pos,n.pos),o=a+df(n);if(e>=o)continue;if(e<.001){r+=n.key<t.key?1:-1;continue}let s=(1-e/o)/e;r+=(t.pos.x-n.pos.x)*s,i+=(t.pos.z-n.pos.z)*s}let o=Math.hypot(r,i);if(o<.022)return;let s=Math.min(.078,n*4.1)*Math.min(1,o)/o,c={...t.pos};e.terrain.move(t.pos,r*s,i*s,!0,Math.min(.6,a*.7),ga(t.kind)*.91,!0),t.distance+=I(t.pos,c)}function df(e){return e.kind===`matriarch`?2.25:e.kind===`weaver`?1.63:e.kind===`heavy`?1.05:e.kind===`cleaner`?.51:e.kind===`shield`||e.kind===`repair`?.767:.441}function ff(e,t){if(t.kind===`repair`&&t.repairId){let n=e.s.devices[t.repairId];n&&(n.repair=0)}if(t.kind===`guard`||t.kind===`heavy`)for(let n of e.s.enemies)n.chain===t.chain&&n.kind===`courier`&&(n.flee=4);F(e.p,t.pos)<95&&(e.burst(`death`,_a(t),1),e.sound(`enemy-die`,t.pos,.55))}function pf(e,t){let n=e.s,r=lo(e),i=e.layout.theme===`hive`?e.layout.nodes[12]:void 0,a=i&&F(e.p,i)<224?i:void 0;for(let i of n.enemies)if(!(i.hp<=0)){i.phase+=t;for(let e of[`wait`,`hurt`,`stunned`,`flee`,`alert`])i[e]=Math.max(0,i[e]-t);if(i.impulse&&Ed(e,i,t),i.kind===`hunter`&&i.alert>6&&!xa(e,i.chain)&&(i.alert=5,delete i.goal),i.escort!==void 0){let t=n.enemies.find(e=>e.key===i.escort&&e.kind===`hunter`&&e.hp>0&&e.chain===i.chain);!t||!xa(e,i.chain)?(delete i.escort,delete i.goal,i.alert=0):t.alert>0&&(i.alert=Math.max(t.alert,i.alert))}ha(i.kind)&&i.kind!==`matriarch`&&((i.carried?n.giant.phase===`kneel`||n.giant.phase===`far`:!n.enemies.some(e=>e.hp>0&&e.kind===`matriarch`))||i.withdrawBy!==void 0)?(i.withdrawBy??=e.now+18,i.flee=i.withdrawBy-e.now,i.flee<=0?i.hp=0:i.stunned<=0&&nf(e,i,t)):F(e.p,i.pos)>145&&i.kind!==`repair`&&!((i.kind===`hunter`||i.escort!==void 0)&&i.alert>0)&&!(a&&F(a,i.pos)<42)||(i.kind===`shield`&&od(e,i,t),i.stunned>0?(i.state=`wait`,i.wind=0):i.kind===`repair`?tf(e,i,t):(i.kind===`heavy`||i.kind===`shield`)&&!ba(e,i.chain)?(i.state=`dormant`,i.wind=0):i.kind===`sentinel`&&(e.dark||!xa(e,i.chain))?(i.state=`wait`,i.wind=0):(lf(e,i,t,r),!r&&I(e.p,i.pos)<68&&uf(e,i,t)))}for(let t of n.enemies)t.hp<=0&&ff(e,t);n.enemies=n.enemies.filter(e=>e.hp>0)}function mf(e,t){let n=t-e.start,r=e.duration*.5,i=H(Math.abs(n-r-e.stop*.5)-e.stop*.5,0,r),a=Math.min(5,r),o=i<a?i*i/(2*a):i-a*.5,s=.5+(n<r?-1:1)*.5*o/(r-a*.5),c=L(e.a,e.b,s);return c.y-=284*(1-U((n+15)/15)*U((e.duration+e.stop-n)/14)),{at:c,portion:s,step:s*48}}function hf(e){let t=e.layout.route,n=e.s.giant;t&&e.stage!==`deep`&&!e.h.heard.includes(`crossing-`+e.stage)&&(n.t=t.start+t.duration*.5-(e.layout.protocols.includes(`arrival`)?20:31),n.phase=`passing`,n.foot=Math.floor(mf(t,n.t).step))}var gf={walker:13,patrol:32,husk:53};function _f(e,t){return e.phase===`kneel`?U((e.advance-gf[t.type])/6.5):0}function vf(e){return!e.duel&&!e.tide&&e.nodes.length<3&&(e.phase===`passing`||e.phase===`stopped`||e.phase===`leaving`)}function yf(e,t){let n=e.s.giant,r=e.layout.route,i=e.s.fieldLog?.heard??e.h.heard;!vf(n)||i.includes(`crossing-`+e.stage)||e.now<8||e.player.lift||e.player.aimed||e.range?.active||F(e.p,t)>145||Math.abs(B(z(e.p,t)-e.player.yaw))>.404||e.terrain.clear(N(e.p,0,1.55),N(t,0,24,5))&&(G(i,`crossing-`+e.stage),e.s.activeView.includes(`itinerary`)||e.once(`track-`+r.type,`Q 扫描巨像的路线和节点`,{icon:`giant`,then:`scan`}),e.sound(`boss-roar`,t,.46))}var bf={walker:`阴影躲避监视 · 白梯登台 · 击中进气栅会喷出热尘`,patrol:`躲开扫线 · 穿射三条下载脊可切断增援`,husk:`轻射丝结脱身 · 穿射三座孵化舱阻断猎团`};function xf(e){let t=e.layout.route,n=e.s.giant;if(!t||!vf(n)||!e.scanning||!e.s.activeView.includes(`itinerary`))return;let r=t.start+t.duration*.5,i=r+t.stop,a=n.t>=r,o=n.t>=i,s=Math.ceil((o?i+t.duration*.5:a?i:r)-n.t);return{at:o?mf(t,n.t).at:t.perch,seconds:s,leaving:o,departure:a,name:(o?`下潜`:a?`离港`:`靠港`)+`  `+s+` s`}}function Sf(e,t,n,r){let i=e*.5+n*.523+(t>0?.5:0),a=i-Math.floor(i),o=U((a-.62)/.38),s=Math.sin(Math.PI*o);return{dx:(o-a+.31)*2*r/48,clearance:s}}function Cf(e,t){let n=e.layout.route,r=e.s.giant;if(!n||n.type!==`patrol`||!vf(r)||t.y<n.perch.y-3)return;let i=r.t-n.start-n.duration*.5;return{eye:N(t,0,27.65,9.61),slope:Math.sin(i*.63-.756)*.583,near:13,far:71,half:1.65}}function wf(e,t){let n=Cf(e,t);if(!n||e.dark||lo(e))return!1;let{eye:r,slope:i,near:a,far:o,half:s}=n,c=N(e.p,0,1.17),l=c.z-r.z;return l>=a&&l<=o&&Math.abs(c.y-t.y)<7&&Math.abs(c.x-r.x-l*i)<s&&e.terrain.clear(r,c)}function Tf(e,t){let n=e.s.giant;for(let t of e.s.net)t.offline<=0&&xa(e,t.id)&&(t.surge=Math.max(t.surge,5));if(e.now-(n.lastSweep??-10)<4.5||!wf(e,t))return;let r=!1;for(let t of e.s.net)t.offline<=0&&xa(e,t.id)&&(r=!0,t.seen={...e.p},t.memory=Math.max(t.memory,12));r&&(n.lastSweep=e.now,e.sound(`tower-detect`,t,.92),e.alert(9,`system`),e.note(`巡猎者扫线 · 位置已上传`,`alert`,3,{icon:`scan`,label:`位置已上传`,then:`alert`}))}function Ef(e,t){return t<0?ya(e.s.devices.nest):xa(e,t)&&e.s.net[t].offline<=0}function ep(e,t,n){return F(e.p,n)>1.83&&!e.s.enemies.some(e=>I(e.pos,n)<1.57&&Math.abs(e.pos.y-n.y)<3)&&Math.abs(e.terrain.floor(n)-n.y)<.25&&e.terrain.free(n,Ea(t),ga(t))}function tp(e,t,n){let r=e.s.giant;if(r.wave>=(r.angry>0?3:1)||r.nextDrop!==void 0&&e.now<r.nextDrop)return;let i=n?-1:e.s.net.find(t=>Ef(e,t.id))?.id;if(i===void 0||!Ef(e,i)||e.s.enemies.length>=wa(e))return;let a=n?[`weaver`,`scout`]:[`guard`,`shield`],o=[0,2,1].filter(e=>!r.nodes.includes(e)),s=e.layout.nodes[7],c=2-Ta(e),l=0;for(let n of o){if(l>=c||l>=a.length||e.s.enemies.length+l>=wa(e))break;let r=n===0?-1:1,o=a[l],u=N(t,(n-1)*11,15+Math.abs(n-1)*5,9.1);for(let[t,a]of[[4.62,-10.5],[5.24,-6],[3.6,-13],[2.46,-9]]){let c=N(s,t*r,0,a);if(!ep(e,o,c)||e.s.strikes.some(e=>e.drop&&F(e.center,c)<3.5)||!e.terrain.clear(u,N(c,0,1.02)))continue;let d=ud(e,`warning`,u,c,1.57,2.86+.47*l,0);d.drop={kind:o,port:n,chain:i},l++;break}}r.nextDrop=e.now+(l?11:1.4),l&&(r.wave++,e.sound(n?`enemy-melee`:`spawner-alarm`,N(t,0,15,5),.85,n?`卵膜开裂`:`投放缆绷紧`),e.note(n?`投下卵鞘 · 破坏亮起的孵化舱`:`小队下降 · 穿射相连的下载脊`,`alert`,3.25,n?{icon:`nest`,label:`孵化舱`,then:`pierce`}:{icon:`link`,label:`下载脊`,then:`pierce`}))}function np(e){let t=U((H(1-e.eta/e.span)-.082)/.796),n=L(e.from,e.center,t),r=Math.sin(t*Math.PI);return n.x+=((e.drop?.port??1)-1)*3.76*r,n.y+=2.22*r-1.54*(1-t),n}function rp(e){let t=e.s.giant;for(let n of e.s.strikes)if(n.drop&&n.eta>0&&(t.nodes.includes(n.drop.port)||!Ef(e,n.drop.chain)||!vf(t))){let t=np(n);n.eta=-5,e.sound(`tower-break`,t,.38,`接驳缆断裂`),e.burst(`arc`,t,1.25)}}function ip(e,t,n){let r=e.s.giant,i=e.layout.route.type===`husk`;if(vf(r)){I(t,e.p)<96&&!lo(e)&&(i||Tf(e,t),r.phase===`stopped`&&!e.dark&&Math.abs(t.y-e.p.y)<14&&tp(e,t,i)),rp(e);for(let t of e.s.strikes){if(!t.drop||t.eta<=0||t.eta>n)continue;let{kind:r,chain:i}=t.drop,a=ep(e,r,t.center)?eo(e,r,t.center,i):void 0;if(!a){e.burst(`spark`,t.center,.76);continue}a.stunned=.42,i<0&&(a.carried=!0);let o=e.s.net[i];o?.seen&&o.memory>0&&(a.goal={...o.seen},a.alert=9),e.burst(`dust`,t.center,1.37),e.sound(`spawner-wave`,t.center,.64)}}}var ap=e=>!!e.s.giant.duel&&e.s.giant.advance>=(e.s.giant.arrival??0),op=e=>e.layout.sites.filter(e=>e.kind===`station`),sp=(e,t)=>I(e.p,t)<2.7&&Math.abs(e.p.y-t.y)<1.32;function cp(e,t){let n=e.s.giant.duel;return t.kind===`summon`?!e.s.used.includes(`summon`)&&(!n||n.stage===`vault`&&n.marks.length===2):!n||!ap(e)||n.marks.includes(t.value)?!1:n.stage===`waterworks`?t.value!==2||n.marks.length===2:n.stage===`spine`||n.stage===`vault`}function lp(e,t){let n=e.s.giant,r=e.layout.route,i=n.duel;if(!r||!cs(e.stage)||!cp(e,t))return;if(i){i.stage===`waterworks`&&t.kind===`station`&&sp(e,t)&&(dp(e,i,t.value,t),e.sound(`door`,t)),i.stage===`vault`&&t.kind===`summon`&&i.marks.length===2&&dp(e,i,2,t);return}if(t.kind!==`summon`)return;if(n.phase===`kneel`){e.note(`巨像沉降中 · 等它离开`,`quiet`,4,{icon:`giant`,label:`沉降`,then:`wait`});return}let a=mf(r,n.t).at;n.approach=a.y<r.perch.y-220?N(r.perch,0,-151,-4):a,n.arrival=H(F(n.approach,r.perch)/14,1.6,18),n.t=r.start+r.duration*.5,n.phase=`stopped`,n.advance=n.angry=n.wave=n.delay=0,n.duel={stage:e.stage,elapsed:0,wait:4.6,cycle:0,marks:[]},rp(e),e.sound(`boss-wake`,t),e.burst(`arc`,t,1.2),e.note(ss[e.stage].brief,`news`,7,{icon:`giant`,label:ss[e.stage].call,then:`link`})}function up(e,t){let n=e.s,r=n.giant,i=r.duel,a=e.layout.route;if(delete r.duel,delete r.approach,delete r.arrival,r.t=a.start+a.duration*.5+a.stop,r.advance=r.wave=r.angry=r.delay=0,r.cooldown=5,n.strikes=n.strikes.filter(e=>!e.duel),!t){if(r.phase=`leaving`,i.minion!==void 0){let t=n.enemies.find(e=>e.key===i.minion);t&&(t.withdrawBy=e.now+6)}e.note(`超出接驳范围 · 巨像已离开，可再次呼叫`,`quiet`,4,{icon:`giant`,label:`超出接驳范围`,then:`signal`});return}r.phase=`kneel`,r.nodes=[0,1,2],G(n.used,`summon`),G(n.task,`giant`);let o=()=>{for(let t of e.layout.targets)if(t.kind===`spawner`){let e=n.devices[t.id];e.queue=0,delete e.dispatch,delete e.order}};switch(i.stage){case`waterworks`:break;case`kiln`:for(let t of n.growth)t.action===`extend`&&t.phase!==`dead`&&(t.phase=`complete`,t.timer=0,t.halt=0,e.terrain.raised.add(t.id));G(n.task,`build`);break;case`spine`:for(let t of e.layout.targets)t.kind===`power`&&oo(e,t,`breach`);o();break;case`vault`:for(let e of n.net)e.offline=Math.max(180,e.offline),e.surge=0;for(let t of e.layout.targets)G(n.track.found,t.id);o();break;case`rookery`:{let t=e.layout.targets.find(e=>e.kind===`nest`);t&&(oo(e,t,`breach`),n.devices[t.id].queue=0);break}case`deep`:e.supplies.repairs=2,e.alert(-100)}let s=ss[i.stage];e.sound(`boss-defeat`),e.alert(-24),e.burst(`break`,N(a.perch,0,12,8),3),wn(e.book,s.call,s.result),e.note(s.result,`chime`,7,{icon:`giant`,then:`check`,label:s.call})}function dp(e,t,n,r){t.marks.includes(n)||(t.marks.push(n),e.sound(`boss-node-break`,r),e.burst(`arc`,r,1.1),t.marks.length===3?up(e,!0):e.note(`接驳进度 `+t.marks.length+` / 3`,`chime`,2.1,{icon:`giant`,value:t.marks.length+` / 3`}))}var fp={period:6.2,prime:.85,travel:4.72,half:21,radius:1.09,reach:17.2,clearance:.57},pp=e=>-fp.half+H((e.elapsed%fp.period-fp.prime)/fp.travel)*fp.half*2;function mp(e,t){let n=e.layout.nodes[7],r=e.p.z-n.z;if(e.player.lift||e.p.y>=n.y+fp.clearance||Math.abs(e.p.x-n.x)>=fp.reach||Math.abs(r)>20.9)return 1/0;let i=fp.prime+Math.max(0,r+fp.half-fp.radius)*fp.travel/(2*fp.half)-t.elapsed%fp.period;return i<-.16?i+fp.period:i}var hp=e=>16.7*Math.sin(e.elapsed*.733),gp=(e,t)=>U((Math.cos(e.elapsed*1.14-t*Math.PI)+.34)/.82),_p=(e,t)=>gp(e,t)>.81,vp={length:11.8,height:25.6,z:9.67},yp=e=>.93*Math.sin(e.elapsed*.536);function bp(e,t){let{height:n,length:r,z:i}=vp,a=yp(t);return N(e,r*Math.sin(a),n-r*Math.cos(a),i)}function xp(e,t){let n=xe(`return`,e.layout.seed)%6,r=t.marks.length;return[`tap`,`pierce`,`breach`][(n+(n<3?r:2*r))%3]}var Sp={tap:`一格 · 轻射`,pierce:`两格 · 蓄压穿射`,breach:`三格 · 禁压`};function Cp(e,t){if(!ap(e))return`巨像正在接驳 · 离开观测台可脱离`;switch(t.stage){case`waterworks`:{let n=mp(e,t);return n<.343?`水头 · 起跳`:n<1.36?`闸前升压 · 准备起跳`:t.marks.length>=2?`白梯上行 · 转动清洁平台的总泄压阀`:`跳过水头 · 到亮起的泄洪轮转动手柄`}case`kiln`:return t.marks.length<2?`压钳落到底时，穿射亮起的卡销`:`对准中央模芯 · 禁压击碎`;case`spine`:return t.aim?`已锁定落点 · 冲出圆圈`:`站在亮起的支架内，引导落点`;case`vault`:return t.marks.length<2?`避开扫线，在亮起的读取器旁聚焦扫描`:`回到接驳台写回两段地址`;case`rookery`:return t.minion===void 0?`击落悬垂的卵鞘 · 轻射即可`:`清除破壳的猎体`;case`deep`:return Sp[xp(e,t)]}}function wp(e,t){let n=e.s.giant.duel;if(!n||n.stage!==`vault`||!ap(e))return;let r=op(e).find(t=>sp(e,t)&&!n.marks.includes(t.value));if(!r)return;let i=e.p.x-e.layout.nodes[7].x;Math.abs(i-hp(n))<2.22?e.note(`受巡扫干扰 · 等光幕通过`,`alert`,4,{icon:`scan`,label:`巡扫干扰`,then:`wait`}):t?dp(e,n,r.value,r):e.note(`在读取器旁聚焦扫描`,`quiet`,4,{icon:`station`,then:`focus`})}var Tp=[[-9,-5],[8,-3],[-1,-10]],Ep=6.45,em=e=>e.wait<=Ep;function tm(e,t){return N(e.layout.route.perch,[-8.6,8.6,0][t.marks.length],18.1,12.72)}function nm(e,t){let[n,r]=Tp[t.marks.length];return N(e.layout.nodes[7],n,0,r)}function rm(e,t){let n=U(H(1-t.wait/Ep)),r=tm(e,t),i=nm(e,t);return M(r.x+(i.x-r.x)*n+5.4*Math.sin(n*Math.PI*2),r.y-15.9*n+Math.sin(Math.PI*n)*5.5,r.z+(i.z-r.z)*n)}function im(e,t){if(!ap(e))return[];let n=e.layout.route.perch,r=t.marks.length;switch(t.stage){case`kiln`:return r===2?[{index:2,r:2.94,pos:N(n,0,13,8),name:`中央模芯 · 禁压`}]:[0,1].filter(e=>!t.marks.includes(e)).map(e=>({index:e,r:2.44,pos:N(n,e===0?-10:10,18-6.2*gp(t,e),7.62),name:_p(t,e)?`卡销 · 穿射`:`压钳抬起 · 等待`}));case`rookery`:return t.minion===void 0&&em(t)?[{index:r,r:1.81,pos:rm(e,t),name:`卵鞘 · 轻射`}]:[];case`deep`:return[{index:r,r:2.97,pos:bp(n,t),name:Sp[xp(e,t)]}];default:return[]}}function am(e,t,n,r,i){let a=e.layout.route.perch;if(t.stage===`kiln`){if(n!==2&&!_p(t,n)){e.note(`压钳抬起 · 等待`,`quiet`,4,{icon:`tool`,label:`压钳`,then:`wait`});return}if(n===2?r!==`breach`:r===`tap`){e.note(n===2?`中央模芯 · 禁压`:`卡销 · 穿射`,`quiet`,4,{icon:`builder`,then:n===2?`breach`:`pierce`});return}}else if(t.stage===`deep`&&r!==xp(e,t)){e.note(`回授反冲 · 躲开落点`,`alert`,4,{icon:`alert`,label:`回授反冲`,then:`run`}),ud(e,`blast`,a,e.p,3.6,1.72,18).duel=!0;return}t.stage===`rookery`&&(e.burst(`break`,i,1.25),t.wait=7.93),dp(e,t,n,i)}function om(e,t){if(t.minion!==void 0){if(e.s.enemies.some(e=>e.key===t.minion&&e.hp>0))return;delete t.minion,t.wait=7.93,dp(e,t,t.marks.length,nm(e,t));return}if(t.wait>0)return;let n=nm(e,t);if(t.wait=0,I(e.p,n)<1.95||e.s.enemies.some(e=>e.hp>0&&F(n,e.pos)<1.4))return;let r=eo(e,t.marks.length===1?`weaver`:`scout`,n,-1,!0);r&&(r.carried=!0,r.alert=10,r.goal={...e.p},t.minion=r.key,e.burst(`break`,n,.9),e.sound(`boss-roar`,n,.51),e.note(`卵鞘破裂 · 清除猎体`,`alert`,4,{icon:`nest`,label:`猎体`,then:`tap`}))}function sm(e,t){if(t.aim){if(e.s.strikes.some(e=>e.duel&&e.eta>0))return;let n=t.aim;delete t.aim,t.wait=3.95;let r=op(e).find(e=>!t.marks.includes(e.value)&&I(n,e)<2.77);r?(e.burst(`break`,r,1.8),dp(e,t,r.value,r)):e.note(`落点偏离支架`,`quiet`,1.45,{icon:`pin`,label:`支架`,then:`close`});return}if(t.wait>0)return;let n=e.layout.nodes[7],r=N(e.p,0,n.y-e.p.y);t.aim=r,ud(e,`blast`,N(e.layout.route.perch,0,19,4),r,3.76,1.75,24).duel=!0,e.sound(`tower-detect`,r)}function cm(e,t,n){let r=e.layout.nodes[7],i=e.layout.route;if(I(e.p,r)>68||Math.abs(e.p.y-r.y)>35){up(e,!1);return}if(e.s.quiet=Math.max(0,e.s.quiet-n),!ap(e))return;t.elapsed===0&&(e.sound(`boss-roar`,i.perch,.63),e.s.strikeCamera=.18,t.stage===`rookery`&&(t.wait=Ep));let a=t.elapsed;switch(t.elapsed+=n,t.wait=Math.max(0,t.wait-n),t.stage){case`waterworks`:{let n=pp(t),i=Math.floor(t.elapsed/fp.period)+1;(a===0||Math.floor(a/fp.period)<i-1)&&e.sound(`boss-sweep`,N(r,H(e.p.x-r.x,-15,15),1,-fp.half),.67),Math.abs(e.p.z-r.z-n)<fp.radius&&Math.abs(e.p.x-r.x)<fp.reach&&Math.abs(n)<20.9&&e.p.y<r.y+fp.clearance&&t.cycle!==i&&(t.cycle=i,e.wound(12,`泄洪水头`),e.player.slow=Math.max(e.player.slow,.81),e.burst(`dust`,e.p,.9));break}case`vault`:{let n=e.p.x-r.x,a=e.p.z-r.z;!t.wait&&Math.abs(n-hp(t))<1.16&&Math.abs(a)<17.5&&e.terrain.clear(N(r,n,1.72,-19),N(e.p,0,1))&&(t.wait=1.71,e.alert(9),e.sound(`tower-detect`,e.p),ud(e,`beam`,i.perch,e.p,1.81,1.79,16).duel=!0);break}case`kiln`:case`deep`:if(!t.wait){let n=t.stage===`kiln`;t.wait=n?4.76:5.84,ud(e,n?`steam`:`pulse`,i.perch,e.p,n?3.66:3.34,n?2.24:2.36,15).duel=!0}break;case`spine`:sm(e,t);break;case`rookery`:t.wait<=Ep&&t.wait+n>Ep&&e.sound(`door`,tm(e,t)),om(e,t)}}function lm(e){let t=e.layout.route,n=e.s.giant,{at:r,portion:i}=mf(t,n.t),a=n.tide===2||n.phase===`kneel`||n.tide===3?U(n.advance/2.2)*(1-_f(n,t)):0,o=i*48;if(n.duel||n.tide===1||n.tide===2||n.tide===3){let e=n.approach,i=e?U(n.advance/(n.arrival||1)):1;r.x=V(e?.x??t.perch.x,t.perch.x,i),r.y=V(e?.y??t.perch.y,t.perch.y,i),r.z=V(e?.z??t.perch.z,t.perch.z,i),e&&(o=48*V((e.x-t.a.x)/(t.b.x-t.a.x),.5,i))}return{at:r,portion:i,step:o,stance:a,type:t.type}}function um(e){if(!e.layout.route)return[];let t=e.s.giant,{at:n,stance:r,type:i}=lm(e);return t.duel?im(e,t.duel):t.tide===3||t.phase===`gone`||t.phase===`kneel`||t.phase===`far`||t.approach&&t.advance<(t.arrival??0)?[]:t.tide===2?[{pos:N(n,0,15-r*7,7),index:2,r:3.1,name:`牧潮核心 · 禁压解除`}]:t.tide===1?[-1,1].map((e,t)=>({pos:N(n,e*10,16,5),index:t,r:2.7,name:`控制节 · 蓄压穿射`})).filter(e=>!t.pins.includes(e.index)):i===`walker`?t.angry?[]:[{pos:N(n,0,13,5),index:0,r:2.9,name:`进气栅 · 禁止开火`}]:[-1,0,1].map((e,t)=>({pos:N(n,e*11,15+Math.abs(e)*5,6),index:t,r:2.7,name:i===`husk`?`孵化舱 · 穿射`:`下载脊 · 穿射`})).filter(e=>!t.nodes.includes(e.index))}function dm(e,t=!1,n=!1){if(e.stage!==`tenements`||!e.layout.route||e.h.tideSettled||e.s.giant.tide)return;let r=e.s.giant,i=e.layout.route;if(!t){let t=lm(e).at;r.approach=t.y<i.perch.y-220?N(i.perch,0,-159,-3):t,r.arrival=H(F(r.approach,i.perch)/14,2,21)}r.angry=r.wave=r.delay=0,r.tide=t?2:1,r.advance=0,r.phase=`angry`,r.t=i.start+i.duration*.5,r.cooldown=6+(r.arrival??0),e.sound(`boss-wake`),e.alert(15),e.note(t?`逆潮 · 控制节已断 · 禁压核心两次`:`逆潮 · 穿射肩部两枚控制节`,`alert`,8,{icon:`beacon`,label:`逆潮`,then:t?`core`:`shoulder`}),e.h.tideStep=Math.max(1,e.h.tideStep),n||e.store(`checkpoint`)}function fm(e,t,n){let r=e.s.giant,i=e.layout.route;if(!i||r.tide===3||r.phase===`gone`)return;let a=um(e).find(e=>e.index===t);if(a){if(e.burst(`spark`,a.pos,1.25),r.duel)am(e,r.duel,t,n,a.pos);else if(n===`tap`||r.tide===2&&n!==`breach`)e.note(a.name,`alert`,4,{icon:r.tide===2?`core`:r.tide===1?`shoulder`:i.type===`husk`?`nest`:`link`,then:r.tide===2?`breach`:`pierce`});else if(r.tide===1)G(r.pins,t),e.sound(`boss-node-break`),r.pins.length===2&&(r.tide=2,delete r.approach,delete r.arrival,r.advance=0,r.cooldown=6,e.stage===`tenements`&&(e.h.tideCheckpoint=!0),e.sound(`boss-phase2`),e.note(`逆潮 · 跪伏 · 禁压命中核心两次`,`chime`,7,{icon:`core`,then:`breach`,value:`× 2`}),e.stage===`tenements`&&e.store(`checkpoint`));else if(r.tide===2){if(r.advance<1.5){e.note(`胸甲正在展开`,`quiet`,4,{icon:`core`,then:`wait`});return}if(r.coreHits++,e.sound(`boss-core-hit`),r.coreHits<2){e.note(`核心仍在发信 · 还需一次禁压`,`alert`,4,{icon:`core`,then:`breach`,value:`1 / 2`});return}r.tide=3,r.advance=2.2,r.phase=`kneel`,r.angry=0,e.stage===`tenements`&&(e.h.tideCheckpoint=!1,e.h.tideSettled=!0,e.h.tideStep=2),G(e.s.task,`release`),e.s.strikes=[],e.s.enemies=e.s.enemies.filter(e=>!e.boss),e.sound(`boss-defeat`),e.note(`牧潮断讯 · 滤尘者恢复自主`,`chime`,8,{icon:`beacon`,label:`逆潮`,then:`reply`}),e.alert(-50),wn(e.h,`逆潮`,`解除了牧潮信号。它把下一步落在了渔网之外。`),e.stage===`tenements`&&e.store(`base`)}else if(i.type===`walker`)r.angry=120,r.cooldown=1.4,e.s.quiet=0,e.alert(10),e.note(`滤尘者逆向排气 · 离开低处`,`alert`,4,{icon:`giant`,label:`逆向排气`,then:`climb`});else if(G(r.nodes,t),rp(e),r.angry=24,r.cooldown=2,e.sound(`boss-node-break`),e.alert(6),e.note(a.name.split(` · `)[0]+`断开 `+r.nodes.length+` / 3`,`chime`,4,{icon:`giant`,value:r.nodes.length+` / 3`,then:`cut`}),r.nodes.length===3){r.phase=`kneel`,r.angry=0,r.advance=0;for(let t of e.s.net)t.offline=Math.max(180,t.offline),t.surge=0;for(let t of e.layout.targets)if(t.kind===`spawner`||i.type===`husk`&&t.kind===`nest`){let n=e.s.devices[t.id];n.queue=0,delete n.dispatch,delete n.order,t.kind===`nest`&&(n.hp=0,n.broken=240,G(e.s.task,`nest`))}e.s.strikes=e.s.strikes.filter(e=>e.caster!==void 0||e.eta<=0||![`web`,`beam`,`arm`,`stomp`].includes(e.type)),r.delay=0,e.alert(-35),G(e.s.task,`giant`),e.sound(`boss-defeat`),wn(e.book,ht[i.type]+` · 沉降`,i.type===`husk`?`三枚卵鞘坠落。猎团的呼叫再也没有了回应。`:`三处脊椎失去连接。所有下载同时中止。`),e.note(i.type===`husk`?`孵化停止 · 猎团失去补充`:`下载中止 · 全域停机 03:00`,`chime`,5,i.type===`husk`?{icon:`nest`,then:`stop`}:{icon:`power`,label:`停机`,value:`03:00`})}}}function pm(e,t){let n=e.layout.route;if(!n)return;let r=e.s.giant,i=e.s,a=n.duration/2,o=r.t-n.start;if(r.advance+=t,r.cooldown-=t,r.angry=Math.max(0,r.angry-t),r.phase===`kneel`&&_f(r,n)>=1){r.phase=`leaving`,r.advance=0,r.tide===3&&(r.tide=0,r.wave=r.delay=0,r.pins=[],r.coreHits=0,r.foot=24,r.t=n.start+a+n.stop);let t=lm(e).at;F(e.p,t)<145&&e.sound(`boss-roar`,t,.39)}let s=r.nodes.length===3;!r.duel&&!r.tide&&r.phase!==`kneel`&&(r.t+=t*(s?U(r.advance/3.2):1),s&&r.t>=n.start+a&&r.t<n.start+a+n.stop&&(r.t+=o<a?n.stop:a+n.stop-o));let c=r.t-n.start;if(n.type===`walker`){let t=e.layout.decks.find(e=>e.id===`sieve`),i=e.player.lift?.id===`sieve`||ye(e.p,t,6.64)&&e.p.y>t.y-1.92,s=r.duel?r.advance>=(r.arrival??0):r.tide===3||!r.tide&&c>=a&&c<a+n.stop;!r.tide&&o<a-3.6&&c>=a-3.6&&F(e.p,t)<104&&e.sound(`door`,t,.82,`白梯展开`),!s&&!i&&e.terrain.raised.has(`sieve`)&&F(e.p,t)<104&&e.sound(`door`,t,.63,`白梯收起`),s||i?e.terrain.raised.add(`sieve`):e.terrain.raised.delete(`sieve`),s&&!r.tide&&c>=a+n.stop-5&&o<a+n.stop-5&&i&&e.note(`滤尘者即将离开 · 维护梯等你下去`,`quiet`,5,{icon:`giant`,then:`climb`})}if(r.duel){cm(e,r.duel,t);return}if(r.tide===3||r.phase===`kneel`){i.quiet=Math.max(0,i.quiet-t);return}if(!r.tide){let t=s&&c<n.duration+n.stop?`leaving`:c<-6?`far`:c<0?`near`:c<a?`passing`:c<a+n.stop?`stopped`:c<n.duration+n.stop?`leaving`:`gone`;r.phase!==t&&(r.phase=t,t===`near`||t===`passing`?(e.sound(t===`near`?`boss-roar`:`boss-stomp`,n.a,.36),e.opt.subtitles&&e.note(`远处 · 立柱在移动`,`quiet`,5)):t===`stopped`&&(e.sound(`boss-roar`,n.perch,.52),F(e.p,n.perch)<145&&!e.scanning&&e.note(ht[n.type]+(n.type===`walker`?` · 阴影避开监视，白梯通向测绘台`:` · 腹部已开放`),`chime`,4,{icon:`giant`,label:ht[n.type],then:`scan`}))),t===`gone`&&(r.t=0,r.phase=`far`,r.nodes=[],r.wave=0,r.angry=r.delay=0,delete r.nextDrop,delete r.lastSweep)}let{at:l,step:u,type:d}=lm(e),f=I(l,e.p);if(yf(e,l),i.quiet=Math.max(0,i.quiet-t),!r.tide&&f<70&&r.phase!==`far`&&(G(i.task,`giant`),d===`walker`&&!r.angry&&Math.abs(l.y-e.p.y)<35&&(i.quiet=1.5,G(i.task,`shadow`),f<42&&G(i.task,`alloy`))),d!==`walker`&&!s&&ip(e,l,t),r.delay>0&&(r.delay-=t,r.delay<=0&&eo(e,d===`husk`?`weaver`:`cleaner`,N(e.layout.nodes[7],0,0,-9),d===`husk`?-1:0)),!r.tide&&Math.floor(u)!==r.foot&&(r.foot=Math.floor(u),f<145&&Math.abs(l.y-e.p.y)<85)){e.sound(`boss-stomp`,l,.42),e.s.strikeCamera=.19;let t=N(l,r.foot%2?11:-11,0,9);e.burst(`dust`,t,2),!s&&I(t,e.p)<10&&ud(e,`stomp`,l,t,5.6,1.5,24)}if((r.tide||r.angry>0)&&f<105&&r.cooldown<=0){r.cooldown=r.tide===1?6.8:5.2;let t=Math.floor(r.advance/5)%3;if(!r.tide&&n.type===`walker`)r.cooldown=8.2,e.p.y<l.y+5&&ud(e,`steam`,N(l,0,13,8),e.p,5.2,1.9,14);else if(!r.tide&&n.type===`husk`&&t!==0){let t={...e.p};t.y=e.terrain.floor(e.p),Number.isFinite(t.y)&&ud(e,`web`,N(l,0,15,9),t,3.26,1.85,9)}else if(!r.tide&&n.type===`patrol`&&t!==0)ud(e,`beam`,N(e.p,-13),N(e.p,13),1.94,2.05,18);else{let n={...e.p},i=e.terrain.floor(n);if(Number.isFinite(i)&&Math.abs(n.y-i)<3.5&&(n.y=i),t===0){let t=n.x>l.x?1:-1,r=ud(e,`arm`,N(n,14*t),N(n,-14*t),2.5,2.1,17);r.armSide=t}else{let t=ud(e,r.tide===2?`pulse`:`stomp`,l,n,4.6,1.9,18);t.armSide=n.x>l.x?1:-1}}r.tide&&r.wave<3&&r.advance>18+r.wave*21&&i.enemies.length<14&&(r.wave++,r.delay=2.7,ud(e,`warning`,l,N(e.layout.nodes[7],0,0,-9),3,2.7,0))}}var mm=e=>e.lead+e.across+e.settle;function hm(e,t=e.time){let n=H(t/e.lead),r=H((t-e.lead)/e.across),i=H((t-e.lead-e.across)/e.settle),a=.24*n+.48*r+.28*i,o=.199*(1-U((e.entry-e.extent)/.416))*Math.sin(H(a/.377)*Math.PI)**2,s=V(-e.entry,-e.extent,n)+2*e.extent*r+e.out*i-o,c=P(e.center,ge(e.yaw),s);c.y=V(V(e.start,e.top,U(n)),e.end,U(i));let l=V(e.start,e.end,U(r));return{p:c,forward:s,u:a,camera:l+Math.sin(a*Math.PI)**2*(.196+.37*(e.top-l-.72))}}function gm(e,t){let n=e.player,r=t.w>t.d?`z`:`x`,i=r===`x`,a=i?t.d:t.w,o=i?t.w:t.d,s=i?t.z-e.p.z:t.x-e.p.x,c=t[r]-e.p[r],l=Math.abs(c)-o*.5;if(a<1.76||o<.51||o>1.29||Math.abs(s)>a*.5-.706||l<.338||l>1.33+Math.min(1,n.speed*.21)*.461)return;let u=t.y+t.h*.5,d=u-e.p.y;if(d<.56||d>1.29)return;let f=M(i?t.x:e.p.x,u,i?e.p.z:t.z),p=z(e.p,f);if(Math.abs(B(n.yaw-p))>.54||Math.abs(B(n.torso-p))>.84||n.speed>.41&&Math.abs(B(z(M(),n.velocity)-p))>.57)return;let m=o*.5+du,h=.781,g=P(f,ge(p),m+h);g.y=e.p.y;let _=e.terrain.floor(g,-.2,.36);if(!Number.isFinite(_)||Math.abs(_-e.p.y)>.306||u-_>1.33)return;for(let t of[-.369,.369])for(let n of[-.292,.412]){let r=N(g,i?n:t,0,i?t:n);if(Math.abs(e.terrain.floor(r,0,.388)-_)>.219)return}let v=H((n.speed-3.7)*.25),y={block:t.id,time:0,center:f,yaw:p,fromYaw:n.torso,speed:n.speed,entry:Math.abs(c),extent:m,out:h,start:e.p.y,end:_,top:u,lead:Math.max(.202,(l-du)/V(4.91,6.17,v)),across:2*m/V(4.1,4.86,v),settle:.21+.104*(d-.72)-.018*v},b=mm(y);for(let t=0;t<=36;t++){let{p:n}=hm(y,b*t/36);if(!e.terrain.free(n))return}return y}function _m(e){let t=e.player;if(e.stage===`dock`||!t.ground||t.charge>=0||t.aimed||t.repair>0||t.flinch>.22||t.raise>.19||t.shove>.12||e.s.scanStart>=0||Math.hypot(t.knock.x,t.knock.z)>1.6)return!1;for(let n of e.terrain.boxes.at(e.p)){if(n.surface!==`sill`&&n.surface!==`case`||!e.terrain.stands(n))continue;let r=gm(e,n);if(r)return t.vault=r,t.grace=t.buffer=t.flight=0,t.ground=!1,t.velocity=P(M(),ge(r.yaw),r.speed),t.knock=M(),t.sprinting=!1,e.sound(`jump`,t.pos,.754),!0}return!1}function vm(e,t,n){let r=e.player,i=r.vault,a=hm(i);i.time=Math.min(mm(i),i.time+t);let{p:o,u:s,forward:c}=hm(i);if(!e.terrain.free(o)){delete r.vault,r.speed=r.moving=0;return}r.pos=o,r.torso=i.fromYaw+B(i.yaw-i.fromYaw)*U(s/.215),e.h.stats.steps+=Math.abs(c-a.forward);let l=n?3.31:1.13,u=U((s-.776)/.19);r.speed=i.speed*(1-U((s-.041)/.262))+l*u,r.moving=H(r.speed/4.5),r.velocity=P(M(),ge(i.yaw),r.speed),s>.755&&(r.walk=2*Math.PI*Math.round(r.walk/(2*Math.PI))+.991*U((s-.829)/.179)),a.u<.338&&s>=.338&&e.sound(`step`,i.center,.417),a.u<.87&&s>=.87&&(r.landing=e.now,r.impact=.485,e.sound(`land`,o,.823)),i.time>=mm(i)&&(delete r.vault,r.ground=!0)}var ym={wall:`稳定器`,cavity:`造换核心`,maw:`终端核心锁`},bm={sleep:`喉道`,read:`醒来`,wall:`壁`,cavity:`腔`,maw:`喉`,open:`仲裁`};function xm(e){let t=e.s.throat;return e.layout.locks.filter(e=>e.region===(t.phase===`read`?`wall`:t.phase)&&!t.broken.includes(e.id))}var Sm=12,Cm=7.7,wm=1.38;function Tm(e,t){let n=(e+t*2.4)%Sm,r=n<Cm,i=(r?Cm:Sm)-n;return{open:r,left:i,duration:r?Cm:4.3,closing:r&&i<1.38}}var Em=(e,t)=>Tm(e,t).open;function eh(e,t){return t.region===`maw`?e.s.throat.phase===`maw`&&e.p.y>35&&Em(e.s.throat.time,Number(t.id.slice(-1))):t.region===`cavity`?e.p.y>=-12.3&&Math.abs(e.p.y-t.y+4)<5.7&&e.p.z<21.5&&ni(e.terrain.walls.damage[`heart-plate`]):e.s.throat.phase===`wall`}function th(e,t){if(!t.startsWith(`viscera-`))return!0;let n=e.s.throat;return n.phase===`open`||n.phase===`maw`||n.phase===`cavity`&&n.broken.includes(`cavity`+t.slice(-1))}function nh(e,t,n=!1){let r=e.s.throat;if(r.phase=t,r.time=0,r.adds=0,r.cycle=0,r.warn=!1,r.wait=n||e.s.effects.includes(`shadow`)?9:6,e.s.strikes=t===`wall`&&!n?e.s.strikes.filter(e=>e.reinforcement&&e.eta>0):[],e.s.bullets=[],e.terrain.unlocked.add(`key`),(n||t!==`read`&&t!==`wall`)&&(r.awake=1),t===`read`){r.read=!1,r.awake=0,e.sound(`boss-wake`),e.note(`井壁在移动 · 扫描后瞄准任意稳定器`,`alert`,8,{icon:`giant`,then:`scan`});return}let i=t===`wall`?1:t===`cavity`?2:t===`maw`?3:4,a=t===`open`?3:xc.indexOf(t);r.broken=e.layout.locks.filter(e=>xc.indexOf(e.region)<a).map(e=>e.id);for(let t of[`grate-0`,`grate-1`])e.terrain.unlocked.add(t);i>=2&&e.terrain.unlocked.add(`mouth`),i>1&&(e.s.enemies=e.s.enemies.filter(e=>!e.boss&&e.chain<2&&e.pos.z>65),t!==`open`&&(e.player.hp=Math.min(100,e.player.hp+25),e.player.invincible=5)),n&&(e.player.pos={...Cc[i]},e.player.yaw=0,e.player.pitch=.14,r.lifted=i>=3),t===`open`?(e.s.enemies=[],e.s.strikes=[],e.s.bullets=[],e.terrain.raised.add(`rib-1`),e.terrain.raised.add(`rib--1`),e.s.attention=0,e.player.hp=100,e.sound(`boss-defeat`),e.note(fn(e.h)?`井壁静止 · 走到接口前，或对准控制晶格`:`井壁静止 · 对准控制晶格，禁压封存`,`chime`,8,{icon:`core`,then:fn(e.h)?`split`:`breach`})):(e.sound(i===1?`boss-roar`:`boss-phase2`),e.s.strikeCamera=.8,e.note(`千层之喉 · `+bm[t]+`　`+(i===1?`拆掉三座稳定器`:i===2?`用禁压打开内壁，从裂口进入`:`升至最上层，禁压击中张开的锁`),`chime`,8,{icon:`giant`,label:bm[t],then:i===1?`pierce`:i===2?`wall`:`lift`})),n||(e.h.checkpoint=i,e.h.stats.keys=r.broken.length,wn(e.h,`终端井 · `+bm[t],t===`open`?`九把锁已经失效。井底有四组接口。`:`临时锚点接通。上一层已不再响应。`),e.store(`checkpoint`))}function rh(e,t,n){if(!xm(e).includes(t)||e.s.throat.phase===`read`)return;if(!eh(e,t)){e.note(t.region===`maw`?`闭锁 · 等待白色瓣膜张开`:`内甲阻隔 · 从破口进到同一层`,`alert`,3,{icon:`lock`,then:t.region===`maw`?`wait`:`wall`});return}if(n===`tap`||t.region===`maw`&&n!==`breach`){e.note(t.region===`maw`?`授权外壳 · 必须使用禁压解除`:`护壳偏转 · 蓄压穿射`,`alert`,4,{icon:`lock`,then:t.region===`maw`?`breach`:`pierce`});return}G(e.s.throat.broken,t.id),e.sound(`boss-node-break`,t),e.burst(`break`,t,2),e.s.strikeCamera=.27;let r=xm(e).length;r?e.note(ym[t.region]+`断开 `+(3-r)+` / 3`+(t.region===`cavity`?` · 升降台恢复`:``),`chime`,4,{icon:`lock`,then:t.region===`cavity`?`lift`:`cut`,value:3-r+` / 3`}):nh(e,t.region===`wall`?`cavity`:t.region===`cavity`?`maw`:`open`)}function ih(e,t){e.stage===`well`&&e.s.throat.phase===`open`&&e.h.checkpoint===4&&(t===`seal`?e.stop(`ending`,t):fn(e.h)?t===`entrust`&&!pn(e.h)?e.note(`接收地址不全 · 收集四段残响`,`quiet`,4,{icon:`voice`,value:e.h.echoes.length+` / 4`}):(t!==`scatter`||e.s.throat.lid)&&e.open({type:`end`,ending:t}):e.note(`密钥不全 · 可对控制晶格禁压开火，或返回收集六域记录`,`quiet`,5,{icon:`key`,then:`lock`,label:`临时密钥`}))}function ah(e,t){t.cycle++;let n=e.p;if(t.phase===`wall`){if(t.cycle%3==0)ud(e,`quake`,M(0,-12,0),{...n},5,2,23);else{let t=Math.abs(n.x)<Math.abs(n.z),r=n.x<0?-1:1,i={...n},a=e.terrain.floor(i);Number.isFinite(a)&&Math.abs(i.y-a)<3.5&&(i.y=a);let o=t?19*r:0,s=t?0:19;ud(e,`arm`,N(i,o,0,s),N(i,-o,0,-s),2.2,2.35,21)}}else if(t.phase===`cavity`)ud(e,t.cycle%2?`pulse`:`blast`,M(0,n.y,-7),{...n},4.7,2.3,18);else{let r=M(0,38,-20);ud(e,`beam`,r,M(n.x*1.3,38,n.z+8),2.15,2.12,30),t.cycle%3==0&&ud(e,`quake`,r,N(n,4),4.1,2.6,17)}}function oh(e,t,n,r=!1){let i=ud(e,`warning`,t,t,r?1.75:2.4,r?2.4:2.5,0);i.reinforcement=n,e.sound(`tower-detect`,t,.48)}function sh(e,t){if(e.stage!==`well`)return;let n=e.s.throat;if(n.time+=t,n.phase===`sleep`){for(let t=0;t<2;t++){let n=`grate-`+t;e.terrain.unlocked.has(n)||(t===0?!ya(va(e,0,`power`))||!ya(va(e,0,`relay`)):!ya(va(e,1,`tower`))||!ya(va(e,1,`spawner`)))&&(e.terrain.unlocked.add(n),e.note(`封锁解除 · `+(t+1)+` / 2`,`chime`,4,{icon:`lock`,then:`check`,value:[`grate-0`,`grate-1`].filter(t=>e.terrain.unlocked.has(t)).length+` / 2`}),e.sound(`door`))}return}if(n.phase===`open`)return;let r=n.awake;if(n.awake=Math.min(1,n.awake+t/7.1),ya(e.s.devices.belly))r<.34&&n.awake>=.34&&(oh(e,M(-13,-12,38),`guard`,!0),oh(e,M(13,-12,43),`cleaner`,!0));else for(let t of e.s.strikes)t.reinforcement&&t.eta>0&&(t.eta=-5);if(n.phase!==`read`&&!e.player.lift){if(n.phase===`maw`){if(e.p.y<35)return;for(let r of[-1,1]){let i=`rib-`+r,a=e.layout.decks.find(e=>e.id===i),o=(n.time+(r<0?7:0))%17;if((o<9||o>14)&&e.terrain.raised.add(i),o>=6&&o<6+t&&(e.sound(`tower-detect`,a),e.note((r<0?`西`:`东`)+`环桥 · 3 秒后断开`,`alert`,3)),o>=9&&o<=14&&e.terrain.raised.delete(i),ye(e.p,a)&&!e.terrain.raised.has(i)&&e.p.y<37){e.wound(100,`断桥`,!0);return}}}n.wait-=t,n.wait<=0&&I(e.p,M())<92&&(ah(e,n),n.wait=n.phase===`wall`?7:n.phase===`cavity`?6.6:5.1,n.adds<3&&n.cycle%3==1&&ya(e.s.devices.belly)&&(oh(e,n.phase===`wall`?M(e.p.x>0?40:-40,-12,14):n.phase===`cavity`?M(-6,Math.abs(e.p.y-1)<4?1:e.p.y>8?14:-12,-8):M(-10,38,-11),n.phase===`maw`?`guard`:`cleaner`),n.adds++))}}function ch(e){let t=e.player,n=ge(t.yaw,t.pitch),r=N(e.p,0,1.61+(t.vault?hm(t.vault).camera-e.p.y:0)),i=U(t.zoom),a=U(e.reading)*(1-U(t.raise)),o=V(.568+.016*i,-1.362,a),s=.314-.192*i+.137*t.space*(1-i)-.08*a,c=V((e.stage===`dock`?2.72:e.stage===`well`&&e.s.throat.phase===`cavity`?3.15:3.72)+t.space+t.moving*(.12+.25*H((t.speed-4.75)/2.95)),1.86,i),l=t.lift?.mechanical?U((t.lift.time-.02)/.36)*U((t.lift.span-t.lift.time)/.44):0,u=e.stage===`lesson`?l:0,d=V(V(c,2.587,a),e.stage===`lesson`?3.06:1.447,l),f=V(o,.29,l),p=P(N(r,Math.cos(t.yaw)*f,s+.071*l-.553*u,Math.sin(t.yaw)*f),n,-d);e.stage===`cleft`&&t.pitch>.13&&e.terrain.decks.at(e.p).some(t=>t.type===`span`&&!t.stairs&&Math.abs(t.y-e.p.y)<1.7&&Math.abs(t.x-e.p.x)<t.w*.5+1.2&&Math.abs(t.z-e.p.z)<t.d*.5+1.2)&&(p.y=Math.max(p.y,e.p.y+1.246));let m=me(R(r,p)),h=F(r,p),g=e.terrain.boom({origin:r,dir:m},h+.22),_=P(r,m,H(g-.18,.12,h));_.y=Math.max(_.y,e.p.y+.22);let v=a*H(g/h);return{origin:_,dir:v>0?ge(t.yaw+.268*v,t.pitch-.092*v):n}}var lh=e=>P(N(e.p,Math.cos(e.player.yaw)*.206,1.562,Math.sin(e.player.yaw)*.206),ge(e.player.yaw,e.player.pitch),.85);function uh(e,t,n){let r=[],i=e.terrain.cast(t,390,!1),a=(e,n,a)=>{let o=we(t,e,n);o<=i&&r.push({t:o,...a})},o=e.range;if(o&&o.radius<33){for(let e of o.parts)a(e.point,e.radius,{model:e,name:o.name(e)});let e=o.mechanic;e&&a(o.place(_a(e)),.31,{mechanic:!0,name:`沙盘 · 回收体`})}for(let t of cd(e))a(t.at,t.shield?.411:.375,{tether:t,name:t.name});for(let n of e.s.enemies){if(n.hp<=0)continue;let a=_a(n),o=ga(n.kind),s=o>3?1.15:o<.9?.57:.53,c=we(t,a,s),l=we(t,N(n.pos,0,o*.88),s*.67),u=we(t,N(n.pos,0,o*.26),s*.72),d=Math.min(c,l,u);if(n.kind===`cleaner`){let r=it(n,e.now),i=P(N(a,0,.078*r),ge(n.yaw),.387+.52*r);d=Math.min(d,we(t,i,.207)),r>.38&&(d=Math.min(d,we(t,P(i,ge(n.yaw),-.268),.223)))}d<=i&&r.push({unit:n,t:d,name:vt[n.kind]+(Sd(e,n)?` · 有盾`:``)})}for(let t of e.layout.targets)e.s.devices[t.id].hp<=0||a(ic(t),{cable:.45,spawner:1.68,tower:1.23,power:1.25,relay:1.6,nest:1.8}[t.kind],{name:io(e,t),device:t});let s=dr[n];for(let{wall:a,t:o}of e.terrain.walls.cast(t,i)){let i=yr(a,n,s),c=P(t.origin,t.dir,o),l=a.axis===`x`?c.x-a.x:c.z-a.z,u=i.kind===`door`&&!e.terrain.walls.damage[a.id].folded&&wr(a,l),d=o<13||e.s.track.found.includes(a.id),f=u?`破口 · 梁板坍塌`:fr[i.kind]+(i.through&&a.skin===`pipe`?` · 漏电`:``),p=d&&s>.04?_r[a.skin]+` · `+f:``;r.push({wall:a,t:o,name:p}),s-=i.cost}for(let t of xm(e))a(t,t.radius,{lock:t,name:ym[t.region]+(t.region===`maw`&&!eh(e,t)?` · 闭锁`:``)});for(let t of um(e))a(t.pos,t.r,{giant:t.index,name:t.name});e.layout.fronts.forEach((t,n)=>{[`dead`,`complete`].includes(e.s.growth[n].phase)||a(ar(t),1.64,{front:n,name:`施工接头`})});for(let t of e.layout.sites)if(t.kind===`motor`&&!e.terrain.unlocked.has(`motor`)&&a(N(t,0,1.9),1.3,{site:t,name:t.name}),t.kind===`beacon`&&e.stage===`tenements`&&!e.s.giant.tide&&!e.h.tideSettled&&a(N(t,0,2.3),1.2,{site:t,name:t.name}),t.kind===`beam`&&e.s.throat.phase===`open`&&a(N(t,0,2.3),1.4,{site:t,name:`控制晶格 · 禁压后永久封存`}),tn(e,t))for(let e of[t,...Et(t)])a(N(e,0,1),.43,{site:t,name:`断潮营 · 非敌对`}),a(N(e,0,1.57),.29,{site:t,name:`断潮营 · 非敌对`});return i<390&&r.push({solid:!0,name:``,t:i}),r.sort((e,t)=>e.t-t.t)}function dh(e,t=e.pressureTier){let n=ch(e),r=uh(e,n,t),i=N(e.p,Math.cos(e.player.yaw)*.18,1.542,Math.sin(e.player.yaw)*.18),a=P(n.origin,n.dir,r[0]?.t??300),o=me(R(i,a)),s=F(i,a),c={origin:i,dir:o};return(r[0]?.t??300)<F(n.origin,i)-.07?{ray:n,contacts:r}:e.terrain.cast(c,s)<s-.08?{ray:c,contacts:uh(e,c,t)}:{ray:n,contacts:r}}function fh(e){!e.handsFree||!e.armed||e.player.fireWait>0||e.player.charge>=0||e.player.vent>0||(e.player.charge=0)}function ph(e){let t=e.pressureTier;if(e.player.charge<0)return;let n=e.player.charge;e.player.charge=-1,t===`tap`&&n<.15&&e.player.raise<.999?e.player.trigger=e.now+Math.min(.15-n,.15*(1-e.player.raise)):mh(e,t)}function mh(e,t){let n=e.player;if(!e.handsFree||!e.armed||n.fireWait>0||n.vent>0||n.pressure>1&&t===`breach`)return;let r=t===`tap`?0:t===`pierce`?1:2,{ray:i,contacts:a}=dh(e,t),o=dr[t],s=310,c=0;n.charge=-1,n.pressure=Math.min(4,n.pressure+[1,2,4][r]),n.fireWait=[.2,.42,.89][r],n.recover=[.06,.19,.8][r],n.cool=1.5,n.pressure===4&&(n.vent=e.h.selected.includes(`sink`)?3:3.5,e.sound(`overheat`)),e.h.stats.shots[r]++,!a[0]?.model&&!a[0]?.mechanic&&e.alert([4,8,18][r]),e.sound([`gbe-light`,`gbe-charged`,`gbe-full`][r]),n.fired=e.now,n.lastTier=t,n.recoil=[.31,.57,1][r],e.s.strikeCamera=n.recoil*.32;let l=[3.2,12.8,30.5][r]*(e.h.selected.includes(`inertia`)?.86:1),u=ge(n.yaw,n.pitch);n.knock=M(-u.x*l,0,-u.z*l),(!n.ground||u.y<-.65)&&(n.velocity.y=H(n.velocity.y-u.y*l*.45,-45,10.4),n.ground=!1);for(let n of a){let a=P(i.origin,i.dir,n.t),l=!1;if(n.solid&&(e.burst(`spark`,a,r+1),l=!0),n.wall){let s=yr(n.wall,t,o),c=e.terrain.walls.hurt(n.wall,a,s,e.now,!0,i.dir);s.through&&(G(e.s.task,`bore`),s.kind===`door`&&e.h.stats.breaches++),n.wall.id===`lamp-door`&&s.through&&G(e.s.task,`coil`),e.fx.push({type:`melt`,at:a,tier:t,power:r+1,source:n.wall.skin}),e.sound(c.kind===`door`?`wall-breach`:c.kind===`bore`?`wall-pierce`:`wall-scorch`,a),o-=s.cost,l=!s.through||o<.04}if(n.tether&&(ld(e,n.tether),l=t===`tap`),n.device&&(oo(e,n.device,t),l=!0),n.model&&(e.range.hit(n.model,t),l=!0),n.mechanic&&(e.range.interrupt(),l=!0),n.unit&&(Cd(e,n.unit,t,e.p,a),l=n.unit.hp>0||++c>=3),n.lock&&(rh(e,n.lock,t),l=!0),n.giant!==void 0&&(fm(e,n.giant,t),l=!0),n.front!==void 0&&(cr(e,n.front,t===`breach`),l=!0),n.site){let i=n.site;if(i.kind===`motor`&&(t===`tap`?e.note(`轻射无法贯穿 · 按住开火 0.6 秒再松开`,`alert`,5,{icon:`wall`,then:`pierce`,value:`0.6 s`}):(e.terrain.unlocked.add(`motor`),e.s.tutorial=Math.max(4,e.s.tutorial),e.note(`施工体停机 · 通过桥面`,`chime`,4,{icon:`core`,then:`check`}),e.sound(`door`))),i.kind===`beacon`&&(t===`tap`?e.note(`厚壳 · 蓄压破坏可唤醒逆潮`,`quiet`,4,{icon:`beacon`,then:`pierce`}):dm(e)),i.kind===`beam`&&t===`breach`&&ih(e,`seal`),i.kind===`contact`){G(e.s.used,`camp-fled`),e.s.evacuated=e.now,e.terrain.unlocked.add(`camp-fled`),e.sound(`door`,i);for(let t of[i,...Et(i)])e.burst(`dust`,N(t,0,.18),.86);e.stage===`tenements`&&(e.h.stories[0]={status:`missed`,epoch:e.h.runs}),wn(e.book,`断潮 · 空营`,`你朝电网开了一枪。五个信号都熄灭了。`),e.note(`断潮撤营 · 电弧消失了`,`alert`,4,{icon:`power`,label:`断潮营撤离`,then:`cut`})}e.burst(`break`,a,r+1),l=!0}if(l){s=n.t;break}}e.fx.push({type:`shot`,at:lh(e),to:P(i.origin,i.dir,s),tier:t,power:r+1})}function hh(e,t){let n=e.s.throat;if(!(n.phase!==`maw`||!e.player.aimed||e.p.y<=35||e.player.lift||n.time<=t))for(let r=0;r<3;r++){if(Em(t,r)||!Em(n.time,r))continue;let i=dh(e).contacts[0]?.lock;i?.id===`maw`+r&&e.sound(`door`,i,.85,`白色瓣膜张开`)}}function gh(e){let t=e.player;t.trigger!==void 0&&e.now>=t.trigger-1e-5&&(delete t.trigger,mh(e,`tap`))}function _h(e,t){let n=e.player,r=n.repair,i=n.shove,a=Eu-ed+1e-6;for(let e of[`recover`,`fireWait`,`invincible`,`flinch`,`shove`,`repair`,`slow`])n[e]=Math.max(0,n[e]-t);if(r>.54&&n.repair<=.54&&!n.lift&&!e.committed&&e.sound(`confirm`,n.pos,.16),i>a&&n.shove<=a&&Td(e),n.recoil=Math.max(0,n.recoil-t*1.64),e.s.strikeCamera=Math.max(0,e.s.strikeCamera-t),n.charge>=0){let r=n.charge;n.charge+=t,r<.16&&n.charge>=.16&&e.sound(`gbe-charge`,e.p,.58),r<1.2&&n.charge>=1.2&&n.pressure<=1&&e.sound(`confirm`,e.p,.45)}n.vent>0?(n.vent=Math.max(0,n.vent-t*e.rules.cooling),n.vent<=0&&(n.pressure=0,e.sound(`vent`))):n.pressure>0&&n.charge<0&&(n.cool-=t*e.rules.cooling*(e.h.selected.includes(`sink`)?1.2:1)*(e.s.effects.includes(`cool`)?1.24:1)*(e.layout.protocols.includes(`arctic`)?1.23:1),n.cool<=0&&(n.cool=2.2,n.pressure--)),e.s.throat.phase===`read`&&e.s.throat.read&&n.aimed&&dh(e).contacts[0]?.lock&&nh(e,`wall`)}var vh=`cast.black.cement.porcelain.scale.slate.wet.grate.vent.rib.paint.rust.hazard.cable.glass.glow.hide.canvas.suit.hair.skin.face.iris.stitch.dwelling.shaft.copper.brine.letter.eye.paper.lapel.stripe.motor.fabric.cloth.ash.slick.jaw.seam.shell.mirror.vein.lattice.rotor.spine.flesh.joint.hot.chalk.shard.gauge.sill.weather.venturi.plaque.still.night.mantle.yoke.sleeve.trouser.shoe.stand.hand.latch.stock.cabinet.armour.weave.trim.socket.braid.pavers.sluice.fireclay.keel.index.moult.enamel.doll.mourning.obsidian.sinew.formwork.limestone`.split(`.`),yh=[2,2,4,2,2,2,2,1,2,2,2,2,1,2,2,1,.72,.96,.78,.33,.4,1,1,.32,32,48,2,4,1,1,1,.57,1,1,.48,.76,.73,2,1,.58,2,32,1,4,1,.64,.76,.42,1,2,4,1,2,4,2,1,1,.5,.5,.5,.4,.56,.34,.4,.23,.24,.46,.164,.31,.216,.138,.093,.171,4.8,4.25,5.6,5.2,5,5.83,.731,1,1,.41,.242,6.6,3.68],bh=new Map(vh.map((e,t)=>[e,t])),xh=(e,t)=>M(e.y*t.z-e.z*t.y,e.z*t.x-e.x*t.z,e.x*t.y-e.y*t.x),Sh=Math.PI*2,Ch=()=>new O,wh=new A,Th=M(1),Eh=M(0,1),eg=M(0,0,1),tg=e=>new A(e.x,e.y,e.z),ng=Sh,K=[-1,1];function rg(e,t){let n=t.elements;return M(n[0]*e.x+n[4]*e.y+n[8]*e.z+n[12],n[1]*e.x+n[5]*e.y+n[9]*e.z+n[13],n[2]*e.x+n[6]*e.y+n[10]*e.z+n[14])}function ig(e,t=[0,0,0],n=[1,1,1]){return Ch().makeRotationFromEuler(new r(...t,`YXZ`)).scale(wh.set(...n)).setPosition(e.x,e.y,e.z)}var ag=class{xyz=[];normals=[];uv=[];colors=[];emit=[];indices=[];matrix;shade=1;density=1;get triangles(){return this.indices.length/3}transform(e,t){let n=this.matrix;this.matrix=n?Ch().multiplyMatrices(n,e):e,t(),this.matrix=n}at(e,t,n,r){this.transform(ig(e,t,r),n)}tone(e,t){let n=this.shade;this.shade*=e,t(),this.shade=n}face(e,t,n,r,i,a,o){let s=this.matrix;s&&(t=rg(t,s),n=rg(n,s),r=rg(r,s),i&&=rg(i,s));let c=R(t,n),l=R(t,i??r),u=me(xh(c,l)),d=bh.get(typeof e==`string`?e:e[0]),f=(typeof e==`string`?yh[d]:e[2]??yh[d])*this.density,p=typeof e==`string`?0:e[3]??0,m=typeof e==`string`?0xffffff:e[1],h=m>>>16,g=m>>8&255,_=m&255,v=i?4:3,y=this.xyz.length/3,b=Math.round(u.x*127),x=Math.round(u.y*127),S=Math.round(u.z*127),C=a?.[0]??0,w=a?.[1]??0,T=a?.[2]??Math.hypot(c.x,c.y,c.z)/f,E=a?.[3]??Math.hypot(l.x,l.y,l.z)/f;for(let e=0;e<v;e++){let a=e===0?t:e===1?n:e===2?r:i;this.xyz.push(a.x,a.y,a.z),this.normals.push(b,x,S),this.uv.push(e===0||e===3?C:!i&&e===2?(C+T)*.5:T,e<2?w:E);let s=this.shade*(o?.[e]??1);this.colors.push(Math.min(255,h*s),Math.min(255,g*s),Math.min(255,_*s),d),this.emit.push(Math.min(255,Math.max(0,p*8)))}this.indices.push(y,y+1,y+2),i&&this.indices.push(y,y+2,y+3)}box(e,t,n,r,i,a,o,s,c=63,l=!0){if(s)return this.at(M(t,n,r),s,()=>this.box(e,0,0,0,i,a,o,void 0,c,l));let u=t-i*.5,d=t+i*.5,f=n-a*.5,p=n+a*.5,m=r-o*.5,h=r+o*.5,g=M(u,f,h),_=M(d,f,h),v=M(d,p,h),y=M(u,p,h),b=M(u,f,m),x=M(d,f,m),S=M(d,p,m),C=M(u,p,m),w=l&&a>.36?[.78,.78,1,1]:void 0;c&1&&this.face(e,g,_,v,y,void 0,w),c&2&&this.face(e,x,b,C,S,void 0,w),c&4&&this.face(e,_,x,S,v,void 0,w),c&8&&this.face(e,b,g,y,C,void 0,w),c&16&&this.face(e,y,v,S,C),c&32&&this.face(e,b,x,_,g)}lid(e,t,n,r,i,a,o,s){this.face(e,t,n,r);let c=this.uv.length-6;for(let e=0;e<3;e++){let l=e===0?t:e===1?n:r,u=(l.x-i.x)/s,d=(l.y-i.y)/s,f=(l.z-i.z)/s;this.uv[c++]=.5+a.x*u+a.y*d+a.z*f,this.uv[c++]=.5+o.x*u+o.y*d+o.z*f}}panel(e,t,n,r,i,a,o,s=.08,c,l=0){if(c)return this.at(M(t,n,r),c,()=>this.panel(e,0,0,0,i,a,o,s,void 0,l));let u=i/2,d=a/2,f=Math.min(u*.85,d*.85,s);this.extrude(e,[[t-u+f,n-d],[t+u-f,n-d],[t+u,n-d+f],[t+u,n+d-f],[t+u-f,n+d],[t-u+f,n+d],[t-u,n+d-f],[t-u,n-d+f]],r,o,l)}extrude(e,t,n,r,i=0){let a=t.length,o=t.reduce((e,[t,n])=>N(e,t/a,n/a),M()),s=t.map(([e,t])=>M(e,t,n+r/2-i)),c=t.map(([e,t])=>M(e,t,n-r/2)),l=i===0?s:s.map(e=>N(e,Math.sign(o.x-e.x)*i,Math.sign(o.y-e.y)*i,i)),u=bh.get(typeof e==`string`?e:e[0]),d=(typeof e==`string`?yh[u]:e[2]??yh[u])*this.density;for(let t=0;t<a;t++){let n=(t+1)%a;this.face(e,c[t],c[n],s[n],s[t]),i&&this.face(e,s[t],s[n],l[n],l[t]),t!==0&&t!==a-1&&(this.lid(e,l[0],l[t],l[n],o,Th,Eh,d),this.lid(e,c[0],c[n],c[t],o,Th,Eh,d))}}loft(e,t,n=8,r=0,i=!0,a){let o,s=0,c=bh.get(typeof e==`string`?e:e[0]),l=(typeof e==`string`?yh[c]:e[2]??yh[c])*this.density,u=Math.max(...t.map(e=>(e[1]+e[2])*.5))*Sh/l;for(let[c,d,f,p=0,m=0]of t){let t=[];for(let e=0;e<n;e++){let i=r+e*Sh/n,o=a?.[e]??1;t.push(M(p+Math.sin(i)*d*o,c,m+Math.cos(i)*f*o))}let h=M(p,c,m),g=o?s+(c-o[0].y)/l:0;for(let r=0;r<n;r++){let a=(r+1)%n;o?this.face(e,o[r],o[a],t[a],t[r],[u*r/n,s,u*(r+1)/n,g]):i&&r>0&&r<n-1&&this.lid(e,t[0],t[a],t[r],h,Th,eg,l)}o=t,s=g}if(i&&o){let[r,,,i=0,a=0]=t[t.length-1],s=M(i,r,a);for(let t=1;t+1<n;t++)this.lid(e,o[0],o[t],o[t+1],s,Th,eg,l)}}tube(e,t,n,r,i=7,a=r,o=!0,s=0){let c=R(t,n);if(F(t,n)<1e-5)return;let l=me(c),u=me(xh(Math.abs(l.y)>.95?M(0,0,-1):M(0,1),l)),d=xh(l,u),f=bh.get(typeof e==`string`?e:e[0]),p=(typeof e==`string`?yh[f]:e[2]??yh[f])*this.density,m,h,g,_;for(let c=0;c<=i;c++){let l=s+c*Sh/i,f=P(P(M(),u,Math.cos(l)),d,Math.sin(l)),v=P(t,f,r),y=P(n,f,a);g&&_?(this.face(e,g,v,y,_),o&&c>1&&c<i&&(this.lid(e,m,v,g,t,u,d,p),this.lid(e,h,_,y,n,u,d,p))):(m=v,h=y),g=v,_=y}}bar(e,t,n,r,i=r){let a=me(R(t,n)),o=me(xh(Math.abs(a.y)>.95?M(0,0,-1):M(0,1),a)),s=xh(o,a),c=Ch().makeBasis(tg(o),tg(a),tg(s)).setPosition(tg(L(t,n,.5)));this.transform(c,()=>this.box(e,0,0,0,r,F(t,n),i))}cable(e,t,n,r,i,a=9,o=4,s=0){let c=t;for(let l=1;l<=a;l++){let u=l/a,d=4*u*(1-u),f=N(L(t,n,u),s*d,-r*d,0);if(o<3){let t=M(0,i,0);this.face(e,c,f,P(f,t,1),P(c,t,1))}else this.tube(e,c,f,i,o,i,!1);c=f}}arc(e,t,n,r,i,a=32,o=0,s=Sh,c=!0){let l;for(let u=0;u<=a;u++){let d=o+(s-o)*u/a,f=Math.sin(d),p=Math.cos(d),m=(e,r)=>N(t,f*(n+e),r,p*(n+e)),h=[m(r/2,-i/2),m(r/2,i/2),m(-r/2,i/2),m(-r/2,-i/2)];if(l)for(let t=0;t<4;t++){let n=(t+1)%4;this.face(e,l[t],h[t],h[n],l[n])}c&&s-o<Sh-.001&&(u===0&&this.face(e,h[0],h[1],h[2],h[3]),u===a&&this.face(e,h[3],h[2],h[1],h[0])),l=h}}geometry(){let e=new ne;return e.setAttribute(`position`,new S(this.xyz,3)),e.setAttribute(`normal`,new t(this.normals,3,!0)),e.setAttribute(`uv`,new S(this.uv,2)),e.setAttribute(`ink`,new f(this.colors,4,!1)),e.setAttribute(`flux`,new f(this.emit,1,!1)),e.setIndex(this.indices),e.computeBoundingSphere(),e}build(e,t){let n=new ee(this.geometry(),e);return n.name=t,n}},q=(e,t=4)=>[`glow`,e,1,t];function og(e,t,n=M()){let r=new c;return r.name=e,r.position.copy(n),t.add(r),r}function sg(e){let t=new Set;e.traverse(e=>{e instanceof le&&e.skeleton.dispose(),(e instanceof ee||e instanceof oe||e instanceof o)&&t.add(e.geometry)});for(let e of t)e.dispose();e.clear()}function cg(e,t){let n=e>>1,r=t>>1,i=Math.abs(n-15.5),a=n<16?1:-1;(n+r*3)%4;let o=0xc2a494;i>=11&&(o=0xaf9280),i>=13&&(o=9465957),i>14&&(o=8413785),r<7&&(o=0x9c8072),r>19&&i>9&&(o=0x9b7e70),r>=24&&i>=7&&r+i>=33&&(o=9269346),r>=28&&i<6&&(o=0xae8c7c),r>29&&(o=8874333);let s=12+Math.floor(i/9);return r<s-2&&(o=6179913),r===s-2&&(o=5653319),r===s-1&&(o=i<10?5259334:6771025),r===s&&(o=i<3?7558995:5850953),r===s+1&&(o=i<3?9729127:i<10?7098961:8217178),r===s+2&&(o=i<3?0xad8979:i<10?7953236:9268576),r===s+3&&(o=i<3?0xbfa091:i<9?9530976:0x997968),r===s+4&&(o=i<10?0xad8878:0x997967),r===s+5&&i>4&&i<8&&(o=0xb7907e),r<=12&&i>=14&&(o=5324868),r<14&&i>1&&i<11&&(o=r===13?6638923:r===12?4535867:4864315),r>=14&&r<=18&&i<2&&(o=a<0?0xb18d7c:0xc8aa98),r===18&&i<1.8&&(o=0xcaa998),r===19&&i<2.8&&(o=i>1?8873043:0x997564),r===20&&i<2&&(o=0x9f7b6b),r===22&&i<3&&(o=0xb08a79),r===23&&i<4&&(o=i>3?9925474:7689799),r===24&&i<4&&(o=0xb39686),r===25&&i<2&&(o=0xbe9988),r===26&&i<2&&(o=0x997869),n>22&&n<29&&r===Math.floor(34-n*.69)&&(o=0x997065),n===24&&r===18&&(o=0xb59886),n===7&&r===17&&(o=0xb08d7d),n===8&&r===17&&(o=0xb99785),o}var lg=[`night`,`mantle`,`yoke`,`sleeve`,`trouser`,`shoe`,`stand`,`hand`,`latch`,`stock`,`cabinet`,`armour`,`weave`,`trim`,`socket`,`braid`];function ug(e,t,n,r,i){let a=Math.abs(31.5-t),o=(t+n*3)%4,s=0,c=.06,l=.69,u=e=>Math.min(e,63-e),d=4474701,f=(Math.floor(n/3)*17+Math.floor(t/4)*13)%7,p=r<.12?-1:+(r>.86);switch(e){case`night`:{d=2367267,l=.64,c=.03;let e=(Math.floor(t/3)*31+Math.floor(n/4)*13)%7;s=(e%3-1)*3+(t%3==0?-3:0),n>36&&(s-=6),n<16&&(s+=2),n>15&&n<29&&e<3&&(s+=4);break}case`mantle`:case`yoke`:{let r=e===`mantle`;d=r?3420984:3355191;let i=n-Math.floor(.076*a),c=u(t);if(s=f%3-1,c<11&&(s-=6),c<6&&(s-=7),n>37&&(s-=3),a>15&&n<12&&(s+=2),n<6&&(s-=5),i>7&&i<27&&a<24&&(s+=r?6:4),i>12&&i<24&&a<20&&a>5&&(s+=4),i>=26&&i<=30&&(s-=15),i===25&&(s+=4),i>30&&i<52&&a<14){let e=(i+Math.floor(a*.19))%9;e<2&&(s-=10),e===3&&(s+=4)}n>33&&a>=14&&a<23&&(s-=a%5<2?10:3),a===18.5&&i>27&&i<44&&(s-=7),r&&a<1.5&&(s=-19),r&&a===1.5&&(s=3),n>58&&(s-=11),a>23&&n<28&&o<2&&(s-=5),n>1&&n<15&&a>11&&a<14&&(s-=17),r||(n>=10&&n<22&&a<6&&(s=-14,n===11||a===5.5)&&(s=-2),n>17&&n<21&&a<3&&(s=5),a<3&&n>22&&n<53&&(s-=n%5<1?15:6),n>13&&n<25&&t>40&&t<48&&t%3<1&&(s-=11),n>7&&n<16&&t>17&&t<22&&(s-=7));break}case`trouser`:case`sleeve`:{d=e===`trouser`?3750209:4342859,l=.77,c=.025,s=(f%2-1)*2,n<9&&(s-=8),n>55&&(s-=9),a>20&&(s-=6);let r=n+Math.floor(t*.14);r%19<2&&a<14&&(s-=4),r%19==2&&a<10&&(s+=4),a<8&&(s+=3);let o=n+Math.floor((t<32?t:64-t)*.231);t<25&&n>12&&n<50&&a<21&&(o<21?s+=6:o<24&&(s-=7),o>39&&o<46&&(s+=4)),t>34&&t<53&&o>38&&o<54&&(s-=6),t>24&&t<42&&n>18&&n<36&&(l=.665),(t<12||t>52)&&(l=.831),(t===7||t===8||t===56)&&(s-=9),e===`sleeve`&&n>46&&(s-=7);let u=n+Math.floor((t<32?t:64-t)*.36);u%29==18&&t>5&&t<58&&(s-=12),u%29==19&&t>10&&t<55&&(s+=12),t>14&&t<51&&n>29&&n<39&&Math.floor((t+3)/4)%5==1&&(s-=4),t>16&&t<41&&n%16<2&&i>.47&&(s+=4),i<.25&&(s-=4);break}case`armour`:case`cabinet`:case`weave`:case`trim`:case`socket`:case`braid`:{let r=t>>1,a=n>>1,o=Math.min(r,31-r),u=Math.min(a,31-a),f=(r*7+a*11+(r>>2)*47)%17,p=e===`cabinet`||e===`armour`,m=i>.755?1:i<.239?-1:0,h=m*5+Math.round(2.4*Math.sin(r+a*43.69)),g=0;if(p){d=e===`armour`?5922403:8094342,l=.54,c=.341,s=h;let t=Math.min(o,u);a>21&&(s-=7),a<10&&(s+=3),o<6&&(s-=5),t<1&&(s-=28,g=-.19),t===1&&(s+=f%4==0?0:11,g=.031),t===2&&f<5&&(s+=22,g=.023),t===3&&f<5&&(s+=9,l=.37),m===1&&f<5&&(s+=12),m===-1&&f<8&&(s-=8);let n=r+Math.floor(a*.44);u>5&&o>6&&n===14&&f<7&&(s-=14),t>3&&a<14&&n<23&&(s+=5,l-=.06),t>2&&a>19&&r>12&&(s-=6),(o===2&&a>8&&a<13||u===1&&r>14&&r<21)&&(s+=15,c=.608,l=.365),a>=9&&a<18&&r===29-Math.floor(a*.78)&&(s+=a<13||f===5?19:6,l=.409,c=.545,g=-.027),e===`cabinet`?(Math.abs(u-5)+Math.abs(o-5)<3&&(s=-39,g=-.098,c=.52),o===5&&u===5&&(s=5),o===5&&u===7&&(s=39),a===24&&r>12&&r<20&&(s-=19),a===25&&r>11&&r<19&&(s+=19),a>=20&&a<=25&&r===22&&f<10&&(s-=19)):(Math.abs(a-7)+Math.abs(o-4)<2&&(s=-39,g=-.078),a===8&&o===4&&(s=23),r===4&&a>13&&a<22&&(s=-22,g=-.054),r===5&&a>13&&a<22&&(s=7))}else if(e===`socket`){d=5394777,l=.425,c=.69;let e=Math.floor(Math.hypot(r-15.5,a-15.5));s=e<3?-5:e<6?-49:e===6?29:e<9?-23:e===10?16:e<12?9:e<14?-29:0,s+=h+Math.floor((e>9?-1:1)*(15-a)*.95),(e===7||e===11)&&(g=.14)}else d=e===`weave`?6644324:e===`braid`?5460056:9341832,l=e===`trim`?.372:.72,c=e===`trim`?.72:.064,s=h,a%6==0&&o>3&&(s-=5),o<4&&(s-=12),(o<1||u===0)&&(s-=18,g=-.083),(o===1||a===1)&&(s+=19),o===5&&a%3==0&&(s+=17),f<2&&o>5&&(s-=7),e===`braid`&&a>8&&a<24&&(a%8<2&&(s-=9),a%8==3&&o>9&&(s+=7)),e===`trim`&&f%4==2&&o<3&&(s+=38);let _=e=>H(e+s,0,255);return[_(d>>16)*65536+_(d>>8&255)*256+_(d&255),l,c,g]}case`shoe`:case`hand`:d=2960433,l=.51,c=.07,n>52&&(s-=10),((n+Math.floor(t*.18))%13==2||t===4)&&a>11&&(s+=7),n>32&&n<43&&(s+=a<12?6:-3);break;case`stand`:d=3619908,l=.57,n<5&&(s+=8),(n===5||n>55)&&(s-=7),n===54&&(s+=6),a<2&&(s-=4),a>16&&n<13&&(s-=5);break;case`latch`:case`stock`:d=e===`latch`?6710890:3618618,l=.49,c=e===`latch`?.47:.62,(a>22||n<5||n>55)&&(s-=6),(a===23.5||n===6)&&(s+=13),n>18&&n<36&&a<11&&(s-=7),e===`stock`&&n>38&&n<43&&(s+=5)}let m=s+p+(i<.23?-3:0);return[H((d>>16)+m,0,255)*65536+H((d>>8&255)+m,0,255)*256+H((d&255)+m,0,255),l,c,(r-.5)*.014]}var dg=128,fg=16384,pg={cast:[9869207,.51,.78],black:[4803920,.43,.65],cement:[0x998f82,.91,0],porcelain:[0xd8d4c8,.38,.12],scale:[8750468,.55,.61],slate:[8417123,.63,.44],wet:[7635078,.26,.6],grate:[7435385,.56,.75],vent:[6645608,.51,.6],rib:[9143680,.53,.81],paint:[0xd5c8b9,.52,.44],rust:[9984059,.76,.34],hazard:[0xd59d42,.64,.42],cable:[4210497,.48,.36],glass:[4679019,.18,.77],glow:[0xffffff,.4,0],hide:[4273975,.61,.03],canvas:[8024933,.86,.04],suit:[4540497,.62,.12],hair:[3157041,.55,.08],skin:[0xd3b099,.65,0],face:[0xd5b79f,.65,0],iris:[0x9e806d,.58,0],stitch:[4867653,.78,.01],dwelling:[8024940,.68,.46],shaft:[7566448,.66,.52],copper:[0xa86647,.48,.76],brine:[6780795,.15,.54],letter:[4800310,.81,.04],eye:[0xb8c4c4,.25,.7],paper:[0xcbbfa1,.88,0],lapel:[7630965,.66,.04],stripe:[0xaf4e30,.61,.28],motor:[6905429,.52,.66],fabric:[0xbebbc2,.75,.04],cloth:[5723220,.76,.03],ash:[8814713,.83,.05],slick:[4278355,.23,.72],jaw:[5916998,.62,.38],seam:[7305080,.4,.78],shell:[0xb8b2a3,.42,.22],mirror:[5461336,.26,.76],vein:[6575436,.44,.37],lattice:[4802113,.56,.69],rotor:[6578007,.39,.83],spine:[5395032,.45,.69],flesh:[9990239,.58,.05],joint:[5919826,.61,.4],hot:[0xffc984,.34,.3,0,2.2],chalk:[0xcfc7b4,.74,.08],shard:[5858404,.29,.62],gauge:[4341818,.45,.56],sill:[0xa6a6a1,.52,.67],weather:[8485232,.84,.15],venturi:[8815492,.53,.71],plaque:[0xa18766,.64,.53],pavers:[0xa79e8b,.76,.17],sluice:[6388604,.36,.54],fireclay:[0xcfbea8,.57,.06],keel:[9736337,.43,.73],index:[5265500,.32,.7],moult:[6185570,.41,.47],enamel:[0xe2dfd5,.33,.072],doll:[0xe3dfd6,.43,.05],mourning:[0xcfcabe,.51,.19],obsidian:[2631466,.265,.41],sinew:[3683641,.36,.23],formwork:[0xbcb9b0,.92,0],limestone:[0xd1cbbd,.85,0]},mg=(e,t)=>(e%t+t)%t;function hg(e,t,n){let r=Math.imul(e+6,0x5f356495)^Math.imul(t+5,0xe336beb9)^n;return r=Math.imul(r^r>>>16,0x7feb352d),(((r=Math.imul(r^r>>>15,0x846ca68b))^r>>>16)>>>0)/0xffffffff}var gg=e=>Math.min(255,Math.max(0,Math.round(e))),_g=(e,t)=>gg((e>>>16)*t)*65536+gg((e>>8&255)*t)*256+gg((e&255)*t);function vg(e,t,n){return gg(V(e>>>16,t>>>16,n))*65536+gg(V(e>>8&255,t>>8&255,n))*256+gg(V(e&255,t&255,n))}var yg=(e,t,n,r,i)=>{let a=Math.abs(Math.min(e,n-1-e)-i),o=Math.abs(Math.min(t,r-1-t)-i);return a*a+o*o},bg=[4341303,7163448,9459262,0xaa7654,7168602],xg={0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[31,1,2,6,1,17,14],4:[2,6,10,18,31,2,2],5:[31,16,30,1,1,17,14],6:[6,8,16,30,17,17,14],7:[31,1,1,2,4,4,4],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[14,16,16,16,16,16,14],D:[28,18,17,17,17,18,28],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,14],H:[17,17,17,31,17,17,17],I:[14,4,4,4,4,4,14],J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,21,19,17,17,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,27,17],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],"/":[1,1,2,4,8,16,16],"-":[0,0,0,31,0,0,0],".":[0,0,0,0,0,6,6],"+":[0,4,4,31,4,4,0],"°":[6,9,6,0,0,0,0],"?":[14,17,1,2,4,0,4],">":[16,8,4,2,4,8,16],"<":[1,2,4,8,4,2,1]};function Sg(e,t,n,r,i,a=1,o=a){return e=Math.floor((e-r)/a),(t=Math.floor((t-i)/o))<0||t>=7||e<0||e>=n.length*6||e%6>4?!1:!!((xg[n[Math.floor(e/6)]]?.[t]??0)&1<<4-e%6)}function Cg(e,t,n){let r=e>>1,i=t>>1,a=Math.abs(r-15.5),o=(r*5+i*3)%7,s=0xcda78f;a>10&&(s=0xb3907d),(a>13||i>=24&&a>8)&&(s=0x9b7767),i>=26&&a>7&&(s=9333341),i>28&&(s=a<6?0xab8b7c:7492681),i>=6&&i<10&&a<10&&(s=0xd8b597);let c=10+Math.floor(a/9);return i<6&&(s=9400419),i>=c-1&&i<=c+4&&(s=i===c-1?0xa8826b:i===c+4?8873048:7361100,i===c&&a>2&&a<11&&(s=4863281),i===c+2&&a>2&&a<10&&(s=4994616),a<=2&&(s=i<c+3?0xb38976:0xd7b9a1)),i===c+5&&a>3&&(s=0xa47c69),i>14&&i<19&&a<2&&(s=r<16?0xe0b99f:0xb18673),i===19&&a<3&&(s=9463385),i===20&&a<1&&(s=0x9a7362),i===23&&a<4&&(s=n?6638148:8738381),i===24&&a<3&&(s=0xd6a181),i===25&&a<2&&(s=0xaf816b),a>8&&i>=18&&i<21&&a+i>28&&(s=o<2?0xa17869:9594968),n&&(i===17&&a>5&&a<10&&(s=9333085),i===18&&a>7&&a<12&&(s=9727325),a>4&&a<9&&Math.floor(a)===Math.floor((i-11)/2)&&i<26&&(s=8740691),i===7&&a<7&&(s=0xb09077),i===24&&a>3&&a<6&&(s=8413263),s=vg(s,8672839,.22)),[vg(s,0xb8b3ad,.15),.7,0,0,0,1]}function wg(e,t,n){let r=e>>1,i=Math.floor(t*.75),a=Math.abs(r-15.5),o=+!!n,s=i<4?.89:i>42?.73:a>12?.84:a>10?.937:1,c=0;if(i>=9&&i<=28&&a<3&&(s+=r<16?.03:-.048),a>=2&&a<11){let e=i-(21-Math.floor((a-2)*.182)+o);e>=-4&&e<4&&(s-=.069),e===-2&&a<8&&(s-=.079),e===-1&&a<8&&(s+=.119),e===0&&a<9&&(c=-.103,s=a<4?.51:a<7?.18:.38),e===1&&a<7&&(s+=.08),e===2&&a<=8&&(s-=.11),n&&e>=-2&&e<=1&&a<8&&(s=e===0&&a<7?.58:.19)}return i===30&&a<2&&(s=a>1?.58:.76),i===29&&a<1&&(s=1.07),i===32&&a<1&&(s=.848),i===35&&a<4&&(s=a>3?.6:.248,c=-.116),i===36&&a<3&&(s=1.064),i===37&&a<2&&(s=.823),(r===7&&i===26||r===8&&i===27||r===23&&i===33)&&(s=.18),n&&(i>36&&a>=3&&a<10&&(i===40||r%3==0)&&(s*=.47),i<3||a>14)&&(s*=.394),[_g(n?0xd0c9c1:0xe4e1d8,s),n?.499:.44,n?.12:.063,c,0,s<.48?.76:1]}function Tg(e,t,n,r,i){if(e===`face`||e===`iris`)return Cg(t,n,e===`iris`);if(e===`glow`)return pg.glow;if(e===`doll`||e===`mourning`)return wg(t,n,e===`mourning`);if(e===`enamel`||e===`obsidian`||e===`sinew`){let[i,a,o]=pg[e],s=hg(t,n,r),c=hg(t>>2,n>>2,r);if(e===`enamel`){let e=s>.993,l=hg(t>>1,n>>1,r)>.992;return[_g(i,.962+.05*c-(e?.39:l?.076:0)),a+.16*c,o,e?-.142:l?-.025:.018*(c-.5),0,1]}let l=(t+Math.floor(2*Math.sin(n*.21)))%6;if(e===`sinew`){let e=l===0,t=n%18==1;return[_g(i,e?.46:t?.68:l===2?1.31:.89+c*.32),a,o,e?-.195:t?-.081:.051]}let u=s>.977;return[_g(i,u?1.875:.86+c*.257+s*.146),a+.16*c,o,u?-.062:.02*(c-.5)]}if(e===`still`)return[cg(t,n),.87,0];if(lg.includes(e))return ug(e,t,n,hg(t,n,r),hg(t>>2,n>>2,r));let[a,o,s,c=0,l=0]=pg[e],u=(e,t)=>hg(e,t,r),d=(e,r=1)=>u(Math.floor(t/e),Math.floor(n/(e*r))),f=u(t,n),p=d(2),m=d(5,2),h=u(t,Math.floor(n/21)),g=f*.25+p*.25+m*.25+h*.25,_=Math.floor(g*4.99),v=Math.floor((p*.6+f*.4)*6)/6,y=a,b=o,x=s,S=c,C=l,w=1,T=1+(v-.43)*.13,E=e=>Math.min(e,i-e-1),D=Math.sin(t*.21+Math.sin(n*.2)*1.7+n*.11)+Math.sin(n*.56+t*.17),O=(e=1)=>{y=vg(y,bg[_],e),b=V(b,.8,e),x*=1-e*.64,S-=e*.12},k=(e,t)=>{T*=e,S-=t,b+=.14,w*=e*.4+.6},A=(e,t=.14)=>{T*=e,S+=t,b-=.18},j=(e,t,n,r,i)=>{let a=yg(e,t,n,r,i);a<=1?a===0?k(.41,.4):A(1.4):a<=4&&k(.55,.2)};switch(e){case`formwork`:case`limestone`:{let r=e===`formwork`,i=u(t>>3,0),a=u(t>>1,n>>6),o=.43*d(13,2)+.32*d(7,3)+.25*m,s=.42*u(t,1)+.34*a+.24*h;if(T*=.872+.206*o+.06*(i-.34),s<.34&&(T*=.75+.39*s+.14*f),o>.698&&f>.23&&(y=vg(y,0xf1ede0,.47),b=.99),(f<.019||p<.006)&&k(.712+.15*p,.062),r){t%8==0&&f+i<1.15&&k(.931,.039),n%64==0&&k(.67,.183),n%64==1&&f>.26&&A(1.09,.035);let e=Math.abs(t%32-12),r=n%32-8;e<=1&&Math.abs(r)<=1&&(e+Math.abs(r)<2?k(.39,.38):A(1.11,.09)),e<=1&&r>1&&r<20*i&&f>.25+r*.022&&(y=vg(y,6571314,.43),b=.73)}else{let e=mg(Math.floor(.38*n+2.1*Math.sin(n*.17)+.65*Math.sin(n*.97)+27),128);t===e&&n<73&&p>.13&&k(.641,.086),t===e-1&&n<63&&p<.52&&A(1.12,.085),D*o>.851&&(T*=.944)}break}case`pavers`:{let e=n>>5,r=mg(t+e%2*32,i),o=r>>6,s=r%64,c=n%32,l=Math.min(s,63-s,c,31-c),d=u(o,e);y=vg(a,d>.62?6382177:6505781,.08+.29*d),l===0&&k(.48,.38),l===1&&A(1.12),d<.55&&j(s,c,64,32,3),m+h*.41<.44&&O(.23);let g=Math.sin(t*ng/64+Math.sin(n*ng/32))+.67*Math.cos(n*ng/64)+p*.3;g<-.9&&(T*=.79,b=.24,x=.26),g>1.25&&l<6&&f<.34&&k(.75,.13);break}case`sluice`:{let e=t%64,r=n%64,i=Math.min(e,63-e),a=Math.min(i,r,63-r);if(a===0?k(.4,.49):a===1&&A(1.18),i>5&&i<13&&r>4&&r<59&&(r%4<2?k(.32,.45):(y=9472887,A(1.08))),(i===14||i===4)&&k(.72,.15),i>18&&i<29&&r>1&&r<62){let e=(r+Math.floor(i*.56))%7;e===0&&k(.83,.12),e===1&&A(1.13)}j(e,r,64,64,3);let o=Math.cos((t-9)*ng/32)+Math.sin(n*ng/64+Math.cos(t*ng/128))*.84+p*.36;o<.61?(b=.17+(o+1)*.018,T*=.88):o<.8&&(y=vg(y,0xcbd1ae,.42),b=.85),g<.31&&O(.39);break}case`fireclay`:{let e=n>>6,r=mg(t+32*e,i),a=r%64,o=n%64,s=Math.min(a,63-a),c=Math.min(o,63-o),l=s+c-11,d=Math.min(s,c,l);y=vg(y,0x9a694e,u(r>>6,e)*.3),l<-1&&(y=6707020,x=.51,b=.71,S=-.2),(d===0||l===-1)&&(k(.36,.46),y=0xa36d52),(d===1||l===-2)&&A(1.26),d===4&&k(.76,.175),d>3&&d<10&&s+c===24&&k(.74,.13),s+c<=3&&(y=4078652,k(.58,.4)),d>1&&m+h*.2<.32&&O(d<7?.43:.25),d>9&&g>.36&&(b=.44,T*=1.043);break}case`keel`:{let e=t%32,r=t>>5,i=mg(n+r%2*32,64),a=Math.min(e,31-e);if((a<2||i===0)&&k(.43,.42),(a===2||i===1)&&A(1.21,.17),a>5){let e=(i+Math.round((16-a)*.7))%32;e<4&&(y=7828076,k(.8,.18)),e===4&&A(1.16)}a===4&&(y=0xb89963,b=.41),j(e,i,32,64,5),g<.32&&O(.46),i>19&&i<24&&a>7&&f>.22&&(y=r===2?0xb47947:5393737);break}case`index`:{let e=n%64,r=t%32,i=t>>5,a=Math.min(r,31-r,e,63-e);a?a===1&&A(1.47):k(.35,.39),(r<5||e<10)&&(T*=.81,b=.41),(r===4||e===9||r===24&&e<37)&&k(.61,.18),r>6&&r<28&&e>2&&e<7&&(u(t,n>>6)<.36?(y=8950679,b=.76):r%3&&k(.75,.13)),(r===13||r===15)&&e>18&&e<46&&(y=9546670,x=.58,b=.34,i===0&&e>29&&e<35&&(C=.72)),e>=54&&e<=60&&r>20&&r<27&&j(r-20,e-54,7,7,3),h<.08&&A(1.072,.008);break}case`moult`:{let e=n%32,r=mg(t+(n>>5)%2*16,32),i=Math.abs(r-15.5),a=Math.abs(e-(24-Math.round(i*i/12))),o=(1-Math.sin(t*ng/32-Math.sin(n*ng/32)*.93)**2)**5;y=vg(y,4534069,o*.44),T*=.84+Math.min(1,a*.11)*.21,S+=o*.17,a?a===1?A(1.35,.2):a<4&&(y=7432289,b=.34):(k(.41,.41),y=5519157),i<1.2&&e<17&&(k(.65,.23),y=4797240),f<.14&&g<.5&&(y=vg(y,3353901,.44));break}case`cast`:case`scale`:case`paint`:case`slate`:case`wet`:case`sill`:case`porcelain`:case`seam`:{let r=e===`scale`?16:e===`seam`?32:i,a=e===`sill`||e===`seam`?16:i,o=(t+(Math.floor(n/a)%2?r/2:0))%r,s=n%a,c=Math.min(o,r-o-1,s,a-s-1),l=e!==`porcelain`&&e!==`seam`;if(c===0&&k(.34,.42),c===1&&(o===1||s===1?A(1.24):k(.71,.12)),c===2&&g<.38&&k(.81,.05),(o===5||o===r-6)&&s>6&&s<a-6&&e===`seam`&&A(1.41),e===`sill`&&s===7&&o%6<4&&k(.49,.45),l&&c<5&&g<.27+.06*(4-c)&&O(.93),c>=2&&g<.17&&O(.65),r>=32&&j(o,s,r,a,4),e===`wet`||e===`slate`){let i=Math.cos(t*.147+Math.cos(n*.2))+Math.sin(n*.33-t*.11)+Math.cos(n*.11+Math.sin(t*.23))+(f-.5)*.92;e===`wet`&&c>=2&&i>1.04?(b=.22+v*.09,x=.42,T*=.97,S+=.015):b=e===`wet`?.36+g*.16:.49+g*.22,(s===11||s===a-7)&&o%16<7&&A(1.2),Math.abs(o-r*.5)<13&&s<6&&s>0&&k(.33,.5)}e===`porcelain`&&s>8&&s<24&&o>r-13&&o<r-9&&o%2==1&&k(.51,.12),e===`paint`&&o>5&&s===9&&o<26&&o%7!=1&&(y=7421227);break}case`cement`:case`weather`:case`chalk`:{let r=t%64,i=n%32;T+=Math.floor((m+h)*3)*.04-.1,(r===0||i===0)&&k(.64,.31),(r===1||i===1)&&A(1.08),n%32<11&&h<.205&&f<.63&&O(.34),e!==`chalk`&&yg(r,i,64,32,7)<2&&k(.42,.42),f<.027&&k(.62,.21),(g<.19||n>94&&g<.3)&&O(.69),e===`weather`&&(n%64>52&&g<.77&&(y=vg(y,3224884,.44)),r<6&&i>6&&i<26&&k(.46,.3),(t===76||t===78)&&n>16&&n<48&&(y=0xaba491)),t===Math.floor(n*.43+Math.sin(n*.47))+21&&n>46&&n<93&&k(.5,.3);break}case`black`:case`copper`:case`cable`:case`rust`:case`slick`:case`brine`:case`glass`:case`shard`:if(e===`copper`||e===`black`)t%32==0&&k(.63,.2),t%32==1&&A(1.14),(g<.16||t%32<4&&g<.31)&&O(.75),e===`copper`&&D+h>1.9&&(y=vg(y,4489075,.64));else if(e===`rust`)y=vg(4275769,0xb76843,Math.floor((f*.16+p*.34+m*.5)*5)/5),g<.19&&k(.76,.24);else if(e===`cable`)(t+n*2)%8<2&&k(.68,.18);else{let r=e===`brine`||e===`slick`;D+h>1&&r&&(b+=.045,T*=1.08),h>.72&&(T*=1.09),e===`shard`&&t%16+Math.floor(n/4)===8&&A(1.3),e===`glass`&&t%16<2&&k(.48,.4)}break;case`hazard`:case`stripe`:(t+Math.floor(n*.75))%24<11&&(y=2500129),(g<.27||(t+n)%29==0&&f<.3)&&(y=6710627,x=.77,b=.5),E(n)<2&&k(.47,.15),(n===3||n===i-3)&&A(1.31);break;case`grate`:case`vent`:case`lattice`:case`rib`:case`joint`:case`spine`:case`venturi`:{let r=e===`grate`||e===`lattice`||e===`joint`,a=t%(r?8:32),o=n%(r?4:8),s=e!==`joint`&&e!==`rib`&&e!==`spine`;a>1&&o>1&&o<(r?5:6)&&k(s?.19:.68,s?.63:.24),o===0&&A(1.31),a===0&&k(.54,.31),a===2&&o<2&&A(1.31),(e===`spine`||e===`venturi`)&&(E(t)<6&&k(.56,.23),t===i/2&&A(1.61)),g<.18&&O(.64);break}case`hide`:case`canvas`:case`suit`:case`cloth`:case`fabric`:case`stitch`:case`lapel`:case`ash`:{let r=Math.sin(n*.34+t*.079+Math.sin(t*.28)*.53)+.7*Math.cos(n*.24+t*.26);T+=(Math.floor(r*2)+1)*(e===`hide`?.04:.064),(t+Math.floor(n*.76))%4==0&&e!==`hide`&&(T*=.95),(E(t)===2||e===`suit`&&n===15)&&k(.49,.25),E(t)===3&&n%4<=2&&A(1.54,.07),(e===`stitch`||e===`lapel`)&&E(t)===9&&n%5<3&&A(1.47),(e===`lapel`||e===`suit`)&&(t===11||t===12)&&n%32<18&&A(1.27),g<.22&&O(.43);break}case`hair`:{let e=t+Math.floor(Math.sin(n*.1));T=.63+Math.floor(u(e,0)*5)*.14+(Math.abs(n-19+Math.sin(t*.31)*3)<3?.32:0),e%5==0&&k(.58,.12);break}case`skin`:case`flesh`:case`jaw`:case`vein`:case`shell`:if(T=1+Math.round(D*2)*.021,e===`vein`||e===`shell`||e===`jaw`){let r=t/i*10+Math.cos(n*.25)*.7+Math.sin(n*.11);Math.abs(r-Math.round(r))<.1&&k(.68,.16),e===`shell`&&n%32<2&&k(.62,.19),e===`jaw`&&n%6==2&&A(1.24)}e===`flesh`&&f<.42&&(y=vg(y,7488320,.23));break;case`dwelling`:case`shaft`:case`mirror`:{let r=e===`dwelling`,i=r?16:32,a=r?14:32,o=t%i,s=n%a,c=u(t-o,n-s);T*=.74+Math.floor(c*5)*.08,(o<3||s<3)&&k(.44,.33),(s===3||s===a-1)&&A(1.28),o===3&&A(1.22),o===i-1&&k(.45,.36),c>.47&&s>3&&s<a-5&&o>3&&o<i-1&&k(.53,.34),r?(o>5&&o<14&&s>5&&s<10&&(k(.25,.53),o!==10&&c<.105&&(C=c<.04?2.4:.49,y=c<.024?9948368:0xffb061,T=1)),(s===11||s===12)&&c>.68&&o>4&&A(1.6)):((o===22||o===24)&&k(.33,.27),(o===19||o===25)&&A(1.32),c<.3&&o>6&&o<15&&s>4&&s<23&&s%3<2&&k(.24,.27),(o===19||o===20)&&s>6&&s<20&&c<.046&&(y=0x9cdae3,C=1.45));break}case`eye`:case`motor`:case`rotor`:case`gauge`:{let r=t-i*.5,a=n-i*.5,o=Math.hypot(r,a),s=Math.atan2(r,a);o>i*.46&&k(.4,.13),Math.floor(o)%8<2&&k(.34,.44),o<10*T&&(y=e===`gauge`?0xa9c6be:6568233,b=.26),o>i*.27&&o<i*.39&&Math.cos(s*19)>.18&&A(1.49),o>i*.42&&o<i*.44&&A(1.63),e===`eye`&&o<i*.14&&(y=0xff7954,C=3);break}case`paper`:case`plaque`:case`letter`:(E(t)<4||E(n)<4)&&k(.56,.16),n<28&&n>14&&t>12&&t<110&&(y=e===`plaque`?8140837:4146501),(Sg(t,n,`K-041`,19,17,3,1)||Sg(t,n,`B 17`,21,35,4,5))&&(y=0xe8cfa0,A(1.12)),n>80&&n<110&&t>16&&t<113&&n%5<2&&f>.3&&k(.38,.1),g<.24&&O(.45);break;case`hot`:D+h<-.4&&(C=.4,y=9712144),g>.73&&(y=0xfff3b3,C=4.6)}return[_g(y,T),H(b,.08,1),x,S+(f-.5)*(e===`skin`?.009:.049),C,w]}var Eg=new Set([`letter`,`dwelling`,`plaque`,`paper`,`weather`,`mirror`,`shaft`,`brine`,`motor`,`gauge`,`rotor`,`pavers`,`sluice`,`fireclay`,`keel`,`index`,`moult`,`formwork`,`limestone`]);function e_(e,t,n,r,i){let a=Eg.has(e)?128:64,o=xe(501,e),s=dg/a,c=fg*t,l=new Float32Array(a*a);for(let t=0;t<a;t++)for(let i=0;i<a;i++){let[u,d,f,p=0,m=0,h=1]=Tg(e,i,t,o,a);l[i+a*t]=p;for(let e=0;e<s;e++)for(let a=0;a<s;a++){let o=(c+(127-t*s-e)*dg+i*s+a)*4;n[o]=u>>>16,n[o+1]=u>>>8&255,n[o+2]=u&255,n[o+3]=gg(m*32),r[o]=gg(h*255),r[o+1]=gg(d*255),r[o+2]=gg(f*255),r[o+3]=gg((p+.68)*225)}}for(let e=0;e<a;e++)for(let t=0;t<a;t++){let n=l[mg(t-1,a)+a*e]-l[mg(t+1,a)+a*e],r=l[t+mg(e+1,a)*a]-l[t+mg(e-1,a)*a],o=1/Math.hypot(n,r,1.45);for(let a=0;a<s;a++)for(let l=0;l<s;l++){let u=(c+(127-e*s-a)*dg+t*s+l)*4;i[u]=gg(127.5+127.5*n*o),i[u+1]=gg(127.5+127.5*r*o),i[u+2]=gg(127.5+184.875*o),i[u+3]=255}}}function t_(t,n){let r=new se(t,dg,dg,vh.length);return r.name=n,r.format=C,r.type=v,r.generateMipmaps=!0,r.magFilter=T,r.minFilter=e,r.anisotropy=4,r.wrapS=r.wrapT=l,r.needsUpdate=!0,r}function n_(){let e=()=>new Uint8Array(fg*4*vh.length),t=e(),n=e(),r=e();return vh.forEach((e,i)=>e_(e,i,t,n,r)),{base:t_(t,`Pigment and light`),orm:t_(n,`Occlusion / Roughness / Metal`),normal:t_(r,`Normal`)}}var r_={old:{source:[.49,.68,-.81],sun:[4.9,3.72,2.57],sky:[.39,.51,.63],bottom:[.14,.12,.095],fog:[.101,.14,.179],horizon:[.49,.373,.243],rays:[1.24,.719,.325],absorb:.0046,weight:1.03,grade:[1.025,1,.98],light:1.35,glow:.42},growth:{source:[-.56,.44,-.86],sun:[6.1,4.95,3.68],sky:[.53,.67,.71],bottom:[.26,.185,.134],fog:[.123,.186,.221],horizon:[.62,.52,.39],rays:[1.48,.922,.454],absorb:.0044,weight:1.1,grade:[1.04,1.02,.995],light:1.24,glow:.5},hive:{source:[.32,.9,-.46],sun:[2.92,4.26,4.1],sky:[.26,.465,.5],bottom:[.069,.119,.132],fog:[.027,.063,.075],horizon:[.113,.286,.238],rays:[.31,.89,.95],absorb:.0062,weight:1.33,grade:[.99,1.02,1.014],light:1.52,glow:.4},ivory:{source:[-.38,-.85,-.43],sun:[3.57,4.97,5.6],sky:[.22,.275,.34],bottom:[.48,.61,.65],fog:[.154,.23,.262],horizon:[.32,.46,.48],rays:[.83,1.31,1.5],absorb:.0048,weight:1.16,grade:[.98,1.008,1.005],light:1.45,glow:.56}},i_={tenements:{source:[.52,.32,-.73],sun:[4.4,2.88,1.55],sky:[.275,.344,.421],bottom:[.132,.084,.054],fog:[.071,.093,.119],horizon:[.54,.284,.158],rays:[1.34,.611,.241],absorb:.0049,weight:.98,grade:[1.022,1,.982],light:1.26,glow:.41},cleft:{source:[.296,1,.278],sun:[6.5,5.96,5.13],sky:[.51,.56,.636],bottom:[.082,.09,.128],fog:[.216,.237,.243],horizon:[.699,.639,.491],rays:[1.16,1.105,.971],absorb:.0087,weight:1.43,grade:[1.016,1.005,.99],light:1.48,glow:.41},waterworks:{source:[-.62,.86,-.52],sun:[4.23,5.95,6.54],sky:[.675,.982,1.08],bottom:[.242,.389,.414],fog:[.211,.393,.437],horizon:[.687,.867,.816],rays:[.77,1.21,1.28],absorb:.0055,weight:.91,grade:[.972,1.012,1.017],light:1.41,glow:.39},kiln:{source:[-.43,-.56,-.77],sun:[6.78,2.21,.73],sky:[.392,.279,.243],bottom:[.913,.316,.126],fog:[.153,.057,.033],horizon:[.89,.235,.053],rays:[2.23,.556,.132],absorb:.0058,weight:1.15,grade:[1.045,1,.973],light:1.13,glow:.56},spine:{source:[.62,.58,-.52],sun:[6.74,6.32,5.38],sky:[.686,.708,.936],bottom:[.259,.264,.365],fog:[.289,.274,.34],horizon:[.826,.711,.51],rays:[1.36,1.263,.91],absorb:.0037,weight:.95,grade:[1.018,.998,1.006],light:1.37,glow:.37},vault:{source:[.14,.96,-.49],sun:[1.29,3.47,3.29],sky:[.138,.331,.376],bottom:[.044,.122,.147],fog:[.013,.049,.058],horizon:[.03,.214,.193],rays:[.205,.868,.77],absorb:.0078,weight:1.18,grade:[.976,1.016,1.007],light:1.31,glow:.4},rookery:{source:[-.51,.41,-.71],sun:[4.98,2.51,2.03],sky:[.297,.243,.427],bottom:[.218,.077,.095],fog:[.099,.043,.081],horizon:[.49,.125,.098],rays:[1.31,.283,.296],absorb:.0067,weight:1.01,grade:[1.022,.975,1.019],light:1.26,glow:.44},deep:{source:[.52,-.34,-.84],sun:[4.04,4.59,2.36],sky:[.182,.233,.238],bottom:[.45,.473,.206],fog:[.076,.094,.054],horizon:[.518,.563,.182],rays:[1.24,1.39,.433],absorb:.0056,weight:1.28,grade:[1.004,1.02,.93],light:1.29,glow:.46}};function a_(e){let t=structuredClone(i_[e.stage]??r_[e.theme]),n=new Se(xe(e.source,e.seed,e.epoch,`skylight`));return e.stage===`dock`&&Object.assign(t,{source:[-.29,.32,-.88],sun:[3.1,2.2,1.21],sky:[.34,.386,.43],absorb:.009,light:1.54}),e.stage===`lesson`&&Object.assign(t,{source:[.38,.42,-.84],sun:[5,3.76,2.58],absorb:.006,light:1.45}),t.absorb*=n.range(.94,1.08),e.stage!==`cleft`&&(t.source[0]+=n.range(-.08,.08)),t}var o_=0xb2eff6,s_=0xffad61,c_=0xf45c35,l_=0xffecd0,u_=0xd4f7fa,d_=(e,t,n,r=7,i=0)=>({...M(e.x,e.y,e.z),rgb:t,power:n,flux:n,span:r,wave:i}),f_=class{recipe;fixed=[];live=[];positions=Array.from({length:8},()=>new x);values=Array.from({length:8},()=>new A);pools=new x(-1,-1,0,0);sun=new A;color=new y;constructor(e){this.recipe=e,this.sun.set(...e.source).normalize()}add(e,t,n,r=6,i=0){let a=d_(e,t,n,r,i);return this.fixed.push(a),a}flash(e,t,n,r=6){this.live.push(d_(e,t,n,r))}select(e,t,n=0){let r=[],i=e.position;for(let e of[this.fixed,this.live])for(let t of e){let a=pe(t,i);if(a>(t.span+23)**2||t.power<=0)continue;let o=t.power/(a+6)*H(1-a/(t.span+23)**2);if(r.length===9&&r[8].weight>=o)continue;let s=r.findIndex(e=>e.weight<o);s<0&&(s=r.length);let c=n&&e===this.fixed&&t.span>=4.2&&t.flux>5.8?t.flux/(a+8)*H(1-a/(t.span+14)**2):0;r.splice(s,0,{o:t,weight:o,pool:c}),r.length>9&&r.pop()}if(this.pools.set(-1,-1,0,0),n){let e=r.slice(0,8).filter(e=>e.pool>1e-4).sort((e,t)=>t.pool-e.pool),t=e[n]?.pool??0;for(let i=0;i<Math.min(n,e.length);i++){let n=e[i],a=n.pool,o=H((a-t)/(.16*a+.003))*H((a-.002)*82);o<=.001||(this.pools.setComponent(i,r.indexOf(n)),this.pools.setComponent(i+2,o))}}let a=r[8]?.weight??0;for(let e=0;e<8;e++){let n=this.positions[e],i=this.values[e],o=r[e];if(!o){i.set(0,0,0),n.set(0,0,0,.1);continue}let{o:s,weight:c}=o,l=1+s.wave*(Math.sin(t*5+s.x)*.28+Math.sin(t*16.75+s.z)*.12-.5),u=Math.min(1,(c-a)*9/Math.max(c,1e-5));n.set(s.x,s.y,s.z,s.span),this.color.setHex(s.rgb),i.set(this.color.r,this.color.g,this.color.b).multiplyScalar(s.power*l*u)}}},p_=18432,m_=[[1,0,0,1],[-1,0,0,-1],[0,1,0,32],[0,-1,0,-32],[0,0,1,576],[0,0,-1,-576]],h_=(e,t,n)=>e+32*t+576*n,g_=(e,t,n)=>e>=0&&e<32&&t>=0&&t<18&&n>=0&&n<32,__=Float64Array.from({length:256},(e,t)=>(t/255)**2.2),v_=e=>__[e>>>16],y_=e=>__[e>>8&255],b_=e=>__[e&255],x_=e=>Math.round(255*H(Math.sqrt(Math.max(0,e))*.5)),S_;function C_({occ:e,emitters:t,x0:n,y0:r,z0:i,s:a,light:o,sky:s,sun:c}){let l=S_??=new Float32Array(p_*10);l.fill(0);let u=l.subarray(0,p_*3),d=l.subarray(p_*3,p_*6),f=l.subarray(p_*6,p_*9),p=l.subarray(p_*9),m=new Uint8Array(p_*4),h=new Uint8Array(p_*4),g=t.filter(e=>e.flux>0).map(e=>({...e,r:v_(e.rgb),g:y_(e.rgb),b:b_(e.rgb)}));for(let t=0,l=0;t<32;t++)for(let d=0;d<18;d++)for(let f=0;f<32;f++,l++){let p=e[l];if(!p)continue;let m=1;for(let n=1.1;n<45;n+=1.08){let r=Math.round(f+n*o.x),i=Math.round(d+n*o.y),a=Math.round(t+n*o.z);if(!g_(r,i,a))break;let s=h_(r,i,a);if(s!==l&&e[s]){m=0;break}}let h=s[0]*.65,_=s[1]*.65,v=s[2]*.65;if(m){let e=.46*Math.abs(o.y)+.17;h+=e*c[0],_+=e*c[1],v+=e*c[2]}for(let e of g){let o=(n+a*(f+.5)-e.x)**2+(r+a*(d+.5)-e.y)**2+(i+a*(t+.5)-e.z)**2;if(o>e.span**2)continue;let s=e.flux*1.3*(1-o/(e.span*e.span))**2/(1+o);h+=s*e.r,_+=s*e.g,v+=s*e.b}u[l*3]=v_(p)*h,u[l*3+1]=y_(p)*_,u[l*3+2]=b_(p)*v}for(let t=0;t<2;t++){for(let[n,r,i,a]of m_){let s=t===0&&r<=0,c=t===0?1-.61*Math.max(0,-(n*o.x+r*o.y+i*o.z)):1,l=r?1:i?2:0,m=r===1?.28:r===-1?.2:.13,h=-(n+r+i)*m;for(let t=0;t<(i?1:32);t++)for(let o=0;o<(r?1:18);o++)for(let g=0;g<(n?1:32);g++){let _=h_(n<0?31:g,r<0?17:o,i<0?31:t),v=0,y=0,b=0,x=1;for(let t=0;t<(n?32:r?18:32);t++,_+=a){let t=_*3;d[t]+=v*m,d[t+1]+=y*m,d[t+2]+=b*m,f[t+l]+=(v*.25+y*.625+b*.125)*h,e[_]?(v=u[t]*c,y=u[t+1]*c,b=u[t+2]*c,x=0):(v*=.93,y*=.93,b*=.93,x=Math.min(1,x+.051)),s&&(p[_]+=x*(r===-1?.32:.17))}}}if(!t){for(let t=0;t<p_;t++)if(e[t]){let n=e[t],r=t*3;u[r]=v_(n)*d[r]*.79,u[r+1]=y_(n)*d[r+1]*.79,u[r+2]=b_(n)*d[r+2]*.79}}}for(let e=0;e<p_;e++){let t=e*4,n=e*3,r=127/(.001+d[n]*.25+d[n+1]*.625+d[n+2]*.125);h[t]=Math.round(128+f[n]*r),h[t+1]=Math.round(128+f[n+1]*r),h[t+2]=Math.round(128+f[n+2]*r),h[t+3]=255,m[t]=x_(d[n]),m[t+1]=x_(d[n+1]),m[t+2]=x_(d[n+2]),m[t+3]=Math.round(255*H(.15+.85*p[e]))}return{data:m,tilt:h}}function w_(e){return e.flux!==e.lamp.flux||e.rgb!==e.lamp.rgb}function T_(e){e.image.dispose(),e.moments.dispose()}function E_(e){let t=e.length===4?new g(e,1,1,1):new g(e,32,18,32);return t.minFilter=t.magFilter=d,t.unpackAlignment=1,t.format=C,t.type=v,t.needsUpdate=!0,t.name=`Irradiance field`,t}var e1=E_(new Uint8Array([0,0,0,255]));function t1(e,t,n,r){let i=new Uint32Array(p_),a=n.x-r*32/2,o=n.y-r*5.65,s=n.z-r*32/2,c=t.sun,l=t.recipe.sky,u=t.recipe.sun,d=a+r*32,f=s+r*32;function p(e,t){if(e.x-e.w/2>d||e.x+e.w/2<a||e.z-e.d/2>f||e.z+e.d/2<s)return;let n=Math.max(0,Math.floor((e.x-a-e.w*.5)/r+.26)),c=Math.min(31,Math.max(n,Math.floor((e.x-a+e.w*.5)/r-.26))),l=Math.max(0,Math.floor((e.y-o-e.h*.5)/r+.18)),u=Math.min(17,Math.max(l,Math.floor((e.y-o+e.h*.5)/r-.18))),p=Math.max(0,Math.floor((e.z-s-e.d*.5)/r+.26)),m=Math.min(31,Math.max(p,Math.floor((e.z-s+e.d*.5)/r-.26)));if(!(e.y+e.h/2<o))for(let e=p;e<=m;e++)for(let r=l;r<=u;r++)for(let a=n;a<=c;a++)i[h_(a,r,e)]=t}let m=e.layout.theme===`growth`||e.layout.theme===`ivory`;for(let t of e.layout.decks){let n=ca(t);if(!(!e.terrain.available(t)||n.x+n.w*.5<a||n.x-n.w*.5>d||n.z+n.d*.5<s||n.z-n.d*.5>f))for(let e=0;e<32;e++)for(let n=0;n<32;n++){let c=a+(n+.5)*r,l=s+(e+.5)*r;if(t.bow?!oa(t,{x:c,z:l}):Math.abs(t.x-c)>t.w*.5||Math.abs(t.z-l)>t.d*.5)continue;let u=Math.floor((tc(t,c,l)-o)/r-.4);g_(n,u,e)&&(i[h_(n,u,e)]=m?0xb5ac9c:8156016)}}for(let t of e.layout.blocks)e.terrain.stands(t)&&p(t,t.surface===`skin`?m?0xd8cfb7:0x9f8976:t.surface===`tank`?0xa36942:5723218);for(let t of e.layout.walls)for(let n of e.terrain.walls.fragments.get(t.id))p(n,t.skin===`ceramic`?0xdbcab4:9930613);let h=o+18*r,g=t.fixed.filter(e=>e.x+e.span>a&&e.z+e.span>s&&e.x-e.span<d&&e.z-e.span<f&&e.y+e.span>o&&e.y-e.span<h).map(e=>({lamp:e,flux:e.flux,rgb:e.rgb}));return{input:{occ:i,emitters:g.map(({lamp:{x:e,y:t,z:n,rgb:r,flux:i,span:a}})=>({x:e,y:t,z:n,rgb:r,flux:i,span:a})),x0:a,y0:o,z0:s,s:r,light:M(c.x,c.y,c.z),sky:[...l],sun:[...u]},sources:g}}function n1(e,t){if(e.s!==t.s||e.x0!==t.x0||e.y0!==t.y0||e.z0!==t.z0||e.light.x!==t.light.x||e.light.y!==t.light.y||e.light.z!==t.light.z||e.sky.some((e,n)=>e!==t.sky[n])||e.sun.some((e,n)=>e!==t.sun[n])||e.emitters.length!==t.emitters.length)return!1;for(let n=0;n<e.emitters.length;n++){let r=e.emitters[n],i=t.emitters[n];if(r.x!==i.x||r.y!==i.y||r.z!==i.z||r.rgb!==i.rgb||r.flux!==i.flux||r.span!==i.span)return!1}for(let n=0;n<p_;n++)if(e.occ[n]!==t.occ[n])return!1;return!0}var r1=e=>Math.max(.72,Math.max(e.w,e.d)/22),i1=87,a1=class{c;lights;grids=new Map;tick=0;ahead=new Map;prepare;prepared=0;reused=0;ms=0;builds=0;uniforms={fieldA:{value:e1},fieldB:{value:e1},shiftA:{value:e1},shiftB:{value:e1},originA:{value:new x(1e5,0,0,1)},originB:{value:new x(1e5,0,0,1)},giGain:{value:1}};constructor(e,t){this.c=e,this.lights=t}connect(e){this.prepare=e}anticipate(e){if(!this.prepare)return;let t=e.slice(0,3).filter(e=>e.ds<=105**2&&!this.grids.has(e.node.id));for(let e of this.ahead.keys())t.some(t=>t.node.id===e)||this.ahead.delete(e);for(let{node:e}of t){if(this.ahead.has(e.id))continue;let{input:t}=t1(this.c,this.lights,e,r1(e)),n={input:t};this.ahead.set(e.id,n),this.prepare(t).then(t=>{this.ahead.get(e.id)===n&&(t?n.ready=t:(this.prepare=void 0,this.ahead.clear()))}).catch(()=>{this.prepare=void 0,this.ahead.clear()});break}}select(e){let t=this.c;this.tick++;let n=t.layout.walls.map(e=>t.terrain.walls.damage[e.id].scars.filter(e=>e.kind!==`scorch`&&!e.growth).map(e=>e.u+`,`+e.v+e.kind).join(` `)).join(`/`)+`|`+[...t.terrain.unlocked]+`|`+[...t.terrain.raised],r=t.layout.nodes.map(t=>({node:t,ds:pe(t,e)})).sort((e,t)=>e.ds-t.ds),i=!1,a=(r,a)=>{let o=a?this.uniforms.shiftA:this.uniforms.shiftB,s=a?this.uniforms.originA:this.uniforms.originB,c=a?this.uniforms.fieldA:this.uniforms.fieldB;if(!r||pe(e,r)>i1**2){s.value.set(1e5,0,0,1),c.value=o.value=e1;return}let l=this.grids.get(r.id);if(!l||l.version!==n||l.sources.some(w_)){let e=performance.now(),a=r1(r),{input:o,sources:s}=t1(t,this.lights,r,a);if(l&&(i=!0),l&&n1(o,l.input))l.version=n,l.sources=s,this.reused++;else{let e=this.ahead.get(r.id);this.ahead.delete(r.id);let t=e?.ready&&n1(o,e.input)?e.ready:void 0,{data:i,tilt:c}=t??C_(o);t&&this.prepared++,l&&T_(l),l={anchor:r,image:E_(i),moments:E_(c),sources:s,input:o,scale:a,version:n,last:this.tick},this.builds++,this.grids.set(r.id,l)}this.ms+=performance.now()-e}l.last=this.tick,o.value=l.moments,s.value.set(l.anchor.x,l.anchor.y,l.anchor.z,1/l.scale),c.value=l.image};if(a(r[0]?.node,!0),a(r[1]?.node,!1),this.grids.size>8){for(let[e,t]of this.grids)if(t.last<this.tick-60&&(T_(t),this.grids.delete(e),this.grids.size<=8))break}return this.anticipate(r),this.uniforms.giGain.value=+!!t.opt.gi,i}get size(){return this.grids.size}dispose(){this.prepare=void 0,this.ahead.clear();for(let e of this.grids.values())T_(e);this.grids.clear()}},o1=e=>Math.min(1,Math.log2(1+128*Math.max(0,e))/11),s1=`
#ifdef LOG_LIGHT
vec3 packLight(vec3 v){return log2(1.+128.*max(v,vec3(0.)))*(1./11.);}
vec3 readLight(vec3 v){return (exp2(v*11.)-1.)*(1./128.);}
// Decode before interpolating. Averaging log values first would erase
// the halos of thin light strips in the downsampled glare chain.
vec3 sampleEnergy(sampler2D page,vec2 uv){
  ivec2 size=textureSize(page,0);
  vec2 q=uv*vec2(size)-.5;
  ivec2 i=ivec2(floor(q));
  ivec2 a=clamp(i,ivec2(0),size-1),b=clamp(i+1,ivec2(0),size-1);
  vec2 f=fract(q);
  vec3 v00=readLight(texelFetch(page,a,0).rgb);
  vec3 v10=readLight(texelFetch(page,ivec2(b.x,a.y),0).rgb);
  vec3 v01=readLight(texelFetch(page,ivec2(a.x,b.y),0).rgb);
  vec3 v11=readLight(texelFetch(page,b,0).rgb);
  return mix(mix(v00,v10,f.x),mix(v01,v11,f.x),f.y);
}
#else
vec3 packLight(vec3 v){return v;}
vec3 readLight(vec3 v){return v;}
vec3 sampleEnergy(sampler2D page,vec2 uv){return texture2D(page,uv).rgb;}
#endif
`,c1=`
#ifdef LOG_LIGHT
layout(location=1) out highp vec4 gleam;
#endif
`,l1=c1+`
vec4 sprayLight(vec3 light,float opacity){
  #ifdef LOG_LIGHT
    gleam=vec4(1.-exp(-1.4*light),opacity);
    return vec4(0.);
  #else
    return vec4(light,opacity);
  #endif
}
`,u1=s1+`
uniform sampler2D ground;
uniform sampler2D filaments;
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy);
  vec4 base=texelFetch(ground,at,0);
  vec4 v=texelFetch(filaments,at,0);
  vec3 add=-log(max(vec3(.0001),1.-v.rgb))/1.4;
  gl_FragColor=vec4(packLight(readLight(base.rgb)*(1.-v.a)+add),base.a);
}
`,d1={lesson:{low:[-2,0,3],body:[0,0,1],light:[3,1,-2],density:.021,colour:.97,rust:.03},dock:{low:[-1,0,4],body:[1,0,0],light:[4,2,-3],density:.017,colour:1.01,rust:.01},tenements:{low:[-3,0,6],body:[1,0,-2],light:[5,2,-6],density:.042,colour:.95,rust:.14},waterworks:{low:[-4,2,4],body:[-5,3,2],light:[-3,3,3],density:.035,colour:.93,rust:.09},kiln:{low:[-2,-1,5],body:[5,-1,-3],light:[9,2,-7],density:.05,colour:1.02,rust:.17},spine:{low:[-2,-2,7],body:[1,-1,4],light:[3,2,-1],density:.061,colour:.86,rust:.06},vault:{low:[-4,1,4],body:[-6,3,4],light:[-1,3,2],density:.041,colour:.89,rust:.16},rookery:{low:[1,-2,6],body:[1,-2,6],light:[-4,1,7],density:.036,colour:.92,rust:.12},well:{low:[0,-2,5],body:[-2,0,5],light:[1,3,2],density:.051,colour:.79,rust:.18},cleft:{low:[-3,-1,2],body:[1,1,-1],light:[5,3,0],density:.058,colour:.54,rust:.21},deep:{low:[-3,-1,4],body:[0,0,1],light:[2,1,-3],density:.048,colour:.94,rust:.12}};function f1(e){let t=new Uint8Array(143748),n=d1[e],r=0;for(let e=0;e<33;e++)for(let i=0;i<33;i++)for(let a=0;a<33;a++){let o=a/32,s=i/32,c=e/32,l=.213*o+.715*s+.072*c,u=Math.max(o,s,c)-Math.min(o,s,c),d=U(l/.179),f=U((l-.34)/.47),p=d*(1-U((l-.65)/.35))*(1-U((u-.31)/.63)),m=1-U((l-.124)/.32),h=U((o-.5*(c+s))/.236),g=n.colour-1+h*n.rust,_=n.density*4*l*(1-l)*(l-.32);for(let e=0;e<3;e++){let i=e===0?o:e===1?s:c,a=V(V(n.body[e],n.low[e],m),n.light[e],f)/255;t[r++]=Math.round(255*H(i+p*(a+_+g*(i-l))))}t[r++]=255}let i=new g(t,33,33,33);return i.name=`Print / `+e,i.minFilter=i.magFilter=d,i.needsUpdate=!0,i}var p1=class{stamp=-1/0;take;fov=0;aspect=0;position=new A;rotation=new i;last=new O;reprojection=new O;reset(){this.stamp=-1/0}track(e,t,n){let r=t-this.stamp,i=this.position.distanceToSquared(e.position),a=Math.abs(this.rotation.dot(e.quaternion)),o=Math.abs(this.fov-e.fov),s=r>0&&r<=.086&&n===this.take&&this.aspect===e.aspect&&i<1.44&&a>.982&&o<4.5&&(i>1e-10||a<.9999999999||o>1e-4)?Math.min(1,1/(150*r)):0;return s&&this.reprojection.multiplyMatrices(this.last,e.matrixWorld),this.last.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.stamp=t,this.take=n,this.aspect=e.aspect,this.fov=e.fov,this.position.copy(e.position),this.rotation.copy(e.quaternion),s}},m1=`
uniform sampler2D exposed;
uniform mat4 previous;
uniform float shutter;
uniform float chromatic;

vec4 gatherColour(vec2 uv,float z){
  float dz=abs(zAt(uv)-z)/max(z,.1);
  float w=1.-smoothstep(.018,.088,dz);
  return vec4(texture2D(exposed,uv).rgb,1.)*w;
}
void main(){
  vec3 col=texture2D(exposed,st).rgb;
  vec2 radial=(st-.5)*dims;
  float radius=length(radial)/dims.y;
  float z=zAt(st);
  float mask=smoothstep(.12,.45,radius)*smoothstep(4.,9.,z);
  if(mask>0.){
    if(shutter>0.){
      vec4 prior=previous*vec4(viewRay(st)*z,1.);
      if(prior.w>0.){
        vec2 travel=(.5+.5*prior.xy/prior.w-st)*dims*shutter;
        float speed=length(travel);
        if(speed>.54){
          vec2 stepUV=.25*travel/dims*min(1.,(.0085*dims.y)/speed);
          vec4 taps=vec4(col,1.)*1.5;
          taps+=gatherColour(st-stepUV,z)+gatherColour(st+stepUV,z);
          taps+=.72*(gatherColour(st-2.*stepUV,z)+gatherColour(st+2.*stepUV,z));
          col=mix(col,taps.rgb/taps.a,mask*smoothstep(.54,2.,speed));
        }
      }
    }
    if(chromatic>0.){
      // Radial dispersion is confined to the perimeter of the lens.
      float power=smoothstep(.38,1.,radius);
      vec2 shift=radial/dims*min(.00125,1.6/dims.y)*power;
      vec4 red=gatherColour(st+shift,z);
      vec4 blue=gatherColour(st-shift,z);
      vec2 coverage=vec2(red.a,blue.a);
      col.rb+=mask*.65*power*(vec2(red.r,blue.b)-coverage*col.rb);
    }
  }
  gl_FragColor=vec4(col,1.);
}
`,h1=`
uniform highp sampler2DShadow atlasNear;
uniform highp sampler2DShadow atlasWide;
uniform mat4 sunNearMatrix;
uniform mat4 sunWideMatrix;
float margin(vec3 p){ return max(max(abs(p.x-.5),abs(p.y-.5)),abs(p.z-.5)); }
float sampleWide(vec3 p) {
  vec3 q=(sunWideMatrix*vec4(p,1.)).xyz;
  if(margin(q)>.5)return .83;
  return mix(texture(atlasWide,q),.83,smoothstep(.42,.5,margin(q)));
}
`,g1=`
#include <skinning_pars_vertex>
attribute vec4 ink;
attribute float flux;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec4 vInk;
varying vec2 vUv;
varying float vGlow;

void main(){
  mat4 model=modelMatrix;
  #ifdef USE_INSTANCING
    model*=instanceMatrix;
  #endif
  vec3 transformed=position;
  vec3 objectNormal=normal;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vec4 world=model*vec4(transformed,1.);
  vPosition=world.xyz;
  vNormal=normalize((vec4(normalMatrix*objectNormal,0.)*viewMatrix).xyz);
  vInk=vec4(ink.rgb/255.,ink.a);
  vUv=uv;
  vGlow=flux*.125;
  gl_Position=projectionMatrix*viewMatrix*world;
}
`,_1=c1+s1+`
precision highp sampler2DArray;
precision highp sampler3D;
uniform sampler2DArray pigment;
uniform sampler2DArray micro;
uniform sampler2DArray relief;
uniform sampler3D fieldA;
uniform sampler3D fieldB;
uniform sampler3D shiftA;
uniform sampler3D shiftB;
uniform vec4 originA;
uniform vec4 originB;
uniform float giGain;
uniform vec3 keyDir;
uniform vec3 keyPower;
uniform vec3 dome;
uniform vec3 floorLight;
uniform highp sampler2DShadow atlasDetail;
uniform mat4 sunDetailMatrix;
uniform float fineShadow;
uniform float pixelShadow;
uniform float reflectPower;
const float living=MOTION_WEIGHT;
uniform vec4 lamps[8];
uniform vec3 values[8];
uniform vec4 pools;
uniform highp sampler2DShadow localA;
uniform highp sampler2DShadow localB;
uniform mat4 projectA;
uniform mat4 projectB;
uniform float localStep;
uniform float inProbe;
uniform highp samplerCube backdrop;
uniform float hasBackdrop;
uniform float clock;
uniform vec3 scanner;
uniform float scanRadius;
uniform vec3 signalColor;
uniform vec4 heatSpot;
uniform sampler2DArray abrasion;
uniform vec4 skidBox[2];
uniform float skidCount;
uniform vec4 sifter;
uniform vec4 castSpots[10];
uniform float useAO;
float pool(vec2 uv){
  vec2 a=uv*.38;
  float t=sin(a.x+sin(a.y*.53))*sin(a.y*.91+a.x*.27)+cos(dot(a,vec2(.41,.31)));
  t+=.31*cos(dot(a,vec2(2.41,-1.12))+.5*sin(a.x*6.1));
  return smoothstep(.39,.69,t);
}
varying vec3 vPosition;
varying vec3 vNormal;
varying vec4 vInk;
varying vec2 vUv;
varying float vGlow;
${h1}
const float PI=3.14159265;

float filtered(highp sampler2DShadow atlas,vec3 q,float s) {
  vec3 u=vec3(1.26,.55,0.)*s;
  vec3 v=vec3(-.55,1.26,0.)*s;
  return .32*texture(atlas,q)+.17*(texture(atlas,q+u)+texture(atlas,q-u)+texture(atlas,q+v)+texture(atlas,q-v));
}
float visibility(highp sampler2DShadow atlas,mat4 projector,vec3 p,vec3 n,float amount){
  vec4 q=projector*vec4(p,1.);
  if(q.w<.237)return 1.;
  // Bias in world units scaled by the perspective texel footprint.
  vec4 shifted=q+projector*vec4(n*(q.w*3.55*localStep),0.);
  vec3 uv=shifted.xyz/shifted.w;
  float edge=length(uv.xy-.5);
  if(edge>.49)return 1.;
  uv.z-=.000071;
  float strength=amount*(1.-smoothstep(.372,.49,edge))*smoothstep(.237,.35,q.w);
  return mix(1.,filtered(atlas,uv,localStep),strength*.93);
}
float sunlight(vec3 p,vec3 n,float nl){
  // Projection depth is shared across the first two cascades. Scale
  // normal separation to the footprint so a collar can shadow the neck.
  vec3 q=(sunDetailMatrix*vec4(p+n*9.6*fineShadow*.87,1.)).xyz;
  float rim=margin(q);
  float detail=0.;
  if(rim<.5){
    q.z-=fineShadow*(.008+.017*(1.-nl));
    detail=filtered(atlasDetail,q,fineShadow);
    if(rim<.406)return detail;
  }
  p+=n*40.*pixelShadow*.87;
  q=(sunNearMatrix*vec4(p,1.)).xyz;
  float edge=margin(q);
  float wide=1.;
  if(edge>.421) wide=sampleWide(p+keyDir*.084);
  if(edge>.5) return wide;
  q.z-=pixelShadow*(.036+.071*(1.-nl));
  float mid=filtered(atlasNear,q,pixelShadow);
  mid=mix(mid,wide,smoothstep(.421,.5,edge));
  return mix(detail,mid,smoothstep(.406,.5,rim));
}
vec4 field(highp sampler3D probes,highp sampler3D shift,vec4 origin,vec3 n,out float weight){
  vec3 uvw=(vPosition-origin.xyz)*origin.w+vec3(16.,5.65,16.)+n*.82;
  uvw/=vec3(32.,18.,32.);
  float edge=margin(uvw);
  weight=1.-smoothstep(.31,.49,edge);
  if(edge>=.49)return vec4(0.);
  vec4 irradiance=texture(probes,uvw);
  vec3 moment=texture(shift,uvw).xyz*(255./127.)-vec3(128./127.);
  float normalWeight=clamp(1.+.89*dot(n,moment),.11,1.89);
  return vec4(4.*irradiance.rgb*irradiance.rgb*normalWeight,irradiance.a)*weight;
}
vec3 bumpNormal(vec3 n,vec3 m){
  vec3 q1=dFdx(vPosition),q2=dFdy(vPosition);
  vec2 a=dFdx(vUv),b=dFdy(vUv);
  vec3 p=cross(q2,n),q=cross(n,q1);
  vec3 t=p*a.x+q*b.x,r=p*a.y+q*b.y;
  float gain=inversesqrt(max(max(dot(t,t),dot(r,r)),1e-10));
  return normalize(mat3(t*gain,r*gain,n)*m);
}
float five(float x){float b=x*x;return b*b*x;}
vec3 direct(vec3 L,vec3 V,vec3 N,float NV,vec3 diff,vec3 R,float a2){
  float NL=clamp(dot(N,L),0.,1.);
  vec3 h=normalize(V+L);
  float NH=clamp(dot(N,h),0.,1.);
  float VH=clamp(dot(V,h),0.,1.);
  float x=1.-NH*NH*(1.-a2);
  float D=a2/max(PI*x*x,.000001);
  float vis=.5/max(.001,NL*sqrt(NV*NV*(1.-a2)+a2)+NV*sqrt(NL*NL*(1.-a2)+a2));
  vec3 F=mix(R,vec3(1.),five(1.-VH));
  return NL*(diff*(1.-F)/PI + F*min(26.,D*vis));
}
vec3 environment(vec3 R,float blur){
  float top=smoothstep(-.36,.35,R.y);
  vec3 e=mix(floorLight*.64,dome,top);
  e+=keyPower*.14*pow(max(dot(R,keyDir),0.),mix(38.,4.,blur));
  if(hasBackdrop>.5&&reflectPower>.1){
    vec3 reflected=readLight(textureLod(backdrop,R,blur*6.5).rgb);
    e=mix(e,reflected,.68);
  }
  return e;
}
void main(){
  #ifdef INSPECTION_SECTION
    if(abs(vPosition.x)>.59)discard;
  #endif
  vec3 view=cameraPosition-vPosition;
  float d=length(view);
  #ifdef HIDE_NEAR
    if(d<.72)discard;
  #endif
  vec3 V=view/max(d,.001);
  vec3 vN=normalize(vNormal)*(gl_FrontFacing?1.:-1.);
  vec3 uvw=vec3(vUv,vInk.w);
  vec4 texel=texture(pigment,uvw);
  vec3 albedo=pow(max(vec3(.001),texel.rgb*vInk.rgb),vec3(2.2));
  vec4 detail=texture(micro,uvw);
  vec3 grad=texture(relief,uvw).rgb*2.-1.;
  vec3 n=bumpNormal(vN,grad);
  float rough=max(detail.g,.16);
  float metal=detail.b;
  if(d<124.&&n.y>.71&&((vInk.w>4.5&&vInk.w<6.5)||abs(vInk.w-37.)<.1)){
    float water=pool(floor(vPosition.xz*32.)/32.);
    rough=mix(max(.36,rough),.177,water);
    metal=mix(metal,.46,water);
    albedo*=1.-.19*water;
  }
  // Condensate follows the moving works. Wet steel catches the lights
  // and darkens on the upper faces beneath the moving spray.
  if(sifter.w>.001&&d<103.&&n.y>.48&&inProbe<.5&&living<.5){
    vec3 rel=(vPosition-sifter.xyz)*vec3(.015,.041,.015);
    float film=sifter.w*(1.-smoothstep(.36,1.,dot(rel,rel)));
    float wetness=film*smoothstep(.47,.91,n.y)*smoothstep(.2,.68,detail.r);
    rough=mix(rough,min(.217,rough),wetness*.81);
    albedo*=1.-.22*wetness;
  }
  float emissive=texel.a*7.96875+vGlow;
  float ao=detail.r;
  if(vInk.w==15.||vInk.w==48.)metal=0.;
  vec3 delta=heatSpot.xyz-vPosition;
  float soot=clamp(heatSpot.w-length(delta),0.,1.);
  albedo*=1.-soot*.76;
  vec3 hotMetal=vec3(0.);
  if(skidCount>.5&&living<.5&&inProbe<.5&&vN.y>.68&&d<26.&&vGlow<.12){
    for(int i=0;i<2;i++){
      vec4 track=skidBox[i];
      vec3 rel=vPosition-track.xyz;
      if(track.w<0.||max(abs(rel.x),abs(rel.z))>=4.)continue;
      vec4 sc=textureLod(abrasion,vec3(rel.xz*.125+.5,float(i)),0.);
      float y=(sc.b*255.-128.)/32.;
      if(sc.r+sc.g<.004||abs(rel.y-y)>.058)continue;
      float age=max(0.,track.w-sc.a);
      float weight=(1.-smoothstep(8.,14.,age))*(1.-smoothstep(17.,26.,d));
      float clean=sc.r*weight,shine=sc.g*weight;
      albedo*=1.-.89*clean;
      albedo=mix(albedo,vec3(.331,.309,.274),shine*.8);
      rough=mix(rough,.68,clean);
      rough=mix(rough,.21,shine);
      metal=mix(metal,.815,shine);
      hotMetal+=vec3(1.43,.349,.057)*shine*exp(-age*7.24);
    }
  }
  vec3 diffuse=albedo*(1.-metal);
  vec3 F0=mix(vec3(.043),albedo,metal);
  float nv=max(.035,dot(n,V));
  float nl=max(0.,dot(n,keyDir));
  float a2=rough*rough; a2*=a2;
  float shade=nl>0.?sunlight(vPosition,vN,nl):0.;
  vec3 directLight=direct(keyDir,V,n,nv,diffuse,F0,a2)*shade*keyPower;
  if(d<150.){
    for(int i=0;i<8;i++){
      vec3 to=lamps[i].xyz-vPosition;
      float dd=dot(to,to);
      float factor=1.-dd/(lamps[i].w*lamps[i].w);
      if(factor<=0.||dot(n,to)<0.)continue;
      vec3 L=to*inversesqrt(max(.002,dd));
      float atten=factor*factor/(.62+dd);
      if(float(i)==pools.x)atten*=visibility(localA,projectA,vPosition,vN,pools.z);
      if(float(i)==pools.y)atten*=visibility(localB,projectB,vPosition,vN,pools.w);
      directLight+=direct(L,V,n,nv,diffuse,F0,max(.008,a2))*values[i]*atten;
    }
  }
  float w1=0.,w2=0.;
  vec4 gi=field(fieldA,shiftA,originA,n,w1)+field(fieldB,shiftB,originB,n,w2);
  vec3 hemisphere=mix(floorLight,dome,.5+n.y*.5);
  float farWeight=1.-min(1.,w1+w2);
  gi/=max(1.,w1+w2);
  float skyOpen=gi.w+farWeight;
  vec3 irradiance=gi.rgb+farWeight*floorLight*(.29-.17*n.y);
  // Roll the high end off as a vector. A sunlit white wall should
  // preserve its hue without bleaching the materials facing it.
  float peak=max(irradiance.r,max(irradiance.g,irradiance.b));
  vec3 returned=(1.-inProbe)*giGain*irradiance*(4.88/(1.+8.13*peak));
  vec3 reflection=reflect(-V,n);
  vec3 fresnel=F0+(max(vec3(1.-rough),F0)-F0)*five(1.-nv);
  vec3 env=environment(reflection,rough);
  // The rough lobe samples a broad cone of local radiance. Smooth
  // reflections remain in the cube and screen-space reflection paths.
  float broad=smoothstep(.14,.93,rough);
  vec3 receptor=diffuse*(1.-F0)+fresnel*(.19+.68*broad)*(.52+.48*metal);
  vec3 bounce=diffuse*hemisphere*(.13+.21*skyOpen)+receptor*returned;
  vec3 gloss=env*fresnel*(1.-rough*.71)*(.22+.46*skyOpen);
  // Back light picks out moving silhouettes without tinting the pavement.
  float edge=pow(1.-min(nv,1.),3.6)*living;
  vec3 rim=(.28*dome+keyPower*.038)*edge*(.55+.45*max(0.,dot(keyDir,-V)));
  vec3 wrap=(albedo+.022)*living*dome*(.32+.19*max(0.,n.y));
  vec3 result=directLight+(bounce+gloss)*ao+albedo*emissive+rim+wrap+hotMetal;
  if(d<54.&&useAO>.5&&n.y>.57&&living<.5){
    float occ=0.;
    for(int i=0;i<10;i++){
      vec4 spot=castSpots[i];
      vec3 q=vPosition-spot.xyz;
      float r=max(spot.w,.0001);
      float v=1.-clamp(dot(q.xz,q.xz)/(r*r)+abs(q.y)*2./r,0.,1.);
      occ+=v*v;
    }
    result*=1.-.76*min(occ,1.);
  }
  if(scanRadius>0.){
    float front=length(vPosition-scanner)-scanRadius;
    float v=exp(-abs(front)*1.9);
    float inner=(1.-smoothstep(-14.,0.,abs(front)-14.))*step(front,0.);
    result+=signalColor*(.19*v+.04*inner)*(.37+five(1.-nv));
  }
  float wet=smoothstep(.24,.92,n.y)*(1.-smoothstep(.19,.49,rough))*reflectPower;
  #ifdef LOG_LIGHT
    gleam=vec4(0.);
  #endif
  gl_FragColor=vec4(packLight(max(result,vec3(0.))),clamp(wet*(.33+.63*five(1.-nv)),0.,1.));
}
`;function v1(e,t,n){let r=e.recipe;return{pigment:{value:t.base},micro:{value:t.orm},relief:{value:t.normal},...n.uniforms,keyDir:{value:e.sun},keyPower:{value:new A(...r.sun)},dome:{value:new A(...r.sky)},floorLight:{value:new A(...r.bottom)},lamps:{value:e.positions},values:{value:e.values},pools:{value:e.pools},localA:{value:null},localB:{value:null},projectA:{value:new O},projectB:{value:new O},localStep:{value:1/768},atlasDetail:{value:null},sunDetailMatrix:{value:new O},fineShadow:{value:1/1024},atlasNear:{value:null},atlasWide:{value:null},sunNearMatrix:{value:new O},sunWideMatrix:{value:new O},pixelShadow:{value:1/1536},backdrop:{value:null},hasBackdrop:{value:0},inProbe:{value:0},reflectPower:{value:1},clock:{value:0},scanner:{value:new A},scanRadius:{value:0},signalColor:{value:new y(7982299)},sifter:{value:new x},abrasion:{value:null},skidBox:{value:[new x(0,0,0,-1),new x(0,0,0,-1)]},skidCount:{value:0},heatSpot:{value:new x(0,0,0,-1)},castSpots:{value:Array.from({length:10},()=>new x(0,-1e4,0,0))},useAO:{value:1}}}function y1(e,t=0,n=!1,r=!1){let i={MOTION_WEIGHT:t.toFixed(1),HIDE_NEAR:n,LOG_LIGHT:r},a={...e};return new s({name:`Patina`,defines:i,uniforms:a,vertexShader:g1,fragmentShader:_1,side:2})}var b1=`varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,x1=`
varying vec2 st;
uniform sampler2D frame;
uniform sampler2D zTex;
uniform mat4 world;
uniform mat4 view;
uniform mat4 lens;
uniform mat4 rev;
uniform vec2 dims;
uniform vec3 eye;
uniform vec3 keyDir;
uniform vec3 fog;
uniform vec3 horizon;
uniform vec3 rays;
uniform float density;
uniform float weight;
uniform float now;
uniform float shafts;
uniform vec4 sifter;
uniform float ao;
uniform float bloom;
uniform float grain;
uniform float dof;
uniform float focus;
uniform float ssr;
float viewDepth(float sampleZ){
  return lens[3][2]/(2.*sampleZ-1.+lens[2][2]);
}
float zAt(vec2 uv){return viewDepth(texture2D(zTex,uv).r);}
vec3 viewRay(vec2 uv){return (rev*vec4(uv*2.-1.,1.,1.)).xyz;}
float rand(vec2 uv){return fract(52.982*fract(dot(uv,vec2(.06711056,.00583715))));}
`,S1=x1+h1+`
void main(){
  vec2 uv=st;
  vec3 ray=viewRay(uv);
  float z=zAt(uv);
  vec3 p=z*ray;
  float noise=rand(floor(uv*dims));
  float vis=1.;
  if(ao>.1&&z<135.){
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    if(dot(n,-p)<0.)n=-n;
    float rad=.72+min(2.,z*.029);
    float proj=clamp(lens[1][1]*.5*rad/z*dims.y,5.,75.);
    float sum=0.;
    float angle=6.283185*noise;
    vec2 off=vec2(cos(angle),sin(angle));
    for(int i=0;i<12;i++){
      vec2 q=uv+off*(1.25+proj*pow((float(i)+.7)/12.,1.66))/dims;
      vec3 d=viewRay(q)*zAt(q)-p;
      float dd=dot(d,d);
      float v=max(0.,dot(n,d)*inversesqrt(.0002+dd)-.15);
      sum+=v*max(0.,1.-dd/(rad*rad));
      off=mat2(-.73737,.67549,-.67549,-.73737)*off;
    }
    vis=1.-clamp(sum*.165,0.,.65)*(1.-smoothstep(65.,135.,z));
  }
  vec3 b=mat3(world)*ray;
  float len=length(b)*z;
  float val=0.,condensate=0.;
  if(shafts>.1){
    vec3 span=normalize(b)*min(145.,len);
    for(int i=0;i<12;i++){
      float t=(float(i)+noise)/12.;
      vec3 pos=eye+span*t;
      float energy=sampleWide(pos);
      val+=energy*(1.-t*.46);
      #ifdef CLEFT
      // Dust in the light wells. Project each sample along the real key
      // direction so the slits stay fixed as the eye ascends. Respect
      // occlusion by the parapets, cables, and intervening bridge decks.
      vec2 well=pos.xz-pos.y*(keyDir.xz/max(.1,keyDir.y));
      float a=abs(fract((well.x-.18*well.y+14.)/41.)-.5)*41.;
      float b=abs(fract((well.y+.27*well.x+3.)/29.)-.5)*29.;
      float opening=(1.-smoothstep(3.1,8.6,a))*(.42+.58*smoothstep(.6,2.5,b));
      float bank=.24+.76*(1.-smoothstep(-8.,77.,pos.y));
      float dust=.88+.12*sin(.12*pos.x+.17*pos.z+pos.y*.31-now*.19);
      condensate+=energy*(.11*bank+opening)*dust*(1.-.5*t);
      #else
      if(abs(sifter.w)>.001){
        vec3 d=(pos-sifter.xyz)*vec3(.0188,.038,.0164);
        float radial=max(0.,1.-dot(d,d));
        float layer=.82+.18*sin((pos.y+now*4.3)*.37+pos.x*.194+pos.z*.087);
        condensate+=radial*radial*layer*(.62+.38*energy);
      }
      #endif
    }
    val/=9.24;
  }
  // The fourth channel carries optical depth through this moving volume.
  #ifdef CLEFT
    gl_FragColor=vec4(vis,val,min(1.,z/215.),clamp(condensate*min(145.,len)*.00079,0.,1.));
  #else
    gl_FragColor=vec4(vis,val,min(1.,z/215.),condensate*abs(sifter.w)*min(145.,len)*.000836);
  #endif
}
`,C1=s1+`
varying vec2 st;uniform sampler2D feed;uniform vec2 px;uniform float cutoff;
void main(){
  vec3 v=sampleEnergy(feed,st)*.2;
  v+=sampleEnergy(feed,st+px)*.2;
  v+=sampleEnergy(feed,st-px)*.2;
  v+=sampleEnergy(feed,st+vec2(-px.x,px.y))*.2;
  v+=sampleEnergy(feed,st+vec2(px.x,-px.y))*.2;
  float peak=max(v.x,max(v.y,v.z));
  v*=max(0.,peak-cutoff)/max(.0001,peak);
  gl_FragColor=vec4(packLight(min(v,vec3(12.))),1.);
}
`,w1=x1+s1+`
uniform sampler2D diffused;
uniform sampler2D glare1;
uniform sampler2D glare2;
uniform sampler2D glare3;
uniform vec3 wash;
uniform highp sampler3D printStock;
uniform float printMix;
uniform float exposure;
uniform float gamma;
uniform float contrast;
uniform float wound;
uniform float flash;
uniform float faded;
uniform float scan;
uniform vec3 tint;
uniform vec4 blast;
vec3 aces(vec3 v){
  const mat3 up=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777);
  const mat3 down=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
  v=up*v;
  vec3 a=v*(v+.0245786)-.000090537;
  vec3 b=v*(.983729*v+.4329510)+.238081;
  return clamp(down*(a/b),0.,1.);
}
vec3 reflection(vec2 uv,vec3 p,float amount,out float opacity){
  opacity=0.;
  vec3 n=view[1].xyz;
  vec3 ray=reflect(normalize(p),n);
  float start=max(.18,length(p)*.024);
  float dist=start;
  float back=0.;
  for(int i=0;i<15;i++){
    vec3 k=p+ray*dist;
    vec4 s=lens*vec4(k,1.);
    vec2 q=.5+.5*s.xy/s.w;
    if(min(q.x,q.y)<0.||max(q.x,q.y)>1.||s.w<=0.)break;
    float diff=-k.z-zAt(q);
    if(diff>.0&&diff<max(.73,dist*.37)){
      for(int j=0;j<3;j++){
        float halfDist=(dist+back)*.5;
        vec3 m=p+ray*halfDist; vec4 clip=lens*vec4(m,1.);
        vec2 mid=.5+.5*clip.xy/clip.w;
        if(-m.z>zAt(mid)){dist=halfDist;q=mid;}
        else back=halfDist;
      }
      vec2 fade=smoothstep(vec2(.0),vec2(.1),min(q,1.-q));
      opacity=fade.x*fade.y*(1.-smoothstep(9.,47.,dist))*(1.-smoothstep(21.,46.,-p.z));
      opacity*=smoothstep(.008,.027,length(q-uv));
      return min(readLight(texture2D(frame,q).rgb),vec3(3.8));
    }
    back=dist;dist=dist*1.31+start;
  }
  return vec3(0.);
}
vec3 atmosphere(vec3 col,float distance,vec3 r,float light,vec2 uv){
  float orient=clamp(dot(keyDir,r),0.,1.);
  float ceil=clamp(.51-r.y*.39,0.,1.);
  float mist=1.-exp(-density*max(.0,distance-1.8)*(.86+.3*ceil));
  float halo=pow(orient,9.);
  float sun=pow(orient,125.);
  vec3 q=eye+min(distance,135.)*r;
  float cloud=1.+.072*sin(r.x*18.+r.y*32.+sin(r.x*9.)+now*.06)+.044*sin(r.y*90.+now*.14);
  float foot=1.-smoothstep(-105.,3.,q.y-eye.y+(cloud-1.)*61.);
  mist=1.-(1.-mist)*exp(-foot*min(191.,distance)*.009);
  vec3 veil=mix(fog,horizon,.075+halo*.891);
  veil=mix(veil,fog*1.86,foot*.74);
  veil*=.51+.76*ceil;
  float shaft=weight*light*(.055+.48*halo+1.42*sun)*shafts;
  vec3 farSky=veil*.68+rays*(.4*halo+1.8*sun)*.37;
  col=mix(col,farSky,smoothstep(570.,1180.,distance));
  vec3 medium=veil*(.68+.31*light)+shaft*rays*cloud;
  medium*=mix(1.,.62,smoothstep(.11,.76,r.y));
  return mix(col,medium,mist)+shaft*rays*.085*(1.-exp(-.06*distance));
}
void main(){
  vec2 uv=st;
  if(blast.w>0.){
    vec2 q=(uv-blast.xy)*vec2(dims.x/dims.y,1.);
    float s=length(q);
    uv+=q/(.01+s)*exp(-abs(s-blast.z)*140.)*.014*blast.w;
  }
  float z=zAt(uv);
  vec4 src=texture2D(frame,uv);
  vec3 col=readLight(src.rgb);
  vec3 p=viewRay(uv)*z;
  vec3 r=normalize(mat3(world)*p);
  float len=length(p);
  vec4 sampleView=texture2D(diffused,uv);
  float smoothAO=1.-smoothstep(.004,.04,abs(sampleView.b-min(1.,z/215.)));
  col*=mix(1.,sampleView.r,smoothAO);
  if(src.a>.02&&ssr>.1&&z<46.){
    float vis;
    vec3 refl=reflection(uv,p,src.a,vis);
    col=mix(col,refl,vis*src.a*.81);
  }
  if(dof>.01){
    float amount=clamp(abs(z-focus)/max(.1,z)-.23,0.,1.)*dof;
    vec2 h=vec2(1.,1.)*amount*2.7/dims;
    vec3 soft=readLight(texture2D(frame,uv+h).rgb)+readLight(texture2D(frame,uv-h).rgb)+
      readLight(texture2D(frame,uv+vec2(h.x,-h.y)).rgb)+readLight(texture2D(frame,uv+vec2(-h.x,h.y)).rgb);
    col=mix(col,soft*.25,amount*.68);
  }
  col=atmosphere(col,len,r,sampleView.g,uv);
  if(sampleView.a>0.){
    #ifdef CLEFT
    vec3 air=rays*mix(.49,.79,smoothstep(-.3,.84,dot(keyDir,r)));
    #else
    vec3 air=sifter.w>0.?vec3(.104,.186,.212):vec3(.43,.124,.039);
    #endif
    float veil=sampleView.a*(.22+.78*smoothAO)*smoothstep(1.,6.,len);
    col=mix(col,air*(.79+.34*sampleView.g),1.-exp(-veil));
  }
  if(bloom>.001){
    vec3 glow=sampleEnergy(glare1,uv)*.21+sampleEnergy(glare2,uv)*.39+sampleEnergy(glare3,uv)*.55;
    col+=glow*bloom*(.4+.6*exp(-len*density));
  }
  float radial=length((uv-.5)*vec2(1.1,.85));
  col*=1.-smoothstep(.27,.78,radial)*.31;
  col+=wound*vec3(.49,.052,.027)*smoothstep(.12,.66,radial);
  col+=flash*vec3(.38,.86,.99);
  col=mix(col,mix(vec3(dot(col,vec3(.27,.6,.13))),col,.41)*tint,scan*.26);
  float luma=dot(col,vec3(.27,.62,.11));
  col=aces(col*exposure*wash);
  // Retain the toe of the curve in all three channels. A negative
  // lift followed by a fractional power is undefined on dark alloys.
  float low=1.-smoothstep(.009,.19,luma);
  col=mix(col,col*vec3(.916,.993,1.071)+vec3(.00058,.00132,.00225),low);
  col=pow(max(col,vec3(0.)),vec3(.454545));
  if(printMix>0.){
    vec3 readAt=(clamp(col,0.,1.)*${32 .toFixed(1)}+.5)/${33 .toFixed(1)};
    col=mix(col,texture(printStock,readAt).rgb,printMix);
  }
  if(gamma!=1.)col=pow(col,vec3(1./gamma));
  col=(col-.42)*contrast+.42;
  col+=grain*(rand(gl_FragCoord.xy+floor(now*20.)*.248)-.5);
  gl_FragColor=vec4(clamp(col,0.,1.)*(1.-faded),1.);
}
`,T1=`
varying vec2 st;
uniform sampler2D tone;
uniform sampler2D depthMap;
uniform vec2 dims;
float edgeLuma(vec3 c){return dot(c,vec3(.27,.62,.11));}
float grey(vec2 p){return edgeLuma(texture2D(tone,p).rgb);}
float depth(vec2 p){return texture2D(depthMap,p).x;}
void main(){
  vec2 dx=vec2(1./dims.x,0.),dy=vec2(0.,1./dims.y);
  vec3 c=texture2D(tone,st).rgb;
  float l=edgeLuma(c);
  vec4 around=vec4(grey(st-dx),grey(st+dx),grey(st-dy),grey(st+dy));
  vec4 gap=abs(around-l);
  float x=max(gap.x,gap.y),y=max(gap.z,gap.w);
  float contrast=max(x,y);
  float z=depth(st);
  vec2 n=x>y?(gap.x>gap.y?-dx:dx):(gap.z>gap.w?-dy:dy);
  float stepZ=abs(depth(st+n)-z);
  if(contrast<max(.033,.11*l)||stepZ<max(.00000055,.005*(1.-z))){
    gl_FragColor=vec4(c,1.);
    return;
  }
  vec2 t=x>y?dy:dx;
  vec2 p=st+.5*n;
  float mid=grey(p);
  vec2 change=vec2(0.);
  vec2 span=vec2(9.);
  for(int i=1;i<=7;i++){
    vec2 h=t*float(i);
    if(span.x>8.){
      float a=grey(p+h)-mid;
      if(abs(a)>.225*contrast){span.x=float(i);change.x=a;}
    }
    if(span.y>8.){
      float a=grey(p-h)-mid;
      if(abs(a)>.225*contrast){span.y=float(i);change.y=a;}
    }
    if(max(span.x,span.y)<8.)break;
  }
  float endpoint=span.x<span.y?change.x:change.y;
  float width=(endpoint*(l-mid)<0.)?.5-min(span.x,span.y)/(span.x+span.y):0.;
  float ridge=abs(dot(around,vec4(.25))-l)/contrast;
  float cover=max(width,.24*smoothstep(.14,.63,ridge));
  gl_FragColor=vec4(texture2D(tone,st+n*cover).rgb,1.);
}
`;function E1(e,t=!0,n=1){let r=new j(2,2,{type:t?u:v,format:C,depthBuffer:e,count:n});return e&&(r.depthTexture=new ae(2,2,te)),r}function e0(e,t){return new s({vertexShader:b1,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1})}var t0=class{hdr;plate;composite;shutter=new p1;blur=!1;exposed=E1(!1,!1);peripheral;tone=E1(!1,!1);contour;smooth=!1;veil=E1(!1,!1);lamps;scene=new a;camera=new _(-1,1,1,-1,0,1);shadow;resolve;bloom;mesh;print;constructor(e,t,n=!1,r=`lesson`){this.print=f1(r),this.hdr=E1(!0,!n,n?2:1),this.plate=n?E1(!1,!1):this.hdr,n&&(this.composite=e0(u1,{ground:{value:this.hdr.texture},filaments:{value:this.hdr.textures[1]}}),this.composite.defines.LOG_LIGHT=!0),this.lamps=Array.from({length:3},()=>E1(!1,!n));let i={...t,frame:{value:this.plate.texture},zTex:{value:this.hdr.depthTexture},diffused:{value:this.veil.texture},eye:{value:new A},dims:{value:new E},world:{value:new O},view:{value:new O},lens:{value:new O},rev:{value:new O},fog:{value:new A(...e.fog)},horizon:{value:new A(...e.horizon)},rays:{value:new A(...e.rays)},weight:{value:e.weight},density:{value:e.absorb},now:{value:0},shafts:{value:1},ao:{value:1},glare1:{value:this.lamps[0].texture},glare2:{value:this.lamps[1].texture},glare3:{value:this.lamps[2].texture},bloom:{value:e.glow},grain:{value:.009},dof:{value:0},focus:{value:4},ssr:{value:1},exposure:{value:e.light},gamma:{value:1},contrast:{value:1},wound:{value:0},flash:{value:0},faded:{value:0},scan:{value:0},printStock:{value:this.print},printMix:{value:1},tint:t.signalColor,wash:{value:new A(...e.grade)},blast:{value:new x}};this.peripheral=e0(x1+m1,{zTex:i.zTex,lens:i.lens,rev:i.rev,dims:i.dims,exposed:{value:this.exposed.texture},previous:{value:this.shutter.reprojection},shutter:{value:0},chromatic:{value:0}}),this.contour=e0(T1,{tone:{value:this.tone.texture},depthMap:i.zTex,dims:i.dims}),this.shadow=e0(S1,i),this.resolve=e0(w1,i),r===`cleft`&&(this.shadow.defines.CLEFT=this.resolve.defines.CLEFT=!0),this.bloom=e0(C1,{feed:{value:null},px:{value:new E},cutoff:{value:.65}}),this.bloom.defines.LOG_LIGHT=this.resolve.defines.LOG_LIGHT=n,this.mesh=new ee(new m(2,2),this.resolve),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.recipe=e}recipe;get u(){return this.resolve.uniforms}apply(e){let t=this.u;t.exposure.value=this.recipe.light*e.brightness,t.contrast.value=e.contrast,t.gamma.value=e.gamma,t.ssr.value=+e.reflections,t.ao.value=+e.contact,t.shafts.value=+e.haze,t.bloom.value=+e.bloom*this.recipe.glow,t.grain.value=e.grain*.008,this.blur=e.blur,this.peripheral.uniforms.chromatic.value=+e.chromatic,e.blur||(this.shutter.reset(),!e.chromatic&&this.exposed.width>2&&this.exposed.setSize(2,2))}setSize(e,t,n,r=0){let i=n.edges===`samples`?r:0;i!==this.hdr.samples&&(this.hdr.dispose(),this.hdr.samples=i),this.smooth=n.edges===`contour`||n.edges===`samples`&&!i,this.smooth?this.tone.setSize(e,t):this.tone.setSize(2,2);let a=n.quality===`low`?4:n.quality===`medium`?3:2;this.hdr.setSize(e,t),this.composite&&this.plate.setSize(e,t),this.veil.setSize(Math.max(2,Math.ceil(e/a)),Math.max(2,Math.ceil(t/a))),this.lamps.forEach((n,r)=>n.setSize(Math.max(2,e>>r+2),Math.max(2,t>>r+2))),this.u.dims.value.set(e,t)}finish(e,t,n,r){let i=this.u;i.eye.value.copy(t.position),i.now.value=n,i.world.value.copy(t.matrixWorld),i.view.value.copy(t.matrixWorldInverse),i.lens.value.copy(t.projectionMatrix),i.rev.value.copy(t.projectionMatrixInverse),i.zTex.value=this.hdr.depthTexture;let a=(t,n)=>{this.mesh.material=t,e.setRenderTarget(n),e.render(this.scene,this.camera)};if(this.composite&&a(this.composite,this.plate),a(this.shadow,this.veil),i.bloom.value>0){let e=this.bloom.uniforms;this.lamps.forEach((t,n)=>{let r=n===0?this.plate:this.lamps[n-1];e.feed.value=r.texture,e.cutoff.value=n===0?.78:0,e.px.value.set(.52/t.width,.52/t.height),a(this.bloom,t)})}let o=this.smooth?this.tone:null,s=this.peripheral.uniforms;s.shutter.value=this.blur?this.shutter.track(t,n,r):0,s.shutter.value||s.chromatic.value?(this.exposed.setSize(this.hdr.width,this.hdr.height),a(this.resolve,this.exposed),a(this.peripheral,o)):a(this.resolve,o),this.smooth&&a(this.contour,null)}dispose(){this.composite&&(this.composite.dispose(),this.plate.dispose());for(let e of[this.print,this.hdr,this.exposed,this.peripheral,this.tone,this.contour,this.veil,...this.lamps,this.shadow,this.resolve,this.bloom,this.mesh.geometry])e.dispose()}},n0=new O().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r0=new A,i0=new A;function a0(e){let t=new j(e,e,{depthBuffer:!0,stencilBuffer:!1}),n=new ae(e,e,te);return n.compareFunction=515,n.magFilter=n.minFilter=d,t.depthTexture=n,t}var o0=class{target=a0(2);camera=new ce(133,1,.23,8);constructor(){this.camera.rotation.x=-Math.PI/2,this.camera.layers.enable(2),this.camera.layers.enable(3)}draw(e,t,n,r){if(t<0)return e.detail.target.depthTexture;let i=e.lights.positions[t],a=this.camera;return a.position.set(i.x,i.y,i.z),a.far=i.w,a.updateProjectionMatrix(),a.updateMatrixWorld(),n.copy(n0).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),this.target.setSize(r,r),e.renderer.setRenderTarget(this.target),e.renderer.render(e.scene,a),this.target.depthTexture}},s0=class{area;length;target;camera;anchor=new A(-1e4,1e4,1e4);constructor(e,t,n){this.area=e,this.length=n,this.target=a0(t),this.camera=new _(-e/2,e/2,e/2,-e/2,.1,n)}set(e){this.target.setSize(e,e),this.anchor.setScalar(1e5)}draw(e,t,n){let r=this.camera;this.anchor.copy(t),r.position.copy(t).addScaledVector(e.lights.sun,this.length*.65),r.lookAt(t.x,t.y,t.z),r.updateMatrixWorld();let i=this.area/this.target.width;r0.setFromMatrixColumn(r.matrixWorld,0),i0.setFromMatrixColumn(r.matrixWorld,1);for(let e of[r0,i0]){let t=r.position.dot(e);r.position.addScaledVector(e,Math.round(t/i)*i-t)}r.updateMatrixWorld(),n.copy(n0).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let a=e.renderer;a.setRenderTarget(this.target),a.render(e.scene,r)}},c0=class extends Error{constructor(e){super(`WebGL 2 不可用`,{cause:e})}},l0=class{canvas;renderer;pages;samples=0;packed;constructor(e){if(this.canvas=e,typeof WebGL2RenderingContext>`u`)throw new c0;try{this.renderer=new b({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1})}catch(e){throw e instanceof Error&&/WebGL.*context/i.test(e.message)?new c0(e):e}this.renderer.info.autoReset=!1,this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.packed=!this.renderer.extensions.has(`EXT_color_buffer_float`);let t=this.renderer.getContext(),n=e=>Array.from(t.getInternalformatParameter(t.RENDERBUFFER,e,t.SAMPLES)??[]),r=n(this.packed?t.RGBA8:t.RGBA16F),i=n(t.DEPTH_COMPONENT24);this.samples=[4,2].find(e=>r.includes(e)&&i.includes(e))??0,this.pages=n_()}dispose(){Object.values(this.pages).forEach(e=>e.dispose()),this.renderer.dispose()}};function u0(e){let{origin:t,dir:n}=ch(e),r=t.x+n.x*8,i=t.y+n.y*8,a=t.z+n.z*8,o=e.stage===`dock`?.79376:.902-.192*U(e.player.zoom),s=e.opt.fov*o+2*e.player.space*(1-U(e.player.zoom));return{eye:t,target:M(r,i,a),fov:s}}function d0(e,t){e.traverse(e=>e.layers.set(t))}var f0=new A;function p0(e,t){let n=0;for(let r of e){if(!r.root.visible||n+3>t.length)continue;for(let e of r.legs){let r=e.c.localToWorld(f0.set(0,-.089,-.051));t[n++].set(r.x,r.y,r.z,.346)}let e=t[n-2],i=t[n-1];t[n++].set((e.x+i.x)*.5,Math.min(e.y,i.y)+.113,(e.z+i.z)*.5,.865)}return n}var m0=class{film;c;scene=new a;camera=new ce(62,16/9,.065,1850);lights;indirect;uniforms;surface;animate;character;optic;static=og(`Architecture`,this.scene);far=og(`Megastructure`,this.scene);actors=og(`Actors`,this.scene);travellers=[];fx=og(`Effects`,this.scene);depth=new w({side:2,depthWrite:!0,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.25,polygonOffsetUnits:3});detail=new s0(9.6,1024,185);near=new s0(40,1536,185);wide=new s0(244,1536,550);first=new o0;second=new o0;reflection;capture;reflectionAt=new A(-1e4,0,0);quality=``;tick=0;wideTime=-99;dirty=!0;get renderer(){return this.film.renderer}constructor(t,n){this.film=t,this.c=n;let r=a_(n.layout);this.lights=new f_(r),this.indirect=new a1(n,this.lights),this.uniforms=v1(this.lights,t.pages,this.indirect),this.surface=y1(this.uniforms,0,!1,t.packed),this.animate=y1(this.uniforms,1,!1,t.packed),this.character=y1(this.uniforms,1.2,!0,t.packed),this.optic=new t0(r,this.uniforms,t.packed,n.layout.source),this.reflection=new k(128,{type:t.packed?v:u,generateMipmaps:!0,minFilter:e}),this.capture=new re(.1,850,this.reflection),this.camera.layers.enableAll(),this.detail.camera.layers.enable(2),this.detail.camera.layers.enable(3),this.near.camera.layers.enable(2),this.near.camera.layers.enable(3),this.wide.camera.layers.enable(3),this.capture.layers.enable(1),this.uniforms.atlasDetail.value=this.detail.target.depthTexture,this.uniforms.atlasNear.value=this.near.target.depthTexture,this.uniforms.atlasWide.value=this.wide.target.depthTexture}add(e,t,n=this.static,r=this.surface){return this.attach(e.geometry(),t,n,r)}attach(e,t,n=this.static,r=this.surface){let i=new ee(e,r);return i.name=t,i.matrixAutoUpdate=!1,n===this.far&&i.layers.set(1),n===this.actors&&i.layers.set(2),n.add(i),i}setSize(e,t,n=e/t){let r=this.c.opt;if(this.renderer.setSize(e,t,!1),this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.optic.setSize(e,t,r,this.film.samples),this.quality!==r.quality){this.quality=r.quality;let e=r.quality===`low`,t=r.quality===`medium`;this.detail.set(e?512:t?768:1280),this.near.set(e?768:t?1024:1536),this.wide.set(e?768:t?1024:2048),this.uniforms.pixelShadow.value=1/this.near.target.width,this.uniforms.fineShadow.value=1/this.detail.target.width,this.dirty=!0}}pose(e){let t=this.camera;t.position.copy(e.eye),t.lookAt(e.target.x,e.target.y,e.target.z),t.rotateZ(e.roll??0),e.fov&&e.fov!==t.fov&&(t.fov=e.fov,t.updateProjectionMatrix()),t.updateMatrixWorld()}captureEnvironment(e,t){let n=this.uniforms,r=this.renderer,i=this.scene.background,a=this.lights.recipe.fog;this.scene.background=this.film.packed?new y(o1(a[0]),o1(a[1]),o1(a[2])):new y(...a),this.reflectionAt.copy(e),this.capture.position.copy(e),this.capture.updateMatrixWorld(),n.hasBackdrop.value=0,n.backdrop.value=null,n.inProbe.value=1,this.capture.update(r,this.scene),n.inProbe.value=0,n.backdrop.value=this.reflection.texture,n.hasBackdrop.value=1,this.scene.background=i}insert(e,t,n,r){let i=this.scene,a=this.travellers;this.scene=n,this.travellers=r;try{this.render(e,t)}finally{this.scene=i,this.travellers=a}}render(e,t,n=!0){let r=this.renderer,i=this.c,a=i.opt,o=this.uniforms;r.info.reset(),this.pose(t),this.tick++,this.optic.apply(a);let s=a.quality===`medium`;this.lights.select(this.camera,e,!a.localShadows||a.quality===`low`?0:s?1:2),this.indirect.select(t.eye)&&(this.dirty=!0),o.signalColor.value.setHex(a.color===`amber`?0xffb14c:a.color===`scarlet`?0xff624f:9891839),o.reflectPower.value=+a.reflections,o.clock.value=e,o.useAO.value=+a.contact;let c=o.castSpots.value,l=p0(this.travellers,c),u=i.s.enemies.filter(e=>e.hp>0&&F(e.pos,i.p)<32).sort((e,t)=>F(e.pos,i.p)-F(t.pos,i.p)),d=[...i.layout.sites.filter(e=>e.person&&F(e,i.p)<32),...u.map(e=>e.pos)];for(let e=l;e<c.length;e++){let t=d[e-l];t?c[e].set(t.x,t.y+.02,t.z,.81):c[e].set(0,-1e4,0,0)}let f=t.eye,p=N(f,0,-.3,0);this.fx.visible=!1,this.scene.overrideMaterial=this.depth,this.detail.draw(this,p,o.sunDetailMatrix.value),this.near.draw(this,p,o.sunNearMatrix.value);let m=(i.layout.route||i.stage===`well`)&&e-this.wideTime>(a.quality===`high`?.115:.32);(this.dirty||m||this.wide.anchor.distanceTo(tg(p))>25)&&(this.wideTime=e,this.wide.draw(this,p,o.sunWideMatrix.value));let h=s?384:768;o.localStep.value=1/h,o.localA.value=this.first.draw(this,this.lights.pools.x,o.projectA.value,h),o.localB.value=this.second.draw(this,this.lights.pools.y,o.projectB.value,h),this.scene.overrideMaterial=null,a.reflections&&(this.dirty||this.reflectionAt.distanceTo(tg(f))>65)&&n&&this.captureEnvironment(f,e),this.dirty=!1,this.fx.visible=!0,r.setRenderTarget(this.optic.hdr),r.render(this.scene,this.camera),this.optic.finish(r,this.camera,e,t.take),this.lights.live.length=0}dispose(){sg(this.scene);for(let e of[this.depth,this.character,this.animate,this.surface,this.optic,this.indirect,this.detail.target,this.near.target,this.wide.target,this.first.target,this.second.target,this.reflection])e.dispose()}},h0=(e,t,n,r,i)=>U((e-t)/(n-t))*(1-U((e-r)/(i-r))),g0=(e,t,n=.25)=>h0(e,0,t*n,t*n,t);function _0(e,t,n=1){if(t<=e[0][0])return e[0][n];let r=1;for(;r<e.length&&t>e[r][0];)r++;if(r===e.length)return e.at(-1)[n];let i=e[r-1],a=e[r],o=a[0]-i[0],s=(t-i[0])/o,c=(e,t)=>(t[n]-e[n])/(t[0]-e[0]),l=(e,t,n)=>{let r=c(e,t),i=c(t,n);return r*i<=0?0:2*r*i/(r+i)},u=r>1?l(e[r-2],i,a):c(i,a),d=r<e.length-1?l(i,a,e[r+1]):c(i,a);return V(i[n],a[n],s*s*(3-2*s))+o*s*(1-s)*((1-s)*u-s*d)}var v0=[[0,.017,1.01,.02,-.21,.04,-.044,.09],[.113,.002,.854,.12,-.521,.277,.22,-.013],[.227,.051,.935,.255,-.788,.681,.239,.164],[.343,.156,1.104,.52,-.748,1.035,.223,.321],[.434,.222,1.237,.763,-.579,1.266,.11,.372],[.532,.259,1.293,.816,-.384,1.308,-.178,.274],[.647,.202,1.325,.678,-.303,1.042,-.393,.245],[.739,.14,1.28,.415,-.231,.728,-.356,.16],[.846,.061,1.042,.106,-.152,.277,-.292,.062],[.948,.031,.862,-.085,-.417,-.043,-.114,.303],[1,.004,.919,-.027,-.32,-.046,-.04,.217]];function y0(e){let{p:t,forward:n,u:r}=hm(e),i=V(e.start,e.end,U((r-.54)/.227));return{u:r,forward:n,rise:t.y-i,h:e.top-i,ext:e.extent,load:h0(r,.017,.19,.852,.999),palm:h0(r,.084,.364,.536,.773),side:_0(v0,r),y:_0(v0,r,2)+(e.top-i-.72)*h0(r,.013,.269,.717,.925),belt:_0(v0,r,3),pitch:_0(v0,r,4),roll:_0(v0,r,5),yaw:_0(v0,r,6),gaze:_0(v0,r,7)}}function b0(e,t){let n=t.load;e.body.position.lerp(new A(t.side,t.y,.012),n),e.body.position.y-=t.rise+.014*h0(t.u,.3,.412,.548,.684),e.body.position.z+=.086*U((t.h-.74)/.36)*h0(t.u,.074,.203,.225,.354),e.belt.rotation.set(V(e.belt.rotation.x,-.218,n),V(e.belt.rotation.y,t.yaw*.61+.071,n),V(e.belt.rotation.z,t.belt,n)),e.coat.rotation.set(V(e.coat.rotation.x,t.pitch,n),V(e.coat.rotation.y,t.yaw,n),V(e.coat.rotation.z,t.roll,n),`YXZ`)}var x0=[[0,.122,-.078,.12,-.081,.02],[.09,.223,.03,.14,-.078,.083],[.192,.481,.117,.203,-.453,.174],[.322,.628,.024,.27,-.45,.313],[.474,.714,-.282,.334,-.257,.58],[.629,.638,-.475,.348,-.092,.596],[.755,.341,-.416,.303,.126,.416],[.88,.166,-.231,.148,.109,.091],[1,.123,.092,.116,.014,-.043]],S0=[[0,-.112,.122,.112,-.17,-.061],[.148,-.127,.194,.191,-.453,.061],[.254,-.037,.347,.266,-.886,.172],[.38,.131,.467,.348,-.939,.329],[.515,.275,.399,.319,-.622,.464],[.629,.312,.328,.269,-.387,.421],[.753,.183,.326,.265,-.317,.282],[.872,-.063,.422,.295,-.662,.145],[.931,-.107,.317,.258,-.474,.016],[1,-.132,.14,.142,-.102,.02]];function C0(e,t){let n=t===1,r=n?x0:S0,{u:i,forward:a,h:o,rise:s,ext:c}=e,l=n?h0(i,.113,.298,.662,.869):h0(i,.155,.374,.721,.952),u=_0(r,i,2),d=_0(r,i),f=_0(r,i,3)+o*l,p=n?h0(i,.817,.865,.913,.986):0;return{x:d,y:f-s,z:V(u,a-c-.599,p),pitch:_0(r,i,4),roll:_0(r,i,5),spread:n?.226+.43*e.belt:.186-1.05*l,yaw:n?-.17-.263*l:.127-.234*l}}var w0=M(-.246,.041,.017);function T0(e,t,n){let a=n===0?t.palm:h0(t.u,.079,.291,.695,.945),o=e.coat.quaternion.clone().invert(),s=t.u,c=n===0?new A(w0.x,w0.y+t.h-t.rise,t.forward+w0.z):new A(.394,t.y+.39-t.rise,.081+.165*Math.sin(Math.PI*(s-.22))),l=n===0?new r(-.162,.209,-1.541,`YXZ`):new r(-.175,-.29,.22,`YXZ`),u=new r().setFromQuaternion(o.clone().multiply(new i().setFromEuler(l)),`YXZ`);return{at:c.sub(e.body.position).sub(e.coat.position).applyQuaternion(o),rot:u,k:a}}var E0=e=>Math.max(1,Math.round(e/.337)),ev=.587,tv=.384,nv=.624;function rv(e,t,n){let r=n*t,i=e/E0(e),a=H(1+(r-n)/nv),o=H((r-.073)/(n-.396)),s=o*e/i,c=e*o-.009*Math.sin(s*2*Math.PI),l=Math.sin(s*Math.PI),u=U(r/.219)*(1-U(a/.604));return{y:c,beat:s,side:l,end:a,across:U((a-.205)/.795),lean:(.009+.009*l*l)*u}}function iv(e,t,n){let r=H(e,-.1,.14);return V(e,r,U(1-t/Math.min(n,.88+Math.abs(r-e)*.98)))}function av(e,t){let{layout:n,p:r}=e,i=new Set(e.s.track.seen),a=new Set([t.id]),o=[{at:t.id,first:t}],s=t=>Math.cos(z(r,t)-e.player.yaw);for(let{at:e,first:c}of o){let l=n.edges.filter(t=>t.kind===`main`&&(t.from===e||t.to===e)).map(t=>n.nodes[t.from===e?t.to:t.from]).sort((e,t)=>s(t)-s(e)||e.id-t.id);for(let n of l){if(a.has(n.id))continue;a.add(n.id);let s=e===t.id?n:c;if(!i.has(n.id))return P(N(r,0,1.48),me(R(r,s)),8);o.push({at:n.id,first:s})}}}function ov(e){return e.layout.seams.find(t=>(!t.dynamic||e.terrain.raised.has(t.dynamic))&&((t.id!==`sieve`||e.p.z>=t.foot.z-.39)&&F(e.p,t.foot)<2.55||F(e.p,t.top)<2.45))}function sv(e,t){let n=e.player;if(!e.handsFree)return;let r=F(n.pos,t.foot)<F(n.pos,t.top);if(t.lift&&!e.terrain.clear(N(e.p,0,1.12),N(t[r?`foot`:`top`],0,1.12))){e.note(`绕到升降台入口`,`quiet`,2,{icon:`lift`,label:`入口`,then:`walk`});return}if(r&&!th(e,t.id)){e.note(`本层造换核心仍在工作`,`alert`,4,{icon:`core`,label:`造换核心`,then:`lock`});return}let i=t[r?`foot`:`top`],a=t[r?`top`:`foot`],o=H(F(i,n.pos)*.21,t.lift?.12:.228,.49)+(t.lift?0:Math.max(.092*n.raise,.083*U(Math.abs(B(n.torso))*.45))),s=t.lift?H(Math.abs(i.y-a.y)*.147+1.1,2.22,4.31):.468+Math.abs(i.y-a.y)/2.73;n.lift={id:t.id,from:{...i},to:{...a},start:{...n.pos},approach:o,time:0,span:s+o,yaw:n.torso,pitch:n.pitch,rung:-1,mechanical:t.lift},n.grace=n.buffer=n.flight=0,n.aimed=n.sprinting=!1,n.ground=!1,n.moving=0,n.charge=-1,n.velocity=M(),n.knock=M(),e.sound(`door`),e.stage===`lesson`&&r&&(e.s.tutorial=Math.max(e.s.tutorial,2))}function cv(e){if(!e.handsFree)return;if(!e.player.ground&&e.player.grace<=0){e.player.buffer=.11;return}let t=ov(e);t?sv(e,t):_m(e)||(e.player.grace=e.player.buffer=e.player.flight=0,e.player.velocity.y=7.8,e.player.ground=!1,e.sound(`jump`))}function lv(e){let t=e.player;!e.handsFree||t.hp>=100||t.charge>=0?t.hp===100&&e.note(`完整度已满`,`quiet`,2):e.supplies.repairs<=0?e.note(`没有可用的修复单元`,`alert`,2):(e.supplies.repairs--,t.hp=H(t.hp+40,0,100),t.repair=1.1,e.sound(`pickup`),e.note(`修复单元已接入`,`chime`,2),e.stage===`dock`&&e.store(`base`))}function uv(e){let t=e.s.track.pins,n=t.findIndex(t=>F(t,e.p)<4);n===-1?(t.length>=3&&t.shift(),t.push({...e.p}),e.note(`测绘标记 · `+t.length+` / 3`,`chime`,4,{icon:`pin`,value:t.length+` / 3`})):(t.splice(n,1),e.note(`测绘标记已移除`,`quiet`,4,{icon:`pin`,then:`close`})),e.sound(`ui-click`)}var dv=e=>H(.45+e*.204,.47,2.01);function fv(e,t,n){let r=e.player,i=r.velocity,a=e.terrain.decks.at(r.pos).some(e=>e.tunnel&&Math.abs(r.pos.x-e.x)<e.w/2+.4&&Math.abs(r.pos.z-e.z)<e.d/2+.4&&Math.abs(r.pos.y-e.y)<12),o=e.stage===`dock`?0:a?-.95:e.stage===`lesson`?0:e.stage===`well`&&e.s.throat.phase===`cavity`?-.35:.9;r.space=W(r.space,o,o<0?3.24:1.23,n);let s=r.hold?.type===`scan`?e.layout.candidates.find(e=>e.id===r.hold?.target):void 0,c=s?U((1.04-Math.abs(B(z(e.p,s)-r.yaw)))/.647):0;e.reading=e.opt.motion?H(e.reading+H(c-e.reading,-n/.583,n/.806)):0,r.aimed=!r.lift&&!r.hold&&!e.committed&&e.stage!==`dock`&&(t.aim||r.charge>=.12);let l=r.aimed||r.trigger!==void 0||r.charge>=0||e.now-r.fired<.293;if(r.raise=H(r.raise+n*(l?1/.15:-1/.286)),r.zoom=H(r.zoom+n*(r.aimed?1/.219:-1/.292)),r.vault){vm(e,n,t.z>.22);return}if(r.lift){let t=r.lift;t.time+=n;let i=H((t.time-t.approach)/(t.span-t.approach)),a=U(t.time/t.approach),o={...r.pos};if(r.torso=t.mechanical?t.yaw:t.yaw-B(t.yaw)*a,t.time<t.approach){r.pos=L(t.start,t.from,a),r.walk+=Math.PI*I(o,r.pos)/1.14,r.speed=I(o,r.pos)/n;return}let s=t.to.y>t.from.y,c=Math.abs(t.to.y-t.from.y);if(t.mechanical){let a=U((i-.073)/.852);r.pos=L(t.from,t.to,a),e.terrain.setCar(t.id,r.pos),i>.9&&i-n/(t.span-t.approach)<=.9&&e.sound(`door`,r.pos,.63)}else{if(t.pitch!==void 0){let e=t.span-t.time,i=t.span-t.approach;Math.abs(r.pitch-iv(t.pitch,e+n,i))>1e-5?delete t.pitch:r.pitch=iv(t.pitch,e,i)}let a=s?i:1-i,o=s?t.from:t.to,l=s?t.to:t.from,u=rv(c,a,t.span-t.approach),d=Math.floor((u.beat+.3)/2);t.rung!==d&&u.y>.27&&u.end<.51&&e.sound(`step`,r.pos,.51),t.rung=d,r.pos=L(o,l,u.across),r.pos.y=o.y+u.y,r.pos.z-=u.lean}r.speed=0,i===1&&(e.terrain.car=void 0,r.pos={...t.to},r.ground=!0,delete r.lift,r.invincible=1,r.landing=e.now,r.impact=.23,e.sound(`land`),e.stage===`well`&&r.pos.y>30&&(e.s.throat.lifted=!0,e.s.throat.wait=5));return}if(r.buffer=Math.max(0,r.buffer-n),r.grace=Math.max(0,r.grace-n),r.ground&&r.buffer>0&&cv(e),r.lift||r.vault)return;let u=ge(r.yaw),d=M(u.x*t.z-u.z*t.x,0,u.z*t.z+u.x*t.x),f=Math.min(1,Math.hypot(d.x,d.z)),p=me(d);e.travelIntent=f,r.sprinting=t.sprint&&!e.committed&&!r.hold&&!r.aimed&&r.charge<0&&r.trigger===void 0&&f>.2;let m=(r.sprinting?7.7:r.aimed?2.45:4.75)*(r.slow>0?.36:1)*(e.stage===`dock`?.74:1),h=r.hold||r.recover>0||e.pressureTier===`breach`?0:f*m*(e.committed?.48:1),g=r.ground?18:5;i.x=W(i.x,p.x*h,g,n),i.z=W(i.z,p.z*h,g,n);let _={...e.p};e.terrain.move(e.p,(i.x+r.knock.x)*n,(i.z+r.knock.z)*n,r.ground)&&Math.hypot(r.knock.x,r.knock.z)>19&&r.recover>0&&(e.wound(e.h.selected.includes(`inertia`)?5:10,`后坐撞击`),r.knock.x=r.knock.z=0),r.knock.x*=Math.exp(-6.25*n),r.knock.z*=Math.exp(-6.25*n),i.y-=21*n;let v=e.terrain.vertical(e.p,i.y,n);if(r.ground&&!v.ground&&i.y<0&&(r.grace=.088),v.ground||(r.flight+=n),v.ground&&!r.ground&&(r.landing=e.now,r.impact=H(-i.y/11),r.flight=r.grace=0,i.y<-5.8&&(e.sound(`land`),e.s.strikeCamera=.14),i.y<-15&&e.wound(Math.min(100,(i.y**2/42-5)*4.4)*e.rules.fall*(e.h.selected.includes(`inertia`)?.7:1),`高度跌落`)),r.ground=v.ground,i.y=v.vy,!r.ground&&r.velocity.y<-24){e.stage===`dock`||e.stage===`lesson`?e.recover():e.s.throat.phase===`open`?(r.pos=M(0,38,10),r.velocity=M(),r.knock=M(),r.ground=!0):e.wound(105,`坠入深井`,!0);return}let y=I(_,e.p),b=Math.min(y/n,Math.hypot(i.x,i.z));if(r.speed=W(r.speed,b,24,n),y>0&&r.ground){e.h.stats.steps+=y;let t=dv(r.speed),i=r.walk;if(r.walk+=Math.PI*b*n/t,r.foot=r.walk/Math.PI%1,Math.floor(r.walk/Math.PI)!==Math.floor(i/Math.PI)&&b>.38&&(e.sound(`step`,r.pos,r.sprinting?.72:r.aimed?.266:.44),r.sprinting&&!e.dark&&e.stage!==`dock`&&e.s.time>25))for(let t of e.s.enemies)I(t.pos,e.p)<18&&(t.alert=3,t.goal={...e.p})}r.moving=W(r.moving,H(b/4.5),14,n);let x=s?z(e.p,s):l||r.recoil>0||r.shove>0||f<.01&&e.scanning?r.yaw:f>.01?z(M(),p):r.torso,S=e.committed?18:l||r.recoil>0?15.4:10.48;r.torso+=H(B(x-r.torso)*(1-Math.exp(-n*(l||e.committed||r.recoil>0?32:15))),-S*n,S*n);let C=e.s.track;F(C.path.at(-1),e.p)>4&&r.ground&&(C.path.push({...e.p}),C.path.length>3500&&C.path.splice(0,200));for(let t of e.layout.nodes)if(F(t,e.p)<Math.min(t.w,t.d)*.52&&G(C.seen,t.id)&&(e.stage!==`dock`&&e.stage!==`lesson`&&e.stage!==`well`&&e.note(t.name,`quiet`,2.5),e.rules.soft&&ft(e.stage))){let n=av(e,t);n&&e.fx.push({type:`sound`,source:`draft`,at:n})}}var pv=[`night`,0xbcbac8,.2],J=[`shoe`,0xc9c7c9,.24],mv=[`stand`,0xa09b98,.31],hv=[`latch`,0xbcb7af,.23],gv=[`stock`,0xb9b7bf,.22];function _v(e,t,n,r,i=.72,a=.64,o){let s=[[1,0],[a,1],[-a,1],[-1,0],[-a,-1],[a,-1]],c=[],l=r[0][0],u=r.at(-1)[0]-l,d=0;for(let[i,[a,f,p,m=0,h=0]]of r.entries()){let g=s.map(([e,t])=>M(m+e*f,a,h+t*p)),_=(a-l)/u;for(let a=0;a<6;a++){let s=(a+1)%6,l=[1,.846,.154,0,.154,.846,1],u=o&&a!==1&&a!==4?o:a<3?n:t;i>0&&e.face(u,c[s],c[a],g[a],g[s],[l[a+1],d,l[a],_]),(i===0||i===r.length-1)&&a>0&&a<5&&(i===0?e.face(t,g[0],g[a],g[a+1]):e.face(n,g[0],g[a+1],g[a]))}d=_,c=g}}function vv(e){let t=[[.005,.036,.083,.039,0],[.039,.061,.085,.068,.205],[.053,.065,.086,.072,.313],[.071,.071,.086,.079,.392],[.105,.078,.085,.085,.565],[.132,.08,.092,.088,.695],[.171,.079,.086,.094,.886],[.211,.067,.059,.082,1]],n=[1,.69,.17,0,-.17,-.69,-1],r=[0,.129,.418,.5,.582,.871,1],i=[`skin`,0xb6b3b2,.37],a=[];for(let[o,[s,c,l,u,d]]of t.entries()){let f=n.map(e=>{let t=Math.abs(e),n=[0,5e-4,.001,.022,.011,.001,0,0][o],r=t>.84?-.008:t>.5?-l*.787:-l*(t>.1?.984:1)-(t===0?n:0);return M(e*c,s,r)});if(f.push(M(-c*.73,s,u*.79),M(c*.7,s,u*.79)),o!==0)for(let n=0;n<f.length;n++){let s=(n+1)%f.length;n<6?e.face([`still`,0xd0cbd0],a[n],a[s],f[s],f[n],[r[n],t[o-1][4],r[s],d]):e.face(i,a[n],a[s],f[s],f[n])}if(o===0)for(let t=1;t+1<f.length;t++)e.face(i,f[0],f[t+1],f[t]);a=f}_v(e,[`skin`,9275015],i,[[-.063,.059,.054,0,.021],[.016,.054,.047,0,.019],[.066,.054,.046,0,.014]]);for(let t of K){let n=M(.077*t,.082,.006),r=N(n,0,-.023,-.012),a=N(n,t*.013,.033,.008),o=N(n,0,.032,-.012);e.face(i,r,N(n,.011*t,-.004,.019),a,o),e.face([`still`,0x998581],r,o,N(n,.01*t,.025,-.004),N(n,.01*t,-.014,.001),[.1,.27,.25,.53])}let o=[[-.087,.105,-.047],[-.064,.142,-.083],[-.026,.143,-.103],[.023,.149,-.103],[.067,.134,-.081],[.086,.107,-.041],[.085,.125,.013],[.074,.074,.066],[.049,.048,.093],[-.05,.058,.095],[-.078,.069,.063],[-.086,.131,.009]].map(([e,t,n])=>M(e,t,n)),s=o.map(e=>M(e.x*1.07,.184+(e.x<0?.016:0)+e.z*.17,e.z*1.054+.003)),c=o.map(e=>M(e.x*.757-.009,.228+e.z*.06+Math.cos(e.x*39)*.005,e.z*.81+.013)),l=M(-.014,.244,.026);e.loft(pv,[[.045,.057,.039,0,.035],[.128,.084,.078,0,.013],[.192,.084,.092,0,.01],[.224,.061,.056]],9,.19);for(let t=0;t<o.length;t++){let n=(t+1)%o.length;e.face(`night`,o[t],o[n],s[n],s[t]),e.face(`night`,s[t],s[n],c[n],c[t]),e.face(`night`,c[t],c[n],l),e.face(pv,N(o[t],-.22*o[t].x,.011,-.27*o[t].z),N(o[n],-.22*o[n].x,.011,-.27*o[n].z),o[n],o[t])}for(let[t,n,r,i]of[[0,-.076,.089,-.057],[1,-.045,.119,-.097],[2,.006,.116,-.107],[3,.046,.126,-.095],[4,.075,.088,-.063],[7,.051,.019,.096],[8,.014,.026,.103],[9,-.062,.024,.094]]){let a=o[t],s=o[t+1];e.face(`night`,a,M(n,r,i),s)}for(let[t,n,r,i]of[[1,-.008,.119,-.012],[3,.003,.109,-.009],[4,.003,.097,-.002],[8,.013,.135,.024],[10,-.01,.083,.006],[6,.009,.078,.019]]){let a=(t+1)%s.length,l=N(o[t],n,r-o[t].y,i);e.face(`night`,c[t],s[t],l),e.face(`night`,c[t],l,s[a])}e.tube(gv,M(-.078,.069,.03),M(-.089,.069,.031),.017,6),e.tube(hv,M(-.088,.069,.031),M(-.09,.069,.031),.009,6),e.bar(J,M(-.078,.071,.037),M(-.054,-.012,.062),.011,.012)}var Y=[`armour`,0xf2f3f7],yv=[`armour`,0xb1afb4],bv=[`trim`,0xd1cbbe],xv=[`weave`,0xaeabae],Sv=[`braid`,0xd7d4d8],Cv=[`cabinet`,0xced0d0],wv=[`shoe`,9670806];function Tv(e,t,n,r,i,a,o,s,c=[0,0,0],l=!1,u=.009){e.at(M(n,r,i),c,()=>{let n=a*.5,r=o*.5,i=Math.min(u,a*.24,o*.24),c=Math.min(.004,s*.27),d=[[-n+i,-r],[n-i,-r],[n,-r+i],[n,r-i],[n-i,r],[-n+i,r],[-n,r-i],[-n,-r+i]],f=(e,t)=>d.map(([i,a])=>M(i*(1-t/n),a*(1-t/r),e*(l?1:-1))),p=f(-s*.5,0),m=f(s*.5-c,0),h=f(s*.5,c);for(let n=0;n<8;n++){let r=(n+1)%8;if(e.face(yv,p[n],p[r],m[r],m[n]),e.face(n>2&&n<6?bv:Y,m[n],m[r],h[r],h[n]),n>0&&n<7){e.face(J,p[0],p[r],p[n]),e.face(t,h[0],h[n],h[r]),e.uv.length-=6;for(let t of[0,n,r])e.uv.push(.5+d[t][0]/a,.5+d[t][1]/o)}}})}function Ev(e,t,n,r=-1,i=!1){e.at(t,[0,r<0?Math.PI:0,0],()=>{e.tube(J,M(0,0,-.004),M(0,0,.008),n,8,n*.89),e.tube(bv,M(0,0,.008),M(0,0,.011),n*.886,8,n*.819);let t=n*.812;e.face(`socket`,M(-t,-t,.012),M(t,-t,.012),M(t,t,.012),M(-t,t,.012),[0,0,1,1]),i&&e.box(q(0xd86843,.95),0,0,.0126,n*.48,n*.193,.001)})}function ey(e,t,n,r,i=0,a=.006,o=bv){e.at(t,[0,0,i],()=>{let t=n/2,i=r/2,s=.007,c=[M(-t+s,-i),M(t-s,-i),M(t,-i+s),M(t,i-s),M(t-s,i),M(-t+s,i),M(-t,i-s),M(-t,-i+s)];for(let t=0;t<8;t++)e.bar(o,c[t],c[(t+1)%8],a,a*.83)})}function ty(e,t,n=.0061,r=wv){for(let i=1;i<t.length;i++)e.tube(r,t[i-1],t[i],n,5,n,!1)}function ny(e,t,n,r,i,a,o,s,c=0,l=0,u=8){e.at(M(n,r,i),[l,0,c],()=>e.loft(t,[[-s*.51,a*.968,o*.977],[-s*.39,a,o],[s*.46,a,o],[s*.51,a*.973,o*.969]],u,.327,!1))}function ry(e){_v(e,`mantle`,`yoke`,[[-.021,.145,.117],[.083,.139,.103],[.172,.148,.108],[.269,.172,.123,0,-.008],[.367,.189,.128],[.424,.159,.098],[.466,.112,.083]],.73,.71),_v(e,`stand`,`stand`,[[.41,.101,.095],[.47,.094,.094],[.498,.089,.084],[.527,.083,.077]]),ny(e,Y,0,.487,-.006,.101,.093,.046,-.038),ny(e,J,0,.522,-.006,.094,.084,.023,-.038),Ev(e,M(-.026,.489,-.099),.012);for(let t of K){let n=M(.213*t,.393,.002),r=M(.087*t,.465,.009),i=M(.164*t,.414,-.086),a=M(.159*t,.431,.078);e.face(Y,i,n,r),e.face(Y,a,r,n),e.face(yv,M(.092*t,.451,-.057),i,r),e.face(`armour`,M(.088*t,.426,.092),r,a),e.bar(t<0?Y:yv,M(t*.166,.392,-.073),M(t*.124,.444,.085),.055,.04),e.bar(t<0?Y:yv,M(.117*t,.446,-.02),M(t*.121,.416,-.097),.072,.043),e.bar(Sv,M(.119*t,.421,-.105),M(.102*t,.277,-.13),.053,.029),e.bar(xv,M(.1*t,.272,-.132),M(.078*t,.128,-.107),.034,.019),e.bar(J,M(.147*t,.316,-.088),M(.136*t,.104,-.073),.037,.046);for(let n=0;n<3;n++){let r=.104+.064*n;e.bar(n===1?Sv:J,M(.113*t,r,-.087),M((.141+.011*n)*t,r+.027,-.014),.027),e.bar(xv,M(.106*t,r+.011,.087),M((.141+.011*n)*t,r+.027,.008),.027)}}for(let t=0;t<4;t++){let n=.064+.068*t;Tv(e,t%2==0?J:yv,.008,n,-.11-t*.007,.096,.043,.026,[.052,0,t%2?.038:-.086]),e.box(hv,-.026,n-.004,-.126-t*.007,.012,.026,.009)}Tv(e,Cv,-.104,.351,-.127,.108,.12,.041,[.14,.235,-.098],!1,.012),Ev(e,M(-.116,.315,-.154),.019),e.bar(xv,M(-.126,.287,-.128),M(-.123,.227,-.128),.024),ey(e,M(-.127,.262,-.153),.034,.04,-.257,.0049),Tv(e,Y,-.084,.193,-.112,.066,.083,.034,[.229,.217,.098]),Tv(e,Y,.11,.335,-.114,.082,.079,.053,[-.061,-.326,.024]),e.box(yv,.107,.297,-.139,.068,.009,.016),Tv(e,yv,.118,.193,-.098,.064,.109,.061,[.155,-.372,.043]),Ev(e,M(.082,.38,-.136),.018),Tv(e,Y,-.049,.142,-.116,.061,.065,.029,[.182,0,.095]),Ev(e,M(-.049,.123,-.131),.014),e.cable([`trim`,9538697],M(.081,.382,-.147),M(.051,.362,-.158),-.021,.005,4,5,-.004),ty(e,[M(.051,.362,-.158),M(.033,.299,-.164),M(.046,.203,-.158),M(.04,.167,-.162),M(.021,.152,-.167),M(-.049,.14,-.149)],.006,[`weave`,0xeee6dc]),ty(e,[M(.115,.152,-.126),M(.12,.077,-.126),M(.156,.046,-.076),M(.176,.064,-.022),M(.168,.157,-.021)],.0073);for(let t of K)ty(e,[M(t*.082,.511,-.037),M(t*.079,.465,-.091),M(t*.052,.434,-.116),M(t*.027,.372,-.141),M(t*.014,.285,-.151),M(t*.015,.192,-.126)],.0091,t>0?J:xv);Tv(e,[`armour`,0xcfccce],-.079,.342,.111,.133,.186,.042,[-.041,-.177,.208],!0,.018),Tv(e,Y,.084,.34,.116,.142,.172,.047,[-.087,.261,-.142],!0,.023),Tv(e,yv,.067,.223,.115,.128,.066,.033,[-.102,.042,.117],!0),Tv(e,Y,-.074,.171,.098,.143,.068,.037,[-.156,-.214,-.257],!0),Tv(e,[`armour`,0xbcb4af],.057,.087,.094,.156,.081,.041,[-.067,.114,.134],!0),e.bar(wv,M(0,.447,.091),M(-.019,.031,.121),.052,.04);for(let t=0;t<9;t++){let n=-.007+t*.002,r=.083+t*.044,i=.122+.021*Math.sin(t*.374);e.box(t%2?yv:Y,n,r,i,.034+t%3*.007,.034,.024,[-.021,.033,.067]),(t===7||t===8)&&e.box(J,n,r,i+.012,.012,.023,.009)}for(let t of K){let n=t>0?.311:.225;e.bar(xv,M(t*.151,n,.086),M(t*.126,n+.114,.123),.026,.015),Ev(e,M(.102*t,n,.139),t>0?.013:.009,1)}ty(e,[M(-.126,.434,.108),M(-.122,.375,.139),M(-.086,.313,.149),M(-.108,.195,.139),M(-.102,.103,.128),M(-.084,.058,.112)],.0072),ty(e,[M(.041,.435,.118),M(.055,.313,.155),M(.041,.251,.151),M(.102,.23,.15),M(.104,.118,.137)],.005,[`weave`,0xc4c5ce]),e.bar(Sv,M(-.108,.427,.141),M(-.088,.27,.154),.028,.011),e.bar(xv,M(-.088,.27,.154),M(-.119,.192,.139),.024,.012),e.bar(Y,M(-.121,.39,.154),M(-.077,.384,.158),.019,.013),e.bar(hv,M(-.111,.31,.159),M(-.076,.305,.16),.011,.012),e.bar(J,M(-.104,.266,.158),M(-.064,.193,.16),.026,.012),ey(e,M(-.066,.196,.167),.038,.047,.305,.005,Y),e.bar(yv,M(-.073,.214,.171),M(-.056,.185,.173),.017,.01),ty(e,[M(-.058,.174,.161),M(-.044,.153,.153),M(-.057,.09,.137),M(-.102,.019,.111)],.0067,xv),e.bar(J,M(.032,.419,.146),M(.102,.416,.132),.023,.013),e.box(hv,.084,.418,.146,.02,.011,.008);for(let t of[1,3,5,8]){let n=.083+t*.044,r=.135+.021*Math.sin(t*.374);e.box(Y,-.006+t*.002,n,r,.039,.024,.009,[.034,-.026,-.051]),e.box(J,-.007+t*.002,n-.002,r+.005,.012,.012,.004)}Ev(e,M(.007,.385,.154),.016,1,!0)}function iy(e){_v(e,`trouser`,`trouser`,[[-.121,.101,.087],[-.064,.162,.105],[.036,.152,.111],[.099,.144,.106]],.72,.747),ny(e,J,0,.041,0,.166,.13,.084,.035,-.02,12),ny(e,`weave`,0,.051,.001,.176,.133,.049,-.057,.016,12),ny(e,xv,0,-.055,0,.19,.149,.05,.239,-.02,12),ey(e,M(.065,.046,-.133),.058,.044,.206,.007),e.box(oy,.065,.046,-.132,.042,.025,.013,[0,0,.148]),e.box(bv,.089,.05,-.137,.019,.008,.013);for(let t=0;t<4;t++){let n=-.105+.039*t;e.box(t%3?yv:Y,n,.051-.071*n,-.124,.027,.057,.017,[0,-n*1.83,-.18])}for(let t=-1;t<=1;t++){let n=t*.064;e.box(xv,n,-.052+n*.233,-.146,.033,.067,.016,[0,0,.207]),e.box(J,n,-.063+n*.23,-.153,.016,.043,.008,[0,0,.229])}ey(e,M(-.065,-.069,-.158),.037,.061,.234,.006,[`trim`,0xb2a9a3]),ey(e,M(-.096,-.132,-.143),.031,.059,.131,.0045),Tv(e,yv,.155,.025,.021,.077,.077,.093,[.021,1.426,.035],!0),Tv(e,Y,-.155,.044,.043,.067,.071,.09,[0,1.523,-.046],!1);for(let t of K){let n=M(.105*t,.048,.107);e.bar(J,N(n,0,.026),N(n,0,-.044),.071,.039),e.box(yv,.12*t,-.068-.025*t,.111,.072,.081,.041,[-.017,t*.43,-.14]),e.box(Y,.045*t,-.056-.012*t,.139,.047,.065,.027,[-.062,t*.168,-.17]),ey(e,M(.081*t,.051,.139),.038,.052,-.067,.0048,Y)}e.bar(xv,M(.091,.088,.108),M(.036,-.078,.151),.021,.013),e.cable(J,M(.124,.139,.023),M(.145,-.021,-.036),.109,.006,6,5,.052)}function ay(e,t){let n=t>0?.211:.142;e.box(Sv,0,-n*.5,0,.026,n,.012),e.box(Y,0,-n+.006,0,.029,.016,.017),e.box(J,0,-.038,0,.033,.013,.017),t<0?ey(e,M(0,-.018,-.011),.032,.038,.01,.004):e.bar(xv,M(-.01,-.048,.004),M(-.044,-.189,.021),.017,.011)}var oy=[`shoe`,0x99929c];function sy(e,t){if(_v(e,`trouser`,`trouser`,[[-.461,.06,.071],[-.356,.072,.077,0,-.005],[-.32,.077,.084],[-.197,.089,.1,0,-.004],[-.068,.091,.108],[.033,.079,.092]],.72,.726),ny(e,J,0,-.107,0,.107,.115,.034,t>0?-.175:.212,0),ny(e,xv,0,-.221,0,.098,.116,.046,-.234*t,-.209),ny(e,Sv,0,-.295,.005,.092,.101,.036,.363*t,.172),ny(e,J,0,-.378,-.005,.082,.094,.035,.074*t),e.bar(Sv,M(-t*.029,-.081,-.102),M(.067*t,-.291,-.075),.026,.017),e.bar(J,M(t*.026,-.074,.101),M(.097*t,-.226,.019),.024,.019),t<0)Tv(e,Y,-.101,-.2,.003,.149,.133,.05,[-.17,cy,-.026],!1,.013),e.box(J,-.123,-.156,.006,.022,.029,.139),e.box(hv,-.13,-.161,.014,.011,.015,.052),e.box(yv,-.098,-.308,.027,.061,.059,.121,[.19,.076,.053]),e.bar(Y,M(-.101,-.044,-.043),M(-.102,-.227,-.036),.027),ey(e,M(.065,-.247,-.073),.032,.05,.052,.0045,bv);else{Tv(e,J,.091,-.13,-.026,.098,.126,.047,[-.1,-cy,.117]),e.box(Y,.111,-.162,-.01,.019,.038,.133),e.bar(J,M(.112,-.16,-.009),M(.116,-.254,-.014),.033,.05);for(let t of[-.169,-.244]){e.box(yv,.124,t,-.018,.019,.03,.084);for(let n of[-.062,.028])e.box(bv,.138,t,n,.031,.022,.009)}e.box(yv,.091,-.228,.044,.038,.081,.067,[.183,0,-.072]),e.bar(Y,M(.11,-.106,-.075),M(.118,-.179,-.04),.012,.014),ey(e,M(-.041,-.256,-.115),.026,.043,-.122,.004)}}var cy=Math.PI*.5;function ly(e,t){_v(e,`trouser`,`trouser`,[[-.419,.052,.061],[-.199,.063,.072,0,.008],[-.133,.073,.077,0,.017],[-.072,.073,.078],[.027,.061,.07]]),_v(e,`shoe`,`shoe`,[[-.428,.056,.064],[-.358,.061,.069],[-.212,.066,.081,0,.009],[-.173,.069,.078,0,.011]]),ny(e,Sv,0,-.056,0,.083,.091,.043,t*.076,.074),ny(e,J,0,-.105,.007,.08,.09,.047,t*-.104),e.loft(t<0?Y:yv,[[-.089,.044,.032,0,-.061],[-.031,.074,.057,0,-.061],[.027,.067,.048,0,-.066],[.053,.046,.031,0,-.058]],7,.24),t<0&&Tv(e,`armour`,0,-.018,-.099,.075,.091,.023,[.075,.085,.035],!1,.014),e.bar(J,M(t*.079,-.071,-.052),M(t*.081,-.028,.056),.036,.024);for(let n=0;n<3;n++){let r=-.193-n*.079,i=(t>0?[-.232,.356,.118]:[.16,.089,-.294])[n];ny(e,n===0?xv:Sv,0,r,.002,.081-n*.006,.096-n*.008,n===2?.039:.046,i,.052);let a=(.075-n*.006)*t;if(e.box(n===2?Y:J,a,r+a*i,.013,.026,.047,.062,[.096,.081,i]),n===+(t>0)){let n=t>0?.096:.108;e.bar(Sv,M(a,r+a*i,-.019),M(t*n,r+.065,.032),.027,.017),e.bar(xv,M(t*n,r+.065,.032),M(t*(n+.003),r+.081+t*.017,.073),.024,.011)}t===-1&&n===0&&e.bar(J,M(-.08,r,-.018),M(-.098,r-.095,.042),.018,.013)}ey(e,M(-.009,-.36,-.071),.029,.044,-.217*t,.005,Y)}function uy(e){let t=[[-.226,.031,-.054],[-.211,.052,-.029],[-.176,.065,-.018],[-.122,.067,-.011],[-.071,.062,.008],[-.027,.057,.017],[.043,.059,.014],[.082,.047,-.012],[.091,.033,-.033]].map(([e,t,n])=>[M(-t*.91,-.101,e),M(t*.91,-.101,e),M(t,-.085,e),M(t*.979,-.074,e),M(t*.92,Math.max(n-.021,-.065),e),M(t*.562,n-.004,e),M(0,n,e),M(-t*.562,n-.004,e),M(-t*.92,Math.max(n-.021,-.065),e),M(-t*.979,-.074,e),M(-t,-.085,e)]);for(let[n,r]of t.entries()){if(n===0||n===t.length-1){let t=M(0,-.081,r[0].z);for(let i=0;i<r.length;i++){let a=r[(i+1)%r.length],o=i<3||i>8?J:yv;n===0?e.face(o,t,a,r[i]):e.face(o,t,r[i],a)}}if(n===0)continue;let i=t[n-1];for(let t=0;t<r.length;t++){let a=(t+1)%r.length,o=t<3||t>8?J:n<3?yv:n>6?mv:`shoe`;e.face(o,i[t],i[a],r[a],r[t])}}_v(e,`shoe`,`shoe`,[[-.049,.058,.087,0,-.014],[.024,.057,.064,0,-.003],[.065,.053,.062]],.75,.72);for(let t of K)e.bar(xv,M(t*.053,-.034,-.189),M(t*.064,-.039,-.109),.007,.006),e.bar(J,M(t*.018,-.018,-.184),M(t*.014,-.029,-.212),.004,.003),e.bar(xv,M(t*.062,-.022,-.127),M(t*.036,.015,-.081),.032,.013);e.box(xv,0,.009,-.098,.086,.023,.048,[.383,0,-.013]),e.box(J,0,.029,-.068,.104,.026,.031,[.371,0,.052]),e.box(Y,0,-.028,.077,.088,.04,.021,[-.13,0,.032])}function dy(e,t){if(_v(e,`sleeve`,`sleeve`,[[-.333,.045,.054],[-.204,.061,.067],[-.113,.069,.077],[-.062,.071,.081],[.016,.067,.071],[.047,.049,.044]]),ny(e,Sv,0,-.157,0,.076,.081,.039,-t*.138,.081),ny(e,J,0,-.214,0,.069,.078,.033,-t*.192,-.135),e.bar(Sv,M(t*.066,-.126,-.029),M(t*.071,-.213,.002),.02,.02),t<0?e.bar(J,M(t*.071,-.21,-.021),M(t*.098,-.268,.004),.013,.011):e.box(xv,.065,-.206,.015,.021,.039,.043,[.12,0,-.165]),t<0)e.loft(`armour`,[[-.099,.065,.091,-.013],[-.048,.084,.098,-.014],[.005,.077,.095,-.006],[.06,.046,.078,.008],[.073,.029,.047,.019]],8,.293),e.at(M(-.009,-.024,-.004),[.088,.091,-.239],()=>{e.loft(Y,[[-.071,.063,.093,-.014],[-.05,.084,.099,-.012],[.017,.083,.099],[.062,.064,.085,.011],[.087,.031,.05,.017]],8,.29),e.bar(yv,M(-.082,-.014,.053),M(-.104,-.114,.084),.019,.017),e.box(xv,-.061,-.055,-.062,.025,.017,.045,[0,.664,.031]),Ev(e,M(-.034,-.051,-.094),.013),Ev(e,M(-.031,-.047,.094),.009,1)});else{e.loft(yv,[[-.098,.072,.092,.004],[-.041,.081,.095,.007],[.01,.064,.082,.004],[.05,.043,.061,-.008]],8,.351);for(let t=0;t<3;t++)ny(e,t%2==0?Y:J,.004,.009-t*.045,0,.089,.103,.027,-.417,.158);e.box(Y,.081,-.038,.012,.019,.062,.055)}e.box(hv,t*.073,-.159,.014,.017,.017,.04)}function fy(e,t){if(_v(e,`sleeve`,`sleeve`,[[-.285,.036,.045],[-.15,.049,.058],[-.057,.054,.067],[.016,.049,.059]]),_v(e,`shoe`,`shoe`,[[-.273,.041,.048],[-.18,.054,.063],[-.077,.056,.067]]),ny(e,J,0,-.025,0,.067,.071,.044,.086),ny(e,Sv,0,-.14,0,.067,.073,.041,-t*.23),ny(e,xv,0,-.228,0,.054,.056,.033,t*.165),ny(e,J,0,-.26,0,.047,.054,.024),t<0){Tv(e,Cv,-.037,-.111,-.035,.103,.19,.079,[.118,.546,.076],!1,.013),e.box(Y,-.08,-.064,.024,.037,.092,.111,[.062,0,-.086]);for(let t=0;t<2;t++)e.box(yv,-.049,-.08-t*.059,-.074,.099,.027,.026,[.162,.422,-.076]);e.box(J,-.047,-.172,.031,.034,.074,.047),e.bar(wv,M(-.049,-.219,.012),M(-.096,-.294,.074),.014,.014)}else Tv(e,yv,.018,-.122,-.054,.082,.151,.028,[.096,-.21,-.016]),e.bar(Y,M(.067,-.038,-.021),M(.047,-.22,.024),.018,.023),e.cable(wv,M(.027,-.027,.058),M(.052,-.246,.022),.016,.006,4,4,.024),e.box(Y,.053,-.252,.023,.042,.017,.082,[0,.04,.03])}function py(e,t){e.tube(`hand`,M(0,0,.015),M(.002*t,-.013,-.049),.033,7,.037),e.panel(`hand`,.008*t,-.032,-.057,.054,.085,.077,.011,[.085,.098*t,.07*t],.003),e.panel(J,.034*t,-.033,-.05,.009,.054,.062,.01,[.093,.072*t,.078*t]),e.bar(Y,M(.037*t,-.018,-.035),M(.037*t,-.018,-.065),.005,.006);for(let n=0;n<3;n++)e.box(J,.032*t,-.029-n*.018,-.081,.013,.014,.018,[.235,.217*t,0])}function my(e,t){return[M(-.013*e,0,t?-.04:-.028),M(-.029*e,t?.004:0,t?-.011:.003)]}function hy(e,t,n,r){let[i,a]=my(t,n),o=r===0?M():r===1?i:N(i,a.x,a.y,a.z);for(let s=0;s<(n?1:3);s++){let c=1-s*.086,l=M(-o.x,-s*.018-o.y,-o.z),u=N(l,i.x*c,0,i.z*c),d=N(u,a.x*c,a.y,a.z),f=N(d,-.012*t*c,n?.004:0,.02*c);r===0&&e.tube(J,l,u,.011,5,.0105),r===1&&e.tube(`hand`,u,d,.0105,5,.01),r===2&&e.tube(`hand`,d,f,.01,5,.008)}}function gy(e,t){e.tube(`hand`,M(0,0,0),M(-.034*t,.011,-.027),.018,6,.014),e.tube(`hand`,M(-.034*t,.011,-.027),M(-.037*t,.014,-.065),.014,6,.012)}var _y=[`black`,8751242,.19],vy=[`hide`,0xe5d9ca,.24],yy=[`cast`,0xb6a793,.27];function by(e,t){let n=t.skin??0xf4f4fa,r=[`skin`,n,.24],i=[t.old?`iris`:`face`,n,1],a=[[.004,.019,.068,.026,-.014,0],[.019,.036,.078,.048,-.008,.071],[.047,.056,.089,.068,-.005,.226],[.076,.069,.09,.081,.003,.372],[.1,.079,.086,.087,.005,.518],[.124,.081,.083,.093,.007,.618],[.138,.082,.088,.094,.009,.695],[.161,.079,.086,.096,.011,.81],[.195,.073,.072,.091,.012,1],[.222,.055,.047,.062,.019,1.12],[.238,.015,.019,.031,.019,1.2]],o=[1,.81,.48,.16,0,-.16,-.48,-.81,-1],s=[0,.13,.305,.435,.5,.565,.695,.87,1],c=[];for(let[t,[n,l,u,d,f,p]]of a.entries()){let m=o.map(e=>{let r=Math.abs(e),i=-(r===1?.14:r>.7?.72:r>.4?.92:1)*u+f*.34;return t>1&&t<6&&r<.2&&(i-=(t===3?.023:t===4?.011:t===5?.005:.004)*(1-r*4.8)),M(e*l,n,i)});for(let e=1;e<8;e++){let t=e*Math.PI/8;m.push(M(-l*Math.cos(t),n,Math.sin(t)*d+f*.82-.011))}if(c.length)for(let n=0;n<m.length;n++){let o=(n+1)%m.length;n<8&&t<=8?e.face(i,c[n],c[o],m[o],m[n],[s[n],a[t-1][5],s[o],p]):e.face(r,c[n],c[o],m[o],m[n])}c=m}e.loft(r,[[-.089,.061,.053,0,.013],[-.037,.05,.046,0,.01],[.009,.048,.047,0,.014],[.034,.052,.05,0,.014],[.076,.045,.049,0,.008]],8);for(let t of K)e.loft(r,[[.058,.006,.009,.076*t,.004],[.079,.013,.018,.078*t,.007],[.117,.009,.015,.079*t,.004],[.123,.006,.005,.078*t]],6),e.tube([`skin`,0xbf8b79],M(t*.085,.098,-.001),M(t*.09,.098,-.001),.012,6);if(t.band&&(e.loft([`canvas`,0xca9579,.24],[[.123,.083,.094,0,.003],[.166,.09,.101,0,.003]],11,0,!1),e.panel(yy,0,.15,-.093,.038,.023,.009,.004)),t.style!==`none`&&xy(e,t),t.socket){let t=M(-.082,.081,.008);for(let[n,r]of[_y,yy,`black`].entries())e.tube(r,N(t,-1*n*.009),N(t,-1*(n+1)*.009),.031-.005*n,9);e.tube(q(0xb09b84,.8),N(t,-.027),N(t,-.029),.008,6),e.cable(`cable`,N(t,-.017,-.01),M(-.053,-.014,.068),.032,.006,5,5,-.023),e.bar(yy,M(-.081,.082,-.005),M(-.066,.071,-.052),.009,.009),e.bar([`black`,9934742],M(-.066,.071,-.052),M(-.047,.043,-.077),.006,.006)}if(t.goggles||t.patch){e.bar(vy,M(-.095,.108,-.027),M(.095,.108,-.027),.023,.028);for(let n of K){if(t.patch&&n>0)continue;let r=M(n*.041,.11,-.082);e.at(r,[.09,-n*.34,0],()=>{e.panel(`black`,0,0,0,.088,.062,.033,.014),e.panel(yy,0,.001,-.019,.078,.048,.012,.01),e.panel(t.patch?_y:`glass`,0,0,-.025,.064,.039,.009,.01),e.box(q(0xe69747,1),-.012,.01,-.03,.025,.003,.004)})}}if(t.mask){e.panel(_y,0,.053,-.084,.123,.086,.042,.022,[.23,0,0]),e.panel(`joint`,0,.054,-.109,.055,.045,.023,.011);for(let t of K)e.tube(`black`,M(t*.04,.046,-.07),M(t*.086,.042,-.088),.029),e.tube(yy,M(t*.082,.042,-.088),M(t*.096,.041,-.093),.024),e.tube(`grate`,M(t*.096,.041,-.093),M(t*.097,.041,-.093),.019)}}function xy(e,t){let n=t.style??`shag`,r=t.hair??0xddd8df,i=t.old&&t.style===`tied`?[`chalk`,r,.31]:n===`crop`?[`fabric`,r,.26]:[`hair`,r,.197],a=new Se(t.seed),o=n===`crop`,s=n===`bob`||n===`shag`,c=n===`bob`;e.loft(i,[[.133,.086,.091,0,.013],[.169,.094,.103,0,.01],[.211,.087,.091,.001,.013],[.24,.058,.065,.008,.016],[.253,.021,.028,.005,.011]],11,.28),(s||n===`swept`)&&e.loft(i,[[.017,.06,.036,0,.046],[.074,.083,.063,0,.052],[.153,.097,.085,0,.039],[.203,.077,.082,0,.018]],10,.28);let l=(t,r,l,u)=>{for(let d=0;d<t;d++){let f=r+(d+a.range(-.18,.18))*l/t,p=Math.sin(f),m=Math.cos(f),h=Math.max(0,-m),g=Math.max(0,m),_=u===0?1.02:u===1?1.07:1.01,v=n===`swept`?.32:p*.21+.075,y=h>.63?n===`swept`?.133:o?.157:Math.max(.081,.124+h*.01+p*.033+a.range(-.05,.018)):s?(c?-.029:.008+Math.abs(p)*.046)+a.range(-.032,.027):.098+a.range(-.01,.028),b=u===2?.157+a.range(-.048,.038):y+(u?.038:0),x=h>.62?.007:s?.016:0,S=u===2?a.range(.28,.48):a.range(.14,.252),C=M(Math.sin(f-S)*.092*_,.184+a.range(-.016,.01),.01+Math.cos(f-S)*.105*_),w=M(Math.sin(f+S)*.092*_,.178+a.range(-.008,.012),.01+Math.cos(f+S)*.105*_),T=M(p*.067-.013,.232+a.range(-.006,.016),m*.068+.012),E=M(.104*p*_,.153+a.range(-.012,.015),.011+.112*m*_),D=M(Math.sin(f+v)*(.092+x)+a.range(-.008,.008),b,.012+Math.cos(f+v)*(.109+x+a.range(0,.016))+.018*g);u===2?(C.y+=.023,w.y+=.037,D.x*=1.016,D.z+=.014,e.face(i,C,w,T),e.face(i,C,D,w)):e.tone(a.range(.79,1.18),()=>{e.face(i,T,C,E),e.face(i,T,E,w),e.face(i,C,D,E),e.face(i,E,D,w)})}};if(l(o?13:21,0,ng,0),o||l(16,.13,ng,1),n===`shag`||n===`swept`){l(12,-2.4,4.9,2);for(let t=0;t<13;t++){let n=t*ng/13,r=Math.sin(n),o=Math.cos(n),s=M(-.019,.254+a.range(.002,.012),-.018),c=M(Math.sin(n-.56)*.071,.228,.011+Math.cos(n-.56)*.08),l=M(Math.sin(n+.47)*.074,.22,.013+Math.cos(n+.47)*.08),u=M(r*.105-.005,a.range(.154,.226),.026+o*.099),d=M(.066*r,.249+a.range(-.002,.011),.025+.072*o);e.face(i,s,c,d),e.face(i,s,d,l),e.face(i,c,u,d),e.face(i,d,u,l)}}n===`tied`&&(e.loft(i,[[.102,.031,.038,0,.087],[.157,.057,.046,0,.105],[.217,.041,.028,0,.111]],7),e.cable(`hide`,M(.009,.091,.103),M(.04,-.053,.136),.026,.022,4,6))}var Sy={coat:[`suit`,0xc8cbcd,.57],fabric:[`cloth`,0xadb4ba,.72],armor:[`cast`,6710633,.39],boot:[`hide`,0xb2b4bd,.52],trim:[`cast`,0xbfb6a1,.4],accent:[`canvas`,0xa39780,.68],lamp:0xef7044,hero:!0},Cy=[`black`,0xafb3ba,.24],wy=[`suit`,7500410,.28],Ty=[`stitch`,0xb6b5ae,.21],Ey=[`joint`,0xd0caba,.21],e2=[`cast`,0xbdb6a6,.26],t2=[`black`,7631473,.18],n2=[`copper`,0xc39477,.17],r2=Math.PI/2;function i2(e,t,n,r,i,a,o=e2){e.tube(o,M(t,n,r),M(t,n,r+.014),i,8),e.tube(t2,M(t,n,r+.014),M(t,n,r+.018),i*.79,8),e.tube(a,M(t,n,r+.018),M(t,n,r+.019),i*.55,7)}function a2(e,t,n,r,i,a,o,s,c=e2,l=.052){e.at(M(t,n,r),[0,i,0],()=>{e.panel(s,0,0,0,a,o,l,.016,void 0,.004),e.panel(Ty,0,o*.29,l*.46,a+.005,o*.41,l*.4,.01,[-.19,0,0]),e.box(c,0,o*.109,l*.731,a*.21,o*.15,.007),e.box(wy,0,o*.096,l*.76,a*.11,o*.075,.009),e.box(Ty,0,-o*.145,l*.52,a*.15,o*.37,.008)})}function o2(e,t){e.loft(t.coat,[[-.096,.082,.073,0,.001],[-.036,.148,.103,0,.004],[.02,.158,.106,0,.006],[.071,.135,.094]],10,.22),e.loft(t.boot,[[.007,.158,.113],[.022,.167,.118],[.063,.157,.111],[.068,.146,.108]],12,.25),e.panel(t.trim,0,.036,-.115,.089,.052,.018,.009),e.box(wy,0,.036,-.125,.065,.032,.007),e.box(t.trim,-.008,.036,-.13,.041,.009,.009);for(let t of K)e.box(Ty,t*.087,.038,-.097,.027,.072,.024,[0,-t*.46,0]),e.box(Ty,t*.105,.039,.084,.027,.065,.027,[0,t*.54,0]);t.hero&&(a2(e,-.135,-.027,-.067,-2.15,.089,.124,t.fabric),a2(e,.142,-.012,.074,.89,.076,.116,t.boot),a2(e,.059,-.005,.117,.1,.083,.103,t.boot),e.tube(t.trim,M(-.139,-.074,.09),M(-.137,.044,.093),.028,7),e.tube(Ey,M(-.139,-.053,.09),M(-.137,.022,.093),.032,7),e.cable(`cable`,M(-.142,.04,-.04),M(-.122,-.044,.121),.105,.007,7,5,-.034),e.bar(`canvas`,M(.138,.014,-.071),M(.169,-.169,-.063),.024,.01))}function s2(e,t,n){e.loft(t.fabric,[[-.456,.051,.056],[-.369,.06,.071,0,-.004],[-.338,.069,.076,0,-.003],[-.31,.062,.08,0,-.005],[-.18,.083,.091,0,-.003],[-.091,.086,.099,0,.002],[-.021,.08,.089],[.026,.069,.071]],8,.22),e.loft(t.boot,[[-.392,.065,.077],[-.367,.069,.08]],9,0,!1),e.loft(Ty,[[-.169,.09,.1],[-.13,.093,.103]],9,0,!1),(t.hero||t.heavy)&&(e.panel(t.coat,.062*n,-.243,0,.117,.168,.045,.019,[.045,n*r2,.015]),n<0?(a2(e,n*.096,-.235,.013,n*r2,.111,.156,t.boot),e.box(t.trim,-.126,-.232,-.011,.007,.015,.045)):(e.panel(t.armor,.087,-.224,.02,.072,.157,.037,.008,[.06,r2,.02]),e.bar(t.trim,M(.112,-.289,.036),M(.117,-.16,.024),.014,.015)),e.box(Ty,n*.066,-.333,.004,.018,.025,.102))}function c2(e,t,n){e.loft(t.coat,[[-.389,.052,.058],[-.254,.055,.066,0,.011],[-.149,.066,.073,0,.017],[-.066,.061,.059,0,.001],[-.026,.055,.062],[.019,.056,.065],[.041,.036,.036]],8),e.loft(t.boot,[[-.413,.06,.061],[-.357,.066,.075],[-.305,.054,.059,0,.009],[-.197,.068,.076,0,.016],[-.149,.07,.078,0,.015],[-.129,.063,.071,0,.012]],9,.15),e.panel(t.armor,0,-.016,-.056,.108,.129,.052,.027,[-.095,-n*.085,0],.006),e.panel(t.trim,0,.004,-.083,.07,.043,.015,.012,[-.11,0,0],.003),e.panel(t.armor,0,-.212,-.052,.077,.208,.033,.018,[-.045,0,0],.004),e.box(t.trim,0,-.161,-.072,.056,.01,.008);for(let[r,i]of[[-.123,.064],[-.188,.069],[-.324,.065]])e.loft(Ty,[[r-.014,i+.002,i+.009,0,.011],[r+.014,i+.002,i+.009,0,.011]],9,.24,!1),e.box(t.trim,n*i,r,0,.012,.029,.035);t.hero&&(e.bar(Cy,M(.052*n,-.094,.047),M(.05*n,-.33,.051),.019,.017),e.tube(t.trim,M(.009*n,-.158,.086),M(.009*n,-.214,.087),.009,5),e.panel(t.armor,0,-.255,.072,.055,.091,.023,.008))}function l2(e,t,n){e.loft(wy,[[-.1,.073,.143,0,-.062],[-.078,.075,.151,0,-.064],[-.06,.071,.147,0,-.061]],9,.14),e.loft(t.boot,[[-.071,.073,.147,0,-.064],[-.03,.076,.141,0,-.061],[-.01,.067,.113,0,-.029],[.046,.057,.063]],9,.14),e.panel(t.armor,0,-.049,-.169,.107,.045,.068,.014,[.14,0,0]),e.box(Ty,0,.006,-.085,.126,.019,.051,[.38,0,0]),e.box(t.trim,n*.046,.014,-.082,.024,.016,.034,[.38,0,0]),e.panel(t.armor,0,-.027,.072,.114,.078,.028,.017)}function u2(e,t,n=!1){if(e.loft(t.coat,[[0,.134,.086],[.08,.126,.093],[.196,.156,.103],[.29,.181,.131,0,-.007],[.356,.19,.13,0,-.006],[.41,.184,.112],[.448,.165,.084],[.483,.084,.065]],10,.03),n?(e.loft(t.coat,[[.438,.115,.098],[.473,.094,.081,0,-.006],[.501,.083,.077,0,-.009]],10,.18,!1),e.loft(t.boot,[[.49,.089,.081,0,-.008],[.507,.086,.079,0,-.009],[.51,.076,.071,0,-.009],[.502,.069,.062,0,-.009],[.467,.068,.061,0,-.01]],10,.18,!1)):e.loft(t.boot,[[.44,.064,.059],[.532,.061,.059],[.568,.055,.052,0,.005]],9),t.hero){for(let n=0;n<3;n++){let r=.084+n*.054;e.panel(t.armor,0,r,-.092-n*.009,.161+n*.019,.057,.027,.012,[.083,0,.037],.004),e.panel(Cy,0,r,.088+n*.009,.164+n*.021,.048,.027,.013,[-.08,0,0])}for(let n of K)e.panel(t.armor,.081*n,.32,-.108,.165,.154,.064,.039,[.03,-.3*n,-n*.09],.008),e.bar(t.trim,M(n*.069,.279,-.152),M(n*.124,.295,-.128),.006,.009),e.box(Ty,.063*n,.306,-.147,.077,.021,.014,[0,-.24*n,n*.15]),e.bar(Ty,M(.097*n,.246,-.135),M(.142*n,.437,-.079),.034,.023),e.box(e2,n*.124,.378,-.112,.043,.021,.026,[0,-n*.24,-n*.18]),e.bar(Ty,M(.126*n,.107,.067),M(.147*n,.416,.076),.038,.028),e.box(t.trim,n*.134,.173,.082,.03,.011,.012);e.loft([`cloth`,0xababaa,.54],[[.321,.194,.147,0,.008],[.399,.228,.147,0,.004],[.47,.183,.129,0,.006],[.503,.116,.104]],11,.17),e.face(t.fabric,M(-.223,.391,.082),M(-.176,.218,.085),M(.085,.311,.146),M(.158,.43,.118)),e.face(t.coat,M(-.213,.379,.087),M(.06,.313,.149),M(.156,.427,.119),M(-.067,.473,.126)),e.bar(t.boot,M(-.18,.231,.087),M(.093,.322,.144),.019,.018),e.bar(t.boot,M(-.178,.234,.086),M(-.221,.387,.082),.018,.011),e.panel(t.coat,0,.317,-.168,.09,.196,.028,.023,[.03,.03,-.075],.006),e.box(Ey,0,.323,-.185,.044,.114,.012),e.box(t.trim,0,.355,-.193,.034,.009,.006),e.panel(t.armor,-.074,.345,-.151,.079,.084,.018,.016,[.09,.36,.32]),e.bar(t.accent,M(-.128,.403,-.126),M(.076,.167,-.124),.026,.025),e.loft(t.coat,[[.409,.131,.123,0,.008],[.462,.148,.127,0,.009],[.52,.13,.108,0,.013],[.536,.124,.107,0,.014],[.549,.105,.091,0,.014],[.538,.093,.082,0,.014],[.481,.087,.081,0,.014]],12,.18,!1),e.loft(wy,[[.461,.094,.085,0,.014],[.486,.096,.087,0,.014]],11,.19),e.panel(Cy,.024,.476,-.115,.063,.09,.026,.008,[.21,-.26,-.11]),e.box(t.trim,.025,.49,-.126,.04,.015,.015,[0,-.26,0]),e.loft(t.boot,[[.508,.136,.113,0,.012],[.528,.134,.112,0,.014]],12,.18,!1);for(let n of K)e.panel(t.armor,n*.111,.483,-.047,.074,.097,.029,.014,[.19,-n*.98,.05*n]),e.box(e2,n*.064,.501,.112,.012,.042,.019);e.bar(Ty,M(.162,.427,.103),M(-.114,.066,.122),.044,.029),e.bar(t.accent,M(.15,.433,.127),M(-.124,.074,.133),.022,.008),e.panel(e2,.044,.281,.151,.05,.062,.011,.006,[0,0,-.635]),e.box(wy,.044,.281,.162,.033,.043,.013,[0,0,-.635]),e.panel(t.armor,-.029,.389,.14,.144,.144,.06,.031,[-.093,0,.03],.009),e.panel(Cy,-.029,.387,.174,.119,.122,.023,.025),e.panel(`joint`,-.027,.386,.187,.082,.095,.009,.013),i2(e,-.03,.396,.194,.026,q(0xf37746,2.2),t.trim),e.box(q(0xff9c54,1.48),-.03,.352,.195,.032,.005,.007),e.box(e2,-.03,.446,.17,.072,.009,.037);for(let t=0;t<3;t++)e.cable(t===1?n2:`cable`,M(-.148,.438+t*.012,.043),M(-.08,.379+t*.022,.175),.028,.0075,5,5,-.038);e.cable(`cable`,M(.029,.375,.171),M(.143,.166,.086),.075,.011,7,6,.042),e.cable(Cy,M(.031,.398,.172),M(.153,.219,.08),.073,.008,6,6,.053),e.panel(`black`,-.075,.268,.143,.082,.093,.023,.011,[0,-.14,.23]);for(let t=0;t<4;t++)e.box(t===2?q(0xa5c7c6,.32):e2,-.096+t*.014,.286+t*.003,.159,.006,.017,.005,[0,0,.24]);e.box([`stripe`,9648169,.113],-.174,.259,.105,.029,.121,.018,[.13,-.29,.24])}}function d2(e,t,n){let r=t.coat,i=n<0?.5:.346,a=M(-.03*n,0,.052),o=M(.099*n,.015,.007),s=M(.115*n,-.168,.022),c=M(-.058*n,-.152,.068),l=M(-.025*n,-i,.092),u=M(.131*n,-i+.066,.029);e.face(r,a,o,s,c),e.face(t.fabric,c,s,u,l),e.face(r,s,o,M(.135*n,-.232,-.08),u),e.face(t.boot,l,u,N(u,0,.02,0),N(l,0,.02,0)),e.bar(Ty,o,s,.012),e.bar(Ty,s,u,.012),n<0&&(e.bar(Ty,M(.013,.003,.055),M(-.001,-i+.058,.095),.03,.012),e.box(t.trim,.003,-i+.119,.093,.042,.018,.009))}function f2(e,t,n){e.loft(t.fabric,[[-.334,.042,.05],[-.278,.048,.05],[-.179,.053,.064],[-.116,.063,.07],[-.053,.076,.078],[.013,.068,.065],[.05,.041,.044]],8,.36),e.loft(Ty,[[-.2,.058,.066],[-.171,.063,.073]],8),(t.hero||t.heavy)&&(e.loft(t.armor,[[-.11,.075,.083],[-.086,.082,.089],[.01,.087,.088],[.055,.059,.066],[.07,.022,.035]],8,.28),e.loft(t.coat,[[-.013,.089,.094],[.024,.087,.092],[.056,.059,.071]],9,.15,!1),e.panel(t.armor,n*.081,-.053,.008,.098,.131,.033,.019,[-.08,n*r2,n*.125],.005),e.panel(n<0?t.accent:`rib`,n*.098,-.052,.012,.063,.061,.012,.009,[0,n*r2,0]),e.box(n<0?e2:t.trim,n*.107,-.043,.014,.008,.009,.039),e.box(t.trim,n*.051,-.184,.027,.022,.025,.031))}function p2(e,t,n){if(e.loft(t.coat,[[-.283,.034,.036],[-.235,.036,.042],[-.132,.047,.054],[-.063,.054,.056],[-.028,.053,.05],[.025,.038,.043]],8,.31),e.loft(t.boot,[[-.247,.041,.048],[-.195,.043,.048],[-.088,.057,.062]],8),e.panel(t.armor,0,-.04,.047,.071,.121,.043,.021,[-.1,.05*n,0],.004),t.hero||t.heavy){e.panel(t.armor,n*.045,-.147,0,.075,.17,.036,.018,[0,n*r2,n*-.07],.004);for(let r of[-.122,-.209])e.box(t.trim,n*.061,r,0,.009,.012,.041);n<0&&(e.panel(Cy,-.066,-.148,-.002,.07,.085,.012,.011,[0,-r2,0]),e.box(q(o_,.68),-.074,-.149,-.002,.006,.041,.028))}e.loft(Ey,[[-.264,.044,.047],[-.224,.046,.051]],9)}function m2(e,t,n,r=!1){e.loft(t.boot,[[-.094,.031,.045,0,-.007],[-.079,.035,.055,0,-.007],[-.045,.031,.046],[.01,.028,.032]],7),e.panel(t.armor,.03*n,-.055,-.002,.052,.053,.017,.011,[0,n*r2,0]);for(let i=0;i<4;i++){let a=.029-.022*i,o=-.128+(i===0?.012:0);e.tube(t.boot,M(.013*n,-.084,a),M(-n*.004,o,a-.002),.013,5,.011),e.tube(Ty,M(-n*.004,o,a-.002),M(n*(r?-.043:-.021),r?-.115:o-.026,a-.008),.011,5,.009)}e.tube(t.boot,M(-n*.008,-.02,-.032),M(-n*.027,-.071,-.064),.02,6,.015)}function h2(e){e.panel(Cy,-.018,-.085,-.013,.061,.176,.082,.013,[.3,0,0],.006),e.box(Ey,-.019,-.161,.009,.07,.024,.086,[.21,0,0]),e.panel(wy,-.017,-.011,-.149,.086,.104,.416,.021,[.003,0,0],.008),e.panel(Cy,-.017,.007,-.16,.079,.075,.466,.017,void 0,.006),e.panel(`black`,-.017,.027,-.159,.056,.04,.451,.012),e.panel(t2,-.017,-.061,-.218,.067,.031,.199,.009),e.bar(e2,M(-.017,-.108,-.049),M(-.017,-.088,-.13),.009,.017),e.bar(Cy,M(-.017,-.088,-.13),M(-.017,-.044,-.141),.012,.021);for(let t of K){e.panel(`black`,t*.041-.017,-.01,-.177,.251,.049,.012,.006,[0,r2,0]),e.box(q(0xdf343b,.72),t*.048-.017,.002,-.237,.004,.004,.209);for(let n=0;n<5;n++)e.box(Ey,t*.05-.017,-.009,-.062-.012*n,.004,.028,.006,[.28,0,0])}e.box(t2,-.017,.049,-.054,.019,.016,.028),e.box(e2,-.017,.049,-.355,.008,.014,.009),e.box(q(0xef3036,.83),-.018,.024,.072,.016,.006,.004),e.box(q(0xef3036,.72),-.017,.0472,-.159,.004,.0018,.438)}function g2(e){e.panel(Cy,-.017,-.004,-.384,.091,.095,.098,.017,void 0,.005),e.tube(`black`,M(-.017,.008,-.432),M(-.017,.008,-.446),.037,9),e.tube(e2,M(-.017,.008,-.446),M(-.017,.008,-.453),.025,9),e.tube(wy,M(-.017,.008,-.453),M(-.017,.008,-.454),.019,9),e.box(Ey,-.017,-.036,-.432,.032,.01,.014)}var _2={clothing:Sy},v2=new i,y2=new i,b2=new A,x2=new A,S2=new A,C2=new A,w2=new A(0,-1,0),T2=new A,E2=new A,e4=new A,t4=new r(0,0,0,`YXZ`);function n4(e,t,n,r,i){b2.copy(t),x2.subVectors(n,t);let a=x2.length(),o=e.length,s=e.lower,c=H(a,Math.abs(o-s)+5e-4,o+s-23e-5);a<1e-4?x2.copy(w2):x2.divideScalar(a),e.c.name.endsWith(`Hand`)?(y2.setFromUnitVectors(w2,x2),S2.set(r.x,0,Math.hypot(r.y,r.z)).applyQuaternion(y2)):S2.copy(r).addScaledVector(x2,-x2.dot(r)),S2.lengthSq()<3e-4&&S2.set(1,0,0).addScaledVector(x2,-x2.x),S2.normalize();let l=(c*c+o*o-s*s)/(2*c),u=Math.sqrt(Math.max(1e-5,o*o-l*l));return C2.copy(b2).addScaledVector(x2,l).addScaledVector(S2,u),e4.copy(b2).addScaledVector(x2,c),v2.copy(e.parent.quaternion).invert(),e.a.position.copy(b2).sub(e.parent.position).applyQuaternion(v2),y2.setFromUnitVectors(w2,T2.subVectors(C2,b2).normalize()),e.a.quaternion.multiplyQuaternions(v2,y2),v2.setFromUnitVectors(T2,E2.subVectors(e4,C2).normalize()).multiply(y2),e.b.quaternion.multiplyQuaternions(y2.invert(),v2),y2.setFromEuler(t4.set(i.x,i.y,i.z)),e.c.quaternion.multiplyQuaternions(v2.invert(),y2),a-c}function r4(e,t,n,r){let i=new ag;r(i);let a=i.build(t,n);return e.add(a),a}var i4=class{joints=[];batch=new ag;ids=[];weights=[];joint(e,t,n=M()){let r=new D;return r.name=t,r.position.copy(n),e.add(r),this.joints.push(r),r}cloth(e,t,n){let r=this.batch,i=r.emit.length,a=this.joints.indexOf(e);t(r),e.updateWorldMatrix(!0,!1);for(let t=i;t<r.emit.length;t++){let i=t*3,o=r.xyz[i],s=r.xyz[i+1],c=r.xyz[i+2],l=n?.(o,s,c),u=H(l?.[1]??0);this.ids.push(a,l?this.joints.indexOf(l[0]):a,0,0),this.weights.push(1-u,u,0,0),T2.set(o,s,c).applyMatrix4(e.matrixWorld).toArray(r.xyz,i)}}bind(e,t,r){let i=this.batch.geometry();i.setAttribute(`skinIndex`,new h(this.ids,4)),i.setAttribute(`skinWeight`,new S(this.weights,4));let a=new le(i,t);return a.name=r,e.add(a),e.updateMatrixWorld(!0),a.bind(new p(this.joints)),a.boundingSphere=new n(new A(0,.98,0),1.67),a}},a4=.105,o4={femur:.49,tibia:.475,hip:.0785,upper:.319,forearm:.288,spine:.584,clavicle:.441,reach:.1775},s4={femur:.438,tibia:.417,hip:.085,upper:.307,forearm:.273,spine:.544,clavicle:.395,reach:.207},c4=class{material;design;root=new c;body;belt;coat;lumbar;neck;head;jaw;legs=[];arms=[];tails=[];tabs=[];fingers=[];skin;pistol;catch;slide;tip;scanner;cell;constructor(e,t=_2){this.material=e,this.design=t;let n=t.clothing,{build:r}=t,i=n.hero,a=new i4,o=i?o4:s4;this.root.name=i?`Traveller`:`Resident`,this.body=a.joint(this.root,`Root`,M(0,o.femur+o.tibia+.098)),this.belt=a.joint(this.body,`Pelvis`),this.lumbar=a.joint(this.body,`Lumbar`,M(0,.02)),this.coat=a.joint(this.body,`Thorax`,M(0,.02)),this.neck=a.joint(this.coat,`Cervical`,M(0,o.spine-(i?.054:.076),-.009)),this.head=a.joint(this.neck,`Skull`,M(0,i?.054:.076,-.012)),this.jaw=a.joint(this.head,`Mandible`,M(0,.082,.017));let s=(e,t,n,r,i,o)=>{let s=n===`Hand`,c=e===-1?`L_`:`R_`,l=a.joint(t,c+(s?`Upper_arm`:`Femur`),r),u=a.joint(l,c+(s?`Elbow`:`Knee`),M(0,-i,0));return{a:l,b:u,c:a.joint(u,c+n,M(0,-o,0)),parent:t,offset:tg(r),length:i,lower:o}};for(let e of K){this.legs.push(s(e,this.belt,`Ankle`,M(o.hip*e),o.femur,o.tibia));let t=a.joint(this.coat,(e===-1?`L`:`R`)+`_Clavicle`,M(.075*e,o.clavicle));this.arms.push(s(e,t,`Hand`,M((o.reach-.075)*e),o.upper,o.forearm))}function c(e,t,n,r,i=1){e.at(M(),[0,0,0],()=>t(e),[n,i,r])}a.cloth(this.belt,e=>{i?c(e,iy,.896,.887):o2(e,n),r?.(e,`belt`)}),a.cloth(this.coat,e=>{i?c(e,ry,.878,.926,1.119):u2(e,n,!!t.face)},(e,t)=>{if(t<.34)return[this.lumbar,1-U((t-.011)/.301)];if(Math.abs(e)>.126&&t>.315&&t<o.spine-.046)return[this.arms[e<0?0:1].parent,U((Math.abs(e)-.118)/.154)*.84]}),a.cloth(this.coat,e=>{r?.(e,`coat`),r?.(e,`back`)}),a.cloth(this.head,e=>{i?vv(e):t.face&&by(e,t.face)},(e,t,n)=>t<0?[this.neck,U(-t/.059)]:t<.066&&n<0?[this.jaw,U((.072-t)/.049)]:void 0),a.cloth(this.head,e=>r?.(e,`skull`));for(let[e,s]of K.entries()){let l=this.legs[e],u=this.arms[e];if(a.cloth(l.a,e=>i?c(e,e=>sy(e,s),.898,.932,o.femur/.438):s2(e,n,s),(e,t,n)=>{if(t>-.108)return[this.belt,.57*U((t+.11)/.137)];if(t<.097-o.femur&&n>-.047)return[l.b,.441*U((.097-t-o.femur)/.103)]}),a.cloth(l.a,e=>r?.(e,`thigh`,s)),a.cloth(l.b,e=>i?c(e,e=>ly(e,s),.944,.928,o.tibia/.417):c2(e,n,s),(e,t,n)=>{if(t>-.085&&n>-.046)return[l.a,.448*U((t+.084)/.104)];if(t<.06-o.tibia)return[l.c,.41*U((.06-t-o.tibia)/.073)]}),a.cloth(l.b,e=>r?.(e,`calf`,s)),a.cloth(l.c,e=>i?c(e,uy,.915,.969):l2(e,n,s),(e,t)=>t>.003?[l.b,U((t-.003)/.069)*.43]:void 0),a.cloth(u.a,e=>i?c(e,e=>dy(e,s),.855,.882,o.upper/.307):f2(e,n,s),(e,t,n)=>{if(t>-.113)return[u.parent,.57*U((t+.103)/.136)];if(t<.088-o.upper)return[u.b,.561*U((.087-t-o.upper)/.119)]}),a.cloth(u.a,e=>r?.(e,`shoulder`,s)),a.cloth(u.b,e=>i?c(e,e=>fy(e,s),.881,.898,o.forearm/.273):p2(e,n,s),(e,t,n)=>{if(t>-.098)return[u.a,.395*U((t+.098)/.128)];if(t<.059-o.forearm)return[u.c,.34*U((.059-t-o.forearm)/.077)]}),a.cloth(u.b,e=>r?.(e,`cuff`,s)),a.cloth(u.c,e=>{i?py(e,s):m2(e,n,s),r?.(e,`hand`,s)}),i){let e=a.joint(u.c,(s<0?`L`:`R`)+`_Index`,M(.022*s,-.012,-.077)),t=a.joint(u.c,(s<0?`L`:`R`)+`_Grip`,M(.023*s,-.033,-.076)),n=a.joint(u.c,(s<0?`L`:`R`)+`_Thumb`,M(-.012*s,-.016,-.023)),r=[e,t].map((e,t)=>{let[n,r]=my(s,t===0),i=a.joint(e,e.name+`Middle`,n),o=a.joint(i,e.name+`Tip`,r);return[e,i,o].forEach((e,n)=>a.cloth(e,e=>hy(e,s,t===0,n))),[i,o]});a.cloth(n,e=>gy(e,s)),this.fingers.push({index:e,grip:t,thumb:n,hinges:r});let i=a.joint(this.belt,(s<0?`L`:`R`)+`_Suspender`,M(s<0?-.144:.051,s<0?-.082:-.052,s<0?-.081:.134));a.cloth(i,e=>ay(e,s)),this.tabs.push(i)}if(t.tail){let e=a.joint(this.belt,(s<0?`L`:`R`)+`_Fold`,M(.077*s,.095,.065));a.cloth(e,e=>d2(e,n,s),(e,t)=>t>-.14?[this.belt,U((t+.14)/.146)]:void 0),this.tails.push(e)}}this.skin=a.bind(this.root,e,this.root.name+` / Skin`),i&&(this.catch=new ie,this.catch.name=`R_Thigh_clasp`,this.catch.position.set(.161,-.043,.019),this.catch.rotation.set(-1.489,-.018,-.025,`YXZ`),this.legs[1].a.add(this.catch),this.pistol=r4(this.arms[1].c,e,`Hand cannon`,h2),this.pistol.scale.set(.659,.708,.392),this.pistol.position.set(.002,.024,-.071),this.slide=r4(this.pistol,e,`Barrel`,g2),this.tip=new ie,this.tip.name=`Muzzle`,this.tip.position.set(-.017,.008,-.457),this.slide.add(this.tip),this.scanner=r4(this.arms[0].c,e,`Survey lens`,e=>{e.box(`latch`,-.031,-.026,.009,.027,.078,.08),e.box([`glow`,8645631,1,3.369],-.048,-.026,.009,.014,.055,.038)}),this.scanner.visible=!1,this.cell=r4(this.arms[0].c,e,`Coupling`,e=>{e.tube(`joint`,M(.031,-.122,-.079),M(.031,.017,-.079),.036,7),e.tube([`glow`,0xff954c,1,1.17],M(.031,-.138,-.079),M(.031,-.116,-.079),.031,8),e.tube(`latch`,M(.031,-.14,-.079),M(.031,-.136,-.079),.022,8),e.box([`glow`,0xffbf7a,1,1.85],.031,-.142,-.079,.018,.004,.006),e.tube(`copper`,M(.031,-.043,-.079),M(.031,.049,-.079),.027,7),e.tube(`latch`,M(.031,.037,-.079),M(.031,.052,-.079),.028,7),e.tube(`trim`,M(.031,.052,-.079),M(.031,.078,-.079),.012,6),e.tube(`hand`,M(.031,-.098,-.079),M(.031,-.089,-.079),.037,8)}),this.cell.visible=!1),this.root.scale.set(t.width??1,t.height??1,t.width??1)}spine(){this.lumbar.quaternion.copy(this.belt.quaternion).slerp(this.coat.quaternion,.41),this.lumbar.position.set(0,.02,0).applyQuaternion(this.belt.quaternion),this.coat.position.set(0,.23,0).applyQuaternion(this.lumbar.quaternion),this.coat.position.sub(T2.set(0,.21,0).applyQuaternion(this.coat.quaternion));for(let e of this.tails)e.rotation.x=-.057}look(e,t,n){this.neck.rotation.set(e*.37,t*.396,n*.218,`YXZ`),this.head.rotation.set(e*.63,t*.604,n*.782,`YXZ`)}hip(e,t){return t.copy(this.legs[e].offset).applyQuaternion(this.belt.quaternion).add(this.belt.position)}hold(e,t,n,r,i){let a=this.arms[e],o=e===0?-1:1,s=H((-n.z-.12)*1.91),c=H((n.y-.22)*1.9);a.parent.rotation.set(-c*.063,o*s*.32,o*c*.153,`YXZ`);let l=M(t.x,t.y+c*.027,t.z-s*.048);if(this.design.clothing.hero){let e=n.x-l.x,t=n.y-l.y,r=n.z-l.z,i=Math.hypot(e,t,r),o=H(i-(a.length+a.lower-.008),0,.046),s=o*U(o/.012)/Math.max(.001,i);l.x+=e*s,l.y+=t*s,l.z+=r*s}return n4(a,l,n,r,i)}leg(e,t,n,r,i,a,o,s=0,c=0){let l=e===0?-1:1,u=this.hip(e,new A),d=M(t-this.body.position.x,r-this.body.position.y,n-this.body.position.z),f=(l*a*(d.x-u.x)-(d.z-u.z))/Math.max(.12,u.y-d.y);return n4(this.legs[e],u,d,M(l*a,c*f,-1),M(i,o??-l*a*.41,s))}world(e){return e.getWorldPosition(new A)}dispose(){this.skin.skeleton.dispose()}},l4=.185,u4=Math.PI,d4=u4*2,f4=e=>e-Math.floor(e),p4=[[0,.638],[.9,.627],[1.47,.599],[1.92,.553],[2.45,.434],[3.2,.342],[4.75,.274],[7.7,.211]],m4=[[0,-.5,0,-.741],[.11,-.532,.031,-.803],[.245,-.392,.079,-.683],[.433,-.104,.052,-.246],[.555,.121,.033,-.053],[.712,.417,.033,.111],[.86,.526,.021,.216],[.947,.521,.005,.217],[1,.5,0,.173]],h4=[[0,-.5,0,-.247],[.092,-.691,.029,-.774],[.208,-.68,.119,-1.081],[.354,-.49,.206,-1.205],[.496,-.109,.221,-.896],[.668,.409,.161,-.195],[.796,.574,.086,.129],[.884,.587,.04,.183],[.956,.556,.009,.097],[1,.5,0,0]];function g4(e,t,n){let r=e.player;if(r.vault)return 1-U((r.vault.entry-r.vault.extent)/.438);if(!r.ground||r.lift)return 0;let i=1;for(let r of e.terrain.boxes.at(e.p)){if(r.surface!==`case`&&r.surface!==`sill`||!e.terrain.stands(r))continue;let a=e.p.x-r.x,o=e.p.z-r.z;!ye(e.p,r,.8)||r.y+r.h/2<=e.p.y+.4||r.y-r.h/2>e.p.y+.61||(Math.abs(a)-r.w/2<.133&&o*t>0&&(i=Math.min(i,Math.abs(o)-r.d/2)),Math.abs(o)-r.d/2<.133&&a*n<0&&(i=Math.min(i,Math.abs(a)-r.w/2)))}return 1-U((i-.34)/.438)}var _4=class{vertical=0;move=0;focus=0;pitch=0;side=0;forward=1;lean=0;look=0;turn=0;lastHeading=0;air=0;read=0;jack=0;trace=0;previousSpeed=0;sample(e,t,n){let r=e.player,i=r.lift,a=e.now-r.fired,o=r.lastTier===`breach`?1:r.lastTier===`pierce`?.59:.328,s=o*g0(a,.28+o*.23,.248),c=o*g0(a+.003,.191,.261),l=o*g0(a,.216+o*.157,.23),u=r.impact*g0(e.now-r.landing+.014,.38,.23);r.ground||(this.vertical=r.velocity.y);let d=H(.5-this.vertical*.053),f=r.aimed||r.charge>=0||r.trigger!==void 0||a<.258;this.focus=n>.15&&f?1:U(r.raise);let p=r.hold?.type===`scan`?r.hold:void 0,m=p&&e.layout.candidates.find(e=>e.id===p.target),h=p?H(p.elapsed/p.required):0,g=m?Math.atan2(m.y+.644+1.567*h-r.pos.y-1.689,Math.max(1.15,I(r.pos,m))):0;this.trace=W(this.trace,p?h:0,p?18:7,n),this.pitch=W(this.pitch,m?g+.27:r.pitch,f?47:17,n),this.read=W(this.read,+(e.s.scanStart>=0||e.scanning&&e.s.scanUntil-e.now>(e.s.focus?10.95:8.35)),9,n),this.jack=W(this.jack,+(!!r.hold||e.over?.reason===`extract`),10,n),this.air=W(this.air,r.ground||i||r.vault?0:1,r.ground?19:24,n);let _=i?H((i.time-i.approach)/(i.span-i.approach)):0,v=i&&i.to.y<i.from.y?1-_:_,y=i&&!i.mechanical?H(1+(v-1)*(i.span-i.approach)/nv):0,b=i&&!i.mechanical?U((v*(i.span-i.approach)+.114)/.316)*U(i.time/i.approach)*U((i.span-i.time)/.288)*(1-U((y-.136)/.571)):0,x=i&&!i.mechanical?h0(y,.021,.485,.739,1)*U(i.time/i.approach):0,S=i?.mechanical?h0(_,0,.2,.81,1):0,C=i?.mechanical?i.to.y>i.from.y?1:-1:0,w=C*(h0(_,.073,.157,.19,.464)-h0(_,.575,.854,.919,.995)),T=C*h0(_,.017,.174,.472,.806),E=r.speed,D=U((E-.04)/1.27);this.move=W(this.move,D,16,n);let O=r.torso,k=Math.cos(O),A=Math.sin(O),j=Math.max(.23,Math.hypot(r.velocity.x,r.velocity.z)),ee=i?1:(r.velocity.x*A-r.velocity.z*k)/j,te=i?0:(r.velocity.x*k+r.velocity.z*A)/j;E>.14&&(this.forward=W(this.forward,ee,21,n),this.side=W(this.side,te,21,n));let ne=H(B((m?z(r.pos,m):r.yaw)-O),-1.08,1.08)*(i?.mechanical?.36:+!i?.time);this.look=W(this.look,ne,10,n);let re=Math.max(n,.006),ie=H(B(O-this.lastHeading)/re,-5,5);this.turn=W(this.turn,n>.11?0:ie*.2,12,n),this.lastHeading=O;let ae=(E-this.previousSpeed)/re;this.lean=W(this.lean,H(ae*.034,-1,1),9,n),this.previousSpeed=E;let oe=t*1.82,se=Math.sin(oe)*.78+Math.sin(oe*1.791+.51)*.22,ce=(r.strikeLoad??1)*(1-b)*(1-x),le=(r.strikeYaw??O)-O,ue=ce*g0(.5-r.flinch,.432,.145),de=Eu-r.shove,fe=h0(de,0,.078,.091,.173),M=h0(de,.054,ed,ed+.038,.524),N=this.move*(1-this.air)*(1-b)*(1-S)*(1-x),P=U((E-1.72)/1.65),pe=U((E-4.65)/2.926),F=r.walk,L=_0(p4,E),R=Math.cos(F-u4*L),me=Math.max(U((r.charge-.12)/1.18),o===1?1-U(a/.34):o===.59?.39*(1-U(a/.244)):0),he=H(Math.hypot(r.knock.x,r.knock.z)/14),ge=(o===1?1:o===.59?.441:0)*(1-this.air)*(1-this.move),V=ge*g0(a-.026,o===1?.611:.352,.286),_e=ge*h0(a,.061,.182,.308,.568),ve=ge*g0(a-.418,.278,.51),ye=r.vault?y0(r.vault):void 0;return{compression:V,braking:_e,reset:ve,gather:g4(e,k,A)*(ye?1-U((ye.u-.284)/.166):1),vault:ye,moving:N,running:P,sprint:pe,weight:R,breath:se,lean:this.lean,cycle:F,forward:this.forward,side:this.side,brace:me,hit:ue,lateral:Math.sin(le),depth:-Math.cos(le),stun:ce*g0(.5-r.flinch,.5,.276),shove:M,prep:fe,jump:this.air,vertical:this.vertical,float:d,land:u,climb:b,climbPhase:y,mount:x,lift:S,load:w,rise:T,stride:L,look:this.look,shift:this.turn,read:this.read,jack:this.jack,trace:this.trace,focus:this.focus,pitch:this.pitch,kick:s,pressure:he,barrel:c,hand:l,repair:h0(1.1-r.repair,0,.215,.874,1.1)*(1-H(M+fe+b+x+S+this.jack)),time:t}}},v4=()=>({angle:0,lean:0,point:M(),heading:0,n:-1,pitch:0,roll:0,hold:!1,goal:M()}),y4=o4.femur+o4.tibia,b4=new A;function x4(e,t,n){let r=e.terrain.nearby(t),i=e.terrain.floor(t,.05,.392,r),a=0,o=0;if(Math.abs(i-t.y)<.27){for(let r of e.terrain.decks.at(t))if(oa(r,t)&&e.terrain.available(r)&&(r.riseX||r.riseZ)){if(e.stage===`cleft`){let e=r.riseZ*((t.z-r.z)/r.d);if(Math.abs(r.y+e-i)>.04)continue;if(r.stairs){let e=Math.abs(r.riseZ)*.5;i=H(Math.floor(i*5)*.2+.1,r.y-e,r.y+e);break}}let s=r.riseX/r.w,c=r.riseZ/r.d,l=Math.cos(n),u=Math.sin(n);a=Math.atan(u*s-l*c),o=Math.atan(l*s+u*c);break}}return{height:H(i-t.y,-.252,.291),pitch:a,roll:o}}function S4(e){return a4*Math.cos(e)+(e>0?.074:-.217)*Math.sin(e)}var C4=class{last;finish;stagger=1;order=1;brake(e,t,n){let r=e.player,i=this.last,a=r.ground&&!r.lift&&!r.vault&&!r.hold&&r.shove===0&&r.charge<0&&t.jump<.04&&t.focus<.17&&t.pressure<.029&&t.gather<.15&&Math.abs(t.shift)<.43&&!e.screen&&!e.over&&n<.15,o=e.travelIntent<.03;if(a&&o&&i&&i.speed>1&&t.forward>.82&&I(i.at,e.p)<.92){let[e,t]=i.feet,n=e=>e.y+.132*e.z+(e.planted?-.088:0),r=n(e)<n(t)?0:1,a=i.feet[r].z+i.speed*.048>-.04;this.order=(r?1:-1)*(a?1:-1),this.finish={...i,support:r,age:0,settle:.165+.078*H(i.speed/6)}}if(this.last=void 0,this.finish){let t=this.finish;t.age+=n,(!a||!o||I(t.at,e.p)>.93||Math.abs(B(t.yaw-r.torso))>.17||t.age>t.settle+.208)&&(this.finish=void 0)}a&&o||(this.order=1),this.stagger=W(this.stagger,this.order,19,n)}gather(e,t){let n=this.finish,r=e.player.torso,i=Math.cos(r),a=Math.sin(r),o=n.at.x-e.p.x,s=n.at.z-e.p.z,c=U((n.age-n.settle-.102)/.106);for(let[l,u]of t.entries()){let t=l===0?-1:1,d=n.feet[l],f=l===n.support,p=H(f?(n.age-n.settle*.82)/.14:n.age/n.settle),m=U(p),h=f?U(n.age/.09):m,g=V(d.x+i*o+a*s,t*l4,m),_=d.z+(f?i*s-a*o:0),v=f?0:Math.sin(u4*p)*H((d.y-a4)/.28)*(.042+.018*n.speed),y=V(H(_,f?-.39:-.53,f?.363:.57),.013+.098*t*this.order,m)-v,b=x4(e,N(e.p,g*i-y*a,0,g*a+y*i),r),x=V(d.pitch,b.pitch,h),S=Math.sin(u4*p)**2,C=a4+b.height+Math.abs(b.pitch)*.069,w=d.y+n.at.y-e.p.y,T=f?.029:.044+Math.max(0,d.z)*.078,E=Math.max(S4(x-b.pitch)+b.height,V(w,C,h))+S*T;u.x=V(g,u.x,c),u.y=V(E,u.y,c),u.z=V(y,u.z,c),u.pitch=V(x,u.pitch,c),u.yaw=V(V(d.yaw,-t*.101,m),u.yaw,c),u.roll=V(V(d.roll,b.roll,h),u.roll,c),u.planted=!1;let D=this.plants[l];D.hold=!1,D.goal=M(u.x,u.y,u.z),D.lean=u.pitch,D.angle=u.yaw}}plants=[v4(),v4()];push=0;height;goal(e,t,n,r){let{cycle:i,forward:a,side:o,moving:s,focus:c,sprint:l,running:u,jump:d,climb:f,brace:p}=t,m=n===0?-1:1,h=this.plants[n],g=e.player,_=g.torso,v=Math.cos(_),y=Math.sin(_),b=i/d4+(n===0?.5:0),x=f4(b),S=t.stride,C=S*dv(g.speed)*2,w=x<S,T=H((x-S)/(1-S)),E=x/S,D=H((g.speed-.18)/1.29),O=.173*(1-u),k=V(.624,.847,u),A=V(-.741,-.247,u),j=w&&E>=.115*(1-u)&&E<=k,ee=.454-.009*u+.013*l,te=e=>V(_0(m4,T,e),_0(h4,T,e),u),ne=(w?O*(1-U(E/.115))+A*U((E-k)/(1-k)):te(3))*D,re=(ne>0?.074:-.217)*(1-Math.cos(ne))+a4*Math.sin(ne),ie=u*U((T-.919)/.057),ae=.5+(1-x)/S+re/C,oe=((w?.5-E:V(te(1),ae,ie))+ee-.5)*C-re,se=o*oe,ce=oe*a,le=w?0:te(2)*(1+.51*l)*D,ue=H(le/(.069+.15*u)),de=m*V(l4+.019*c+.019*p,.065-.014*u-.008*l+.026*c+.06*Math.abs(o),s)+se*s*(1-.57*H(-m*se*5))+.017*m*ue,fe=(.098*this.stagger+m*.013+c*.077+p*.075)*m*(1-s)-ce*s,P=m>0?t.reset:0;de+=m*(.021*t.braking+.018*t.compression+.016*P),fe+=m*(m>0?.178:.123)*t.braking+.052*t.compression-.032*P;let pe=t.gather*s;fe=V(fe,Math.max(fe*.793,.04*m)+.067,pe)+.053*t.gather*(1-s);let F=ne*s*H(a,-.52,1)*(1-.71*pe);F+=(m<0?.121:-.066)*t.compression-.216*P;let L=S4(F)+.046*P+le*s*(1-.817*pe),R=-m*(.101-.069*s+.142*t.braking+.043*t.compression)-o*s*.217,me=-m*ue*.036*s,z=j&&s>.78&&g.ground&&t.pressure<.082&&Math.abs(t.shift)<.65&&Math.abs(o)<.44,he=N(e.p,de*v-fe*y,0,de*y+fe*v),ge=x4(e,he,_),W=ge.height,_e=z&&t.gather<.439&&h.hold&&h.n===Math.floor(b)&&I(h.point,he)<.23;if(_e){let e=h.point.x-g.pos.x,t=h.point.z-g.pos.z,n=1-U((I(h.point,he)-.032)/.155);de=V(de,v*e+y*t,n),fe=V(fe,-y*e+v*t,n),L=h.point.y-g.pos.y,F=h.pitch,me=h.roll,R=B(_-h.heading)}else g.ground&&W>-.247&&d<.1&&(L+=W+Math.min(.072,Math.abs(ge.pitch)*.069),F+=ge.pitch*(1-.7*ue),me+=ge.roll*(1-.78*ue));if(z&&!_e&&(h.n=Math.floor(b),h.point=N(he,0,L),h.heading=_-R,h.pitch=F,h.roll=me),!z&&h.hold&&g.ground&&s>.5&&t.pressure<.01){let e=h.goal;de=H(de,e.x-9.5*r,e.x+9.5*r),fe=H(fe,e.z-9.5*r,e.z+9.5*r)}if(h.hold=z,d>0){let e=Math.cos(i)*m>0,n=U((-t.vertical-1)/6.48),r=e?.294:.186;L=V(L,a4+.05+r*(1-n)+.043*t.float,d),fe=V(fe,(e?-.362:.394)*(1-.47*n)*Math.max(.36,a),d),de=V(de,m*.151,d),F=V(F,(e?-.123:-.8)*(1-n),d)}if(f>0&&g.lift){let t=w4(e,m,!1);de=V(de,m*.137,f),fe=V(fe,t.z,f),L=V(L,t.y,f),F=V(F,t.pitch,f),R*=1-f}if(t.climbPhase&&g.lift){let e=t.climbPhase,n=g.lift,r=n.from.y>n.to.y?n.from:n.to,i=m<0,a=U(i?(e-.064)/.337:(e-.273)/.298),o=U(i?(e-.29)/.454:(e-.511)/.489),s=_0(i?[[0,0],[.19,.05],[.363,.21],[.591,.207],[.751,0],[1,0]]:[[0,0],[.24,0],[.505,.094],[.762,.238],[.948,.042],[1,0]],e),c=r.z+(i?-.085:.111)-g.pos.z,l=i?-.377:-.021+.383*U((e-.28)/.337);de=V(de,m*(l4+.022*Math.sin(o*Math.PI)),a),L=V(L,a4+s+Math.min(.365,r.y-g.pos.y),a),fe=V(fe,H(V(l,c,o),-.613,.53),a),F=V(F,i?.047*(1-o):-.619*(1-o),a)}let ve=.062-.044*s+.041*c+.148*f+.118*t.compression+.077*Math.abs(o);if(t.vault){let e=t.vault.load,r=C0(t.vault,n);ve=V(.193,r.spread,e),de=V(de,r.x,e),fe=V(fe,r.z,e),L=V(L-t.vault.rise,r.y,e),F=V(F,r.pitch,e),R=V(R,r.yaw,e),me=V(me,r.roll,e)}return!z&&!t.vault&&h.n>=0&&r>0&&(de=H(de,h.goal.x-r*8.1,h.goal.x+r*8.1),fe=H(fe,h.goal.z-r*11.1,h.goal.z+r*11.1),L=H(L,h.goal.y-r*7,h.goal.y+r*7)),R=h.angle+H(B(R-h.angle),-r*5.6,r*5.6),F=H(F,h.lean-14.3*r,h.lean+14.3*r),h.angle=R,h.lean=F,h.goal=M(de,L,fe),{x:de,y:L,z:fe,pitch:F,yaw:R,roll:me,spread:ve,planted:z}}place(e,t,n,r){this.brake(t,n,r);let i=[this.goal(t,n,0,r),this.goal(t,n,1,r)];this.finish?this.gather(t,i):t.travelIntent>.03&&t.player.ground&&t.player.speed>1&&(this.last={at:{...t.p},yaw:t.player.torso,feet:i,speed:t.player.speed});let a=0,o=n.moving*(1-n.gather)*(1-n.jump)*(1-(n.vault?.load??0)),s=(y4-V(.026,.0037,o))**2;for(let[t,n]of i.entries()){e.hip(t,b4).add(e.body.position);let r=Math.sqrt(Math.max(.08,s-(n.x-b4.x)**2-(n.z-b4.z)**2)),i=n.planted?1:U((.269-n.y)/.143);a=Math.max(a,(b4.y-n.y-r)*i)}this.push=H(Math.max(a,W(this.push,a,18,r)),0,Math.min(.147,this.push+1.08*r)),e.body.position.y-=this.push;let c=n.land>.01||n.stun>.02?3.06:n.mount>.01||n.jump>.02||n.compression>.01?2.07:1.29;this.height!==void 0&&!n.vault&&(e.body.position.y=H(e.body.position.y,this.height-c*r,this.height+c*r)),this.height=e.body.position.y;for(let[t,r]of i.entries()){if(!r.planted&&o>.01&&n.running>0){e.hip(t,b4).add(e.body.position);let i=Math.sqrt(Math.max(.08,s-(r.x-b4.x)**2-(r.z-b4.z)**2)),a=b4.y-r.y-i,c=a<-.015?0:a>.015?a:(a+.015)**2/.06;r.y+=Math.min(.069,c)*o*n.running}e.leg(t,r.x,r.z,r.y,r.pitch,r.spread,r.yaw,r.roll,o)}}};function w4(e,t,n){let r=e.player,i=r.lift,a=Math.abs(i.to.y-i.from.y),o=Math.min(i.to.y,i.from.y),s=E0(a),c=a/s,l=r.pos.y-o,u=s%2==1,d=t<0===(n?u:!u)?0:1,f=((l+(n?1.49:.114))/c-d)*.5,p=f4(f),m=U(n?(p-.387)/.613:(p-.463)/.537),h=Math.sin(m*Math.PI),g=(Math.floor(f)+m)*2+d+.5,_=i.from.y<i.to.y?i.from:i.to,v=H(r.pos.z-_.z,n?-.104:-.329,.08),y=a+c*(n?3.5:-.5),b=n?U(g-s+.5):0,x=n?U((y-c*g)/.61):1,S=n?1.32:-.19-.471*h;return{x:t*V(.245,tv-.013,b),z:-ev+(n?.071:.163)-v+(n?.088:.137)*h*x,y:H(c*g,c*.5,y)-l+(n?.058:.151)+.016*h*x,pitch:S}}var T4=M(-.116*.878,.352485,-.166*.926),E4=M(.031,.078,-.079),e3=e=>h0(e,.444,.561,.682,.793),t3=e=>h0(e,.539,.581,.683,.829);function n3(e){let t=h0(e,.173,.481,.754,.97),n=e3(e),a=.617*U((e-.56)/.115)-.617*U((e-.721)/.184),o=Math.sin(Math.PI*t),s=new i().setFromEuler(new r(Math.PI*.5-.411*(1-t),-1.419,.087+a,`ZXY`)),c=new A(V(-.135,T4.x,t)-.038*o,V(.042,T4.y,t),V(-.117,T4.z,t)-.099*t*(1-n)-.135*o).sub(new A().copy(E4).applyQuaternion(s)),l=new r().setFromQuaternion(s,`YXZ`);return{wrist:c,angles:M(l.x,l.y,l.z),turn:a}}var r3=[`black`,0xb4b0a8],i3=[`rust`,0xd3976e,2],a3=[`cast`,0xa5a6a2],o3=[`cast`,0xb3ac97],s3=[`cable`,8945525,.8],c3=[`cement`,7433573,4],l3=[`cement`,0xd4c7b8,4],u3=[`paint`,8799284,2],d3=[`slate`,7499632,3.2],f3=[`porcelain`,0xe3dccd,4],p3=[`paint`,0xcac5b3,2],m3=[`paint`,0xe49640,2],h3=Math.PI/2;function g3(e,t,n,r,i,a=0,o=.78,s=0){let c=r*o/7,l=r/7,u=new Se(xe(t,Math.round(n.x*10)));e.at(n,[0,a,0],()=>{let n=-(t.length*6-1)*c/2;for(let[a,o]of[...t.toUpperCase()].entries()){let t=xg[o];if(t)for(let o=0;o<7;o++)for(let d=0;d<5;){if(!(t[o]&1<<4-d)){d++;continue}let f=d+1;for(;f<5&&t[o]&1<<4-f;)f++;let p=n+(a*6+d)*c,m=n+(a*6+f)*c,h=r/2-o*l;u.next()>s&&e.face(i,M(p,h-l,0),M(m,h-l,0),M(m,h,0),M(p,h,0)),d=f}}})}function _3(e,t,n,r,i=`plaque`,a=0){e.at(t,[0,a,0],()=>e.face(i,M(-n/2,-r/2),M(n/2,-r/2),M(n/2,r/2),M(-n/2,r/2),[0,0,1,1]))}function v3(e,t,n,r=`copper`,i=7,a=1){for(let o=1;o<t.length;o++){let s=t[o-1],c=t[o],l=me(R(s,c)),u=F(s,c);if(e.tube(r,s,c,n,i,n,o===1||o===t.length-1),!a)continue;let d=1+Math.floor(u/Math.max(3.45,n*11));for(let t=0;t<d;t++){let r=P(s,l,.05+u*t/d);e.tube(a3,P(r,l,-n*.48),P(r,l,n*.49),n*1.23,i),a>1&&e.tube(r3,P(r,l,n*.55),P(r,l,n*.73),n*1.16,i)}}}function y3(e,t,n,r=l_,i=!1,a=5,o=0){e.at(t,[0,o,i?h3:0],()=>{e.panel(r3,0,0,-.041,n+.22,.235,.16,.064),e.box(o3,0,.121,.044,n+.136,.044,.219),e.box(q(r,a),0,0,.056,n,.105,.079),e.box(q(r,a*.5),0,.078,.038,n*.82,.024,.045);for(let t of K)e.box(`black`,t*n*.39,0,.106,.031,.227,.044)})}function b3(e,t,n=0,r=`7`,i=s_){e.at(t,[0,n,0],()=>{e.panel(r3,0,1.15,.05,1.56,2.35,.18,.21),e.panel([`rib`,8419431],0,1.08,.158,1.2,2.14,.08,.135);for(let t of K)e.panel(d3,t*.279,1.08,.201,.534,2.04,.017,.072),e.box(a3,t*.671,.86,.163,.082,1.61,.125),e.box(u3,t*.614,1.704,.18,.156,.34,.105);e.box(r3,0,1.433,.218,.86,.268,.048),e.box(q(i,.81),0,1.432,.25,.75,.12,.034);for(let t of[-1,0,1])e.box(s3,.179*t,1.43,.276,.028,.217,.044);e.box(o3,.266,.976,.232,.212,.038,.081),e.box(`joint`,-.712,.97,.264,.191,.304,.123),e.box(q(u_,2.8),-.709,1.019,.331,.11,.069,.016),e.box(`hazard`,0,.1,.218,1.15,.14,.066),r&&g3(e,r,M(-.224,.634,.224),.236,p3),y3(e,M(0,2.38,.145),.86,i,!1,3)})}function x3(e,t,n,r=!0,i=0,a=.79){e.at(t,[0,i,0],()=>{for(let t of K)e.box(r?m3:a3,t*a*.5,n*.5,.03,.071,n+.34,.13),r&&e.box(r3,t*(a*.5+.074),n*.5,-.11,.088,n,.32);let t=r?E0(n):Math.max(1,Math.round(n/.54));for(let i=0;i<t;i++)e.box(r?`cast`:o3,0,(i+.5)*n/t,.048,a,.053,.064,void 0,r?63:17)})}function S3(e,t,n){let r=n/E0(n),i=r*3.5;e.at(t,[0,0,0],()=>{for(let t of K){let n=.503*t;e.box(m3,n,i*.5,0,.058,i+.117,.076),e.box(r3,n*.995,.109,-.04,.09,.152,.124);let a=t*tv;e.tube(`cast`,M(a,i,0),M(a,i,-.712),.024,7),e.bar(m3,M(a,i,-.712),M(n,i-.123,-.834),.054),e.bar(a3,M(n,i-.123,-.834),M(n,0,-.834),.059),e.box(r3,n,.048,-.834,.143,.091,.153);for(let i=0;i<4;i++){let a=r*(i+.5);e.tube(`cast`,M(n,a,0),M(t*(tv-.071),a,0),.024,7),e.box(m3,t*(tv-.071),a,0,.015,.064,.064),e.box(r3,n,a,0,.074,.084,.095)}e.box(q(u_,2.51),n,i,.051,.044,.019,.012)}})}function C3(e,t,n,r=2,i=a3,a=1.07){let o=F(t,n);if(o<.5)return;let s=Math.ceil(o/(r===2?2.4:r===1?3.5:5));e.bar(i,N(t,0,a),N(n,0,a),.069,.075),r&&e.bar(i,N(t,0,a*.51),N(n,0,a*.51),.047,.047),r>1&&e.bar(`black`,N(t,0,.098),N(n,0,.098),.095,.161);for(let o=0;o<=s;o++){let c=L(t,n,o/s);e.box(i,c.x,c.y+a/2,c.z,.066,a,.07),r>1&&(e.box(o3,c.x,c.y+.144,c.z,.142,.247,.145),o%3==0&&e.box(o%6==0?`hazard`:u3,c.x,c.y+.826,c.z,.082,.27,.082))}}function w3(e,t,n,r,i,a=a3,o=.2){let s=Math.max(1,Math.ceil(F(t,n)/i));e.bar(a,t,n,o*1.4,o*1.5),e.bar(a,N(t,0,-r),N(n,0,-r),o*1.3,o*1.46);for(let i=0;i<s;i++){let c=L(t,n,i/s),l=L(t,n,(i+1)/s);e.bar(a,N(c,0,i%2?-r:0),N(l,0,i%2?0:-r),o,o*.85),i%3==0&&e.bar(a,c,N(c,0,-r),o,o)}}function T3(e,t,n,r,i=!0,a=a3){for(let o of K){let s=o*(n/2-.12);e.box(a,t.x+s,t.y+r/2,t.z,.24,r,.21),e.bar(a,N(t,s,r-1.54),N(t,s-1.55*o,r),.18,.18),e.box(r3,t.x+s,t.y+.46,t.z,.52,.92,.46),i&&e.box(`hazard`,t.x+s,t.y+1.13,t.z,.267,.368,.249)}e.box(a,t.x,t.y+r,t.z,n,.3,.24)}function E3(e,t,n,r,i,a=1){let o=new Se(i);for(let i=0;i<n;i++){let n=t.x+o.range(-r,r),i=t.z+o.range(-r,r),s=o.range(.045,.27)*a;e.at(M(n,t.y,i),[o.range(-.12,.12),o.range(0,6),0],()=>{let t=o.pick([c3,l3,a3,`weather`]),n=o.range(.04,.6)*s;e.face(t,M(-s,0,-s*.36),M(-s*.29,n,s*.5),M(s*.23,n*.78,s*.51),M(s,.013,-s*.44)),e.face(t,M(-s,0,-s*.36),M(s,.013,-s*.44),M(.06,n*.69,-s*.74)),e.face(t,M(-s,0,-s*.36),M(s,.013,-s*.44),M(.08,.008,s*.82))})}}var e6=[`hide`,0xc2a486,.37],t6=[`paint`,9584171,.46],n6=[`paint`,0xe1a347,.41],r6=[`cloth`,0xd7cdb7,.72],i6=[`fabric`,0xaca79e,.66],a6=[`canvas`,9732470,.64],o6=[`paint`,0xbebca6,.68],s6=[`shoe`,0xb4aaa3,.29],c6=[`cast`,0xe5be76,.33],l6=[`paint`,4350320,.53],u6=[`canvas`,0xc9b692,.55],d6=[`porcelain`,0xd0cbbb,.67],f6={keeper:[.906,.908,i6,e6,u6,[`cloth`,0x997260],s_,{old:!0,style:`tied`,hair:0xbab6ac,skin:0xe9dbd2}],rivet:[.961,.942,l6,r6,a3,n6,u_,{style:`swept`,hair:0xc3ada4,skin:0xead5c8,socket:!0}],warden:[1.176,1.083,wy,`suit`,d6,[`paint`,7495751],l_,null],post:[.964,.904,[`fabric`,9737341],a6,e6,t6,s_,{style:`bob`,socket:!0,skin:0xffebe1}],surveyor:[1.038,.882,d3,i6,o6,l6,o_,{style:`crop`,old:!0,hair:9471362,band:!0,goggles:!0}],water:[.889,1.095,l6,a6,a3,o6,u_,{style:`tied`,hair:0xc5bfbc,skin:0xbb9081,mask:!0}],fisher:[1.009,1.133,[`paint`,7504253,.66],r6,[`cast`,0xbca48e,.55],[`paint`,0xa19875],s_,{style:`none`,old:!0,skin:0xddc0a7,mask:!0}],tide:[1.048,1.193,[`paint`,7503992,.63],d3,[`cast`,0xd6ba96,.61],t6,s_,{style:`crop`,old:!0,skin:0xe3c0a4,hair:0xb0adb2}],mender:[.924,.896,t6,wy,u6,a3,o_,{style:`tied`,hair:9864069,skin:0xb79788,goggles:!0}],steward:[1.061,.975,d3,wy,o6,c6,s_,{style:`swept`,old:!0,skin:0xe9c8bc,patch:!0}],runner:[.936,.869,wy,l6,e6,n6,o_,{style:`shag`,skin:0xe9e2d9,mask:!0}],engineer:[1.019,1.149,u3,e6,a3,n6,c_,{style:`none`,skin:0xe9bfab,goggles:!0,mask:!0}],diver:[.998,1.087,Cy,d3,[`cast`,8754310],c6,o_,null],hermit:[1.067,.914,i6,d3,d6,o6,0xdef8cf,{style:`bob`,hair:8617078,skin:0xffeee1,socket:!0}]},p6=e=>f6[e][0];function m6(e,t,n=!1){e.loft(t.accent,[[.396,.176,.139],[.438,.185,.156,-.009],[.484,.138,.137,.006],[.52,.131,.116,-.008],[.546,.112,.106]],8,.21),e.bar(t.coat,M(-.109,.434,-.113),M(.109,.498,-.089),.046,.033),e.panel(t.accent,-.09,.358,-.143,.086,.233,.034,.011,[-.09,.21,-.174]),n&&(e.bar(t.accent,M(.089,.417,-.08),M(.193,.185,-.033),.044,.035),e.panel(t.coat,-.09,.317,.124,.237,.35,.08,.049,[.089,.17,-.11]))}function h6(e,t,n=!1){e.loft(t.fabric,[[-.199,.19,.149,-.004],[-.077,.177,.134],[.024,.146,.122]],8,.393);let r=n?.685:.389;for(let n of K)e.panel(t.accent,n*.08,-.351+.076*n,.11,.192,r,.031,.019,[-.061,-.31*n,n*.026]),e.box(t.boot,n*.084,-.376+.076*n-r*.431,.138,.173,.023,.018,[-.06,-n*.32,n*.03])}function g6(e,t,n,r,i,a=-1){e.tube(t2,M(t,n,r),M(t,n,r+.018*a),.033,8),e.tube(i.trim,M(t,n,r+.018*a),M(t,n,r+.024*a),.028,8),e.tube(q(i.lamp,1.1),M(t,n,r+.024*a),M(t,n,r+.027*a),.014,7)}function _6(e,t,n,r,i,a=.076){e.tube(i.armor,M(t,.221-r/2,n),M(t,.221+r/2,n),a,8);for(let o of K)e.tube(i.boot,M(t,.221+o*r*.271,n),M(t,.231+o*r*.298,n),a+.01,8),e.tube(i.trim,M(t,.221+o*r*.5,n),M(t,.221+o*(r*.5+.03),n),a*.84,8,.041);e.tube(i.accent,M(t,.217,n),M(t,.244,n),a+.002,8)}function v6(e,t,n,r){e.panel(t.boot,0,.239,.149,r,n,.113,.03),e.panel(t.coat,0,.251,.227,r-.021,n-.04,.101,.019,[.047,0,0]);for(let i of K)e.box(t.trim,i*r*.337,.261,.267,.026,n+.004,.026),e.bar(t.boot,M(i*.117,.434,.115),M(i*.105,.371,-.121),.032),e.bar(t.trim,M(i*.105,.372,-.121),M(i*.081,.128,-.097),.023,.024);g6(e,0,.162,.279,t,1)}function y6(e,t,n){e.panel(t.armor,0,.344,-.131,.341,.206,.078,.033,[.096,0,0],.011),e.panel(t.coat,0,.209,-.115,.28,.109,.063,.026,[.18,0,0],.008),e.loft(t.armor,[[.399,.155,.162],[.494,.144,.143],[.521,.121,.127]],8,.38),e.loft(t.boot,[[.506,.132,.134],[.533,.116,.122]],8,.38),e.box(t.accent,0,.28,-.18,.273,.027,.016),g6(e,.07,.367,-.17,t);for(let n of K)e.panel(t.coat,.156*n,.351,-.049,.077,.231,.173,.03,[0,-n*.12,0]),e.bar(t.trim,M(n*.173,.404,-.104),M(n*.149,.146,-.089),.021,.019),e.cable(t.boot,M(.149*n,.334,-.131),M(.153*n,.097,.103),.063,.021,5,6,n*.071);if(n)for(let t=0;t<4;t++)e.box(s3,-.094+t*.024,.353,-.177,.012,.054,.012)}function b6(e,t,n,r,i){if(t===`skull`){e.loft(d6,[[-.012,.047,.064,0,-.031],[.051,.071,.101,0,-.014],[.128,.089,.113],[.217,.084,.105],[.26,.047,.077,0,.018],[.274,.028,.05,0,.029]],8,.392),e.panel(Cy,0,.126,-.104,.116,.132,.036,.019,[.03,0,0],.005),e.box(i?t2:q(l_,1.6),0,.137,-.126,.012,.082,.009),e.panel(r.accent,.036,.147,-.122,.028,.091,.017,.01),e.tube(r.boot,M(-.104,.094,.021),M(.103,.094,.021),.039,7);for(let t of K)e.box(t2,t*.058,.045,-.088,.012,.061,.01,[-.21,t*.107,t*.116]);e.cable(`cable`,M(-.092,.08,.026),M(-.061,-.026,.072),.051,.009,7,4)}t===`back`&&(v6(e,r,.388,.286),e.at(M(0,.612,.261),[h3,0,.002],()=>e.arc(r.armor,M(),.282,.034,.064,18,.234,5.631)),e.box(r.boot,-.186,.703,.244,.084,.262,.061,[0,0,.101]),e.box(r.accent,.188,.716,.25,.089,.38,.062,[0,0,-.032])),t===`belt`&&h6(e,r,!0),t===`coat`&&y6(e,r,!0),t===`shoulder`&&e.panel(d6,n*.038,-.025,.005,.202,.168,.263,.041,[.07,.078,.18*n]),t===`cuff`&&e.bar(r.armor,M(.054*n,-.127,0),M(.04*n,-.298,-.062),.061,.063)}function x6(e,t,n,r,i){if(t===`skull`){e.loft(r.coat,[[.146,.101,.118],[.192,.109,.136],[.248,.087,.114],[.267,.045,.082]],9,.165),e.loft(r.boot,[[.137,.099,.122],[.147,.108,.139],[.161,.106,.132]],9,.165,!1),e.panel(r.accent,-.032,.175,-.123,.039,.021,.017,.003);for(let t of K)e.box(r.trim,.056*t,.16,-.106,.016,.019,.012,[0,-t*.429,0]);e.tube(r.trim,M(-.099,.108,.018),M(-.136,.108,.018),.043,8),i&&(e.loft([`chalk`,9931642,.24],[[-.009,.036,.058,.002,-.039],[.027,.061,.076,0,-.023],[.048,.062,.075,0,-.016]],7),e.box([`hide`,8611668],0,.047,-.094,.042,.006,.008))}if(t===`coat`&&(y6(e,r,!1),e.loft(r.coat,[[.44,.213,.171],[.483,.229,.188],[.527,.163,.131]],10),e.box(r.accent,-.056,.473,-.184,.044,.027,.017)),t===`back`){for(let t of K)_6(e,t*.123,.188,.396,r),e.cable(`black`,M(t*.118,.441,.182),M(t*.131,.31,-.107),-.151,.022,6,7,t*.066),e.bar(r.trim,M(t*.182,.443,.182),M(t*.177,.082,.164),.031);e.panel(r.coat,0,.208,.231,.123,.39,.104,.019),e.box(r.accent,0,.167,.285,.103,.164,.021),e.tube(r.trim,M(-.136,.428,.189),M(-.166,i?.855:.705,.231),.013,6,.007)}if(t===`belt`)for(let t of K)a2(e,.136*t,-.04,-.074,Math.PI-t*.706,.137,.142,r.coat);if(t===`shoulder`){e.panel(r.coat,n*.073,-.056,0,.136,.238,.238,.028,[0,0,n*.163]);for(let t=0;t<3;t++)e.box(t===1?r.accent:e2,n*(.148+t*.003),-.03-t*.031,.028,.019,.016,.124,[0,0,n*.163])}t===`cuff`&&(e.tube(r.armor,M(.018*n,-.086,0),M(.018*n,-.23,0),.064,8,.056),e.tube(r.accent,M(0,-.19,0),M(0,-.217,0),.066,8))}function S6(e,t){let n=[[.065,.129,-.13,.043],[.123,.144,-.134,.048],[.206,.139,-.141,.046],[.298,.135,-.152,.041],[.361,.119,-.15,.031],[.412,.095,-.129,.018]].map(([e,t,n,r])=>[1,.51,0,-.51,-1].map(i=>M(i*t,e,n+i*i*r)));for(let t=1;t<n.length;t++){let r=n[t-1],i=n[t];for(let t=0;t<4;t++)e.face(e6,r[t],r[t+1],i[t+1],i[t],[t*.176,r[t].y/.37,(t+1)*.176,i[t].y/.37]);for(let t of[0,4])e.bar(wy,r[t],i[t],.008,.009)}for(let n of K){let r=M(.081*n,.397,-.129),i=M(.133*n,.451,-.066);e.bar(t.boot,i,r,.029,.015),e.bar(n<0?t.accent:e6,M(.121*n,.448,-.086),M(.072*n,.378,-.145),.023,.012),e.panel(t.trim,.075*n,.391,-.147,.029,.024,.009,.003,[-.21,0,-n*.53]),e.box(t2,.075*n,.391,-.153,.017,.009,.004,[0,0,-n*.53])}e.panel([`hide`,0xa08063,.33],-.031,.27,-.155,.13,.098,.012,.013,[.063,0,0]),e.box(t2,-.031,.309,-.165,.134,.013,.01),e.bar(t.trim,M(-.068,.294,-.166),M(-.085,.353,-.16),.012,.015),e.box(t.accent,-.084,.347,-.161,.019,.019,.017,[0,0,.28])}function C6(e,t,n,r,i){if(t===`skull`&&(e.at(M(.005,.197,-.047),[-.768,0,0],()=>{e.panel(r.armor,0,.016,-.038,.193,.108,.032,.021),e.panel(`glass`,0,.016,-.056,.159,.073,.011,.016),e.box(r.accent,.046,.047,-.063,.053,.012,.006)}),e.tube(r.trim,M(.086,.108,.027),M(.113,.108,.027),.026,8)),t===`coat`&&S6(e,r),t===`belt`){a2(e,.134,-.052,-.076,2.07,.137,.144,e6),e.loft(r.accent,[[.036,.17,.127],[.065,.158,.119]],9,.29,!1),e.box(e6,-.026,-.13,-.137,.229,.341,.026,[.162,.03,-.069]);for(let t=0;t<3;t++){let n=.049+t*.037;e.bar(t===1?n2:e2,M(n,.036,.112),M(n+.029,-.154,.141),.021)}}if(t===`back`&&_6(e,-.064,.163,.319,r),n===-1){if(t===`shoulder`&&(e.loft(r.armor,[[-.217,.06,.078],[-.146,.086,.086],[.031,.09,.091],[.054,.056,.066]],7),e.tube(r.accent,M(0,-.134),M(0,-.084),.098,7),e.bar(`black`,M(-.06,-.044,-.061),M(-.06,-.32,-.046),.032),e.cable(u3,M(-.06,-.043,.069),M(-.06,-.255,.063),.034,.012,6,5,-.047)),t===`cuff`){e.panel(i?d6:n2,-.04,-.141,.002,.125,.233,.186,.017),e.tube(`black`,M(-.134,0,.008),M(.073,0,.008),.058,8);for(let t of K)e.tube(t===1?r.trim:`joint`,M(-.096,-.047,.047*t),M(-.084,-.307,.049*t),.03,7,.021);e.box(r.accent,-.104,-.079,.001,.021,.068,.154),e.box(q(i?u_:s_,1.34),-.116,-.085,.01,.012,.018,.061)}if(t===`hand`){for(let t of K)e.bar(r.armor,M(-.078,-.031,.046*t),M(-.062,-.184,.06*t),.044,.031),e.bar(r.trim,M(-.062,-.184,.06*t),M(-.074,-.22,.019*t),.024,.021);e.tube(`copper`,M(-.043,.013,.069),M(-.019,-.138,.069),.02,7,.013)}}}function w6(e,t,n,r){if(t===`coat`){e.loft(r.accent,[[.17,.221,.155,.008],[.274,.261,.172,.007],[.36,.265,.167],[.439,.226,.146],[.501,.102,.124]],9,.33),e.loft(e6,[[.441,.171,.151],[.464,.174,.151],[.543,.132,.132]],8,.247);for(let t of K)e.bar(a6,M(.118*t,.462,-.103),M(.065*t,.214,-.137),.044,.028),e.box(c6,t*.044,.308,-.161,.051,.041,.024);e.panel(l6,.047,.243,-.148,.084,.109,.033,.013,[.19,.071,.154]),e.box(s3,.044,.241,-.165,.031,.083,.012)}t===`skull`&&(e.loft([`cloth`,0x999183,.33],[[.139,.091,.099],[.196,.087,.093],[.231,.048,.066]],10,.19),e.tube(c6,M(-.089,.081,.021),M(-.089,.04,.021),.009,6,.006),e.box(e6,.046,.16,-.085,.041,.036,.016,[-.32,-.23,.05])),t===`belt`&&(h6(e,r,!0),e.loft(r.coat,[[-.357,.214,.172,0,.019],[-.169,.188,.149,0,.006],[.042,.148,.121]],9,.31),a2(e,.143,-.072,.026,h3,.128,.18,e6)),t===`cuff`&&e.loft(r.accent,[[-.253,.047,.06],[-.138,.063,.067],[.026,.058,.069]],8),t===`hand`&&n===1&&(e.bar(c6,M(-.039,-.043,-.049),M(-.039,-.094,-.136),.012),e.tube(t2,M(-.036,-.096,-.141),M(-.036,-.165,-.143),.031,7),e.tube(q(s_,1.674),M(-.036,-.119,-.141),M(-.036,-.147,-.143),.032,7))}function T6(e,t,n,r,i){let a=i===`diver`||i===`engineer`||i===`water`;if(t===`coat`){if(a?y6(e,r,!1):m6(e,r,i===`post`||i===`hermit`),i===`steward`){e.bar(r.trim,M(-.14,.393,-.081),M(.1,.169,-.111),.021);for(let t=0;t<4;t++)e.panel(o6,-.09+t*.041,.287-t*.034,-.178,.039,.064,.017,.003,[.03,0,.026*t])}if(i===`post`){e.bar(e6,M(.14,.408,-.083),M(-.144,.091,-.107),.048,.027);for(let t=0;t<5;t++)e.box(`paper`,-.141+t*.011,.153+t*.008,-.129,.11,.12,.013,[.132,-.058,.138*t])}i===`hermit`&&(e.loft(r.armor,[[.227,.174,.135],[.434,.252,.166],[.463,.257,.169],[.518,.115,.127]],8),e.tube(`joint`,M(-.018,.248,-.135),M(-.009,.345,-.166),.04,7),g6(e,-.031,.321,-.145,r))}if(t===`skull`){if(i===`diver`){e.loft(r.trim,[[.006,.119,.109],[.101,.144,.141],[.183,.14,.138],[.244,.104,.113],[.283,.057,.063]],9,.364),e.tube(r.boot,M(0,.129,-.09),M(0,.128,-.163),.122,11),e.tube(`glass`,M(0,.128,-.165),M(0,.129,-.182),.097,11,.078);for(let t=-1;t<=1;t++)e.box(r.trim,t*.049,.129,-.186,.009,.185,.017);e.box(q(o_,.919),-.025,.174,-.184,.027,.006,.011)}else if(i===`engineer`)e.loft(r.accent,[[.15,.106,.109],[.167,.107,.125],[.233,.079,.097],[.258,.055,.061]],8,.396),e.box(r.accent,.005,.156,-.093,.201,.023,.103),e.box(r.trim,.01,.206,-.113,.046,.072,.033),e.box(q(s_,1.318),.01,.218,-.132,.036,.033,.017);else if(i===`surveyor`||i===`hermit`)for(let t of K)e.tube(t2,M(.069*t,.082,.026),M(.113*t,.082,.026),.041,8),e.tube(r.trim,M(.114*t,.082,.026),M(t*(i===`hermit`?.22:.169),.106,.026),.021,7,.008),e.tube(r.accent,M(.11*t,.119,.022),M(t*.128,.346,.117),.011,6,.003)}if(t===`back`){if(a){for(let t of K)_6(e,t*.079,.206,i===`water`?.763:.514,r);e.cable(`black`,M(-.104,.347,.179),M(-.119,.348,-.119),-.143,.026,7,6,-.064)}else if(i===`mender`)for(let t=0;t<3;t++)e.tube(`copper`,M(0,.146+t*.142,.133),M(0,.146+t*.142,.229),.116-t*.019,9),e.tube(`rib`,M(0,.146+t*.142,.229),M(0,.146+t*.142,.246),.068-t*.013,9);else i!==`steward`&&v6(e,r,i===`post`?.537:.391,i===`post`?.484:.288);if(i===`surveyor`||i===`runner`){if(e.tube(e2,M(.103,.02,.171),M(.136,.972,.227),.013,5),i===`surveyor`)for(let t of K)e.bar(r.accent,M(.136,.971,.231),M(t*.158,.981,.238),.021);else e.bar(r.accent,M(.13,.739,.193),M(.15,.821,.234),.044)}}if(t===`belt`&&((i===`post`||i===`steward`||i===`hermit`)&&h6(e,r,i===`steward`),a2(e,-.16,-.025,-.015,-h3,i===`post`?.28:.153,i===`post`?.24:.129,r.armor)),t===`thigh`&&i===`runner`&&a2(e,n*.084,-.139,.01,n*h3,.099,.169,e6),t===`cuff`&&i===`mender`&&n===-1){e.tube(d6,M(-.061,-.052),M(-.078,-.226),.043,7);for(let t=0;t<4;t++)e.tube(`copper`,M(-.077,-.226,-.033+t*.022),M(-.05,-.447,-.043+t*.026),.007,5,.003)}}function E6(e,t){let[n,r,i,a,o,s,c,l]=f6[e],u=[`fisher`,`tide`,`engineer`,`diver`,`warden`].includes(e),d={coat:i,fabric:a,armor:o,boot:s6,trim:e===`keeper`||e===`diver`?c6:e2,accent:s,lamp:c,heavy:u};return{clothing:d,height:n,width:r,tail:[`keeper`,`warden`,`runner`,`post`,`hermit`].includes(e),face:l?{...l,seed:xe(e)}:void 0,build(n,r,i){switch(e){case`keeper`:return w6(n,r,i,d);case`rivet`:return C6(n,r,i,d,t.contacts.rivet?.choice===`give`);case`tide`:case`fisher`:return x6(n,r,i,d,e===`tide`);case`warden`:return b6(n,r,i,d,t.contacts.warden?.choice===`cut`);default:return T6(n,r,i,d,e)}}}}var eb=e=>e.screen?.person||e.screen?.type===`echo`?e.screen.site:void 0,tb=(e,t,n,r,i)=>{let a=ge(t);return N(e,-a.x*n-a.z*i,r,-a.z*n+a.x*i)};function nb(e,t){let n=N(e.p,0,1.616),r=me(R(n,t)),i=F(n,t),a=H(e.terrain.boom({origin:n,dir:r},i+.22)-.168,.12,i);return{eye:P(n,r,a),ratio:a/i}}function rb(e){if(e.kind===`echo`)return N(e,0,2.159);let t=e.person,n=t===`blackbox`?1.19:t===`relay`?1.728:t===`scribe`?1.491:t===`keeper`||t===`tide`||t===`surveyor`?1.485:t===`warden`?1.73:t===`runner`||t===`mender`?1.494:1.592,r=t===`blackbox`?.472:t===`relay`?.29:t===`scribe`?.55:0;return N(e,Math.sin(e.yaw??0)*r,n,Math.cos(e.yaw??0)*r)}function ib(e,t,n=16/9){let r=rb(t),i=I(e.p,r),a=z(e.p,r),o=t.person,s=t.kind===`echo`||o===`blackbox`||o===`relay`||o===`scribe`,c=H((1.68-n)*1.61),l=H((1-n)*3),u=l&&!s&&o?p6(o):0,d=o===`diver`||o===`engineer`?.78:.59,f=u?V(.818,Math.max(1.32*u,d/n),l):t.kind===`echo`?1.157:.818,p=.36+H((i-.62)/2)*.881+c*.34,m=1.593+.064*H(i-1),h=.95+.239*H(1.55-i)+c*.34,g=-1/0,_;for(let n of[1,-1]){let{eye:o,ratio:d}=nb(e,tb(e.p,a,p,m,n*h)),v=s&&t.kind!==`echo`?Math.cos(z(r,o)+(t.yaw??0)-Math.PI):1,y=Math.abs(B(z(o,e.p)-e.player.yaw)),b=(e.terrain.clear(o,r,.27)?3:0)+d*2-1.2*(1-v)-.16*y+.034*n;if(b<=g)continue;g=b;let x=I(o,r),S=H(360/Math.PI*Math.atan(f/Math.max(.6,x)),24.5,65)+3*c,C=Math.tan(S*Math.PI/360)*x,w=l*(s?.31:.21),T=tb(r,a,.162*i,-C*((s?.168:.321)+w),-n*C*.219*(1-c*.806));_={eye:o,target:u?L(T,N(t,0,1.86*u-.9*C),l):T,fov:S,roll:0}}return _}function ab(e,t,n,r){if(r<=0)return t;if(r>=1)return n;let i=z(e.p,t.eye),a=z(e.p,n.eye),o=V(I(e.p,t.eye),I(e.p,n.eye),r),s=P(e.p,ge(i+B(a-i)*r),o);s.y=V(t.eye.y,n.eye.y,r);let{eye:c}=nb(e,s),l=e=>Math.atan2(e.target.y-e.eye.y,I(e.eye,e.target)),u=z(t.eye,t.target),d=z(n.eye,n.target),f=i+Math.PI+B(a-i)*r+V(B(u-i-Math.PI),B(d-a-Math.PI),r),p=V(l(t),l(n),r),m=V(F(t.eye,t.target),F(n.eye,n.target),r);return{eye:c,target:P(c,ge(f,p),m),fov:V(t.fov??55,n.fov??55,r),roll:(t.roll??0)*(1-r)}}function ob(e,t,n,r,i){let a=e.yaw??0,o=N(e,.837*Math.sin(a)-.071*Math.cos(a),.465,.837*Math.cos(a)+.071*Math.sin(a)),s=z(n,r.target),c=ge(s),l=e=>Math.atan2(e.y-n.y,(e.x-n.x)*c.x+(e.z-n.z)*c.z),u=l(t),d=u-l(o),f=Math.max(r.fov*Math.PI/360,d*1.045);return{eye:n,target:P(n,ge(s,V(l(r.target),u-.69*d,i)),F(n,r.target)),fov:V(r.fov,f*360/Math.PI,i)}}var sb=class{framed;contact;head;ratio=0;span=0;elapsed=0;lastAspect=0;handoff=20;focus;update(e,t,n,r){let i=eb(e);if(i&&(this.contact!==i||this.lastAspect!==r)&&(this.framed=ib(e,i,r),this.contact=i,this.lastAspect=r,this.head=rb(i),this.elapsed=0,this.span=.64+Math.abs(B(z(this.framed.eye,e.p)-z(n.eye,e.p)))*.168),!this.framed||!this.head)return n;this.elapsed+=t,this.handoff+=t;let a=e.player.moving>.12||e.player.charge>=0||e.player.aimed?.19:.517;if(this.ratio=e.opt.motion?H(this.ratio+(i?t/this.span:-t/a)):+!!i,!this.ratio&&!i)return this.contact=this.head=this.framed=this.focus=void 0,this.handoff=20,n;let o=this.framed,s=e.opt.motion?U((this.elapsed-this.span)/6)*.046:0,c=this.handoff,l=this.contact?.person;if(l===`scribe`&&(!e.opt.motion||e.h.contacts.scribe?.step===3)){let t=e.opt.motion?U((c-.088)/.62):1;return this.focus=N(this.head,0,-.61*t),ab(e,n,ob(this.contact,this.head,L(o.eye,this.head,s),o,t),U(this.ratio))}let u=l===`rivet`?.229:l===`warden`?.126:.108,d=e.opt.motion?U((c-.105)/.626)*(1-U((c-1.869)/.997)):0,f=N(o.target,0,-d*u);return this.focus=N(this.head,0,-d*u),ab(e,n,{...o,target:f,eye:L(o.eye,this.head,s),fov:(o.fov??55)*(1+d*.099)},U(this.ratio))}},cb=class{turn=0;step=0;weight=0;amount=0;update(e,t,n){let r=H(B(e-this.turn)*(1-Math.exp(-t*6.2)),-n*t,n*t);return this.turn=B(this.turn+r),this.step+=Math.abs(r)*3.67,this.weight+=(H(Math.abs(r)/(Math.max(t,.001)*2))-this.weight)*(1-Math.exp(-t*14)),this.amount=H(r/Math.max(t,.001),-2.6,2.6)/2.6,this.turn}foot(e){let t=this.step+e*Math.PI,n=Math.max(0,Math.sin(t))*this.weight,r=this.amount*this.weight;return{height:n*.064,x:Math.sin(t)*.021*r,z:.066*Math.cos(t)*r,yaw:.265*r*Math.cos(t)}}},lb=new A,ub=new A,db=new A,fb=new A,pb=new i,mb=new i,hb=new i,gb=new r(0,0,0,`YXZ`);function _b(e,t,n,r,i,a){if(!a)return;let o=t===0?-1:1,s=e.legs[t];if(e.hip(t,lb),pb.multiplyQuaternions(e.belt.quaternion,s.a.quaternion).invert(),mb.multiplyQuaternions(pb,e.coat.quaternion),ub.copy(n).applyQuaternion(e.coat.quaternion).add(e.coat.position).sub(lb).applyQuaternion(pb),ub.y>.391||o*ub.x>.521)return;mb.multiply(hb.setFromEuler(gb.set(r.x,r.y,r.z)));let c=H((e.state?.hit??0)*3.1),l=0,u=(e,t,n,r)=>{fb.set(e,t,n).applyQuaternion(mb).add(ub);let i=o*fb.x,a=Math.abs(fb.z),s=r+.099+.017*c-.032*U((-fb.y-.19)/.178),u=s-i-.06*H(a/.147)**2,d=U((fb.y+.581)/.131)*U((.159-fb.y)/.157);l=Math.max(l,u*d*U((s+.071-a)/.107))};u(-.051*o,.001,-.076,.019),u(0,.003,-.056,.037),u(0,-.01,-.126,.038),i||u(-.053*o,-.003,-.093,.021),i&&(u(-.01,-.091,-.07,.033),u(-.008,.02,-.164,.04),u(-.008,.027,-.229,.035)),l<=0||(db.set(o*Math.min(.207,l)*a*U(l/.012),0,0).applyQuaternion(pb.invert()).applyQuaternion(mb.copy(e.coat.quaternion).invert()),n.x+=db.x,n.y+=db.y,n.z+=db.z)}function vb(e){return e.cycle+Math.PI*(.621-e.stride)}var yb=class extends c4{gait=new _4;feet=new C4;state;pivot=new cb;attention=0;replyTime=-7;scanning=0;feed=0;latch=0;check=0;reply=`acknowledge`;decline=0;listen=0;inspect=0;aside=0;answer=0;exchange=0;identify=0;respond(e,t){this.replyTime=e,this.reply=t}weights={arm:0,barrel:0};constructor(e,t=_2){super(e,t),this.stance(0)}stance(e,t=0){this.body.position.y=1.05+Math.sin(e*2.31)*.0023,this.coat.rotation.set(-.065+.013*Math.sin(1.67*e),-.039+Math.sin(e*.55)*.028,-.023),this.look(-.046+Math.sin(e*1.12)*.019,.02*Math.sin(e*.88),.017),this.spine();for(let e=0;e<2;e++){let n=e===0?-1:1;this.leg(e,.137*n,n*.055,.098,0,.32),this.hold(e,M(n*.184,.432,0),M(n*.242,-.175+t*.042,-.081-n*.054),M(n*.55,-.21,.81),M(-1.494,-n*.23,-.06*n))}}move(e,t,n){let r=e.player;this.scanning=W(this.scanning,+(r.hold?.type===`scan`),8.2,n);let i=this.gait.sample(e,t,n),a=r.hold?.type===`exit`?r.hold.elapsed:e.over?.reason===`extract`?10:0;this.feed=W(this.feed,h0(a,.169,.77,4.8,6.326)+.476*U((a-7.69)/1.492),10,n),this.latch=W(this.latch,g0(a-5.951,.876,.21)+.66*g0(a-9.182,.696),24,n),this.check=W(this.check,h0(a,1.339,2.48,4.171,5.57)-.418*h0(a,6.214,7.31,7.631,8.625),11,n);let o=eb(e),s=o?rb(o):void 0,c=this.attention=W(this.attention,+!!o,o?9:12,n),l=t-this.replyTime;this.answer=W(this.answer,this.reply===`acknowledge`?g0(l-.047,.541,.392)*c:0,19.4,n);let u=l-.012,d=h0(u,.02,.396,1.042,1.668)*c;this.decline=W(this.decline,this.reply===`shake`?(.206*g0(u,.423,.43)-.155*g0(u-.264,.455,.42)+.044*g0(u-.617,.36,.31))*c:0,21,n),this.inspect=W(this.inspect,this.reply===`study`?d:0,8.2,n),this.listen=W(this.listen,this.reply===`tilt`?d:0,11.5,n),this.aside=W(this.aside,this.reply===`avert`?d:0,16.6,n),this.exchange=W(this.exchange,this.reply===`give`?h0(l,.057,.487,.776,1.276)*c:0,17,n),this.identify=W(this.identify,this.reply===`read`?h0(l,.034,.38,1.168,1.616)*c:0,17,n);let f=s?B(z(r.pos,s)-r.torso):0,p=this.pivot.update(f*.943,n,o?5.36:r.speed>1||r.aimed?15.9:4.65);c>.001&&(i.look=V(i.look,H(B(f-p),-1.03,1.03),c),i.pitch=V(i.pitch,s?Math.atan2(s.y-r.pos.y-1.756,Math.max(.68,I(r.pos,s))):0,c),i.read*=1-c,i.focus*=1-c,i.kick*=1-c),this.state=i;let{focus:m,brace:h,breath:g,moving:_,cycle:v,kick:y,land:b,climb:x,hit:S,forward:C,look:w,shift:T}=i,E=v-Math.PI*i.stride,D=_*(1-.48*m),O=Math.sin(E),k=.022*Math.cos(E*2+.24),A=-(.034+.009*i.sprint)*Math.cos(E*2-.268),j=V(k+.001,A-.034-.006*i.sprint,i.running),ee=i.weight*D,te=i.jump*H(.47+i.vertical*.064),ne=.017*(1-_)+(.032-.018*i.running)*ee+.014*T,re=Math.cos(vb(i)+.184)*D*C,ie=r.lift?Math.abs(r.lift.to.y-r.lift.from.y):1,ae=x&&r.lift?Math.sin((r.pos.y-Math.min(r.lift.from.y,r.lift.to.y))*Math.PI*E0(ie)/ie):0,oe=e3(1.1-r.repair)*i.repair,se=Math.max(i.load,0)-.292*Math.max(-i.load,0),ce=i.compression,le=.149*ce+.021*i.braking+.022*this.latch+.062*se+b*.188+i.stun*.081+y*.061+i.shove*.056+h*.045;this.root.position.copy(r.pos),this.root.rotation.set(0,-r.torso-p,0,`YXZ`);let ue=Math.sin(t*.656)*.0068*(1-_);this.body.position.set(ne+.042*ce-.027*i.reset-.028*this.feed+.037*i.stun*i.lateral-.034*i.shove+.021*i.prep-.013*m+ue+.028*ae*x-.043*i.mount-.024*i.lift,1.042+.0038*g+_*j-.024*m-le-.038*te-.06*x-.166*i.mount-.018*i.lift,.008+.092*i.gather*_+.026*m+.043*ce-.042*i.braking+.083*y+.021*b+.034*i.prep-.106*i.shove+.049*i.stun*i.depth+.016*i.lean-.033*i.mount+.044*x-.026*this.inspect),this.belt.rotation.set(-.041*C*_+.067*y,(.087+.052*i.running)*re-.085*i.braking-.126*m-.072*h-.13*i.prep+.285*i.shove-.114*T-.081*ae*x,.038*(1-_)+.041*ee+.036*i.side*_-.037*m-.083*ae*x);let de=-.057-(.039+.074*i.running+.138*i.sprint)*_*C-.081*i.lean-.116*m-.119*h+.076*y-.163*i.braking+.034*this.check-.061*this.latch-.122*this.inspect-.074*se-.035*i.lift-.062*this.exchange-.034*this.answer-.072*i.repair-.063*oe+.217*y-.087*i.jack+.259*S*i.depth-.101*i.stun-.181*te-.078*x-.386*i.mount-.309*b-.155*i.shove+.012*g+.096*i.pitch*m,fe=-.114*ce+.097*i.braking+.067*this.feed-.071*this.check+.082*this.aside-.046*this.listen+.123*this.decline-(.092+.079*i.running)*re-.041*O*_-.077*(1-_)+.142*m-.095*i.lift-.022*i.load-w*(.303+.241*m)-T*.122+i.prep*.34-i.shove*.61+.165*S*i.lateral+.079*i.stun*i.depth-.12*i.read+.162*i.repair-.084*oe+.112*ae*x;this.coat.rotation.set(de,fe,-.024+.047*ce-.047*this.listen+.024*ee-.093*y-.081*i.side*_-.116*T-.251*S*i.lateral+.095*i.shove+.039*x*ae,`YXZ`),i.vault&&b0(this,i.vault),this.spine();let M=H(this.decline+.412*this.aside-.219*this.listen-w-fe*.91+ue*2,-.94,.94);if(this.look(H(-.019+.186*this.check-.072*this.latch-.091*this.aside-.164*this.inspect-.148*this.answer-.059*this.exchange-.107*this.identify-de*.79+i.pitch*(.58+.23*m)-.25*i.jack-.146*i.read+.171*x+.162*i.rise-.059*i.load-.087*b-.184*S*i.depth-.092*i.stun-.26*i.repair+.086*oe,-.645,.693),M-.344*this.check+.123*i.repair,.02+.035*this.check-.159*this.listen+.038*this.aside+.034*T+.112*S*i.lateral+.014*g-.031*i.weight*_),i.vault){let{gaze:e,roll:t,yaw:n,load:r}=i.vault;this.look(V(-.05-de*.76,e,r),V(M,-n*.73,r),V(.024,-.71*t,r))}if(this.feet.place(this,e,i,n),this.pivot.weight>.002&&i.moving<.001&&!r.lift&&r.ground)for(let e=0;e<2;e++){let t=this.pivot.foot(e),n=e===0?-1:1;this.leg(e,n*l4+t.x,n*(.098*this.feet.stagger+.013*n)+t.z,.099+t.height,-t.height*3,.062,-n*.101+t.yaw)}this.armsInMotion(e,i,n),this.followThrough(i,n)}tabVelocity=[new E,new E];followThrough(e,t){let n=Math.min(.1,t),r=Math.ceil(n*95);for(let[i,a]of this.tabs.entries()){let o=this.tabVelocity[i],s=i===0?-1:1,c=e.moving*Math.sin(e.cycle-.574),l=(i===0?.288+.298*c+.41*e.climb:-.257-.49*e.moving+.181*c)+s*(e.lean*.37+e.kick*.46+e.land*.48)+.1*e.jump,u=s*(.157+.067*e.moving-.073*c)-e.shift*.67-e.side*.245*e.moving;if(t>.109)a.rotation.set(l,0,u),o.set(0,0);else for(let e=0;e<r;e++){let e=n/r;o.x+=((l-a.rotation.x)*191-14.3*o.x)*e,o.y+=((u-a.rotation.z)*158-12.8*o.y)*e,a.rotation.x+=o.x*e,a.rotation.z+=o.y*e}}}armsInMotion(e,t,n){let{moving:a,sprint:o,breath:s,focus:c,climb:l,jump:u,land:d,brace:f,shove:p,read:m,repair:h,jack:g}=t,_=e.player,v=e.stage===`dock`,y=_.lift&&!_.lift.mechanical?_.lift:void 0,b=y?y.span-y.time:0,x=y?Math.min(.422,y.approach)-.228:0,S=v||!!y&&y.time>=.173+x&&b>.123,C=y?Math.max(h0(y.time,0,.143+x,.198+x,.391+x),h0(b,0,.094,.149,.335)):0,w=M(o4.reach,o4.clavicle),T=B(_.yaw-_.torso),E=new i().setFromEuler(new r(t.pitch,-T,0,`YXZ`)),D=this.coat.quaternion.clone().invert(),O=E.premultiply(D),k=new A(0,0,-(.562+.023*f-.161*t.hand-.037*t.kick-.021*t.compression)).applyQuaternion(O);k.y+=.046*t.hand-.038*t.braking;let j=new A(.149,.468+.109*c-.016*d,-.028).add(k),ee=new r().setFromQuaternion(O,`YXZ`);this.weights.arm=W(this.weights.arm,c,34,n),this.weights.barrel=W(this.weights.barrel,a*(.528+.472*t.running),11,n);let te=vb(t);for(let n=0;n<2;n++){let f=n===0?-1:1,y=(Math.cos(te)*.936+.064*Math.sin(te*2+.121))*f*t.forward,b=this.weights.barrel,x=a*(.733+.267*t.running)*(f<0||v?1:.43),T=H(-y*.5+.5),E=1-b,k=M(f*(.233+.042*b+.029*t.side*f-(f<0||v?.048:.019)*b*T),-.184+.004*s+E*(f>0?.086:.074),-.069+.033*f-E*(f>0?.077:.064));k.z+=y*(.315+.059*o)*x-.077*b,k.y+=(.037+.173*T+.119*o)*x,f>0&&v&&(k.x+=.046+.017*b,k.z-=.044),f>0&&!v&&(k.x+=.016-.012*b,k.z-=.069+.041*b,k.y+=.006+b*.17),t.gather>0&&(k.z=V(k.z,Math.max(-.036,k.z),t.gather));let ne=M(.069-.488*y*x+.164*b,-f*.152,f*(.022+y*.101*x)),re=M(f*(.094+.186*b),-.163-.319*b,.97),ie=(e,t,n)=>{k.x=V(k.x,e.x,n),k.y=V(k.y,e.y,n),k.z=V(k.z,e.z,n),ne.x+=B(t.x-ne.x)*n,ne.y+=B(t.y-ne.y)*n,ne.z+=B(t.z-ne.z)*n},ae=H(.48+t.vertical*.065);if(k.x-=t.lateral*t.hit*.054,k.x+=f*(.071*t.hit+.03*t.stun),k.z-=t.depth*t.hit*.107,ie(M(f*(.382-.06*ae),.111+ae*(f>0?.051:.224),f>0?-.314:-.106),M(.322,-f*.27,f*.29),u*(1-c)),d>.001&&ie(M(f*.361,.034,-.326),M(.331,-f*.244,f*.243),d*.786*(1-c)),f<0){ie(M(-.127,.187,-.544),M(1.164,-.271,-.239),this.exchange),ie(M(-.169,.416,-.332),M(1.287,-.223,-.474),this.identify),ie(M(-.164,.458,-.367),M(1.312,-.18,-.516),m);let e=U(t.trace);ie(M(-.171-.147*this.scanning+.029*e-.139*this.feed,.253+.021*s+.216*e+.164*this.feed-.068*this.latch,-.514+.044*e+.071*this.feed+.042*this.latch),M(1.495-.158*e-.209*this.feed,-.256+.069*e+.211*this.feed,-.231-.174*e+.194*this.feed),g),ie(M(-.233,.217,-.287),M(.218,.058,-.181),t.prep),ie(M(-.29,.342,-.635),M(1.457,.533,-.267),p),re.y-=.84*(m+g+p+h)}else ie(M(.238,-.064,.113),M(-.358,-.096,.163),g),ie(M(.246,.183,-.268),M(.295,-.411,.193),t.prep+p*.617);ne.x+=f>0&&!v?-1.457+.673*b:-1.454;let oe=(f<0?V(this.weights.arm,c,U((c-.51)/.49)):c)*(1-H(t.prep+p))*(f<0?1-h:1);if(oe>.001){let e=j.clone();f<0&&e.add(new A(-.057,-.028,-.031).applyQuaternion(O)),ie(e,M(ee.x+.229*t.hand-.056*t.braking+(f>0?0:.091),ee.y+(f>0?0:-.456),ee.z+(f>0?.096*t.kick:-.323)),oe),re.z-=.68*oe,re.y-=.769*oe,f<0&&(re.x-=.22*oe)}if(n===0&&h>0){let e=n3(1.1-_.repair);ie(e.wrist,e.angles,h),re.x-=1.17*h}t.lift>.001&&(f<0?(ie(M(-.129,.211-.035*t.load,-.225),M(-.82,-.191,-.93),t.lift),re.y-=.462*t.lift,re.x-=.135*t.lift):(k.y+=.039*t.lift-.017*t.load,k.z-=.066*t.lift+.023*t.load,ne.x+=.104*t.lift-.077*t.load));let se=l;if(_.lift&&!_.lift.mechanical&&(l||t.mount)){let n=w4(e,f,!0),a=new A(n.x,n.y,n.z).sub(this.body.position).sub(this.coat.position).applyQuaternion(D),o=new i().setFromEuler(new r(n.pitch-1.485,-f*.15,f*.035,`YXZ`)),s=new r().setFromQuaternion(o.premultiply(D),`YXZ`),c=U((t.climbPhase-.021)/.103),u=U((t.climbPhase-(f<0?.509:.163))/(f<0?.306:.344));se=(1-u)*Math.max(l,c),ie(a,M(s.x,s.y,s.z),se),k.z-=.092*Math.sin(Math.PI*se)*(1-t.mount);let d=Math.sin(u*Math.PI);k.x+=f*.047*d,k.z-=.081*d,re.y-=.62*se}if(t.vault){let{at:e,rot:r,k:i}=T0(this,t.vault,n);ie(e,r,i),re.x+=f*(f<0?1.18:.72)*i;let a=Math.sin(i*Math.PI);if(f<0){let e=new A(-.058,.194,.024).applyQuaternion(D);k.x+=e.x*a,k.y+=e.y*a,k.z+=e.z*a}else k.y+=.132*a}if(f>0&&C&&this.catch){let e=this.catch,t=this.coat.worldToLocal(e.getWorldPosition(new A)),n=this.coat.getWorldQuaternion(new i).invert().multiply(e.getWorldQuaternion(new i)),a=new r().setFromQuaternion(n,`YXZ`);ie(t,M(a.x,a.y,a.z),C);let o=Math.sin(Math.PI*C);k.x+=.062*o,k.z-=.086*o*l,re.x+=.29*C}let ce=Math.max(oe,f>0?C:0,t.vault?.load??0,se,h);_b(this,n,k,ne,f>0&&!S,1-U((ce-.24)/.69)),this.hold(n,M(w.x*f,w.y,0),k,re,ne);let le=this.fingers[n];if(le){let e=H(Math.max(f<0?oe:S?C:1,se,h,p,t.lift*.817)),n=f<0&&t.vault?t.vault.palm:0,r=(1-e)*(.57+.034*s);le.index.rotation.set(-.09,-f*V(r+.158*(1-oe)+.114*m,.138,n)+.106*t.hand,0),le.grip.rotation.set(-.055,-f*V(r+.047-.08*t.hand,.207,n),0),le.thumb.rotation.set(.06,f*(.076+.22*r)+.77*n,-f*(.47*n-.038));let i=f<0&&t.vault?h0(t.vault.u,.147,.306,.589,.824):0;for(let[e,[t,n]]of le.hinges.entries())t.rotation.y=-f*(e===0?.796:1.212)*i,n.rotation.y=-f*(e===0?1.272:.922)*i}}if(this.scanner&&(this.scanner.visible=!t.vault&&(m>.28||g>.4)),this.cell&&(this.cell.visible=h>.89&&_.repair<.949&&_.repair>.125),this.pistol&&this.slide){this.pistol.rotation.set(.012*t.hand,.011*(1-c),0);let e=S?this.catch:this.arms[1].c;this.pistol.parent!==e&&e.add(this.pistol),this.slide.position.z=t.barrel*.092}}},bb=[25,26,27],xb=e=>bb.filter(t=>e.h.traces.includes(t)).length,Sb=e=>e.id===`mail-eye`?13.44:1.6,Cb=e=>N(e,0,Sb(e)),wb=(e,t)=>e.layout.sites.find(e=>e.id===t),Tb=e=>e?.id.startsWith(`mail-base-`)??!1,Eb=e=>e===`call-seven`||e===`send-seven`,e8=(e,t,n)=>{let r=B(z(e.p,t)-e.player.yaw),i=Math.atan2(t.y-e.p.y-1.64,I(e.p,t));return Math.abs(r)<n&&Math.abs(e.player.pitch-i)<n},t8=e=>e.terrain.unlocked;function n8(e,t,n){t8(e).has(t)||(t8(e).add(t),e.burst(`spark`,n,.44),e.sound(`door`,n,.87),e.sound(`confirm`,e.p,.56))}function r8(e,t){let{s:n}=e;if(Tb(t)){let r=Cb(ac(e.layout,`mail-eye`));if(t8(e).has(`mail-bearing`)){e.note(`分拣台已接通 · 向北乘吊篮`,`chime`,4,{icon:`check`,label:`分拣台`,then:`lift`});return}if(!e8(e,r,.334)||!e.terrain.clear(N(e.p,0,1.71),r)){e.note(`收讯灯 · 朝向 `+_e(he(z(e.p,r)),3)+`° 再聚焦`,`quiet`,4,{icon:`eye`,then:`focus`,value:_e(he(z(e.p,r)),3)+`°`});return}G(n.track.solved,t.id),e.sound(`scan`,r,.41),n.track.solved.includes(`mail-base-0`)&&n.track.solved.includes(`mail-base-1`)?(n8(e,`mail-bearing`,M(96,15,-24)),e.note(`两束信号重合 · 远端吊篮已接通`,`chime`,5.2,{icon:`station`,then:`lift`,value:`2 / 2`})):e.note(`测距 1 / 2 · 去另一座台对准同一盏灯`,`chime`,6,{icon:`station`,then:`focus`,value:`1 / 2`});return}let r=e.layout.sites.find(e=>e.id===`mail-reader`);if(!r)return;let i=Cb(r);if(t8(e).has(`mail-bore`)||F(e.p,i)>18||e.p.z<-57.67||!e8(e,i,.64))return;if(!ti(e.terrain.walls.damage.practice)){e.note(`读码头在隔板后 · 先打出穿孔`,`quiet`,4,{icon:`wall`,then:`pierce`});return}let a=N(e.p,.57*Math.cos(e.player.yaw),1.74,.57*Math.sin(e.player.yaw));for(let t of[0,-.63,.63])for(let r of[0,-.64,.64])if(e.terrain.clear(a,N(i,t,r))){n8(e,`mail-bore`,M(8.9,7,-50)),n.postAt=e.now,G(n.track.investigated,`mail-reader`),e.note(`退件正在传送 · 东侧检票廊开启`,`chime`,6,{icon:`letter`,then:`lift`,label:`退件`});return}e.note(`信号被隔板遮住 · 换个角度对准孔内`,`quiet`,5,{icon:`wall`,then:`eye`})}function i8(e){let{s:t}=e;if(t.postAt!==void 0&&e.now>=t.postAt+6.75&&(delete t.postAt,e.sound(`pickup`,ac(e.layout,`packet`),.8),e.p.x>28&&Math.abs(e.p.z+50)<11&&e.note(`退件已到站`,`chime`,3,{icon:`letter`,label:`退件已到站`,then:`hand`})),e.player.lift||!e.player.ground)return;let n=e.layout.nodes.find(t=>Math.abs(t.y-e.p.y)<.14&&I(t,e.p)<Math.min(t.w,t.d)*.42);n&&(t.lastLanding=n.id,n.id>4&&G(t.used,`office-`+n.id)&&e.note(n.name,`quiet`,2.8)),e.p.z<-12&&e.p.z>-21&&Math.abs(e.p.x)<6&&e.once(`post-start`,`右侧测距台有一封退件`,{icon:`station`,then:`letter`,label:`退件`}),e.p.z<-47&&e.p.z>-56&&e.p.x>2.6&&!t8(e).has(`mail-bore`)&&e.once(`post-right`,`隔板后有一枚读码头`,{icon:`wall`,then:`eye`,label:`读码头`}),e.p.z<-135&&xb(e)===3&&!e.h.traces.includes(28)&&e.once(`post-last`,`归档井右侧 · 签收迟到的回信`,{icon:`letter`,then:`reply`,value:`3 / 3`})}function a8(e,t){if(e.player.ground){if(Eb(t.id)){if(e.terrain.raised.has(`post-7`))return;if(t.id===`call-seven`){if(!e.s.bandwidth){e.note(`没有构造带宽 · 南侧低压回廊有梯子`,`quiet`,6,{icon:`power`,then:`climb`,value:`× 0`});return}e.s.bandwidth--}e.terrain.raised.add(`post-7`),e.sound(`door`,t),e.note(`七号货梯开始运行`,`chime`,4,{icon:`lift`,label:`七号货梯`,then:`check`})}else t.id===`packet`&&(!t8(e).has(`mail-bore`)||e.s.postAt!==void 0)?e.note(t8(e).has(`mail-bore`)?`退件正在途中`:`隔板后的读码头仍未接通`,`quiet`,4,t8(e).has(`mail-bore`)?{icon:`letter`,then:`wait`}:{icon:`lock`,label:`读码头`,then:`pierce`}):t.id===`address`&&!t8(e).has(`mail-bearing`)?e.note(`需要两座测距台的读数`,`quiet`,4,{icon:`station`,value:`× 2`}):t.id===`return-address`&&xb(e)<3?e.note([`测距台 · 等待两道信号`,`施工面 · 隔板后的读码头`,`冷库西侧 · 七号货梯`][bb.findIndex(t=>!e.h.traces.includes(t))],`quiet`,6,{icon:`letter`,then:e.h.traces.includes(25)?e.h.traces.includes(26)?`lift`:`wall`:`station`,value:xb(e)+` / 3`}):t.value!==void 0&&(G(e.h.traces,t.value),e.sound(`confirm`,t,.72),e.open({type:`examine`,site:t}))}}function o8(e){e.stage===`lesson`&&e.screen?.site?.id===`return-address`&&e.h.traces.includes(28)&&G(e.h.heard,`lamp-left-on`)&&(wn(e.h,`三十七年的回信`,`回邮灯已接通。七层十四室将只亮一盏床头灯。`),e.sound(`door`,e.p,.45),e.note(`回邮灯已接通 · 七层十四室`,`chime`,5,{icon:`letter`,then:`coil`,value:`07 / 14`}))}function s8(e){let{x:t,y:n,z:r}=e.p;if(t>10&&r>-39&&r<-6){if(!t8(e).has(`mail-bearing`)){let n=e.s.track.solved;if(!n.includes(`mail-base-0`)&&t>53&&n.includes(`mail-base-1`))return`回到近端测距台 · 对准同一盏灯聚焦`;if(n.includes(`mail-base-0`)&&t<88)return`沿桥到远端测距台 · 再次聚焦`;let r=wb(e,`mail-eye`);return`在测距台向 `+_e(he(z(e.p,r)),3)+`° 长按 Q 聚焦`}return e.h.traces.includes(25)?`沿原桥返回 · 前往闭锁核心`:`从远端台向北 · 乘吊篮到分拣台`}if(t>13&&r<=-39)return t>82?e.h.traces.includes(25)?`沿原路乘吊篮回到桥面`:n>24?`读取分拣台的退件章`:`到高塔尽头乘吊篮`:e.h.traces.includes(26)?`原路返回施工面`:`沿气动管线取回退件`;if(t>3.42&&r<-46&&r>-57.8&&!t8(e).has(`mail-bore`))return ti(e.terrain.walls.damage.practice)?`对准孔内读码头 · 长按 Q 聚焦`:`隔板后有信号 · 蓄压穿射中心`;if(t<-12&&r<-62)return n>28?e.h.traces.includes(27)?`沿高桥向东 · 从上层接通货梯`:`沿高桥到值班室 · 桌上有本簿子`:t<-39?`走到低压回廊尽头 · 爬上投递竖井`:e.h.traces.includes(27)?`沿桥向东回到保育冷库`:e.terrain.raised.has(`post-7`)?`乘七号货梯到上层`:e.s.bandwidth?`接通七号货梯或沿低压回廊攀爬`:`沿南侧低压回廊攀爬`}function c8(e,t){return e.kind===`solve`&&(e.value===-1||t.solves.includes(e.id))}function l8(e,t){let n=[],r=t.id+`@`,i=Math.PI/(e.h.selected.includes(`survey`)?18:12);for(let a of e.s.track.solved){if(!a.startsWith(r))continue;let o=a.slice(r.length),s=e.layout.sites.find(e=>e.id===o);if(!s||!c8(s,t)||n.some(e=>e.source===s))continue;let c=Math.round(z(s,t)/i)*i;n.push({source:s,yaw:c,half:i*.5+Math.PI/360})}return n}function u8(e){return e.some((t,n)=>e.some((e,r)=>n<r&&Math.abs(Math.sin(t.yaw-e.yaw))>Math.sin(t.half+e.half)))}function d8(e,t,n,r){return[M(e,0,t),M(e+n,0,t),M(e+n,0,t+r),M(e,0,t+r)]}function f8(e,t){let n=e;for(let{source:e,yaw:r,half:i}of t)for(let t of[-1,1]){if(!n.length)return n;let a=r+t*i,o=-t*Math.cos(a),s=-t*Math.sin(a),c=t=>o*(t.x-e.x)+s*(t.z-e.z),l=[],u=n.at(-1),d=c(u);for(let e of n){let t=c(e);d>=0!=t>=0&&l.push(L(u,e,d/(d-t))),t>=0&&l.push(e),u=e,d=t}n=l}return n}function p8(e){let t=new Set(e.s.track.solved.filter(e=>e.includes(`@`)).map(e=>e.split(`@`)[1]));return e.layout.sites.filter(e=>e.kind===`solve`&&t.has(e.id))}function m8(e){let t=p8(e);if(t.length<2)return!1;let n=t.map(e=>e.y);return Math.max(...n)-Math.min(...n)>1}var h8=(e,t,n,r)=>({id:e,verb:t,line:n,ledger:r}),g8=(e,t)=>e.s.track.hits.includes(t),_8=e=>g8(e,`relay-0`)||g8(e,`power-0`),v8=e=>[`power-0`,`relay-0`,`spawner-0`].some(t=>e.s.track.found.includes(t)),y8=(e,t)=>e.s.used.includes(t);function b8(e){return v8(e)?_8(e)?e.s.task.includes(`backup`)?`bypass`:`dry`:g8(e,`spawner-0`)?`stall`:``:``}var x8=[{title:`断潮`,intro:`借电的，还是收电费的？把枪口挪开。网里有五颗心在跳。`,request:`闸口那台造换塔和我们的泵共用一根线。先扫一眼，再决定拆什么。泵停了，我们就得走。`,hint:`断塔能换几分钟。要断中继，记得先穿开薄板，给滤水机换条线。`,close:`水声停下来的时候，谁都不敢说话。你们上头，还讲不讲还电？`,slots:[`spawner-0`,`relay-0`,`power-0`,`backup-0`,`feed-0`],decide:b8,outcomes:[h8(`stay`,`把绝缘杆插回岸上`,`再织一张网。今天从漏电最多的地方下手。`,`网还在。渔师决定守住旧供电潮道。`),h8(`dock`,`递出泊位通行码`,`老的留下看一夜潮。让年轻的先走，我来断后。`,`断潮营拆下五根绝缘杆，在零号泊位支起一张网。`),h8(`refused`,`让他们自己决定`,`那就掷一只垫圈。竖着才算留下。`,`垫圈滚进了水里。`)]},{title:`熄灯以前`,intro:`小点声。底下的门一亮，就有人下来。`,request:`去供电夹层看看造换塔和中继。断一个，够我搬床。两个都断，泵也会停。`,hint:`扫过中继才看得懂缆束。别忘了，塔停了一分钟，就有东西来修。`,close:`床搬完了。现在轮到我这盏灯了。`,slots:[`spawner-0`,`relay-0`,`power-0`],decide:b8,outcomes:[h8(`light`,`留下最后一只灯泡`,`我把它挂在门外。找床的人到这里就认得了。`,`最后一间病室的门牌仍亮着。`),h8(`dark`,`拧下灯泡`,`很好。今晚楼下第一回不用闭眼睡觉。`,`执事在黑暗中记下了四张空床。`)]},{title:`水尺`,intro:`我听见水在往上走。你能看见上面吗？`,request:`两台测绘仪。请从不同高度读两次。这里的水尺永远指着昨天。`,hint:`站近仪器聚焦。远基线和横向基线都能用。`,close:`两个读数相差三层。海没有退，是我们沉下去了。`,slots:[`baseline`,`baseline-2`],decide:e=>m8(e)?`pair`:``,outcomes:[h8(`ink`,`在水尺上刻下今天`,`等到它没过这道印，我就上岸。`,`一条新水线压住了旧读数。`),h8(`float`,`松开浮标`,`你看，还没到顶。再潜一次。`,`一只浮标漂进没有水的楼层。`)]},{title:`借来的肺`,intro:`我的呼吸声，听起来像你的脚步。怪吧。`,request:`中转电台还能录音。替我带一口气过去。别替我签名字。`,hint:`找还亮着的中转电台，把那口气放进去。别接入候选样本。`,close:`电台回了两口气。那边也有人在等。`,slots:[`radio`],decide:e=>y8(e,`relay-message`)?`sent`:``,outcomes:[h8(`answer`,`把回声还给他`,`离得不远。我能听出他换了根管子。`,`拾荒者把两段呼吸放在一起。`),h8(`mute`,`按下静音`,`别急着关死。留一点电给下一个人。`,`电台留下了一段空白。`)]},{title:`不是给我的信`,intro:`这个信箱是焊死的。寄信的人已经在墙里面了。`,request:`裂口里掉出一封信。把它送进中转电台。读不读，随你。`,hint:`先在这层的裂信箱取信，再去电台。信封上的观测窗还能用。`,close:`收件人问，写信的人还在修桥吗？`,slots:[`letter`,`radio`],decide:e=>y8(e,`relay-letter`)?y8(e,`read-letter`)?`read`:`closed`:``,outcomes:[h8(`tell`,`告诉她落款日期`,`那年桥还没合拢。她应该知道了。`,`收件人烧掉了最后半张信纸。`),h8(`leave`,`原样交出回执`,`信送到了。铁丝给你，邮票留给我。`,`回执上出现了第二个指印。`)]},{title:`浇筑期`,intro:`吊钩一天比一天低。下面的家还没搬空。`,request:`去一处施工面看着它合拢。要是等不及，打断接头也行。`,hint:`施工开始前有警报。离开落点，留在能看清吊臂的地方。`,close:`最后一趟吊篮已经空了。我要把吊钩留在哪儿？`,slots:[`front-0`],decide:e=>e.s.task.includes(`build`)?`built`:``,outcomes:[h8(`up`,`拉起吊钩`,`楼下的人抬头就看得见它。`,`沉重的吊钩成了路标。`),h8(`down`,`把吊篮放到底`,`还有一位。抱着一把椅子，非让椅子先进来。`,`吊篮比报表多跑了一趟。`)]},{title:`第三扇窗`,intro:`我管六百扇窗。第三扇从不回报天气。`,request:`找到一处真实的样本。接入以后别急着归档，回来告诉我外面怎样了。`,hint:`深扫能读出真假。来回这一趟，序列还在你身上。`,close:`里面有呼吸。允许我把第三扇窗也打开吗？`,slots:[`sample`],decide:e=>e.s.buffered?`breath`:``,outcomes:[h8(`shut`,`拉下遮光板`,`我改成夜班。呼吸声会小一点。`,`窗口的灯光不再外泄。`),h8(`open`,`打开窗扣`,`室外温度，第一次收到。和室内一样。`,`测温记录断了几百年后继续写入。`)]},{title:`过桥的人`,intro:`脚底的铁片会响。巡猎者认得这种脚步。`,request:`看它从上面过去。等它俯身停靠，或者打断那边的监视塔，我就能带孩子走。`,hint:`过境时，望向它的腹部扫描。错过了，就去打掉一座监视塔。`,close:`大家都过去了。最后一双鞋还在这儿。`,slots:[`route`,`tower-0`],decide:e=>y8(e,`witnessed`)?`pass`:e.s.task.includes(`tower`)?`blind`:``,outcomes:[h8(`keep`,`把鞋放在桥头`,`留下也好。等他回来，还认得这里。`,`鞋底朝天，挡住了桥头的警示灯。`),h8(`tie`,`把鞋带系在她腰上`,`他长得快。下次见面，也许穿不上了。`,`没有脚步，铁片却一直在响。`)]},{title:`墙后的声音`,intro:`有人隔着墙学我说话。每一句，都慢七秒。`,request:`去检查盲文库旁的刻声板。扫它的供电，再打一个孔看看。我不敢给它开门。`,hint:`墙面有一只旧听筒。隔板后面还有温度，找一找热源。`,close:`七秒到了。你现在听到的是我，还是它？`,slots:[`voice-wall`,`voice-port`],decide:e=>y8(e,`voice-data`)?`loop`:``,outcomes:[h8(`loop`,`把两条声道接在一起`,`……有人隔着墙学我说话。有人隔着墙学我说话。`,`两条声道以七秒的间隔轮流值守。`),h8(`end`,`断开回放`,`我第一次听清了自己的风扇。`,`最后一句话没有传回来。`)]},{title:`空白签名`,intro:`寄件人缺失。请交付一段有误的记录。`,request:`给它一份诱饵的深扫结果，或用两份现场痕迹证明记录有误。`,hint:`靠近样本周围的微小痕迹进行扫描。记录留在你手里。`,close:`错误已核实。是否连同发现错误的人一并删除？`,slots:[`sample`,`clue`],decide:e=>e.s.task.includes(`decoy`)?`false`:e.s.track.investigated.length>=2?`double`:``,outcomes:[h8(`name`,`保留署名`,`递送成功。下次见面，将称呼你为故障。`,`信箱给一个错误留下了名字。`),h8(`blank`,`抹去署名`,`无此人。收件人已转移。`,`记录通过了没有签名的审查。`)]},{title:`脱壳`,intro:`它们给蜕下来的东西也装了眼睛。`,request:`让孵化舱停转。或者去壳里的死区，把信号带回来。`,hint:`宽扫能显出孵化舱。另一条路在断网壳里，进去以后再扫。`,close:`里面只有一件小衣服。是我给它穿上的。`,slots:[`nest`,`shadow-0`],decide:e=>e.s.task.includes(`nest`)?`nest`:e.s.task.includes(`shadow`)?`shell`:``,outcomes:[h8(`coat`,`把衣服叠好`,`衣领往里折。它怕痒。`,`一件脱下的衣服被晾在炉边。`),h8(`hide`,`合上舱门`,`走吧。别让它看见我们。`,`舱门内的眼睛又亮了一次。`)]},{title:`晚钟`,intro:`钟不走了。还有一小群困在里面。`,request:`拆一座中继，或者用测绘仪找到两条不同的基线。我去叫它们回来。`,hint:`正面有盾。断电、绕到背后，或者不碰中继，带两份基线回来。`,close:`回来两群。另一群的声音我没听过。`,slots:[`relay-0`,`baseline`,`baseline-2`],decide:e=>e.s.task.includes(`relay`)?`cut`:p8(e).length>=2?`pair`:``,outcomes:[h8(`both`,`把两只巢并到一起`,`谁先停下来，谁就能听见另一只心跳。`,`两只蜂巢在井壁上交换热量。`),h8(`one`,`只打开熟悉的那只`,`我得学会记住新的声音。再给我一点时间。`,`陌生的蜂群在门外过冬。`)]}],S8={bypass:`滤水机已改接。闸口断电，渔场仍有水。`,dry:`中继已断，滤水机停转。天亮前得走。`,stall:`造换塔停机。水泵还在工作，当心回收体。`,pair:`两份测绘记录已写入。`,sent:`那一口气已经寄出。`,read:`信已读。封口重新粘合。`,closed:`信已寄出，封蜡完整。`,built:`吊臂已挪开。`,breath:`样本仍在缓冲中。`,pass:`巨影已经越过桥。`,blind:`桥上的眼睛熄灭了。`,loop:`已录下刻声板的回放。`,false:`记录了一个伪造序列。`,double:`两处现场痕迹已记录。`,nest:`孵化舱失去心跳。`,shell:`取回一份断网壳读数。`,cut:`中继已经断开。`};function C8(e,t){let n=e.layout.sites.find(e=>e.id===`contact`);return!e.over&&dt(e.stage)&&e.layout.story===t&&n!==e.vacant&&n?.value===t&&n.person===pc[t]&&F(e.p,n)<2.9&&!(t===0&&y8(e,`camp-fled`))}function w8(e,t){if(C8(e,t))return e.h.stories[t]??(e.h.stories[t]={status:`heard`,epoch:e.h.runs})}function T8(e,t){let n=w8(e,t);if(!n||n.status!==`heard`||n.epoch!==e.h.runs)return!1;n.status=`undertaken`;let r=x8[t];return wn(e.h,r.title,r.request),e.sound(`quest-accept`),E8(e),!0}function E8(e){let t=e.layout.story;if(t===void 0||!dt(e.stage))return;let n=e.h.stories[t];if(!n||n.epoch!==e.h.runs||n.status===`heard`||n.status===`missed`||n.status===`settled`&&(t!==0||n.verdict!==`stay`||n.route!==`stall`))return;let r=x8[t],i=r.decide(e);if(i&&n.route!==i){if(i===`bypass`&&t===0){let t=e.s.net[0];t.mute=Math.max(t.mute,75),e.note(`滤水机改接成功 · 闸口静默 75 秒`,`chime`,4,{icon:`pump`,label:`备用联接`,value:`75 s`,then:`check`})}if(n.status===`settled`){if(i!==`dry`){n.route=i;return}n.route=i,n.verdict=`dock`;let t=En(e.h,`fisher`);t.step=2,t.choice=`dock`,wn(e.h,r.title,`送走潮头以后，你切断了最后一条线。老渔工带着年轻人去了泊位。`),e.note(`水泵停转 · 断潮营被迫迁走`,`alert`,6,{icon:`pump`,label:`断潮营撤离`,then:`exit`})}else n.status=`ready`,n.route=i,wn(e.h,r.title+` · `+_t[pc[t]][0],S8[i]),e.sound(`quest-update`),e.note(r.title+` · 回去找`+_t[pc[t]][0],`chime`,5,{icon:`check`,label:_t[pc[t]][0],then:`reply`})}}function ex(e,t){return x8[e].outcomes.filter(n=>(e!==0||t.route!==`dry`||n.id!==`stay`)&&(e!==4||t.route!==`closed`||n.id!==`tell`))}function tx(e,t,n){if(!C8(e,t))return!1;E8(e);let r=e.h,i=r.stories[t];if(!i||i.status!==`ready`||i.epoch!==r.runs||!i.route)return!1;let a=ex(t,i).find(e=>e.id===n);if(!a)return!1;let o=En(r,pc[t]);if(o.step=2,o.choice=n,i.status=`settled`,i.verdict=n,t===0){if(n===`dock`||n===`stay`){let e=En(r,`fisher`);e.step=2,e.choice=n}else i.status=`missed`}return wn(r,x8[t].title+` · `+a.verb,a.ledger),e.sound(`quest-complete`),!0}function nx(e,t){let n=w8(e,t);return!n||n.status!==`heard`?!1:(n.status=`missed`,wn(e.h,x8[t].title,`没有答应这件事。`),!0)}var rx=[`那架滤尘者每晚绕回来踩网。有人往它肩上钉了两枚控制节。要是路过，替我把它们钉回那人身上。`,`灯一闪一闪的那个，叫牧潮。蓄压打掉信标，等它回头。先断两肩，再用禁压打胸口。`,`它绕开了网。还送回来一大堆生锈的东西，里面有我的靴子。`,`再看见它，别开枪。那只靴子我还想找回来。`];function ix(e,t){let n=e.h;return e.over||e.stage===`deep`||(t===`tide`||t===`fisher`)&&y8(e,`camp-fled`)||t!==`tide`&&t!==`keeper`&&t!==`fisher`||!e.layout.sites.some(n=>n.person===t&&F(n,e.p)<2.9)?!1:n.tideStep===0&&t===`tide`?(n.tideStep=1,e.sound(`quest-accept`),wn(n,`逆潮`,rx[1]),!0):n.tideStep===2&&n.tideSettled?(n.tideStep=3,e.sound(`quest-complete`),wn(n,`逆潮 · 一只靴子`,rx[2]),n.repairs<2?n.repairs++:Cn(n,1),e.stage===`dock`&&e.store(`base`),!0):!1}var X=(e,t,n)=>({icon:e,label:t,count:n}),ax=(e,t,n,r)=>({icon:e,label:t,ids:n,tool:r}),ox={keeper:[`tenements`,`waterworks`],scribe:[`tenements`,`waterworks`],rivet:[`kiln`,`spine`],warden:[`vault`,`rookery`]},sx=e=>`resident-`+e,cx=e=>`story-${e}`;function lx(e,t){let n=e.terrain.walls.damage[t];return!!n&&ti(n)}var ux=X(`speaker`,`接洽`),dx=X(`reply`,`交还`),fx=X(`record`,`现场记录`),px=X(`coil`,`灯芯库`),mx=X(`alloy`,`活性合金`),hx=X(`pierce`,`穿孔`),gx=X(`ledger`,`拓本`),_x=X(`uplink`,`上行缆`),vx=X(`actuator`,`执行器`),yx=X(`scan`,`扫描`),bx=X(`sample`,`深扫`),xx=X(`lift`,`零号泊位`),Sx=X(`voice`,`录音`),Cx={keeper:`lamp-door`,warden:`uplink-shroud`},wx={keeper:px,rivet:mx,scribe:gx,warden:_x},Tx=[`offered`,`active`,`return`,`settled`];function Ex(e,t){let{h:n,stage:r}=e,i=n.contacts[t],a=Tx[i?.step??0],o=dl[t],s=Cx[t],c=t===`rivet`&&n.heard.includes(`actuator`),l=c?vx:wx[t],u=!!s&&!lx(e,s),d=a===`return`||a===`settled`,f=[];d?a===`return`&&(r===`dock`&&hl(n,t)?f.push(ax(`reply`,`交还`,[t],`hand`)):dt(r)&&e.s.buffered&&f.push(ax(`archive`,`归档井`,[`exit-*`],`tray`))):(dt(r)&&ox[t].includes(r)&&(u?f.push(ax(`wall`,`检修板`,[s,o.item],`pierce`)):f.push(ax(l.icon,l.label,[o.item],`hand`))),t===`rivet`&&dt(r)&&f.push(ax(`actuator`,`执行器`,[`scrap-*`],`hand`)),r===`dock`&&f.push(ax(`lift`,`升降井`,[`lift`],`hand`)));let p=e.s.track.found,m=p.includes(o.item)||t===`rivet`&&p.some(e=>e.startsWith(`scrap-`)),h=t===`rivet`&&!d?X(`split`,`取材`):l,g=s?[yx,hx,h,xx,dx]:[yx,h,xx,dx],_=a===`settled`?g.length:d?g.length-(r===`dock`?1:2):s&&!u?2:m||s&&p.includes(s)?1:0;return{id:sx(t),sender:t,title:o.title,subject:c?`actuator`:o.item,destinations:ox[t],phase:a,steps:g,current:_,signals:f,result:i?.choice}}function e5(e){let{h:t,s:n,stage:r}=e,i=n.giant,a=Tx[t.tideStep],o=[X(`beacon`,`牧潮信标`),X(`shoulder`,`控制节`,[i.pins.length,2]),X(`core`,`牧潮核心`,[i.coreHits,2]),dx],s=a===`settled`?4:a===`return`?3:t.tideCheckpoint||i.tide===2?2:+(i.tide===1),c=[];if(s===3){let t=e.layout.sites.filter(e=>e.person===`keeper`||e.person===`tide`||e.person===`fisher`);c.push(ax(`reply`,`交还`,t.map(e=>e.id),`hand`))}else s<3&&(r===`tenements`?c.push(s===0?ax(`beacon`,`牧潮信标`,[`beacon`],`pierce`):s===1?ax(`shoulder`,`控制节`,[`giant0`,`giant1`],`pierce`):ax(`core`,`牧潮核心`,[`giant2`],`breach`)):r===`dock`&&c.push(ax(`lift`,`升降井`,[`lift`],`hand`)));return{id:`tide`,title:`逆潮`,sender:`tide`,subject:`beacon`,destinations:[`tenements`],phase:a,steps:o,current:s,signals:c}}var t5=[`circuit`,`circuit`,`profile`,`soundstrip`,`postmark`,`profile`,`profile`,`profile`,`soundstrip`,`profile`,`circuit`,`circuit`],n5=[`spawner`,`spawner`,`station`,`radio`,`letter`,`builder`,`sample`,`tower`,`voice`,`sample`,`nest`,`relay`],r5=X(`radio`,`中转电台`),i5=X(`record`,`回执`),a5=X(`relay`,`中继`),o5=X(`station`,`测绘仪`),s5=X(`letter`,`薄信封`),c5=X(`builder`,`施工面`),l5=X(`split`,`取证`),u5={spawner:[X(`spawner`,`造换塔`),a5,X(`power`,`供能节点`)],alloy:[mx,vx],tower:[X(`giant`,`过境`),X(`tower`,`监视塔`)],nest:[X(`nest`,`孵化舱`),X(`shadow`,`断网壳`)],relay:[a5,X(`station`,`基线`,[0,2])]};function d5(e){return e.phase!==`active`&&e.phase!==`offered`?[]:e.id===`story-9`?[X(`decoy`,`诱饵`),X(`clue`,`痕迹`,e.steps[0].count??[0,2])]:e.id===`story-5`?[X(`wait`,`合拢`),X(`tap`,`打断接头`)]:u5[e.subject]??[]}function f5(e,t){let{s:n}=e,r=n.track,i=p8(e),a=[`relay-0`,`power-0`],o=0,s=[],c=[];switch(t){case 0:case 1:{let t=[`spawner-0`,...a],i=t.some(e=>r.found.includes(e)),l=n.task.includes(`backup`),u=lx(e,`feed-0`);s=[yx,X(`cut`,`断链`),X(`pump`,`水泵`),dx],o=+i,i?(c.push(ax(`spawner`,`造换塔`,[`spawner-0`],`breach`)),c.push(ax(`relay`,`中继`,[`relay-0`],ba(e,0)?`breach`:`pierce`)),c.push(ax(`power`,`供能节点`,[`power-0`],`pierce`))):c.push(ax(`scan`,`扫描`,t,`scan`)),l||c.push(u?ax(`pump`,`备用联接`,[`backup-0`],`tray`):ax(`wall`,`备用联接`,[`feed-0`,`backup-0`],`pierce`));break}case 2:case 11:{let n=i.length>0;s=t===2?[o5,X(`focus`,`不同高度`,[+n,2]),fx,dx]:[X(`split`,`取证`,n?[1,2]:void 0),fx,dx],o=t===2?+n:0;let r=e.layout.sites.filter(e=>e.kind===`solve`&&!i.includes(e)&&(t!==2||!n||i.some(t=>Math.abs(t.y-e.y)>1)));c.push(ax(`station`,`测绘仪`,r.map(e=>e.id),`focus`)),t===11&&c.push(ax(`relay`,`中继`,[`relay-*`],`pierce`));break}case 3:s=[Sx,r5,i5,dx],o=1,c.push(ax(`radio`,`中转电台`,[`radio`],`voice`));break;case 4:{let t=n.used.includes(`carry-letter`)&&e.h.carries.includes(`letter`);s=[s5,r5,i5,dx],o=+t,c.push(t?ax(`radio`,`中转电台`,[`radio`],`letter`):ax(`letter`,`裂开的信箱`,[`letter`],`hand`));break}case 5:s=[c5,l5,fx,dx],o=+r.found.some(e=>e.startsWith(`front-`)),c.push(ax(`builder`,`施工面`,[`front-*`],`eye`));break;case 6:s=[yx,bx,X(`carry`,`缓冲`),dx],o=+(n.read.length>0||r.solved.length>0||n.activeView.some(e=>/^sample-\d+$/.test(e))),c.push(ax(`sample`,`候选`,[`sample-*`],`tray`));break;case 7:s=[l5,fx,dx],c.push(ax(`giant`,`过境`,[`giant`,`berth`],`scan`),ax(`tower`,`监视塔`,[`tower-*`],`pierce`));break;case 8:{let t=n.used.includes(`voice-power`);s=[yx,hx,Sx,dx],o=t?lx(e,`voice-wall`)?2:1:0,c.push(ax(o===1?`wall`:`voice`,`刻声板`,o===2?[`voice-port`]:[`voice-port`,`voice-wall`],o===0?`scan`:o===1?`pierce`:`voice`));break}case 9:{let e=Math.min(2,r.investigated.length);s=[X(`split`,`取证`,e?[e,2]:void 0),fx,dx],c.push(ax(`sample`,`候选`,[`sample-*`],`tray`),ax(`clue`,`痕迹`,[`clue-*`],`scan`));break}case 10:s=[l5,X(`signal`,`信号`),dx],c.push(ax(`nest`,`孵化舱`,[`nest`],`pierce`),ax(`shadow`,`断网壳`,[`shadow-*`],`scan`));break;default:s=[ux,yx,dx]}return{index:o,steps:s,aims:c}}function p5(e,t){let n=x8[t],r=e.h.stories[t],i=r?.status===`settled`?`settled`:r?.status===`missed`?`missed`:r?.status===`ready`?`return`:r?.status===`undertaken`?`active`:`offered`,a=e.layout.story===t&&dt(e.stage)&&(!r||r.epoch===e.h.runs),{steps:o,index:s,aims:c}=a?f5(e,t):{steps:[ux,fx,dx],index:0,aims:[]},l=i===`settled`?o.length:i===`return`?o.length-1:s;return r?.route&&(t===0||t===1?(o[1]=r.route===`stall`?X(`spawner`,`造换塔`):a&&e.s.track.hits.includes(`power-0`)?X(`power`,`供能节点`):a5,a&&(o[2]=r.route===`dry`?X(`cut`,`水泵停转`):X(`pump`,`供电正常`))):r.route===`pass`?o[0]=X(`giant`,`过境`):r.route===`blind`?o[0]=X(`tower`,`监视塔`):r.route===`nest`?o[0]=X(`nest`,`孵化舱`):r.route===`shell`?o[0]=X(`shadow`,`断网壳`):r.route===`cut`?o[0]=a5:r.route===`false`?o[0]=X(`decoy`,`诱饵`):r.route===`double`?o[0]=X(`clue`,`痕迹`):t===11&&r.route===`pair`&&(o[0]=o5)),{id:cx(t),sender:pc[t],title:n.title,subject:n5[t],destinations:[ut[t>>1]],phase:i,steps:o,current:l,result:r?.verdict,proof:i===`return`||i===`settled`?t5[t]:void 0,signals:!a||i===`missed`||i===`settled`?[]:i===`return`?[ax(`reply`,`交还`,[`contact`],`hand`)]:c}}function m5(e,t){if(t===`tide`)return e5(e);let n=gt.find(e=>t===sx(e));if(n)return Ex(e,n);let r=x8.findIndex((e,n)=>t===cx(n));if(r>=0)return p5(e,r)}function h5(e,t){let n=[];if(!dt(t))return n;for(let r of gt)e.contacts[r]?.step===1&&ox[r].includes(t)&&n.push({id:sx(r),title:dl[r].title,icon:dl[r].item});return t===`tenements`&&e.tideStep===1&&n.push({id:`tide`,title:`逆潮`,icon:`beacon`}),n.sort((t,n)=>+(n.id===e.pin)-(t.id===e.pin))}function g5(e,t){let n=/^sample-\d+-[ab]$/.test(t)?`clue-`+t:t;return e.signals.find(e=>e.ids.some(e=>e===n||e.endsWith(`*`)&&n.startsWith(e.slice(0,-1))))}function _5(e){let t=e.layout.story;if(!dt(e.stage)||t===void 0)return;let n=e.h.stories[t];if(n?.epoch===e.h.runs&&(n.status===`ready`||n.status===`undertaken`))return p5(e,t)}function v5(e){let t=[],{h:n,stage:r}=e;if(r!==`dock`&&!dt(r))return t;let i=_5(e);i&&t.push(i),(n.tideStep===1||n.tideStep===2)&&t.push(e5(e));for(let r of gt){let i=n.contacts[r]?.step;(i===1||i===2)&&t.push(Ex(e,r))}return t.filter(e=>e.signals.some(e=>e.ids.length)).sort((e,t)=>+(t.id===n.pin)-(e.id===n.pin)||+(t.phase===`return`)-(e.phase===`return`))}function y5(e,t,n){if(e.scanning&&e.opt.memo)return n&&t.find(e=>!!g5(e,n))||t.find(t=>t.id===e.h.pin)||t.find(t=>e.s.activeView.some(e=>!!g5(t,e)))||t[0]}function b5(e,t=v5(e)){if(!e.opt.memo||!t.length)return[];let n=e.s.track.found,r=[...e.layout.targets,...e.layout.sites.filter(t=>t.kind!==`sample`&&t.kind!==`clue`&&t!==e.vacant)],i=new Set;return t.flatMap(t=>r.flatMap(r=>{let a=g5(t,r.id);if(!a||i.has(r.id))return[];let o=`person`in r&&r.person&&(e.h.heard.includes(`met-`+r.person)||t.id.startsWith(`resident-`)&&t.sender===r.person&&t.phase===`return`);return!n.includes(r.id)&&!o?[]:(i.add(r.id),[{site:r,mark:a,task:t}])}))}function x5(e,t){let n=e.bearingTarget;if(n&&e.opt.memo)return b5(e,t).find(e=>e.site.id===n.site&&e.task.id===n.task)}function S5(e,t){let n=b5(e).find(e=>e.site.id===t);return n?(e.bearingTarget?.site===t?delete e.bearingTarget:e.bearingTarget={site:t,task:n.task.id},!0):!1}var C5=e=>e<1?`低`:e<2?`中`:`高`,w5=5.6,T5=e=>e.h.selected.includes(`survey`)?.36:.6;function E5(e){return e.layout.sites.find(t=>t.kind===`solve`&&!i7(e,t)&&F(e.p,t)<5.6)}function e7(e,t){let{s:n}=e,r=Math.min(2,n.track.solved.filter(e=>e.startsWith(t.id+`@`)).length),i=n.track.investigated.filter(e=>e.startsWith(t.id+`-`)).length,a=F(e.p,t)<(e.dark?13:27),o=i||e.rules.help||n.effects.includes(`read`)||r>=2&&e.opt.difficulty!==`inspect`?C5(t.confidence):`待解算`,s=r>=2&&u8(l8(e,t)),c=(e.scanning&&n.focus?17:32)*(s?.28:r?.6:1)*(e.dark?1.65:1)*(e.h.selected.includes(`survey`)?.75:1),l=z(e.p,t),u=c*Math.PI/180;return{id:t.id,name:`候选 `+_e(e.layout.candidates.indexOf(t)+1),yaw:a?l:Math.round(l/u)*u,half:c,confidence:o,alt:t.y-e.p.y,close:a,bases:r}}function t7(e){return e.scanning?e.layout.candidates.filter(t=>!e.s.read.includes(t.id)&&e.s.activeView.includes(t.id)).map(t=>e7(e,t)):[]}function n7(e,t){if(e.over||e.screen||e.player.lift||e.player.hold)return;let n=e.layout,r=e.s,i=E5(e),a=t?Math.PI*.22:Math.PI,o=n=>!t||F(n,e.p)<6||Math.abs(B(z(e.p,n)-e.player.yaw))<a,s=(i?225:96)*(e.dark?.56:1);e.h.stats.scans++,e.range?.scan(),wp(e,t),e.stage===`cleft`&&t&&rs(e),e.alert(t?5:2,`scan`),r.scanUntil=e.now+(t?12:9),r.focus=t,e.sound(`scan`),e.burst(`scan`,e.p,t?.6:1),r.activeView=[],e.stage===`lesson`&&(r.tutorial=Math.max(r.tutorial,t&&i?3:1)),e.stage===`well`&&r.throat.phase===`read`&&xm(e).some(t=>F(t,e.p)<s&&o(t))&&(r.throat.read=!0,G(r.task,`signal`)),e.stage===`lesson`&&t&&r8(e,i),i&&t&&!Tb(i)&&(G(r.track.solved,i.id),n.candidates.some(e=>c8(i,e)&&o(e)&&!r.read.includes(e.id))?e.note(i.name+` · 基线写入测绘带`,`chime`,3.2,{icon:`station`,label:`基线`,then:`check`}):e.note(`解算台已校准 · 转向候选扇区，再次聚焦`,`quiet`,4.62,{icon:`station`,label:`候选`,then:`focus`}),G(r.task,`signal`));for(let e of n.candidates)o(e)&&!r.read.includes(e.id)&&(r.activeView.push(e.id),t&&i&&c8(i,e)&&G(r.track.solved,e.id+`@`+i.id));for(let a of n.sites){let c=F(e.p,a);if(on(e,a)){let t=sn(a);F(t,e.p)<12&&o(t)&&e.terrain.clear(N(e.p,0,1.55),t)&&(r.activeView.push(`old-net`),G(e.h.heard,`old-net`)&&e.note(an[0],`quiet`,5))}if(!(a.kind===`sample`||c>s||!o(a))&&(a===e.vacant&&c<=18&&e.note(`联系中断`,`quiet`),!i7(e,a))){if(a.kind===`clue`){if(c>28&&!(i&&t)||(c>28||a.id.endsWith(`-b`))&&!e.terrain.clear(N(e.p,0,1.55),N(a,0,1.1)))continue;G(r.track.investigated,a.id)&&G(r.signalRecords,n.tag+` · `+a.name)}a.kind===`dead`&&c<(n.protocols.includes(`noisy`)?12:26)&&G(r.task,`shadow`)&&e.note(`断网壳 · 记录了一段杂音`,`quiet`,4,{icon:`shadow`,then:`record`}),a.id===`voice-port`&&c<26&&G(r.used,`voice-power`)&&e.note(`刻声板背面仍有供电 · 传回脉动`,`chime`,4,{icon:`power`,label:`刻声板`,then:`pierce`}),a.kind===`contact`&&a.value===0&&c<32&&!i7(e,a)&&G(r.used,`nets`)&&e.note(`五份生命读数 · 旧式动力甲 · 供电节点被屏蔽`,`quiet`,5,{icon:`speaker`,value:`× 5`,then:`power`}),a.kind===`ledger`&&c<12&&G(r.task,`ledger`),a.kind===`alloy`&&c<20&&G(r.task,`alloy`),a.kind===`uplink`&&c<14&&G(r.task,`uplink`),a.kind===`coil`&&c<15&&e.terrain.clear(N(e.p,0,1.45),N(a,0,1.14))&&G(r.task,`coil`),a.kind===`letter`&&c<9&&G(r.task,`sample`),a.kind===`trace`&&c<10&&G(r.task,`trace`),a.kind===`contact`&&c<12&&G(r.task,`signal`),a.kind===`exit`&&r.buffered<1||(r.activeView.push(a.id),(c<40||t)&&G(r.track.found,a.id))}}if(n.route&&vf(r.giant)){let t=lm(e).at;o(t)&&F(e.p,t)<310&&(r.activeView.push(`itinerary`),r.giant.phase===`stopped`&&F(e.p,t)<s&&G(r.used,`witnessed`))}for(let t of n.targets)F(t,e.p)<s&&o(t)&&(r.activeView.push(t.id),G(r.track.found,t.id));let c=e.opt.memo?v5(e):[];for(let t of n.walls)F(e.p,t)<s&&o(t)&&(G(r.track.found,t.id),c.some(e=>g5(e,t.id))&&r.activeView.push(t.id));for(let t of c){let i=[...n.sites,...n.targets,...n.walls].filter(e=>r.activeView.includes(e.id)&&!!g5(t,e.id)&&!e.id.startsWith(`sample-`));if(i.length){i.sort((t,n)=>F(e.p,t)-F(e.p,n)),e.sound(`quest-update`,i[0],.54);break}}for(let t of r.enemies)F(t.pos,e.p)<s&&o(t.pos)&&r.activeView.push(`unit`+t.key);e.stage===`well`&&r.throat.phase===`read`&&r.throat.read&&e.note(`瞄准一座稳定器 · 校验权限`,`quiet`,5,null),ft(n.stage)&&r.buffered===0&&!i&&r.activeView.length===0&&e.note(`当前扇区无回波 · 松开 Q 后短按宽扫`,`quiet`,4,{icon:`scan`,value:`Ø`})}function r7(e,t){if(t.kind===`summon`||t.kind===`station`)return function(e,t){return t.kind===`summon`?e.s.giant.duel?`索引塔 · 写回两段地址`:`引来巨像 · `+t.name:t.name}(e,t);if(t.kind===`post`)return function(e,t){return t.id===`call-seven`&&!e.s.bandwidth?`货梯 · 检查断电原因`:t.id===`return-address`&&xb(e)<3?`未投递 · `+xb(e)+` / 3`:t.name}(e,t);if(t.person)return _t[t.person][0];if(t.kind===`exit`&&e.s.buffered===0)return`归档井 · 待机`;if(t.kind===`sample`){let n=e.layout.candidates[t.value];if(e.s.read.includes(t.id))return t.name+` · 已读取`;let r=e7(e,n);return t.name+` · `+r.confidence}return t.name}function i7(e,t){return t===e.vacant?!0:t.kind===`summon`||t.kind===`station`?!cp(e,t):t.kind===`post`&&Eb(t.id)?e.terrain.raised.has(`post-7`):t.id===`baseline-sieve`?!e.terrain.raised.has(`sieve`):t.kind===`cache`?e.s.collected.includes(t.id):t.kind===`backup`&&e.s.used.includes(t.id)?!0:t.kind===`motor`?e.terrain.unlocked.has(`motor`):t.kind===`beacon`?e.stage===`deep`||!!e.s.giant.tide||e.h.tideSettled:t.kind===`contact`&&t.value===0&&e.s.used.includes(`camp-fled`)?!0:t.kind===`relayDoor`?e.terrain.unlocked.has(t.id):t.kind===`key`?e.s.throat.phase!==`sleep`:[`beam`,`submit`,`scatter`,`entrust`].includes(t.kind)?e.s.throat.phase!==`open`||t.kind===`entrust`&&!pn(e.h):!1}function a7(e,t=e.opt.memo?v5(e):[]){let n=e.layout,r=e.s,i=[],a=(t,n,r,a,o=`signal`,s=0)=>{let c=N(n,0,r),l=F(e.p,c);i.push({id:t,at:c,name:a,style:o,priority:s,range:l})},o=e.scanning,s;if(o&&t.length)for(let i of n.walls){if(!r.activeView.includes(i.id)||lx(e,i.id))continue;let n=t.map(e=>g5(e,i.id)).find(Boolean);if(n){a(i.id,i,0,`检修板`,`hint`,2),s??=new Set;for(let e of n.ids)s.add(e)}}if(o&&e.stage===`cleft`){let t=es(e,18);t&&a(t.id,t,.38,`桥心 · 停步聚焦`,`warm`,5);let n=as(e);n&&F(e.p,n)>6&&a(`stair-`+n.id,n,2.35,n.name+`  /  `+n.y+` m`,`hint`,3)}if(e.s.salvage?.length)for(let t of Cl(e)){let n=F(t,e.p);(n<7||o&&n<82&&(!r.focus||Math.abs(B(z(e.p,t)-e.player.yaw))<Math.PI*.22))&&a(t.id,t,.88,t.name,`warm`,3)}let c=e.range;if(c?.seen){if(!c.active)a(`range`,c.base,2.641,`防区沙盘`,`hint`,4);else{for(let e of c.parts){let t=e.target.kind,n=c.step===t,r=c.state(t);(n||o||r.repair>0||!r.hp&&c.radius<12)&&a(`range-`+t,e.point,.61,c.name(e),n?`warm`:`hint`,n?7:3)}let t=c.mechanic;t&&!e.player.aimed&&a(`repairer`,c.place(t.pos),.721,`沙盘 · 回收体`,`warm`,6)}}for(let t of n.sites){if(o&&on(e,t)&&r.activeView.includes(`old-net`)&&a(`old-net`,sn(t),.397,an[0],`hint`,3),i7(e,t)||s?.has(t.id))continue;let n=o&&r.activeView.includes(t.id),i=F(e.p,t);if(!(t.kind===`sample`&&(r.read.includes(t.id)||!o||i>(e.dark?13:27)))){if(t.kind===`station`||t.kind===`summon`){let n=e.s.giant.duel;i<(n?63:o?123:32)&&a(t.id,t,2.31,r7(e,t),n?`warm`:`hint`,4)}else t.kind===`optic`?o&&i<94&&a(t.id,t,Sb(t),t.name,`warm`,i<64?3:1):t.kind===`post`&&i<14?a(t.id,t,2.47,r7(e,t),`warm`,2):t.kind===`exit`&&r.buffered>0?a(t.id,t,2.5,t.name,`archive`,4):t.kind===`solve`&&i<20&&o?a(t.id,t,1.7,t.name,`hint`,3):t.kind===`npc`&&i<8?a(t.id,t,2.05,r7(e,t),`hint`,2):t.kind===`gate`&&i<14?a(t.id,t,2.6,`升降井`,`signal`,2):t.kind===`beacon`&&i<86&&o?a(t.id,t,3.8,t.name,`warm`,2):(n||[`entrust`,`scatter`,`submit`,`beam`].includes(t.kind)&&i<65)&&a(t.id,t,t.kind===`clue`?1.05:2.16,r7(e,t),t.kind===`clue`||t.kind===`contact`?`warm`:`signal`,t.kind===`sample`?4:t.kind===`clue`?2:1)}}for(let t of n.seams){if(t.dynamic&&!e.terrain.raised.has(t.dynamic))continue;let n=F(e.p,t.foot)<F(e.p,t.top)?t.foot:t.top;F(e.p,n)<(o?110:14)&&a(t.id,n,2.25,t.lift?`升降平台`:`结构缝`,`hint`,3)}for(let t of n.targets){let n=r.devices[t.id];(n.queue>0||n.repair>0||o&&r.activeView.includes(t.id))&&a(t.id,ic(t),1.6,io(e,t),n.hp<=0?`hint`:`danger`,n.queue>0?5:2)}for(let t of r.enemies){if(t.hp<=0)continue;let n=`unit`+t.key;if(t.state===`call`||t.state===`strike`||o&&r.activeView.includes(n)){let r=t.state===`call`?`〰 求援`:t.state===`strike`?`△ 蓄力`:t.state===`dormant`?`停摆`:Sd(e,t)?`◇ 有盾`:``;a(n,t.pos,o7(t.kind),vt[t.kind]+` `+r,`danger`,t.state===`strike`||t.state===`call`?5:Sd(e,t)&&F(e.p,t.pos)<28?3:1)}}for(let t of cd(e))(o||t.net)&&F(e.p,t.at)<48&&a(t.key,t.at,.524,t.name,`warm`,4);if(r.giant.duel&&o)for(let t of um(e))a(`giant`+t.index,t.pos,3,t.name,`warm`,5);if(n.route&&o&&!r.giant.duel&&r.giant.phase!==`far`){let t=xf(e),n=lm(e);if(t&&(a(`berth`,N(t.at,0,0,11),7.32,t.name,`signal`,5),a(`giant`,n.at,29,ht[n.type],`hint`,3)),t||r.giant.tide)for(let t of um(e))a(`giant`+t.index,t.pos,3,t.name,r.giant.tide?`danger`:`warm`,4)}for(let t of xm(e))t.region===`cavity`&&Math.abs(t.y-e.p.y-4)>6||(o||r.throat.phase!==`read`)&&a(t.id,t,t.radius+1,ym[t.region]+(t.region===`maw`?eh(e,t)?` · 开放`:` · 闭锁`:``),`warm`,6);if(o)for(let[t,i]of n.fronts.entries()){let n=r.growth[t];F(e.p,i.position)<90&&a(i.id,ar(i),2,rr[n.action]+` · `+(n.phase===`dead`?`失效`:n.halt>0?`暂停`:n.phase===`complete`?`就绪`:`施工体`),`warm`,2)}if(o)for(let[e,t]of r.track.pins.entries())a(`pin`+e,t,2,`标记 `+(e+1),`hint`,2);return i.sort((e,t)=>t.priority-e.priority||e.range-t.range)}function o7(e){return e===`heavy`||e===`matriarch`?4.1:e===`cleaner`?1.24:2.65}function s7(e){e.handsFree&&(e.s.scanStart=e.now)}function c7(e){e.s.scanStart>=0&&n7(e,e.now-e.s.scanStart>=T5(e)),e.s.scanStart=-1}function l7(e){e.s.scanStart>=0&&e.now-e.s.scanStart>=T5(e)&&(n7(e,!0),e.s.scanStart=-1)}var u7=`enamel`,Z=`obsidian`,d7=`sinew`,f7=[`enamel`,0xb5b3b4,.62],Q=[`cast`,5591640,.249],p7=[`glass`,5460308,.261];function m7(e,t,n,r=Z,i=8){e.loft(r,[-.987,-.68,.016,.67,.986].map(e=>{let r=n*Math.sqrt(1-e*e);return[t.y+n*e,r,r,t.x,t.z]}),i,.187)}function $(e,t,n,r,i=Z){e.tube(i,t,n,r,5,r*.018,!1)}function h7(e,t,n){let r=[[47,.041,.221,.132],[44,.141,.241,.118],[39,.238,.307,.082],[35,.276,.337,.055],[31,.307,.34,.032],[29,.334,.362,.017],[25,.355,.363,.014],[21,.374,.348,.006],[17,.384,.378,.009],[12,.369,.366,.01],[6,.309,.311,.007],[2,.194,.254,.017],[.42,.071,.171,.028]],i=[1,.811,.542,.308,.149,0,-.149,-.308,-.542,-.811,-1],a=[],o=0;for(let[s,c,l,u]of r){let r=.5-s/48,d=i.map(e=>{let n=Math.abs(e),i=Math.sqrt(1-e*e)*l+u;return s===21&&n>=.308&&n<.8&&(i-=.026),s===25&&n>.3&&n<.65&&(i+=.017),s>15&&s<31&&n<.25&&(i+=(s===29?.078:s===25?.065:s===21?.037:.018)*(1-n*3.63)),s===35&&n<.29&&(i+=.017),t&&e>.54&&s>=31&&(i-=.078),M(e*c,r,-i)});if(a.length){for(let t=0;t<10;t++){let r=e=>.5-i[e]*.484;e.face(n,a[t],a[t+1],d[t+1],d[t],[r(t),o,r(t+1),1-s/48])}for(let t of[0,10]){let n=d[t],r=a[t],i=N(n,-n.x*.18,0,.095),o=N(r,-r.x*.18,0,.095);t?e.face(f7,r,o,i,n):e.face(f7,o,r,n,i)}}o=1-s/48,a=d}}function g7(e,t,n,r,i,a,o=1){let s=n===`scout`||n===`weaver`||n===`matriarch`,c=n===`sentinel`||n===`hunter`,l=n===`courier`||n===`repair`,u=[a*o,a,a];e.at(i,[0,0,0],()=>{e.loft(Z,[[-.444,.098,.11,0,.02],[-.356,.205,.199,0,.036],[-.124,.354,.333,0,.103],[.18,.37,.386,0,.125],[.361,.284,.32,0,.117],[.455,.102,.121,0,.072]],10),h7(e,s,s?`mourning`:`doll`);for(let t of K){let n=M(.354*t,-.048,.083);e.tube(d7,n,N(n,.061*t),.124,8,.113),e.tube(Q,N(n,.058*t),N(n,.069*t),.082,7),e.tube(Z,N(n,.067*t),N(n,.076*t),.04,7),e.cable(Z,M(.346*t,-.143,.135),M(.224*t,-.339,.364),.105,.033,5,5,.057*t),s||e.loft(c?Q:u7,[[.021,.052,.164,.36*t,.182],[.211,.057,.215,.337*t,.117],[.343,.065,.17,.273*t,.128],[.44,.062,.092,.174*t,.091]],5)}if(s){for(let t=0;t<4;t++){let n=M(.181-t*.12,.363,.058);e.tube(Q,n,N(n,.007*t,.149,.179),.069,6,.053)}for(let t=0;t<3;t++)e.bar(Q,M(.193,-.205-t*.052,-.312+t*.022),M(.313,-.144-t*.062,-.114),.029,.017);e.cable(p7,M(-.355,.067,.016),M(-.286,-.28,.274),.199,.041,6,5,-.093)}else if(l)e.bar(Q,M(.335,.203,-.135),M(.191,.094,-.346),.049,.071),e.tube(d7,M(.156,.066,-.299),M(.156,.066,-.407),.087,8);else if(c)for(let t of K)e.cable(Q,M(.33*t,.23,-.021),M(.191*t,-.376,.176),.122,.025,6,4,.111*t);else for(let t=0;t<2;t++){let n=M(-.268+t*.03,-.076-t*.056,-.231-t*.029);e.tube(Z,n,N(n,0,0,-.061),t?.011:.017,5)}},u),t.at(i,[0,0,0],()=>{let e=q(r,s?2.06:1.47);if(l)t.tube(e,M(.156,.066,-.409),M(.156,.066,-.415),.041,7);else for(let n of K)t.box(e,n*.422,-.06,.087,.013,.016,.042)},u)}function _7(e,t,n){let r=t.huge?.059:t.fast?.034:.043;m7(e,M(),r*.592),e.loft(Z,[[-.043,r,.071,0,-.027],[-.021,r*1.026,.076,0,-.024],[.01,r*.713,.052],[.024,r*.531,.021]],7,.53),e.loft(t.wear,[[-.03,r*.876,.011,.008*n,-.087],[-.019,r*.921,.053,.006*n,-.059],[.018,r*.488,.026,0,-.017]],6);for(let n=-1;n<=1;n++){let i=M(n*r*.55,-.024,-.074),a=M(n*r*.674,-.025,-(t.beast?.142:.117)+.019*Math.abs(n));e.tube(Z,i,a,r*.383,6,r*.314),$(e,a,N(a,.009*n,-.019,t.beast?-.066:-.042),r*.329,t.beast?f7:Q)}t.beast&&$(e,M(0,.006,.013),M(.007*n,-.037,.076),.012)}function v7(e,t,n){let r=t.beast;e.loft(Z,[[-.066,.019,.027,0,-.011],[-.034,.026,.039,0,-.013],[-.007,.022,.022]],7);for(let t=-1;t<=2;t++){let i=t-.5,a=M(.003*n,-.051,-.016+i*.013),o=M(-.003*n,-.091,-.024+i*.018);e.tube(d7,a,o,.008,5,.0065);let s=N(o,-n*.014,-.029,-.007+i*.004);if(e.tube(Z,o,s,.007,5,.005),r&&t!==2){let t=M(n*(.029+.016*i),-.091,-.178+i*.014);e.tube(Q,o,t,.013,5,.007),$(e,t,M(.022*n,-.028,-.271+.025*Math.abs(i)),.008,f7)}else $(e,s,N(s,-.012*n,-.01,.001),.005)}e.tube(Z,M(-.012*n,-.021,-.031),M(-.026*n,-.062,-.045),.01,6,.006),t.elite&&$(e,M(.021*n,-.032,-.043),M(.046*n,-.08,-.301),.013,t.kind===`hunter`?Q:f7)}function y7(e){e.tube([`obsidian`,0xaaaaaa,.293],M(0,-.072,-.078),M(0,.114,-.078),.041,8),e.loft(Z,[[-.457,.032,.026,0,-.048],[-.36,.123,.076,0,-.047],[.091,.16,.079,0,-.046],[.163,.118,.067,0,-.041],[.211,.06,.048,0,-.025]],8);for(let t of K){let n=.084*t;e.loft(u7,[[-.431,.024,.021,n*.51,-.068],[-.359,.063,.064,n*.789,-.074],[-.012,.077,.076,n,-.079],[.112,.081,.069,n,-.071],[.206,.051,.039,n*.883,-.023],[.245,.011,.017,n*.551,.023]],7,.281);for(let t=0;t<4;t++){let r=M(n*.644,-.309+.109*t,-.131);e.tube(Q,r,N(r,0,0,-.024),.011,7,.008)}}e.loft(f7,[[-.406,.011,.017,0,-.077],[-.292,.028,.034,0,-.124],[.114,.033,.038,0,-.115],[.201,.014,.02,0,-.048]],6)}function b7(e,t){let n=ot(t.kind),r=t.huge?.062:t.fast?.024:.032,i=M(0,0,-n);e.tube(Z,M(0,0,.032),i,r,9,r*.89),e.tube(d7,N(i,0,0,n*.181),i,r*1.125,9,r*.971),e.tube(f7,i,N(i,0,0,-.007),r*.927,9,r*.856),e.tube(Z,N(i,0,0,-.007),N(i,0,0,-.009),r*.686,8);for(let i of K){let a=i*r*.714,o=M(a,r*.703,-n*.424);e.tube(t.elite?Q:u7,M(a*.42,.02,.011),o,r*.764,6,r*.59),e.tube(t.elite?Q:u7,o,M(a*.614,.018,-n*.941),r*.59,6,r*.192),e.cable(t.elite?Z:Q,M(.011*i,0,.002),M(a,0,-n*.783),.053,r*.18,5,5,i*r*.754)}t.elite&&$(e,M(.022,-.024,-.082),M(.039,-.044,-n-.097),.017,f7)}function x7(e,t){if(t.beast){for(let n=0;n<3;n++){let r=M(.025+n*.01,-.089,-.155+n*.011);e.tube(q(t.light,3.16),r,N(r,.007,-.002,-.027),.006,5,.004)}return}let n=ot(t.kind),r=t.huge?.062:t.fast?.024:.032;e.tube(q(t.light,5.11),M(0,0,-n-.009),M(0,0,-n-.013),r*.44,9);for(let i of K)e.tube(q(t.light,3.573),M(.917*r*i,.011,-n*.246),M(.78*r*i,.006,-n*.806),r*.138,5)}function S7(e,t,n,r){r?(m7(e,M(),t.huge?.04:.022),t.beast||n<0?t.huge?y7(e):v7(e,t,n):b7(e,t)):_7(e,t,n)}var C7=[`porcelain`,0xc3c0ab,.613],w7=[`jaw`,0xcca994,.462],T7=[`black`,8615797,.296],E7=[`paint`,0xa6462e,.602],e9=[`vein`,9930627,.49],t9=[`cast`,0xada89d,.393],n9=[`cast`,9736599,.171],r9={guard:c_,courier:s_,cleaner:c_,shield:o_,heavy:s_,repair:u_,scout:0xff724e,weaver:0xff9361,matriarch:0xff623b,hunter:0xff4c41,sentinel:0xe4f8ef};function i9(e){let t=e===`scout`||e===`matriarch`||e===`weaver`,n=e===`hunter`||e===`sentinel`;return{kind:e,beast:t,huge:e===`heavy`||e===`matriarch`,elite:n,fast:e===`courier`,wear:t||n?Z:e===`heavy`?f7:u7,inner:t?d7:Z,light:r9[e]}}function a9(e,t){let n=t.huge?1.41:t.fast?.828:t.beast?.843:1;e.loft(Z,[[-.028,.042,.036],[.057,.035,.036,0,.021],[.137,.04,.049,0,.02],[.218,.085,.061,0,.019],[.264,.063,.059],[.288,.041,.034]],8,.174),e.tube(d7,M(0,.218,.026),M(0,.359,-.053),.042,9,.026);for(let t=0;t<4;t++){let n=.263+t*.021,r=.005-t*.013;e.tube(Z,M(0,n,r),M(0,n+.012,r-.006),.049-.0042*t,9,.046-.004*t)}for(let n=0;n<7;n++){let r=.036+n*.037,i=.043+Math.sin(n*.423)*.047;e.loft(n===3?Q:t.inner,[[r,.021,.031,0,i],[r+.019,.027,.032,0,i+.005],[r+.027,.018,.021,0,i]],6),n>1&&t.kind!==`courier`&&$(e,M(0,r+.017,i+.021),M(0,r+.024+n*.005,i+.023+n*.013),.013)}for(let r of K){let i=M(r*.023,.073,.036),a=M(.037*r,.27,.009),o=M(r*(t.huge?.192:t.beast?.136:t.fast?.094:.111),.226,.016);e.tube(d7,a,o,.036,7,.029),e.tube(Q,i,o,.013,6,.019),e.cable(Z,M(.041*r,.024,.006),N(o,0,-.008,.012),.041,.011,5,5,n*.017*r),e.cable(d7,M(.033*r,.081,-.004),M(r*.018,.233,-.056),.026,.009,6,5,n*.016*r);for(let i=0;i<4;i++){let a=(.057+i*.008)*n,o=.078+i*.033,s=M(r*a,o+.029,.002),c=M(.019*r,o-.005,-.047-i*.008);e.tube(t.inner,M(.017*r,o+.04,.065),s,.015,6,.013),e.tube(t.beast?Q:t.wear,s,c,.013,6,.009)}}}function o9(e,t,n){let r=t.huge?.085:t.fast?.039:t.elite?.054:.048,i=t.kind===`sentinel`&&n>0?u7:t.wear;e.loft(i,[[.096,.009,.014,n*r*.38,-.047],[.146,r*.585,.035,n*r*.73,-.052],[.204,r*.931,.06,n*r*1.15,-.042],[.243,r*1.071,.072,n*r*1.237,-.024],[.268,r*.899,.054,n*r*1.278,-.005],[.298,r*.37,.039,n*r*.873,.023]],8,.242),e.loft(t.huge?f7:t.wear,[[.097,.009,.022,n*r*.77,.052],[.181,r*.598,.046,n*r*1.245,.065],[.247,r*.83,.069,n*r*1.33,.046],[.279,r*.458,.046,n*r*.993,.061],[.331,r*.068,.008,n*r*1.368,.144]],7,.083),e.tube(Z,M(.018*n,.226,-.095),M(.045*n,.287,-.025),.009,6,.005);for(let t=0;t<3;t++){let i=-.099+t*.0017,a=M(r*(.911+t*.211)*n,.203+t*.007,i);e.tube(Q,a,N(a,0,0,-.006),.0035,5)}}function s9(e,t){if(t.huge)for(let t of K){let n=M(.128*t,.324,.18),r=M(.092*t,.049,.118);e.tube(Z,r,n,.067,8,.056),e.tube(`vent`,n,N(n,0,.033,.009),.057,8,.05),e.tube(f7,N(r,0,.061,-.011),N(n,0,-.061,.008),.079,8,.059),e.cable(Q,M(t*.144,.218,.126),M(t*.186,.098,-.037),.115,.018,7,6,.039*t),e.cable(Z,M(t*.084,.143,.154),M(t*.079,.087,-.024),.147,.012,8,5,.085*t),e.loft(u7,[[.07,.01,.013,t*.078,-.046],[.21,.062,.058,t*.132,-.087],[.285,.075,.043,t*.113,-.063],[.341,.026,.023,t*.136,.048]],6)}else if(t.fast)for(let t of K){let n=M(.103*t,t<0?.559:.462,t<0?.272:.24),r=M(.043*t,.148,.09);e.tube(Z,r,n,.032,6,.002),e.loft(f7,[[.154,.026,.026,r.x,.079],[.251,.044,.067,t*.068,.105],[.328,.027,.058,t*.08,.158],[t<0?.504:.403,.002,.005,t*.104,t<0?.261:.211]],6),e.cable(d7,r,M(t*.027,.296,.054),.061,.008,6,4,t*.052);for(let n=0;n<3;n++){let r=M(t*(.069+.009*n),.275+n*.031,.123+n*.016);$(e,r,N(r,t*.031,.027+n*.019,.113),.012)}}else if(t.elite){let n=t.kind===`sentinel`;for(let t of K){let r=n?.347:t>0?.311:.243,i=M(.051*t,.113,.084),a=M(.136*t,.291,.119),o=M(.193*t,n?.463:.279,r);e.tube(Z,i,a,.038,6,.028),e.tube(n?u7:Q,a,o,.031,6,.003),e.cable(d7,i,o,.095,.009,9,5,t*.081),e.cable(Z,M(.049*t,.236,.107),N(a,.016*t,-.031,.013),.212,.014,9,5,.033*t),n&&$(e,M(.096*t,.284,.114),M(.12*t,.499,.279),.021)}}else for(let t=0;t<4;t++){let n=M(.006,.144+t*.046,.082);$(e,n,N(n,.018*t-.024,.093+t*.014,.094+.007*t),.021)}}function c9(e,t){if(a9(e,t),t.beast)d9(e);else{for(let n of K)o9(e,t,n);s9(e,t)}}function l9(e,t){let n=t.huge?.111:t.beast?.085:.066;e.loft(Z,[[-.068,.018,.021,0,-.015],[-.029,n*.84,.049],[.011,n,.052],[.046,n*.703,.043]],8,.115);for(let r of K)e.loft(t.wear,[[-.042,.015,.019,n*.63*r,.019],[.008,.034,.047,n*.708*r,.021],[.038,.033,.053,n*.862*r,.019],[.079,.009,.011,n*.828*r,.061]],6),e.cable(Q,M(.027*r,.009,-.023),M(.027*r,.033,.039),.027,.007,5,4,n*r*.73);e.loft(t.wear,[[-.064,.009,.011,0,-.034],[.013,.035,.029,0,-.039],[.046,.026,.023,0,-.032]],6)}function u9(e,t,n){let r=t.huge?.145:t.fast?.131:t.beast||t.elite?.144:.167;if(g7(e,n,t.kind,t.light,M(0,.018,t.huge?-.069:-.043),r,t.fast?.92:t.elite?.916:t.beast?.947:1),t.beast)f9(e);else if(t.elite){let r=t.kind===`sentinel`;for(let t of K){let n=M(.054*t,.011,-.027);e.loft(Z,[[-.047,.004,.013,.045*t,-.028],[.013,.012,.047,.053*t,-.012],[.082,.019,.067,.047*t,.017],[r?.145:.089,.006,.033,.04*t,.087]],7),e.tube(r?u7:Q,n,M(.068*t,.093,.113),.014,6,.005),e.cable(Z,n,M(.025*t,-.037,.033),.061,.006,6,4,.031*t)}r?e.loft(Q,[[.029,.049,.036,0,.014],[.098,.047,.033,0,.038],[.133,.035,.022,0,.058],[.192,.006,.011,0,.131]],7,.243):(e.tube(Z,M(-.05,.046,-.057),M(-.029,.029,-.099),.021,8,.019),e.tube(Q,M(-.029,.029,-.098),M(-.028,.029,-.104),.017,8,.012),n.tube(q(t.light,1.916),M(-.028,.029,-.104),M(-.028,.029,-.105),.005,6))}else if(e.loft(t.huge?f7:u7,[[.007,.057,.049,0,.011],[.06,.053,.064,0,.03],[.086,.041,.049,0,.057],[.094,.014,.017,0,.086]],8),t.fast&&$(e,M(.043,.024,.019),M(.066,.066,.188),.017),t.huge)for(let t of K)e.tube(Z,M(.051*t,-.014,-.041),M(.078*t,-.067,-.021),.023,7),e.cable(Z,M(.077*t,-.062,-.02),M(.044*t,-.007,.043),.032,.011,5,5,.023*t)}function d9(e){e.loft(Z,[[.118,.052,.039,0,.005],[.178,.091,.071,0,.016],[.244,.133,.076,0,.012],[.281,.068,.051],[.308,.039,.044]],9,.196);for(let t of K){e.loft(Q,[[.091,.005,.005,t*.016,-.051],[.191,.048,.033,t*.061,-.058],[.239,.058,.037,t*.074,-.051],[.275,.036,.044,t*.073,-.028]],7);for(let n=0;n<3;n++){let r=M(.013*t,.133+n*.037,-.068),i=M(t*(.088+n*.013),.197+n*.024,.009),a=M(t*(.131+.022*n),.236+.047*n,.106);e.tube(n===1?n9:d7,r,i,.009,5,.021),e.tube(Z,i,a,.018,6,.011),$(e,a,N(a,-.027*t,.026+n*.027,.127),.012,n9)}e.cable(d7,M(.093*t,.236,.057),M(.038*t,.069,.048),.131,.012,7,5,.097*t),e.cable(Z,M(.12*t,.224,.063),M(.036*t,.072,.046),.143,.009,7,5,.115*t)}e.loft(f7,[[.111,.002,.008,.003,-.056],[.192,.013,.016,.004,-.079],[.243,.018,.011,.003,-.079],[.289,.004,.014,0,-.025]],5),e.tube(Q,M(0,.174,-.084),M(0,.244,-.094),.004,5)}function f9(e){for(let t=0;t<6;t++){let n=M((t-2.5)*.012,.081,-.027),r=N(n,(t-2.6)*.015,.049-t*.004,.118);e.tube(Z,n,r,.014,5,.009),$(e,r,N(r,.006*t-.014,.068-t*.018,.149-.008*t),.0095,t%2?Z:Q)}for(let t of K){let n=M(.044*t,.016,.008);e.cable(d7,n,M(.071*t,.052,.181),.087,.007,8,4,t*.021),$(e,M(t*.039,.071,-.018),M(t*.113,.182,.156),.014)}}function p9(e,t,n,r,i,a){let o=(r?.033:.039)*(t.huge?1.44:t.fast?.816:t.beast?.912:1),s=r?.73:-.871,c=t.kind===`sentinel`&&n===1&&!i?u7:t.wear;m7(e,M(),o*1.01,Z);let l=M(n*o*.925,0,0);e.tube(Q,l,N(l,.006*n),o*.44,7),e.tube(Z,N(l,.006*n),N(l,.008*n),o*.237,7),e.tube(d7,M(0,-o*.86),M(0,-a+o*.5),o*.617,7,o*.561);let u=o*(i?r?1.081:.918:r?1.106:1.23),d=u*(r?1:1.116);e.loft(c,[[-a+o*.586,u*.594,d*.62],[-a+o*.914,u*.757,d*.711,0,o*s*.143],[-a*.538,u*.799,d*.901,.146*o*n,.254*o*s],[-a*.283,u*1.048,d*1.032,.051*o*n,-.068*o*s],[-o*.942,u*.928,d*.948],[-o*.683,u*.579,d*.495]],8,.249);let f=M(o*.491*n,-o*.507,o*s);if(e.cable(t.inner,f,M(o*.244*n,-a+o*.637,o*.6*s),.007,o*.181,4,5,o*.306*n),r&&!i){let r=o*(t.huge?1.74:1.112),i=o*(t.huge?1.62:1.13);if(e.loft(c,[[-o*1.744,.66*r,r*.874,o*n*.832],[-o*.464,r,r*1.18,o*n*.517],[i*.41,r*.971,r*1.182,o*.583*n],[i,r*.701,r*.808,o*.384*n,.009],[i*1.548,.006,.01,o*.613*n,o*1.428]],8),(t.beast||t.elite)&&$(e,M(.024*n,.015,0),M(.065*n,.09,.135),.024,t.beast?n9:Z),t.huge)for(let t=0;t<3;t++){let r=n*(.029+t*.017);e.bar(Z,M(r,-.041,-.085),M(r,.03,-.092),.008,.026)}}else!r&&i?(e.loft(c,[[-.093,.009,.012,0,-o*.81],[-.033,o*.853,o*.511,0,-o*.945],[.001,o*.673,o*.472,0,-o*.827],[.046,.004,.006,0,-o*.697]],7),(t.beast||t.fast)&&$(e,M(0,-.062,.029),M(n*.027,-.163,.08),.013)):r&&t.beast&&e.loft(n9,[[-a-.072,.004,.006,.034*n,-.037],[-a*.709,.013,.032,.032*n,.011],[-a*.302,.018,.039,.041*n,.033],[.061,.002,.002,.043*n,.092]],6)}var m9=[`enamel`,9343384,.4],h9=[`enamel`,0xf5f4f1,.524],g9=[`sinew`,0xc18573,.22];function _9(e){e.at(M(),[Math.PI/2,0,0],()=>{e.loft(u7,[[-.275,.132,.143],[-.205,.193,.21],[-.064,.273,.232],[.136,.233,.212],[.216,.162,.159],[.237,.122,.128]],10,.166),e.loft(m9,[[-.189,.204,.182],[-.162,.219,.197]],10,.166,!1)});for(let t of K){let n=M(t*.121,.142,.036);e.loft(h9,[[.019,.102,.148,t*.188,-.007],[.14,.127,.184,n.x,.006],[.221,.083,.115,n.x*.85,.059],[.341,.026,.054,n.x*.64,.181],[.4,.004,.008,n.x*.62,.221]],6),e.cable(Z,M(t*.17,-.118,.096),M(t*.083,-.063,.295),.077,.021,6,5,.029*t);for(let n=0;n<3;n++)e.tube(Q,M(t*(.231-n*.011),.011,.081+n*.029),M(t*(.244-n*.011),.019,.081+n*.029),.008,5)}e.loft(f7,[[-.28,.019,.026,0,-.084],[-.191,.132,.161,0,-.052],[-.119,.193,.21,0,-.023]],7)}function v9(e){e.at(M(),[Math.PI*.5,0,0],()=>{e.loft(Z,[[-.234,.108,.11],[-.176,.165,.164],[.033,.228,.193],[.152,.148,.129]],10),e.loft(u7,[[.04,.216,.182,0,-.021],[.147,.18,.146,0,-.013],[.203,.146,.126],[.246,.084,.073],[.29,.045,.032]],9,-.058),e.loft(d7,[[.209,.151,.043,0,-.028],[.241,.123,.046,0,-.041]],7)});for(let t of K)$(e,M(.085*t,.121,.148),M(.106*t,.257,.294),.051,f7),e.tube(Q,M(.06*t,.109,.162),M(.067*t,.103,.236),.028,6)}function y9(e){e.tube(d7,M(0,0,.083),M(0,.044,.542),.106,8,.12);for(let t=0;t<5;t++){let n=.196+t*.055,r=t*.007;e.tube(Z,M(0,r,n),M(0,r+.004,n+.029),.141,8,.134),t<4&&$(e,M(0,r+.11,n),M(.003,r+.261+t*.017,n+.063),.029);for(let t of K)e.tube(g9,M(.111*t,.024,n),M(.117*t,.029,n+.065),.013,4)}}function b9(e,t){e.tube(d7,M(0,0,-.086),M(0,-.034,.214),.135,9);for(let t=0;t<3;t++)e.tube(Z,M(0,0,.018+t*.043),M(0,-.006,.043+t*.043),.174-t*.014,8);g7(e,t,`cleaner`,0xff845f,M(0,-.027,-.158),.462,.936),e.loft(u7,[[.042,.142,.153,0,.042],[.142,.13,.122,0,.016],[.212,.046,.109,0,-.034]],8);for(let t of K)$(e,M(.058*t,.113,.017),M(.071*t,t>0?.327:.283,.178),.026)}function x9(e){for(let t of K)for(let n=0;n<3;n++)e.tube(q(0xff5329,3.17),M(.181*t,.019+n*.041,.13),M(.099*t,.072+n*.032,.192),.012,5,.007)}function S9(e,t,n,r,i){let a=(t?.083:.104)*(n?1.02:.887);m7(e,M(),a,n?Z:[`obsidian`,0xece8e8,.23]);let o=t?.098:.12,s=n?.183:.148,c=.014*i,l=n?.017:-.022;e.loft(h9,[[-r+.063,a*.731,a*.74],[-r+.092,a*.861,a*.926],[-r*.495,a*.88,a*.73,c,l],[-o*1.44,a*1.116,a*.973,c*.5,l*.55],[-o,a*1.145,a*1.057],[-o*.63,a*.886,a*.832]],8,.235),e.tube(d7,M(0,-r+.124),M(0,-r+.012),a*.551,7,a*.604),e.tube(Z,M(0,-.04),M(0,-s),a*.642,6),n||(e.tube(f7,M(0,-r+.129),M(0,-r+.109),a*.839,8),e.cable(Z,M(-.019*i,-.039,a*.836),M(0,-.236,a*.645),.021,.011,5,4,.008*i))}function C9(e,t,n){m7(e,M(),.052);let r=n?1:.89;e.at(M(),[0,0,0],()=>{e.loft(Z,[[-.052,.082,.074,0,-.084],[-.014,.096,.096,0,-.069],[.026,.05,.051,0,-.038]],7,.066);for(let t=-2;t<=1;t++){let n=t+.5,r=.175-.022*Math.abs(n),i=M(n*.035,-.024,-.059),a=M(n*.042,-.033,-r),o=M(n*.051,-.051,-r-.068);e.tube(Z,i,a,.021,5,.016),e.tube(Q,a,o,.018,5,.012),$(e,o,N(o,.008*n,-.009,-.065),.014)}e.tube(Z,M(-t*.066,-.019,-.039),M(-t*.099,-.032,-.074),.026,5,.018),$(e,M(-t*.099,-.032,-.074),M(-t*.13,-.057,-.156),.019)},[r,1,r])}var w9=[`copper`,0xb08676,.346];function T9(e,t,n,r,i,a,o){return e.cloth(t,e=>{e.loft(Z,[[-.309,.019,.024],[-.153,.085,.092],[.026,.104,.125],[.161,.081,.098],[.225,.047,.08]],8,.18),e.loft(u7,[[-.342,.004,.005,0,-.059],[-.209,.036,.052,0,-.06],[-.07,.076,.044,0,-.079],[.013,.057,.041,0,-.093]],7);for(let t of K)e.tube(d7,M(.032*t,-.167,-.021),M(.086*t,.119,.033),.029,7),$(e,M(.053*t,-.071,0),M(.117*t,-.293,.081),.031),e.cable(Z,M(.052*t,-.081,.058),M(.084*t,.105,.104),.273,.009,7,4,.052*t)}),n.position.set(0,.091,-.079),e.cloth(n,e=>{g7(e,i,`shield`,o_,M(0,.007,-.082),.223,.876),e.loft(u7,[[.022,.087,.106],[.101,.067,.081,0,.013],[.186,.026,.067,0,.089],[.29,.004,.005,0,.242]],8)}),r.position.set(0,.036,.132),e.cloth(r,e=>{e.arc(d7,M(),.147,.022,.039,15);for(let t of K)e.box(f7,t*.147,0,0,.042,.048,.069)}),a.arc(q(o_,2.806),M(0,.016),.149,.017,.023,16),K.map(n=>{let r=e.joint(t,n<0?`Port capacitor`:`Starboard capacitor`,M(.064*n,-.081,0));e.cloth(r,e=>{m7(e,M(),.062);let t=M(.207*n,.109,.04);e.tube(Q,M(),t,.043,7,.058),e.cable(Z,M(),t,.197,.014,7,5,n*.085),e.loft(d7,[[-.175,.012,.038,.256*n,.002],[-.051,.056,.083,.218*n],[.194,.059,.106,.211*n],[.313,.043,.067,.167*n],[.41,.023,.047,.114*n,.02]],7),e.loft(u7,[[-.191,.003,.006,n*.316,-.074],[-.034,.06,.086,n*.26,-.013],[.192,.088,.106,n*.243,.014],[.317,.076,.104,n*.211,.023],[.428,.043,.082,.157*n,.071],[.58,.004,.016,n*.043,.193]],8),e.tube(Q,M(.246*n,-.094,-.078),M(.196*n,.307,-.081),.023,7,.035),e.tube(w9,M(.232*n,-.074,-.092),M(.181*n,.299,-.099),.012,6,.018);for(let t=0;t<5;t++){let r=M((.31-t*.0065)*n,.074+t*.023,-.021);e.tube(Z,r,N(r,.012*n,.008,-.013),.009,5)}$(e,M(n*.229,.198,.081),M(.27*n,.367,.336),.043)}),o.bar(q(u_,3.984),M(.296*n,-.155,-.105),M(.245*n,.218,-.118),.013,.018);for(let e=0;e<6;e++)o.bar(q(o_,.954),M((.293-.008*e)*n,-.14+.064*e,-.112),M(.045*n,-.134+.041*e,-.108),.0026,.004);return{pivot:r,side:n}})}var E9=e=>M(.143*e,.129,-.976);function eS(e,t,n,r,i,a){e.cloth(t,e=>{e.loft(Z,[[-.196,.117,.211,0,.012],[-.087,.241,.364],[.12,.266,.37],[.215,.164,.208]],8),e.loft(u7,[[.019,.231,.291],[.169,.292,.347],[.266,.229,.281,0,.031],[.319,.086,.227,0,.092]],9);for(let t of K){e.loft(f7,[[-.126,.064,.136,.16*t,.232],[.096,.125,.184,.152*t,.257],[.244,.083,.181,.193*t,.246],[.308,.042,.087,.169*t,.331]],7);let n=M(t*.193,.113,.391);e.tube(d7,n,N(n,0,0,.076),.104,9,.099),e.tube(w9,N(n,0,0,.073),N(n,0,0,.091),.077,8),e.tube(Z,N(n,0,0,.087),N(n,0,0,.103),.052,7),e.cable(d7,M(.23*t,.092,.249),M(.116*t,.127,-.306),.193,.023,8,5,t*.222),e.cable(w9,M(.23*t,.119,.207),M(.121*t,.057,-.286),.126,.012,8,5,t*.18)}let t=M(0,.478,.255);e.tube(Z,M(0,.154,.128),t,.042,8,.019),e.tube(Q,t,N(t,0,.061),.046,8),e.tube(q(u_,2.76),N(t,0,.052),N(t,0,.144),.033,8,.031),e.tube(Z,N(t,0,.143),N(t,0,.159),.042,7)}),n.position.set(0,.023,-.292),e.cloth(n,e=>{e.tube(d7,M(0,0,.137),M(0,0,-.133),.144,9,.095),g7(e,i,`repair`,u_,M(0,.008,-.124),.322,.941);for(let t of K)e.tube(f7,M(.107*t,.038,.087),M(.109*t,.143,-.047),.049,6,.022)}),r.position.set(0,.047,.011),e.cloth(r,e=>{for(let t of K){let n=M(.226*t,.036,-.127),r=M(.366*t,.194,-.342),i=E9(t),o=N(i,.061*t,.011,.241);m7(e,r,.071,Q,7),e.tube(Z,n,r,.042,7),e.tube(u7,N(n,.033*t,.036,-.055),N(r,-.028*t,-.029,.052),.067,7,.052),e.tube(Z,r,o,.044,7,.028),e.tube(f7,N(r,-.033*t,-.009,-.064),N(o,.03*t,.02,.102),.062,7,.041),e.cable(Z,r,o,.105,.014,7,5,.016*t),e.tube(w9,o,i,.038,7,.012);for(let n of K){let r=N(o,n*.044-.023*t,0,-.108);e.tube(Q,o,r,.019,6),$(e,r,N(i,n*.032,.006,.037),.016)}a.tube(q(o_,6.08),N(i,.006*t,0,.022),i,.019,7,.011)}})}var tS=[`sinew`,0xbcafb7,.437],nS=[`cast`,0xaaa4a7,.388],rS=[`enamel`,8814461,.624];function iS(e,t){let n=t?1:.812;e.loft(Z,[[-.172,.089,.177,0,.076],[-.079,.181,.303,0,.011],[.042,.201,.342],[.101,.156,.268,0,.04],[.139,.086,.194,0,.073]],9,.143);for(let r=0;r<(t?6:4);r++){let t=.061+r*.069;e.tube(Q,M(0,.089,t),M(0,.089,t+.046),(.103-.006*r)*n,7),$(e,M(0,.141,t),M(0,.259+.034*r,t+.23),.027)}e.loft(d7,[[.033,.143,.133,0,-.093],[.139,.067,.076,0,-.084],[.239,.099,.078,0,-.069],[.304,.141,.084,0,-.081],[.361,.082,.066,0,-.079],[.44,.038,.044,0,-.124]],9,.091);for(let t of K){let r=t*n;e.loft(Z,[[.148,.018,.034,.061*r,-.081],[.246,.056,.066,.084*r,-.1],[.319,.079,.09,.106*r,-.103],[.376,.061,.046,.112*r,-.082],[.392,.016,.032,.078*r,-.057]],7,.187);let i=M(.151*r,.336,-.078);e.tube(Z,i,M(.193*t,.312,-.072),.048,7),e.tube(Q,M(.039*r,.258,-.142),N(i,0,.026,-.026),.03,6,.014),e.cable(Z,M(.169*r,.024,.053),M(.12*r,.307,-.025),.21,.023,9,5,.112*t),e.cable(tS,M(.119*r,.29,-.093),M(.144*r,.097,.202),.305,.011,10,5,.135*t);for(let n=0;n<5;n++){let i=.068+Math.abs(n-1)*.008,a=.109+n*.032,o=M(r*(i+.006*n),a+.024,-.067);e.tube(n===3?rS:Q,M(.018*t,a,-.152-n*.005),o,.009,5,.016),e.tube(Z,o,M(.023*t,a+.056,.031),.015,5,.021)}for(let n=0;n<3;n++){let i=M(.072*r,.085,-.129+n*.113),a=N(i,.121*r,.068+n*.044,.216);e.tube(Z,i,a,.038,6,.018),$(e,a,N(a,.036*t,.091+n*.035,.241),.027,n===2?Q:Z)}}e.loft(t?rS:nS,[[.108,.006,.008,0,-.135],[.188,.016,.023,0,-.146],[.252,.013,.026,0,-.152],[.324,.021,.026,0,-.153],[.389,.009,.009,0,-.117]],6),e.tube(Z,M(0,.125,-.147),M(0,.351,-.173),.008,5);for(let t=0;t<5;t++){let n=.311+t*.026,r=-.075-t*.012;e.tube(t%2?Q:Z,M(0,n,r),M(0,n+.017,r-.007),.06-t*.002,7)}}function aS(e,t,n){let r=t.huge;if(g7(e,n,t.kind,t.light,M(0,.016,-.057),r?.204:.224,r?.937:.828),r){for(let t=0;t<5;t++){let n=M(-.042+t*.022,.067,-.048),r=N(n,-.127+t*.033,.13-t*.011,.094);e.tube(Q,n,r,.024,7,.019),$(e,r,N(r,.068*t-.078,.162-t*.034,.211),.022)}e.tube(Z,M(.058,.071,-.061),M(.026,.035,-.134),.025,7),e.cable(d7,M(.024,.031,-.127),M(.043,-.083,.017),.052,.008,7,5,.064)}else{for(let t=0;t<5;t++){let n=t-2,r=M(n*.017,.101,-.047);e.cable(t%2?Z:Q,r,M(.012*n,.162,.231),-.083,.013,8,5,.036*n)}e.tube(Z,M(.046,-.037,-.113),M(-.046,-.058,-.112),.017,6,.008)}for(let t of K){let n=M(.076*t,0,-.029),i=M(.11*t,.121,.184);e.cable(Z,n,i,.135,.016,8,5,.026*t),e.cable(d7,n,N(i,.033*t,-.023,.062),.182,.009,9,4,.038*t),r?$(e,n,N(i,.078*t,.005),.023):e.tube(Q,n,M(t*.068,-.215,.045),.016,6,.004)}}var oS=(e,t)=>t?M(.087*e,.026,-.61):M(.008*e,.284,-.492);function sS(e,t,n){let r=M(.188*t,n?-.106:-.166,-.141),i=oS(t,n),a=n?M(.177*t,.021,-.427):M(.249*t,.157,-.281);if(m7(e,M(),.052),e.tube(Q,M(),r,.046,7,.034),e.tube(Z,M(t*.053,-.021,-.041),N(r,-.037*t,.026,.041),.063,7,.051),m7(e,r,.042,d7),e.tube(Z,r,a,.033,7,.049),e.cable(Q,r,a,.025,.019,7,4,t*.066),e.tube(tS,N(r,.036*t,0,.033),a,.015,5),m7(e,a,.056,Q),n){e.tube(Z,a,i,.061,8,.027);for(let n=0;n<3;n++){let a=M((.221+n*.017)*t,.037+n*.043,-.349+n*.061);e.tube(Q,r,a,.036,6,.017),$(e,a,N(i,.052*t,.021+n*.046,.021+n*.081),.022,n===1?nS:Z)}let n=N(i,.009*t,0,.019);e.tube(f7,n,i,.031,7,.023),e.tube(q(0xff6c42,1.731),i,N(i,0,0,-.005),.014,6)}else{e.tube(Q,a,i,.027,7,.006);let n=N(a,-.056*t,.145,.052);e.tube(Z,a,n,.028,6,.019),$(e,n,i,.019,f7),$(e,a,N(a,.013*t,.161,.127),.023),e.cable(q(0xffbf93,1.46),r,i,.061,.003,7,4,-.011*t),e.cable(Z,N(a,0,-.016,.016),N(r,.018*t),.237,.011,8,4,.048*t)}}function cS(e,t,n,r,i,a,o){return e.cloth(n,e=>iS(e,t.huge)),r.position.set(0,.437,-.131),e.cloth(r,e=>aS(e,t,a)),i.position.set(0,.316,-.071),e.cloth(i,e=>{e.tube(d7,M(-.194),M(.194),.035,7);for(let n of K){let r=M(.092*n,0,.014),i=M(.211*n,.127,.148);if(e.tube(Z,r,i,.034,7,.021),t.huge)for(let t=0;t<4;t++){let i=M(n*(.219+t*.074),.168-t*.042,.303-t*.037);e.tube(Q,r,i,.042-t*.004,6,.021),$(e,i,M((.26+.093*t)*n,.31-t*.105,.659-.036*t),.023,t===1?nS:Z),t<2&&e.cable(tS,i,M(.133*n,-.148,.207),.166,.013,8,5,.07*n)}else{let t=M(.192*n,.409,.274);e.tube(Q,i,t,.026,7,.009),$(e,t,M(.037*n,.497,.196),.012),e.cable(Z,t,M(.247*n,.011,.283),.012,.007,8,4,.118*n)}o.tube(q(t.light,3.518),r,i,.013,6,.009)}}),K.map(n=>{let r=e.joint(i,n<0?`Left spindle`:`Right spindle`,M(.176*n,0,0));return e.cloth(r,e=>sS(e,n,t.huge)),{pivot:r,side:n}})}function lS(e,t,n,r,i){let a=!t.beast,o=(i?.052:.042)*(a?1.19:t.huge?1.139:1),s=a?u7:Z;m7(e,M(),o*1.078,Z,7),e.tube(d7,M(0,-.021),M(0,-r+.01),o*.732,6,o*.465),e.loft(s,[[-r*.904,o*.412,o*.478],[-r*.729,o*.722,o*.712,o*.112*n,-.009],[-r*.31,o*1.16,o*.982,o*.211*n,.017],[-r*.178,o*1.08,o*.888],[-o*.741,o*.672,o*.573]],7,.163);let c=M(o*.643*n,-r*.098,o*.485);e.tube(a?Q:nS,c,M(o*.171*n,-r*.786,o*.51),o*.208,5,o*.143),a?(e.tube(f7,M(0,-r*.269,.014),M(0,-r*.19,.014),o*1.197,7,o*1.147),i&&e.cable(Z,M(0,-.041),M(0,-r*.864),.061,.016,5,4,n*.104)):i?e.cable(tS,M(o*.552*n,-.037),M(0,-r*.849),.094,.013,5,4,n*.091):$(e,M(o*.647*n,-r*.26,.006),M(.124*n,-r*.784,-.101),.021,Q)}function uS(e,t,n){e.tube(d7,M(0,.057),M(0,-.014),.029,7,.044);for(let r of K){let i=M(.021*r,-.006,-.006),a=M(.049*r+.009*n,-.022,t.beast?-.163:-.112);e.tube(t.beast?Q:Z,i,a,.021,5,.006)}e.tube(Z,M(0,.009),M(.007*n,-.018,.048),.019,6,.008)}var dS=new A,fS=new A,pS=new i,mS=(e,t,n)=>{let r=t.build(e.animate,`Optic`);return n.add(r),r};function hS(e,t,n,r,i,a,o,s){let c=e.joint(t,n+` A`,r),l=e.joint(c,n+` B`,M(0,-o));return{a:c,b:l,c:e.joint(l,n===`Arm`?`Hand`:`Tip`,M(0,-s)),parent:t,length:o,lower:s,offset:tg(r),side:i,index:a}}var gS=class{s;b;root;hip;chest;neck;fold;legs=[];arms=[];eyes;light;veil;skin;form;many;float;spars=[];spread=0;coil=0;slash=0;size;last=0;pace=0;pulse=0;draw=0;brace=0;fall=0;rate=0;death=-1;stun=0;travel=0;previous=new A;constructor(e,t){this.s=e,this.b=t,this.root=new c,this.root.name=`Body `+t.kind;let n=new i4,r=this.form=i9(t.kind),i=this.size=ga(t.kind);this.many=[`cleaner`,`weaver`,`matriarch`,`repair`].includes(t.kind),this.float=t.kind===`shield`;let a=this.many||this.float;this.hip=n.joint(this.root,`Haunch`),this.chest=n.joint(this.root,`Thorax`),this.neck=n.joint(this.chest,`Carapace`,a?M(0,.156,-.215):M(0,.332,-.04)),this.fold=n.joint(this.chest,`Strut`,a?M(0,.121,.024):M(0,.196,.087));let o=new ag,s=new ag,l=new ag;if(r.kind===`cleaner`){this.hip.position.set(0,.629,.312),this.chest.position.set(0,.585,-.241),this.neck.position.set(0,.008,-.309),this.fold.position.set(0,0,0),n.cloth(this.hip,e=>v9(e)),n.cloth(this.chest,e=>_9(e)),n.cloth(this.chest,e=>y9(e),(e,t,n)=>[this.hip,U((n-.166)/.28)]),n.cloth(this.neck,e=>b9(e,o)),x9(s);for(let e=0;e<2;e++)for(let t of K){let r=e===0,i=hS(n,r?this.chest:this.hip,r?`Wrist`:`Hock`,r?M(.237*t,.016,-.049):M(.213*t,0,.039),t,e,r?.527:.714,r?.632:.911);this.legs.push(i),n.cloth(i.a,e=>S9(e,r,!0,i.length,t)),n.cloth(i.b,e=>S9(e,r,!1,i.lower,t)),n.cloth(i.c,e=>C9(e,t,r))}}else if(a){this.float?this.spars=T9(n,this.chest,this.neck,this.fold,o,s,l):r.kind===`repair`?eS(n,this.chest,this.neck,this.fold,o,s):this.spars=cS(n,r,this.chest,this.neck,this.fold,o,s);let e=t.kind===`matriarch`?3:2,i=t.kind===`weaver`?.52:.445;if(!this.float)for(let t=0;t<e;t++)for(let a of K){let o=(t/(e-1)-.5)*(e===3?.667:.482),s=hS(n,this.hip,`Link`,M(a*.2,0,o),a,t,i,i*1.226);this.legs.push(s),n.cloth(s.a,e=>lS(e,r,a,i,!0)),n.cloth(s.b,e=>lS(e,r,a,s.lower,!1)),n.cloth(s.c,e=>uS(e,r,a))}}else{n.cloth(this.hip,e=>l9(e,r)),n.cloth(this.chest,e=>c9(e,r),(e,t)=>t<.103?[this.hip,.723*U((.106-t)/.128)]:void 0),n.cloth(this.neck,e=>u9(e,r,o));for(let[e,t]of K.entries()){let i=t*(r.huge?.092:r.beast?.073:.054),a=t*(r.huge?.192:r.beast?.136:r.fast?.094:.111),o=hS(n,this.hip,`Leg`,M(i,0,0),t,e,.268,.26),s=hS(n,this.chest,`Arm`,M(a,.226,.016),t,e,r.beast?.228:r.huge?.205:.203,r.beast?.254:r.huge?.233:.217);this.legs.push(o),this.arms.push(s);for(let e of[o,s])n.cloth(e.a,n=>p9(n,r,t,e===s,!1,e.length)),n.cloth(e.b,n=>p9(n,r,t,e===s,!0,e.lower)),n.cloth(e.c,n=>S7(n,r,t,e===s))}for(let e of K){e>0&&x7(s,r);for(let e=0;e<5;e++)l.arc(q(r.elite?r.light:0x9bdfe9,e===2?3.48:1.533),M(0,.014+e*.097,0),r.huge?.358:.314,.005,.005,11,1.962,4.321)}}this.skin=n.bind(this.root,e.animate,`Shell `+t.kind),this.eyes=mS(e,o,this.neck),this.light=mS(e,s,this.arms.find(e=>e.side===1)?.c??this.fold),this.veil=mS(e,l,this.chest),this.root.position.copy(t.pos),this.root.scale.setScalar(i),this.root.rotation.y=-t.yaw,this.previous.copy(t.pos),this.last=t.distance,d0(this.root,2),e.actors.add(this.root)}foot(e,t,n,r,i){let a=e.side,o=e.index,s=this.many?(o+ +(a<0))%2*.5:a<0?.5:0,c=this.travel+s,l=c-Math.floor(c),u=Math.floor(c),d=U((l-.493)/.507),f=Math.sin(d*Math.PI),p=this.form,m=p.huge?.161:p.elite?.082:p.fast?.079:p.beast?.133:.097,h=this.b.kind===`cleaner`,g=h?o===0?-.779:.694:this.many?e.offset.z*(p.beast?1.762:1.39):0,_=this.many?p.beast?.591:.555:m,v=this.many?.186:.129,y=h?o===0?.337:.744:_+(this.many?o===1?.099:o===0?.042:0:0),b=h?.06:this.many?.024:.045,x=p.huge?.099:p.beast?.122:p.fast?.084:p.elite?.034:.053,S=this.root,C=new A(a*y,b,g+(this.many?0:a*x*(1-this.pace))),w=this.size,T=H(t,.026,this.many?.329:.164)*this.pace,E=C.clone().multiplyScalar(w).applyQuaternion(S.quaternion).add(S.position),D=E.clone().addScaledVector(dS.set(n,0,r),T*w),O=e=>{let t=this.s.c.terrain.floor(e,.041,.227);e.y=this.b.pos.y+b*w+H(t-this.b.pos.y,-.21,.219)};e.foot&&e.anchor&&e.stepStart||(e.anchor=E.clone(),O(e.anchor),e.stepStart=e.anchor.clone(),e.foot=e.anchor.clone(),e.stride=u);let k=I(e.foot,E);this.pace>.11?(e.stride!==u&&(e.stride=u,k<w*.37?e.anchor.copy(e.foot):e.anchor.copy(E),O(e.anchor)),l<.493?(e.stepStart.copy(e.anchor),e.foot.copy(e.anchor)):(O(D),e.foot.lerpVectors(e.stepStart,D,d),e.foot.y+=w*f*v*this.pace)):(O(E),e.foot.lerp(E,1-Math.exp(-i*(this.many?8:6))),e.anchor.copy(e.foot),e.stepStart.copy(e.foot)),k>w*(this.many?.666:.285)&&(e.foot.lerp(E,.63),e.anchor.lerp(E,.63),e.stepStart.copy(e.foot));let j=e.foot.clone().sub(S.position).applyQuaternion(pS.copy(S.quaternion).invert()).divideScalar(w);if(this.death>=0&&(j.z+=this.fall*(a<0?-.173:.169),j.x+=this.fall*(this.many?-.39:.086)*a),h&&o===0){if(a>0){let e=this.slash,t=this.coil;j.x=V(j.x,.738,t)-.434*e,j.y+=t*.355+e*.764,j.z=V(j.z,-.381,t),j.z=V(j.z,-2.423,e)}else j.z-=this.slash*.658}n4(e,dS.copy(e.offset).applyQuaternion(e.parent.quaternion).add(e.parent.position),j,h?o===0?M(a*.919,.294,.872):M(a*.731,1.134,.159):this.many?M(a*.78,1.22,g*.52):M(.143*a,0,-1),h?M(-.11*f*this.pace-.198*this.fall+(o===0&&a>0?.198*this.slash:0),-a*(o===0?.13:.344),-.019*a*f):M(-f*this.pace*(this.many?.38:.515)-.27*this.fall,-a*.135,.019*a))}update(e,t,n,r){let i=this.b,a=i.kind,o=this.form,s=this.size,c=this.death>=0,l=c?e-this.death:0,u=i.state===`dormant`||i.stunned>0||c,d=i.state===`repair`,f=I(n,i.pos),p=this.root;if(p.visible=f<115&&l<3.16,!p.visible){this.previous.copy(i.pos),this.last=i.distance;return}if(f>68&&e-this.rate<.092)return;let m=Math.max(t,e-this.rate);this.rate=e;let h=Math.max(0,i.distance-this.last),g=(a===`cleaner`?1.73:this.many?1.21:o.huge?.546:o.fast?.859:.724)*s;this.travel+=h/g,this.pace=W(this.pace,u?0:H(h/(Math.max(.001,m)*.74)),13,m),this.last=i.distance;let _=i.pos.x-this.previous.x,v=i.pos.z-this.previous.z,y=Math.hypot(_,v)||1;this.previous.copy(i.pos);let b=i.wind>0||i.state===`call`,x=this.s.c.now;this.pulse=u?0:rt(i,x);let S=g0(nt-this.pulse,nt,.219),C=i.state===`cover`&&i.kind===`guard`&&i.duck?U(i.duck*4):0,w=H(i.alert*1.4),T=H(i.wind/tt(a)),E=Math.sin(i.phase*2.116);this.draw=W(this.draw,u?0:b||this.pulse>.171?1:w*.52,b?8.25:6.51,m),this.brace=W(this.brace,u?0:b||this.pulse?1:w*.638,6.63,m),this.stun=W(this.stun,+u,u?10.54:5.1,m);let D=g0(.22-i.hurt,.22,.23),O=+(i.flee>0),k=(i.strikeYaw??i.yaw+Math.PI)-i.yaw,j=D*Math.sin(k),ee=-D*Math.cos(k),te=ng*this.travel;this.fall=U((l-.085)/(o.huge?.88:.63));let ne=B(-i.yaw-p.rotation.y);p.rotation.y+=H(ne*(1-Math.exp(-m*(o.huge?5:11))),-m*9,m*9),p.position.copy(i.pos);let re=H(1.29-T),ie=i.wind>0,ae=a===`cleaner`||a===`scout`,oe=Math.sin(te)*this.pace,se=.017*Math.sin(2*te+.486)*this.pace,ce=o.elite?.559:o.beast?.496:o.fast?.548:o.huge?.514:.531,le=this.float?.498+.041*Math.cos(e*1.927):this.many?a===`cleaner`?.459:o.beast?.448:.536:ce;this.hip.position.set(.013*oe+.028*j,le-vS(this.many,this.stun)-.13*C+se-.018*this.pace-.027*this.draw-.036*D-.021*O-.013*S,(this.many?.026*Math.sin(i.phase*2.4):.027*S)+.029*ee),this.hip.position.y=V(this.hip.position.y,.087-this.fall*Math.max(0,l-2.44)*.664,this.fall),this.hip.rotation.set(.038,-.118*oe,.055*oe-.122*j),this.chest.position.copy(this.hip.position);let ue=i.wind>0&&i.aim?i.aim:N(n,0,1),de=H(Math.atan2(ue.y-i.pos.y-s*.72,Math.max(.28,I(ue,i.pos))),-.82,.95),fe=o.beast?this.many?.032:-.318:o.huge?-.129:o.fast?-.159:o.elite?.084:-.031;this.chest.rotation.set(fe-.066-.166*this.pace-.203*C+.231*S*(ae?-1:1)+.317*ee-.116*this.draw-.648*this.stun+.009*E+.201*de*this.draw+.118*T+this.fall*1.98,.122*oe+.13*this.draw+.209*j+.097*ee,.023*oe-.212*j+this.fall*(i.key%2?.418:-.492),`YXZ`),this.neck.rotation.set((de+.088-fe)*(.19+.54*w)+.051*E-.198*this.stun-.139*D,.098*Math.sin(e*1.727+i.key)*(1-w)-this.chest.rotation.y*.798,.087*oe+.017*O);let P=a===`weaver`,pe=a===`matriarch`;if(this.fold.rotation.set(this.float?e*1.814:d?.46*Math.sin(3.713*e):P?-.44*this.draw+1.15*S:pe?.62*T-.34*S:.186*this.draw,this.float?e*1.13:d?.376*Math.sin(e*6.19):P?.181*Math.sin(e*3.4)*T:0,this.many?(pe?.105:P?.176:.368)*Math.sin(i.phase*(pe?1.26:2.741)):0),P||pe){let t=b?Math.sin(Math.PI*U((1-T)/.935)):0,n=W(this.coil,t,13.17,m);this.coil=n;let r=U(ie?1-T/.427:this.pulse/nt);this.chest.rotation.x+=.121*n-.117*r+.317*this.stun,this.chest.rotation.y*=.46,this.neck.rotation.x-=.111*n-.106*r,this.fold.rotation.set(.038+.108*n-.085*r,0,.033*Math.sin(e*3.24));for(let{pivot:t,side:i}of this.spars){let a=.093*Math.sin(2.18*e+i)*(.9-this.draw*.6),o=P?.319:.147;t.rotation.set(a+(pe?.441:.198)*n-(pe?.341:.447)*r-.48*this.stun,i*(-o-.294*n+(pe?.191:.644)*r),i*(.034+(.117+o)*n-.211*r),`YXZ`)}}if(a===`cleaner`){let t=1-i.wind/tt(a),n=it(i,x);this.slash=u?W(this.slash,0,22,m):n;let r=ie?Math.sin(Math.PI*U(t/.882)):0;this.coil=W(this.coil,r,18,m);let o=this.coil,s=this.slash,c=.73*this.stun+.32*D,d=.032*this.pace*Math.cos(te*2+.37),f=this.fall;this.hip.position.set(.067*oe+.068*j,.629-.061*o-.13*s-d-.329*c,.312+.101*o-.598*s+.116*ee+.041*this.pace*Math.cos(te*2)),this.hip.rotation.set(-.045-.172*o+.14*s,-.115*oe,.036*oe-.141*j),this.chest.position.set(-.046*oe-.093*o+.073*s+.137*j,.56+.024*E-.185*o+.106*s+d-.413*c,-.241+.094*o-.942*s+.214*ee-.023*this.pace),this.chest.rotation.set(.046+.072*E-.296*o+.18*s-.438*c,.073*oe+.174*o+.276*s,-.107*oe+.193*o-.451*s-.215*j,`YXZ`),this.neck.rotation.set(-.065+.523*de-.77*this.chest.rotation.x-.304*c,-.84*this.chest.rotation.y+.114*(1-w)*Math.sin(e*1.43+i.key),-.56*this.chest.rotation.z+.021*E+.19*D),this.fold.rotation.set(0,0,0);let p=.161-Math.max(0,l-2.44)*.751;this.hip.position.y=V(this.hip.position.y,p,f),this.chest.position.y=V(this.chest.position.y,p+.034,f),this.chest.rotation.z+=f*(i.key%2?1.913:-2.138),this.hip.rotation.z+=f*(i.key%2?1.617:-1.956)}if(a===`scout`){let e=this.coil=W(this.coil,ie?Math.sin(Math.PI*U((1-T)/.838)):0,17,m),t=this.slash=u?W(this.slash,0,22,m):it(i,x);this.hip.position.z+=.046*e-.077*t,this.hip.position.y-=.079*e+.029*t,this.chest.position.copy(this.hip.position),this.chest.rotation.x+=.267*e-.156*t,this.chest.rotation.y+=-.855*e+.577*t,this.chest.rotation.z+=.246*e-.331*t,this.neck.rotation.y+=.62*e-.423*t,this.neck.rotation.z+=-.167*e+.199*t}let F=(i.signal>0||ie||d)&&!u;if(this.light.visible=F&&i.signal<=0||this.float&&!u||this.many&&a!==`cleaner`&&!u,this.eyes.visible=!u,this.float){let t=r&&!u;this.spread=W(this.spread,+t,t?8.62:13.53,m);for(let{pivot:t,side:n}of this.spars){let r=U((this.spread-.033*(1+n))/.934),i=1-r,a=.092*D+.021*Math.sin(e*3.4+n)*r;t.rotation.set(.41*i+a,n*(.2*i+a),n*(-1.073*i+.136*Math.sin(this.spread*Math.PI)+a),`ZXY`)}}if(this.veil.visible=r&&!u&&(!this.float||this.spread>.825),this.veil.visible&&(this.veil.rotation.y=.076*Math.sin(e*4)),F||this.pulse>.18){let t=d?_S:ie?0xff5632:o.light,n=N(_a(i),Math.sin(i.yaw)*.57*s,.22*s,-Math.cos(i.yaw)*.57*s);this.s.lights.flash(n,t,(.76+.24*Math.sin(e*16))*(1.8+8*re+21*S),3.54*s)}for(let e of this.legs)this.foot(e,g*.235/s,_/y,v/y,m);for(let e of this.arms){let t=e.side,n=t>0,r=oe*t,l=i.signal>0,u=U((this.draw-.08)/.874),d=dS.copy(e.offset).applyQuaternion(this.chest.quaternion).add(this.chest.position),f=(o.huge?.208:o.elite?.131:o.fast?.117:.14)*t,m=new A(f,-.158+.023*r,-.046+(.19+.052*o.fast)*r),h=M(t*(.421+u*.285),-.77,.788),g=M(n?-1.22-.25*r:-.116+.45*r,n?.032:-.295,-t*.086);if(o.beast){let e=this.slash,i=this.coil;m.set(.209*t,-.143+.113*r+.075*u,-.181+.14*r),m.applyQuaternion(this.chest.quaternion).add(this.chest.position),n?(m.lerp(fS.set(.321,.929,-.094),i),m.lerp(fS.set(-.019,.503,-.591),e),g.x=-.727+.35*u+1.646*i+.264*e,g.y=-.226+.34*i+.333*e,g.z=.351+.92*i+.362*e):(m.lerp(fS.set(-.171,.467,-.487),i),m.lerp(fS.set(-.413,.624,.057),e),g.x=-.911+.467*u+.499*i-.136*e,g.y=-.181-.381*i+1.011*e,g.z=.297-.466*i)}else if(o.huge&&!n){let e=this.brace;m.set(-.211+e*.104,.512+.128*e-.042*this.stun+.018*r,-.308-.072*e+.018*r+.119*this.fall),g.x=.035-.096*e+.069*r+.793*this.fall,g.y=.083+.306*(1-e),g.z=.066*(1-e)+.111*this.stun}else if(o.elite&&(m.set(f,-.161+.031*r,-.052+.083*r),g.x=n?-1.216:-.14,g.z=n?-.189:.07),m.y-=this.stun*.029+this.fall*.107,m.applyQuaternion(this.chest.quaternion).add(this.chest.position),l&&!n)m.lerp(fS.set(-.107,.849,-.089),u),g.x=V(g.x,.056,u),g.y=-.687,g.z=-2.85*u;else if(n){let e=ct(a),t=S*(o.huge?.128:.081),n=l?u*.29:u;m.lerp(fS.set(e.x,e.y+.017*S,e.z+t),n);let r=lt(i,i.aim&&(i.wind||this.pulse)?i.aim:ue,s).dir,c=fS.copy(r).applyQuaternion(pS.copy(p.quaternion).invert()),d=H(Math.atan2(c.y,-c.z),-1.496,1.467);g.x=V(g.x,d+.24*S,n),g.y=V(g.y,-Math.asin(H(c.x,-1,1)),n),g.z+=.113*S}else o.elite?(m.lerp(fS.set(-.18,.496+.147*T,-.261),u),g.x-=.041*u,g.y-=.062*u,g.z+=.57*u):(m.lerp(fS.set(.034,.645-.026*S,-.272),u),g.x+=.358*u,g.y+=.725*u,g.z+=1.464*u);if(!c){let e=o.beast?.258:o.huge&&n?.338:o.elite?.37:n?.218:.134;(!o.huge||n)&&(m.y=Math.max(m.y,e))}n4(e,d,m,h,g)}}outlet(e=1){if(this.b.kind===`repair`)return this.fold.localToWorld(tg(E9(e)));if(this.spars.length&&this.form.beast){let{pivot:t}=this.spars[e<0?0:1];return t.localToWorld(tg(oS(e,this.form.huge)))}if(this.arms.length)return this.arms[1].c.localToWorld(new A(0,0,-ot(this.b.kind)-.009))}dispose(){this.skin.skeleton.dispose(),this.skin.geometry.dispose(),this.eyes.geometry.dispose(),this.light.geometry.dispose(),this.veil.geometry.dispose(),this.root.removeFromParent()}},_S=0x98f8ff,vS=(e,t)=>t*(e?.221:.171),yS=[`
击穿信标与双肩|Pierce the beacon and shoulders|信標と両肩を貫く
越浪开闸，登梯泄压|Jump the surge, vent above|波を越え、上の弁を開く
压钳落底时穿射|Pierce the lowered press|プレスが下がったら貫通射撃
引导落雷击断支架|Lead strikes onto the braces|支柱に雷撃を誘導
避开光幕，聚焦读取|Evade the sweep and focus|光幕を避け、集束走査
卵鞘落地前拦截|Intercept the falling eggs|落下中の卵鞘を撃つ
穿壁上行，拆除九锁|Scale the shaft, break nine locks|壁を抜けて登り、九つの錠を破壊
看亮格切换枪压|Match power to lit bars|点灯数に合わせて出力を切替
熟悉操作，带回样本|Learn the controls, extract|操作を覚え、試料を持ち帰る
逆潮 · 穿射观测台上的信标，击断滤尘者双肩，再以禁压击穿核心。|Undertow · Pierce the beacon at the observation deck, break both shoulder locks and breach the core.|逆潮・観測台の標識を撃ち抜き、濾過体の両肩を壊してから禁圧で核を貫く。
开启泄洪闸|Open the spillway|放水門を開く
干海 · 越过水头，开两道闸，再登白梯泄压。|Dry Sea · Jump the surge, open both gates and climb the white ladder to vent pressure.|干上がった海・水の先端を跳び越え、二つの水門を開き、白い梯子を登って減圧する。
水位回落 · 低处的冷雾可以遮蔽监视|Water receding · The low mist obscures surveillance|水位低下・低地の霧で監視を逃れられる
接合烧结钳|Engage the press|焼結プレスを接続
造骨场 · 趁压钳落下时穿射卡销，合拢两座施工桥。|Bone Foundry · Pierce the pins as the jaws lower to complete both bridges.|造骨場・プレスが下がったらピンを撃ち抜き、二つの橋を繋ぐ。
压钳合拢 · 可延伸的桥面已接通|Press closed · All intact extension spans now reach across|プレス閉鎖・延伸可能な橋が繋がった
展开避雷架|Deploy the lightning frames|避雷架を展開
背风脊 · 站进支架，引导巨像锁定，再躲开轰击。|Lee Ridge · Bait the colossus into targeting the frames, then dodge its fire.|風裏の脊・架台に立ち、巨像をそこに照準させてから砲撃をかわす。
三座支架断裂 · 两处供能节点停摆|Three frames broken · Both power nodes shut down|架台三基破損・電源二基停止
接通索引塔|Connect to the index tower|索引塔に接続
垂直档案 · 避开巡扫光幕，在两台读取器聚焦后返回索引塔。|Vertical Archive · Avoid the sweep, focus scan at both readers, then return to the index tower.|垂直書庫・走査線をかわし、二台の読取機で集束走査を行い、索引塔へ戻る。
索引已读取 · 阵列位置写入手记，下载暂停三分钟|Index read · Arrays logged, downloads suspended for three minutes|索引読取・配列の位置を記録、ダウンロードを三分間停止
切断育巢管|Sever the brood tube|育巣管を切断
寄巢 · 击落空中的卵鞘，漏掉的必须在地面清除。|Borrowed Nest · Shoot the airborne pods or kill what hatches.|寄巣・空中の卵鞘を撃ち落とす。孵化した個体は地上で倒す。
育巢管脱落 · 孵化舱停止补充|Brood tube severed · Incubator reinforcements stopped|育巣管脱落・孵化槽からの増援停止
激活回授环|Activate the feedback ring|帰還環を起動
深层阶域 · 按环上的亮格选择火力，依次断开三处回授。|Deep Strata · Match weapon charge to the lit bars on each of three rings.|深層階域・光る目盛りに合わせて出力を変え、三つの帰還環を断つ。
回授中断 · 注意力消散，修复匣已补充|Feedback severed · Attention cleared, repair cases refilled|帰還遮断・注意度消失、修復箱補充
西泄洪轮|West wheel|西の水門輪
东泄洪轮|East wheel|東の水門輪
清洁平台 · 总泄压阀|Cleaning platform · Main relief valve|清掃足場・主減圧弁
西侧支架|West frame|西側の架台
前部支架|Front frame|前方の架台
后部支架|Rear frame|後方の架台
西读取器|West reader|西の読取機
东读取器|East reader|東の読取機
索引塔 · 写回两段地址|Index tower · Write both addresses|索引塔・二つのアドレスを書き戻す
引来巨像 ·|Call colossus ·|巨像を呼ぶ・
巨像沉降中 · 等它离开|Colossus resting · Wait for departure|巨像沈降中・出発を待つ
超出接驳范围 · 巨像已离开，可再次呼叫|Outside docking range · Colossus departing, call again to retry|接続範囲外・巨像離脱、再度呼び出し可能
接驳进度|Docking|接続進度
一格 · 轻射|One bar · Tap|一目盛り・軽射
两格 · 蓄压穿射|Two bars · Pierce|二目盛り・蓄圧貫通
三格 · 禁压|Three bars · Breach|三目盛り・禁圧
巨像正在接驳 · 离开观测台可脱离|Docking · Leave the platform to disengage|巨像接続中・観測台を離れると解除
水头 · 起跳|Surge · Jump now|水の先端 · ジャンプ
闸前升压 · 准备起跳|Pressure rising · Get ready to jump|水圧上昇 · ジャンプの準備
白梯上行 · 转动清洁平台的总泄压阀|Climb the white ladder and open the main valve|白い梯子を登り、清掃足場の主減圧弁を回す
跳过水头 · 到亮起的泄洪轮转动手柄|Jump the surge and turn the lit wheels|水の先端を跳び越え、点灯した水門輪を回す
压钳落到底时，穿射亮起的卡销|Pierce the lit pins at the bottom of the stroke|プレスが下がりきったら光るピンを貫通射撃
对准中央模芯 · 禁压击碎|Breach the central die|中央金型を禁圧で破壊
已锁定落点 · 冲出圆圈|Target locked · Sprint out of the circle|着弾点固定・円の外へ走れ
站在亮起的支架内，引导落点|Stand in a lit frame to draw fire|光る架台に立ち砲撃を誘導
避开扫线，在亮起的读取器旁聚焦扫描|Dodge the sweep and focus scan at each lit reader|走査線を避け、光る読取機の傍で集束走査
回到接驳台写回两段地址|Return and write both addresses at the console|接続台に戻り二つのアドレスを書き戻す
清除破壳的猎体|Kill the hatchling|孵化した個体を倒す
击落悬垂的卵鞘 · 轻射即可|Shoot the hanging pod · Tap is enough|吊られた卵鞘を撃つ・軽射で破壊可能
受巡扫干扰 · 等光幕通过|Interference · Wait for the sweep to pass|走査干渉・光幕の通過を待つ
在读取器旁聚焦扫描|Focus scan beside the reader|読取機の傍で集束走査
中央模芯 · 禁压|Central die · Breach|中央金型・禁圧
卡销 · 穿射|Pin · Pierce|ピン・貫通
压钳抬起 · 等待|Jaw raised · Wait|プレス上昇中・待機
卵鞘 · 轻射|Pod · Tap|卵鞘・軽射
回授反冲 · 躲开落点|Backlash · Dodge the impact|反動・着弾点を離れろ
卵鞘破裂 · 清除猎体|Pod breached · Kill the hatchling|卵鞘破裂・孵化した個体を倒す
落点偏离支架|Impact missed the frame|着弾点が架台から外れた
泄洪水头|Spillway surge|放水の先端
`,`
点头|Nod|うなずく
摇头|Shake head|首を振る
伸手|Reach out|手を伸ばす
收回手|Pull back|手を引く
凑近看|Look closer|のぞき込む
移开视线|Look away|目をそらす
侧耳听|Listen closely|耳を澄ます
沉默|Stay silent|黙っている
示意继续|Signal to go on|続きを促す
测绘校准|Survey tuning|測量補正
聚焦缩短至 0.36 秒，交汇扇区收窄四分之一。|Focus in 0.36 s. The area where bearings meet narrows by a quarter.|焦点が0.36秒で合う。方位の交差範囲が四分の一狭まる。
散热校准|Heat sink|放熱補正
散热加快 20%，强制泄压缩短半秒。|Shed heat 20% faster. Forced venting takes half a second less.|放熱速度が20%上昇。強制排気が0.5秒短縮。
界面口令|Interface code|端末符号
携带两格构造带宽。可以让施工体接桥或封门。|Two units of build capacity. Tell a builder to extend a bridge or seal a gate.|施工帯域を2枠持ち込む。建設者に架橋または閉門を指示できる。
惯性校准|Inertia damper|慣性補正
跌落损伤降低 30%，减轻开火后的滑移和撞击。|Take 30% less fall damage. Reduce recoil slide and impact.|落下の損傷が30%減少。反動による滑りと衝撃を軽減。
静默校准|Silent survey|静音補正
扫描与深扫留下的网络信号降低 20%。|Scans and deep scans leave 20% less signal on the network.|走査と精密走査による通信反応が20%減少。
残像校准|Afterimage|残像補正
重构后，在测绘带上保留最后一段走过的路。|Keep your last footsteps on the survey strip after a rebuild.|再構成後、直前の移動経路が測量帯に残る。
旧居带|Old Quarter|旧居帯
生长带|Growth Belt|生長帯
集积带|The Hives|集積帯
终端井|Terminal Well|端末井
滤尘者|The Sifter|濾塵機
巡猎者|The Prowler|巡猟機
融巢巨像|Hive Melter|融巣巨像
守灯人|Lampkeeper|灯守
灯座 · 旧维护廊|Old service hall · Lamp stand|灯座 · 旧保守廊
脉搏 58。右手指腹有陈旧灼痕。|Pulse 58. Old burns on the pads of her right fingers.|脈拍58。右手の指の腹に古い火傷。
铆钉|Rivet|リベット
焊工 · 折叠工坊|Welder · Folding workshop|溶接工 · 折り畳み工房
左臂有两套神经总线。其中一套反复掉线。|Two nerve buses in the left arm. One keeps dropping out.|左腕に神経バスが二系統。片方は断続的に切断。
抄写员|Scribe|筆記係
户籍备份 · 只读端口|Civil register · Read only|戸籍控え · 読取専用
运算源不在本层。机箱里有七十六张纸。|Processing off-site. Seventy-six sheets of paper in the case.|演算源は別階層。筐体内に紙が七十六枚。
归线者|Relief Guard|帰線者
临时警卫 · 早已过期|Interim guard · Term expired|臨時警備員 · 任期満了
主电源早已失效。胸口的辅机还在供电。|Main power long gone. Auxiliary supply active in the chest.|主電源はとうに停止。胸部の補機は稼働中。
收信人|The Recipient|受取人
过境 · 信袋|In transit · Mailbag|通過中 · 郵袋
袋内有数百封未拆的信。|Several hundred sealed letters in the bag.|鞄の中に未開封の手紙が数百通。
测线师|Surveyor|測線師
过境 · 回声测距|In transit · Echolocation|通過中 · 反響測距
双目失明。测距线接在听骨上。|No sight in either eye. Gauge wire attached to the middle ear bones.|両眼とも失明。測距線が耳小骨に直結。
汲水者|Water Carrier|水汲み
过境 · 冷凝车|In transit · Condenser cart|通過中 · 凝結車
水箱余量百分之九。滤芯仍在旋转。|Tank at nine percent. Filter still spinning.|タンク残量九パーセント。濾芯は回転中。
老渔工|Old Fisher|老漁師
断潮营 · 避风|Broken Tide · Sheltering|断潮の野営地 · 風待ち
甲胄内侧有五个刻下的名字。|Five names scored into the inside of the armour.|装甲の内側に五つの名前。
潮头|Tide|潮頭
断潮营 · 旧供电夹层|Broken Tide · Old power loft|断潮の野営地 · 旧給電層
五份生命读数。漏电正流向一台滤水机。|Five life signs. Stray current feeding a water filter.|生命反応が五つ。漏電が浄水器へ流れている。
纫线工|Wire Stitcher|縫線工
施工面 · 夹层|Construction front · Mezzanine|工事面 · 中間層
金属线从指缝穿过，接着背后的水管。|Wire passes between her fingers to a pipe behind her.|指の間を通る金属線が背後の水管につながる。
执事|Steward|世話役
聚落 · 代为保管|Settlement · Custody|集落 · 預かり所
胸口检出数条不同年代的身份记录。|Identity records from different eras in the chest.|胸に異なる時代の身分証を複数検出。
拾荒者|Scavenger|拾い屋
下层 · 短期停留|Lower level · Passing through|下層 · 短期滞在
鞋底嵌着尚未凝固的碎陶。|Ceramic shards still setting in the soles of the shoes.|靴底に硬化前の陶片が食い込んでいる。
窗后人|Behind the Glass|窓の向こう
残存服务端|Surviving server|残存サーバー
信号在墙面和舱顶之间往复。|Signal bounces between wall and ceiling.|信号が壁と天井の間を往復。
死信箱|Dead Letter Box|死信箱
非登记 · 接触有风险|Unlisted · Contact risk|未登録 · 接触注意
箱壁有活动的指节。看不见收信方。|Moving knuckles in the casing. No recipient visible.|箱の壁で指の関節が動く。受取人は見えない。
吊车工|Crane Operator|クレーン工
结构维护 · 换班|Structural repair · Shift change|構造保守 · 交代中
护目镜熔在脸上，颌下有一只气阀。|Goggles fused to the face. Air valve under the jaw.|保護眼鏡が顔に融着。顎の下に気弁。
潜井人|Well Diver|潜井士
旧泵房 · 第六班|Old pump house · Sixth shift|旧ポンプ室 · 第六班
肺部进水。一根导管连向上层。|Water in the lungs. One tube leads up to the next level.|肺に浸水。一本の管が上層に伸びる。
养蜂人|Beekeeper|蜂飼い
传讯巢 · 失联|Signal hive · Contact lost|通信巣 · 連絡途絶
有两颗心脏的声纹，节拍不同。|Two distinct heartbeats. Different tempos.|心音二つ。拍が異なる。
`,`
清除型|Cleaner|駆除型
标准驱逐系|Exterminator|標準駆除系
重装驱逐系|Heavy exterminator|重装駆除系
巡线兵|Line patrol|巡線兵
织盾机|Shield weaver|盾織機
修复回收体|Reclaimer|修復回収機
硅基斥候|Silicon scout|珪素斥候
缚网者|Web binder|捕網者
猎团首领|Hunt leader|狩猟団長
上位追猎者|Elite pursuer|上位追跡者
寂阀 · 临时执行体|Hush · Interim enforcer|寂弁 · 臨時執行体
活性施工|Active works|施工活性化
生长前沿提早开始，缩短空闲周期。|Growth fronts start earlier and rest for less time.|生長前線の始動が早まり、休止が短くなる。
薄壳|Thin shell|薄殻
死区的掩护范围减半。|Dead zones offer half their usual cover radius.|死角の保護範囲が半減する。
遗骸升举|Raised remains|遺骸の高架
真实样本都保存在高处的冷架上。|All true samples are on elevated cold racks.|真正試料は全て高所の冷却棚にある。
监听|Wiretap|傍受
深扫越过安静期即触发定位。|Deep scans reveal your position as soon as the quiet window ends.|精密走査の静穏時間が切れると即座に位置を捕捉される。
提前过境|Early crossing|早期通過
巨像提前靠港。|The colossus arrives early.|巨像が通常より早く現れる。
红线|Redline|限界線
增援装填提前，回收体的抢修速度提高。|Reinforcements load sooner. Reclaimers work faster.|増援の装填が早まり、回収機の修復が速くなる。
冷阱|Cold trap|冷却槽
被动散热加快，蒸汽更密。|Faster passive cooling. Denser steam.|自然放熱が速くなる。蒸気が濃い。
匮乏|Shortage|欠乏
残骸箱只剩一个构件。|Each salvage box holds a single part.|残骸箱の中身は部材一つだけ。
倾斜的房间|The Tilted Room|傾いた部屋
校准层 · 找到一条能带回去的信号。|Calibration · Find a signal you can take home.|調整層 · 持ち帰れる信号を見つける。
一封回信用了三十七年。发信地址和收信地址相同。|A reply took thirty-seven years. Both addresses were the same.|返事に三十七年。差出人と受取人は同じ住所だった。
零号泊位|Berth Zero|零番泊地
在灯还亮着的地方停一会儿。|Rest where the lamps still burn.|まだ灯りのある場所でひと息つく。
升降井还认得你的通行码。|The lift still knows your passcode.|昇降機はまだあなたの通行符号を覚えている。
倒悬住区|Inverted Tenements|逆さの住区
窗灯挂在天花板上。下层有人在借电。|Windows light the ceiling. Someone below is borrowing power.|天井に窓明かり。下で誰かが電気を借りている。
水往下流，晾衣绳却在头顶。|Water runs down. Clotheslines hang overhead.|水は下に流れ、物干しは頭上にある。
干海|Dry Sea|干上がった海
沿倒空的水库，追踪仍在呼吸的冷库。|Follow the empty reservoir to a cold room still breathing.|空の貯水場をたどり、まだ呼吸する冷凍庫を探す。
最后一次泄洪，冲走了整条街的门牌。|The last flood took every door number on the street.|最後の放水で通り中の表札が流れた。
造骨场|Bone Foundry|造骨場
一座拱桥正在合拢。用施工体改写支路。|An arch is closing. Use a builder to change the side route.|アーチが閉じる。建設者を使い脇道を変える。
陶壳里有气泡。气泡里有尚未修完的楼。|Bubbles in the ceramic shell. An unfinished building in each one.|陶殻の中に気泡。気泡の中に未完成の建物。
背风脊|Lee Ridge|風裏の脊
沿巨型肋骨上行。断电可以使重装停摆。|Climb the ribs. Cutting power can stop heavy units.|巨大な肋骨を登る。電源を断てば重装機が止まる。
原定七十天的工程，至今没有停机。|Seventy days of work scheduled. The machines never stopped.|工期七十日の予定。機械は今も動き続けている。
垂直档案|Vertical Archive|垂直書庫
在下载阵列与巡猎者之间找出死区。|Find shelter between the download array and the Prowler.|転送列と巡猟機の間に死角を探す。
每一扇窗都是一份尚未注销的命令。|Every window is an order still in force.|窓の数だけ、失効していない命令がある。
寄巢|Borrowed Nest|寄巣
两套猎群在争夺同一条供能线。|Two hunting packs fight for one power line.|二つの群れが給電線を一本奪い合う。
黑壳向城市深处长出第三座钟楼。|A third bell tower grows from the black shell into the city.|黒い殻から第三の鐘楼が都市の奥へ伸びる。
千层之喉|Throat of a Thousand Floors|千層の喉
携密钥下到井心。锁分布在守卫体内外。|Descend with the key. Find locks both on and inside the guardian.|鍵を持って井心へ。錠は守衛の体内と外側にある。
井底可以手动封存。临时密钥的权限仅限本阶域。|The well can be sealed manually. A temporary key works only here.|手動で封印可能。仮鍵の権限はこの階域のみ。
深层阶域|Deep Strata|深層階域
沿分岔的升降井深入。阶域代码决定本次异变协议。|Descend the forked shaft. The stratum code determines the protocols.|分岐する昇降路を下る。変異規約は階域コードで決まる。
没有图册的下一页。|The next page of an atlas that never was.|存在しない地図帳の次のページ。
接入|Connect|接続
第十一年，井里寄来一份薄薄的名册。|In year eleven a thin register came up from the well.|十一年目、井戸から薄い名簿が届いた。
所有在册住民都分到了水。灯下还有十七双没有主人的鞋。|Everyone listed received water. Seventeen pairs of unclaimed shoes stood under the lamp.|名簿に載った人には水が配られた。灯りの下に持ち主のいない靴が十七足。
分发|Distribute|分配
第十六年，七座聚落同时要求建设者停工。|In year sixteen seven settlements told the builders to stop at once.|十六年目、七つの集落が一斉に建設者に停止を命じた。
在它们的边界上，一扇门每天打开两次，又被另一座城焊死。|At their border a gate opens twice a day. Each time another city welds it shut.|境界の扉は日に二度開き、そのたび別の都市が溶接して閉じる。
封存|Seal|封印
第三十二年，有人把烧黑的井盖改成一张桌子。|In year thirty-two someone made the scorched well cover into a table.|三十二年目、焼けた井戸の蓋を誰かが机にした。
没有命令抵达。桌子下面又开始长出一条走廊。|No orders came. Another corridor began to grow beneath the table.|命令は来なかった。机の下でまた廊下が育ち始めた。
交付|Entrust|託す
第四年，没人值守的接口发来一段不完整的呼吸。|In year four an unattended port sent half a breath.|四年目、無人の端末から途切れた息が届いた。
门只开了八秒。脚印从门的两边同时开始。|The gate opened for eight seconds. Footprints began on both sides at once.|扉が開いたのは八秒。足跡は扉の両側から同時に始まった。
清剿|Purge|掃討
定位|Located|捕捉
追踪|Tracked|追跡
回声|Echo|反響
静默|Quiet|静穏
`,`
延伸|Extend|延伸
封闭|Seal off|閉鎖
添构|Build|増設
已发送口令 ·|Code sent ·|符号送信 ·
接头熔断 · 本纪元停止施工|Coupler melted · Construction stopped this epoch|接合部溶断 · この紀の工事は停止
模板暂停 60 秒|Formwork paused for 60 s|型枠が60秒停止
施工预警 ·|Construction alert ·|工事警報 ·
· 11 秒|· 11 s|· 11 秒
结构完成 ·|Structure complete ·|構造完成 ·
执行体退回授权区|Enforcer returns to jurisdiction|執行体が管轄区域に帰還
寂阀 · 无法注销。断网后脱离|Hush · Cannot be erased. Break contact off-grid.|寂弁 · 抹消不可。圏外で離脱せよ
偏转场 · 瞄准头部授权缝|Deflection field · Aim for the head seam|偏向場 · 頭部の認証継ぎ目を狙う
正面护盾 · 切电或绕到背后|Front shield · Cut power or get behind it|前面盾 · 断電または背後に回る
递上执行器|Hand over the actuator|駆動部を差し出す
齿轮还在转。从回收体上拆下来的执行器，插针还很完整。|The gears are still turning. The pins on the recovered actuator are intact.|歯車はまだ回っている。回収機から外した駆動部のピンは傷んでいない。
执行器脱落 · 靠近拾取|Actuator loose · Approach to recover|駆動部が脱落 · 近づいて拾う
禁压熔穿了执行器 · 试试轻射|Overdrive melted the actuator · Try a light shot|禁圧で駆動部が溶けた · 軽射を試す
拾取回收体执行器|Recover actuator|回収機の駆動部を拾う
回收体执行器仍完整|Reclaimer actuator intact|回収機の駆動部は無傷
阶环尚未开放|Ring not yet open|階環は未開放
短讯 · 残响在|Message · Echo at|短報 · 残響の位置
上层|Upper level|上層
没有远征结算|No expedition report|遠征結果なし
向前走 · 空格越过箱架|Move forward · Space to vault the crates|前進 · スペースで箱を跳び越える
面向亮起的结构缝 · 空格攀爬|Face the lit seam · Space to climb|光る継ぎ目を向く · スペースで登る
站上解算台 · 短按 Q 宽扫，长按聚焦|Stand on the survey plate · Tap Q to scan, hold to focus|測量台に立つ · Q 短押しで広域走査、長押しで集束
桥上有闭锁核心 · 瞄准后按住开火再松手|Lock on the bridge · Aim, hold fire, then release|橋の閉鎖核を狙い、射撃を長押しして離す
靠近第一个候选 · 长按 E 读取 5 秒|Approach the first candidate · Hold E for 5 s|最初の候補に近づく · E 長押しで 5 秒読む
跟着白色灯带到冷库，长按 E 深扫|Follow the lights to cold storage · Hold E for a deep scan|光を追って冷凍庫へ · E 長押しで精密走査
到另一端归档井 · 长按 E 直至归档|Reach the far archive lift · Hold E until archived|奥の収蔵井へ · 収蔵完了まで E 長押し
沿灯带走到升降井，选择下一次远征。|Follow the lights to the lift and choose an expedition.|光をたどって昇降機へ。遠征先を選ぶ。
第一封锁 · 破坏供能节点或调度中继|First lock · Destroy a power node or dispatch relay|第一封鎖 · 電源節点か管制中継器を破壊
第二封锁 · 破坏监视塔或造换塔|Second lock · Destroy a watchtower or spawn tower|第二封鎖 · 監視塔か造換塔を破壊
到外环井心插入临时密钥|Insert the temporary key at the outer ring|外環の井心に仮鍵を挿す
扫描巨像，准星对准稳定器|Scan the colossus · Aim at the stabilizers|巨像を走査し、安定器を狙う
接入、分发或向晶格禁压开火|Connect, distribute, or fire a breach shot at the lattice|接続、分配、または格子に限圧解除弾
· 残响可接收密钥|· An echo can take the key|· 残響に鍵を託せる
用蓄压穿射拆掉三座稳定器|Pierce all three stabilizers|蓄圧貫通弾で安定器三つを破壊
向井口内甲禁压开火，穿过破口|Breach the inner plating and go through the hole|井口の内装甲に限圧解除弾を撃ち、穴を通る
用升降台进入上一层|Take the lift up one level|昇降台で一つ上へ
穿射本层造换核心|Pierce the spawn core on this floor|この階の造換核を貫通
乘升降台登上喉环|Ride the lift to the throat ring|昇降台で喉の環へ
对张开的锁使用禁压解除|Use a breach shot on the open lock|開いた錠に限圧解除弾
逆潮 · 蓄压穿射肩部控制节|Undertow · Pierce the shoulder controls|逆潮 · 肩の制御節を貫通
逆潮 · 禁压击中暴露核心两次|Undertow · Land two breach shots on the exposed core|逆潮 · 露出した核に限圧解除弾を二発
序列在缓冲中 · 到任一归档井长按 E|Sequence buffered · Hold E at an archive lift|配列を一時保存 · 収蔵井で E 長押し
短按 Q 读方向 · 在解算台长按 Q 聚焦|Tap Q for bearings · Hold Q on a survey plate|Q で方位を読む · 測量台で Q 長押し
对照信号与痕迹 · 八米内长按 E 深扫|Check traces · Within 8 m hold E for a deep scan|信号と痕跡を照合 · 8 m 以内で E 長押しで精密走査
`,`
守夜前的口信|Word before the watch|夜番前の伝言
留灯|Leave a light|灯りを残す
补一只修复匣|Refill a repair kit|修復箱の補充
临时调校|Quick tune|仮調整
双手调校|Two-handed tuning|両手での調整
未收录的相位|An unlisted phase|未記録の位相
失落接口的地址|A lost port address|失われた端末の位置
静默协定|Pact of silence|静穏協定
退役的结构口令|Retired build code|旧式施工符号
巡检交接表|Patrol handover|巡回引き継ぎ表
一封回信|A reply|返信
还你一盏灯|A light in return|灯りのお返し
引潮|Draw the tide|潮を引く
借一根绝缘杆|Borrow a pole|絶縁棒を借りる
修补护甲|Patch armour|装甲を補修
保留一份扫描|Keep a scan|走査記録を残す
拆解备用匣|Strip a spare kit|予備箱を分解
按住泄压阀|Hold the vent|排気弁を押さえる
借一只接线钳|Borrow pliers|ペンチを借りる
补钉|Patch studs|鋲を直す
让吊车再响一遍|Sound the crane|クレーンを鳴らす
交换观测副本|Trade a reading|観測記録の交換
短接信号屏蔽|Bypass shielding|遮蔽を短絡
看一眼蜂巢|Inspect a hive|蜂の巣を見る
挂一层空壳|Wear an empty shell|抜け殻をまとう
带刺的记录|A barbed record|とげのある記録
暂置身份|Lend an identity|仮の身分
绝缘护板|Insulation plate|絶縁板
漏电图|Leakage chart|漏電図
施工印章|Builder's stamp|施工印
构件 × 1|Part × 1|部材 × 1
修复单元 × 1|Repair unit × 1|修復ユニット × 1
立即恢复 35 完整度|Restore 35 integrity now|耐久値を即時35回復
两组中继静默 75 秒|Silence both relay groups for 75 s|中継二系統を75秒停止
辨认本层供电链|Show power links here|この階の給電系を表示
揭示本层候选置信度|Show candidate confidence here|この階の候補の確度を表示
本层构造带宽 +1|+1 build capacity here|この階の施工帯域 +1
下次远征散热加快|Faster cooling next trip|次の遠征で放熱加速
下次入场更难被侦测|Harder to detect next trip|次の入場時に発見されにくい
下次远征抵消一次致命伤|Survive one lethal hit next trip|次の遠征で致命傷を一度防ぐ
下次入场显示设施|Show facilities on next entry|次の入場時に設備を表示
下次远征携带一道口令|Bring a code on your next trip|次の遠征に符号を一つ持ち込む
下一段残响的记录|A record of the next echo|次の残響の記録
下次远征辨认候选置信度|Candidate confidence next trip|次の遠征で候補の確度を表示
构件|Parts|部材
修复单元|Repair units|修復ユニット
扫描副本|Scan copy|走査の写し
凭约定|By promise|約束
没有这项约定|No agreement|約束なし
本纪元已换过|Already traded this epoch|この紀は交換済み
构件不足|Short of parts|部材不足
没有修复单元|No repair units|修復ユニットなし
还没有可以交换的扫描|No scans to trade|交換できる記録なし
完整度已满|Integrity full|耐久値は満タン
修复单元已满|Repair units full|修復ユニット満載
构件已满|Parts full|部材満載
中继已静默|Relay already quiet|中継停止中
已经掌握供电链|Power links known|給電系は判明済み
已有置信度线索|Confidence known|確度は判明済み
带宽已满|Capacity full|帯域上限
已有界面口令|Code already held|端末符号あり
已安排同类服务|Already arranged|手配済み
供电缆在低处。先切细缆，附近的重装和监视塔会同时熄灭。|Power lines run low. Cut the thin one first to shut down the nearby heavies and watchtowers.|給電線は足元。細い線を先に切れば付近の重装機と監視塔が一緒に止まる。
`,`
白梯展开|Ladder lowering|白い梯子が降りる
白梯收起|Ladder retracting|白い梯子が上がる
卵膜开裂|Egg membrane tearing|卵膜が裂ける
投放缆绷紧|A cable pulls taut|降下索が張る
接驳缆断裂|Umbilical severed|接続索が切れる
巡猎者扫线 · 位置已上传|Prowler · Position transmitted|巡猟機の走査線 · 位置が送信された
投下卵鞘 · 破坏亮起的孵化舱|Egg cases descending · Pierce the lit pods|卵鞘降下 · 光る孵化槽を破壊
小队下降 · 穿射相连的下载脊|Squad inbound · Pierce the connected spine|小隊降下 · 接続先の転送脊を貫く
三枚卵鞘坠落。猎团的呼叫再也没有了回应。|Three egg cases fell. Nothing answered the call of the hunting pack again.|三つの卵鞘が落ちた。狩猟団の呼び声に答えるものはもういない。
孵化停止 · 猎团失去补充|Hatchery silent · No pack reinforcements|孵化停止 · 狩猟団の補充停止
下载中止 · 全域停机 03:00|Downloads interrupted · Sector offline 03:00|転送中断 · 全域停止 03:00
Q 扫描巨像的路线和节点|Q Scan the route and its nodes|Q 巨像の経路と節を走査
阴影躲避监视 · 白梯登台 · 击中进气栅会喷出热尘|Hide in its shadow · Take the white ladder · Hitting the intake vents hot dust|影で監視を避け、白い梯子で上へ · 吸気口を撃つと熱塵が噴出
躲开扫线 · 穿射三条下载脊可切断增援|Evade the sweep · Pierce three spines to stop reinforcements|走査線を避ける · 転送脊を三つ貫くと増援が止まる
轻射丝结脱身 · 穿射三座孵化舱阻断猎团|Shoot knots to escape · Pierce three pods to stop the pack|糸の結び目を軽射で切る · 孵化槽を三つ貫くと狩猟団が止まる
靠港|Berthed in|接岸まで
离港|Departure in|出港まで
下潜|Descent in|潜航まで
牧潮核心 · 禁压解除|Tide Call core · Breach|潮笛の核 · 限圧解除
控制节 · 蓄压穿射|Control joint · Pierce|制御節 · 蓄圧貫通
进气栅 · 禁止开火|Intake grille · Hold fire|吸気口 · 射撃禁止
孵化舱 · 穿射|Brood pod · Pierce|孵化槽 · 貫通
下载脊 · 穿射|Download spine · Pierce|転送脊 · 貫通
逆潮 · 控制节已断 · 禁压核心两次|Undertow · Joints down · Breach core twice|逆潮 · 制御節切断 · 核に限圧解除を二発
逆潮 · 穿射肩部两枚控制节|Undertow · Pierce both shoulder controls|逆潮 · 両肩の制御節を貫通
逆潮 · 跪伏 · 禁压命中核心两次|Undertow · Kneeling · Breach core twice|逆潮 · 膝をついた · 核に限圧解除を二発
胸甲正在展开|Chest armour opening|胸部装甲が展開中
核心仍在发信 · 还需一次禁压|Core transmitting · One more breach|核は発信中 · 限圧解除をもう一発
牧潮断讯 · 滤尘者恢复自主|Tide Call lost · Sifter autonomous|潮笛途絶 · 濾塵機が自律を回復
逆潮|Undertow|逆潮
解除了牧潮信号。它把下一步落在了渔网之外。|The call broke off. Its next step fell clear of the net.|潮笛が途絶えた。次の一歩は網を避けた。
滤尘者逆向排气 · 离开低处|Sifter backdraft · Seek higher ground|濾塵機が逆噴射 · 低地を離れる
断开|Severed|切断
· 沉降|· Settling|· 沈降
三处脊椎失去连接。所有下载同时中止。|Three spines disconnected. All downloads halted at once.|脊節三つ切断。全転送が同時に停止。
滤尘者即将离开 · 维护梯等你下去|Sifter departing · Take the service ladder down|濾塵機が離脱 · 整備梯子で降りる
远处 · 立柱在移动|Distant movement · A column walks|遠方 · 柱が歩いている
· 阴影避开监视，白梯通向测绘台|· Hide in shadow, climb the white ladder to survey|· 影で監視を避け、白い梯子で測量台へ
· 腹部已开放|· Belly open|· 腹部開放
两枚控制节都已脱落。禁压击中核心两次。|Both joints are off. Breach the core twice.|両節が脱落。核に限圧解除を二発。
滤尘者的两肩各有一枚控制节。|One control joint on each shoulder of the Sifter.|濾塵機の両肩に制御節が一つずつ。
已交付|Delivered|引き渡し済み
带回记录|Return with the record|記録を持ち帰る
进行中|In progress|進行中
现场记录|Field record|現場記録
已选择|Chosen|選択済み
见闻|Witnessed|見聞
未竟|Unfinished|未完
听说|Overheard|聞き書き
联系中断|Contact lost|連絡途絶
序列归档|Sequences archived|収蔵結果
校准与权限|Calibration and access|調整と権限
纪元推进|Epoch change|紀の経過
城市变化|City changes|都市の変化
没有可归档的序列|No sequence to archive|収蔵できる配列なし
终端锁仍在工作|Terminal lock still active|端末錠は作動中
年|years|年
周|weeks|週
断潮 · 旧渔网|Broken Tide · Old net|断潮 · 古い網
五个信号从测绘带上消失了。岸边只剩一截旧渔网。|Five signals vanished from the strip. A piece of old net stayed on shore.|測量帯から五つの信号が消えた。岸には古い網の切れ端。
断潮 · 未竟|Broken Tide · Unfinished|断潮 · 未完
等你回来，电台已经换了频率。|By the time you returned, the radio had changed frequency.|戻った時には無線の周波数が変わっていた。
井底 ·|Well bottom ·|井底 ·
校准结束|Calibration complete|調整完了
重构完成|Rebuilt|再構成完了
井心下载|Well core download|井心部の転送
井底回声|Echo at the bottom|井底の反響
主动撤回|Withdrew|自主撤退
已接入零号泊位。可从升降井重访校准层。|Connected to Berth Zero. Revisit calibration via the lift.|零番泊地に接続。昇降機から調整層に戻れる。
校准样本入库。实地取证从旧居带开始。|Training sample stored. Field work starts in the Old Quarter.|調整試料を収蔵。旧居帯から本調査開始。
跨过|Elapsed|経過
。缓冲丢失|. Buffer lost|。仮保存喪失
条。原路已不复存在。|. The old path is gone.|件。元の道はもうない。
终端停止回应。你仍然没有整座城的地图。|The terminal fell silent. You still have no map of the whole city.|端末は沈黙した。今も都市全体の地図はない。
归档|Archive|収蔵
条。离开|. Away for|件。不在
。新支路已经焊上。|. New branches welded on.|。新しい支路が溶接された。
缓冲丢失|Buffer lost|仮保存喪失
条。井门关闭了|. Lift sealed for|件。井戸の閉鎖期間
校准样本 · 不计入阶域|Training sample · Not counted|調整試料 · 階域の対象外
跳过校准|Skip calibration|調整を省略
深层记录 +|Deep records +|深層記録 +
真序列 +|True sequences +|真正配列 +
条|entries|件
没有携带序列|No sequence carried|配列なし
零号泊位已接通|Berth Zero linked|零番泊地に接続
下一组协议已生成|New protocols generated|次の規約を生成
深层记录已保存。构件与修复单元留在原层。|Record saved. Parts and repair units remain in the stratum.|深層の記録を保存した。部材と修復ユニットは元の階層に残る。
记录中断。仍可沿原路重试。|Recording interrupted. The same route is available again.|記録が途絶えた。同じ経路で再挑戦できる。
深层补给已归还|Deep supplies returned|深層用の物資を返却
协议与路线保留|Protocols and route retained|規約と経路を保持
井内检查点保留|Well checkpoint kept|井戸の中継点を保持
井壁重新封合|Shaft resealed|井壁が再閉鎖
保留|Kept|保持
处旧灼痕|old scorch marks|か所の焼け跡
支路重新焊接|Branches rewelded|支路を再溶接
已获得的权限保留|Existing access retained|取得済みの権限を維持
校准层不推进纪元|No epoch change in calibration|調整層では紀が進まない
她把旧约定刻在了灯座下面。|She etched the old promise under the lamp stand.|彼女は古い約束を灯座の下に刻んだ。
她又给那个不露面的换芯人留了一双手套。|Another pair of gloves for the unseen hand that changes the wick.|姿を見せない灯芯の交換人に、また手袋を一組残した。
两只手同时握住了焊枪。|Two hands took hold of the torch together.|両手がそろって溶接機を握った。
厨房的铲子自己翻了面。她在门外看了一会儿。|A spatula turned itself over. She watched from the kitchen door.|へらが勝手に裏返った。彼女は台所の外からしばらく眺めた。
只有右手还记得要熄灯。|Only the right hand remembered to put out the light.|灯りを消すことを覚えていたのは右手だけ。
名册第七行的字被改过一次。|The seventh line of the register was amended once.|名簿の七行目は一度書き換えられた。
名册封存，机器删除了自己的名字。|The list was sealed. The machine erased its own name.|名簿は封じられ、機械は自らの名を消した。
上行缆传来一声迟到的「准予换岗」。|At last, the uplink answered. “Relief authorized.”|上り回線から遅れて「交代を許可」の声が届いた。
旧哨兵第一次走到了桥的另一端。|The old sentry reached the far end of the bridge for the first time.|古い番兵が初めて橋の向こうへ渡った。
旧命令过期后的又一年。他仍在这里。|Another year since the order expired. He is still here.|命令が失効してまた一年。彼はまだここにいる。
保育冷库　灯芯换过了一次。值班簿上多出一行铅笔字。|Cold nursery　A new wick. Another line in pencil on the duty log.|保育冷凍庫　灯芯が一度交換された。当番簿に鉛筆で一行増えた。
断潮营　五根绝缘杆从水面上消失了。|Broken Tide　Five poles vanished from the water.|断潮の野営地　絶縁棒五本が水面から消えた。
断潮营　泵房换了新叶轮。水里还是有铁味。|Broken Tide　A new impeller. The water still tastes of iron.|断潮の野営地　ポンプに新しい羽根車。水はまだ鉄の味がする。
断潮营　零号泊位的甲板边，多了五根绝缘杆。|Broken Tide　Five poles now line the edge of Berth Zero.|断潮の野営地　零番泊地の甲板の縁に絶縁棒が五本増えた。
`,`
乘升降台|Ride lift|昇降台
沿结构缝|Climb seam|継ぎ目を通り
上行|Up|上昇
下行|Down|下降
交谈 ·|Talk ·|話す ·
按住深扫 ·|Hold to deep scan ·|長押しで精密走査 ·
秒|s|秒
按住归档 · 10 秒|Hold to archive · 10 s|長押しで収蔵 · 10 秒
归档井未激活 · 先深扫|Lift offline · Deep scan first|収蔵井停止 · 先に精密走査
按住插入临时密钥|Hold to insert temporary key|長押しで仮鍵を挿す
锚点 · 再次暂存|Anchor · Save again|錨点 · 再保存
锚点 · 修复与暂存|Anchor · Repair and save|錨点 · 修復と保存
撤回泊位 · 放弃缓冲|Return to berth · Lose buffer|泊地に戻る · 仮保存を破棄
改接滤水机|Reroute water filter|浄水器をつなぎ替える
接通广播 · 分发|Go on air · Distribute|放送に接続 · 分配
拆下井盖|Remove well cover|井戸の蓋を外す
统治局 · 接入|Authority · Connect|統治局 · 接続
残响 · 交付|Echo · Entrust|残響 · 託す
仅能归档已确认的序列|Only verified sequences can be archived|確認した配列だけ収蔵可能
巡检封锁 · 先瘫痪附近中继|Patrol lock · Disable a nearby relay first|巡回封鎖 · 付近の中継器を先に止める
构件 +|Parts +|部材 +
· 修复单元 +1|· Repair units +1|· 修復ユニット +1
记录已接收。没有完整的人格签名。|Record received. No complete personality signature.|受領。完全な人格署名は存在しない。
站稳后再交谈|Find your footing to talk|足場を確保してから話す
两道封锁仍未全部解除|Both locks must be released|封鎖を二つとも解除する
先打穿旁边的薄隔板，露出配电线|Pierce the thin panel nearby to expose the feed|脇の薄板を貫き、配電線を露出させる
泵机已经断电，无法转接|No pump power · Cannot switch|ポンプ電源停止 · 切替不能
上行缆被封住 · 需要穿透外壳|Uplink sealed · Pierce the casing|上り回線は封鎖中 · 外殻を貫通
贴着听筒的板还没穿孔|Pierce the panel by the receiver|受話器の脇の板を貫通
先扫描刻声板的电源|Scan the recording plate's power source first|先に録音板の電源を走査
灯座由一面检修板封住。|A service panel covers the lamp socket.|灯座は点検板に覆われている。
深扫已中断 · 网络保留记录|Deep scan interrupted · The network remembers|精密走査中断 · 記録は網に残る
真序列已缓冲 · 归档井亮起，长按接入 10 秒|Sequence buffered · Hold at a lit lift for 10 s|真正配列を仮保存 · 点灯した井戸で 10 秒長押し
撤离前失去完整度，缓冲将清空|If integrity fails before extraction, the buffer is lost|撤収前に耐久値を失うと仮保存が消える
诱饵 · 相位矛盾。已显露附近三个节点|Decoy · Phase mismatch. Three nodes revealed|囮 · 位相矛盾。周囲の三節点を表示
构造带宽 +1 · 冷库西侧货梯可用|Build capacity +1 · West freight lift ready|施工帯域 +1 · 冷凍庫西の貨物機が稼働
链路断开 · 保持视线与距离|Link lost · Stay close and keep it in sight|切断 · 視線と距離を保つ
已过静默期 · 信号外泄|Quiet window over · Signal leaking|静穏時間終了 · 信号漏出
井盖已卸下 · 接入广播阵列可分发权限|Cover removed · Connect to the array to distribute access|蓋を外した · 放送列で権限を分配可能
转接中断 · 滤水机失去供电|Reroute interrupted · Filter lost power|切替中断 · 浄水器が停電
备用电源接通 · 水泵独立运转|Backup connected · Pump running independently|予備電源接続 · ポンプ自律稼働
相位稳定|Steady phase|位相安定
相位抖动|Phase jitter|位相振動
相位游移|Phase drift|位相変動
冷库仍在耗电|Cold store still drawing power|冷凍庫は通電中
旧管线通向保育舱|Old pipe to nursery|保育槽へ延びる旧管
近期换过的滤片|Filter recently replaced|交換されたばかりの濾材
有极慢的呼吸|Very slow breathing|ごく遅い呼吸
导管被齐根切断|Tubes severed at the base|導管が根元から切断
拓扑闭环，接在死网|Closed loop on a dead network|途絶した網の閉回路
维护日期从未改变|Maintenance date unchanged|整備日付に変化なし
心跳与水泵同频|Heartbeat in sync with pump|心拍とポンプが同期
候选|Candidate|候補
`,`
升降井 · 选择阶域|Lift · Choose stratum|昇降井 · 階域選択
维护台 · 校准与存档|Service · Tune and save|整備台 · 調整と保存
档案桌 · 手记与年表|Desk · Notes and history|記録卓 · 手記と年表
旧测距台|Old survey plate|旧測距台
废弃施工面|Abandoned works|工事跡
保育冷库|Cold nursery|保育冷凍庫
归档井|Archive lift|収蔵井
施工体 · 闭锁核心|Builder · Lock core|建設者 · 閉鎖核
解算台 · 短距|Survey plate · Near|測量台 · 近距離
解算台 · 冷库|Survey plate · Cold store|測量台 · 冷凍庫
折叠工具箱|Folding tool case|折り畳み工具箱
暂存锚点|Save anchor|保存錨点
归档井 · 零号泊位|Archive lift · Berth Zero|収蔵井 · 零番泊地
悬楼廊|Hanging walk|懸垂廊
采光井|Lightwell|採光井
配电台|Switchboard|配電盤
旧供水栈|Old water pier|旧給水桟橋
隔离房|Isolation room|隔離室
溢流室|Spillway|越流室
泵机厅|Pump hall|ポンプ室
虹吸楼|Siphon house|サイフォン棟
塘底|Basin floor|池底
干船坞|Dry dock|乾ドック
烧结床|Sinter bed|焼結床
拉坯台|Potter's wheel|ろくろ台
热泥池|Hot clay pool|熱泥池
半拱|Half arch|半アーチ
冷却鳍|Cooling fin|冷却板
模架|Formwork|型枠
窄梯|Narrow stair|狭い階段
新壳房|New shell|新殻室
溶接室|Welding room|溶接室
脊柱|Spine|脊柱
盲文库|Braille stacks|点字書庫
母塔|Mother tower|母塔
空书架|Empty shelves|空の書架
胶片仓|Film store|フィルム庫
索引塔|Index tower|索引塔
饲育台|Feeding deck|飼育台
孵化层|Brood floor|孵化層
密网|Tight mesh|密網
沉钟|Sunken bell|沈鐘
脱壳廊|Moult hall|脱皮廊
升降井|Lift shaft|昇降井
维护锚|Service anchor|整備錨点
观测台|Lookout|観測台
沉默庭|Silent court|沈黙の庭
西|W|西
西南|SW|南西
南|S|南
东南|SE|南東
东|E|東
西侧|West|西側
下游|Lower|下流
中央|Centre|中央
上游|Upper|上流
东侧|East|東側
外廊|Outer walk|外廊
背廊|Rear walk|裏廊
主台|Main deck|主台
明廊|Lit walk|明廊
高廊|High walk|高廊
背侧|Back|背面
廊端|Hall end|廊端
中层|Mid level|中層
侧间|Side room|脇室
末端|Far end|末端
西北|NW|北西
北侧|North|北側
尽头|End|突き当たり
东北|NE|北東
北|N|北
`,`
入口井 · 主动撤回|Entry · Withdraw|入口井 · 撤退
建设者信标|Builder beacon|建設者標識
解算台 ·|Survey plate ·|測量台 ·
储备箱|Supply box|備蓄箱
远基线测绘仪|Far baseline|遠方基線計
横向基线测绘仪|Cross baseline|横断基線計
归档井 · 西|Archive lift · West|収蔵井 · 西
归档井 · 东|Archive lift · East|収蔵井 · 東
断网壳 · 死区|Dead shell · Off-grid|圏外殻 · 死角
储备锚点|Reserve anchor|予備錨点
回收匣|Salvage case|回収箱
残响 · 0|Echo · 0|残響 · 0
滤水机 · 备用联接|Water filter · Backup link|浄水器 · 予備接続
断潮营|Broken Tide|断潮の野営地
有人回应|Someone answers|応答あり
裂开的信箱|Cracked mailbox|ひび割れた郵便箱
中转电台|Relay radio|中継無線機
维护体 · 灯芯库|Tender · Wick locker|整備機 · 灯芯庫
第七个名字|Seventh name|七番目の名
滤尘者 · 冷却鳍|Sifter · Cooling fin|濾塵機 · 冷却板
过期的上行缆|Expired uplink|失効した上り回線
盲文库 · 刻声板|Braille stacks · Voice plate|点字書庫 · 録音板
旧式回收匣|Old salvage case|旧式回収箱
滤尘者 · 清洁平台|Sifter · Service platform|濾塵機 · 清掃台
牧潮 · 逆潮控制信标|Tide Call · Undertow beacon|潮笛 · 逆潮制御標識
黏连层 · 井口|Adhesion layer · Rim|癒着層 · 井口
第一道门 · 能源|Gate I · Power|第一門 · 電源
第二道门 · 感知|Gate II · Perception|第二門 · 感知
外环 · 井心|Outer ring · Centre|外環 · 井心
外环 · 落足|Outer ring · Footing|外環 · 足場
外环 · 捕网|Outer ring · Snare|外環 · 捕網
外环 · 左腕|Outer ring · Left wrist|外環 · 左手首
外环 · 右腕|Outer ring · Right wrist|外環 · 右手首
外环 · 旧阀|Outer ring · Old valve|外環 · 旧弁
外环 · 冷井|Outer ring · Cold well|外環 · 冷井
外环 · 后脊|Outer ring · Spine|外環 · 背骨
供能门 · 切掉节点或中继|Power lock · Cut node or relay|電源門 · 節点か中継を断つ
感知门 · 拆掉监视塔或造换塔|Sensor lock · Destroy watchtower or spawn tower|感知門 · 監視塔か造換塔を破壊
电介质储箱|Dielectric tank|誘電槽
入口井 · 返回|Entry lift · Return|入口井 · 帰還
残响 · 04|Echo · 04|残響 · 04
井心 · 访问接口|Centre · Access interface|井心 · 接続口
外环锚点|Outer ring anchor|外環錨点
高压储罐|Pressure tank|高圧槽
腔室锚点|Inner chamber anchor|内腔錨点
核心锚点|Core anchor|中枢錨点
统治局接口 · 接入|Authority port · Connect|統治局端末 · 接続
广播阵列 · 拆下井盖|Broadcast array · Remove cover|放送列 · 蓋を外す
残响终端 · 交付|Echo terminal · Entrust|残響端末 · 託す
控制晶格 · 禁压封存|Control lattice · Breach to seal|制御格子 · 限圧解除で封印
绕到升降台入口|Go round to the lift entrance|昇降台の入口に回る
本层造换核心仍在工作|Spawn core on this floor still active|この階の造換核が作動中
没有可用的修复单元|No repair unit available|使用できる修復ユニットなし
修复单元已接入|Repair unit connected|修復ユニット接続
测绘标记已移除|Survey mark removed|測量印を削除
测绘标记 ·|Survey mark ·|測量印 ·
后坐撞击|Recoil impact|反動衝突
高度跌落|Long fall|高所からの落下
坠入深井|Lost in the shaft|井戸へ落下
`,`
监视塔|Watchtower|監視塔
调度中继|Dispatch relay|管制中継器
供能节点|Power node|電源節点
造换塔|Spawn tower|造換塔
供能缆束|Power bundle|給電線束
孵化舱|Brood pod|孵化槽
抢修|Repairing|修復中
停机|Down|停止
断裂|Broken|断裂
断电|Unpowered|停電
断链|Severed|断線
下载|Downloading|転送中
有盾 · 从背后穿射|Shielded · Pierce from behind|盾あり · 背後から貫通
装填|Loading|装填中
失电|No power|電力なし
轻射切断|Cut with a tap|軽射で切断
连至护盾|Feeds shield|盾に接続
在线|Online|稼働
天线正面有盾 · 切断供能或绕后穿射|Antenna shielded · Cut power or pierce from behind|正面に盾 · 断電か背後から貫通
节点有装甲 · 轻射可切开细缆|Armoured node · Tap fire to cut thin cables|装甲節点 · 細い線は軽射で切断可能
下载中断|Download interrupted|転送中断
裸缆切断 · 重装停摆 16 秒|Wire cut · Heavies disabled for 16 s|露出線切断 · 重装機が16秒停止
孵化舱熄灭 · 猎团失去补充|Brood pod dark · No pack reinforcements|孵化槽停止 · 狩猟団の補充停止
造换塔停机 04:00 · 一分钟后可能抢修|Tower down 04:00 · Repairs possible after a minute|造換塔停止 04:00 · 一分後に修復の恐れ
断电 · 护盾熄灭|Power cut · Shield down|停電 · 盾が消失
断链 · 区域失去指挥|Link cut · No local command|断線 · 区域の指揮停止
· 同链停机 02:00|· Linked units down 02:00|· 同系統停止 02:00
监视中止 · 视域断开|Surveillance down · Line of sight broken|監視停止 · 視界切断
四层网络静默 ·|All four layers quiet ·|四層網静穏 ·
重新上线|Back online|再稼働
追猎者接入 · 切断中继或藏进死区|Pursuer connected · Cut a relay or hide off-grid|追跡者接続 · 中継を断つか死角に隠れる
长时间交火 · 调度加速，脱离或切中继|Long fight · Dispatch speeding up. Break away or cut a relay|長期交戦 · 管制加速。離脱か中継を切断
回收体接近造换塔 · 可以打断|Reclaimer approaching tower · Interrupt it|回収機が造換塔に接近 · 妨害可能
孵化舱开启|Brood pod opening|孵化槽開放
造换塔正在下载追猎者|Tower downloading a pursuer|造換塔が追跡者を転送中
造换塔下载 · 命中可中断|Tower downloading · Shoot to interrupt|造換塔転送中 · 命中で中断
向前|Forward|前進
向左|Left|左移動
后退|Back|後退
向右|Right|右移動
冲刺|Sprint|ダッシュ
慢行|Walk|歩く
轻推摇杆|Ease the stick forward|スティックを軽く倒す
跨越 / 攀爬|Jump / Climb|飛び越し・登攀
扫描 / 聚焦|Scan / Focus|走査・集束
交互 / 深扫|Interact / Deep scan|操作・精密走査
开火 / 蓄压|Fire / Charge|射撃・蓄圧
屏息瞄准|Steady aim|息を止めて照準
近身推击|Shove|突き放す
修复|Repair|修復
测绘与手记|Survey and notes|測量と手記
标下脚边|Mark footing|足元に印をつける
全局光照|Global illumination|大域照明
暂停|Pause|一時停止
向左看|Look left|左を見る
向右看|Look right|右を見る
抬头|Look up|上を向く
低头|Look down|下を向く
`,`
灯芯|The Wick|灯芯
你来的时候，灯亮着吗？|Was the lamp on when you arrived?|着いた時、灯りはついてたかい。
每晚有人来换灯芯。手套搁在那儿，几十年了，还没沾过灰。你下去时，替我看看灯座。|Someone changes the wick nightly. No dust on those gloves in decades. Check the socket for me?|毎晩誰かが灯芯を替える。あの手袋、何十年もほこり一つない。下で灯座を見てきてくれないかい。
旧居带的断网壳里。顺着旧电线走，检修板薄得很。|In a dead shell in the Old Quarter. Follow the wire. The service panel's thin.|旧居帯の圏外殻だよ。古い線をたどって。点検板は薄いよ。
检修板后，一台拇指大的维护体在卷钨丝。指令只有一条。「她睡以后，替我留灯。」|A thumb-sized tender winds tungsten behind the panel. One instruction. “After she sleeps, leave a light for me.”|点検板の裏で親指大の整備機がタングステン線を巻く。命令は一つ。「彼女が眠ったら、灯りを残してくれ」
记录换芯指令|Record its orders|交換命令を記録する
这声音……我听过。还有人和它一起过来吗？|That voice… I know it. Did anyone come with it?|この声……知ってるよ。一緒に誰か来たかい。
放出旧录音|Play the old tape|古い録音を流す
是他的声音。都过了这么久，还是不肯说完那句晚安。|That's him. All these years and he still can't finish saying good night.|あの人の声だ。こんなにたっても、おやすみの一言を最後まで言わないね。
把手套留在灯边|Leave the gloves by the lamp|灯りのそばに手袋を置く
那就还放一双吧。他手小，总爱套两层。|Another pair, then. Small hands. He always wore two.|じゃ、もう一組置こう。手が小さくて、いつも二重にはめてた。
要是不嫌绕，回来时从亮着的那头走。|If you don't mind the detour, come back by the lit end.|遠回りでもよければ、灯りのある方から帰っておいで。
替身|Spare Body|替えの体
搭把手。左边这只，刚才忘了怎么松开。|Give me a hand. Lefty just forgot how to let go.|手を貸して。左が放し方を忘れた。
再换一副身体，没准连你也忘了。生长带的冷却鳍上有活性合金。完整的回收体执行器也行。|One more body and I might forget you. Live alloy on a Growth Belt fin, or a whole reclaimer actuator. Either works.|次に体を替えたらあんたも忘れるかも。生長帯の冷却板にある活性合金か、無傷の回収機の駆動部が欲しい。
摸过冷却鳍，趁它没冷透，掰最薄的那一片。别割伤手。|Snap off the thinnest fin while it's warm. Mind your fingers.|冷める前に一番薄い板を折り取って。手を切るなよ。
一片金属正随冷却液收缩。钳口张合时，它也跟着动。|Metal contracts with the coolant. As the jaws open and close, it follows.|冷却液に合わせて縮む金属片。挟み具の開閉をまねる。
取下活性合金|Take the live alloy|活性合金を取る
接口正好。你枪里的散热片也裂了，要不要先给你补上？|Fits. Your gun has a cracked heat sink too. Patch yours first?|ぴったり。あんたの銃も放熱板が割れてる。先に直す？
放进她的左手|Place in her left hand|左手に渡す
别动。你看，它记得该怎么握手了。|Hold still. See? It remembers how to shake hands.|動くな。ほら、握手の仕方を覚えてた。
修补散热片|Patch the heat sink|放熱板を補修
够你往返一次了。锤子递给我，右边这只手还行。|One round trip. Pass the hammer. Right arm still works.|一往復はもつよ。金槌を取って。右はまだ動く。
托来客转卖|Sell through a visitor|旅人に売却を頼む
三片构件，托人带上来了。账两清。左手这事，回头再说。|Three parts delivered. We're square. The hand can wait.|部材が三つ届いた。勘定は済んだ。左手はまた今度。
焊枪放远点儿。上回有个客人把自己的影子点着了。|Keep clear of the torch. Last customer set his shadow on fire.|溶接機から離れて。前の客は自分の影に火をつけた。
错位的名字|The Displaced Name|ずれた名前
姓名。……不必了。你在第七行站了七秒。|Name. …Unnecessary. You stood at line seven for seven seconds.|氏名を。……不要です。七行目の前に七秒立ちましたね。
旧居带有面刻名的墙。它记得第七个人，我的名册把那一行留给了我。带一份拓本回来。|Names carved in an Old Quarter wall. It knows the seventh person. My register puts me there. Bring a rubbing.|旧居帯に名前を刻んだ壁があります。七人目を覚えています。名簿のその行には私。拓本をお願いします。
去另一座断网壳。字在墙面最下方，离地一只手掌。|The other dead shell. Bottom of the wall, a hand above the floor.|別の圏外殻へ。文字は壁の下、床から手の幅一つ分。
墙上刻着「弥」。备份中同一行却写着「抄录者」。两份都带有实验室的校验印。|The wall reads Mi. The backup lists Scribe on that line. Both carry the lab seal.|壁には「弥」。控えの同じ行には「筆記係」。どちらにも研究室の照合印。
拓下第七行|Take a rubbing|七行目を写す
只剩一行空位。请指定以哪一份为准。|One line left. Which should stand?|残り一行です。どちらを正としますか。
把拓本压在名册上|Lay it on the register|名簿に拓本を重ねる
弥。已登记。第七行……我现在可以把这个名字念给你听了。|Mi. Registered. Line seven… I can read you the name now.|弥。登録。七行目……これで、この名前を読み上げられます。
合上名册|Close the register|名簿を閉じる
我没有出生日期。作为录入设备，我会注销自己。拓本留在封套里。|I have no birth date. As an input device, I shall delete my entry. The rubbing stays in its sleeve.|私に生年月日はない。入力装置として自分を抹消します。拓本は封筒に。
名字被念到的时候，人可以不在这里。|One can be absent when one's name is read.|名前を呼ばれる時、本人はここにいなくてもいい。
还站在这里的人|Still at His Post|まだここに立つ人
请留步。你上次经过这里，是在一年前，还是十年前？|Please halt. Was it one year since you passed here, or ten?|お待ちを。前にここを通ったのは、一年前ですか。十年前ですか。
来换岗的人没到。集积带有一束上行缆，外壳还能打开。请替我看看命令有没有到期。|Relief never came. There's an uplink in the Hives with an intact cover. See if my order has expired.|交代が来ない。集積帯の上り回線は外殻が開きます。命令の期限を確認してほしい。
那根线在孵化层的上行侧。打开外壳，读一下最后一条命令。|Uplink side of the brood floor. Open the shell and read the last order.|孵化層の上り側。殻を開き、最後の命令を読んでください。
「换岗申请，已受理。」报文重复了十万次。收件端已拆除。|“Relief request received.” Repeated a hundred thousand times. Receiving end dismantled.|「交代申請を受理」十万回反復。受信端末は撤去済み。
接回最后一条报文|Recover last message|最後の報文をつなぐ
请下令。我知道你没有权限。我的权限也早过期了。|Your orders, please. I know you lack authority. Mine expired long ago.|命令を。権限がないのは承知です。私の権限もとうに切れました。
修复回路|Repair circuit|回路を修復
准予换岗。……很久以前，我就让过一个没有通行码的孩子过桥。|Relief authorized. …Long ago I let a child without a pass cross the bridge.|交代許可。……ずっと前、通行証のない子を橋に通しました。
拔掉线缆|Unplug cable|線を抜く
第一次擅离岗位，是为了送那个孩子过桥。这一次，我想去看看桥那边。|I first left my post to take that child across. This time I want to see the other side.|初めて任務を離れたのは、あの子を渡すため。今度は向こう岸を見たい。
把报文交还给他|Return his message|報文を返す
上次放行没有通行码的孩子，日志里记着错误。今天我把那条记录改成了值勤。|Letting a child through without a pass was logged as an error. Today I amended it to duty.|通行証のない子を通した記録には「誤り」と。今日、「勤務」に直しました。
通行许可仍然有效。慢走。|Your pass remains valid. Safe travels.|通行許可は有効です。お気をつけて。
你知道给死人送信，最难的是什么吗？|Know the hardest part of delivering letters to the dead?|死んだ人に手紙を届ける時、一番困ること、分かる？
有时候送到了。有人签收。然后你得去找寄件人。|Sometimes they arrive. Someone signs. Then you have to find the sender.|時々、届くの。誰かが受け取る。今度は差出人を探さなきゃ。
走过来。再近一步。|Come here. A step closer.|こっちだ。もう一歩。
空响和实响差半拍。眼睛坏了以后，反而没再走错楼层。|Hollow and solid, half a beat apart. Haven't missed a floor since I lost my sight.|空洞とは半拍の差。目が見えなくなってから階を間違えたことがない。
杯子别放下。|Keep the cup up.|コップを下ろさないで。
这一滴要等三分钟。以前下头有个海，听说有人在上面睡觉。|Three minutes a drop. There was a sea below. People used to sleep on it, they say.|一滴に三分。下には昔、海があった。人がその上で寝たってさ。
你们的灯，一晚吃多少电？|How much power do your lamps eat in a night?|そっちの灯りは一晩にどれだけ電気を食う。
甲胄里有四个旧字。东亚重工。没听过？我也没去过。|Four old characters inside my armour. Toha Heavy Industries. Never heard of it? Never been there myself.|鎧の裏に古い字が四つ。東亜重工。知らないか。俺も行ったことはない。
托付|Trusted|信頼
记得你|Remembered|顔なじみ
交换过|Traded|交換済み
陌生|Stranger|初対面
`,`
货梯 · 检查断电原因|Freight lift · Check outage|貨物昇降機 · 停電を調べる
未投递 ·|Undelivered ·|未配達 ·
分拣台已接通 · 向北乘吊篮|Sorter online · Take the north basket|仕分け台接続 · 北の籠へ
收讯灯 · 朝向|Receiver · Face|受信灯 · 方位
° 再聚焦|° and focus again|° で再集束
两束信号重合 · 远端吊篮已接通|Bearings intersect · Far basket powered|二信号が交差 · 遠方の籠に通電
测距 1 / 2 · 去另一座台对准同一盏灯|Reading 1 / 2 · Aim at that light from the other plate|測距 1 / 2 · 別の台から同じ灯りを狙う
读码头在隔板后 · 先打出穿孔|Reader behind panel · Pierce it first|裏に読取機 · まず板を貫く
退件正在传送 · 东侧检票廊开启|Return in transit · East ticket hall open|返送中 · 東改札廊を開放
信号被隔板遮住 · 换个角度对准孔内|Panel blocks signal · Find a clear angle through the hole|板で信号が遮断 · 角度を変え穴を狙う
退件已到站|Return delivered|返送便が到着
右侧测距台有一封退件|Returned mail on the right survey plate|右の測距台に返送便
隔板后有一枚读码头|A reader behind the panel|板の裏に読取機
归档井右侧 · 签收迟到的回信|Right of archive lift · Sign for the late reply|収蔵井の右 · 遅れた返信を受け取る
没有构造带宽 · 南侧低压回廊有梯子|No build capacity · Ladder in the south low-pressure walk|施工帯域なし · 南の低圧廊に梯子
七号货梯开始运行|Freight lift 7 online|七号貨物機が稼働
退件正在途中|Return en route|返送便が移動中
隔板后的读码头仍未接通|Reader still offline behind the panel|板の裏の読取機が未接続
需要两座测距台的读数|Readings needed at both survey plates|両方の測距台で測定が必要
测距台 · 等待两道信号|Survey plate · Awaiting two bearings|測距台 · 二つの信号を待機
施工面 · 隔板后的读码头|Works · Reader behind the panel|工事面 · 板の裏の読取機
冷库西侧 · 七号货梯|West of cold store · Freight lift 7|冷凍庫西 · 七号貨物機
三十七年的回信|Thirty-seven Years in the Mail|三十七年越しの返事
回邮灯已接通。七层十四室将只亮一盏床头灯。|Return light on. Floor seven, room fourteen. Only the bedside lamp will burn.|返信灯に接続。七階十四号室には枕元の灯りだけがともる。
回邮灯已接通 · 七层十四室|Return light on · Floor 7, room 14|返信灯接続 · 七階十四号室
回到近端测距台 · 对准同一盏灯聚焦|Return to the near plate · Focus on that same light|近い方の測距台に戻り、同じ灯りに集束
沿桥到远端测距台 · 再次聚焦|Cross to the far survey plate · Focus again|橋を渡って遠い測距台へ · 再集束
在测距台向|At the plate face|測距台で方位
° 长按 Q 聚焦|° and hold Q to focus|° へ Q 長押しで集束
沿原桥返回 · 前往闭锁核心|Return across the bridge · Approach the lock core|来た橋を戻り、閉鎖核へ
从远端台向北 · 乘吊篮到分拣台|North of the far plate · Take the basket to the sorter|遠方の台から北へ · 籠で仕分け台へ
沿原路乘吊篮回到桥面|Ride the basket back to the bridge|籠で橋まで引き返す
读取分拣台的退件章|Read the return stamp on the sorter|仕分け台で返送印を読む
到高塔尽头乘吊篮|Take the basket at the end of the tower|高塔の奥で籠に乗る
原路返回施工面|Go back to the construction front|工事面へ引き返す
沿气动管线取回退件|Follow the air tube to the returned mail|気送管沿いに返送便を回収
对准孔内读码头 · 长按 Q 聚焦|Aim through the hole · Hold Q on the reader|穴の奥の読取機を狙い Q 長押し
隔板后有信号 · 蓄压穿射中心|Signal behind panel · Pierce the centre|板の裏に信号 · 中心を蓄圧貫通
沿高桥向东 · 从上层接通货梯|Go east on the high bridge · Power the lift from above|高架橋を東へ · 上から貨物機に通電
沿高桥到值班室 · 桌上有本簿子|Cross the high bridge to the log on the duty desk|高架橋を通り当直室へ · 卓上の日誌
走到低压回廊尽头 · 爬上投递竖井|End of low-pressure walk · Climb the mail shaft|低圧廊の奥へ · 配達井を登る
沿桥向东回到保育冷库|East across the bridge to the cold nursery|橋を東へ渡り保育冷凍庫に戻る
乘七号货梯到上层|Take freight lift 7 up|七号貨物機で上へ
接通七号货梯或沿低压回廊攀爬|Start lift 7 or climb via the low-pressure walk|七号貨物機を動かすか低圧廊を登る
沿南侧低压回廊攀爬|Climb via the south low-pressure walk|南の低圧廊を登る
`,`
门内的第二道门|A Door Behind a Door|扉の中の扉
居室的门框从外面焊死。门后还有一扇门。|A room welded shut from outside. Behind its door, another door.|外から溶接された居室の扉。その奥にもう一枚。
内门的焊缝朝着屋里。墙上最后一行字写着「风从上面来」。|The inner weld faces the room. Last words on the wall, “Wind comes from above.”|内扉の継ぎ目は室内を向いている。壁の最後の言葉は「風は上から来る」。
排水管上的家|Home on a Drainpipe|排水管の上の家
三代焊缝。一排用刀尖划下的身高。|Three generations of welds. Heights marked with a knife tip.|三代の溶接跡。刃先で刻んだ背丈が並ぶ。
净水器被拆成了零件。最上面那道刻痕，是站在它上面划的。|The purifier is in pieces. Someone stood on it to make the highest mark.|浄水器は分解済み。一番高い印はその上に立って刻まれた。
邻居的灯|The Neighbour's Lamp|隣の灯り
定时开关累计接通四千一百二十九次。|Timer activations to date, 4,129.|タイマーの通電回数、四千百二十九。
相邻两间的用电都记在同一户名下。亮灯的那间很久没有开过门了。|Both rooms draw power on one account. The door to the lit room hasn't opened for years.|隣り合う二室の電力は同じ家の名義。明かりのある方の扉は長い間開いていない。
结构说明书|Structural Manual|構造説明書
维修贴纸换过六种文字，最后两张是手写的。|Maintenance labels in six scripts. Last two handwritten.|整備票に六種の文字。最後の二枚は手書き。
「不要相信会自己长出来的路。」下面的小字是「过桥的时候别停」。|“Never trust a road that grows on its own.” In smaller print, “Keep moving on bridges.”|「勝手に育つ道を信じるな」下に小さく「橋の上で止まるな」。
水线|Waterline|水位線
椅子倒扣在天花板下，绑绳里的盐已经结晶。|A chair tied upside down to the ceiling. Salt crystals in the rope.|天井から逆さの椅子。結び縄の中で塩が結晶化している。
最高水位还在上面十三米。有人把一只空杯子捆在了椅子腿上。|High water mark thirteen metres higher. An empty cup tied to a chair leg.|最高水位はさらに十三メートル上。椅子の脚に空のコップがくくってある。
轮到你了|Your Turn|次はあなた
两只连着细线的旧听筒。线的中段被砌进了墙。|Two old receivers on a thin wire. Its middle section set into a wall.|細い線でつながる二つの古い受話器。途中は壁の中。
听筒的外壳上刻着「等我敲两下」。墙的另一面没有房间。|“Wait for two knocks” scratched into the case. No room on the other side.|筐体に「二度叩くまで待って」とある。壁の向こうに部屋はない。
一天的拱|An Arch a Day|一日のアーチ
一排巴掌大的拱模。每一只都比前一只多一节。|Palm-sized forms in a row. Each has one more section than the last.|手のひら大のアーチ型。隣へ一つ進むごとに一節増える。
最后一只两端没有合拢。注记写着「明天再试」。|The last one doesn't meet in the middle. A note reads “Try again tomorrow.”|最後の一つは両端が合わない。メモは「明日もう一度」。
冷却三班|Cooling Shift Three|冷却第三班
挂钩上还剩三副隔热手套。左手都磨穿了。|Three pairs of heat gloves still hanging. Every left glove worn through.|耐熱手袋が三組残る。いずれも左に穴が開いている。
操作台只有一把右手用的拉杆。他们用左手扶住什么？|Only one right-hand lever on the console. What did they steady with the left?|操作台には右手用のレバーが一本。左手で何を支えていたのか。
鳍上的鸟|Birds on the Fins|ひれの鳥
薄陶片折成带翅膀的东西，串在降温管上。|Thin ceramic folded into wings, strung along a coolant pipe.|薄い陶片を翼の形に折り、冷却管に通してある。
逆风时它们会碰在一起。这是上一个工程队留下的换班铃。|They touch in a headwind. A shift bell left by the last crew.|向かい風で触れ合う。前の工事班が残した交代の鐘。
借来的影子|Borrowed Shade|借りた影
热土里半埋着一只保温箱，箱盖向着日光。|An insulated box half buried in hot earth. Lid facing the light.|熱い土に半分埋まる保温箱。蓋は光を向いている。
测温条每隔几天就骤降一次。有人按巨像的脚步来计算阴凉。|Temperature drops sharply every few days. Someone timed the shade by a colossus's steps.|数日ごとに温度が急落する。誰かが巨像の歩みで日陰を計っていた。
对面|Across|向かい側
一截残桥朝着实墙伸出去。有人往断口抹了白灰。|A broken span reaches for a solid wall. White lime on the break.|残った橋が壁へ伸びている。断面に石灰が塗られた。
墙上白灰的成分完全相同。两层原本是连着的。|The lime on the wall matches. The two levels were joined once.|壁の石灰と成分が一致。二層はかつてつながっていた。
空安全带|Empty Harness|空の安全帯
吊带内侧缝着少量人造头发。带扣仍然扣紧。|Synthetic hairs sewn inside the sling. Buckle still fastened.|吊り帯の裏に少しだけ人工毛髪が縫われている。留め具は閉じたまま。
下方有六百米净空。卷扬机每晚准时把吊带送下去一次。|Six hundred metres clear below. The winch lowers the sling once each night, on time.|下は六百メートルの空洞。毎晩同じ時刻に巻き上げ機が帯を一度降ろす。
拒收|Refused|受取拒否
下载座旁堆着一捆小片。每片都是同一个姓名。|A sheaf of slips by the download dock. One name repeated.|転送座の脇に小片が一束。どれも同じ名前。
末片没有接电的触点。有人在上面用针刻了一个「不」字。|The last has no contacts. A needle scratched one word into it. “No.”|最後の一枚だけ接点がない。針で「否」と刻んである。
同一个梦|The Same Dream|同じ夢
三个并联的头托向内弯曲，仿佛要听见彼此。|Three headrests wired in parallel. They bend in as if to listen.|並列に接続された三つの頭受け。互いの声を聞くように内側へ曲がる。
三个端口都在发送。没有一个在接收。|All three ports transmitting. None receiving.|三端子とも送信中。受信はゼロ。
孵化记录|Brood Log|孵化記録
七枚壳，六道由内向外的裂缝。|Seven shells. Six split from within.|殻が七つ。内から外への割れ目が六つ。
第七枚曾经被人打开，再用铜线缝好。里面放着一把钥匙。|Someone opened the seventh and stitched it shut with copper. A key inside.|七つ目は誰かが開け、銅線で縫い戻した。中に鍵が一本。
敌人的工具|The Enemy's Tools|敵の道具
两套刀具互不兼容。第三把的握柄上钻了两组孔。|Two incompatible sets of blades. The third grip has holes for both.|互換性のない刃物が二組。三本目の柄には両方の穴。
工具的磨损连续了十一年。操作它的手换过许多次。|Eleven years of steady wear. Many changes of hands.|摩耗は十一年分続いている。使う手は何度も変わった。
缺席者|Absent|不在者
储存柜被逐个清空。每扇门背后都沾着拆封的指纹。|Lockers emptied one at a time. Prints on the back of every opened door.|順に空にされた収納庫。どの扉の裏にも開封時の指紋。
第八柜没有门，只有一张从内侧伸出来的纸签。|No door on locker eight. A paper tag reaching out from within.|八番の扉はない。中から紙札が突き出している。
在此静默|Silence Here|ここでは静粛に
铜钟没有舌。表面连一处击痕也没有。|A bronze bell without a clapper. No mark of a blow.|舌のない銅鐘。打った跡は一つもない。
钟内记录着大量求援信号。它一直用人耳听不到的频率呼叫。|Calls for help fill its log. It has been ringing beyond human hearing.|中には大量の救難信号。人には聞こえない周波数で呼び続けていた。
当天有效|One Day Only|当日限り
一张盖着红印的临时通行证。|Temporary pass with a red stamp.|赤い印のある仮通行証。
背面有一百多张重叠的日期贴。这个人每天都走了过去。|Over a hundred date labels layered on the back. This person crossed every day.|裏には百枚を超す日付票。毎日渡っていた。
分母|Denominator|分母
四根导线里只有三根通电。第四根留出了一个人站立的位置。|Three of four wires live. The fourth leaves room for someone to stand.|四本の導線のうち三本に通電。四本目は一人分の場所を空けている。
操作说明只有一句话。「要让他们都到场。」|One line of instructions. “Everyone must be present.”|手順は一行。「全員をそろえること」
接缝处|At the Seam|継ぎ目
井壁有一条手工修过的划痕。|A scratch in the shaft wall mended by hand.|井壁に手作業で直した傷。
修补材料来自更早的井。井壁在保留自己被修补过的证据。|Filler from an older well. The wall keeps evidence of its repairs.|補修材はさらに古い井戸のもの。壁が補修の証拠を残している。
空名册|Empty Register|空の名簿
夹板上写满了编号，姓名栏没有一个字。|A clipboard full of numbers. Every name field blank.|板に番号が並ぶ。氏名欄は全て白紙。
斜光下能辨出笔尖留下的压痕。上面那一张被人撕走了。|Pen marks show in slanting light. Someone tore off the top sheet.|斜光で筆圧の跡が見える。上の紙は破り取られた。
一口气|One Breath|ひと息
应急呼吸机没有接在任何人身上。|Emergency respirator connected to no one.|誰にもつながれていない緊急呼吸器。
一根软管伸进井壁。每过三分钟，井会借走一口气。|A hose runs into the wall. Every three minutes the well takes a breath on loan.|管は井壁の中へ。三分に一度、井戸がひと息借りていく。
未定|Pending|未定
终端旁放着一把折叠椅，铰链上没有灰尘。|A folding chair by the terminal. Not a speck of dust on the hinge.|端末の脇に折り畳み椅子。蝶番にほこりはない。
椅子对着回去的方向。坐在这里的人一直能看到那座桥。|It faces the way back. From here the bridge never goes out of sight.|帰る方を向いた椅子。座ると橋がずっと見える。
倾斜的吊床|Tilted Hammock|傾いた寝床
固定扣曾向上挪过两次。|The upper fastening was moved twice.|固定具を上に移した跡が二つ。
每次屋子再斜一点，他们就把床的另一端抬高一点。|Each time the room tilted further they raised the other end of the bed.|部屋が傾くたび、寝床の反対側を少し上げていた。
退件章|Return Stamp|返送印
原址，七层十四室。新址，七层十四室。|Old address, 7th floor, room 14. New address, 7th floor, room 14.|旧住所、七階十四号室。新住所、七階十四号室。
两枚地址章之间，整整盖了三十七个年戳。最后一个还没干。|Thirty-seven year stamps between the addresses. The last is still wet.|住所印の間に年印が三十七個。最後の一つはまだ乾いていない。
半截铅笔|Half a Pencil|短い鉛筆
投递筒里掉出来一支铅笔。尾端刻着一个很小的「上」字。|A pencil dropped from the mail tube. A tiny “up” carved in its end.|気送管から落ちた鉛筆。末端に小さく「上」とある。
削过的木屑还夹在信封里。拿反了，才看清那是个门牌。|Shavings inside the envelope. Turned upside down, the mark is a door number.|削りくずがまだ封筒に挟まっている。逆に持つと部屋番号だと分かった。
值夜簿|Night Book|夜勤簿
「妈，回来的时候别开顶灯，我换夜班了。」|“Mum, leave the ceiling light off when you get back. I'm on nights.”|「母さん、帰ってきたら天井の灯りつけないで。夜勤になった」
同一行字写了两遍。下面那遍压得深，用掉了半张纸。|The same line twice. The second pressed hard enough to use half a page.|同じ一文が二度。後の一文は強い筆圧で半ページを占める。
信纸背后有几个朝上指的箭头。|Arrows on the back of the letter point up.|便箋の裏に上向きの矢印が数本。
「一直没开。床绳给你收紧了两格。」|“Never turned it on. Tightened your hammock two notches.”|「ずっと消してあるよ。寝床のひもを二つ詰めておいた」
`,`
迟到的自检|A Late Self-Test|遅い自己診断
如果你能听见我，帮我数一数墙上有几个接口。|If you hear me, count the ports on the wall.|聞こえているなら、壁の端子がいくつあるか数えて。
别接最亮的那个。我已经在那里试过一次。|Not the brightest one. I tried that one already.|一番明るいのにはつながないで。そこは一度試した。
备份的代价|The Cost of a Copy|複製の代価
施工体记得上一座桥的尺寸。我让它照着修，省掉了三年。|The builder remembered the last bridge. I reused its measurements. Saved three years.|建設者が前の橋の寸法を覚えていた。同じように造らせて三年節約した。
桥下那排门可能还会用到。你过来时，替我看看。|We may still need the doors under it. Look for me when you cross.|橋の下の扉はまだ使うかもしれない。渡る時に見ておいて。
同名进程|Process of the Same Name|同名プロセス
有两个我在要求写入。她比我早醒七分钟。|There are two of me asking to write. She woke seven minutes first.|二人の私が書き込みを求めてる。彼女は七分先に目を覚ました。
我切断了她的电。假如你先听见的是她，她大概会给你同样的解释。|I cut her power. If you heard her first, she'll have told you the same thing.|私が彼女の電源を切った。先に彼女に会っていたら、たぶん同じ説明を聞いたね。
收信地址|Delivery Address|宛先
井里那把锁只认一段时间内的权限。给我一小部分就够。|The lock in the well accepts rights for a short time. Let me have just a little.|井戸の錠は一時的な権限しか受け付けない。少しだけでいい。
至于门那边是谁，我也要等它开了才知道。|I won't know who's behind it either until it opens.|扉の向こうに誰がいるか、開くまで私にも分からない。
五个接口。第二个有电，外壳内侧熔穿。第三个插口没有积灰。|Five ports. Second live, casing melted from within. Third port free of dust.|五端子。二番に通電、内側から外殻溶断。三番にはほこりがない。
好。少接一次，我就能多留一会儿。|Good. One fewer connection. I can stay a little longer.|よかった。一度つながずに済めば、もう少しいられる。
你数到了五个？我走的时候，那里只有四个。|Five? There were four when I left.|五つ？　私が出た時は四つだったのに。
上一座桥的工程图上，十一扇门标成了同一个房间。|Eleven doors share one room number in the old bridge plan.|旧橋の図面で十一の扉が同室を示している。
等等。桥底下有一排……|Wait. Under the bridge there's a row of…|待って。橋の下に一列の……
如果门还在，就别告诉我门后有什么。|If the doors are still there, don't tell me what's behind them.|扉が残っていても、中のことは言わないで。
相同签名。左侧进程比右侧早启动四百二十秒。电源由第三处切断。|Identical signatures. Left started 420 seconds earlier. Third party cut power.|署名一致。左は右より四百二十秒先に起動。電力は第三者が遮断。
你也想把我关掉。至少等我备完这一段。|You want me off too. At least let me save this bit.|あなたも私を止めたいのね。ここだけは保存させて。
我没说那是第一次。你听见几遍了？|I never said it was the first time. How many times have you heard this?|初めてだとは言ってない。これで何度聞いた？
收信端请求临时权限。通信只能维持一次。无法核实接收者身份。|Receiver requests temporary access. Single connection. Identity unverified.|受信側が仮権限を要求。通信は一度限り。身元照合不能。
来不及了。把地址留下。|Too late. Leave the address.|間に合わない。住所を残して。
你只要开一次。别替我把门撑着。|Just open it once. Don't hold it for me.|一度開けるだけでいい。私のために扉を押さえないで。
`,`
接入中断 ·|Link interrupted ·|接続中断 ·
灯还亮着 · 应急修复已用|Lamp still lit · Emergency repair spent|灯りはまだある · 緊急修復を消費
校准保护 · 已牵回平台|Calibration safety · Pulled back on deck|調整層の保護 · 足場に復帰
近端测距台|Near survey plate|近い測距台
远端测距台|Far survey plate|遠い測距台
吊篮底座|Basket base|籠の土台
回程分拣台|Return sorter|返送仕分け台
隔板后的读码头|Reader behind panel|板の裏の読取機
检票廊|Ticket hall|改札廊
气动投递井|Air mail shaft|気送井
悬挂收讯灯|Hanging receiver|吊り受信灯
七号货梯|Freight lift 7|七号貨物機
低压回廊|Low-pressure walk|低圧廊
信袋支架|Bag rack|郵袋台
投递竖井|Mail shaft|配達井
投递竖井 · 井口|Mail shaft · Top|配達井 · 井口
空置值班室|Empty duty room|無人の当直室
七号货梯 · 上层|Freight lift 7 · Upper|七号貨物機 · 上層
货梯 · 接入一格带宽|Freight lift · Use 1 build capacity|貨物機 · 施工帯域を1枠接続
从上层接通货梯|Power lift from above|上から貨物機に通電
断潮|Broken Tide|断潮
借电的，还是收电费的？把枪口挪开。网里有五颗心在跳。|Here to borrow power or send a bill? Lower that gun. Five hearts beating in the net.|電気を借りに？　集金か？　銃を下ろせ。網には心臓が五つ。
闸口那台造换塔和我们的泵共用一根线。先扫一眼，再决定拆什么。泵停了，我们就得走。|The gate tower shares our pump line. Scan it before you start pulling things down. If the pump stops, we leave.|水門の造換塔とうちのポンプは同じ線だ。壊す前に走査しろ。ポンプが止まれば引っ越しだ。
断塔能换几分钟。要断中继，记得先穿开薄板，给滤水机换条线。|Hit the tower for a few minutes' peace. Going for the relay? Pierce the panel and reroute our filter first.|塔を止めれば数分稼げる。中継を切るなら先に薄板を抜いて浄水器の線を替えろ。
水声停下来的时候，谁都不敢说话。你们上头，还讲不讲还电？|When the water fell silent, nobody spoke. Up there, do you pay back the power you borrow?|水音が消えると皆黙る。上じゃ借りた電気は返すのか。
把绝缘杆插回岸上|Plant the pole on shore|岸に絶縁棒を戻す
再织一张网。今天从漏电最多的地方下手。|Weave another net. Start where it leaks worst.|もう一網編もう。今日は一番漏れてる所からだ。
网还在。渔师决定守住旧供电潮道。|The net stayed. The fishers held the old power channel.|網は残った。漁師は古い給電水路を守ることにした。
递出泊位通行码|Offer a berth pass|泊地の通行証を渡す
老的留下看一夜潮。让年轻的先走，我来断后。|We'll watch one last tide. Young ones first. I'll bring up the rear.|年寄りは潮をもう一晩見る。若いのが先だ。俺は最後に行く。
断潮营拆下五根绝缘杆，在零号泊位支起一张网。|Broken Tide pulled five poles and strung its net at Berth Zero.|断潮の五人は絶縁棒を抜き、零番泊地に網を張った。
让他们自己决定|Leave it to them|判断を任せる
那就掷一只垫圈。竖着才算留下。|We'll toss a washer. Stay if it lands on edge.|座金を投げる。立ったら残るぞ。
垫圈滚进了水里。|The washer rolled into the water.|座金は水へ転がった。
熄灯以前|Before Lights Out|消灯前
小点声。底下的门一亮，就有人下来。|Keep it down. Light up that door and someone comes down.|お静かに。下の扉が光ると誰か降りてきます。
去供电夹层看看造换塔和中继。断一个，够我搬床。两个都断，泵也会停。|Find the tower and relay on the power deck. Cut one to move the beds. Both and we lose the pump.|給電層の造換塔と中継器を。一つ切れば寝台を運べます。両方ならポンプも止まります。
扫过中继才看得懂缆束。别忘了，塔停了一分钟，就有东西来修。|Scan the relay to read the wiring. A minute after shutdown something will come to fix the tower.|走査すれば中継の配線が読めます。塔の停止一分後には何かが直しに来ます。
床搬完了。现在轮到我这盏灯了。|Beds are clear. Only my lamp left.|寝台を運び終えました。次は私の灯りです。
留下最后一只灯泡|Leave the last bulb|最後の電球を残す
我把它挂在门外。找床的人到这里就认得了。|I'll hang it outside. Anyone needing a bed will recognize it.|戸口に下げます。寝台を探す方の目印に。
最后一间病室的门牌仍亮着。|The last ward sign stays lit.|最後の病室の表札はともったまま。
拧下灯泡|Unscrew the bulb|電球を外す
很好。今晚楼下第一回不用闭眼睡觉。|Good. Tonight, for once, they can sleep downstairs with their eyes open.|よかった。今夜は下の方々も初めて目を開けたまま眠れます。
执事在黑暗中记下了四张空床。|In the dark the steward noted four vacant beds.|暗闇で世話役は空き寝台を四つ記した。
水尺|Water Gauge|水位標
我听见水在往上走。你能看见上面吗？|I hear the water climbing. Can you see up there?|水が上る音がする。上が見えるか？
两台测绘仪。请从不同高度读两次。这里的水尺永远指着昨天。|Two instruments. Two readings at different heights, please. This gauge always reads yesterday.|測量器は二台。高さを変えて二度読んでくれ。ここの目盛りはいつも昨日を指す。
站近仪器聚焦。远基线和横向基线都能用。|Focus near the instruments. Far and cross baselines both work.|計器の近くで集束。遠方基線も横断基線も使える。
两个读数相差三层。海没有退，是我们沉下去了。|Three floors apart. We sank. The sea was where it always was.|三階分の差だ。海は引いていない。こっちが沈んだんだ。
在水尺上刻下今天|Notch today's level|今日の水位を刻む
等到它没过这道印，我就上岸。|When it covers that mark I'll come ashore.|そこまで水が来たら岸へ上がろう。
一条新水线压住了旧读数。|A fresh waterline covered the old reading.|新たな水位線が古い値を覆った。
松开浮标|Release buoy|浮標を放す
你看，还没到顶。再潜一次。|See? Still rising. I'll dive again.|ほら、まだ上がってる。もう一度潜るよ。
一只浮标漂进没有水的楼层。|A buoy floated into a waterless floor.|浮標が水のない階へ漂着した。
借来的肺|Borrowed Lungs|借りた肺
我的呼吸声，听起来像你的脚步。怪吧。|My breath sounds like your footfalls. Odd, isn't it?|息の音があんたの足音に似てる。変だね。
中转电台还能录音。替我带一口气过去。别替我签名字。|Relay radio still records. Take it a breath for me. Leave my name off.|中継機はまだ録音できる。息を一つ届けて。署名はしないでくれ。
找还亮着的中转电台，把那口气放进去。别接入候选样本。|Put the breath in a radio that still has a light. Avoid the samples.|まだ光る中継機に息を入れて。候補試料につながないで。
电台回了两口气。那边也有人在等。|Radio sent two breaths back. Someone's waiting there too.|無線から息が二つ返った。向こうも待ってるんだ。
把回声还给他|Give back the echo|反響を返す
离得不远。我能听出他换了根管子。|He's close. I can tell he's changed pipes.|近いな。管を替えたのが分かる。
拾荒者把两段呼吸放在一起。|The scavenger set two breaths side by side.|拾い屋は二つの息を並べた。
按下静音|Press mute|消音する
别急着关死。留一点电给下一个人。|Don't shut it down. Save some power for the next person.|切らないで。次の人に電気を少し残して。
电台留下了一段空白。|The radio kept a stretch of silence.|無線に空白が残った。
不是给我的信|Someone Else's Letter|私宛てではない手紙
这个信箱是焊死的。寄信的人已经在墙里面了。|Box is welded shut. Sender's inside the wall now.|箱は溶接済み。出した人はもう壁の中。
裂口里掉出一封信。把它送进中转电台。读不读，随你。|Letter fell out through a crack. Get it to the radio. Read it if you like.|割れ目から落ちた手紙を中継機へ。読んでもいいよ。
先在这层的裂信箱取信，再去电台。信封上的观测窗还能用。|Cracked box first, then the radio. There's a viewing window in the envelope.|先にこの階のひび割れた箱。それから無線機。封筒の小窓はまだ使える。
收件人问，写信的人还在修桥吗？|The recipient wants to know if the writer's still fixing the bridge.|受取人が聞いてる。書いた人はまだ橋を直してるのかって。
告诉她落款日期|Show her the date|日付を教える
那年桥还没合拢。她应该知道了。|The bridge was still open that year. She should know now.|あの年はまだ橋がつながってなかった。もう分かったはずだよ。
收件人烧掉了最后半张信纸。|The recipient burned the last half sheet.|受取人は最後の半枚を焼いた。
原样交出回执|Pass the receipt intact|受領票をそのまま渡す
信送到了。铁丝给你，邮票留给我。|Delivered. Wire's yours. Leave me the stamp.|届いた。針金はあげる。切手は私に。
回执上出现了第二个指印。|A second print on the receipt.|受領票に二つ目の指の跡。
`,`
浇筑期|The Pour|打設期
吊钩一天比一天低。下面的家还没搬空。|Hook drops every day. Homes below still occupied.|日に日に鈎が下がる。下の家はまだ空いてない。
去一处施工面看着它合拢。要是等不及，打断接头也行。|Watch a construction front close. In a hurry? Break its coupler.|工事面が閉じるのを見届けろ。急ぐなら継ぎ手を壊してもいい。
施工开始前有警报。离开落点，留在能看清吊臂的地方。|Warning before work starts. Stay clear of the drop, with a view of the boom.|施工前に警報が鳴る。落下点を離れ、腕が見える場所にいろ。
最后一趟吊篮已经空了。我要把吊钩留在哪儿？|Last basket came up empty. Where should I leave the hook?|最後の籠は空だった。鈎はどこへ？
拉起吊钩|Raise the hook|鈎を上げる
楼下的人抬头就看得见它。|They'll see it when they look up.|下の連中が見上げりゃ分かる。
沉重的吊钩成了路标。|A heavy hook became a landmark.|重い鈎が道標になった。
把吊篮放到底|Lower basket all the way|籠を底まで下ろす
还有一位。抱着一把椅子，非让椅子先进来。|One more passenger. Carrying a chair. Insists it goes first.|まだ一人いた。椅子を抱えて、椅子から先に乗せろって。
吊篮比报表多跑了一趟。|One more trip than the manifest showed.|報告より籠は一往復多かった。
第三扇窗|The Third Window|三番の窓
我管六百扇窗。第三扇从不回报天气。|I serve six hundred windows. The third never reports weather.|窓を六百枚管理しています。三番だけ天候を報告しません。
找到一处真实的样本。接入以后别急着归档，回来告诉我外面怎样了。|Find a true sample. Before you archive it, tell me how things are outside.|真正試料を一つ。接続したら、収蔵する前に外の様子を教えてください。
深扫能读出真假。来回这一趟，序列还在你身上。|Deep scan to verify. You keep the sequence both ways.|精密走査で真偽を照合。往復しても配列は手元に残ります。
里面有呼吸。允许我把第三扇窗也打开吗？|Breathing inside. May I open window three too?|中に息遣いが。三番の窓も開けていいですか。
拉下遮光板|Draw the shade|遮光板を下ろす
我改成夜班。呼吸声会小一点。|Switching to night shift. Breathing will be quieter.|夜勤に移行。呼吸音が小さくなります。
窗口的灯光不再外泄。|Light no longer leaks from the window.|窓から光が漏れなくなった。
打开窗扣|Release latch|窓の留め具を開く
室外温度，第一次收到。和室内一样。|First outdoor reading. Same as inside.|外気温を初めて受信。室温と同じです。
测温记录断了几百年后继续写入。|Temperature logging resumed after centuries.|数百年ぶりに温度が記録された。
过桥的人|The Crossing|橋を渡る人
脚底的铁片会响。巡猎者认得这种脚步。|Metal on the soles. The Prowler knows that sound.|靴底の鉄片が鳴る。巡猟機はその足音を知っている。
看它从上面过去。等它俯身停靠，或者打断那边的监视塔，我就能带孩子走。|Watch it pass above. When it kneels, or if you break that watchtower, I'll take the children.|頭上を見て。あれがかがむか、監視塔が壊れたら子供を連れていく。
过境时，望向它的腹部扫描。错过了，就去打掉一座监视塔。|Scan its belly as it passes. Missed it? Take down a watchtower.|通過中に腹を走査。逃したら監視塔を一つ壊して。
大家都过去了。最后一双鞋还在这儿。|Everyone's across. One pair of shoes left.|みんな渡った。靴が一足残ってる。
把鞋放在桥头|Set them by the bridge|橋の端に置く
留下也好。等他回来，还认得这里。|Good. He'll know where he is when he comes back.|いいね。戻ったらここだと分かる。
鞋底朝天，挡住了桥头的警示灯。|Upturned soles hid the warning light by the bridge.|上を向く靴底が橋の警告灯を隠した。
把鞋带系在她腰上|Tie them at her waist|腰に靴ひもを結ぶ
他长得快。下次见面，也许穿不上了。|He's growing fast. May be too big for them next time.|成長が早いから、今度会う時にはもう履けないかも。
没有脚步，铁片却一直在响。|No footfalls. The plates keep ringing.|足音はない。鉄片だけが鳴り続ける。
墙后的声音|A Voice Through the Wall|壁の向こうの声
有人隔着墙学我说话。每一句，都慢七秒。|Someone through the wall repeats what I say. Seven seconds late.|壁越しに誰かが私の声をまねる。どの言葉も七秒遅れて。
去检查盲文库旁的刻声板。扫它的供电，再打一个孔看看。我不敢给它开门。|Check the voice plate by the Braille stacks. Scan its power and pierce a hole. I dare not open the door.|点字書庫の録音板を。電源を走査し穴を開けてください。扉を開けるのが怖い。
墙面有一只旧听筒。隔板后面还有温度，找一找热源。|Old receiver on the wall. Heat behind the panel. Find the source.|壁に古い受話器。板の裏はまだ温かい。熱源を探して。
七秒到了。你现在听到的是我，还是它？|Seven seconds. Are you hearing me now, or it?|七秒です。今聞いているのは私ですか。向こうですか。
把两条声道接在一起|Link the channels|音声をつなぐ
……有人隔着墙学我说话。有人隔着墙学我说话。|…Someone through the wall repeats what I say. Someone through the wall repeats what I say.|……壁越しに誰かが私の声をまねる。壁越しに誰かが私の声をまねる。
两条声道以七秒的间隔轮流值守。|Two channels take turns every seven seconds.|二つの回線が七秒おきに交代する。
断开回放|End playback|再生を切る
我第一次听清了自己的风扇。|For the first time I can hear my fan clearly.|初めて自分のファンの音がはっきり聞こえました。
最后一句话没有传回来。|The last sentence never came back.|最後の一言は返らなかった。
空白签名|Unsigned|空白の署名
寄件人缺失。请交付一段有误的记录。|Sender missing. Please provide an erroneous record.|差出人不明。誤った記録をご提出ください。
给它一份诱饵的深扫结果，或用两份现场痕迹证明记录有误。|Submit a deep scan of a decoy or prove the error with two traces.|囮の精密走査、または現場の痕跡二つで誤りを証明。
靠近样本周围的微小痕迹进行扫描。记录留在你手里。|Scan up close for tiny traces around a sample. The record stays with you.|試料の周りの小さな痕跡を近くで走査。記録は手元に残ります。
错误已核实。是否连同发现错误的人一并删除？|Error verified. Delete the person who found it as well?|誤りを確認。発見者も削除しますか。
保留署名|Keep signature|署名を残す
递送成功。下次见面，将称呼你为故障。|Delivered. On your next visit you will be addressed as Fault.|配達完了。次からあなたを故障と呼びます。
信箱给一个错误留下了名字。|The letter box gave an error a name.|箱は誤りに名前を残した。
抹去署名|Erase signature|署名を消す
无此人。收件人已转移。|No such person. Recipient transferred.|該当者なし。受取人は移転。
记录通过了没有签名的审查。|An unsigned record cleared inspection.|署名のない記録が審査を通った。
脱壳|Moulting|脱皮
它们给蜕下来的东西也装了眼睛。|They even put eyes on the things they shed.|あいつら、抜け殻にまで目をつける。
让孵化舱停转。或者去壳里的死区，把信号带回来。|Stop the brood pod or get a signal from a dead zone inside the shell.|孵化槽を止めて。あるいは殻の死角で信号を拾ってきて。
宽扫能显出孵化舱。另一条路在断网壳里，进去以后再扫。|Wide scan shows the pod. Other way is through a dead shell. Scan inside.|広域走査で孵化槽が見える。別の道は圏外殻の中。入ってから走査して。
里面只有一件小衣服。是我给它穿上的。|One little coat inside. I dressed it myself.|中には小さな服が一枚。私が着せたんだ。
把衣服叠好|Fold the coat|服を畳む
衣领往里折。它怕痒。|Collar in. It's ticklish.|襟は中に。くすぐったがりだ。
一件脱下的衣服被晾在炉边。|A shed coat was left to dry by the stove.|脱いだ服が炉のそばに干された。
合上舱门|Close hatch|ハッチを閉じる
走吧。别让它看见我们。|Let's go. Before it sees us.|行こう。見つからないうちに。
舱门内的眼睛又亮了一次。|Behind the hatch the eye lit once more.|ハッチの奥で目がもう一度光った。
晚钟|Evening Bell|晩鐘
钟不走了。还有一小群困在里面。|The bell stopped. A few are still trapped inside.|鐘が止まった。中にまだ小さな群れがいる。
拆一座中继，或者用测绘仪找到两条不同的基线。我去叫它们回来。|Take down a relay or get two baselines with the instruments. I'll call them home.|中継器を一つ壊すか、測量器で基線を二本見つけて。呼んでくる。
正面有盾。断电、绕到背后，或者不碰中继，带两份基线回来。|Shield up front. Cut power, go round, or leave it and bring both readings.|前に盾。断電か背後へ。中継器に触れず基線二つでもいい。
回来两群。另一群的声音我没听过。|Two swarms came back. I don't know the sound of the other one.|二群戻った。もう一つは知らない音。
把两只巢并到一起|Bring both hives together|巣を二つ並べる
谁先停下来，谁就能听见另一只心跳。|The first one to stop will hear the other's heart.|先に止まった方が、もう一つの心音を聞ける。
两只蜂巢在井壁上交换热量。|On the well wall two hives share heat.|井壁で二つの巣が熱を分け合う。
只打开熟悉的那只|Open the familiar one|見慣れた巣だけ開ける
我得学会记住新的声音。再给我一点时间。|I have to learn a new sound. Give me a little time.|新しい音を覚えなきゃ。もう少し時間をちょうだい。
陌生的蜂群在门外过冬。|The unfamiliar swarm wintered outside.|見知らぬ群れは戸外で冬を越した。
`,`
滤水机已改接。闸口断电，渔场仍有水。|Filter rerouted. Gate dark, water still flowing at the nets.|浄水器を切替。水門は停電、漁場は水が流れている。
中继已断，滤水机停转。天亮前得走。|Relay down. Filter stopped. Leave before dawn.|中継切断、浄水器停止。夜明けまでに出る。
造换塔停机。水泵还在工作，当心回收体。|Tower down. Pump still running. Watch for reclaimers.|造換塔停止。ポンプ稼働中。回収機に注意。
两份测绘记录已写入。|Two survey records saved.|測量記録を二件保存。
那一口气已经寄出。|One breath sent.|息を一つ発送。
信已读。封口重新粘合。|Letter read and resealed.|開封、再封済み。
信已寄出，封蜡完整。|Letter sent. Wax seal intact.|投函済み。封蝋は無傷。
吊臂已挪开。|Crane arm moved clear.|クレーンの腕を移動。
样本仍在缓冲中。|Sample still buffered.|試料は仮保存中。
巨影已经越过桥。|The great shadow crossed the bridge.|巨大な影が橋を通過。
桥上的眼睛熄灭了。|The eye on the bridge went dark.|橋の目が消灯。
已录下刻声板的回放。|Voice plate playback recorded.|録音板の再生を記録。
记录了一个伪造序列。|False sequence recorded.|偽装配列を記録。
两处现场痕迹已记录。|Two field traces recorded.|現場の痕跡二つを記録。
孵化舱失去心跳。|The brood pod lost its pulse.|孵化槽の心音が停止。
取回一份断网壳读数。|Dead shell reading recovered.|圏外殻の値を一件回収。
中继已经断开。|The relay has been cut.|中継は切断済み。
滤水机改接成功 · 闸口静默 75 秒|Filter rerouted · Gate quiet for 75 s|浄水器を切替 · 水門が75秒静穏
送走潮头以后，你切断了最后一条线。老渔工带着年轻人去了泊位。|After leaving Tide you cut the last line. The old fisher took the young ones to the berth.|潮頭と別れた後、最後の線を切った。老漁師は若者を連れ泊地へ向かった。
水泵停转 · 断潮营被迫迁走|Pump stopped · Broken Tide forced to move|ポンプ停止 · 断潮は移転を余儀なくされた
· 回去找|· Return to|· 戻る相手
没有答应这件事。|No promise made.|約束はしなかった。
那架滤尘者每晚绕回来踩网。有人往它肩上钉了两枚控制节。要是路过，替我把它们钉回那人身上。|Every night the Sifter comes back to trample our net. Two controls nailed to its shoulders. Nail them to whoever did it.|毎晩あの濾塵機が網を踏みに戻る。誰かが肩に制御節を二本打った。そいつに打ち返してくれ。
灯一闪一闪的那个，叫牧潮。蓄压打掉信标，等它回头。先断两肩，再用禁压打胸口。|Blinking light. The Tide Call. Pierce the beacon. When it turns, hit both shoulders, then breach its chest.|点滅灯が潮笛だ。蓄圧で標識を壊せ。振り向いたら両肩を外し、限圧解除で胸を撃て。
它绕开了网。还送回来一大堆生锈的东西，里面有我的靴子。|It stepped round the net. Brought back a heap of rusted things too. My boot was in there.|網を避けたよ。錆びた物も山ほど返してきた。俺の長靴もだ。
再看见它，别开枪。那只靴子我还想找回来。|Don't shoot it next time. I'd like that boot back.|次は撃つなよ。あの長靴は取り返したい。
逆潮 · 一只靴子|Undertow · One boot|逆潮 · 長靴一つ
低|Low|低
中|Medium|中
高|High|高
待解算|Unresolved|未測定
· 基线写入测绘带|· Baseline added to strip|· 基線を測量帯に記録
解算台已校准 · 转向候选扇区，再次聚焦|Plate calibrated · Face the candidate sector and focus again|測量台調整済み · 候補扇区に向いて再集束
断网壳 · 记录了一段杂音|Dead shell · Static recorded|圏外殻 · 雑音を記録
刻声板背面仍有供电 · 传回脉动|Voice plate powered at rear · Pulse received|録音板の裏は通電中 · 脈動を受信
五份生命读数 · 旧式动力甲 · 供电节点被屏蔽|Five life signs · Old power armour · Power node shielded|生命反応五つ · 旧動力装甲 · 電源節点遮蔽
瞄准一座稳定器 · 校验权限|Aim at a stabilizer · Verify access|安定器を狙い権限を確認
当前扇区无回波 · 松开 Q 后短按宽扫|No return here · Release Q, then tap for a wide scan|反応なし · Q を離し短押しで広域走査
归档井 · 待机|Archive lift · Standby|収蔵井 · 待機
· 已读取|· Read|· 読取済み
升降平台|Lift|昇降台
结构缝|Climb seam|構造の継ぎ目
〰 求援|〰 Distress|〰 救難
△ 蓄力|△ Charging|△ 溜め
停摆|Offline|停止
◇ 有盾|◇ Shield|◇ 盾
停靠|Docked|停泊
过境|Crossing|通過
· 开放|· Open|· 開放
· 闭锁|· Locked|· 閉鎖
失效|Expired|失効
就绪|Ready|準備完了
施工体|Builder|建設者
标记|Mark|目印
`,`
织盾桩 · 轻射|Shield anchor · Tap|盾杭 · 軽射
丝结 · 轻射|Silk knot · Tap|糸の結び目 · 軽射
织盾桩断开 · 共享盾解除 16 秒|Anchor cut · Shared shield down for 16 s|盾杭切断 · 共有盾が16秒停止
丝结断开|Knot cut|糸切断
重力束 · 离开扫线|Gravity beam · Clear the line|重力線 · 射線を離れる
横扫 · 越过扫线|Sweep · Jump the line|薙ぎ払い · 線を跳び越す
缚网 · 远离网心|Snare · Avoid centre|捕網 · 中心から離れる
高温排气|Hot exhaust|高温排気
重压 · 移出投影|Crush · Leave the shadow|圧壊 · 影を離れる
束缚丝|Binding thread|拘束糸
结构冲击|Structural impact|構造衝撃
压制射击|Suppressive fire|制圧射撃
熔痕|Scorch|溶痕
穿孔|Bore|貫通孔
玻璃板|Glass panel|ガラス板
合金肋板|Alloy rib|合金リブ
混凝土|Concrete|コンクリート
陶瓷夹层|Ceramic laminate|セラミック積層板
管线井|Pipe shaft|配管シャフト
管线爆裂|Pressure line ruptured|配管破裂
地面积水放电|Live current in standing water|水溜まりに放電
漏电|Live wire|漏電
· 漏电|· Live wire|· 漏電
蒸汽遮蔽视线 · 避开漏电的积水|Steam blocks sight · Avoid live water|蒸気で視界遮断 · 漏電する水溜まりを避ける
面板迸裂|Panel splitting|外板が砕ける
碎料落地|Debris hitting the floor|破片の落下音
承重销断开|Shearing pins|支持ピンが折れる
梁板落地|Girder landing|梁板が落ちる
破口 · 梁板坍塌|Breach · Falling lintel|開口・梁板が落ちる
可通行破口|Traversable breach|通行可能な穴
盲坑 · 不可穿|Dent · Impassable|くぼみ · 通過不可
· 有盾|· Shield|· 盾
施工接头|Builder coupler|施工継ぎ手
控制晶格 · 禁压后永久封存|Control lattice · Breach to seal forever|制御格子 · 限圧解除で永久封印
断潮营 · 非敌对|Broken Tide · Non-hostile|断潮の野営地 · 非敵対
轻射无法贯穿 · 按住开火 0.6 秒再松开|Tap won't pierce · Hold fire for 0.6 s and release|軽射は貫通不可 · 射撃を0.6秒押して離す
施工体停机 · 通过桥面|Builder stopped · Cross the bridge|建設者停止 · 橋を渡る
厚壳 · 蓄压破坏可唤醒逆潮|Thick shell · Pierce to wake Undertow|厚殻 · 蓄圧で壊すと逆潮が起動
断潮 · 空营|Broken Tide · Empty camp|断潮 · 空の野営地
你朝电网开了一枪。五个信号都熄灭了。|You fired at the power net. All five signals went dark.|電網に一発撃った。五つの信号は全て消えた。
断潮撤营 · 电弧消失了|Camp evacuated · Arcs gone|断潮退去 · 電弧消失
稳定器|Stabilizer|安定器
造换核心|Spawn core|造換核
终端核心锁|Terminal lock|端末核錠
白色瓣膜张开|White valve opens|白い弁が開く
瓣膜张开|Valve open|弁開放
瓣膜闭合|Valve closed|弁閉鎖
即将闭合|Closing|まもなく閉鎖
松开发射|Release to fire|離して撃つ
等待张开|Wait for opening|開放を待つ
喉道|Gullet|喉道
醒来|Awake|覚醒
壁|Wall|壁
腔|Chamber|内腔
喉|Throat|喉
仲裁|Judgment|裁定
井壁在移动 · 扫描后瞄准任意稳定器|Wall moving · Scan, then aim at any stabilizer|井壁移動 · 走査後、安定器を狙う
井壁静止 · 走到接口前，或对准控制晶格|Wall still · Approach a port or aim at the lattice|井壁停止 · 端末へ進むか格子を狙う
千层之喉 ·|Throat ·|千層の喉 ·
拆掉三座稳定器|Destroy all three stabilizers|安定器を三つ壊す
用禁压打开内壁，从裂口进入|Breach the inner wall and enter|限圧解除で内壁を開けて入る
升至最上层，禁压击中张开的锁|Ride to the top · Breach the open lock|最上階へ · 開いた錠に限圧解除
终端井 ·|Terminal Well ·|端末井 ·
九把锁已经失效。井底有四组接口。|Nine locks disabled. Four ports at the bottom.|九つの錠が停止。井底に端末が四組。
临时锚点接通。上一层已不再响应。|Temporary anchor connected. The previous floor is silent.|仮錨点に接続。前の階からの応答なし。
闭锁 · 等待白色瓣膜张开|Locked · Wait for white valves to open|閉鎖 · 白い弁が開くのを待つ
内甲阻隔 · 从破口进到同一层|Inner plating · Enter through the breach first|内装甲 · 穴を通り同じ階へ
授权外壳 · 必须使用禁压解除|Auth shell · Breach required|認証殻 · 限圧解除が必要
护壳偏转 · 蓄压穿射|Deflecting · Use a piercing shot|殻が偏向 · 蓄圧貫通
· 升降台恢复|· Lift restored|· 昇降台が復旧
人格碎片不足 · 收集四段残响|Incomplete identity · Find all four echoes|人格断片不足 · 残響を四つ集める
封锁解除 ·|Unlocked ·|封鎖解除 ·
环桥 · 3 秒后断开|Ring bridge · Breaks in 3 s|環状橋 · 3秒後に切断
断桥|Broken span|折れた橋
禁压解除|Breach|限圧解除
强制散热|Forced cooling|強制放熱
阀门卸压|Valve venting|弁の減圧
墙体崩落|Wall collapse|壁崩落
金属熔穿|Metal melting|金属溶断
发射声|Shot fired|発砲
利刃划动|Blade swing|刃の風切り
增援抵达|Reinforcements|増援到着
造换塔接通|Tower online|造換塔接続
造换塔停机|Tower down|造換塔停止
扫描警报|Scan alert|走査警報
监视塔熄灭|Watchtower down|監視塔消灯
检修钳闭合|Clamps closing|整備爪が閉じる
重物苏醒|Heavy mass wakes|重量物起動
远处排气|Distant exhaust|遠くの排気
沉重的落足|Heavy footfall|重い足音
空气受压|Air compression|空気圧縮
控制节断裂|Control joint snaps|制御節破断
巨像的关节折叠|Colossus folds|巨像の関節屈曲
机组归于寂静|Machines fall silent|機械群静止
归档井启动|Archive lift starts|収蔵井始動
写入完成|Write complete|書込完了
肢体接通|Limbs connected|四肢接続
机构开合|Mechanism cycling|機構開閉
文件校验失败|File check failed|ファイル検証失敗
设置未保存 · 本地储存不可用|Settings not saved · No local storage|設定未保存 · 端末に保存不可
存档未写入磁盘 · 请导出文本|Save not on disk · Export as text|ディスクに未保存 · テキストで書き出し
另一窗口已更新此槽 · 暂停写入，请导出后重载|Another window updated this slot · Writing paused. Export, then reload|別の窓で更新済み · 書き込み停止。書き出して再読込
显示连接中断，等待恢复。|Display lost. Waiting for recovery.|描画接続が途切れました。復旧待ち。
无法接入|Connection failed|接続できません
无图之域|UNMAPPED|地図なき領域
开启|On|オン
关闭|Off|オフ
`,`
数据|Data|データ
构造记忆|Structural memory|構造の記憶
○ 入口　◆ 归档井　／　下图为足迹的高度变化。|○ Entry　◆ Archive　/　Elevation along your route below.|○ 入口　◆ 記録井　／　下図は足跡の高低差。
旧记录只保留了代码和归档数量。|Only the code and sequence count survive in this record.|古い記録にはコードと配列数だけが残っている。
成功归档|Successful extractions|帰還回数
用时|Time|所要時間
修复一次恢复四十点完整度。深层重构会清空缓冲，可以用同一代码重试。|A repair restores 40 integrity. Reconstruction clears your buffer. The same stratum code can be retried.|修復で完全性が40回復。深層で再構築すると仮保存は消えるが、同じコードで再挑戦できる。
最近带回|Last haul|直近の配列数
到访节点|Nodes visited|訪れた節点
在升降井选用此代码|Use this code at the lift|昇降機にこのコードを設定
已选用。前往升降井进入深层。|Selected. Enter the Deep Strata at the lift.|設定済み。昇降機から深層へ。
每个代码保留最近一次成功归档的足迹。|Each code stores the route of your last successful extraction.|各コードに直近の帰還時の足跡が残る。
足迹|Trail|足跡
虚线是方位。在另一台测绘仪朝同一信号聚焦。|The dashed line shows the bearing. Focus on the same signal from a different station.|破線は方位。別の測量台から同じ信号に焦点を合わせる。
方位接近共线。到侧面的解算台再测一次。|Bearings nearly collinear. Take a reading from a station off to one side.|方位がほぼ一直線だ。横に離れた測量台でもう一度測る。
实线围出重叠的搜索区。仍需到现场核对痕迹。|The solid outline marks the overlap. Check the traces on site.|実線で囲まれた範囲が重複する捜索域。現地で痕跡を確かめる。
无法读入存档 ·|Cannot load save ·|セーブ読込失敗 ·
阶域与纪元|Stratum and epoch|階域と紀
临时锚点|Temporary anchor|仮錨点
缓冲计数|Buffer count|仮保存数
断潮撤营|Camp evacuation|断潮の撤退
墙板|Panel|隔壁
设施|Facilities|設備
巡逻线|Patrol route|巡回路
阶域布局|Stratum layout|階域配置
世界版本不匹配|World version mismatch|世界版不一致
构件与修复|Parts and repairs|部材と修復
文本长度|Text length|文字数
文件格式|File format|ファイル形式
记录号|Record number|記録番号
校验不符|Checksum mismatch|検査値不一致
冷光|Cool light|寒色光
暖光|Warm light|暖色光
逆光|Backlight|逆光
继续|Continue|続きから
WebGL 2 不可用|WebGL 2 unavailable|WebGL 2 使用不可
请开启浏览器的图形加速，或在支持 WebGL 2 的设备上重试。|Enable graphics acceleration or try again on a device that supports WebGL 2.|ブラウザーのグラフィック アクセラレーションを有効にするか、WebGL 2 対応の端末で再試行してください。
入口|Entrance|入口
壁 · 稳定器|Wall · Stabilizers|壁 · 安定器
腔 · 造换核心|Chamber · Spawn core|内腔 · 造換核
喉 · 终端核心|Throat · Terminal core|喉 · 端末核
跟随|Follow|追従
近景|Close|近景
侧面|Side|側面
俯拍|Above|俯瞰
远景|Wide|遠景
巨像|Colossus|巨像
逆潮 · 控制节|Undertow · Joints|逆潮 · 制御節
逆潮 · 核心|Undertow · Core|逆潮 · 核
前往|Go|移動
落点受阻|Landing blocked|着地点に障害物
请检查种子与纪元|Check seed and epoch|シードと紀を確認
已复制初始配置|Initial settings copied|初期設定をコピーしました
主光|Key light|主光
主光投影|Key light shadows|主光の影
阴影|Shadows|影
开|On|入
关|Off|切
全通道|All channels|全チャンネル
批|Batches|バッチ
k 三角   探针|k triangles   Probes|k 三角形   プローブ
脚点|Feet|足元
镜头|Camera|カメラ
布置|Layout|配置
重试|Retry|再試行
警戒|Alert|警戒
停驻|Docked|停泊
s    逆潮|s    Undertow|s    逆潮
检查点|Checkpoint|再開地点
哨|Watch|哨
造|Spawn|造
令|Cmd|令
电|Pwr|電
巢|Hive|巣
缆|Wire|線
波|Wave|波
供电|Power|給電
连通|Linked|接続
本层无活动网络|No active network here|この階に稼働中の網はない
轻|Tap|軽
蓄|Pierce|貫
禁|Breach|限
净空|Clearance|空間
余|Left|残
`,`
自由选择阶域|Choose any stratum|階域を自由に選ぶ
无效的阶域|Invalid stratum|無効な階域
下到井心，拆除守卫体内外的锁。|Descend into the well. Break the locks on and inside the guardian.|井心へ降り、守衛の外と内の錠を壊す。
现在就能下井，击毁控制晶格即可封存。六域记录齐备后，还能选择使用临时密钥。|Enter now and destroy the lattice to seal the well. Records from all six strata also allow you to use the temporary key.|今すぐ井戸に降り、制御格子を壊すと封印できる。六階域の記録を揃えれば仮鍵も使える。
按住唤醒接口|Hold to wake the interface|長押しで端子を起動
唤醒接口|Waking interface|端子を起動
前往外环井心，手动唤醒接口|Wake the interface at the outer ring|外環の井心で端子を起動
井壁静止 · 对准控制晶格，禁压封存|Well still · Aim a full discharge at the control lattice to seal|井壁停止・制御格子を狙い禁圧で封印
向控制晶格禁压开火，封存接口|Seal the interface with a full discharge at the control lattice|制御格子に禁圧射撃し端子を封印
密钥不全 · 可对控制晶格禁压开火，或返回收集六域记录|Incomplete key · Fire at full power at the control lattice or return for all six records|鍵が欠けている・制御格子に禁圧射撃するか六階域の記録を集める
井底的接口已经封存。其余样本仍可归档。|The well is sealed. Other samples can still be archived.|井底の端子は封印された。残りの試料も記録できる。
校准样本入库。任选一处阶域开始取证。|Calibration recorded. Begin the search in any stratum.|調整試料を収録。どの階域からでも調査を始められる。
可从泊位重返井底，也可以继续远征。|Return to the bottom from the berth or continue your journey.|泊地から井底へ戻るか、探索を続けられる。
校准模块|Calibration modules|調整モジュール
装配|Equipped|装着
先卸下一枚模块|Remove one module first|先に一つ外す
首次从新阶域带回序列会开放下一枚模块。|The first sequence you bring back from each stratum unlocks another module.|新しい階域から初めて配列を持ち帰ると次のモジュールが開放される。
锚点暂存|Anchor save|錨点保存
维护台|Service station|整備台
当前位置与缓冲已暂存。死亡后锚点记录会被重构覆盖。|Position and buffer saved. On death, reconstruction replaces this anchor save.|位置と仮保存を記録。死亡時は再構成により錨点保存が上書きされる。
休整并保存|Rest and save|休息して保存
休整完成|Rested|休息完了
设置|Settings|設定
继续远征|Continue expedition|遠征を続ける
离开|Leave|離れる
选择阶域|Choose stratum|階域を選ぶ
抵达一次井底结局后开放。|Reach any ending at the bottom of the well to unlock.|井底で一度結末を迎えると開放。
将六个阶域各归档至少一条序列。|Archive at least one sequence from each of the six strata.|六つの階域からそれぞれ配列を一つ以上収蔵する。
先为上一阶环的两个阶域各归档一条序列。|Archive a sequence from each stratum in the previous ring.|前の階環の両階域から配列を一つずつ収蔵する。
死亡后在泊位重构。缓冲清空，纪元推进，已归档的序列与权限保留。|Death rebuilds you at the berth. The buffer clears and the epoch advances. Archived sequences and access remain.|死亡すると泊地で再構成。仮保存は消え、紀が進む。収蔵した配列と権限は残る。
井底|Well bottom|井底
逆潮 · 从暴露核心继续|Undertow · Resume at exposed core|逆潮 · 核の露出から再開
校准|Calibration|調整
尚未开放|Locked|未開放
已归档|Archived|収蔵済み
阶域|Strata|階域
深层回波 · 只能在此查阅。|Deep echo · Available here only.|深層の反響 · ここでのみ閲覧できる。
本次配给两只修复匣。沿途收集和交换的物资只在本层生效。泊位的库存和约定会为你保留。|Two repair kits are issued on entry. Supplies and trades stay in this stratum. Your stock and arrangements at the berth are kept intact.|修復キットを二つ支給。拾得品や交換品はこの階層限り。泊地の在庫と約束はそのまま残る。
翻阅|Scroll|スクロール
零号泊位 · 后续收报记录|Berth Zero · Later transmissions|第零埠頭 · その後の受信記録
阶域代码|Stratum code|階域コード
无效的世界代码|Invalid world code|無効な世界コード
进入|Enter|入る
构造带宽|Build capacity|施工帯域
让施工体补全断桥。结构成形后才能通行。|Order a new span. Wait for the structure to set before crossing.|建設者に橋の修復を指示。構造が固まるまで通れない。
让施工体封住这条支路。可以阻断追兵。|Seal this branch to block pursuit.|この支路を封鎖して追跡を断つ。
发送延伸口令|Send extend code|延伸符号を送信
发送封闭口令|Send seal code|閉鎖符号を送信
暂无可用带宽，或施工体仍在停机。|No capacity available or builder offline.|帯域不足、または建設者が停止中。
轻射接头会让施工体暂停，蓄压击穿可使施工停止。|Tap the coupler to pause the builder. Pierce it to stop work.|継ぎ手への軽射で一時停止。蓄圧で貫通すると工事を止める。
退件|Returned mail|返送便
施工面的隔板上有相同的门牌。|The panel at the works has the same door number.|工事面の板に同じ部屋番号。
信筒曾在七号货梯停过。|The mail tube once stopped at freight lift 7.|気送管は七号貨物機に停車した。
把三件退件带去归档井右侧。|Take all three items to the right of the archive lift.|返送便を三つとも収蔵井の右側へ。
回邮信封上，只有一枚很小的开关。|A tiny switch. Nothing else on the return envelope.|返信用封筒には小さなスイッチが一つだけ。
替她点亮床头灯|Light her bedside lamp|枕元の灯りをつける
七层十四室的床头灯亮着。|The lamp is on in room 14 on floor 7.|七階十四号室の枕元に灯りがともる。
撤回泊位|Withdraw to berth|泊地に撤退
撤回会清空缓冲和本层物资。阶域代码将保留。|Withdrawing clears your buffer and field supplies. Your stratum code is kept.|撤退すると仮保存中の配列と現地の物資を失う。階域コードは残る。
撤回会推进纪元，失去缓冲里的全部序列。|Withdrawing advances the epoch and clears every buffered sequence.|撤退すると紀が進み、仮保存された配列を全て失う。
缓冲|Buffer|仮保存
留下|Stay|残る
撤回|Withdraw|撤退
把临时密钥交回管理系统。登记在册的住民将得到保护。|Return the key to the system. Registered residents will be protected.|仮鍵を管理系に返す。名簿の住民は保護される。
把密钥拆成许多份。每一座接到广播的聚落都将获得停工权。|Split the key. Every settlement receiving the broadcast will be able to halt construction.|鍵を分割。放送を受けた集落はそれぞれ工事を止められる。
把密钥传给四段残响组成的进程。你无法知道是谁在另一端接收。|Pass the key to the process formed from four echoes. No way to tell who will receive it.|四つの残響を合わせたプロセスに鍵を渡す。受取人は分からない。
控制晶格已经断裂。|The control lattice has broken.|制御格子はすでに壊れている。
退开|Step back|離れる
深层阶域已开放。可从泊位重返井底。|Deep Strata unlocked. Return to the well from the berth.|深層階域を開放。泊地から井底に戻れる。
回到泊位|Back to berth|泊地に戻る
`,`
新旅程|New journey|新しい旅
漫画第一话以前　／　非官方前日谈|Before the first chapter　/　Unofficial prelude|原作第1話以前　／　非公式の前日譚
寻找携带网络终端遗传因子的人。|Find a human carrying the Net Terminal Gene.|ネット端末遺伝子を持つ人間を探す。
雾亥已经走过了不知多少层。未登记的阶域里，同一段残缺的回信还在重复。|Killy has crossed more levels than he can count. In an unregistered stratum, the same broken reply keeps repeating.|霧亥は数え切れないほどの階層を歩いてきた。未登録の階層で、途切れた返信が繰り返し流れている。
非商业同人游戏。时间设在漫画第一话以前。零号泊位、六座阶域和井底的事件是本作虚构的局部经历。|An unofficial, noncommercial story set before the first chapter of the manga. Berth Zero, the six strata and the events in the well are imagined for this game.|原作第1話以前を想定した非営利の二次創作。第零埠頭、六つの階域、井戸での出来事は本作独自のものです。
网络终端遗传因子 · 未确认|Net Terminal Gene · Unconfirmed|ネット端末遺伝子 · 未確認
雾亥离开了这一层。搜寻仍在继续。|Killy left this level. The search goes on.|霧亥はこの階層を去った。探索は続く。
回信在重复。来源不明。|A reply repeats. Origin unknown.|返信が繰り返されている。発信元は不明。
样本中有一段访问序列。其余部分缺失。|An access sequence survives in the sample. The rest is missing.|試料にアクセス配列の一部が残存。他は欠損。
几份样本都指向同一座井。|Several samples point to the same well.|複数の試料が同じ井戸を示している。
井底的仲裁节点还在工作。它只识别本地的序列。|The arbitration node at the bottom still works. It recognises only local sequences.|井底の裁定ノードは稼働中。現地の配列のみ識別する。
六处记录吻合。临时密钥仅在这片阶域有效。|All six records agree. The temporary key works only in this sector.|六地点の記録が一致。仮鍵はこの区画のみ有効。
多出的序列指向同一座井。密钥的范围没有扩大。|The extra sequences point to the same well. The key grants no further access.|追加の配列も同じ井戸を示す。権限の範囲は変わらない。
越过这座井，临时密钥就失效了。|Beyond the well, the temporary key no longer works.|この井戸を越えると仮鍵は効かない。
上位安全警卫 · 执行体|High-level Safeguard · Enforcer|上位セーフガード · 執行体
上位安全警卫 · 无法注销。断网后脱离|High-level Safeguard · Cannot be erased. Lose contact off-grid.|上位セーフガード · 抹消不可。圏外で離脱
雾亥 · 动作|Killy · Action|霧亥 · 動作
在这里找到一条访问序列，带回归档井。|Find one access sequence here and take it to an archive lift.|ここでアクセス配列を一つ見つけ、収蔵井に持ち帰る。
向统治局接口提交这片阶域的临时密钥。住民的登记请求还没有答复。|Send the local key to the Administration port. No reply yet to the residents’ registration request.|この区画の仮鍵を統治局の端末に送る。住民の登録申請にはまだ返答がない。
把局部施工权限发往附近的聚落。无法确认哪些接收端还在工作。|Broadcast local construction privileges to nearby settlements. It is unclear which receivers still work.|付近の集落へ局所の施工権限を送る。稼働中の受信機は不明。
将临时密钥送往四段残响指向的地址。无法核实接收者。|Send the temporary key to the address in the four echoes. Recipient unverified.|四つの残響が示す宛先へ仮鍵を送る。受取人は未確認。
记录已接收。无法核实发送者。|Record received. Sender unverified.|記録を受信。送信者は未確認。
接收地址不全 · 收集四段残响|Address incomplete · Recover four echoes|宛先不明 · 残響を四つ集める
开始旅程|Begin journey|旅を始める
存档|Saves|セーブ
关于|About|この作品について
简体中文 / English / 日本語|简体中文 / English / 日本語|简体中文 / English / 日本語
超构造体还在生长。|The megastructure is still growing.|超構造体は今も成長している。
在六座阶域中辨认真序列，把它们带回归档井。|Find true sequences in six strata and carry them back to an archive lift.|六つの階域で真正配列を見極め、収蔵井に持ち帰る。
世界代码|World code|世界コード
随机|Random|ランダム
覆盖存档|Overwrite save|セーブを上書き
这个槽位原有的记录将被替换。|The existing record in this slot will be replaced.|このスロットの以前の記録を上書きします。
覆盖并开始|Overwrite and begin|上書きして開始
进入校准层|Enter calibration|調整層に入る
进度保存在本机。清除网站数据会丢失记录，可在存档页导出。|Saved on this device. Clearing site data erases progress. Export a copy under Saves.|この端末に保存。サイトデータを消すと失われます。セーブ画面から書き出せます。
无法校验|Can't verify|検証不能
空槽位|Empty slot|空き
读入|Load|読み込む
该存档没有通过校验。请先导出原文。|Save failed verification. Export the original text first.|セーブの検証に失敗。先に元データを書き出してください。
导出文本|Export text|テキスト書出
另一窗口已更新|Updated in another window|別のウィンドウで更新済み
此槽位已由另一窗口写入。导出本窗口的存档点后，可把文本导入空槽。要读入另一份记录，请重新载入页面。|Another window saved to this slot. Export this window’s checkpoint and import it into an empty slot to keep both. Reload to use the other save.|別のウィンドウがこのスロットに保存しました。両方を残すには、このウィンドウの記録を書き出し、空きスロットに読み込んでください。別の記録を使うにはページを再読み込みしてください。
导出本窗口进度|Export this window’s save|このウィンドウの記録を書き出す
导出存档点|Export checkpoint|保存地点を書き出す
导入文本|Import text|テキスト読込
存档文本|Save text|セーブテキスト
复制|Copy|コピー
已复制|Copied|コピー済み
已选中，使用系统复制快捷键|Selected. Use the system copy shortcut.|選択済み。端末のコピー操作を使ってください。
下载到本机|Download|端末に保存
粘贴完整的存档文本|Paste the entire save here|全文を貼り付けてください
校验|Verify|検証
保存到此槽位|Save to this slot|ここに保存
确认覆盖|Confirm overwrite|上書きする
导入|Import|読み込む
格式、世界版本或校验不符|Format, world version or checksum mismatch|形式、世界版または検査値が不一致
纪元|Epoch|紀
跳过镜头|Skip scene|場面を飛ばす
可从泊位升降井重访。|You can return via the berth lift.|泊地の昇降機から戻れます。
前往泊位|Go to berth|泊地へ
回到标题|Return to title|タイトルへ
泊位记录会自动保存。|Progress at the berth is saved automatically.|泊地の記録は自動保存されます。
锚点之后的进度会丢失。|Progress after your last anchor will be lost.|錨点以降の進行は失われます。
原作　弐瓶勉|Original work　Tsutomu Nihei|原作　弐瓶勉
非商业同人游戏。故事、地名和登场人物包含本作的独立创作。|A non-commercial fan game with original stories, places and characters.|非営利のファンゲーム。物語、地名、登場人物には本作独自の創作が含まれます。
离线包就绪 · 战役与造型检视|Available offline · Campaign and character viewer|オフライン準備完了 · 本編とキャラクター鑑賞
正在准备离线包|Preparing offline files|オフライン準備中
离线包不可用，联网时仍可游玩。|Offline files unavailable. You can still play online.|オフライン未対応。オンラインで遊べます。
添加到桌面|Install on device|端末に追加
安装未完成|Installation incomplete|インストール未完了
可以在支持安装的浏览器菜单里添加到桌面。|On supported browsers, install from the browser menu.|対応ブラウザーではメニューから端末に追加できます。
雾亥 · 造型检视|Killy · Character viewer|霧亥 · 造形鑑賞
旧居带 · 逆潮独立篇|Old Quarter · Undertow pilot|旧居帯 · 逆潮独立編
完整度|Integrity|耐久値
网络|Network|通信網
真序列|True sequence|真正配列
诱饵|Decoy|囮
移除最后的标记|Remove last mark|最後の印を削除
上图为足迹，下图为沿路的高度变化。|Your path above. Changes in elevation below.|上段は足跡、下段は道中の高度差。
还没有留下的话。|No dialogue recorded yet.|会話の記録はまだない。
还没有接下的托付。|No requests yet.|まだ依頼を受けていない。
把话听完，再决定要不要记下。|Listen first. Decide what to record afterwards.|最後まで聞いてから記録するか決める。
测绘带边缘的折角表示有一条备忘。|A folded corner on the survey strip means a note is pinned.|測量帯の折り目は覚え書きがある印。
测绘带上的手记提示已关闭。|Note hints on the survey strip are off.|測量帯の手記表示はオフ。
取下备忘|Unpin|外す
设为备忘|Pin note|覚え書きにする
已取下|Unpinned|解除済み
已记下|Pinned|記録済み
残响|Echoes|残響
遗物|Relics|遺物
候选读数|Candidate readings|候補の読取値
基线|Baselines|基線
痕迹|Traces|痕跡
尚无读数。靠近解算台，聚焦扫描。|No readings yet. Focus near a survey plate.|未測定。測量台で集束走査。
缓冲未归档。重构会清空本程的序列。|Buffer not archived. A rebuild clears this trip's sequences.|一時保存のみ。再構成で今回の配列は失われる。
设施回波|Facility signals|設備反応
在扫描范围内调查设施，记录它们的编号。|Scan facilities in range to record their identifiers.|範囲内の設備を走査し、番号を記録する。
相同字母共用一条链路。修复体可能提前结束停机。|Same letter, same link. Reclaimers can shorten downtime.|同じ文字は同じ系統。回収機が早期に復旧することがある。
历次回波|Past echoes|過去の反響
测绘|Survey|測量
手记|Notes|手記
交谈|Talk|会話
图鉴|Index|図鑑
年表|Timeline|年表
信号|Signal|信号
操作|Controls|操作
跨越与攀爬|Vault and climb|跳躍と登攀
靠近梯缝时上下攀爬。冲刺起跳可以越过更远的断口。|Climb up or down at a ladder seam. Jump from a sprint to clear wider gaps.|梯子の継ぎ目で昇降。ダッシュして跳ぶと大きな裂け目を越えられる。
宽扫与聚焦|Wide scan and focus|広域走査と集束
短按读方位，在解算台长按，收窄信号扇区。对照两处读数，再调查附近痕迹。|Tap for bearings. Hold on a survey plate to narrow a sector. Compare two readings and inspect traces nearby.|短押しで方位。測量台で長押しすると扇区が狭まる。二つの値を比べ周囲の痕跡を探す。
临界压力|Critical pressure|臨界圧
轻射切细缆。蓄压 0.6 秒穿孔，1.2 秒打出通道。禁压需要至少三格空位，后方留出五米。|Tap to cut wires. Charge 0.6 s to pierce, 1.2 s to breach. A breach needs three free cells and five metres behind you.|軽射で細線切断。0.6秒の蓄圧で貫通、1.2秒で通路を開く。限圧解除には空き三枠と後方五メートルが必要。
深扫与归档|Scan and archive|精密走査と収蔵
离样本八米内接入。真序列只存在缓冲里，要到归档井保持接入十秒。受伤会中断。|Link within eight metres. True sequences are only buffered. Link at an archive lift for ten seconds. Damage interrupts.|八メートル以内で接続。真正配列は仮保存のみ。収蔵井で十秒接続する。被弾で中断。
测绘带|Survey strip|測量帯
走过的地方才有线。可以在脚边留三个标记，在锚点暂存本程。|Only walked paths appear. Mark up to three places at your feet. Save your trip at an anchor.|歩いた道だけが線になる。足元に三つまで印を置ける。錨点で進行を保存。
重构|Reconstruction|再構成
修复一次恢复四十点完整度。死亡会失去缓冲，跨过数年，回到泊位。|A repair restores 40 integrity. Death clears your buffer and returns you to the berth years later.|修復一回で耐久値を40回復。死亡すると仮保存を失い、数年後に泊地に戻る。
`,`
返回|Back|戻る
确认|Confirm|決定
选择|Select|選択
取消|Cancel|キャンセル
按下新的按键或鼠标按钮|Press a key or mouse button|新しいキーかマウスボタンを押す
按下新的手柄按钮|Press a controller button|新しいパッドボタンを押す
轻按 B 取消，按住 B 绑定。|Tap B to cancel. Hold B to assign it.|B を短押しでキャンセル、長押しで割り当て。
该按键正在使用|Already assigned|使用中のキー
生命读数|Life signs|生命反応
神经接口|Neural interface|神経接続
设备读数|Equipment|機器の測定値
随身物品|Belongings|所持品
身份记录|Identity record|身分記録
信号来源|Signal source|信号源
左手握紧。两套神经总线同时有了回波。|Left fist clenched. Responses from both neural buses in sync.|左手を握る。二系統の神経バスに同時に反応。
名册第七行，弥。笔迹与墙上的拓本吻合。|Seventh entry, Mi. The strokes match the rubbing from the wall.|名簿の七行目、弥。筆跡が壁の拓本と一致。
名册已封存。检索不到抄录者的名字。|Register sealed. No name found for Scribe.|名簿は封印済み。筆記係の名は見当たらない。
上行缆已接通。最后一条报文准予换岗。|Uplink restored. The last message grants relief from duty.|上り回線が復旧。最後の電文は交代許可。
上行缆断开。胸口的辅机仍在供电。|Uplink severed. The auxiliary unit in the chest still supplies power.|上り回線は切断。胸部の補機はまだ給電中。
放行记录已经更正。值勤。|Transit entry amended. On duty.|通行記録を訂正。勤務中。
近距离扫描|Close scans|近接走査
在交谈中选择「扫描」，把读数留在这里。|Select Scan during a conversation to keep the reading here.|会話中に「走査」を選択すると、測定結果がここに残る。
这些读数不足以确认携带者。|The readings cannot establish who carries the Gene.|これらの測定値では遺伝子の保有者を特定できない。
交换|Trade|交換
扫描|Scan|走査
听下去|Listen|聞く
回到话头|Resume talk|話に戻る
静候|Wait|静かに待つ
再听一遍|Hear again|もう一度聞く
交还牧潮记录|Return beacon log|潮笛の記録を渡す
指向滤尘者|Point to the Sifter|濾塵機を指す
雾亥|Killy|霧亥
接过信号标记|Take signal mark|信号の印を受け取る
这件事过去了。|That time has passed.|もう済んだ話だ。
交出记录|Hand over record|記録を渡す
这一次传回来的，只有声音。我们在哪里见过？|Only the voice made it back this time. Where have we met?|今回戻ったのは声だけ。どこかで会いましたか。
记入手记|Make a note|手記に記す
那就留给下一个路过的人。|Leave it for the next one along.|次に通る人に任せよう。
收起交换物|Put things away|品物をしまう
「上回你问我有多远。我又量了一次。只差半座桥。等接上以后，……」落款比这座桥早六百年。|“You asked how far. I measured again. Half a bridge short. Once it meets…” Dated six centuries before the bridge.|「どれだけ遠いかって。測り直した。あと橋半分。つながったら……」日付は橋より六百年古い。
寄往另一层的信有了回执。回执上印着一个小指纹。|A receipt for a letter to another level. One small fingerprint.|別階層宛ての受領票に小さな指の跡。
听筒仍是温的。第一轨有人哼唱，第二轨用同一个音色回答。两条声道相隔七秒。|Receiver still warm. A hum on channel one. The same voice answers on two, seven seconds later.|受話器はまだ温かい。一方に鼻歌。七秒遅れて別の声道から同じ声が答える。
已写入手记|Added to notes|手記に記録
物品袋已满|Bag full|袋が満杯
已记录|Recorded|記録済み
拷贝七秒的声音|Copy seven seconds|七秒間を複写
焊死的信箱，封口开了半寸。纸面上有很细的粉尘。|A welded mailbox, open half an inch. Fine dust on the paper.|溶接した箱にわずかな隙間。紙には細かな粉。
收起薄信封|Take thin envelope|薄い封筒をしまう
一封没有寄出的信。中转电台还能识别封蜡。|An unsent letter. The relay radio can still read its seal.|未投函の手紙。中継機はまだ封蝋を識別できる。
透过封蜡扫描|Scan through the seal|封蝋越しに走査
气流声在两端同时响起，接着只剩一声很轻的笑。|Air stirs at both ends. A faint laugh remains.|両端で同時に気流の音。かすかな笑い声だけが残る。
旋钮停在一个空频率。容许传送三秒钟的声音，或一张纸。|Dial set to an empty band. Accepts three seconds of sound or one sheet of paper.|つまみは空の周波数。音なら三秒、紙なら一枚送れる。
把信塞进投递口|Insert letter|手紙を投函
转发拾荒者的呼吸|Send the scavenger's breath|拾い屋の息を転送
拾荒者的呼吸已转发。|The scavenger's breath was sent.|拾い屋の息を転送した。
记录回波|Record return|反響を記録
收到了一段停运通知，广播里的钟每隔三分钟倒走一次。|A shutdown notice. The clock on the broadcast ticks backwards every three minutes.|運休のお知らせ。放送の時計は三分に一度逆に進む。
信号读数|Signal reading|信号読取
打断|Interrupt|遮る
保持沉默|Say nothing|黙っている
重新播放|Replay|再生
轻射|Tap|軽射
蓄压穿射|Pierce|蓄圧貫通
深扫|Deep scan|精密走査
接入密钥|Insert key|鍵を接続
拆除井盖|Remove cover|蓋を外す
传送|Transfer|転送
入井|Descend|井戸に入る
越过箱架|Vault crates|箱を越える
瞄准|Aim|照準
瞄准核心|Aim at core|核を狙う
蓄压后松开|Charge and release|蓄圧して離す
压力过高|Pressure high|圧力過大
散热|Cooling|放熱
聚焦|Focus|集束
宽扫|Wide scan|広域走査
解算|Resolve|測定
接入 ·|Link ·|接続 ·
解算台|Survey plate|測量台
再次扫描聚焦|Scan again to focus|再走査で集束
再次轻按中断|Tap again to cancel|もう一度押して中断
当前扇区无回波 · 再按 Q 切换扫描|No return here · Tap Q to change scans|反応なし · Q を再度押して走査を切替
轻射无法贯穿 · 蓄压 0.6 秒后再按一次开火|Tap won't pierce · Charge for 0.6 s, then tap again to fire|軽射は貫通不可 · 0.6 秒蓄圧してもう一度押す
轻按开始蓄压，再按一次开火。0.6 秒穿孔，1.2 秒破墙。禁压需要至少三格空位，后方留出五米。|Tap to charge, then tap again to fire. Pierce after 0.6 s or breach after 1.2 s. Leave three pressure cells empty and five metres behind you.|短押しで蓄圧、再度押して発射。0.6 秒で貫通、1.2 秒で壁を破る。禁圧には空きが三枠以上、後方に五メートル必要。
Q 读方向 · 站上解算台，再按一次聚焦|Q for bearings · Tap again on a survey plate to focus|Q で方位を読む · 測量台で再度押して集束
靠近第一个候选 · E 接入，等待读取 5 秒|Approach the first candidate · Tap E and wait 5 s|最初の候補に近づく · E で接続して 5 秒待つ
跟着白色灯带到冷库，轻按 E 深扫|Follow the white lights to cold storage · Tap E to deep scan|白い照明を辿り冷蔵庫へ · E を短押しで精密走査
到另一端归档井 · E 接入，等待归档|At the far shaft, tap E and wait for archiving|対岸の収蔵井で E を押し収蔵を待つ
长按聚焦|Hold to focus|長押しで集束
长按|Hold|長押し
轻按|Tap|短押し
按住|Hold down|押し続ける
跳过|Skip|スキップ
`,`
左摇杆|Stick|左スティック
外圈|Outer ring|外周
划动|Swipe|スワイプ
交互|Use|操作
触屏操作|Touch controls|タッチ操作
摇杆向前推，点跳跃越过箱架|Stick forward · Tap Jump to vault|左スティックを前へ。跳躍で箱を越える
瞄准核心，按住射击，蓄压后松开|Aim at the core · Hold Fire, then release|コアに照準。射撃を長押ししてから離す
瞄准核心，点射击蓄压，再点一次开火|Aim at the core · Tap Fire to charge, tap again to shoot|コアに照準。射撃で蓄圧、もう一度押して発射
按一次切换扫描与交互|Tap to toggle scans and interaction|走査と操作をタップで切り替える
左下拖动行走，推到外圈冲刺。在空白处划动视角。|Drag at lower left to walk. Push to the outer ring to sprint. Swipe the open view to look around.|左下をドラッグして移動、外周まで倒すとダッシュ。空いている場所をなぞると視点が動く。
轻点瞄准切换视野。按住射击时可以拖动瞄准，滑到取消后松手可撤销蓄压。|Tap Aim to toggle the sights. Drag on Fire to adjust aim. Slide to Cancel and lift to abandon the charge.|照準をタップして切り替える。射撃を押しながらなぞると照準を調整できる。キャンセルまで滑らせて離すと蓄圧を解除。
行程|Journey|旅程
画面|Graphics|画面
抗锯齿|Anti-aliasing|アンチエイリアス
轮廓平滑|Edges|輪郭補正
多重采样|Multisampling|マルチサンプル
手柄|Controller|ゲームパッド
阅读与声音|Text and audio|表示と音声
标准|Standard|標準
巡检|Inspection|巡検
自定义|Custom|カスタム
冰青|Ice|氷青
琥珀|Amber|琥珀
朱红|Vermilion|朱
标准的侦测、追踪与深扫时长。|Standard detection, pursuit and scan timing.|標準の感知、追跡、精密走査時間。
注意力增长慢 25%，93 才有追猎者，最多一名。撤离中断保留一半进度。风声指向未走过的路。|Attention rises 25% slower. One hunter at 93. Interrupted extraction keeps half progress. Wind marks unexplored paths.|警戒上昇が25%低下。追跡者は93から1体まで。撤収中断で進行半分を維持。風が未知の道を示す。
注意力增长快 20%，65 开始追猎，88 清剿。增援带织盾机。归档前先让附近的中继停机。|Attention rises 20% faster. Hunt at 65, purge at 88. Shield escorts. Shut down nearby relays before archiving.|警戒上昇が20%加速。65で追跡、88で掃討。増援に防壁機が随伴。収蔵前に付近の中継を停止。
以下调整仅对当前设备生效。|These changes apply on this device only.|以下はこの端末のみ有効。
难度|Difficulty|難易度
侦测响应|Detection rate|感知速度
坠落伤害|Fall damage|落下損傷
压力散热|Cooling rate|放熱速度
深扫时长|Deep scan time|精密走査時間
在锚点或泊位可以切换难度。|Change difficulty at an anchor or the berth.|難易度は錨点か泊地で変更可能。
扫描辅助|Scan assistance|走査補助
聚焦时减速|Slow time while focusing|集束時に減速
显示已访节点和连线|Show visited nodes and links|訪問済みの節点と接続を表示
手记提示|Note hints|手記ヒント
按一次切换瞄准、冲刺与接入|Toggle aim, sprint and link with a tap|照準・ダッシュ・接続を切替式にする
再按一次开火|Press again to fire|もう一度押して発射
第一次扫描为宽扫，读数期间再按一次聚焦。|Tap to scan, then tap again during the reading to focus.|最初の走査は広域。読取中に再度押すと集束。
画质|Quality|画質
动态分辨率  70–100%|Dynamic resolution  70–100%|動的解像度  70–100%
视野|Field of view|視野角
湿面反射|Wet reflections|濡れた面の反射
接触阴影|Contact shadows|接触影
灯下投影|Local light shadows|局所光の影
体积光|Volumetric light|ボリュームライト
辉光|Bloom|ブルーム
胶片颗粒|Film grain|フィルム粒子
景深|Depth of field|被写界深度
运动模糊|Motion blur|モーションブラー
色差|Chromatic aberration|色収差
动态镜头与震动|Camera motion and shake|カメラ動作と振動
脚步起伏|Head bob|歩行時の上下動
镜头侧倾|Camera roll|傾き
减少动态效果|Reduce motion|動きを抑える
预设|Preset|プリセット
亮度|Brightness|明るさ
对比度|Contrast|コントラスト
伽马|Gamma|ガンマ
退出全屏|Exit fullscreen|全画面解除
全屏|Fullscreen|全画面
未能切换全屏|Fullscreen change failed|全画面切替失敗
摇杆死区|Stick dead zone|スティック遊び
交换左右摇杆|Swap sticks|左右のスティックを交換
视角灵敏度|Look sensitivity|視点感度
反转纵向视角|Invert vertical look|上下視点を反転
选中操作后按新键。已有绑定会自动互换。|Choose an action, then press a key. Existing bindings swap automatically.|操作を選んでキーを押す。使用中の割り当ては自動で入れ替わる。
恢复默认按键|Reset bindings|初期割り当てに戻す
语言|Language|言語
界面缩放|Interface scale|画面表示倍率
文字大小|Text size|文字サイズ
信号颜色|Signal colour|信号色
高对比文字|High contrast text|高コントラスト文字
关键声音字幕|Sound captions|重要音の字幕
主音量|Master volume|主音量
环境声|Ambience|環境音
音乐|Music|音楽
单声道|Mono|モノラル
使用本机语音朗读对白|Read dialogue with a local voice|端末の音声で会話を読み上げる
`,`
无声长阶|The Silent Ascent|静寂の大階段
在两堵水泥墙之间，沿石像登上 194 米高的长阶。|Follow the stone figures up 194 metres between two walls of concrete.|二つのコンクリート壁の狭間で、石像に沿って高低差194メートルの階段を上る。
慢走过桥。在三道桥心的圆环内停步，长按扫描，能让上层的守卫保持沉寂。顶层可深扫归档，不计入六域密钥。|Walk softly. Stand still in each of the three bridge rings and hold Scan to keep the upper guards dormant. Deep-scan and archive at the top. This record is separate from the six district keys.|橋はゆっくり渡ろう。三つの橋の中央で輪の中に立ち止まり、スキャンを長押しすると上層の警備が目覚めない。最上階で深層スキャンと記録が可能。六領域の鍵には含まれない。
沿像登阶，轻步过桥|Climb by the statues. Tread softly.|石像沿いに上り、橋は静かに
残骸箱|Salvage cache|残骸箱
下门|Lower gate|下の門
北廊 · 低桥|North gallery · Low bridge|北回廊 · 下橋
折返台|Switchback|折り返し
敞廊 · 中桥|Open gallery · Middle bridge|外回廊 · 中橋
断柱台|Broken column|折れた柱
北廊 · 高桥|North gallery · High bridge|北回廊 · 上橋
上廊|Upper gallery|上の回廊
侧廊|Side gallery|脇回廊
听壁|Listening wall|聴壁
最后的长阶|Last flight|最後の階段
天隙|Slit of sky|空の裂け目
上门|Upper gate|上の門
无首像|Headless statue|首のない像
折返台 · 锚点|Switchback · Anchor|折り返し · アンカー
上廊 · 锚点|Upper gallery · Anchor|上の回廊 · アンカー
无首像 · 锚点|Headless statue · Anchor|首のない像 · アンカー
天隙 · 解算台|Slit of sky · Decoder|空の裂け目 · 解読台
上门 · 解算台|Upper gate · Decoder|上の門 · 解読台
上门 · 归档井|Upper gate · Archive shaft|上の門 · 記録井
先停步，再聚焦|Stand still before focusing|立ち止まってから集束
三处听孔沉寂 · 上桥守卫停机|All three vents silent · Upper guards dormant|三つの聴孔は沈黙 · 上橋の警備は休止
听孔沉寂 ·|Vents silenced ·|聴孔の沈黙 ·
桥下有回声 · 放慢脚步，桥心停步聚焦|Echoes below · Slow down. Stop and focus at the centre.|橋下の反響 · 速度を落とし、中央で立ち止まって集束
石桥震动 · 停步|Bridge shaking · Stop|石橋が揺れている · 止まれ
桥面共振|Bridge resonance|橋面の共振
回声惊动了上桥的守卫|Echoes woke the upper guards|反響で上橋の警備が起動した
将序列带到上门 · 长按归档|Carry the sequence to the upper gate · Hold to archive|配列を上の門へ運び、長押しで記録
过桥到上门 · 靠近候选，长按深扫|Cross to the upper gate · Hold by the candidate to deep-scan|上の門へ渡り、候補のそばで長押しして深層スキャン
停稳后长按扫描 · 关闭听孔|Stand still and hold Scan · Silence the vent|立ち止まりスキャンを長押し · 聴孔を封じる
轻步过桥 · 桥心圆环可以聚焦|Walk softly · Focus in the ring at the centre|橋は静かに · 中央の輪の中で集束
沿石像登阶至顶层 ·|Follow the statues up ·|石像沿いに最上階へ ·
桥心|Vent|聴孔
到桥心停步|Stop in the ring|中央の輪で停止
桥心 · 停步聚焦|Bridge centre · Stop and focus|橋の中央 · 止まって集束
上门的序列已经归档。石阶下的回声渐渐消失。|Sequence archived at the upper gate. The echoes below the stairs fade.|上の門で配列を記録。石段の下の反響が消えてゆく。
长阶记录 +|Ascent records +|大階段の記録 +
长阶记录不计入六域密钥|Ascent records are separate from the six district keys|大階段の記録は六領域の鍵に含まれない
`],bS=new Map,xS=new Map,SS=/[\u3400-\u9fff]/;function CS(e){for(let t of e){let e=t[0],n=bS.get(e);if(n){if(n[1]!==t[1]||n[2]!==t[2])throw Error(`Ambiguous translation `+e);continue}if(bS.set(e,t),e.includes(`#`)||e.length>110)continue;let r=xS.get(e[0]);r||(r=[],xS.set(e[0],r));let i=r.findIndex(t=>t[0].length<e.length);i<0?r.push(t):r.splice(i,0,t)}}function wS(e){for(let t of e.trim().split(`
`)){let[e,n,r]=t.split(`|`);if(!e||!n||!r)throw Error(`Incomplete text `+t);CS([[e,n,r]])}}for(let e of[...yS,`
防区沙盘|Sector model|防区模型
沙盘 · 回收体|Model · Reclaimer|模型 · 回収体
接通防区沙盘|Start sector model|防区模型を起動
复位防区沙盘|Reset sector model|防区模型を初期化
01  监视塔 · 发现|01  Watchtower · Detect|01  監視塔 · 検知
02  中继 · 通知|02  Relay · Report|02  中継 · 通報
03  造换塔 · 下载|03  Array · Download|03  造換塔 · ダウンロード
04  节点 · 供电|04  Node · Power|04  節点 · 給電
轻射切断供能缆|Tap to sever cable|軽射で電源線を切断
防区沙盘已复位|Sector model reset|防区模型を初期化
短按 Q · 查验防区沙盘|Tap Q · Inspect sector model|Q 短押し · 防区模型を調査
中继已断 · 失去协同|Relay down · Units can no longer coordinate|中継途絶 · 連携停止
护盾已熄 · 穿射调度中继|Shield down · Pierce the relay|防壁消失 · 中継器を貫通せよ
回收体收不到指令|Reclaimer cut off|回収体に指令が届かない
四层已静默 · 台前可复位|Four layers silent · Reset at the panel|四層とも沈黙 · 操作盤で初期化
回收体接近中 · 轻射可打断|Reclaimer arriving · Tap to interrupt|回収体接近 · 軽射で阻止
抢修 ×3 · 轻射打断回收体|Repair at ×3 · Tap to stop the reclaimer|修理 ×3 · 軽射で回収体を止める
再轻射两次即可停机|Two more taps will shut it down|あと二発で停止
维修中止 · 等待自行重启|Repair aborted · Automatic restart pending|修理中断 · 自動復帰を待機
停机四分钟 · 沙盘时钟 ×8|Offline for four minutes · Model clock ×8|四分停止 · 模型時計 ×8
再射击一次|Fire again|もう一度撃つ
监视中止 · 切断右侧供电|Watch blind · Cut power on the right|監視停止 · 右の電源を切れ
切断右侧供电 · 拆掉中继|Cut power on the right, then break the relay|右の電源を切り、中継を破壊
试射造换塔 · 三次轻射|Try the array · Three light shots|造換塔を試射 · 軽射三回
节点有装甲 · 用穿射|Armoured node · Use a piercing shot|装甲節点 · 貫通射撃を
盾面偏转 · 先切断右侧供电|Deflected · Cut power on the right first|弾かれた · 先に右の電源を切れ
右侧有旧防区沙盘 · 可试射|Old model to the right · Test fire available|右に旧防区模型 · 試射可
抢修完成 · 造换塔恢复下载|Repaired · Downloads restored|応急修理完了 · 造換塔再稼働
穿堂风 · 通往未探区域|Draught · Unexplored path|吹き抜ける風 · 未踏の道
已应允|Promised|約束あり
相识|Acquainted|面識あり
再次轻按开火|Tap again to fire|もう一度押して撃つ
站上解算台 · Q 宽扫，再按一次聚焦|Stand on the plate · Q to scan, again to focus|測量台に立つ · Q で広域走査、再度押して集束
朝向 #° 再聚焦|Face #° and focus again|方位 #° で再集束
在测距台向 #° 长按 Q 聚焦|On the plate face #° · Hold Q to focus|測距台で方位 #° へ · Q 長押しで集束
缓冲丢失 # 条|Lost from buffer × #|仮保存喪失 # 件
保留 # 处旧灼痕|# old scars retained|焼け跡を # か所保持
跨过 # 年。缓冲丢失 # 条。原路已不复存在。|# years passed. Sequences lost from buffer × #. The old route is gone.|# 年経過。仮保存を # 件喪失。元の道はもうない。
归档 # 条。离开 # 周。新支路已经焊上。|# archived. Away for # weeks. New branches welded on.|# 件収蔵。# 週間の不在。新たな支路が溶接された。
缓冲丢失 # 条。井门关闭了 # 周。|# lost from buffer. Lift sealed for # weeks.|仮保存を # 件喪失。井戸閉鎖 # 週間。
缓冲丢失 # 条。井门关闭了 # 年。|# lost from buffer. Lift sealed for # years.|仮保存を # 件喪失。井戸閉鎖 # 年。
西环桥|West ring bridge|西環状橋
东环桥|East ring bridge|東環状橋
选择检视对象|Choose a model|モデルを選択
巡视|Patrol|巡回
追击|Pursuit|追跡
出招|Action|動作
求援|Call|要請
扑击|Pounce|飛び掛り
射击|Fire|射撃
重炮|Cannon|砲撃
收盾|Fold|格納
束射|Beam|照射
斩击|Slash|斬撃
放网|Web|投網
倒地|Fall|転倒
雾亥　／　无图之域|Killy　/　Unmapped|霧亥　／　地図なき領域
雾亥，可拖动旋转，滚轮拉近。空格暂停，句号逐帧。|Killy. Drag to orbit, scroll to zoom. Space to pause, period to step.|霧亥。ドラッグで回転、ホイールで拡大。スペースで一時停止、ピリオドでコマ送り。
切换照明 L|Lighting · L|照明切替 L
隐藏操作栏 H|Hide controls · H|操作を隠す H
净画面|Hide controls|表示を隠す
进入游戏 ↗|Play ↗|本編へ ↗
机位|Viewpoint|視点
三视图|Three views|三面図
正面|Front|正面
背面|Back|背面
半身|Portrait|上半身
拖动旋转　滚轮拉近|Drag to orbit　Scroll to zoom|ドラッグで回転　ホイールで拡大
双击复位|Double-click to reset|ダブルクリックで戻す
暂停 / 继续　空格|Pause / Resume　Space|停止・再生　スペース
下一帧|Next frame|コマ送り
动作|Movement|動作
攀爬|Climb|登攀
跳跃|Jump|跳躍
翻越|Vault|乗越
急停|Brake|停止
转身|Turn|反転
横移|Strafe|横移動
穿射|Pierce|貫通
推击|Shove|打撃
受击|Hit|被弾
切换动作组 M|Switch actions · M|動作切替 M
切换动作组|Switch actions|動作切替
动作时间轴|Motion timeline|動作の時間軸
拖动检查动作 · 逗号后退，句号前进|Drag to seek · Comma back, period forward|ドラッグで移動 · コンマで戻す、ピリオドで送る
静立|Idle|待機
行走|Walk|歩く
跑动|Run|走る
举枪|Aim|構える
禁压|Breach|限圧解除
播放速度|Speed|再生速度
装配中|Assembling|装着中
显示操作栏|Show controls|操作を表示
无图之域。行走在仍在生长的超构造体，寻回真序列。非商业同人游戏。|Unmapped. Walk the growing megastructure and recover true sequences. A non-commercial fan game.|地図なき領域。成長を続ける超構造体を歩き、真正配列を探す。非営利ファンゲーム。
请使用开启 JavaScript 和 WebGL 2 的浏览器进入。|Enable JavaScript and WebGL 2 to play.|JavaScriptとWebGL 2対応のブラウザーが必要です。
`,`
接洽|Contact|接触
取材|Salvage|部材回収
取证|Evidence|証拠収集
旧居带的灯，还亮着吗？|Is the light in the Old Quarter still on?|旧居帯の明かり、まだついてる？
左手又松不开了。|Left hand's stuck again.|また左手が開かなくなった。
第七行，还空着。|Line seven is still blank.|七行目は、まだ空白です。
那束上行缆，接得通吗？|Is the uplink still working?|あの上り回線は、まだ通じますか？
交还|Return|返却
灯芯库|Wick locker|灯芯庫
活性合金|Live alloy|活性合金
拓本|Rubbing|拓本
上行缆|Uplink|上り回線
执行器|Actuator|駆動器
熔穿|Melted through|溶断
录音|Recording|録音
检修板|Access panel|点検板
牧潮信标|Tide beacon|潮笛の標識
控制节|Joints|制御節
牧潮核心|Tide core|潮笛の核
回执|Receipt|受領証
中继|Relay|中継器
测绘仪|Survey head|測量器
薄信封|Envelope|薄い封筒
施工面|Work site|施工面
断网壳|Dead shell|圏外殻
合拢|Closure|閉鎖
打断接头|Break joint|継ぎ目を破壊
水泵|Pump|ポンプ
备用联接|Bypass|予備回線
不同高度|Two heights|高低差
刻声板|Voice plate|録音板
水泵停转|Pump offline|ポンプ停止
供电正常|Powered|通電中
滤水机|Filter|濾過機
手套|Gloves|手袋
委托|Request|依頼
已接下|Accepted|受諾
或|or|または
每晚都有人换灯芯。可那双手套，几十年没沾过灰。|Someone changes the wick every night. Yet no dust on those gloves in decades.|毎晩、誰かが芯を替えてる。あの手袋には何十年も埃一つ付いてないのに。
再换一副身体，没准连你也忘了。|One more body and I might forget you, too.|また体を取り替えたら、あんたのことまで忘れそうだ。
名册上第七行是我。墙上刻的又是谁？|Line seven in the register is mine. Whose name is on the wall?|名簿の七行目は私です。壁に刻まれたのは誰でしょう。
来换岗的人没到。我的命令，过期了吗？|My relief never came. Have my orders expired?|交代が来ません。私の命令はもう失効したのでしょうか。
塔和泵共用一根线。水一停，我们就得走。|Tower and pump share a line. If the water stops, we leave.|塔とポンプは同じ線だ。水が止まればここを出るしかない。
只要门暗一会儿，就够我把床搬走。别让泵也停了。|A moment of darkness and I can move the bed. Keep the pump alive.|扉が少し暗くなれば寝台を運べる。ポンプまで止めないで。
这里的水尺永远指着昨天。|The gauge here always reads yesterday.|ここの水位計はいつも昨日を指す。
替我带一口气过去。别替我签名字。|Send a breath for me. Leave my name off it.|息を一つ届けてくれ。俺の名前は書かないで。
那封信，读不读随你。|Read the letter if you like. Your call.|あの手紙、読むかどうかは任せるよ。
等它合拢，或者让它停下。我得知道还有多久。|Watch it close, or stop it. I need to know how long we have.|閉じるのを見届けるか、止めてくれ。残り時間が知りたい。
归档以前，能回来告诉我外面怎样了吗？|Before you file it, come tell me what it's like out there.|保管する前に、外の様子を教えに戻ってくれる？
它过去了，或者桥上那只眼睛闭了，我就带孩子走。|Once it passes, or the eye on the bridge shuts, I can take the child across.|あれが通り過ぎるか、橋の目が閉じたら、この子と渡る。
我想知道是谁在学我说话。我不敢给它开门。|Who's copying my voice? I daren't open the door.|私の声を真似ているのは誰？怖くて開けられない。
我需要一份能证明它出错的记录。|I need a record that proves it was wrong.|間違いを証明できる記録が必要です。
舱停了，或是能听见壳里的信号，我就知道它还在不在。|If the pod goes quiet, or you hear the shell's signal, I'll know if it's there.|槽が止まるか、殻の中の信号が聞こえれば、まだいるか分かる。
钟一停，它们就找不到回家的路了。|When the bell stops, they lose their way home.|鐘が止まると、あの子たちは帰り道を見失う。
谢绝委托|Decline|断る
接下委托|Accept|引き受ける
修复单元 +1|Repair +1|修復ユニット +1
构件 +1|Part +1|部材 +1
构件 +3|Parts +3|部材 +3
散热片|Heat sink|放熱板
左手|Left hand|左手
名册|Register|名簿
回路|Circuit|回路
换岗申请|Relief request|交代申請
灯一闪一闪的那个，叫牧潮。|That blinking light. The Tide Call.|あの点滅灯が潮笛だ。
那架滤尘者每晚绕回来踩网。有人往它肩上钉了两枚控制节。|Every night the Sifter tramples our net. Two controls nailed to its shoulders.|あの濾塵機は毎晩、網を踏みに来る。誰かが肩に制御節を二本打った。
文字任务提示|Written objectives|文字による目標表示
行动提示|Field guidance|行動のヒント
查看记录|View record|記録を開く
泄洪闸门|Spill gates|放水ゲート
烧结压钳|Sinter press|焼結プレス
避雷支架|Lightning braces|避雷支柱
索引阵列|Index array|索引配列
育巢管道|Brood lines|育巣管路
九重封锁|Nine locks|九つの封鎖
长阶 · 194 m|Ascent · 194 m|長階段 · 194 m
异变协议|Variants|変異規約
信号校准|Calibration|信号較正
临时密钥|Local key|仮の鍵
封锁|Lockdown|封鎖
读码头|Reader|読取器
跨越|Vault|乗り越え
接驳|Docking|接続
水头|Surge|高波
第一封锁|Lock 01|第一封鎖
第二封锁|Lock 02|第二封鎖
井心|Well hub|井心
内甲|Inner shell|内殻
长阶|Ascent|長階段
信号外泄|Exposed|信号漏洩
接入中断|Interrupted|接続中断
分拣台|Sorting desk|仕分け台
逆向排气|Backdraft|逆噴射
追猎者|Hunter|追跡者
熔穿风险|Meltdown risk|溶断の危険
回路记录|Circuit log|回路記録
实测剖面|Survey profile|測量断面図
声纹记录|Voiceprint|声紋記録
沉降|Settling|沈降中
超出接驳范围|Out of range|接続圏外
巡扫干扰|Sweep interference|走査干渉
压钳|Press|プレス
回授反冲|Backlash|反動
猎体|Hatchling|孵化個体
支架|Frame|架台
断潮营撤离|Broken Tide evacuated|断潮の野営地が退避
位置已上传|Position relayed|位置送信済み
下载脊|Download spine|転送脊
`])wS(e);var TS=e=>e===`zh`?0:e===`en`?1:2,ES=e=>({zh:`简体中文`,en:`English`,ja:`日本語`})[e],eC=/-?\d+(?:\.\d+)?/g,tC={en:new Map,ja:new Map};function nC(e,t){let n=e.match(eC);if(n){let r=bS.get(e.replace(eC,`#`));if(r)return r[t].replace(/#/g,()=>n.shift()??``)}let r=``;for(let n=0;n<e.length;){let i=xS.get(e[n])?.find(t=>e.startsWith(t[0],n));if(!i){r+=e[n++];continue}let a=i[t];t===1&&/[\w]$/.test(r)&&/^\w/.test(a)&&(r+=` `),r+=a,n+=i[0].length}return r}function rC(e,t){if(e===`zh`||!t||!SS.test(t))return t;let n=bS.get(t),r=TS(e);if(n)return n[r];let i=tC[e],a=i.get(t);if(a)return a;if(e===`ja`&&/[ぁ-んァ-ヶ]/.test(t))return t;let o=t.split(/(　|  \/  |\n)/).map(e=>nC(e,r)).join(``);return i.size>1536&&i.clear(),i.set(t,o),o}export{Tb as $,dt as $a,hi as $i,mp as $n,gl as $r,h0 as $t,_5 as A,En as Aa,io as Ai,th as An,M as Ao,bu as Ar,E3 as At,w8 as B,mn as Ba,Ca as Bi,nm as Bn,eu as Br,C4 as Bt,v5 as C,Sn as Ca,Co as Ci,dh as Cn,ge as Co,vu as Cr,x3 as Ct,h5 as D,Tn as Da,to as Di,gh as Dn,V as Do,_u as Dr,a3 as Dt,X as E,Cn as Ea,_a as Ei,ph as En,ye as Eo,Tu as Er,p3 as Et,e5 as F,dn as Fa,lo as Fi,pm as Fn,ue as Fo,nu as Fr,_3 as Ft,rx as G,rn as Ga,la as Gi,Cp as Gn,fl as Gr,sv as Gt,S8 as H,ln as Ha,ho as Hi,em as Hn,wl as Hr,c4 as Ht,S5 as I,gn as Ia,go as Ii,um as In,de as Io,tu as Ir,s3 as It,d8 as J,an as Ja,Si as Ji,pp as Jn,vl as Jr,cv as Jt,E8 as K,en as Ka,oa as Ki,im as Kn,hl as Kr,uv as Kt,lx as L,_n as La,yo as Li,lm as Ln,iu as Lr,o3 as Lt,x5 as M,er as Ma,fa as Mi,ih as Mn,be as Mo,ou as Mr,b3 as Mt,p5 as N,xn as Na,ao as Ni,Tm as Nn,me as No,cu as Nr,y3 as Nt,g5 as O,yn as Oa,xa as Oi,_h as On,N as Oo,yu as Or,h3 as Ot,b5 as P,un as Pa,ga as Pi,sh as Pn,fe as Po,ru as Pr,g3 as Pt,bb as Q,ft as Qa,Ti as Qi,xp as Qn,dl as Qr,_0 as Qt,tx as R,pn as Ra,ba as Ri,dm as Rn,Tl as Rr,t3 as Rt,E5 as S,bn as Sa,ts as Si,ng as Sn,U as So,gu as Sr,S3 as St,m5 as T,nr as Ta,To as Ti,fh as Tn,xe as To,hu as Tr,u3 as Tt,ix as U,Et as Ua,ca as Ui,op as Un,Cl as Ur,a4 as Ut,ex as V,hn as Va,eo as Vi,tm as Vn,xl as Vr,_4 as Vt,x8 as W,nn as Wa,ua as Wi,lp as Wn,bl as Wr,ov as Wt,f8 as X,bt as Xa,yi as Xi,vp as Xn,ml as Xr,E0 as Xt,u8 as Y,ut as Ya,gi as Yi,ap as Yn,_l as Yr,fv as Yt,l8 as Z,xt as Za,vi as Zi,_p as Zn,yl as Zr,ev as Zt,t7 as _,ur as _a,bo as _i,sg as _n,W as _o,hd as _r,v3 as _t,T7 as a,br as aa,rc as ai,u0 as an,vt as ao,hf as ar,i8 as at,w5 as b,or as ba,xo as bi,q as bn,F as bo,td as br,T3 as bt,w7 as c,ei as ca,pc as ci,o_ as cn,Se as co,pf as cr,yb as ct,s7 as d,Tr as da,Cs as di,u_ as dn,B as do,wd as dr,rb as dt,ci as ea,sc as ei,g0 as en,_t as eo,yp as er,Eb as et,c7 as f,mr as fa,Ss as fi,d_ as fn,z as fo,fd as fr,ib as ft,a7 as g,sr as ga,os as gi,K as gn,Te as go,xd as gr,c3 as gt,l7 as h,ir as ha,wo as hi,tg as hn,ve as ho,vd as hr,f3 as ht,gS as i,xr as ia,ic as ii,d0 as in,pt as io,xf as ir,Cb as it,Ex as j,tr as ja,ro as ji,nh as jn,Ee as jo,Cu as jr,i3 as jt,y5 as k,wn as ka,oo as ki,wm as kn,_e as ko,wu as kr,C3 as kt,C7 as l,ti as la,Es as li,l_ as ln,G as lo,Sd as lr,sb as lt,i7 as m,hr as ma,cs as mi,ag as mn,H as mo,yd as mr,m3 as mt,rC as n,si as na,Ec as ni,c0 as nn,gt as no,Cf as nr,Sb as nt,E7 as o,Cr as oa,Sc as oi,y1 as on,St as oo,mf as or,o8 as ot,T5 as p,gr as pa,ss as pi,s_ as pn,L as po,pd as pr,E6 as pt,T8 as q,on as qa,_i as qi,fp as qn,pl as qr,lv as qt,CS as r,wr as ra,ac as ri,m0 as rn,mt as ro,bf as rr,s8 as rt,e9 as s,ii as sa,Cc as si,l1 as sn,tt as so,Sf as sr,a8 as st,ES as t,ui as ta,tc as ti,l0 as tn,yt as to,np as tr,xb as tt,t9 as u,Sr as ua,ws as ui,c_ as un,P as uo,tf as ur,cb as ut,e7 as v,ar as va,es as vi,og as vn,he as vo,cd as vr,r3 as vt,d5 as w,vn as wa,So as wi,hh as wn,I as wo,xu as wr,d3 as wt,n7 as x,lr as xa,is as xi,ig as xn,pe as xo,rd as xr,w3 as xt,r7 as y,rr as ya,ns as yi,vh as yn,R as yo,id as yr,l3 as yt,nx as z,fn as za,ya as zi,hp as zn,El as zr,T4 as zt};