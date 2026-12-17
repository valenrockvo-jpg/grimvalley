// ¿La partida sigue ahí después de guardar y recargar? Repite N veces con perfiles nuevos.
// uso: node tGuardado.js [html] [N]
const {chromium}=require('playwright');
const HTML=process.argv[2]||'/home/user/grimvalley/grimvalley-pc.html',N=+(process.argv[3]||10),WAIT=+(process.argv[4]||0);
(async()=>{const b=await chromium.launch();let bad=0;
for(let k=0;k<N;k++){const c=await b.newContext({viewport:{width:1100,height:700}});const p=await c.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message));
const LOG=[];p.on('console',m=>{const t=m.text();if(t.startsWith('[LS]'))LOG.push(t.slice(0,300))});
await p.addInitScript(()=>{const P=Storage.prototype,rm=P.removeItem,cl=P.clear,si=P.setItem;P.removeItem=function(k){if(/slot|last/.test(k))console.log('[LS] remove '+k+' '+new Error().stack.split('\n').slice(2,5).join(' | '));return rm.apply(this,arguments)};P.clear=function(){console.log('[LS] clear '+new Error().stack.split('\n').slice(2,5).join(' | '));return cl.apply(this,arguments)};P.setItem=function(k,v){if(/slot|last/.test(k)&&(!v||String(v).length<50))console.log('[LS] set '+k+'='+String(v).slice(0,40));return si.apply(this,arguments)}});
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto(HTML.startsWith('http')?HTML:'file://'+HTML);await p.waitForTimeout(1500);
await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2200);
const a=await p.evaluate(()=>window.__gvdbg("(function(){var r={S:!!S,cur:cur,PFX:PFX,LASTK:LASTK,visit:!!(typeof NET!=='undefined'&&NET.visit)};r.ok=writeSlot(cur);save();r.keys=Object.keys(localStorage).filter(function(k){return k.indexOf('slot')>=0||k.indexOf('last')>=0||k.indexOf('ow')>=0||k.indexOf('w-')>=0});return r})()"));
if(WAIT)await p.waitForTimeout(WAIT);await p.reload();await p.waitForTimeout(1500);
const keys=await p.evaluate(()=>Object.keys(localStorage));
const slot=await p.evaluate(()=>!!localStorage.getItem('dreamtown-slot-0'));
await p.evaluate(()=>{const e=document.querySelector('[data-act=continue]');if(e)e.click()});
let cont=false;for(let i=0;i<40&&!cont;i++){cont=await p.evaluate(()=>!!(window.dreamcity&&window.dreamcity.state()));if(!cont)await p.waitForTimeout(250)}
const ok=slot&&cont;if(!ok)bad++;
console.log(k,ok?'OK':'FALLA',JSON.stringify(a),'tras recargar: partida guardada',slot,'continuar la cargó',cont,'claves',keys.length,JSON.stringify(keys.filter(x=>!/keys|tips|sc$|migr|profile/.test(x))),pe.slice(0,2));if(!ok)console.log('   LOG',JSON.stringify(LOG));await c.close()}
console.log('fallas',bad,'de',N);await b.close()})();
