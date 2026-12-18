// Enemigos atascados: en cuevas de cada tema, mueve al jugador por la cueva y cuenta los enemigos
// despiertos (a menos de 8 casillas) que no avanzan en 1.5 s aunque estén lejos del jugador.
// Uso: node pruebas/tAtascados.js [url] [cuevas=7] [segundos=12]
const {chromium}=require('playwright');const U=process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html';const NC=+(process.argv[3]||7),SEG=+(process.argv[4]||12);
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1280,height:720}})).newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,150)));
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}')});
await p.goto(U);await p.waitForTimeout(1200);await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2500);
const ev=s=>p.evaluate(s=>window.__gvdbg(s),s);let tot=0,mal=0;const res=[];
for(let i=0;i<NC;i++){await ev("(function(){try{if(DUN)dunExit(true)}catch(e){};closeWin();caveGo("+i+",true)})()");await p.waitForTimeout(1500);
 if(!await ev("!!DUN")){res.push("cueva "+i+": no entró");continue}const th=await ev("DUN.th");
 // el jugador no muere ni ataca: solo se mueve a otra sala cada 3 s
 await ev("(function(){window.__atT=setInterval(function(){var D=DUN;if(!D)return;D.p.inv=9;if(H()&&H().hp!=null)H().hp=Math.max(H().hp,9999);try{if(D.hero&&typeof aSetHp==='function')aSetHp(9999)}catch(e){}},100);window.__atM=setInterval(function(){var D=DUN;if(!D)return;var G=D.g,E=G.en.filter(function(e){return e.hp>0&&!e.boss});var e=E[Math.floor(Math.random()*E.length)];var c=[];for(var y=1;y<G.H-1;y++)for(var x=1;x<G.W-1;x++){if(G.m[y][x]!==0)continue;var d=e?Math.hypot(x*16+8-e.x,y*16+8-e.y):99;if(!e||d>40&&d<110)c.push([x,y])}if(!c.length)return;var q=c[Math.floor(Math.random()*c.length)];D.p.x=q[0]*16+8;D.p.y=q[1]*16+8},3000)})()");
 let s=0,m=0;let prev=null;
 for(let k=0;k<SEG/1;k++){await p.waitForTimeout(1000);
  const cur=await ev("JSON.stringify(DUN?DUN.g.en.filter(function(e){return e.hp>0&&!e.boss}).map(function(e,j){var M=MON2[e.k]||{};var d=Math.hypot(DUN.p.x-e.x,DUN.p.y-e.y);var tx=Math.floor(e.x/16),ty=Math.floor(e.y/16);return {j:j,k:e.k,x:e.x,y:e.y,d:d,ai:M.ai,sp:M.sp,frz:e.frz>0,muro:DUN.g.m[ty]&&DUN.g.m[ty][tx],dash:e.dashT>0,cd:+(e.cd||0).toFixed(1),fuse:!!e.fuse}}):[])");
  const C=JSON.parse(cur);if(prev){C.forEach(c=>{const o=prev.find(q=>q.j===c.j);if(!o||!c.sp||c.ai==='bomb'||c.frz)return;if(o.d<16*8-8&&c.d<16*8-8&&c.d>24&&(c.ai!=='ranged'&&c.ai!=='summon'||c.d>120)){s++;if(Math.hypot(c.x-o.x,c.y-o.y)<2){m++;console.log('  atascado',JSON.stringify(c))}}})}prev=C}
 await ev("(function(){clearInterval(window.__atT);clearInterval(window.__atM)})()");
 res.push(th+': '+m+'/'+s+' atascados');tot+=s;mal+=m}
console.log(res.join('\n'));console.log('TOTAL atascados',mal,'de',tot,'muestras ('+(tot?Math.round(mal*100/tot):0)+'%)');
console.log('errores',await ev("JSON.stringify(GVERR.list.map(function(r){return r.m}))"),pe);await b.close()})();
