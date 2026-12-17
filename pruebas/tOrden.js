// Orden de dibujo: lo que se pinta con los árboles (aldeanos de historia, tiendas, monumentos, animales)
// debe entrar a la lista ordenada por altura. Cuenta cuántos se difieren por cuadro y busca errores.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto(process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html');await p.waitForTimeout(1200);await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2500);
const r=await p.evaluate(()=>window.__gvdbg(`(function(){var n=0,f=0,o=s10Defer;var tot=0;var od=drawTrees;drawTrees=function(){var r=od.apply(this,arguments);if(DRAWQ){tot+=DRAWQ.length;f++}return r};return new Promise(function(res){setTimeout(function(){drawTrees=od;res(JSON.stringify({cuadros:f,diferidosPorCuadro:f?+(tot/f).toFixed(1):0,errores:GVERR.n}))},2000)})})()`));
console.log(r,'errores de página',pe);await b.close()})();
