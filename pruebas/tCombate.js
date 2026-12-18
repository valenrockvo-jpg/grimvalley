// Combate sin atajos: un «jugador robot» simple pelea la Mazmorra 1 (nivel 1) con el equipo inicial.
// Se mueve hacia el enemigo más cercano, ataca con el arma, esquiva si un enemigo está muy cerca
// y toma poción con poca vida. NO usa inmortalidad ni matar a todos. Entre fases salta la caminata
// hasta la salida (eso no es combate). Mide fases ganadas, vida y tiempo.
// Uso: node pruebas/tCombate.js [url] [corridas=3]
const {chromium}=require('playwright');const U=process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html';const N=+(process.argv[3]||3);
(async()=>{const b=await chromium.launch();const out=[];
for(let run=0;run<N;run++){const p=await (await b.newContext({viewport:{width:1280,height:720}})).newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,150)));
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}')});
await p.goto(U);await p.waitForTimeout(1200);await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2500);
const ev=s=>p.evaluate(s=>window.__gvdbg(s),s);
await p.evaluate(()=>window.dreamcity.mzx.start(0,1));for(let i=0;i<20;i++){await p.waitForTimeout(500);if(await ev('!!(DUN&&DUN.mz)'))break}
const eq=await ev("JSON.stringify({hb:hbArr(H()),inv:inv(),hp:aHp(),hpm:aHpm(),lv:H().lv})");
await ev(`(function(){var process_est='${process.env.EST||'varita'}';window.__bot={pot:0,dodge:0,hits:0,est:process_est};var sel=false;window.__botI=setInterval(function(){var D=DUN;if(!D||!D.mz||win)return;var p=D.p;
  var A=hbArr(H());if(!sel){sel=true;for(var i=0;i<A.length;i++){if(A[i]&&EQ[A[i]]&&EQ[A[i]].s==='w'){H().hsel=i;window.__bot.arma=A[i];break}}}
  var tg=null,bd=1e9;D.g.en.forEach(function(e){if(e.hp<=0)return;var d=Math.hypot(e.x-p.x,e.y-p.y);if(d<bd){bd=d;tg=e}});
  ['w','a','s','d'].forEach(function(k){DKEY[k]=false});
  if(aHp()<aHpm()*.4&&(!window.__botPT||D.t-window.__botPT>3)){window.__botPT=D.t;for(var j=0;j<A.length;j++){var k=A[j];if(k&&EQ[k]&&EQ[k].s==='p'&&(inv()[k]||0)>0){try{useItem(k,null);window.__bot.pot++}catch(e){}break}}}
  if(!tg)return;var dx=tg.x-p.x,dy=tg.y-p.y,EST=process_est;
  var iw=-1,id=-1;for(var i=0;i<A.length;i++){if(A[i]==='badwand'||(A[i]&&EQ[A[i]]&&EQ[A[i]].rng))iw=i;else if(A[i]&&EQ[A[i]]&&EQ[A[i]].s==='w'&&id<0)id=i}
  var lejos=EST==='varita'&&iw>=0;if(lejos)H().hsel=iw;else if(id>=0)H().hsel=id;
  var cerca=lejos?55:(tg.boss?34:16),max=lejos?95:9999;
  if(bd>cerca&&bd<max||bd>=max){if(dx>4)DKEY.d=true;if(dx<-4)DKEY.a=true;if(dy>4)DKEY.s=true;if(dy<-4)DKEY.w=true}
  else if(lejos&&bd<40){if(dx>0)DKEY.a=true;else DKEY.d=true;if(dy>0)DKEY.w=true;else DKEY.s=true}
  if(bd<12&&D.t-window.__bot.dodge>1.2){window.__bot.dodge=D.t;window.__bot.esq=(window.__bot.esq||0)+1;try{caveDodge2()}catch(e){}}
  if(bd<(lejos?120:(tg.boss?60:40))){try{useHeld();window.__bot.hits++}catch(e){}}
},60)})()`);
if(process.env.SONDA){for(let i=0;i<(+process.env.SONDA>1?+process.env.SONDA:12);i++){await p.waitForTimeout(1000);console.log(await ev("(function(){var D=DUN;if(!D)return 'fuera';var p=D.p,E=D.g.en.filter(function(e){return e.hp>0});var n=E.map(function(e){return e.k+':'+Math.round(e.hp)+'/'+Math.round(e.mhp)+'@'+Math.round(Math.hypot(e.x-p.x,e.y-p.y))}).join(' ');return 'P1 '+Math.round(aHp())+' mana '+Math.round(H().mana||0)+' cd '+(p.cd||0).toFixed(2)+' pos '+Math.round(p.x)+','+Math.round(p.y)+' | '+n})()"))}}
const t0=Date.now();let fase=1,muerto=false,log=[];let lastPh=0,tPh=Date.now(),trabas=0;
while(Date.now()-t0<600000){await p.waitForTimeout(700);
 const st=JSON.parse(await ev("JSON.stringify(DUN&&DUN.mz?{ph:DUN.mz.ph,vivos:DUN.g.en.filter(function(e){return e.hp>0}).length,boss:DUN.g.en.filter(function(e){return e.boss&&e.hp>0}).map(function(e){return Math.round(e.hp)+'/'+Math.round(e.mhp)})[0]||null,hp:Math.round(aHp()),hpm:Math.round(aHpm()),cl:!!DUN.mz.cleared}:{fuera:true,hp:H()?Math.round(H().hp):null})"));
 if(st.fuera){muerto=true;log.push('fuera de la mazmorra (hp '+st.hp+')');break}
 if(st.ph===lastPh&&Date.now()-tPh>60000){trabas++;tPh=Date.now();const diag=await ev("(function(){var D=DUN,G=D.g,p=D.p;return JSON.stringify({kind:D.mz.kind,ev:D.mz.ev&&D.mz.ev.k,spq:(D.spq||[]).length,cl:D.mz.cleared,en:G.en.filter(function(e){return e.hp>0}).map(function(e){var tx=Math.floor(e.x/16),ty=Math.floor(e.y/16);return e.k+(G.m[ty]&&G.m[ty][tx]===1?' EN MURO':'')+' d='+Math.round(Math.hypot(e.x-p.x,e.y-p.y))})})})()");log.push('  (robot trabado 60 s en fase '+st.ph+': '+diag+' — se salta)');await p.evaluate(()=>{try{window.dreamcity.mzx.kill();window.dreamcity.mzx.next()}catch(e){}})}
 if(st.ph!==lastPh){tPh=Date.now();log.push('fase '+st.ph+' hp '+st.hp+'/'+st.hpm+' t='+Math.round((Date.now()-t0)/1000)+'s');lastPh=st.ph}
 if(st.cl){if(st.ph>=10){log.push('¡jefe derrotado! hp '+st.hp+'/'+st.hpm+' t='+Math.round((Date.now()-t0)/1000)+'s');fase=10;break}await p.evaluate(()=>{try{window.dreamcity.mzx.next()}catch(e){}});await p.waitForTimeout(600)}
 if(st.boss&&(Date.now()-t0)%7000<700)log.push('  jefe '+st.boss+' · P1 '+st.hp+'/'+st.hpm)}
const bot=await ev("JSON.stringify(window.__bot)");
out.push('corrida '+(run+1)+': '+(muerto?'MURIÓ/SALIÓ':lastPh>=10&&fase===10?'GANÓ':'sin terminar en 10 min (fase '+lastPh+')')+'\n  equipo: '+eq+'\n  bot: '+bot+'\n  '+log.join('\n  ')+'\n  errores: '+await ev("JSON.stringify(GVERR.list.map(function(r){return r.m}).slice(0,5))").catch(()=>'?')+' '+JSON.stringify(pe));
await p.close()}
console.log(out.join('\n'));await b.close()})();
