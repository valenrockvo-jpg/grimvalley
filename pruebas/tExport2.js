// Exporta objetos (íconos), minerales y piezas del modo construcción del mundo abierto.
// uso: node tExport2.js salida.json
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1100,height:700}})).newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto('http://127.0.0.1:8765/grimvalley-pc.html');await p.waitForTimeout(1200);await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2000);
await p.evaluate(()=>window.__gvdbg('mwStart(0);1'));await p.waitForTimeout(3000);
const r=await p.evaluate(()=>window.__gvdbg(`(function(){var out=[],err=[];
Object.keys(EQ).forEach(function(k){var e=EQ[k];try{out.push({cat:'obj',id:k,n:e.n,s:e.s||'',src:icoURL(k)||pxEmoji(e.i),emo:!icoURL(k)})}catch(x){err.push(k+' '+x.message)}});
Object.keys(MINS).forEach(function(k){try{out.push({cat:'min',id:k,n:MINS[k].n,src:icoURL(k)})}catch(x){err.push(k+' '+x.message)}});
var G=DUN&&DUN.g,O=G&&G.ow;if(!O||!G.mw)err.push('sin Mundo Infinito '+!!O+' '+!!(G&&G.mw));else{
 var cx=(G.W>>1),cy=(G.H>>1);
 MWBLK.forEach(function(b){var c=document.createElement('canvas');c.width=48;c.height=48;var g=c.getContext('2d');g.imageSmoothingEnabled=false;
  try{var keep=[];for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){var i=(cy+dy)*G.W+cx+dx;keep.push([i,O.K[i]]);O.K[i]=0}
   for(var dy2=-1;dy2<=1;dy2++)for(var dx2=-1;dx2<=1;dx2++)mwTile(g,G,cx+dx2,cy+dy2,16+dx2*16,16+dy2*16,0,1);
   O.K[cy*G.W+cx]=b.k;mwTile(g,G,cx,cy,16,16,0,1);
   keep.forEach(function(q){O.K[q[0]]=q[1]});out.push({cat:'mwb',id:b.k,n:b.n,s:b.cat||'',src:c.toDataURL()})}catch(x){err.push('mwb '+b.k+' '+x.message)}})}
return JSON.stringify({out:out,err:err})})()`));
const R=JSON.parse(r);fs.writeFileSync(process.argv[2],JSON.stringify(R.out));const cnt={};R.out.forEach(o=>cnt[o.cat]=(cnt[o.cat]||0)+1);console.log(JSON.stringify(cnt),'errores',R.err.slice(0,8),pe.slice(0,3));
const sl={};R.out.filter(o=>o.cat==='obj').forEach(o=>{(sl[o.s]=sl[o.s]||[]).push(o.n)});for(const k in sl)console.log(k,sl[k].length,sl[k].slice(0,6).join(', '));await b.close()})();
