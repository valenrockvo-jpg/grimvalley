// Prueba del sistema de animaciones (GVANIM): carga del arte, pueblo, visor, mazmorra con enemigos y jefe, muertes y errores.
// Uso: node pruebas/tAnim.js [url] [carpeta_capturas]
const {chromium}=require('playwright');
const URL=process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html',OUT=process.argv[3]||'/tmp';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1600,height:900}})).newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto(URL);await p.waitForTimeout(1500);await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2500);
const R={};const ev=(c)=>p.evaluate(c=>window.__gvdbg(c),c);
R.cargados=await ev(`GVART.loaded()`);R.claves=await ev(`GVART.list().length`);
// pueblo: agrega edificios con arte nuevo cerca de la cámara para verlos
R.pueblo=await ev(`(function(){var ks=['forge','mill','castle','market','portal','alchlab','magetowerh','tavern','watchtower','guildhall'],n=0,x=Math.round(cam.x/TS)-24,y=Math.round(cam.y/TS)-10;
 ks.forEach(function(k,i){var tp=T[k];if(!tp)return;var b={id:'gvt'+i,type:k,x:x+(i%5)*10,y:y+Math.floor(i/5)*9,level:1,hp:100};S.b.push(b);n++});cam.z=2;return n})()`);
await p.waitForTimeout(1500);await p.screenshot({path:OUT+'/anim_pueblo_dia.png'});
R.fps_pueblo=await ev(`new Promise(function(r){var n=0,t0=performance.now();(function f(){n++;if(performance.now()-t0<2000)requestAnimationFrame(f);else r(Math.round(n/2))})()})`);
R.particulas_pueblo=await ev(`(GVANIM._pool(ctx)||{l:[]}).l.length`);
// visor
await ev(`GVVISOR.open()`);await p.waitForTimeout(800);await p.screenshot({path:OUT+'/anim_visor.png'});
for(const [cat,k,an] of [['jefe','jefe/rey','special'],['enemigo','enemigo/bat','walk'],['edif','edif/mill','idle']]){
  await ev(`(function(){var S=GVVISOR.state;S.cat='${cat}';S.k='${k}';S.anim='${an}';S.night=${cat==='edif'?.8:0};GVVISOR.open();})()`);
  await p.waitForTimeout(900);await p.screenshot({path:OUT+'/anim_visor_'+k.replace('/','_')+'.png'})}
await ev(`GVVISOR.close()`);
// mazmorra: enemigos con arte nuevo, ataque y muerte
await p.evaluate(()=>window.dreamcity.mzx.start(0,1));for(let i=0;i<24;i++){await p.waitForTimeout(500);if(await ev('!!(DUN&&DUN.mz)'))break}R.maz=await ev('!!(DUN&&DUN.mz)');await p.waitForTimeout(800);
R.enemigos=await ev(`(function(){var G=DUN&&DUN.g;if(!G||!G.en)return 'sin';var P=DUN.p,ks=['goblin','bat','slime','golem','wraith','cultist','knightd'],out=[];G.en.slice(0,7).forEach(function(e,i){e.k=ks[i%ks.length];e.x=P.x+40+(i%4)*22;e.y=P.y-20+Math.floor(i/4)*26;out.push(e.k)});return out.join(',')})()`);
await p.waitForTimeout(1200);await p.screenshot({path:OUT+'/anim_mazmorra.png'});
R.fps_maz=await ev(`new Promise(function(r){var n=0,t0=performance.now();(function f(){n++;if(performance.now()-t0<2000)requestAnimationFrame(f);else r(Math.round(n/2))})()})`);
R.muerte=await ev(`(function(){var G=DUN.g,e=G.en.find(function(e){return e.hp>0&&e.__ga});if(!e)return 'sin enemigo dibujado';e.hp=0;e.dead=true;G.en=G.en.filter(function(x){return x!==e});return e.k})()`);
await p.waitForTimeout(250);R.muertes_en_curso=await ev(`(GVANIM._pool(DCV.getContext('2d'))||{dead:[]}).dead.length`);await p.screenshot({path:OUT+'/anim_muerte.png'});
// carga: 45 enemigos con arte nuevo a la vista, tiempo de dibujo por cuadro
R.carga=await ev(`new Promise(function(res){var G=DUN.g,P=DUN.p,ks=['goblin','bat','slime','golem','wraith','cultist','knightd','toad','kobold'],base=G.en[0];if(!base){res('sin enemigos');return}
 for(var i=0;i<45;i++){var e=Object.assign({},base,{k:ks[i%ks.length],x:P.x-60+(i%9)*15,y:P.y-50+Math.floor(i/9)*20,hp:999,mhp:999,__ga:null,cd:0});G.en.push(e)}
 var o=dunDraw,tot=0,n=0;dunDraw=function(){var t0=performance.now();var r=o.apply(this,arguments);tot+=performance.now()-t0;n++;return r};
 setTimeout(function(){dunDraw=o;res({cuadros:n,ms_por_dibujo:+(tot/Math.max(1,n)).toFixed(2),enemigos:G.en.length})},3000)})`);
await p.screenshot({path:OUT+'/anim_carga.png'});
R.err=await ev(`GVERR.n`);R.errList=await ev(`JSON.stringify((GVERR.list||GVERR.l||[]).slice(-5))`);
console.log(JSON.stringify(R,null,1),'\nerrores de página',pe);await b.close()})();
