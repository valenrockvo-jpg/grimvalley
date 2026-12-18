// Abre cada ventana en varios tamaños y revisa: errores, que quepa en pantalla, texto cortado, botones tapados.
// uso: node tVentanas.js [url] [carpetaCapturas]
const {chromium}=require('playwright');const fs=require('fs');
const URL=process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html',CAP=process.argv[3];if(CAP)fs.mkdirSync(CAP,{recursive:true});
const W='achs arsenal b baks books cave chest clima comps cook coop craft credits ctrls custom daily dex dinv equip errlog expcode guide happy help heroeq hotbar imp keybind keyhelp keys kit log map mats mforge mzsel opin p1sheet p1up privacy prof quests research road slots stats tasks trade tuto vil vils vote vshop settings'.split(' ');
(async()=>{const b=await chromium.launch();const res={};
for(const [vw,vh] of [[1280,720],[1920,1080],[390,844]]){const c=await b.newContext({viewport:{width:vw,height:vh}});const p=await c.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,120)));
 await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
 await p.goto(URL);await p.waitForTimeout(1500);await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2500);
 for(const k of W){const n0=pe.length;let r;try{
  await p.evaluate(k=>{try{window.__gvdbg('closeWin&&closeWin();1')}catch(e){}window.dreamcity.ow(k, k==='b'||k==='vil'||k==='vote'?1:0)},k);await p.waitForTimeout(250);
  r=await p.evaluate(()=>{const w=document.querySelector('#wl:not([hidden]) .win, #wl:not([hidden]), .win:not([hidden])');const all=[...document.querySelectorAll('.win')].filter(x=>x.offsetParent);const el=all[all.length-1];if(!el)return {abierta:false};
   const R=el.getBoundingClientRect(),V={w:innerWidth,h:innerHeight};const fuera=R.left<-1||R.top<-1||R.right>V.w+1||R.bottom>V.h+1;
   let cort=0,ej=[];el.querySelectorAll('button,.btn,b,span,p,h3,h4,label,td').forEach(e=>{if(!e.offsetParent||!e.textContent.trim())return;const s=getComputedStyle(e);if(s.overflow==='visible'&&s.textOverflow!=='ellipsis'&&e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&s.display!=='inline'){cort++;if(ej.length<3)ej.push(e.textContent.trim().slice(0,30))}});
   let anchoInterno=el.scrollWidth>el.clientWidth+2;
   return {abierta:true,titulo:(el.querySelector('h2,h3,h4')||{}).textContent?.trim().slice(0,40),x:Math.round(R.left),y:Math.round(R.top),w:Math.round(R.width),h:Math.round(R.height),fuera,scrollHoriz:anchoInterno,cortados:cort,ej}});
 }catch(e){r={err:e.message.slice(0,100)}}
 if(pe.length>n0)r.errores=pe.slice(n0);
 if(CAP&&r.abierta&&(r.fuera||r.scrollHoriz||r.cortados||r.errores))await p.screenshot({path:`${CAP}/${k}-${vw}.png`});
 (res[k]=res[k]||{})[vw]=r}
 await c.close()}
let malos=0;for(const k of W){const v=res[k];const pr=Object.entries(v).filter(([w,r])=>!r.abierta||r.fuera||r.scrollHoriz||r.cortados||r.errores||r.err);if(pr.length){malos++;console.log(k.padEnd(9),pr.map(([w,r])=>w+':'+(r.err?'ERR '+r.err:!r.abierta?'no abre':[r.fuera&&`fuera(${r.x},${r.y},${r.w}x${r.h})`,r.scrollHoriz&&'scroll-horizontal',r.cortados&&`${r.cortados} textos cortados ${JSON.stringify(r.ej)}`,r.errores&&'ERRORES '+JSON.stringify(r.errores)].filter(Boolean).join(' '))).join(' | '))}}
console.log('ventanas con problemas',malos,'de',W.length);await b.close()})();
