// Prueba de humo de las mecánicas principales. Cada una se mide antes/después; no se da por buena sin evidencia.
// uso: node tMecanicas.js [url]
const {chromium}=require('playwright');
const URL=process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html';
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1280,height:720}});const p=await c.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,150)));
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2500);
const ev=s=>p.evaluate(s=>window.__gvdbg(s),s);
const entrar=async()=>{await ev("(function(){if(DUN)try{dunExit(true)}catch(e){}return 1})()");await p.waitForTimeout(600);await p.evaluate(()=>window.dreamcity.mzx.start(0,1));for(let i=0;i<20;i++){await p.waitForTimeout(500);if(await ev('!!(DUN&&DUN.mz)'))return true}return false};const R={};const ok=(k,v,d)=>{R[k]={ok:!!v,d};};
// 1 fabricar (por la interfaz)
try{const a=await ev("JSON.stringify(inv())");await p.evaluate(()=>window.dreamcity.ow('craft',0));await p.waitForTimeout(300);
 const name=await p.evaluate(()=>{const bt=[...document.querySelectorAll('[data-act=craftgo]')].find(x=>!x.disabled);if(!bt)return null;const n=bt.closest('li,.row,div').textContent.trim().slice(0,30);bt.click();return n});await p.waitForTimeout(300);
 const z=await ev("JSON.stringify(inv())");const A=JSON.parse(a),Z=JSON.parse(z);const ch=Object.keys({...A,...Z}).filter(k=>(A[k]||0)!==(Z[k]||0)).map(k=>k+':'+(A[k]||0)+'→'+(Z[k]||0));ok('fabricar',name&&ch.length,name+' | '+ch.join(' '))}catch(e){ok('fabricar',0,e.message)}
await ev("closeWin();1");
// 2 construir
try{const r=await ev("(function(){var n=S.b.length,g=S.gold;S.gold=Math.max(S.gold,99999);startPlace('house');var t=0;var res='';for(var dy=-8;dy<=8&&S.b.length===n;dy+=2)for(var dx=-10;dx<=10&&S.b.length===n;dx+=2){try{if(typeof cur!=='undefined'&&cur){}}catch(e){}if(typeof PLACE!=='undefined'&&PLACE){PLACE.x=(S.b[0].x+dx);PLACE.y=(S.b[0].y+dy)}try{confirmPlace()}catch(e){res=e.message}}var nb=S.b.length;try{cancelPlace()}catch(e){}return JSON.stringify({antes:n,despues:nb,err:res,PLACE:typeof PLACE})})()");ok('construir',JSON.parse(r).despues>JSON.parse(r).antes,r)}catch(e){ok('construir',0,e.message)}
// 3 comercio
try{await p.evaluate(()=>window.dreamcity.ow('vshop',0));await p.waitForTimeout(300);const g0=await ev("S.gold");const bt=await p.evaluate(()=>{const x=[...document.querySelectorAll('#wl button[data-act]')].filter(b=>!b.disabled&&/comprar|vender/i.test(b.textContent));if(!x.length)return null;const t=x[0].textContent.trim()+' ['+x[0].dataset.act+']';x[0].click();return t});await p.waitForTimeout(300);const g1=await ev("S.gold");ok('comercio',bt&&g0!==g1,bt+' oro '+g0+'→'+g1)}catch(e){ok('comercio',0,e.message)}
await ev("closeWin();1");
// 4 mundos abiertos: generar cada uno
try{const r=await ev("(function(){var o=[];Object.keys(OWM).forEach(function(k){var t=performance.now();try{owStart(+k);var D=DUN,G=D&&D.g;o.push(k+':'+(G?G.W+'x'+G.H:'sin mapa')+' '+Math.round(performance.now()-t)+'ms'+(G&&G.ow?'':' (sin ow)'))}catch(e){o.push(k+':ERROR '+e.message)}try{dunExit(true)}catch(e){}});return o.join(' | ')})()");ok('mundos',!/ERROR|sin/.test(r),r)}catch(e){ok('mundos',0,e.message)}
await p.waitForTimeout(500);
// 5 mazmorra completa hasta el jefe
try{await entrar();let fases=[];for(let i=0;i<12;i++){const r=await p.evaluate(()=>{const D=window.dreamcity.dun();if(!D||!D.mz)return 'fuera';window.dreamcity.mzx.kill();const ph=D.mz.ph,boss=D.g.en.some(e=>e.boss);return ph+(boss?'J':'')});fases.push(r);if(r==='fuera')break;await p.waitForTimeout(150);await p.evaluate(()=>{try{window.dreamcity.mzx.next()}catch(e){}});await p.waitForTimeout(250)}
 ok('mazmorra',fases[0]!=='fuera'&&fases.some(f=>/^10J/.test(f))&&fases[fases.length-1]==='fuera',fases.join(','))}catch(e){ok('mazmorra',0,e.message)}
await p.waitForTimeout(800);
// 6 jefe: aparece y se puede derrotar
try{await entrar();
 const r=await p.evaluate(()=>{const D=window.dreamcity.dun();D.mz.ph=9;window.dreamcity.mzx.kill();window.dreamcity.mzx.next();const b=D.g.en.find(e=>e.boss);return b?JSON.stringify({k:b.k,hp:b.hp}):'sin jefe en fase '+D.mz.ph});await p.waitForTimeout(500);
 const r2=await p.evaluate(()=>{window.dreamcity.mzx.kill();const D=window.dreamcity.dun();return D?JSON.stringify({vivos:D.g.en.filter(e=>e.hp>0&&!e.dead).length,ph:D.mz&&D.mz.ph}):'salió'});ok('jefe',/"k"/.test(r)&&/vivos":0|salió/.test(r2),r+' → '+r2)}catch(e){ok('jefe',0,e.message)}
await ev("(function(){if(DUN)try{dunExit(true)}catch(e){}return 1})()");await p.waitForTimeout(600);
// 7 guardado de inventario: marcar un objeto, guardar, recargar, continuar
try{await ev("(function(){inv().wood=(inv().wood||0)+777;writeSlot(cur);save();return 1})()");const w0=await ev("inv().wood");await p.reload();await p.waitForTimeout(1500);await p.evaluate(()=>{const e=document.querySelector('[data-act=continue]');if(e)e.click()});await p.waitForTimeout(2000);const w1=await ev("S?inv().wood:'sin partida'");ok('guardado-inventario',w0===w1,w0+' → '+w1)}catch(e){ok('guardado-inventario',0,e.message)}
const gerr=await ev("JSON.stringify(GVERR.list.map(function(r){return r.c+'× '+r.m+' @ '+r.at}))").catch(()=>'?');
for(const k in R)console.log((R[k].ok?'OK   ':'FALLA')+' '+k.padEnd(20)+' '+R[k].d);
console.log('errores juego',gerr);console.log('errores página',JSON.stringify(pe.slice(0,10)));await b.close()})();
