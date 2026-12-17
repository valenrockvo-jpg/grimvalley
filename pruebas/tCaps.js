// Capturas de ventanas para revisar a ojo. uso: node tCaps.js url carpeta ancho alto ventana...
const {chromium}=require('playwright');const fs=require('fs');const [,,URL,CAP,VW,VH,...W]=process.argv;fs.mkdirSync(CAP,{recursive:true});
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:+VW,height:+VH}});const p=await c.newPage();
await p.addInitScript(()=>{localStorage.setItem('grim-sc','1')});
await p.goto(URL);await p.waitForTimeout(1500);await p.screenshot({path:CAP+'/_menu.png'});
await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(400);await p.screenshot({path:CAP+'/_nuevo.png'});await p.click('[data-act=startnew]');await p.waitForTimeout(3000);await p.screenshot({path:CAP+'/_hud.png'});
for(const k of W){await p.evaluate(k=>{try{window.__gvdbg('closeWin&&closeWin();1')}catch(e){}window.dreamcity.ow(k,0)},k);await p.waitForTimeout(400);await p.screenshot({path:CAP+'/'+k+'.png'})}
await b.close()})();
