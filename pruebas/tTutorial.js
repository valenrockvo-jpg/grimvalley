// Recorre el tutorial como un jugador nuevo: en cada paso hace clic en lo que el tutorial resalta (.tut-hl).
// Si no hay nada resaltado, usa la tecla que el paso muestra. Anota si el paso avanza solo, sin «Siguiente».
// Uso: node pruebas/tTutorial.js [url] [ancho=1280]
const {chromium}=require('playwright');const U=process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html';const W=+(process.argv[3]||1280);
(async()=>{const b=await chromium.launch();const p=await (await b.newContext(W<600?{viewport:{width:W,height:800},isMobile:true,hasTouch:true}:{viewport:{width:W,height:720}})).newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,150)));
await p.goto(U);await p.evaluate(()=>{localStorage.clear()});await p.reload();await p.waitForTimeout(1500);
await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(3000);
const ev=s=>p.evaluate(s=>window.__gvdbg(s),s);let falla=0,ultimo=-9,rep=0;
const lugar="(function(){var hh=S.b.filter(function(b){return b.type==='hall'})[0];for(var r=5;r<30;r++)for(var a=0;a<24;a++){var x=hh.x+Math.round(Math.cos(a/24*6.28)*r),y=hh.y+Math.round(Math.sin(a/24*6.28)*r);if(place&&!why(place.type,x,y,place.moveId)){place.x=x;place.y=y;return x+','+y}}return 'sin lugar'})()";
for(let k=0;k<40;k++){const st=JSON.parse(await ev("JSON.stringify(S.tut>=TUT.length||S.tut==null||S.tut<0?{fin:true,tut:S.tut}:{tut:S.tut,t:TUT[S.tut].t,k:TUT[S.tut].k})"));
 if(st.fin){console.log('FIN del tutorial');break}
 if(st.tut===ultimo){if(++rep>=7){console.log('  … no avanza: «Siguiente»');falla++;await p.click('#tut [data-act="tutnext"]',{timeout:3000}).catch(e=>console.log('  ¡no se pudo tocar Siguiente!'));rep=0;await p.waitForTimeout(500);continue}}else rep=0;ultimo=st.tut;
 const paso='paso '+(st.tut+1)+' «'+st.t+'»';let accion='';
 if(st.t==='Colócala en el mapa'||(st.t==='Construye la Biblioteca del Pueblo'&&await ev("!!place")))accion+='silueta en '+await ev(lugar)+' · ';
 const hl=p.locator('.tut-hl');const n=await hl.count();
 if(n&&await hl.first().evaluate(e=>e.matches('.win .x,#book .bkx'))){await hl.first().click();accion+='cierra la ventana (brilla su ×)';}
 else if(st.t==='Camina con P1'){await p.keyboard.down('d');await p.waitForTimeout(800);await p.keyboard.up('d');accion+='tecla D'}
 else if(st.t==='Ataca o lanza un hechizo'){await p.keyboard.press('j');accion+='tecla J'}
 else if(st.t==='Lee tu primer libro'){accion+='(hace falta la biblioteca terminada: Siguiente)';await p.click('#tut [data-act="tutnext"]',{timeout:3000}).catch(()=>{})}
 else if(n){const d=await hl.first().evaluate(e=>(e.id?'#'+e.id:e.className)+' «'+(e.title||e.textContent).trim().slice(0,22)+'»');try{await hl.first().click({timeout:3000});accion+='clic en '+d}catch(e){await p.screenshot({path:'/tmp/claude-0/s/484272901442/scratchpad/fallo.png'});accion+='NO SE PUEDE TOCAR '+d+' ['+((e.message.match(/<[^>]*> (from|subtree)[^\n]*/)||[''])[0]).slice(0,120)+']';falla++}}
 else{const key=st.k==='Espacio'?' ':st.k.length===1?st.k.toLowerCase():st.k;await p.keyboard.press(key==='WASD'?'d':key);accion+='sin resaltado → tecla '+st.k}
 await p.waitForTimeout(700);console.log(paso+' · '+accion+' → paso ahora '+((await ev('S.tut'))+1))}
await p.screenshot({path:process.env.CAP||'/tmp/tut.png'});
console.log('problemas',falla,'errores',await ev("JSON.stringify(GVERR.list.map(function(r){return r.m}))"),pe);await b.close()})();
