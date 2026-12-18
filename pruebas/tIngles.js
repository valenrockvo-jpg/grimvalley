// Juega en inglés y junta los textos que siguen en español (portada, pueblo, pestañas del Libro y ventanas).
// uso: node tIngles.js [url] [salida.txt]
// Solo marca textos con letras o palabras típicas del español; no revisa si la traducción es buena.
const {chromium}=require('playwright');const fs=require('fs');
const URL=process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html',OUT=process.argv[3];
const W='achs arsenal b baks books cave chest clima comps cook coop craft credits ctrls custom daily dex dinv equip errlog expcode guide happy help heroeq hotbar imp keybind keyhelp keys kit log map mats mforge mzsel opin p1sheet p1up privacy prof quests research road slots stats tasks trade tuto vil vils vote vshop settings'.split(' ');
const SPANISH=/[áéíóúñ¿¡]|\b(de|del|la|las|los|el|y|con|para|por|una|tu|tus|que|en|sin|más|aquí|pueblo|ciudad)\b/i;
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1280,height:800}});
 await c.addInitScript(()=>{try{localStorage.setItem('grim-lang','en');localStorage.setItem('grim-tips','{"__off":1}')}catch(e){}});
 const p=await c.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,140)));
 const found=new Map();
 async function sweep(where){const L=await p.evaluate(rx=>{const R=new RegExp(rx,'i'),out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
   while((n=w.nextNode())){const t=n.textContent.replace(/\s+/g,' ').trim();if(t.length<3)continue;const e=n.parentElement;if(!e||!e.getClientRects().length)continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)continue;
     if(e.closest('script,style,#gvassets'))continue;if(R.test(t))out.push(t.slice(0,160))}return out},SPANISH.source);
   L.forEach(t=>{if(!found.has(t))found.set(t,where)})}
 await p.goto(URL);await p.waitForTimeout(2500);await p.evaluate(rx=>{window.__trMiss={};window.__gvdbg("(function(){var o=tr;tr=function(s){var r=o(s);try{if(new RegExp("+JSON.stringify(rx)+",'i').test(r))window.__trMiss[s]=r}catch(e){}return r}})()")},SPANISH.source);await sweep('portada');
 await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(400);await sweep('nueva partida');
 await p.click('[data-act=startnew]');await p.waitForTimeout(2500);await sweep('pueblo + tutorial');
 await p.evaluate(()=>{const s=document.querySelector('[data-act=tutskip]');s&&s.click()});await p.waitForTimeout(400);
 const nt=await p.evaluate(()=>{document.querySelector('.menubar .bkbtn').click();return document.querySelectorAll('#book .bkrib button').length});await p.waitForTimeout(500);
 for(let i=0;i<nt;i++){await p.evaluate(i=>{const b=document.querySelectorAll('#book .bkrib button')[i];b&&b.click()},i);await p.waitForTimeout(900);await sweep('Libro pestaña '+(i+1))}
 await p.evaluate(()=>{const x=document.querySelector('#book .bkx');x&&x.click()});
 for(const k of W){try{await p.evaluate(k=>{try{window.__gvdbg('closeWin&&closeWin();1')}catch(e){}window.dreamcity.ow(k,k==='b'||k==='vil'||k==='vote'?1:0)},k);await p.waitForTimeout(250);await sweep('ventana '+k)}catch(e){}}
 const lines=[...found.entries()].map(([t,w])=>w+'\t'+t);
 if(OUT)fs.writeFileSync(OUT,lines.join('\n')+'\n');
 const miss=await p.evaluate(()=>window.__trMiss||{});if(OUT)fs.writeFileSync(OUT.replace(/\.txt$/,'')+'.originales.json',JSON.stringify(miss,null,1));
 console.log(lines.slice(0,400).join('\n'));console.log('textos en español:',found.size,'errores página',pe);await b.close()})();
