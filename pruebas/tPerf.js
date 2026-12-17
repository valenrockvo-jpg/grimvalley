// Mide FPS y qué funciones gastan más tiempo durante una partida.
// uso: node tPerf.js [url] [segundos]
const {chromium}=require('playwright');const fs=require('fs');
const URL=process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html',SEG=+(process.argv[3]||8);
(async()=>{const b=await chromium.launch({args:['--disable-gpu-vsync','--disable-frame-rate-limit']});const c=await b.newContext({viewport:{width:1280,height:720}});const p=await c.newPage();
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto(URL);await p.waitForTimeout(1500);
await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(3000);
const cdp=await c.newCDPSession(p);await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:200});await cdp.send('Profiler.start');
await p.evaluate(()=>{window.__fr=[];let l=performance.now();(function f(t){window.__fr.push(t-l);l=t;requestAnimationFrame(f)})(l)});
await p.keyboard.down('d');await p.waitForTimeout(SEG*500);await p.keyboard.up('d');await p.keyboard.down('s');await p.waitForTimeout(SEG*500);await p.keyboard.up('s');
const {profile}=await cdp.send('Profiler.stop');
const fr=await p.evaluate(()=>window.__fr.slice(5));fr.sort((a,b)=>a-b);
const avg=fr.reduce((a,b)=>a+b,0)/fr.length;
console.log('frames',fr.length,'fps medio',(1000/avg).toFixed(1),'p50 ms',fr[fr.length>>1].toFixed(1),'p95 ms',fr[Math.floor(fr.length*.95)].toFixed(1),'peor',fr[fr.length-1].toFixed(1));
const self={},byId={};profile.nodes.forEach(n=>byId[n.id]=n);
const dt={};profile.samples.forEach((s,i)=>{dt[s]=(dt[s]||0)+(profile.timeDeltas[i]||0)});
let tot=0;for(const id in dt){const n=byId[id];const k=n.callFrame.functionName+':'+n.callFrame.lineNumber;self[k]=(self[k]||0)+dt[id];tot+=dt[id]}
Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,+(process.env.TOP||25)).forEach(([k,v])=>console.log((v/tot*100).toFixed(1)+'%',k));
await b.close()})();
