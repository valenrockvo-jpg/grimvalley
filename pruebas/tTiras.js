// Saca tiras de cuadros del visor de animaciones para revisar a ojo cada familia (sin huecos, sin piezas sueltas).
// Uso: node pruebas/tTiras.js [url] [salida.png]
const {chromium}=require('playwright');
const URL=process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html',OUT=process.argv[3]||'/tmp/tiras.png';
const CASOS=[['enemigo','enemigo/goblin','walk'],['enemigo','enemigo/goblin','attack'],['enemigo','enemigo/goblin','death'],['enemigo','enemigo/golem','walk'],['enemigo','enemigo/slime','walk'],['enemigo','enemigo/bat','walk'],['enemigo','enemigo/wraith','idle'],['enemigo','enemigo/cultist','special'],['jefe','jefe/arana','walk'],['jefe','jefe/wyrm','idle'],['jefe','jefe/ojo','idle'],['animal','animal/fox','run'],['enemigo','enemigo/toad','walk'],['jefe','jefe/golem','hurt'],['edif','edif/castle','idle'],['edif','edif/portal','idle']];
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1600,height:900}})).newPage();
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto(URL);await p.waitForTimeout(1500);await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2500);
const filas=[];
for(const [cat,k,an] of CASOS){await p.evaluate(([cat,k,an])=>window.__gvdbg(`(function(){var S=GVVISOR.state;S.cat='${cat}';S.k='${k}';S.anim='${an}';S.cmp=false;S.night=0;GVVISOR.open()})()`),[cat,k,an]);
  await p.waitForTimeout(400);const fr=[];for(let i=0;i<8;i++){fr.push(await p.evaluate(()=>document.querySelector('#gvvisor .gvv-cv').toDataURL()));await p.waitForTimeout(110)}filas.push({n:k+' · '+an,fr})}
const png=await p.evaluate(async(filas)=>{const W=900,H=460,cw=170,ch=150,c=document.createElement('canvas');c.width=cw*8+180;c.height=ch*filas.length;const g=c.getContext('2d');g.fillStyle='#111';g.fillRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;
  for(let r=0;r<filas.length;r++){g.fillStyle='#eee';g.font='13px sans-serif';g.fillText(filas[r].n,6,r*ch+20);for(let i=0;i<8;i++){const im=new Image();im.src=filas[r].fr[i];await im.decode();g.drawImage(im,W/2-150,H-300,300,265,180+i*cw,r*ch,cw-4,ch-4)}}return c.toDataURL()},filas);
require('fs').writeFileSync(OUT,Buffer.from(png.split(',')[1],'base64'));console.log('ok',OUT);await b.close()})();
