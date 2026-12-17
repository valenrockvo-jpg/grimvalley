/* ============ ANIMACIONES (GVANIM) ============
   Anima el arte nuevo (sprites de arte/sprites, empaquetados por tools/empaquetar_arte.py) sin tocar las mecánicas.
   - Criaturas: máquina de estados (idle, walk, run, alert, attack, special, hurt, stun, death, spawn) leída de los
     temporizadores reales del combate (e.cd, e.atkT, e.hit) y del movimiento real. Cada familia (bipedo, agil, mago,
     pesado, espectro, limo, salta, vuela, ave, arana, gusano, ojo, cuadrupedo) mueve partes distintas del dibujo:
     piernas, alas, capas, patas, cuerpo. Los dibujos de referencia son de UN solo fotograma: esto es animación por
     partes y deformación, no fotogramas dibujados a mano (ver ANIMATIONS.md, «qué falta»).
   - Edificios: banderas y aspas como piezas separadas de verdad, humo, fuego, chispas, vapor, runas, portal, luces de
     noche, sombra que sigue al sol y rebote al subir de nivel.
   - Árboles: se doblan desde la base con el viento (cada uno con su fase) y sueltan hojas.
   Todo usa el reloj real (independiente de los FPS), partículas con tope según la calidad y nada fuera de cámara. */
var GVANIM=(function(){
  var DBG={speed:1,hit:false,night:null,force:null,dir:null,paused:false};
  var CLK={t:0,last:0,fr:0},QC=null,QF=-1;
  function now(){var n=performance.now()/1000;if(!CLK.last)CLK.last=n;var d=n-CLK.last;if(d>0){CLK.t+=Math.min(.1,d)*(DBG.paused?0:DBG.speed);CLK.last=n}return CLK.t}
  function Q(){if(QF===CLK.fr&&QC)return QC;QF=CLK.fr;var X=typeof YGX!=='undefined'?YGX:{},g=(typeof OPT!=='undefined'&&OPT.gfx)||'alta',lv=X.anim==null?2:+X.anim,p=X.part==null?2:+X.part;
    QC={part:p,max:[0,70,180,360][p]||180,bands:lv<2?5:g==='baja'?6:g==='media'?9:g==='ultra'?16:12,lv:lv,wind:X.wind!==false,amb:X.amb!==false,shake:X.shake!==false,calm:typeof OPT!=='undefined'&&!!OPT.calm};return QC}
  function hash(s){var h=0;s=String(s);for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return(h>>>0)%1000/1000*6.283}
  /* ---------- partículas por lienzo (reutilizadas, con tope) ---------- */
  var PS=typeof Map!=='undefined'?new Map():null;
  function pool(g){var c=g.canvas,p=PS.get(c);if(!p){p={l:[],free:[],lt:CLK.t,M:null,dead:[]};PS.set(c,p)}return p}
  function emit(g,x,y,vx,vy,l,s,c,o){var q=Q();if(!q.part)return;var p=pool(g);if(p.l.length>=q.max)return;var e=p.free.pop()||{};e.x=x;e.y=y;e.vx=vx;e.vy=vy;e.l=e.ml=l;e.s=s;e.c=c;e.add=!!(o&&o.add);e.gr=o&&o.gr||0;e.grow=o&&o.grow||0;e.a=o&&o.a!=null?o.a:1;e.sw=o&&o.sw||0;e.ph=Math.random()*6.28;p.l.push(e)}
  function matOf(g){var m=g.getTransform();return[m.a,m.b,m.c,m.d,m.e,m.f]}
  function flush(g,useM){var p=PS&&PS.get(g.canvas);if(!p)return;var t=now(),dt=Math.min(.1,Math.max(0,t-p.lt));p.lt=t;
    if(useM){if(!p.M||(!p.l.length&&!p.dead.length))return;g.save();g.setTransform(p.M[0],p.M[1],p.M[2],p.M[3],p.M[4],p.M[5])}
    try{drawDead(g,p,t);
      var L=p.l,ga=g.globalAlpha,gc=g.globalCompositeOperation;for(var i=L.length-1;i>=0;i--){var e=L[i];e.l-=dt;if(e.l<=0){L[i]=L[L.length-1];L.pop();p.free.push(e);continue}
        e.vy+=e.gr*dt;e.x+=(e.vx+(e.sw?Math.sin(t*3+e.ph)*e.sw:0))*dt;e.y+=e.vy*dt;e.s+=e.grow*dt;var k=e.l/e.ml;g.globalAlpha=Math.max(0,Math.min(1,e.a*(k<.3?k/.3:1)));g.globalCompositeOperation=e.add?'lighter':'source-over';g.fillStyle=e.c;var s=Math.max(.35,e.s);g.fillRect(e.x-s/2,e.y-s/2,s,s)}
      g.globalAlpha=ga;g.globalCompositeOperation=gc}finally{if(useM)g.restore()}}
  /* ---------- siluetas para el destello de golpe y el aviso de ataque ---------- */
  var SIL={};
  function sil(key,im,col){var k=key+col,c=SIL[k];if(c)return c;if(!im.complete||!im.naturalWidth)return null;c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;var x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);SIL[k]=c;return c}
  /* ---------- piezas: cada pieza es un recorte de la imagen con su propio desplazamiento y giro ---------- */
  function P(L,sx,sy,sw,sh,dx,dy,dw,dh,m){L.push({sx:sx,sy:sy,sw:sw,sh:sh,dx:dx,dy:dy,dw:dw,dh:dh,m:m||null})}
  function drawParts(g,im,L){for(var i=0;i<L.length;i++){var p=L[i];if(p.sw<=0||p.sh<=0)continue;if(p.m){g.save();g.translate(p.m.px,p.m.py);if(p.m.r)g.rotate(p.m.r);g.scale(p.m.sx||1,p.m.sy||1);g.translate(-p.m.px,-p.m.py);g.drawImage(im,p.sx,p.sy,p.sw,p.sh,p.dx,p.dy,p.dw,p.dh);g.restore()}else g.drawImage(im,p.sx,p.sy,p.sw,p.sh,p.dx,p.dy,p.dw,p.dh)}}
  /* franjas horizontales (v=0 arriba, 1 abajo); fx(v) da el corrimiento; piernas: la parte de abajo se parte en dos mitades */
  function bands(L,a,W,H,n,fx,legs){var fw=a.fw,fh=a.fh,L0=legs?legs.v:1;
    var nb=Math.max(1,Math.round(n*L0));for(var i=0;i<nb;i++){var v0=i/nb*L0,v1=(i+1)/nb*L0,vm=(v0+v1)/2,dx=fx?fx(vm):0;P(L,0,v0*fh,fw,(v1-v0)*fh+.6,-W/2+dx,-H+v0*H,W,(v1-v0)*H+.15)}
    if(legs){var sy=L0*fh,sh=fh-sy,dy=-H+L0*H,dh=H-L0*H,sp=legs.split||.5;
      P(L,0,sy,fw*sp,sh,-W/2+(legs.x1||0),dy+(legs.y1||0),W*sp,dh-(legs.y1||0)*.3);
      P(L,fw*sp,sy,fw*(1-sp),sh,-W/2+W*sp+(legs.x2||0),dy+(legs.y2||0),W*(1-sp),dh-(legs.y2||0)*.3)}}
  function cols(L,a,W,H,n,fy){var fw=a.fw,fh=a.fh;for(var i=0;i<n;i++){var u0=i/n,u1=(i+1)/n,dy=fy((u0+u1)/2);P(L,u0*fw,0,(u1-u0)*fw+.6,fh,-W/2+u0*W,-H+dy,(u1-u0)*W+.15,H)}}
  /* ---------- estado de cada criatura ---------- */
  function stOf(e){var s=e.__ga;if(!s){s=e.__ga={ph:Math.random()*6.283,born:CLK.t,px:e.x,py:e.y,lt:CLK.t,v:0,mv:0,wp:0,stepS:0,alertT:-9,was:0}}return s}
  function track(e,s,t,fam){var dt=t-s.lt;if(dt>0){var d=Math.hypot(e.x-s.px,e.y-s.py),v=dt>0?d/dt:0;if(d>40)v=0;s.v+=(Math.min(120,v)-s.v)*Math.min(1,dt*10);s.px=e.x;s.py=e.y;s.lt=t;
      var mv=s.v>2.5?1:0;s.mv+=(mv-s.mv)*Math.min(1,dt*8);if(mv&&!s.was&&t-s.alertT>2)s.alertT=t;s.was=mv;
      var base={vuela:1.6,ave:1.3,salta:1,limo:.9,pesado:.55,gusano:.8,arana:1.6,agil:1.35,cuadrupedo:1.1}[fam]||1;s.wp+=dt*(5+s.v*.32)*base}}
  function face(e){return DBG.dir||(e.f<0?-1:1)}
  function plr(){try{return typeof DUN!=='undefined'&&DUN&&DUN.p?DUN.p:null}catch(x){return null}}
  /* lee del combate real: preparación (antes del golpe), golpe (justo cuando el juego aplica el daño), etc. */
  function combat(e,s,t,boss){var F=e.__force||DBG.force,r={wind:0,strike:0,special:0,hurt:0,stun:0,alert:0,spawn:0,run:0,walk:0};
    if(F){var c=(t*1)%1.6;if(F==='attack'){r.wind=c<.45?c/.45:0;r.strike=c>=.45&&c<.8?(c-.45)/.35:0}else if(F==='special'){var c2=(t%2.2);r.special=c2<1.2?c2/1.2:0;r.strike=c2>=1.2&&c2<1.6?(c2-1.2)/.4:0}
      else if(F==='hurt')r.hurt=(t*2.5%1)<.35?1:0;else if(F==='stun')r.stun=1;else if(F==='alert')r.alert=(t%1.2)/1.2;else if(F==='spawn')r.spawn=(t%1.4)/1.4;else if(F==='walk')r.walk=1;else if(F==='run'){r.walk=1;r.run=1}return r}
    var p=plr(),d=p?Math.hypot(p.x-e.x,p.y-e.y):1e9;
    if(e.cd>0&&e.cd<.3&&d<(e.r||6)+14)r.wind=1-e.cd/.3;
    if(e.cd>.68&&e.cd<=1)r.strike=(1-e.cd)/.32;
    if(boss&&e.atkT>0&&e.atkT<.6)r.special=1-e.atkT/.6;
    if(e.hit>0)r.hurt=1;if(e.stun>0||e.frz>0||e.frozen>0)r.stun=1;
    var age=t-s.born;if(age<.5)r.spawn=age/.5;if(t-s.alertT<.32)r.alert=(t-s.alertT)/.32;
    r.walk=s.mv;r.run=s.v>30?Math.min(1,(s.v-30)/20)*s.mv:0;return r}
  var COLMAG={mago:'#b48cff',espectro:'#9fd8ff',ojo:'#ffcf6a',pesado:'#c8b090'};
  function creature(g,key,e,t0,opts){if(!PS||typeof GVART==='undefined')return false;var a=GVART.get(key);if(!a||!a.sc||!a.fam||GVART.bypass)return false;var im=GVART.img(key);if(!im)return false;
    var t=now(),q=Q(),s=stOf(e),fam=a.fam,boss=key.indexOf('jefe/')===0;track(e,s,t,fam);var st=combat(e,s,t,boss);
    var W=a.fw/a.sc,H=a.fh/a.sc,fc=face(e),fl=a.mira?(fc===a.mira?1:-1):1,L=[],tt=t+s.ph,m=Math.max(st.walk,0),wp=s.wp+(e.__force?t*(st.run?9:5.5):0),sn=Math.sin(wp),lv=q.lv,n=q.bands;
    var gx=0,gy=0,rot=0,sx=1,sy=1,al=1,hover=0,cb=null;
    if(lv===0){gy=-Math.abs(sn)*m;P(L,0,0,a.fw,a.fh,-W/2,-H,W,H)}
    else if(fam==='bipedo'||fam==='agil'||fam==='mago'){var sp=fam==='agil'?1.25:1;
      gy=-Math.abs(sn)*1.1*m*sp;rot=(fam==='agil'?.07:.03)*m*fc+(st.run?.05*fc:0);sy=1+Math.sin(tt*2.2)*.018*(1-m);
      bands(L,a,W,H,n,function(v){var r=Math.sin(wp+v*2)*.35*m*(1-v);if(fam==='mago')r+=Math.sin(tt*2.6+v*6)*.55*v*v;return r},{v:.72,y1:-Math.max(0,sn)*1.5*m,y2:-Math.max(0,-sn)*1.5*m,x1:sn*.5*m,x2:-sn*.5*m});
      if(fam==='mago'&&q.part&&Math.random()<(st.special||st.wind?.5:.04))cb=COLMAG.mago}
    else if(fam==='cuadrupedo'){gy=-Math.abs(Math.sin(wp*1.0))*.9*m;sy=1+Math.sin(tt*2)*.015*(1-m);rot=Math.sin(wp*2)*.02*m;
      bands(L,a,W,H,n,function(v){return Math.sin(wp+v)*.2*m},{v:.66,y1:-Math.max(0,sn)*1.3*m,y2:-Math.max(0,-sn)*1.3*m,x1:sn*.6*m,x2:-sn*.6*m})}
    else if(fam==='pesado'){var hs=Math.abs(sn);gy=-(1-hs)*.2-hs*1.0*m;rot=sn*.035*m;sy=1+Math.sin(tt*1.4)*.012;
      var c0=.28,c1=.72,arm=sn*.55*m;var fw=a.fw,fh=a.fh;
      var vA=.22,vB=.68,vL=.8;
      /* brazos primero (se balancean al revés de las piernas), el torso encima tapa las uniones */
      P(L,0,vA*fh,fw*c0+1,(vB-vA)*fh,-W/2,-H+vA*H+arm,W*c0+.25,(vB-vA)*H);P(L,fw*c1-1,vA*fh,fw*(1-c1)+1,(vB-vA)*fh,-W/2+W*c1-.25,-H+vA*H-arm,W*(1-c1)+.25,(vB-vA)*H);
      P(L,0,0,fw,vA*fh+.6,-W/2,-H,W,vA*H+.15);P(L,fw*c0,vA*fh,fw*(c1-c0),(vB-vA)*fh+.6,-W/2+W*c0,-H+vA*H,W*(c1-c0),(vB-vA)*H+.15);
      P(L,0,vB*fh,fw,(vL-vB)*fh+.6,-W/2,-H+vB*H,W,(vL-vB)*H+.15);
      P(L,0,vL*fh,fw/2,(1-vL)*fh,-W/2,-H+vL*H-Math.max(0,sn)*1.4*m,W/2,(1-vL)*H);P(L,fw/2,vL*fh,fw/2,(1-vL)*fh,0,-H+vL*H-Math.max(0,-sn)*1.4*m,W/2,(1-vL)*H);
      var stp=sn>0?1:-1;if(m>.5&&stp!==s.stepS){s.stepS=stp;if(q.part){for(var k=0;k<(boss?6:3);k++)emit(g,e.x+(stp*W*.22)+(Math.random()-.5)*4,e.y-.5,(Math.random()-.5)*14,-3-Math.random()*4,.5,.6+Math.random()*.4,'rgba(170,155,135,.5)',{grow:1.6,a:.55})}
        if(boss&&q.shake&&!e.__force){var pp=plr();if(pp&&Math.hypot(pp.x-e.x,pp.y-e.y)<140&&typeof DUN!=='undefined'&&DUN)DUN.shake=Math.max(DUN.shake||0,.06)}}}
    else if(fam==='espectro'){hover=2.5+Math.sin(tt*1.6)*1.5;al=.86+.08*Math.sin(tt*3.1);rot=Math.sin(tt*.9)*.03+.05*m*fc;
      bands(L,a,W,H,n,function(v){return Math.sin(tt*3+v*6)*1.2*v*v+Math.sin(tt*1.3)*.3},null);if(q.part&&Math.random()<.035)cb=COLMAG.espectro}
    else if(fam==='limo'||fam==='salta'){var hp=Math.abs(Math.sin(wp*.8)),k2=fam==='limo'?1:.6;
      if(m>.1){gy=-hp*3*m*k2-(fam==='salta'?hp*1.5*m:0);sy=1+(hp>.25?.12*hp:-.14*(1-hp*4))*m*k2;sx=1/sy}else{sy=1+Math.sin(tt*3)*.06*k2;sx=1/sy}
      bands(L,a,W,H,n,fam==='limo'?function(v){return Math.sin(tt*6+v*5)*.35*v}:null,null)}
    else if(fam==='vuela'){var f=Math.sin(tt*(m>.3?15:10)),c0b=.37,c1b=.63,fw2=a.fw,fh2=a.fh,ry=-H*.52;hover=4+f*1.2;
      P(L,fw2*c0b,0,fw2*(c1b-c0b),fh2,-W/2+W*c0b,-H,W*(c1b-c0b),H);
      P(L,0,0,fw2*c0b+.6,fh2,-W/2,-H,W*c0b+.15,H,{px:-W/2+W*c0b,py:ry,sy:.6+.4*(f*.5+.5),r:.28*f});
      P(L,fw2*c1b-.6,0,fw2*(1-c1b)+.6,fh2,-W/2+W*c1b-.15,-H,W*(1-c1b)+.15,H,{px:-W/2+W*c1b,py:ry,sy:.6+.4*(f*.5+.5),r:-.28*f})}
    else if(fam==='ave'){var hp2=Math.abs(Math.sin(wp*1.2));gy=-hp2*2*m;rot=m>.1?0:(Math.sin(tt*1.7)>.85?.12:0)*fc;sy=1+Math.sin(tt*2.5)*.02;bands(L,a,W,H,Math.max(4,n/2|0),null,{v:.8,y1:-hp2*m,y2:-hp2*m})}
    else if(fam==='arana'){var fw3=a.fw,fh3=a.fh,j1=Math.sin(wp*2)*1.1*m+Math.sin(tt*5)*.25,j2=Math.sin(wp*2+3.1)*1.1*m+Math.sin(tt*5+2)*.25;gy=-Math.abs(Math.sin(wp*2))*.6*m;
      P(L,0,0,fw3*.3,fh3,-W/2,-H+j1,W*.3,H);P(L,fw3*.7,0,fw3*.3,fh3,-W/2+W*.7,-H+j2,W*.3,H);P(L,fw3*.3-.5,0,fw3*.4+1,fh3,-W/2+W*.3-.1,-H+Math.sin(tt*2)*.3,W*.4+.2,H)}
    else if(fam==='gusano'){cols(L,a,W,H,Math.max(6,n*.8|0),function(u){return Math.sin(tt*3.2+u*5)*(1+m*1.2)*(.5+u*.5)});sy=1+Math.sin(tt*1.6)*.03}
    else if(fam==='ojo'){hover=4+Math.sin(tt*1.4)*2.2;rot=Math.sin(tt*.7)*.06;sx=sy=1+Math.sin(tt*3)*.03;P(L,0,0,a.fw,a.fh,-W/2,-H,W,H);if(q.part&&Math.random()<.05)cb=COLMAG.ojo}
    else P(L,0,0,a.fw,a.fh,-W/2,-H,W,H);
    /* capas de estado sobre el movimiento base */
    var pp2=plr(),dxp=1,dyp=0;if(pp2&&!e.__force){var dl=Math.hypot(pp2.x-e.x,pp2.y-e.y)||1;dxp=(pp2.x-e.x)/dl;dyp=(pp2.y-e.y)/dl}else{dxp=fc;dyp=0}
    var wd=Math.max(st.wind,st.special);if(wd>0){rot+=-.13*wd*fc;sy*=1-.08*wd;sx*=1+.06*wd;gx+=-dxp*wd*1.2}
    if(st.strike>0){var ks=Math.sin(st.strike*Math.PI);gx+=dxp*ks*(boss?5:3.5);gy+=dyp*ks*2;rot+=.16*ks*fc;sx*=1+.1*ks}
    if(st.alert>0){var ka=Math.sin(st.alert*Math.PI);sy*=1+.1*ka;gy-=ka*1.5}
    if(st.stun>0){rot+=Math.sin(t*11)*.09}
    if(st.hurt>0){gx+=(Math.random()-.5)*1.4;sy*=.94;sx*=1.04}
    if(st.spawn>0&&st.spawn<1){var ksp=1-Math.pow(1-st.spawn,3);sy*=ksp;al*=st.spawn;if(st.spawn<.15&&q.part&&Math.random()<.6)for(var k3=0;k3<2;k3++)emit(g,e.x+(Math.random()-.5)*W,e.y-.5,(Math.random()-.5)*10,-5-Math.random()*6,.5,.7,'rgba(190,180,200,.6)',{grow:1.2,a:.6})}
    var p0=pool(g);p0.M=matOf(g);registerLive(g,key,e,a,fc,fl);
    /* sombra */
    var x=e.x+gx,y=e.y+gy,ga=g.globalAlpha;g.globalAlpha=ga*(hover?.22:.32)*(st.spawn>0&&st.spawn<1?st.spawn:1);g.fillStyle='#000';g.beginPath();g.ellipse(e.x+gx*.5,e.y+.5,Math.min(boss?26:14,W*.36)*(hover?.75:1),Math.max(1.2,Math.min(4,W*.08)),0,0,6.283);g.fill();g.globalAlpha=ga;
    if(boss&&wd>.05){g.globalCompositeOperation='lighter';g.globalAlpha=ga*.35*wd;if(typeof glowSpr==='function')g.drawImage(glowSpr('255,70,60'),e.x-W*.6,e.y-H*.6-H*.3,W*1.2,H*1.2);g.globalAlpha=ga;g.globalCompositeOperation='source-over'}
    g.save();g.translate(Math.round(x*4)/4,Math.round((y-hover)*4)/4);if(rot)g.rotate(rot);g.scale(sx*fl,sy);g.globalAlpha=ga*al;g.imageSmoothingEnabled=false;
    drawParts(g,im,L);
    var fl2=st.hurt>0?.7:0;if(fl2){var sw=sil(key,im,'#ffffff');if(sw){g.globalAlpha=ga*fl2;drawParts(g,sw,L)}}
    if(wd>.05&&!st.hurt){var sr=sil(key,im,boss?'#ff4a3a':'#ff6a4a');if(sr){g.globalAlpha=ga*(.12+.22*wd)*(.6+.4*Math.sin(t*22));drawParts(g,sr,L)}}
    g.restore();g.globalAlpha=ga;
    if(cb&&q.part)emit(g,e.x+(Math.random()-.5)*W*.8,e.y-hover-H*(.3+Math.random()*.6),(Math.random()-.5)*6,-6-Math.random()*6,.9,.9,cb,{add:true});
    if(st.stun>0){for(var si=0;si<3;si++){var ang=t*4+si*2.09;g.fillStyle='#ffe27a';g.fillRect(e.x+Math.cos(ang)*W*.35-.6,e.y-hover-H-2+Math.sin(ang)*1.2,1.2,1.2)}}
    if(DBG.hit){g.save();g.lineWidth=.35;g.strokeStyle='rgba(255,60,60,.9)';g.beginPath();g.ellipse(e.x,e.y,e.r||6,(e.r||6)*.6,0,0,6.283);g.stroke();g.strokeStyle='rgba(120,200,255,.7)';g.strokeRect(e.x-W/2,e.y-hover-H,W,H);g.restore()}
    return true}
  /* ---------- muerte: si una criatura dibujada desaparece sin vida, se reproduce su caída ---------- */
  var LIVE=[];
  function registerLive(g,key,e,a,fc,fl){var s=e.__ga;if(s.reg!==CLK.fr){s.reg=CLK.fr;s.cv=g.canvas;s.key=key;s.fc=fc;s.fl=fl;if(!s.inL){s.inL=1;LIVE.push(e)}}}
  function sweep(){var keep=[];for(var i=0;i<LIVE.length;i++){var e=LIVE[i],s=e.__ga;if(!s)continue;var gone=CLK.fr-s.reg>2;if(!gone){keep.push(e);continue}s.inL=0;
      if((e.hp!=null&&e.hp<=0)||e.dead){var p=PS.get(s.cv);if(p&&p.dead.length<24)p.dead.push({key:s.key,x:e.x,y:e.y,t0:CLK.t,fl:s.fl,fc:s.fc,boss:s.key.indexOf('jefe/')===0})}}LIVE=keep}
  function drawDead(g,p,t){for(var i=p.dead.length-1;i>=0;i--){var d=p.dead[i],k=(t-d.t0)/(d.boss?1.6:.8);if(k>=1||k<0){p.dead.splice(i,1);continue}deathPose(g,d,k)}}
  function deathPose(g,d,k){var a=GVART.get(d.key),im=GVART.img(d.key);if(!a||!im)return;var W=a.fw/a.sc,H=a.fh/a.sc,fam=a.fam,rot=0,sx=1,sy=1,dy=0,al=1-k*k;
    if(fam==='espectro'||fam==='ojo'){dy=-k*8;sx=1+k*.3;sy=1-k*.2}else if(fam==='limo'||fam==='salta'){sy=1-k*.8;sx=1+k*.6}else if(fam==='vuela'){dy=k*k*6;rot=k*2.4*d.fc}else{rot=Math.min(1,k*1.6)*1.35*d.fc;sy=1-k*.15}
    if(k<.06&&!d.bits){d.bits=1;var n=d.boss?26:12;for(var i=0;i<n;i++)emit(g,d.x+(Math.random()-.5)*W*.8,d.y-Math.random()*H,(Math.random()-.5)*30,-10-Math.random()*25,.7+Math.random()*.6,1+Math.random()*1.4,(a.pal&&a.pal[i%a.pal.length])||'#999',{gr:40})}
    var ga=g.globalAlpha;g.save();g.translate(d.x,d.y+dy);g.rotate(rot);g.scale(sx*d.fl,sy);g.globalAlpha=ga*Math.max(0,al);g.drawImage(im,0,0,a.fw,a.fh,-W/2,-H,W,H);var sw=sil(d.key,im,'#ffffff');if(sw&&k<.25){g.globalAlpha=ga*(.25-k)*3;g.drawImage(sw,0,0,a.fw,a.fh,-W/2,-H,W,H)}g.restore();g.globalAlpha=ga}
  /* ---------- edificios ---------- */
  function dayInfo(){var n=DBG.night,fr=.35;try{if(n==null&&typeof gameCyc==='function'&&typeof S!=='undefined'&&S)n=gameCyc().n;if(typeof S!=='undefined'&&S&&typeof DAYL!=='undefined')fr=((S.gt/DAYL)+(typeof DAY0!=='undefined'?DAY0:0))%1}catch(x){}return{n:n==null?0:n,fr:fr}}
  function bldBox(b){var tp=T[b.type];return{w:tp.fw*TS,h:tp.fh*TS+HEAD}}
  function bld(g,b,sx0,sy0,t0){if(!PS||typeof GVART==='undefined'||GVART.bypass)return false;var key='edif/'+b.type,ent=GVART.entry(key);if(!ent||!ent.a.sc)return false;var a=ent.a,im=GVART.img(key);if(!im)return false;
    var t=now(),q=Q(),bx=bldBox(b),esc=ent.esc,W=a.fw/a.sc*esc,H=a.fh/a.sc*esc,x0=sx0+(bx.w-W)/2,y0=sy0+bx.h-H,ph=hash(b.id||b.type),di=dayInfo(),day=1-di.n,ga=g.globalAlpha;
    var tier=typeof tierOf==='function'?tierOf(b):1;if(b.__gvTier!=null&&b.__gvTier!==tier){b.__gvUp=t;if(q.part)for(var i=0;i<18;i++)emit(g,x0+Math.random()*W,y0+H*(.3+Math.random()*.7),(Math.random()-.5)*16,-10-Math.random()*18,1+Math.random(),1.2,i%2?'#ffe08a':'#fff6d0',{add:true})}b.__gvTier=tier;
    var up=b.__gvUp&&t-b.__gvUp<.7?(t-b.__gvUp)/.7:0,bs=up?1+Math.sin(up*Math.PI)*.06*(1-up):1;
    /* sombra que sigue al sol (desaparece de noche) */
    if(day>.1&&q.lv>0){var sk=Math.max(-1.1,Math.min(1.1,(di.fr-.5)*2.4)),sh=sil(key,im,'#000000');if(sh){g.save();g.translate(x0+W/2,y0+H);g.transform(1,0,-sk*.85,.3,0,0);g.globalAlpha=ga*.22*day;g.drawImage(sh,0,0,a.fw,a.fh,-W/2,-H,W,H);g.restore();g.globalAlpha=ga}}
    g.save();g.translate(x0+W/2,y0+H);g.scale(1/bs,bs);g.imageSmoothingEnabled=false;g.drawImage(im,0,0,a.fw,a.fh,-W/2,-H,W,H);
    var k2=W/a.fw,wind=q.wind&&!q.calm?1:0;
    (a.parts||[]).forEach(function(p,pi){if(!p.img||!p.img.complete||!p.img.naturalWidth)return;var px=-W/2+p.x*k2,py=-H+p.y*k2,pw=p.w*k2,phh=p.h*k2;
      if(p.k==='bandera'){var nn=q.lv<2?3:Math.max(4,Math.min(10,Math.round(pw)));for(var j=0;j<nn;j++){var u0=j/nn,u1=(j+1)/nn,um=(u0+u1)/2,dy=wind?Math.sin(t*5.2+ph+pi*1.7-um*4)*.9*um+Math.sin(t*1.3+ph)*.3*um:0;g.drawImage(p.img,u0*p.w,0,(u1-u0)*p.w+.5,p.h,px+u0*pw,py+dy,(u1-u0)*pw+.1,phh)}}
      else if(p.k==='aspas'){var cx=-W/2+p.cx*k2,cy=-H+p.cy*k2,ang=t*(wind?.9+.35*Math.sin(t*.21+ph):.35)+ph;g.save();g.translate(cx,cy);g.rotate(ang);g.translate(-cx,-cy);g.drawImage(p.img,0,0,p.w,p.h,px,py,pw,phh);g.restore()}});
    g.restore();
    var fx=a.fx||{},X=function(p){return x0+p[0]*W},Y=function(p){return y0+p[1]*H},act=b.level>=1;b.__gvfx=b.__gvfx||{};var acc=b.__gvfx,dt=Math.min(.1,Math.max(0,t-(acc.lt||t)));acc.lt=t;
    function every(name,rate){acc[name]=(acc[name]||Math.random())+dt*rate*(q.part/2);var n=0;while(acc[name]>=1){acc[name]-=1;n++}return Math.min(n,3)}
    (fx.humo||[]).forEach(function(p,i){var n=every('h'+i,act?2.6:.6);while(n--)emit(g,X(p)+(Math.random()-.5)*1.5,Y(p),(wind?3:0)+(Math.random()-.5)*2,-5-Math.random()*3,2.6+Math.random(),1.6,day>.5?'rgba(150,145,150,.55)':'rgba(95,90,105,.6)',{grow:1.4,sw:1.2,a:.75})});
    (fx.fuego||[]).forEach(function(p,i){var r=p[2]*W,fl=.75+.2*Math.sin(t*13+i)+.12*Math.sin(t*29+ph);g.globalCompositeOperation='lighter';g.globalAlpha=ga*(.35+.35*di.n)*fl;if(typeof glowSpr==='function')g.drawImage(glowSpr('255,140,50'),X(p)-r*2,Y(p)-r*2,r*4,r*4);g.globalAlpha=ga*.55*fl;g.fillStyle='#ffb347';var hh=Math.max(1,r*.9);for(var k=0;k<3;k++){var fxp=X(p)+(k-1)*r*.45,fh=hh*(.6+.4*Math.sin(t*(11+k*3)+k));g.fillRect(fxp-.4,Y(p)-fh*.5,.9,fh)}g.globalAlpha=ga;g.globalCompositeOperation='source-over'});
    (fx.chispas||[]).forEach(function(p,i){var n=every('c'+i,act?1.8:0);while(n--)emit(g,X(p),Y(p),(Math.random()-.5)*20,-14-Math.random()*16,.5+Math.random()*.5,.8,Math.random()<.5?'#ffd27a':'#ff8a3a',{add:true,gr:42})});
    (fx.vapor||[]).forEach(function(p,i){var n=every('v'+i,1.6),cs=['rgba(120,255,190,.55)','rgba(150,200,255,.55)','rgba(210,140,255,.55)'];while(n--)emit(g,X(p)+(Math.random()-.5)*2,Y(p),(Math.random()-.5)*2,-5-Math.random()*3,2+Math.random(),1.3,cs[(Math.random()*3)|0],{grow:1.2,sw:1.6,add:true,a:.8})});
    (fx.burbujas||[]).forEach(function(p,i){var n=every('b'+i,2.2);while(n--)emit(g,X(p)+(Math.random()-.5)*W*.12,Y(p)+H*.05,0,-4-Math.random()*3,.9,.7,'rgba(200,255,240,.9)',{add:true,sw:.8})});
    (fx.aserrin||[]).forEach(function(p,i){var n=every('a'+i,act?1.5:0);while(n--)emit(g,X(p)+(Math.random()-.5)*3,Y(p),(Math.random()-.5)*8,-2-Math.random()*4,.8,.7,'#d9b77a',{gr:18})});
    (fx.pulso||[]).forEach(function(p,i){var r=(p[2]||.06)*W,k=.5+.5*Math.sin(t*2.2+i*1.9+ph);g.globalCompositeOperation='lighter';g.globalAlpha=ga*(.18+.3*k)*(.6+.4*di.n);if(typeof glowSpr==='function')g.drawImage(glowSpr('120,230,255'),X(p)-r*2.2,Y(p)-r*2.2,r*4.4,r*4.4);g.globalAlpha=ga;g.globalCompositeOperation='source-over'});
    (fx.runas||[]).forEach(function(p,i){var r=p[2]*W,cx=X(p),cy=Y(p);g.globalCompositeOperation='lighter';for(var k=0;k<7;k++){var an=t*.9+k*.897+ph,yy=Math.sin(an)*r*.28;g.globalAlpha=ga*(.45+.35*Math.sin(an))*(Math.cos(an)>-.2?1:.45);g.fillStyle=k%2?'#c9a6ff':'#7fe6ff';g.fillRect(cx+Math.cos(an)*r-.6,cy+yy-.6,1.2,1.2)}g.globalAlpha=ga;g.globalCompositeOperation='source-over';var n=every('r'+i,1.2);while(n--)emit(g,cx+(Math.random()-.5)*r*2,cy+(Math.random()-.5)*r*.6,0,-6,1,.8,'#c9a6ff',{add:true})});
    if(fx.portal){var pr=fx.portal,cx=X(pr),cy=Y(pr),rx=pr[2]*W,ry=pr[3]*H,on=act?1:.25;b.__gvOn=(b.__gvOn==null?on:b.__gvOn+(on-b.__gvOn)*Math.min(1,dt*2));var o2=b.__gvOn;
      g.globalCompositeOperation='lighter';g.globalAlpha=ga*.35*o2;if(typeof glowSpr==='function')g.drawImage(glowSpr('110,220,255'),cx-rx*1.6,cy-ry*1.6,rx*3.2,ry*3.2);
      var nn2=q.lv<2?24:56;for(var k4=0;k4<nn2;k4++){var f2=k4/nn2,an2=-t*1.8+f2*13;g.globalAlpha=ga*o2*(.25+.6*(1-f2));g.fillStyle=f2<.35?'#e6fbff':f2<.7?'#6fe3ff':'#8a5ad8';g.fillRect(cx+Math.cos(an2)*rx*f2-.5,cy+Math.sin(an2)*ry*f2-.5,1,1)}
      for(var k5=0;k5<5;k5++){var an3=t*.6+k5*1.257+ph,fx2=cx+Math.cos(an3)*rx*1.15,fy2=cy+Math.sin(an3)*ry*1.1+Math.sin(t*2+k5)*1.2;g.globalAlpha=ga*.8*o2;g.fillStyle='#bff6ff';g.fillRect(fx2-.7,fy2-1,1.4,2)}
      g.globalAlpha=ga;g.globalCompositeOperation='source-over'}
    if(DBG.hit){g.save();g.lineWidth=.5;g.strokeStyle='rgba(255,60,60,.8)';g.strokeRect(sx0,sy0+HEAD,bx.w,bx.h-HEAD);g.strokeStyle='rgba(120,200,255,.7)';g.strokeRect(x0,y0,W,H);g.restore()}
    return true}
  /* luces de las ventanas de noche: reemplazan los puntos de luz pensados para el dibujo viejo */
  function bldLights(g,b,sx0,sy0,glow,LA){if(typeof GVART==='undefined'||GVART.bypass)return false;var ent=GVART.entry('edif/'+b.type);if(!ent||!ent.a.sc)return false;var a=ent.a,bx=bldBox(b),esc=ent.esc,W=a.fw/a.sc*esc,H=a.fh/a.sc*esc,x0=sx0+(bx.w-W)/2,y0=sy0+bx.h-H,k=W/a.fw,t=now(),ph=hash(b.id||b.type);
    (a.luces||[]).forEach(function(l,i){var fl=1+.12*Math.sin(t*(3+i%3)+ph+i);glow(x0+l[0]*k,y0+l[1]*k,'255,190,100',l[2]*k*2.4*fl,LA*1.1)});
    var fx=a.fx||{};(fx.fuego||[]).forEach(function(p){glow(x0+p[0]*W,y0+p[1]*H,'255,140,50',p[2]*W*3.2,LA*1.4)});if(fx.portal)glow(x0+fx.portal[0]*W,y0+fx.portal[1]*H,'110,220,255',fx.portal[2]*W*2.6,LA*1.2);
    return true}
  /* ---------- árboles: se doblan desde la base, cada uno con su fase; hojas que caen ---------- */
  function trees(g,t0,list,X0,X1,Y0,Y1){if(typeof GVART==='undefined'||GVART.bypass)return false;var A=[GVART.get('arbol/0'),GVART.get('arbol/1'),GVART.get('arbol/2')];if(!A[0]&&!A[1]&&!A[2])return false;
    var I=[GVART.img('arbol/0'),GVART.img('arbol/1'),GVART.img('arbol/2')],t=now(),q=Q(),M=matOf(g),wind=q.wind&&!q.calm?Math.sin(t*.5)*1.2+Math.sin(t*1.3)*.6:0,leaves=q.amb&&q.part>0,cnt=0;
    for(var i=0;i<list.length;i++){var o=list[i];if(o.x<X0||o.x>X1||o.y<Y0||o.y>Y1)continue;var a=A[o.v],im=I[o.v];if(!a||!im){var sw0=q.calm||!q.wind?0:Math.max(-3,Math.min(3,Math.round(Math.sin(t*1.8+o.ph)*1.4+wind)));g.setTransform(M[0],M[1],M[2],M[3],M[4],M[5]);g.drawImage(treeSpr(o.v,o.s,sw0),o.x-5,o.y-6);continue}
      var W=a.fw/a.sc,H=a.fh/a.sc,bx=o.x+4.5,by=o.y+18,k=q.wind&&!q.calm?(Math.sin(t*1.8+o.ph)*1.1+wind*.8+Math.sin(t*3.7+o.ph*2)*.25)*.012:0,fl=(o.ph*100|0)%2?1:-1;
      g.setTransform(M[0]*fl,M[1],M[2]-M[0]*k,M[3],M[4]+M[0]*bx+M[2]*by,M[5]+M[1]*bx+M[3]*by);g.drawImage(im,0,0,a.fw,a.fh,-W/2,-H,W,H);
      if(leaves&&o.v===2&&Math.random()<.004*q.part&&cnt<4){cnt++;g.setTransform(M[0],M[1],M[2],M[3],M[4],M[5]);emit(g,bx+(Math.random()-.5)*W*.7,by-H*(.5+Math.random()*.35),wind*2+(Math.random()-.5)*3,4+Math.random()*3,3+Math.random()*2,1,(a.pal&&a.pal[(Math.random()*3)|0])||'#4a7a3a',{sw:4})}}
    g.setTransform(M[0],M[1],M[2],M[3],M[4],M[5]);return true}
  function frame(){now();CLK.fr++;sweep()}
  return{_death:function(g,key,e,k){var a=GVART.get(key);if(!a)return false;deathPose(g,{key:key,x:e.x,y:e.y,fl:a.mira?((e.f<0?-1:1)===a.mira?1:-1):1,fc:e.f<0?-1:1,boss:key.indexOf('jefe/')===0,bits:k>.06?1:0},k);return true},creature:creature,bld:bld,bldLights:bldLights,trees:trees,fx:function(g){frame();flush(g,false)},flushDun:function(g){frame();flush(g,true)},dbg:DBG,emit:emit,now:now,_live:function(){return LIVE.length},_pool:function(g){return PS&&PS.get(g.canvas)}}})();
