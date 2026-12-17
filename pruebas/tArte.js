// Prueba del arte reemplazable: carga PNG de prueba para un enemigo, un animal, un edificio y un árbol
// y comprueba que se dibujan en lugar del original (y que sin PNG se dibuja el original).
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1280,height:720}})).newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,150)));
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto(process.argv[2]||'http://127.0.0.1:8765/grimvalley-pc.html');await p.waitForTimeout(1200);await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2000);
const r=await p.evaluate(()=>window.__gvdbg(`(function(){
function png(w,h,col){var c=document.createElement('canvas');c.width=w*2;c.height=h;var g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,w,h);g.fillStyle='#00ff00';g.fillRect(w,0,w,h);return c.toDataURL()}
function px(fn,W,H,x,y){var c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d');fn(g);var d=g.getImageData(x,y,1,1).data;return d[0]+','+d[1]+','+d[2]+','+d[3]}
var e={k:'bat',x:30,y:40,f:1,r:4,hp:3,mhp:3,hit:0},a=Object.assign({},S.fauna.find(function(f){return f.k!=='fish'}),{x:30,y:40,f:1});
var antes={mon:px(function(g){drawMon(g,e,1)},64,64,30,38),an:px(function(g){drawAnimal(g,a,1)},64,64,30,38)};
var L={'enemigo/bat':{src:png(10,10,'#ff0000'),fw:10,fh:10,ox:5,oy:10,anims:{idle:{row:0,frames:2,fps:1}}},'edif/house':{src:png(48,40,'#ff00ff'),fw:48,fh:40,ox:24,oy:40}};L['animal/'+a.k]={src:png(10,10,'#0000ff'),fw:10,fh:10,ox:5,oy:10};L['arbol/'+TREEI[0].v]={src:png(12,20,'#ffff00'),fw:12,fh:20,ox:6,oy:20};GVART.load(L);
return new Promise(function(res){setTimeout(function(){var s=sprite('house',1),sg=s.getContext('2d'),sd=sg.getImageData(s.width/2,s.height-2,1,1).data;var tr=treeSpr(TREEI[0].v,0,0),td=tr.getContext('2d').getImageData(11,25,1,1).data;
 res(JSON.stringify({cargados:GVART.loaded(),antes:antes,despues:{mon_t0:px(function(g){drawMon(g,e,0)},64,64,30,38),mon_t1:px(function(g){drawMon(g,e,1.2)},64,64,30,38),an:px(function(g){drawAnimal(g,a,1)},64,64,30,38),casa:sd[0]+','+sd[1]+','+sd[2],arbol:td[0]+','+td[1]+','+td[2]},sinPNG_rata:px(function(g){drawMon(g,Object.assign({},e,{k:'rat'}),1)},64,64,30,38),err:GVERR.n}))},500)})})()`));
console.log(r,'errores página',pe);await p.waitForTimeout(800);await p.screenshot({path:'/tmp/claude-0/s/484272901442/scratchpad/arte.png'});await b.close()})();
