// La portada de la app: se ve, muestra la versión y pasa sola al juego.
// Uso: node pruebas/tPortada.js [url_base] [captura.png]   (con el servidor de app-windows corriendo)
const {chromium}=require('playwright');
const BASE=process.argv[2]||'http://127.0.0.1:47317',OUT=process.argv[3]||'/tmp/portada.png';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1280,height:800}})).newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.goto(BASE+'/portada');await p.waitForTimeout(1300);await p.screenshot({path:OUT});
const ver=await p.textContent('#ver');
await p.waitForURL(BASE+'/',{timeout:10000}).catch(()=>{});for(let i=0;i<30;i++){if(await p.evaluate(()=>!!window.__gvdbg).catch(()=>false))break;await p.waitForTimeout(300)}
const juego=await p.evaluate(()=>window.__gvdbg('GV_VERSION')).catch(()=>null);
console.log(JSON.stringify({version:ver,url:p.url(),juego:juego,errores:pe}));await b.close()})();
