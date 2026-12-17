// Reparte el tiempo del hilo principal: script, estilos, layout. uso: node tMetr.js [url]
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1280,height:720}});const p=await c.newPage();
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto(process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html');await p.waitForTimeout(1500);
await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(3000);
const cdp=await c.newCDPSession(p);await cdp.send('Performance.enable');
const g=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
const a=await g();await p.keyboard.down('d');await p.waitForTimeout(5000);await p.keyboard.up('d');const z=await g();
const d=k=>((z[k]-a[k])*1000/5).toFixed(0);
console.log('por segundo (ms): tareas',d('TaskDuration'),'script',d('ScriptDuration'),'estilos',d('RecalcStyleDuration'),'layout',d('LayoutDuration'),'| recalc estilos/s',((z.RecalcStyleCount-a.RecalcStyleCount)/5).toFixed(0),'layouts/s',((z.LayoutCount-a.LayoutCount)/5).toFixed(0),'nodos',z.Nodes);
await b.close()})();
