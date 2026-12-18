/* ---------- Visor de animaciones (depuración): Configuración → Gráficos → «Abrir visor de animaciones» ---------- */
var GVVISOR=(function(){var el=null,raf=0,ST={cat:'enemigo',k:null,anim:'idle',dir:1,speed:1,lv:1,night:0,hit:false,cmp:true},E=null,B=null,tPrev=0;
  var ANIMS=[['idle','Quieto'],['walk','Caminar'],['run','Correr'],['alert','Alerta'],['attack','Atacar'],['special','Ataque especial'],['hurt','Daño'],['stun','Aturdido'],['death','Muerte'],['spawn','Aparición']];
  function keys(cat){var o=[];if(cat==='enemigo')Object.keys(MON2).forEach(function(k){o.push(['enemigo/'+k,MON2[k].n||k])});else if(cat==='jefe')Object.keys(BOSS2).forEach(function(k){o.push(['jefe/'+k,BOSS2[k].n||k])});
    else if(cat==='animal')(GVART.list().filter(function(k){return k.indexOf('animal/')===0})).forEach(function(k){o.push([k,k.slice(7)])});else if(cat==='edif')Object.keys(T).forEach(function(k){o.push(['edif/'+k,T[k].n||k])});
    else if(cat==='extra')GVART.list().filter(function(k){return k.indexOf('extra/')===0||k.indexOf('arbol/')===0}).forEach(function(k){o.push([k,k])});
    o.sort(function(a,b){return(GVART.get(b[0])?1:0)-(GVART.get(a[0])?1:0)});return o}
  function sel(id,opts,v){return'<select data-gvv="'+id+'">'+opts.map(function(q){return'<option value="'+q[0]+'"'+(String(q[0])===String(v)?' selected':'')+'>'+q[1]+'</option>'}).join('')+'</select>'}
  function html(){var ks=keys(ST.cat);if(!ST.k||!ks.some(function(q){return q[0]===ST.k}))ST.k=ks[0]&&ks[0][0];
    return'<div class="gvv-box"><div class="gvv-top"><b>🎞 Visor de animaciones</b><button class="btn" data-gvv-x>✕ Cerrar</button></div><div class="gvv-ctl">'+
      sel('cat',[['enemigo','Enemigos'],['jefe','Jefes'],['animal','Animales'],['edif','Edificios'],['extra','Extras y árboles']],ST.cat)+
      sel('k',ks.map(function(q){return[q[0],(GVART.get(q[0])?'★ ':'· ')+q[1]]}),ST.k)+
      (ST.cat==='edif'?sel('lv',[[1,'Nivel 1'],[2,'Nivel 2'],[3,'Nivel 3'],[4,'Nivel 4'],[5,'Nivel 5']],ST.lv):sel('anim',ANIMS,ST.anim)+sel('dir',[[1,'Mira a la derecha'],[-1,'Mira a la izquierda']],ST.dir))+
      sel('speed',[[.25,'Velocidad ×0.25'],[.5,'×0.5'],[1,'×1'],[2,'×2']],ST.speed)+
      '<label>Día ☀ <input type="range" min="0" max="100" value="'+Math.round(ST.night*100)+'" data-gvv="night"> 🌙 Noche</label>'+
      '<label><input type="checkbox" data-gvv="hit"'+(ST.hit?' checked':'')+'> Hitboxes</label><label><input type="checkbox" data-gvv="cmp"'+(ST.cmp?' checked':'')+'> Comparar con el dibujo viejo</label></div>'+
      '<canvas class="gvv-cv" width="900" height="460"></canvas><p class="note">★ = tiene arte nuevo. Lo demás se ve con el dibujo de siempre. Las animaciones salen de los temporizadores reales del combate; aquí se fuerzan para revisarlas una por una.</p></div>'}
  function css(){if(document.getElementById('gvv-css'))return;var s=document.createElement('style');s.id='gvv-css';s.textContent='#gvvisor{position:fixed;inset:0;z-index:99999;background:rgba(6,4,10,.86);display:flex;align-items:center;justify-content:center;font:13px system-ui,sans-serif;color:#e8dfcc}#gvvisor .gvv-box{background:#15111c;border:1px solid #3a3048;border-radius:10px;padding:12px;max-width:min(940px,96vw);max-height:96vh;overflow:auto}#gvvisor .gvv-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}#gvvisor .gvv-ctl{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px}#gvvisor select{background:#221b2c;color:#e8dfcc;border:1px solid #3a3048;border-radius:6px;padding:4px;max-width:240px}#gvvisor .gvv-cv{width:100%;height:auto;background:#2a3326;border-radius:6px;image-rendering:pixelated}';document.head.appendChild(s)}
  function mkE(){var k=ST.k.split('/'),nm=k[1];E={k:nm,x:0,y:0,f:ST.dir,hit:0,cd:0,atkT:9,r:(ST.cat==='jefe'?(BOSS2[nm]&&BOSS2[nm].r)||14:6),hp:1,mhp:1,__force:null};B={type:nm,level:ST.lv,x:0,y:0,id:7,hp:1}}
  function draw(){if(!el)return;var cv=el.querySelector('.gvv-cv');if(!cv){raf=requestAnimationFrame(draw);return}var g=cv.getContext('2d'),now=performance.now()/1000;
    GVANIM.dbg.speed=ST.speed;GVANIM.dbg.hit=ST.hit;GVANIM.dbg.night=ST.night;GVANIM.dbg.dir=ST.dir;
    g.setTransform(1,0,0,1,0,0);var n=ST.night,bg='rgb('+Math.round(52-30*n)+','+Math.round(64-40*n)+','+Math.round(46-20*n)+')';g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height);
    var key=ST.k,kind=ST.cat,isE=kind!=='edif',z=kind==='edif'?(T[E.k]&&T[E.k].fw>4?3:4):(kind==='jefe'?4:7),half=ST.cmp?cv.width/4:cv.width/2;
    g.fillStyle='rgba(0,0,0,.18)';for(var gx=0;gx<cv.width;gx+=z*16)g.fillRect(gx,0,1,cv.height);
    var px=ST.cmp?cv.width*.7:half,py=cv.height-60;
    g.setTransform(z,0,0,z,px,py);g.imageSmoothingEnabled=false;
    try{if(isE){var an=ST.anim;E.f=ST.dir;E.__force=an==='idle'||an==='death'?null:an;E.hit=an==='hurt'&&(now*2.5%1)<.35?.1:0;
        if(an==='death'){var k=(now*ST.speed)%1.6/1.6;if(k<.62){GVANIM.dbg.force=null;GVANIM._death(g,key,E,k/.62)}}
        else if(kind==='extra'&&key.indexOf('arbol/')===0){var a=GVART.get(key),im=GVART.img(key);if(a&&im){var W=a.fw/a.sc,H=a.fh/a.sc,sk=Math.sin(now*1.8)*.015;g.transform(1,0,-sk,1,0,0);g.drawImage(im,0,0,a.fw,a.fh,-W/2,-H,W,H)}}
        else if(!GVANIM.creature(g,key,E,now))drawOld(g,kind)}
      else{var tp=T[E.k];if(tp){var sx=-tp.fw*TS/2,sy=-(tp.fh*TS+HEAD);B.level=ST.lv;if(!GVANIM.bld(g,B,sx,sy,now)){g.drawImage(sprite(E.k,Math.min(5,ST.lv)),sx,sy)}if(n>.01){g.fillStyle='rgba(14,10,52,'+(.5*n).toFixed(3)+')';g.fillRect(-400,-400,800,800)}var LA=.16+.42*n;g.globalCompositeOperation='lighter';GVANIM.bldLights(g,B,sx,sy,function(x,y,col,r,al){if(!(r>0))return;g.globalAlpha=Math.min(1,al);g.drawImage(glowSpr(col),x-r,y-r,r*2,r*2);g.globalAlpha=1},LA);g.globalCompositeOperation='source-over'}}
      GVANIM.fx(g);
      if(ST.cmp){g.setTransform(z,0,0,z,cv.width*.25,py);GVART.bypass=true;try{if(isE)drawOld(g,kind)}finally{GVART.bypass=false}}
      g.setTransform(1,0,0,1,0,0);g.fillStyle='#e8dfcc';g.font='12px system-ui';if(ST.cmp){g.fillText('Dibujo viejo',cv.width*.25-30,20);if(!isE){g.fillStyle='#9c8fae';g.fillText('(los edificios ya no tienen',cv.width*.25-70,cv.height/2-8);g.fillText('dibujo viejo: se borró)',cv.width*.25-62,cv.height/2+10);g.fillStyle='#e8dfcc'}g.fillText('Arte nuevo + animación',cv.width*.7-60,20)}
}catch(x){__gvE(x)}
    raf=requestAnimationFrame(draw)}
  function drawOld(g,kind){var t=performance.now()/1000;try{if(kind==='jefe')drawBoss(g,E,t);else if(kind==='animal'){var a={k:E.k,x:0,y:0,f:E.f,mv:ST.anim==='walk'||ST.anim==='run'};drawAnimal(g,a,t)}else if(kind==='enemigo')drawMon(g,E,t)}catch(x){}}
  function open(){css();if(el)close();el=document.createElement('div');el.id='gvvisor';el.innerHTML=html();document.body.appendChild(el);mkE();
    el.addEventListener('change',function(ev){var s=ev.target,id=s.getAttribute('data-gvv');if(!id)return;if(id==='hit'||id==='cmp')ST[id]=s.checked;else if(id==='night')ST.night=s.value/100;else if(id==='speed'||id==='lv'||id==='dir')ST[id]=+s.value;else ST[id]=s.value;
      if(id==='cat'){ST.k=null}if(id!=='night'){el.innerHTML=html();mkE()}});
    el.addEventListener('input',function(ev){if(ev.target.getAttribute('data-gvv')==='night')ST.night=ev.target.value/100});
    el.addEventListener('click',function(ev){if(ev.target.closest('[data-gvv-x]'))close()});raf=requestAnimationFrame(draw)}
  function close(){cancelAnimationFrame(raf);if(el)el.remove();el=null;var D=GVANIM.dbg;D.speed=1;D.hit=false;D.night=null;D.dir=null;D.force=null}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act="gvvisor"]');if(!b)return;e.stopPropagation();e.preventDefault();open()},true);
  return{open:open,close:close,state:ST}})();
