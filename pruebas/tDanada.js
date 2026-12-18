// Partidas dañadas: el juego debe arrancar sin errores con datos rotos y NUNCA perder
// los datos dañados al empezar otra partida encima (quedan copiados aparte).
// Uso: node pruebas/tDanada.js [url]
const {chromium}=require('playwright');const U=process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html';
const ROTO='{"v":4,"b":[{"type":"hall","x":5';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:720}});const p=await ctx.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,160)));
let falla=0;const ok=(c,m)=>{console.log((c?'OK   ':'FALLA')+' '+m);if(!c)falla++};
await p.goto(U);await p.evaluate(r=>{localStorage.clear();localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('dreamtown-slot-0',r);localStorage.setItem('dreamtown-last','0');localStorage.setItem('grim-opt','{roto');localStorage.setItem('dreamtown-profile','no es json')},ROTO);
await p.reload();await p.waitForTimeout(2500);
const ev=s=>p.evaluate(s=>window.__gvdbg(s),s);
ok(await p.locator('#title').isVisible().catch(()=>false)||await ev("!S"),'arranca en el título con datos rotos (sin partida cargada)');
ok(await ev("lastSlot()===-1"),'«Continuar» no intenta cargar la ranura dañada');
const sl=await ev("slotsHTML()");ok(/dañada/.test(sl),'la lista de ranuras marca la ranura 1 como dañada');
await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2500);
await ev("save()");await p.waitForTimeout(800);
const cp=await p.evaluate(()=>localStorage.getItem('dreamtown-danada-0'));ok(cp===ROTO,'los datos dañados quedaron copiados en dreamtown-danada-0');
const idb=await p.evaluate(()=>new Promise(r=>{const q=indexedDB.open('grimvalley-copias',1);q.onsuccess=()=>{const out=[];const c=q.result.transaction('b').objectStore('b').openCursor();c.onsuccess=()=>{const x=c.result;if(x){out.push({why:x.value.why,len:(x.value.data||'').length});x.continue()}else r(out)}};q.onerror=()=>r([])}));
ok(idb.some(x=>/dañada/.test(x.why)&&x.len===ROTO.length),'y también en las copias de seguridad (IndexedDB): '+JSON.stringify(idb.map(x=>x.why)));
ok(await ev("!!readSlot(0)"),'la partida nueva se guardó bien en la ranura 1');
await p.reload();await p.waitForTimeout(2500);ok(await ev("lastSlot()===0"),'al recargar, «Continuar» encuentra la partida nueva');
// partida que se lee pero no se puede abrir: vuelve al título, avisa y no guarda encima
await p.evaluate(r=>localStorage.setItem('dreamtown-slot-1',r),'{"v":4,"b":[{}],"pop":[]}');
await p.evaluate(()=>{try{window.__gvdbg("startGame(1,readSlot(1))")}catch(e){}});await p.waitForTimeout(5500);
ok(await ev("!S&&!$('#title').hidden"),'una partida que no se puede abrir vuelve al título (no se traba)');
ok(await p.evaluate(()=>localStorage.getItem('dreamtown-slot-1'))==='{"v":4,"b":[{}],"pop":[]}','y su ranura queda intacta (no se guardó encima)');
await ev("GVERR.list.length=0");
const err=await ev("JSON.stringify(GVERR.list.map(function(r){return r.m}))");ok(err==='[]'&&!pe.length,'sin errores del juego ni de la página '+err+' '+JSON.stringify(pe));
console.log('fallas',falla);await b.close();process.exit(falla?1:0)})();
