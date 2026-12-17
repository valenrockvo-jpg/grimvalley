const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1280,height:720}})).newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,150)));
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto('http://127.0.0.1:8765/grimvalley-pc.html');await p.waitForTimeout(1200);await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2500);
const ev=s=>p.evaluate(s=>window.__gvdbg(s),s);
console.log('open?',await ev("JSON.stringify({open:mzOpen(0),cl:mzCl(0)})"));
await p.evaluate(()=>window.dreamcity.mzx.start(0,1));for(let i=0;i<20;i++){await p.waitForTimeout(500);if(await ev('!!(DUN&&DUN.mz)'))break}console.log('entró',await ev('!!(DUN&&DUN.mz)'));
const log=[];for(let i=0;i<14;i++){const r=await ev("(function(){var D=DUN;if(!D)return 'sin DUN';if(!D.mz)return 'DUN sin mz hub='+!!D.hub;var vivos=D.g.en.filter(function(e){return e.hp>0&&!e.dead});return 'fase '+D.mz.ph+' enemigos '+vivos.length+(vivos.some(function(e){return e.boss})?' JEFE:'+vivos.filter(function(e){return e.boss}).map(function(e){return e.k+' '+e.hp}).join(','):'')})()");log.push(r);
 if(/sin DUN|sin mz/.test(r))break;await p.evaluate(()=>window.dreamcity.mzx.kill());await p.waitForTimeout(300);await p.evaluate(()=>{try{window.dreamcity.mzx.next()}catch(e){}});await p.waitForTimeout(400)}
console.log(log.join('\n'));console.log('final',await ev("JSON.stringify({DUN:!!DUN,hub:!!(DUN&&DUN.hub),cl:mzCl(0),err:GVERR.list.map(function(r){return r.m})})"),pe);await b.close()})();
