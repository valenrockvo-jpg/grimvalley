// Mide cada sprite dibujado por código respecto a su punto de origen, para el manifiesto de arte.
// uso: node tManifest.js salida.json
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1100,height:700}})).newPage();
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto('http://127.0.0.1:8765/grimvalley-pc.html');await p.waitForTimeout(1200);await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2000);
const r=await p.evaluate(()=>window.__gvdbg(`(function(){var out={};
function bb(fn,W,H,ax,ay){var x0=1e9,y0=1e9,x1=-1,y1=-1,c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d');
 [0,.37,.81,1.3].forEach(function(t){g.clearRect(0,0,W,H);fn(g,t);var d=g.getImageData(0,0,W,H).data;for(var y=0;y<H;y++)for(var x=0;x<W;x++)if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}});
 if(x1<0)return null;return{w:x1-x0+1,h:y1-y0+1,ox:ax-x0,oy:ay-y0}}
Object.keys(MON2).forEach(function(k){var M=MON2[k];out['enemigo/'+k]={n:M.n,rol:'Enemigo · PV '+M.hp+' · daño '+M.dmg+' · IA '+(M.ai||'-'),bb:bb(function(g,t){drawMon(g,{k:k,x:64,y:96,f:1,r:M.r||5,hp:M.hp,mhp:M.hp,hit:0},t)},128,128,64,96)}});
Object.keys(BOSS2).forEach(function(k){var B=BOSS2[k];out['jefe/'+k]={n:B.n,rol:'Jefe · PV '+B.hp+' · daño '+B.dmg+' · ataques '+(B.atk||[]).join(', '),bb:bb(function(g,t){drawBoss(g,{k:k,x:128,y:180,f:1,r:B.r||10,hp:B.hp,mhp:B.hp,hit:0,ph:1,boss:true},t)},256,256,128,180)}});
var A0=S.fauna[0];['deer','boar','rabbit','goat','wolf','dog','cat','horse','chicken','fox','stag','bear','squirrel','hedgehog','badger','owl','duck','frog','turtle','lynx','moose','bison','sheep','pig','butterfly'].forEach(function(k){out['animal/'+k]={n:k,rol:'Fauna del pueblo y mundos',bb:bb(function(g,t){drawAnimal(g,Object.assign({},A0,{k:k,x:48,y:64,f:1,mv:false,fear:0}),t)},96,96,48,64)}});
Object.keys(T).forEach(function(k){var t=T[k];out['edif/'+k]={n:t.n,rol:'Edificio · categoría '+t.cat+' · ocupa '+t.fw+'x'+t.fh+' casillas',fijo:{w:t.fw*TS,h:t.fh*TS+HEAD,ox:t.fw*TS/2,oy:t.fh*TS+HEAD},niveles:k==='hall'?(t.max||10):4}});
var vs={};TREEI.forEach(function(o){vs[o.v]=1});Object.keys(vs).forEach(function(v){out['arbol/'+v]={n:'Árbol variante '+v,rol:'Árbol del pueblo (se mece con el viento); también arbol/'+v+'_nieve',fijo:{w:22,h:28,ox:11,oy:27}}});
return JSON.stringify(out)})()`));
fs.writeFileSync(process.argv[2],r);console.log('recursos',Object.keys(JSON.parse(r)).length);await b.close()})();
