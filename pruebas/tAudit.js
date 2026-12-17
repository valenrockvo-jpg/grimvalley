// Auditoría en ejecución: pueblo acelerado, ventanas, mazmorra. Junta errores y memoria.
// uso: node tAudit.js [url] [segundosPueblo]
const {chromium}=require('playwright');
const URL=process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html',SEG=+(process.argv[3]||60);
(async()=>{const b=await chromium.launch({args:['--js-flags=--expose-gc']});const c=await b.newContext({viewport:{width:1280,height:720}});const p=await c.newPage();
const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,160)));p.on('console',m=>{if(m.type()==='error')pe.push('console: '+m.text().slice(0,160))});
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto(URL);await p.waitForTimeout(1500);
await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2500);
const cdp=await c.newCDPSession(p);await cdp.send('Performance.enable');
const heap=async()=>{await p.evaluate(()=>window.gc&&window.gc());const m=(await cdp.send('Performance.getMetrics')).metrics;const g=k=>m.find(x=>x.name===k).value;return {mb:+(g('JSHeapUsedSize')/1048576).toFixed(1),nodos:g('Nodes'),listeners:g('JSEventListeners')}};
const h0=await heap();
await p.evaluate(()=>window.__gvdbg('setSpeed(16);1'));
for(let i=0;i<SEG/5;i++){await p.keyboard.down(['d','s','a','w'][i%4]);await p.waitForTimeout(5000);await p.keyboard.up(['d','s','a','w'][i%4])}
const h1=await heap();const st1=await p.evaluate(()=>window.__gvdbg('JSON.stringify({dia:S.day,pop:S.pop.length,b:S.b.length,oro:Math.round(S.gold||0)})'));
await p.evaluate(()=>window.__gvdbg('setSpeed(1);1'));
// ventanas
const wins=await p.evaluate(()=>window.__gvdbg("JSON.stringify(Object.keys(typeof WINS!=='undefined'?WINS:{}))"));
// mazmorra
let dun='no';try{await p.evaluate(()=>window.dreamcity.mzx.start(0,1));await p.waitForTimeout(2000);
 for(let i=0;i<12;i++){await p.keyboard.down(['d','w','a','s'][i%4]);await p.keyboard.press('j');await p.waitForTimeout(1200);await p.keyboard.up(['d','w','a','s'][i%4])}
 dun=await p.evaluate(()=>{const D=window.dreamcity.dun();return D?JSON.stringify({en:D.g.en.length,vivos:D.g.en.filter(e=>e.hp>0).length,hp:D.p&&D.p.hp}):'sin mazmorra'})}catch(e){dun='error '+e.message}
const h2=await heap();
const err=await p.evaluate(()=>window.__gvdbg('JSON.stringify({n:GVERR.n,list:GVERR.list.map(function(r){return r.c+"× "+r.m+" @ "+r.at})})'));
console.log(JSON.stringify({memoria:{inicio:h0,trasPueblo:h1,trasMazmorra:h2},pueblo:st1,ventanas:wins.slice(0,200),mazmorra:dun},null,1));
console.log('errores del juego (GVERR):',err);console.log('errores de página:',JSON.stringify(pe.slice(0,20)));await b.close()})();
