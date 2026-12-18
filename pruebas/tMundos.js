// Entra a cada mundo abierto (OWM), camina 6 s y revisa: que cargue, que P1 se mueva, enemigos dentro de muros y errores.
// Uso: node pruebas/tMundos.js [url]   (CAP=carpeta para guardar capturas)
const U=process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html';
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1280,height:720}})).newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,150)));
await p.goto(U);await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(1500);
await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(3000);
const ev=s=>p.evaluate(s=>window.__gvdbg(s),s);await ev("S.tut=-1");
const ks=JSON.parse(await ev("JSON.stringify(Object.keys(OWM))"));console.log('mundos',ks);
for(const k of ks){try{await ev("owStart("+JSON.stringify(isNaN(k)?k:+k)+")");await p.waitForTimeout(2500);
 const pos0=await ev("DUN?Math.round(DUN.p.x)+','+Math.round(DUN.p.y):'sin DUN'");
 for(const key of ['d','s','a','w','d','d','s','s']){await p.keyboard.down(key);await p.waitForTimeout(700);await p.keyboard.up(key)}
 const st=await ev("DUN?JSON.stringify({pos:Math.round(DUN.p.x)+','+Math.round(DUN.p.y),en:DUN.g.en.length,hp:Math.round(aHp()),enMuro:DUN.g.en.filter(function(e){var tx=Math.floor(e.x/16),ty=Math.floor(e.y/16);return e.hp>0&&DUN.g.m[ty]&&DUN.g.m[ty][tx]===1&&!(MON2[e.k]&&MON2[e.k].ai==='phase')}).length}):'sin DUN'");
 if(process.env.CAP)await p.screenshot({path:process.env.CAP+'/ow_'+k+'.png'});
 console.log(k,'inicio',pos0,'→',st,'GVERR',await ev("GVERR.list.length"));
 await ev("try{dunExit(true)}catch(e){}");await p.waitForTimeout(1200)}catch(e){console.log(k,'ERROR',e.message.slice(0,150))}}
console.log('errores',pe,await ev("JSON.stringify(GVERR.list.map(function(r){return r.m}).slice(0,8))"));await b.close()})();
