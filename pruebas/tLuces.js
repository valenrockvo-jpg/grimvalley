// Captura de noche para comparar luces. uso: node tLuces.js url salida.png
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1100,height:650}});const p=await c.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1');Math.random=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})()});
await p.goto(process.argv[2]);await p.waitForTimeout(1500);
await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2000);
await p.evaluate(()=>window.__gvdbg("(function(){S.t0=S.t0;if(S.day!=null){} S.clock=0.95;return 1})()"));await p.waitForTimeout(1500);
await p.screenshot({path:process.argv[3]});console.log('errores',pe.slice(0,3));await b.close()})();
