// Prueba la app de Windows (servidor de prueba en Linux): copia de partidas a disco y recuperación.
// uso: node tAppRespaldo.js respaldo.js
const {chromium}=require('playwright');const fs=require('fs');
const INIT=fs.readFileSync(process.argv[2],'utf8'),URL='http://127.0.0.1:47317/';
(async()=>{const b=await chromium.launch();
async function pagina(){const c=await b.newContext({viewport:{width:1100,height:700}});const p=await c.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message));
 await p.addInitScript(INIT);await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});return {c,p,pe}}
// 1) partida nueva, guardar, esperar la copia
let {c,p,pe}=await pagina();await p.goto(URL);await p.waitForTimeout(1500);
await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2200);
await p.evaluate(()=>window.__gvdbg("(function(){writeSlot(cur);save();return 1})()"));
await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
await p.waitForTimeout(6500);const n1=fs.readdirSync(process.env.DATOS+'/respaldos').length;console.log('1) copias en disco:',n1,'errores',pe.slice(0,2));await c.close();
// 2) navegador vacío (como si se borraran los datos de WebView2): debe recuperar
({c,p,pe}=await pagina());await p.goto(URL);await p.waitForTimeout(1500);
const slot=await p.evaluate(()=>!!localStorage.getItem('dreamtown-slot-0'));
const rest=await p.evaluate(()=>window.__gvRestaurado||0);
await p.evaluate(()=>{const e=document.querySelector('[data-act=continue]');if(e)e.click()});
let cont=false;for(let i=0;i<40&&!cont;i++){cont=await p.evaluate(()=>!!(window.dreamcity&&window.dreamcity.state()));if(!cont)await p.waitForTimeout(250)}
console.log('2) recuperada:',slot,'datos',rest,'continuar la cargó',cont,'errores',pe.slice(0,2));
console.log(n1>0&&slot&&cont?'RESULTADO OK':'RESULTADO FALLA');await b.close()})();
