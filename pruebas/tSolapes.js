// Busca paneles flotantes que se pisan (avisos, tutorial, consejos, misiones, barras) en varios estados y tamaños.
// Uso: node pruebas/tSolapes.js [url]   (CAP=carpeta para guardar capturas de los casos con choque)
const U=process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html';const {chromium}=require('playwright');
const SEL=['#toast','#notes','#tut','#fsteps','#tipcard','#quests','#hotbar','#pcbar','#s6dock','#pbar','#intui .ihead','#gvdeath','#dunui .dtop','#needs','#scomp','#tbar','.hudrow','.menubar','.taskbar','#pcpad','#mmap','#owmini'];
(async()=>{const b=await chromium.launch();let total=0;
for(const [W,H,mob] of [[1280,720,0],[1366,768,0],[390,800,1]]){const p=await (await b.newContext(mob?{viewport:{width:W,height:H},isMobile:true,hasTouch:true}:{viewport:{width:W,height:H}})).newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,120)));
 await p.goto(U);await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(1500);
 await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(3000);
 const ev=s=>p.evaluate(s=>window.__gvdbg(s),s);
 const estados=[['pueblo+tutorial',"1"],['pueblo',"S.tut=-1;1"],['controlando P1',"closeWin&&closeWin();if(!HSEL)heroSel(true);1"],['interior',"heroSel(false);intEnter(byId(4),true);1"],['mazmorra',"intExit();window.dreamcity.mzx.start(0,1);1"],['mundo abierto',"dunExit(true);owStart(1);1"]];
 for(const [n,js] of estados){try{await ev(js)}catch(e){console.log(W,n,'no se pudo preparar:',e.message.slice(0,80));continue}await p.waitForTimeout(2500);await ev("toast('Aviso de prueba para medir')");await p.waitForTimeout(300);
  const r=await p.evaluate(SEL=>{const L=[];SEL.forEach(s=>{document.querySelectorAll(s).forEach(e=>{const cs=getComputedStyle(e);if(e.hidden||cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<.2)return;const r=e.getBoundingClientRect();if(r.width<4||r.height<4)return;if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)return;const cx=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),cy=Math.min(innerHeight-1,Math.max(0,r.top+r.height/2));let vis=false;for(const [fx,fy] of [[cx,cy],[r.left+6,r.top+6],[r.right-6,r.bottom-6]]){const t=document.elementFromPoint(Math.min(innerWidth-1,Math.max(0,fx)),Math.min(innerHeight-1,Math.max(0,fy)));if(t&&(e.contains(t)||t.contains(e)))vis=true}if(!vis)return;L.push({s,x:r.left,y:r.top,w:r.width,h:r.height})})});
   const out=[];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],c=L[j];if(a.s===c.s)continue;const el1=document.querySelector(a.s),el2=document.querySelector(c.s);if(el1&&el2&&(el1.contains(el2)||el2.contains(el1)))continue;
     const ix=Math.max(0,Math.min(a.x+a.w,c.x+c.w)-Math.max(a.x,c.x)),iy=Math.max(0,Math.min(a.y+a.h,c.y+c.h)-Math.max(a.y,c.y)),ar=ix*iy,mn=Math.min(a.w*a.h,c.w*c.h);if(ar>mn*.15&&ar>300)out.push(a.s+' × '+c.s+' ('+Math.round(ar/mn*100)+'%)')}return out},SEL);
  if(r.length){total+=r.length;console.log(W+'x'+H,n+':',r.join(' · '));if(process.env.CAP)await p.screenshot({path:process.env.CAP+'/sol_'+W+'_'+n.replace(/\W+/g,'_')+'.png'})}else console.log(W+'x'+H,n+': ok')}
 if(pe.length)console.log('errores de página',pe);await p.close()}
console.log('choques',total);await b.close()})();
