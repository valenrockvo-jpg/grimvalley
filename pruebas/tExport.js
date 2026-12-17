// Exporta los diseños del juego a PNG (dibujados con las funciones del propio juego).
// uso: node tExport.js carpeta_salida
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.argv[2];fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1100,height:700}})).newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('grim-tips','{"__off":1}');localStorage.setItem('grim-sc','1')});
await p.goto('http://127.0.0.1:8765/grimvalley-pc.html');await p.waitForTimeout(1500);
await p.evaluate(()=>window.dreamcity.ow('new',0));await p.waitForTimeout(300);await p.click('[data-act=startnew]');await p.waitForTimeout(2500);await p.evaluate(()=>{try{window.__gvdbg('cam.z=3.2;1')}catch(e){}});await p.waitForTimeout(800);
const r=await p.evaluate(()=>window.__gvdbg(`(function(){var out=[],err=[];
function mkc(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');g.imageSmoothingEnabled=false;return c}
function trim(c){var g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data,x0=c.width,y0=c.height,x1=-1,y1=-1;for(var y=0;y<c.height;y++)for(var x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<0)return null;var o=mkc(x1-x0+3,y1-y0+3);o.getContext('2d').drawImage(c,x0-1,y0-1,o.width,o.height,0,0,o.width,o.height);return o}
function add(cat,id,name,c,extra){try{var t=trim(c);if(!t){err.push(cat+':'+id+' vacío');return}out.push({cat:cat,id:id,n:name,w:t.width,h:t.height,src:t.toDataURL(),x:extra||''})}catch(e){err.push(cat+':'+id+' '+e.message)}}
var tm=3.2;
/* edificios */
Object.keys(T).forEach(function(k){var t=T[k];[1,4].forEach(function(tr){if(k==='hall'&&tr===4)tr=Math.max(4,t.max||4);try{var s=sprite(k,tr);var c=mkc(s.width,s.height);c.getContext('2d').drawImage(s,0,0);add('edif',k+'_'+tr,t.n,c,(t.cat||'')+'|'+tr)}catch(e){err.push('edif:'+k+' '+e.message)}})});
/* árboles */
var vs={};TREEI.forEach(function(o){vs[o.v+'_'+(o.s?1:0)]=o});Object.keys(vs).forEach(function(k){var o=vs[k];try{var s=treeSpr(o.v,o.s,0),c=mkc(s.width,s.height);c.getContext('2d').drawImage(s,0,0);add('arbol',k,'Árbol '+o.v+(o.s?' (nieve)':''),c)}catch(e){err.push('arbol '+e.message)}});
try{var c=mkc(20,24);deadTree(c.getContext('2d'),5,4);add('arbol','muerto','Árbol muerto',c)}catch(e){err.push('muerto '+e.message)}
/* animales */
var A0=S.fauna[0];var ks=['fish','deer','boar','rabbit','goat','wolf','dog','cat','horse','chicken','fox','stag','bear','squirrel','hedgehog','badger','owl','duck','frog','turtle','lynx','moose','bison','sheep','pig','butterfly'];
ks.forEach(function(k){var c=mkc(64,64),a=Object.assign({},A0,{k:k,x:32,y:44,f:1,mv:false,fear:0,res:0});try{if(k==='fish')drawFish(c.getContext('2d'),a,tm);else drawAnimal(c.getContext('2d'),a,tm);add('animal',k,k,c)}catch(e){err.push('animal:'+k+' '+e.message)}});
/* enemigos */
Object.keys(MON2).forEach(function(k){var M=MON2[k],c=mkc(96,96),e={k:k,x:48,y:64,f:1,r:M.r||5,hp:M.hp,mhp:M.hp,hit:0,cd:0,st:0,t:0,ph:0};try{drawMon(c.getContext('2d'),e,tm);add('enemigo',k,M.n,c,'PV '+M.hp+' · daño '+M.dmg)}catch(x){err.push('mon:'+k+' '+x.message)}});
/* jefes */
Object.keys(BOSS2).forEach(function(k){var B=BOSS2[k],c=mkc(200,200),e={k:k,x:100,y:130,f:1,r:B.r||10,hp:B.hp,mhp:B.hp,hit:0,cd:0,st:0,t:0,ph:1,boss:true};try{drawBoss(c.getContext('2d'),e,tm);add('jefe',k,B.n,c,'PV '+B.hp+' · daño '+B.dmg)}catch(x){err.push('jefe:'+k+' '+x.message)}});
/* P1: clases */
for(var u=0;u<8;u++){var P=Object.assign({},PROF,{univ:1,vskin:u%4,vhairc:(u*3)%7,vhairs:u%3,vshirt:(u*5)%9,vshorts:(u*2+9)%10,vshoes:u%5,item:0,acc:0}),c=mkc(24,32);try{drawAvatar(c.getContext('2d'),P,tm,false);add('p1u',u,'Variante '+(u+1),c)}catch(x){err.push('p1u '+x.message)}}
CLS.forEach(function(cl,i){var P=Object.assign({},PROF,{cls:i,univ:0}),c=mkc(24,32);try{drawAvatar(c.getContext('2d'),P,tm,false);var big=mkc(24,32);big.getContext('2d').drawImage(c,0,0);add('p1',i,cl[0],big)}catch(x){err.push('p1:'+i+' '+x.message)}});
/* aldeanos */
S.pop.slice(0,15).forEach(function(v){var rv=VIL[v.id];if(!rv)return;var c=mkc(40,44),r2=Object.assign({},rv,{x:20,y:36,mv:false,carry:0,hid:false});try{drawVil(c.getContext('2d'),r2,v,tm);add('aldeano',v.id,v.name+(v.g==='f'?' (mujer)':' (hombre)'),c)}catch(x){err.push('vil:'+v.id+' '+x.message)}});
/* mapa del pueblo (suelo, caminos, ríos) */
try{var W=GROUND.width,H=GROUND.height,sc=Math.min(1,1400/W),c=mkc(Math.round(W*sc),Math.round(H*sc));var g=c.getContext('2d');g.imageSmoothingEnabled=true;g.drawImage(GROUND,0,0,c.width,c.height);g.drawImage(ROADCV,0,0,c.width,c.height);out.push({cat:'mapa',id:'pueblo',n:'Mapa del pueblo',w:c.width,h:c.height,src:c.toDataURL('image/jpeg',.85),x:W+'x'+H});
 var cc=mkc(320,200);cc.getContext('2d').drawImage(GROUND,Math.round(W/2-160),Math.round(H/2-100),320,200,0,0,320,200);out.push({cat:'mapa',id:'suelo',n:'Suelo de cerca',w:320,h:200,src:cc.toDataURL(),x:''})}catch(x){err.push('mapa '+x.message)}
try{var sc=Math.min(1,1600/cv.width),c=mkc(Math.round(cv.width*sc),Math.round(cv.height*sc));c.getContext('2d').imageSmoothingEnabled=false;c.getContext('2d').drawImage(cv,0,0,c.width,c.height);out.push({cat:'mapa',id:'escena',n:'El pueblo en el juego',w:c.width,h:c.height,src:c.toDataURL('image/jpeg',.88),x:''})}catch(x){err.push('escena '+x.message)}
return JSON.stringify({out:out,err:err})})()`));
const R=JSON.parse(r);fs.writeFileSync(OUT+'/catalogo.json',JSON.stringify(R.out));
const cnt={};R.out.forEach(o=>cnt[o.cat]=(cnt[o.cat]||0)+1);console.log(JSON.stringify(cnt),'errores',R.err.length,R.err.slice(0,15),'pageerr',pe.slice(0,3));
console.log('tamaño KB',Math.round(fs.statSync(OUT+'/catalogo.json').size/1024));await b.close()})();
