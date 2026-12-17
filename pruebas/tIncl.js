// Tiempo inclusivo por función (con todo lo que llama). uso: node tIncl.js [url]
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1280,height:720}});const p=await c.newPage();
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto(process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html');await p.waitForTimeout(1500);
await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(3000);
const cdp=await c.newCDPSession(p);await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:100});await cdp.send('Profiler.start');
await p.keyboard.down('d');await p.waitForTimeout(5000);await p.keyboard.up('d');
const {profile}=await cdp.send('Profiler.stop');const by={},par={};profile.nodes.forEach(n=>{by[n.id]=n;(n.children||[]).forEach(ch=>par[ch]=n.id)});
const dt={};profile.samples.forEach((s,i)=>dt[s]=(dt[s]||0)+(profile.timeDeltas[i]||0));
const inc={};let tot=0;for(const id in dt){tot+=dt[id];const seen=new Set();let n=+id;while(n!=null){const f=by[n].callFrame;const k=(f.functionName||'(anon)')+':'+(f.lineNumber+1);if(!seen.has(k)){seen.add(k);inc[k]=(inc[k]||0)+dt[id]}n=par[n]}}
Object.entries(inc).sort((a,b)=>b[1]-a[1]).slice(0,45).forEach(([k,v])=>console.log((v/5000/10).toFixed(1)+'%',k));
await b.close()})();
