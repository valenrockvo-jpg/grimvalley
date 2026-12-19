/* ---------- Arte nuevo en todo el juego: íconos, jugador, aldeanos y saqueadores ----------
   Usa los dibujos de arte/arte.json (claves icono/…, pj/…, aldeano/…). Si un recurso no está, queda el dibujo anterior
   para que nada desaparezca, pero con el paquete completo no se usa ningún dibujo viejo en estas partes. */
(function(){
  if(typeof GVART==='undefined')return;
  /* íconos de objetos: inventario, tienda, equipo, objeto en la mano */
  if(typeof icoURL==='function'){var oIco=icoURL;icoURL=function(k,kind){var key=kind?('icono/tool_'+String(kind).slice(5)+'_'+k):'icono/'+k,u=GVART.src(key);return u||oIco(k,kind)}}

  /* jugador: un personaje de la hoja 7 según la clase (o el elegido en PROF.gvpj) */
  var CL={0:'pj/0_5',1:'pj/4_2',2:'aldeano/0_0',3:'aldeano/0_1',4:'pj/3_0',5:'pj/1_0',6:'pj/2_5',7:'pj/2_4',8:'pj/2_3',9:'aldeano/0_2',10:'pj/5_2',
    11:'enemigo/skel',12:'jefe/zb_ciclo',13:'extra/cuervo_jefe',14:'animal/wolf',15:'animal/owl',16:'animal/cat',17:'enemigo/slime',18:'enemigo/ghost',
    19:'enemigo/fireel',20:'pj/1_2',21:'pj/1_3',22:'pj/5_1',23:'pj/0_3',24:'pj/5_3',25:'pj/0_1',26:'enemigo/shroomman',27:'enemigo/bat'};
  function avKey(P){if(P&&P.gvpj&&GVART.get(P.gvpj))return P.gvpj;if(!P||P.univ)return'pj/0_0';return CL[P.cls]||'pj/0_0'}
  window.GVPJ={clase:CL,clave:avKey,lista:function(){return GVART.list().filter(function(k){return k.indexOf('pj/')===0})}};
  if(typeof drawAvatar==='function'){var oAv=drawAvatar;drawAvatar=function(g,P,t,cast){var k=avKey(P),a=GVART.get(k),im=a&&GVART.img(k);
    if(!im){if(g&&g.canvas)g.canvas.__gvk=null;return oAv.apply(this,arguments)}
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,24,32);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(4,30,15,2);
    var s=Math.min(24/a.fw,31/a.fh),w=a.fw*s,h=a.fh*s,br=(typeof AVMV!=='undefined'&&AVMV)?0:Math.round((Math.sin(t*2.4)+1)/2);
    g.imageSmoothingEnabled=true;g.drawImage(im,0,0,a.fw,a.fh,12-w/2,31-h+br,w,h-br);g.canvas.__gvk=k;g.canvas.__gvt=t}}
  /* en el mundo se dibuja el personaje en alta resolución, no el lienzo chico de 24×32.
     build 29: P1 camina de verdad (las piernas se alternan, el cuerpo sube y baja y se mece, corre con zancadas largas),
     se aplasta al recibir un golpe y se estira al atacar. En el pueblo P1 mide parecido a los aldeanos (×0,8). */
  var GVW={ph:0,last:0,mvA:0,hp:null,hurt:0};window.GVW=GVW;
  /* build 29: lo que P1 lleva en la barra (armas y herramientas que no tiene en la mano) se ve colgado en la espalda */
  var GVB={t:0,l:[]};window.GVB=GVB;function gvBackList(){var now=performance.now();if(now-GVB.t<250)return GVB.l;GVB.t=now;var l=[];
    try{var h=S.hero,q=hEq(),inDun=typeof DUN!=='undefined'&&DUN,hk=inDun?'':heldKey(),ar=hbArr(h),cand=[q.w].concat(ar),seen={};
      var inHand=inDun||!hk||hk==='hero'?q.w:'';if(!inDun&&hk&&hk!=='hero'&&!wVisible())inHand='';if(!inDun&&wVisible()&&hk==='hero')inHand=q.w;
      for(var i=0;i<cand.length&&l.length<3;i++){var k=cand[i]==='hero'?q.w:cand[i];if(!k||seen[k]||k===inHand||k===hk)continue;seen[k]=1;var e=EQ[k];if(!e||(e.s!=='w'&&e.s!=='x'))continue;if(k!==q.w&&!(inv()[k]>0))continue;
        var u=icoURL(k);if(!u)continue;var im=ICOIMG[u];if(!im){im=new Image();im.src=u;ICOIMG[u]=im}var sh=e.s==='x'?(/^(pick|axe)_/.test(k)?'axe':k==='rod'||k==='shovel'?'staff':'tool'):wShape(k);l.push({im:im,sh:sh})}}catch(e){}
    GVB.l=l;return l}
  /* dibuja en coordenadas locales del personaje (pies en 0,0; la espalda tapada por el cuerpo) */
  function gvBack(g,W,H,bob,ox){var l=gvBackList();if(!l.length)return;var big=0,mid=0,sm=0;
    for(var i=0;i<l.length;i++){var it=l[i],im=it.im;if(!im.complete||!im.naturalWidth)continue;var sh=it.sh,sz,cx,cy,rt;
      if(sh==='staff'||sh==='spear'||sh==='bow'||sh==='scythe'){sz=H*1.05;cx=ox+(big?-W*.12:W*.12);cy=-H*.62+bob;rt=big?Math.PI/2:0;big++}
      else if(sh==='dagger'||sh==='wand'||sh==='book'||sh==='pick'||sh==='tool'){sz=H*.44;cx=ox+(sm?W*.34:-W*.34);cy=-H*.36+bob;rt=sm?Math.PI*.6:Math.PI*.1;sm++}
      else{sz=H*.8;cx=ox+(mid?-W*.14:W*.14);cy=-H*.7+bob;rt=mid?0:Math.PI/2;mid++}
      g.save();g.translate(cx,cy);g.rotate(rt);g.drawImage(im,-sz/2,-sz/2,sz,sz);g.restore()}}
  if(typeof blitAv==='function'){var oBl=blitAv;blitAv=function(g,src,x,y,w,h,flip,lean,rot){var k=src&&src.__gvk,a=k&&GVART.get(k),im=a&&GVART.img(k);if(!im)return oBl.apply(this,arguments);
    var hero=typeof HCV!=='undefined'&&src===HCV,town=!(typeof DUN!=='undefined'&&DUN),esc=hero&&town&&w===18?.8:1;
    var t=src.__gvt||0,H=h*1.12*esc,W=a.fw*H/a.fh,sq=1+Math.sin(t*2.4)*.012,now=performance.now();
    /* esquiva en curso (salto de lado, voltereta, dash): progreso 0..1 */
    var dg=null;if(hero&&w===18&&g.globalAlpha>.99){try{if(!town&&DUN.p.dg&&DUN.p.dash>0)dg={k:DUN.p.dg.k,pr:1-DUN.p.dash/DUN.p.dg.dur};else if(town&&S.hero.dg&&S.hero.dg.t0)dg={k:S.hero.dg.k,pr:(Date.now()-S.hero.dg.t0)/S.hero.dg.dur}}catch(e){}if(dg&&!(dg.pr>=0&&dg.pr<1))dg=null}
    var main=hero&&w===18&&g.globalAlpha>.99&&!rot&&!dg,walk=main&&(lean===.07||lean===.24),run=lean===.24;
    if(main){var dt=Math.min(.1,Math.max(0,(now-(GVW.last||now))/1000));GVW.last=now;GVW.mvA+=((walk?1:0)-GVW.mvA)*Math.min(1,dt*12);if(walk)GVW.ph+=dt*(run?15:10.5);
      var hp=null;try{hp=town?S.hero.hp:aHp()}catch(e){}if(GVW.hp!=null&&hp!=null&&hp<GVW.hp-.5)GVW.hurt=.28;GVW.hp=hp;if(GVW.hurt>0)GVW.hurt-=dt}
    g.save();g.translate(Math.round(x),Math.round(y));if(rot){g.translate(0,-H/2);g.rotate(rot);g.translate(0,H/2)}if(flip)g.scale(-1,1);if(lean)g.transform(1,0,-lean,1,0,0);
    g.imageSmoothingEnabled=false;
    if(dg){/* salto: se estira al subir, encoge las piernas en el aire y se aplasta al caer */var pr=dg.pr,ar=Math.sin(pr*Math.PI),dsx=1,dsy=1;
      if(dg.k==='dash'){dsx=1.12;dsy=.92}else if(pr<.15){var q=pr/.15;dsy=1+.14*q;dsx=1-.08*q}else if(pr>.82){var q2=(pr-.82)/.18;dsy=1-.16*Math.sin(q2*Math.PI);dsx=1+.12*Math.sin(q2*Math.PI)}else{dsy=1.06;dsx=.97}
      var Wd=W*dsx,Hd=H*dsy,Ld=.8,s0=Math.round(a.fh*Ld),tuck=(dg.k==='hopL'||dg.k==='hopR'||dg.k==='back')?ar*2.2:0;
      gvBack(g,Wd,Hd,0,0);g.drawImage(im,0,s0,a.fw,a.fh-s0,-Wd/2,-Hd*(1-Ld)-tuck,Wd,Hd*(1-Ld));g.drawImage(im,0,0,a.fw,s0+1,-Wd/2,-Hd,Wd,Hd*Ld+Hd/a.fh);g.restore();return}
    if(!main){g.drawImage(im,0,0,a.fw,a.fh,-W/2,-H*sq,W,H*sq);g.restore();return}
    var m=GVW.mvA,s=Math.sin(GVW.ph),c=Math.cos(GVW.ph),sx=1,sy=sq,ox=0;
    if(GVW.hurt>0){var kh=GVW.hurt/.28;sx=1+.12*kh;sy=1-.1*kh;ox=-2*kh+(Math.random()-.5)*2*kh}
    else if(typeof WSW!=='undefined'&&WSW&&WSW.k!=='__held'&&WSW.t0&&now-WSW.t0<WSW.dur){var e=(now-WSW.t0)/WSW.dur,ss=Math.sin(e*Math.PI);sx=1+.08*ss;sy=sq*(1-.06*ss);ox=2.5*ss}
    /* build 38: poses de acción (cofre, puerta, usar, sacar el arma) */
    var AC=GVW.hurt>0||typeof window.gvActP!=='function'?null:window.gvActP(),HB=null;
    if(AC){var ap=AC.p,ae=ap<.3?easeO(ap/.3):ap<.72?1:Math.max(0,1-(ap-.72)/.28);
      if(AC.k==='chest'){sy*=1-.15*ae;sx*=1+.05*ae;ox+=2.5*ae;HB=[W*.22+4*ae,-H*.42*(1-.15*ae)+2*ae-(ap>.45&&ap<.8?3*Math.sin((ap-.45)/.35*Math.PI):0)]}
      else if(AC.k==='door'){ox+=3*ae;sx*=1+.03*ae;HB=[W*.26+5*ae,-H*.58]}
      else if(AC.k==='use'){ox+=1.5*ae;HB=[W*.24+3*ae,-H*.55-1.5*ae]}
      else if(AC.k==='draw'){var s2=Math.sin(ap*Math.PI);sx*=1-.04*s2;ox-=1.2*s2}}
    var Wb=W*sx,Hb=H*sy,top=-Hb;
    if(m<.02){gvBack(g,Wb,Hb,0,ox);g.drawImage(im,0,0,a.fw,a.fh,ox-Wb/2,top,Wb,Hb);if(HB&&typeof wBall==='function')wBall(g,ox+HB[0],HB[1]);g.restore();return}
    var L=.8,sy0=Math.round(a.fh*L),legTop=top+Hb*L,lh=Hb-Hb*L,hw=Math.floor(a.fw/2);
    var str=(run?2.6:1.7)*m,lift=(run?2.8:1.9)*m,bob=-Math.abs(c)*(run?1.5:.9)*m;
    var lxL=s*str,lxR=-s*str,lyL=-Math.max(0,c)*lift,lyR=-Math.max(0,-c)*lift;
    /* las piernas empiezan unas filas más arriba (quedan tapadas por el cuerpo) para que no se abra una raya al subir */
    var ov=Math.round(a.fh*.035),py=Hb/a.fh;
    gvBack(g,Wb,Hb,bob,ox);
    g.drawImage(im,0,sy0-ov,hw,a.fh-sy0+ov,ox-Wb/2+lxL,legTop-ov*py+lyL,Wb*hw/a.fw+.6,lh+ov*py);
    g.drawImage(im,hw,sy0-ov,a.fw-hw,a.fh-sy0+ov,ox-Wb/2+Wb*hw/a.fw+lxR,legTop-ov*py+lyR,Wb*(a.fw-hw)/a.fw,lh+ov*py);
    g.save();g.translate(ox,legTop+bob);g.rotate(s*.03*m*(run?1.5:1));g.drawImage(im,0,0,a.fw,sy0+1,-Wb/2,-Hb*L,Wb,Hb*L+Hb/a.fh);g.restore();
    if(HB&&typeof wBall==='function')wBall(g,ox+HB[0],HB[1]+bob);g.restore()}}

  /* aldeanos: cada combinación de ropa y pelo cae siempre en el mismo aldeano de la hoja 2 */
  var ALD=['aldeano/0_0','aldeano/0_1','aldeano/0_2','aldeano/0_3','aldeano/0_4','aldeano/0_5','aldeano/0_6','aldeano/1_0','aldeano/1_1','aldeano/1_2','aldeano/1_3','aldeano/1_4','aldeano/1_5','aldeano/1_6'];
  function hs(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
  function persona(g,k,x,y,mv,ph,t,esc){var a=GVART.get(k);if(!a)return false;esc=esc||1;x=Math.round(x);var yb=Math.round(y),fr=mv?Math.floor(t*9+(ph||0)*3)%4:0,bob=mv&&(fr===1||fr===3)?1:0;
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,yb,4.5,1.5,0,0,6.283);g.fill();
    var im=GVART.img(k),s=(a.sc||1)/esc,lean=mv?(fr<2?.04:-.04):0;g.save();g.translate(x,yb-bob);if(lean)g.transform(1,0,-lean,1,0,0);
    g.drawImage(im,0,0,a.fw,a.fh,-a.ox/s,-a.oy/s,a.fw/s,a.fh/s);g.restore();return true}
  window.GVALD={clave:function(c,h){return ALD[hs((c||'')+'|'+(h||''))%ALD.length]}};
  if(typeof drawPerson==='function'){var oPe=drawPerson;drawPerson=function(g,x,y,c,h,mv,ph,t){if(persona(g,GVALD.clave(c,h),x,y,mv,ph,t))return;return oPe.apply(this,arguments)}}
  /* niños: un aldeano más chico */
  if(typeof drawKid==='function'){var oKi=drawKid;drawKid=function(g,rv,t,v){var k=ALD[hs('n'+((v&&v.id)||rv.x))%ALD.length],a=GVART.get(k);if(!a)return oKi.apply(this,arguments);
    var x=Math.round(rv.x),yb=Math.round(rv.y),b=rv.mv?Math.round(Math.abs(Math.sin(t*10+(rv.ph||0)))):0,s=(a.sc||1)/.68;
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,yb,3,1.1,0,0,6.283);g.fill();g.drawImage(GVART.img(k),0,0,a.fw,a.fh,x-a.ox/s,yb-b-a.oy/s,a.fw/s,a.fh/s)}}
  /* vecinos con oficio (herrero, agricultor, …): cada oficio tiene su personaje */
  var OFI={herrero:'aldeano/0_2',agricultor:'aldeano/0_1',comerciante:'aldeano/0_5',obras:'aldeano/1_3',minero:'pj/2_2',pescador:'aldeano/1_2',cocinero:'aldeano/1_6',
    explorador:'pj/1_4',alquimista:'aldeano/1_4',arqueologo:'aldeano/0_4',encantador:'aldeano/0_6'};
  if(typeof sDrawFolk==='function'&&typeof SPORD!=='undefined'){var oFo=sDrawFolk;sDrawFolk=function(g,x,y,col,t,k){var key=OFI[SPORD[k]];if(!key||!GVART.get(key))return oFo.apply(this,arguments);
    if(typeof DRAWQ!=='undefined'&&DRAWQ){DRAWQ.push({y:y,f:function(){try{persona(g,key,x,y,false,k,t)}catch(e){__gvE(e)}}});return}persona(g,key,x,y,false,k,t)}}
  /* tenderos en la ventana de la tienda */
  if(typeof drawKeeper==='function'){var oKe=drawKeeper;drawKeeper=function(g,c,t){var key=OFI[c&&c.kind]||ALD[hs(String(c&&c.kind))%ALD.length],a=GVART.get(key);if(!a)return oKe.apply(this,arguments);
    var W=g.canvas.width,H=g.canvas.height;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);var s=Math.min(W/a.fw,H*.96/a.fh),b=Math.round(Math.sin(t*2)*H*.01);
    g.imageSmoothingEnabled=false;g.drawImage(GVART.img(key),0,0,a.fw,a.fh,(W-a.fw*s)/2,H-a.fh*s+b,a.fw*s,a.fh*s)}}
  /* el Errante, su carpa, los monumentos y la puerta del trono */
  function dq(y,fn){if(typeof DRAWQ!=='undefined'&&DRAWQ){DRAWQ.push({y:y,f:function(){try{fn()}catch(e){__gvE(e)}}});return true}return false}
  if(typeof zErr==='function'){var oEr=zErr;zErr=function(g,x,y,t,crown){var A=arguments,self=this;function go(){if(!persona(g,'jefe/zb_rey',x,y,false,0,t,.78))oEr.apply(self,A)}if(!dq(y+.01,go))go()}}
  function cosa(g,k,x,y,esc){var a=GVART.get(k);if(!a)return false;var s=(a.sc||1)/(esc||1);g.drawImage(GVART.img(k),0,0,a.fw,a.fh,Math.round(x-a.ox/s),Math.round(y-a.oy/s),a.fw/s,a.fh/s);return true}
  if(typeof sDrawTent==='function'){var oTe=sDrawTent;sDrawTent=function(g,x,y,empty){var A=arguments,self=this;function go(){if(!cosa(g,'edif/tent',x-12,y+1,.75))oTe.apply(self,A)}if(!dq(y,go))go()}}
  if(typeof sDrawMonument==='function'){var oMo=sDrawMonument;sDrawMonument=function(g,x,y,k,t){var A=arguments,self=this;if(typeof DRAWQ!=='undefined'&&DRAWQ){DRAWQ.push({y:y,f:function(){try{if(!cosa(g,k==='rey'?'edif/statue':k==='libre'?'edif/angel':'edif/monument',x,y+1,.55))oMo.apply(self,A)}catch(e){__gvE(e)}}});return}if(!cosa(g,k==='rey'?'edif/statue':k==='libre'?'edif/angel':'edif/monument',x,y+1,.55))return oMo.apply(this,arguments)}}
  if(typeof sDrawTronoDoor==='function'){var oTd=sDrawTronoDoor;sDrawTronoDoor=function(g,x,y,t){var A=arguments,self=this;if(typeof DRAWQ!=='undefined'&&DRAWQ){DRAWQ.push({y:y,f:function(){try{if(!cosa(g,'edif/trono_puerta',x,y+1,.7))oTd.apply(self,A)}catch(e){__gvE(e)}}});return}if(!cosa(g,'edif/trono_puerta',x,y+1,.7))return oTd.apply(this,arguments)}}
  /* suelos: si el mapa se armó antes de que cargaran las texturas, se vuelve a pintar cuando cargan */
  if(typeof buildTerrain==='function'){var oBt=buildTerrain,LAST=null;buildTerrain=function(m){LAST=m;return oBt.apply(this,arguments)};
    try{GVART.list()}catch(e){}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){try{GVART.list()}catch(e){}});
    var tries=0,iv=setInterval(function(){tries++;if(tries>60){clearInterval(iv);return}if(typeof GVSFALLO==='undefined'||!GVSFALLO||!LAST)return;
      var ok=['suelo/pasto','suelo/agua','suelo/roca','suelo/piedra','suelo/tablas'].every(function(k){var im=GVART.img(k);return im&&im.complete&&im.naturalWidth});if(!ok)return;
      GVSFALLO=false;clearInterval(iv);try{buildTerrain(LAST);if(typeof drawAllRoads==='function')drawAllRoads()}catch(e){__gvE(e)}},250)}
  /* flora del mapa (árboles secos, rocas, flores, setas, juncos…): objetos de la hoja 5 */
  if(typeof drawFlora==='function'){var oFl=drawFlora;drawFlora=function(g,it,r){var k=it.f==='at'&&(it.x+it.yy)%32>=16?'at2':it.f,a=(it.f!=='t'&&it.f!=='sp')&&GVART.get('flora/'+k);
    if(!a)return oFl.apply(this,arguments);if(r)r();var im=GVART.img('flora/'+k);if(!im||!im.complete)return oFl.apply(this,arguments);
    var x=Math.round(it.x+8),y=Math.round(it.yy+15),fl=((it.x*7+it.yy*3)>>4)%2;g.save();g.globalAlpha=.3;g.fillStyle='#000';g.beginPath();g.ellipse(x,y,Math.max(3,a.fw*.35),1.5,0,0,6.283);g.fill();g.restore();
    if(fl){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(im,-a.ox,y-a.oy);g.restore()}else g.drawImage(im,x-a.ox,y-a.oy)}}
  /* saqueadores: el bandido nuevo, con su barra de vida */
  if(typeof drawRaider==='function'){var oRa=drawRaider;drawRaider=function(g,r,t){if(!persona(g,'enemigo/bandit',r.x,r.y,r.mv,r.ph,t))return oRa.apply(this,arguments);
    var x=Math.round(r.x),y=Math.round(r.y);R(g,x-5,y-22,10,3,'rgba(11,9,16,.8)');R(g,x-4,y-21,Math.round(8*r.hp/r.mhp),1,'#ff4a3a')}}
  /* MAZMORRA: piso de losas, muros de piedra, antorchas, vetas, cofres y escalera (hojas 3, 4 y 5).
     Cada tema (piedra, fuego, hielo, cripta...) tiñe las mismas texturas con su color. Si falta una imagen, vuelve al dibujo viejo. */
  var MZP={};
  function mzLuz(c,f){var n=parseInt(c.slice(1),16),r=Math.min(255,(n>>16)*f),g2=Math.min(255,(n>>8&255)*f),b=Math.min(255,(n&255)*f);return 'rgb('+Math.round(r)+','+Math.round(g2)+','+Math.round(b)+')'}
  function mzPat(g,k,tint,al,dark){var key=k+'|'+tint+'|'+al+'|'+dark,c=MZP[key];
    if(!c){if(typeof GVART==='undefined'||GVART.bypass)return null;var e=GVART.get(k),im=GVART.img(k);if(!e||!im||!im.complete||!im.naturalWidth)return null;
      c=document.createElement('canvas');c.width=e.fw;c.height=e.fh;var x=c.getContext('2d');x.drawImage(im,0,0);
      x.globalCompositeOperation='color';x.globalAlpha=al;x.fillStyle=tint;x.fillRect(0,0,c.width,c.height);
      x.globalCompositeOperation='multiply';x.globalAlpha=1;x.fillStyle=dark;x.fillRect(0,0,c.width,c.height);MZP[key]=c}
    if(c.__g!==g){c.__g=g;c.__p=g.createPattern(c,'repeat')}return c.__p}
  function mzSpr(g,k,x,y,fl){var a=GVART.get(k),im=a&&GVART.img(k);if(!im||!im.complete||!im.naturalWidth)return false;var s=a.sc||1,w=a.fw/s,h=a.fh/s;
    if(fl){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(im,-a.ox/s,y-a.oy/s,w,h);g.restore()}else g.drawImage(im,x-a.ox/s,y-a.oy/s,w,h);return true}
  window.GVMZ={
    piso:function(g,X,Y,T0,x,y){var p=mzPat(g,'suelo/roca',T0.fa,.6,mzLuz(T0.wt,1.55));if(!p)return false;g.fillStyle=p;g.fillRect(X,Y,16,16);return true},
    muro:function(g,X,Y,T0,abierto,x,y,t){var p=mzPat(g,'suelo/muro',abierto?T0.wt:T0.w,.7,abierto?mzLuz(T0.wt,2.1):'#3c3c3c');if(!p)return false;g.fillStyle=p;g.fillRect(X,Y,16,16);
      if(abierto){g.fillStyle='rgba(255,255,255,.10)';g.fillRect(X,Y,16,1);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(X,Y+12,16,4);g.fillStyle='#05030a';g.fillRect(X,Y+15,16,1);
        if((x*7+y*3)%9===0&&mzSpr(g,'mz/antorcha',X+8,Y+14)){var f=.5+.25*Math.sin(t*9+x)+.15*Math.sin(t*23+y);g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,150,60,'+(.18*f).toFixed(3)+')';g.beginPath();g.arc(X+8,Y+3,9,0,6.283);g.fill();g.globalCompositeOperation='source-over'}}
      else{g.fillStyle='rgba(5,3,10,.45)';g.fillRect(X,Y,16,16)}return true},
    liquido:function(g,X,Y,tv,x,y,t){var lava=tv===2,ven=tv===5,p=mzPat(g,'suelo/agua',lava?'#d84a10':ven?'#5a8a1a':'#1e3a56',lava||ven?1:.5,lava?'#ffb070':ven?'#8a9a5a':'#7a8a9a');if(!p)return false;
      var dx=lava?Math.round(Math.sin(t*.6)*2):Math.round(Math.sin(t*.9)*3),dy=lava?Math.round(t*1.5)%48:Math.round(Math.cos(t*.7)*2);
      g.save();g.beginPath();g.rect(X,Y,16,16);g.clip();g.translate(dx,dy);g.fillStyle=p;g.fillRect(X-dx,Y-dy,16,16);g.restore();
      if(ven){g.fillStyle='rgba(10,30,6,.28)';g.fillRect(X,Y,16,16);for(var vb=0;vb<2;vb++){var ph=(t*.8+((x*7+y*13+vb*5)%10)/10)%1,bx=X+2+((x*5+y*3+vb*7)%12),by=Y+13-Math.round(ph*9);g.fillStyle=ph>.85?'rgba(200,255,150,.85)':'#7aef4a';g.fillRect(bx,by,ph>.85?3:2,ph>.85?1:2)}}
      if(lava){g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,120,40,'+(.10+.06*Math.sin(t*3+x+y)).toFixed(3)+')';g.fillRect(X,Y,16,16);g.globalCompositeOperation='source-over'}
      return true},
    veta:function(g,X,Y,k,x,y,t){if(!mzSpr(g,'mz/veta_'+k,X+8,Y+12,(x+y)%2))return false;if(Math.sin(t*3+x*1.7+y)>.75){g.fillStyle='#fff';g.fillRect(X+6,Y+6,1,1);g.fillRect(X+10,Y+8,1,1)}return true},
    cofre:function(g,k,t){var ok=mzSpr(g,'mz/cofre'+(k.big?'_g':'')+(k.open?'_ab':''),k.x,k.y+2);if(ok&&k.big&&!k.open&&Math.sin(t*4)>.5){g.fillStyle='#fff';g.fillRect(k.x+4,k.y-12,1,1)}return ok},
    escalera:function(g,sd,t,T0){if(!mzSpr(g,'mz/escalera',sd.x,sd.y+8))return false;if(Math.sin(t*3)>0){g.fillStyle=T0.ac;g.fillRect(sd.x-1,sd.y-16,2,2)}return true}};
  /* decoración de cueva con arte de las hojas: rocas, cristales y setas */
  if(typeof DECOD!=='undefined')[['rock','flora/r'],['crystal','flora/cr'],['shroom','flora/mu'],['crate','mz/barril'],['tomb','mz/lapida'],['candle','mz/brasero'],['cart','mz/carreta'],['stal','flora/g']].forEach(function(m){var o=DECOD[m[0]];if(!o)return;
    DECOD[m[0]]=function(g,x,y,t){if(!mzSpr(g,m[1],x,y+1,(x+y)%2))return o.apply(this,arguments)}});
  /* caravana de mercaderes: la carreta de la hoja 5 y un caballo, con un leve vaivén */
  if(typeof drawCaravan==='function'){var oCar=drawCaravan;drawCaravan=function(g,t){var c=typeof S!=='undefined'&&S&&S.car;if(!c)return;
    var a=GVART.get('mz/carreta'),im=a&&GVART.img('mz/carreta');if(!im||!im.complete||!im.naturalWidth)return oCar.apply(this,arguments);
    var x=c.x*TS,y=c.y*TS,b=Math.round(Math.sin(t*2)*.5),w=26,h=Math.round(w*a.fh/a.fw);
    g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x-1,y+13,36,3);
    if(!persona(g,'animal/horse',x+29,y+14,false,1,t,.8)){}
    g.drawImage(im,x,y+15-h+b,w,h)}}

  /* build 31: interiores con el arte nuevo. Cada mueble se dibuja como antes en un lienzo chico y se re-pinta a la
     resolución de la pantalla con contorno oscuro, luz arriba y a la izquierda, sombra abajo y a la derecha y una veta
     suave (madera, piedra, tela). Lo animado (fuego, velas, banderas) sigue animado: cada cuadro distinto se guarda. */
  if(typeof FURN!=='undefined'){
    var FS=document.createElement('canvas'),FG=FS.getContext('2d',{willReadFrequently:true}),FC=new Map(),MX=12,MT=40;window.GVFURN={on:true,cache:FC};
    var nz=function(x,y){var h=Math.imul(x*374761393+y*668265263|0,1274126177);h^=h>>>13;h=Math.imul(h,1103515245);return((h>>>8)&1023)/1023};
    var fup=function(s,w,h,D){var o=document.createElement('canvas');o.width=w*D;o.height=h*D;var oc=o.getContext('2d'),out=oc.createImageData(w*D,h*D),od=out.data,WD=w*D;
      var A=function(x,y){return x<0||y<0||x>=w||y>=h?0:s[(y*w+x)*4+3]};
      var same=function(x,y,i){if(x<0||y<0||x>=w||y>=h)return false;var j=(y*w+x)*4;return s[j+3]>160&&Math.abs(s[j]-s[i])+Math.abs(s[j+1]-s[i+1])+Math.abs(s[j+2]-s[i+2])<30};
      for(var y=0;y<h;y++)for(var x=0;x<w;x++){var i=(y*w+x)*4,a=s[i+3],r=s[i],gg=s[i+1],b=s[i+2],lum=(r+gg+b)/3,solid=a>160,dark=lum<30,gold=r>170&&gg>120&&b<110&&r>b+70,
          eT=solid&&!same(x,y-1,i),eB=solid&&!same(x,y+1,i),eL=solid&&!same(x-1,y,i),eR=solid&&!same(x+1,y,i);
        for(var iy=0;iy<D;iy++)for(var ix=0;ix<D;ix++){var X=x*D+ix,Y=y*D+iy,q=(Y*WD+X)*4;
          if(a<8){if((ix===D-1&&A(x+1,y)>160)||(ix===0&&A(x-1,y)>160)||(iy===D-1&&A(x,y+1)>160)||(iy===0&&A(x,y-1)>160)){od[q]=10;od[q+1]=7;od[q+2]=16;od[q+3]=255}continue}
          var f=1;if(solid&&!dark){
            if(eT&&iy===0)f+=gold?.32:.2;else if(eT&&iy===1&&D>=4)f+=.07;
            if(eB&&iy===D-1)f-=.26;else if(eB&&iy===D-2&&D>=4)f-=.08;
            if(eL&&ix===0)f+=.09;if(eR&&ix===D-1)f-=.15;
            f+=(nz((X/3|0)+Y*13,Y)-.5)*(gold?.06:.11);f-=(y/h)*.06;
            if(gold&&eT&&eL&&ix<2&&iy<2)f+=.35}
          od[q]=Math.max(0,Math.min(255,r*f));od[q+1]=Math.max(0,Math.min(255,gg*f));od[q+2]=Math.max(0,Math.min(255,b*f));od[q+3]=a}}
      oc.putImageData(out,0,0);return o};
    /* re-pintado genérico de un lienzo de trabajo: recorta, cachea por contenido y devuelve {cv,x0,y0,w,h} */
    GVFURN.up=function(SG,W,H,g,pref,cache){var im=SG.getImageData(0,0,W,H),d=im.data,hh=2166136261,x0=W,y0=H,x1=-1,y1=-1;
      for(var yy=0;yy<H;yy++)for(var xx=0;xx<W;xx++){var j=(yy*W+xx)*4;if(d[j+3]>3){d[j+3]=d[j+3]>160?d[j+3]:(d[j+3]&0xf0);if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy<y0)y0=yy;if(yy>y1)y1=yy;hh=Math.imul(hh^(j+d[j]*7+d[j+1]*131+d[j+2]*1031+d[j+3]*7919),16777619)}}
      if(x1<0)return null;x0=Math.max(0,x0-1);y0=Math.max(0,y0-1);x1=Math.min(W-1,x1+1);y1=Math.min(H-1,y1+1);
      var D=Math.max(2,Math.min(6,Math.round(g.getTransform().a)||2)),key=pref+'|'+(hh>>>0)+'|'+D,c=cache.get(key);
      if(c){cache.delete(key);cache.set(key,c);return c}var w2=x1-x0+1,h2=y1-y0+1,sub=new Uint8ClampedArray(w2*h2*4);for(var r2=0;r2<h2;r2++)sub.set(d.subarray(((y0+r2)*W+x0)*4,((y0+r2)*W+x1+1)*4),r2*w2*4);
      c={cv:fup(sub,w2,h2,D),x0:x0,y0:y0,w:w2,h:h2};cache.set(key,c);if(cache.size>200)cache.delete(cache.keys().next().value);return c};
    Object.keys(FURN).forEach(function(k){var F=FURN[k],od0=F.d;if(typeof od0!=='function')return;F.d=function(g,x,y,t,o){if(!GVFURN.on||!g.getTransform)return od0.apply(this,arguments);
      try{var W=F.w+MX*2,H=F.h+MT+8;if(FS.width<W||FS.height<H){FS.width=Math.max(FS.width,W);FS.height=Math.max(FS.height,H)}
        FG.setTransform(1,0,0,1,0,0);FG.globalAlpha=1;FG.globalCompositeOperation='source-over';FG.clearRect(0,0,FS.width,FS.height);od0.call(this,FG,MX+(x&7),MT,t,o);
        var im=FG.getImageData(0,0,W,H),d=im.data,hh=2166136261,x0=W,y0=H,x1=-1,y1=-1;
        for(var yy=0;yy<H;yy++)for(var xx=0;xx<W;xx++){var j=(yy*W+xx)*4;if(d[j+3]>3){d[j+3]=d[j+3]>160?d[j+3]:(d[j+3]&0xf0);if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy<y0)y0=yy;if(yy>y1)y1=yy;hh=Math.imul(hh^(j+d[j]*7+d[j+1]*131+d[j+2]*1031+d[j+3]*7919),16777619)}}
        if(x1<0)return;x0=Math.max(0,x0-1);y0=Math.max(0,y0-1);x1=Math.min(W-1,x1+1);y1=Math.min(H-1,y1+1);
        var D=Math.max(2,Math.min(6,Math.round(g.getTransform().a)||2)),key=k+'|'+(hh>>>0)+'|'+D,c=FC.get(key);
        if(c){FC.delete(key);FC.set(key,c)}else{var w2=x1-x0+1,h2=y1-y0+1,sub=new Uint8ClampedArray(w2*h2*4);for(var r2=0;r2<h2;r2++)sub.set(d.subarray(((y0+r2)*W+x0)*4,((y0+r2)*W+x1+1)*4),r2*w2*4);
          c={cv:fup(sub,w2,h2,D),x0:x0,y0:y0,w:w2,h:h2};FC.set(key,c);if(FC.size>260)FC.delete(FC.keys().next().value)}
        g.drawImage(c.cv,x-MX-(x&7)+c.x0,y-MT+c.y0,c.w,c.h)}catch(e){od0.apply(this,arguments)}}})}

  /* build 32: retrato de P1 en el inventario y en la ficha con el sprite nuevo a resolución de pantalla (antes, el lienzo chico ampliado) */
  var pjBig=function(c,cssW,cssH,t,walk){var k=avKey(PROF),a=GVART.get(k),im=a&&GVART.img(k);if(!im||!c.getClientRects().length)return;
    var d=Math.min(2,window.devicePixelRatio||1),W=Math.round(cssW*d),H=Math.round(cssH*d);if(c.style.width!==cssW+'px'){c.style.width=cssW+'px';c.style.height=cssH+'px'}if(c.width!==W||c.height!==H){c.width=W;c.height=H}
    c.__gvhi=true;var g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);
    var gr=g.createRadialGradient(W/2,H*.9,2,W/2,H*.9,W*.45);gr.addColorStop(0,'rgba(214,169,68,.28)');gr.addColorStop(1,'rgba(214,169,68,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
    var s=Math.min(H*.84/a.fh,W*.86/a.fw),w=a.fw*s,h=a.fh*s,bob=walk?Math.abs(Math.sin(t*9))*h*.02:Math.sin(t*2.4)*h*.006,by=H*.95;
    g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(W/2,by,w*.28,h*.035,0,0,6.283);g.fill();
    g.imageSmoothingEnabled=s<1.5;g.drawImage(im,0,0,a.fw,a.fh,W/2-w/2,by-h-bob,w,h);
    try{var wk=hEq().w;if(wk&&EQ[wk]){var u=icoURL(wk),ic=u&&ICOIMG[u];if(u&&!ic){ic=new Image();ic.src=u;ICOIMG[u]=ic}if(ic&&ic.complete&&ic.naturalWidth){var z=h*.42;g.save();g.translate(W/2+w*.3,by-h*.42-bob);g.rotate(Math.sin(t*1.5)*.08);g.imageSmoothingEnabled=false;g.drawImage(ic,-z*.3,-z*.75,z,z);g.restore()}}}catch(e){}};
  (function lp(){try{var t=performance.now()/1000,c=document.getElementById('invpv');if(c&&typeof win!=='undefined'&&win&&win.k==='heroeq'){var ph=t%7;pjBig(c,120,132,t,ph>4.5&&ph<6.5)}
    var b=document.getElementById('p1big');if(b)pjBig(b,120,150,t,false)}catch(e){}requestAnimationFrame(lp)})();

  /* build 32: los avatares del menú (tarjeta de perfil, barra de arriba, ventana de perfil) también en alta resolución */
  if(typeof paintWiz==='function'){var oPW=paintWiz;paintWiz=function(id,t){var c=document.getElementById(id);if(!c||!c.offsetParent)return;var k=avKey(PROF),a=GVART.get(k),im=a&&GVART.img(k);if(!im)return oPW.apply(this,arguments);
    var r=c.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1),W=Math.max(24,Math.round(r.width*d)),H=Math.max(32,Math.round(r.height*d));if(c.width!==W||c.height!==H){c.width=W;c.height=H}
    var g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);var s=Math.min(H*.97/a.fh,W/a.fw),w=a.fw*s,h=a.fh*s,bob=Math.sin(t*2.4)*h*.008;
    g.imageSmoothingEnabled=s<1.5;g.drawImage(im,0,0,a.fw,a.fh,W/2-w/2,H-h-bob,w,h);c.__gvk=k}}

  /* build 33: piso de los mundos abiertos con las mismas texturas que el pueblo (pasto y agua teñidos con la paleta del bioma).
     Se reemplaza solo el relleno de fondo de cada baldosa; las motas, matas y flores se siguen dibujando encima. */
  if(typeof yGDraw==='function'&&typeof gvSuelo==='function'&&typeof yPalOf==='function'){var oYG=yGDraw;yGDraw=function(g,kind,bk,v,X,Y){if((kind!=='g'&&kind!=='w'&&kind!=='m')||GVART.bypass)return oYG.apply(this,arguments);
    /* build 35: montañas con la textura de roca teñida con su color */
    if(kind==='m'){var MC=(typeof YMT!=='undefined'&&(YMT[bk]||YMT[0]))||null;if(!MC||!gvSuelo(g,X,Y,'suelo/roca',MC[0][1],.85))return oYG.apply(this,arguments);g.globalAlpha=.5;g.fillStyle=MC[0][1];g.fillRect(X,Y,16,16);g.globalAlpha=1;return}
    var B=yPalOf(bk),rk=bk===1||bk===3||bk===4,ok=kind==='g'?gvSuelo(g,X,Y,'suelo/pasto',B.gr[1],bk===0?.3:rk?1:.6):gvSuelo(g,X,Y,'suelo/agua',(B.water||[])[0],.45);if(!ok)return oYG.apply(this,arguments);
    if(rk&&kind==='g'){g.globalAlpha=.72;g.fillStyle=B.gr[1];g.fillRect(X,Y,16,16);g.globalAlpha=1}
    var key=kind+bk+':'+v;if(!YGOPS[key]){oYG.call(this,{set fillStyle(c){},fillRect:function(){}},kind,bk,v,0,0)}var ops=YGOPS[key]||[];
    for(var n=0;n<ops.length;n++){var o=ops[n];if(o[2]>=16&&o[3]>=16)continue;
      /* build 36: ondas del suelo suaves (antes rayas oscuras) y flores en cruz con centro y sombra (antes cuadraditos de 2x2) */
      if(kind==='g'&&o[3]===1&&o[2]>=8){g.globalAlpha=.22;g.fillStyle=o[4];g.fillRect(X+o[0],Y+o[1],o[2],1);g.globalAlpha=.12;g.fillRect(X+o[0]+1,Y+o[1]+1,o[2]-2,1);g.globalAlpha=1;continue}
      if(kind==='g'&&o[4]==='#f0e0ff'&&o[2]===1)continue;
      if(kind==='g'&&o[2]===2&&o[3]===2){var fx=X+o[0],fy=Y+o[1];g.globalAlpha=.3;g.fillStyle='#000';g.fillRect(fx,fy+3,3,1);g.globalAlpha=1;g.fillStyle='#3f6b2e';g.fillRect(fx+1,fy+2,1,2);
        g.fillStyle=o[4];g.fillRect(fx+1,fy,1,1);g.fillRect(fx,fy+1,1,1);g.fillRect(fx+2,fy+1,1,1);g.fillStyle='#fff2b0';g.fillRect(fx+1,fy+1,1,1);continue}
      g.fillStyle=o[4];g.fillRect(X+o[0],Y+o[1],o[2],o[3])}}}

  /* build 33: portal de vuelta al pueblo (mundos abiertos y mazmorras) con el arco de piedra de la hoja de edificios; el remolino se ve dentro del arco */
  if(typeof DECOD!=='undefined'&&DECOD.mzret){var oMr=DECOD.mzret;DECOD.mzret=function(g,x,y,t){var a=GVART.get('edif/portal'),im=a&&GVART.img('edif/portal');if(!im||!im.complete||!im.naturalWidth)return oMr.apply(this,arguments);
    var h=48,w=a.fw*h/a.fh,X0=Math.round(x-w/2),Y0=Math.round(y-h+6),cx=X0+w*.49,cy=Y0+h*.31,rr=w*.2;
    g.save();g.globalCompositeOperation='lighter';var gl=g.createRadialGradient(cx,cy,1,cx,cy,rr*2.2);gl.addColorStop(0,'rgba(120,230,215,.35)');gl.addColorStop(1,'rgba(120,230,215,0)');g.fillStyle=gl;g.fillRect(cx-rr*2.2,cy-rr*2.2,rr*4.4,rr*4.4);g.restore();
    g.fillStyle='#0c1420';g.beginPath();g.ellipse(cx,cy,rr,rr*1.05,0,0,6.283);g.fill();
    for(var k=0;k<34;k++){var f=k/34,an=t*2.6+f*13,r2=(rr-1)*f;g.fillStyle=f<.3?'#eafffb':f<.65?'#7fe3d4':'#7a4ad0';g.fillRect(Math.round(cx+Math.cos(an)*r2),Math.round(cy+Math.sin(an)*r2*1.05),1.5,1.5)}
    g.imageSmoothingEnabled=true;g.drawImage(im,0,0,a.fw,a.fh,X0,Y0,w,h);g.imageSmoothingEnabled=false;
    g.fillStyle='#e8e2d0';g.font='bold 7px sans-serif';g.textAlign='center';g.fillText((typeof tr==='function'?tr('Pueblo'):'Pueblo'),x,Y0-3)}}

  /* build 34: objetos de los acertijos de las zonas (mecanismo, tablón, atril, puerta, placa, válvula, espejo, brasero…) con el mismo
     re-pintado que los muebles: contorno oscuro, luz y sombra por pieza. El texto (letras de las placas) se escribe aparte, nítido. */
  if(typeof zDrawO==='function'&&window.GVFURN&&GVFURN.up){var oZd=zDrawO,ZS=document.createElement('canvas'),ZG=ZS.getContext('2d',{willReadFrequently:true}),ZC=new Map(),ZW=96,ZH=96,AX=48,AY=72;ZS.width=ZW;ZS.height=ZH;
    zDrawO=function(g,ob,t){if(!GVFURN.on||!g.getTransform||(typeof GVART!=='undefined'&&GVART.bypass))return oZd.apply(this,arguments);
      try{var x=Math.round(ob.x),y=Math.round(ob.y),txt=[];ZG.setTransform(1,0,0,1,0,0);ZG.globalAlpha=1;ZG.globalCompositeOperation='source-over';ZG.clearRect(0,0,ZW,ZH);
        ZG.fillText=function(s,a,b){txt.push([s,a-AX+x,b-AY+y,ZG.font,ZG.fillStyle,ZG.textAlign,ZG.globalAlpha])};ZG.strokeText=function(){};
        var o2=Object.create(ob);o2.x=AX+(ob.x-x);o2.y=AY+(ob.y-y);oZd.call(this,ZG,o2,t);
        var r=GVFURN.up(ZG,ZW,ZH,g,'z'+ob.k,ZC);if(r)g.drawImage(r.cv,x-AX+r.x0,y-AY+r.y0,r.w,r.h);
        for(var i=0;i<txt.length;i++){var q=txt[i];g.save();g.font=q[3];g.fillStyle=q[4];g.textAlign=q[5];g.globalAlpha=q[6];g.fillText(q[0],q[1],q[2]);g.restore()}}catch(e){return oZd.apply(this,arguments)}}}

  /* build 35: campamentos de los mundos abiertos con dibujos de la hoja de edificios: carpa, fogata, fuente y calavera */
  if(typeof DECOD!=='undefined'){var dW=function(g,k,x,y,w){var a=GVART.get(k),im=a&&GVART.img(k);if(!im||!im.complete||!im.naturalWidth)return false;var h=a.fh*w/a.fw;g.imageSmoothingEnabled=true;g.drawImage(im,0,0,a.fw,a.fh,Math.round(x-w/2),Math.round(y-h+2),w,h);g.imageSmoothingEnabled=false;return true};
    var CMP={owtent:['edif/tent',26],owfire:['edif/bonfire',18],owfont:['edif/fountain',26]};
    Object.keys(CMP).forEach(function(k){var od=DECOD[k];if(typeof od!=='function')return;DECOD[k]=function(g,x,y,t){if(GVART.bypass)return od.apply(this,arguments);
      g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,y+1,CMP[k][1]*.4,2,0,0,6.283);g.fill();if(!dW(g,CMP[k][0],x,y,CMP[k][1]))return od.apply(this,arguments);
      if(k==='owfire'){var f=.6+.25*Math.sin(t*9+x)+.15*Math.sin(t*23);g.save();g.globalCompositeOperation='lighter';var gr=g.createRadialGradient(x,y-6,1,x,y-6,20);gr.addColorStop(0,'rgba(255,150,60,'+(.32*f).toFixed(3)+')');gr.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=gr;g.fillRect(x-20,y-26,40,40);g.restore()}
      else if(k==='owfont'){g.save();g.globalAlpha=.18+.1*Math.sin(t*2);g.fillStyle='#7ac0f0';g.beginPath();g.ellipse(x,y-8,14,10,0,0,6.283);g.fill();g.restore()}}})}
  /* build 36: calaveras del suelo (owskull) re-dibujadas a mano con contorno, luz y sombra, y un hueso cruzado */
  if(typeof DECOD!=='undefined'&&typeof DECOD.owskull==='function'){var oSk=DECOD.owskull,SKM=[
    '...oooo.....',
    '..owwwwo....',
    '.owwwwwso...',
    '.owddwdds...',
    '.owddwddso..',
    '..owwnwso...',
    'oo.owtwo.oo.',
    'owoosssoobwo',
    '.oobbbbbbbo.',
    'owo.oooo.owo',
    'oo.......oo.'],SKC={o:'#221c1a',w:'#ece4cc',s:'#b3a68c',d:'#0b0910',n:'#5a4f44',t:'#d8cfb6',b:'#d6cbb0'};
    DECOD.owskull=function(g,x,y,t){if(GVART.bypass)return oSk.apply(this,arguments);try{var fl=((x*7+y*3)&1)?1:0,x0=Math.round(x)-6,y0=Math.round(y)-8;
      g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x,y+2,7,2,0,0,6.283);g.fill();
      for(var r=0;r<SKM.length;r++){var L=SKM[r];for(var c=0;c<L.length;c++){var ch=L[fl?L.length-1-c:c];if(ch!=='.')R(g,x0+c,y0+r,1,1,SKC[ch])}}}catch(e){return oSk.apply(this,arguments)}}}
  /* build 37: telarañas de esquina de los interiores con hilos radiales, anillos combados y brillo (antes tres rayas) */
  if(typeof FURN!=='undefined'&&FURN.cobweb){var oCw=FURN.cobweb.d;FURN.cobweb.d=function(g,x,y,t,o){if(typeof GVART!=='undefined'&&GVART.bypass)return oCw.apply(this,arguments);try{
    var s=o&&o.r?-1:1,cx=o&&o.r?x+10:x,cy=y,L=11,A=[0,.42,.85,1.25,1.5707];g.save();g.lineCap='round';
    g.strokeStyle='rgba(232,226,208,.5)';g.lineWidth=.45;g.beginPath();for(var i=0;i<A.length;i++){g.moveTo(cx,cy);g.lineTo(cx+s*Math.cos(A[i])*L,cy+Math.sin(A[i])*L)}g.stroke();
    g.strokeStyle='rgba(232,226,208,.38)';g.lineWidth=.35;g.beginPath();[3.5,6.5,9.2].forEach(function(r){for(var i=0;i<A.length-1;i++){var a0=A[i],a1=A[i+1],am=(a0+a1)/2,rr=r*.82;
      var x0=cx+s*Math.cos(a0)*r,y0=cy+Math.sin(a0)*r,x1=cx+s*Math.cos(a1)*r,y1=cy+Math.sin(a1)*r;if(i===0)g.moveTo(x0,y0);g.quadraticCurveTo(cx+s*Math.cos(am)*rr,cy+Math.sin(am)*rr,x1,y1)}});g.stroke();
    var gl=.25+.25*Math.sin(t*1.3+x);g.fillStyle='rgba(255,255,255,'+gl.toFixed(3)+')';g.fillRect(cx+s*4.6-.5,cy+3.2-.5,1,1);g.restore()}catch(e){return oCw.apply(this,arguments)}}}
  /* build 38: armas en la mano con el dibujo del arte nuevo (el mismo de los íconos y de la espalda), giradas en vertical y con el agarre calculado */
  if(typeof wArtOf==='function'&&typeof wKind==='function'){var oWAO=wArtOf,WNEW={},GRIP={sword:[.83],dagger:[.78],axe:[.92,.68],pick:[.92,.68],hammer:[.92,.68],scythe:[.92,.68],mace:[.86],spear:[.74],staff:[.72],wand:[.82],bow:[.52],xbow:[.66],book:[.7],sling:[.8]};
    var wFromIco=function(im,e,kind){var book=kind==='book',N=book?36:48,c0=document.createElement('canvas');c0.width=N;c0.height=N;var q=c0.getContext('2d',{willReadFrequently:true});q.imageSmoothingEnabled=false;q.translate(N/2,N/2);if(!book)q.rotate(-Math.PI/4);q.drawImage(im,0,0,e.fw,e.fh,-16,-16,32,32);
      var d=q.getImageData(0,0,N,N).data,x0=N,y0=N,x1=-1,y1=-1;for(var y=0;y<N;y++)for(var x=0;x<N;x++)if(d[(y*N+x)*4+3]>60){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<0)return null;
      var W=x1-x0+1,H=y1-y0+1,c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(c0,x0,y0,W,H,0,0,W,H);
      var G=GRIP[kind]||[.8],gy=Math.round(H*G[0]),row=function(yy){yy=Math.max(0,Math.min(H-1,yy));var a=0,n=0;for(var x=0;x<W;x++)if(d[((yy+y0)*N+x+x0)*4+3]>60){a+=x;n++}return n?a/n:W/2},gx=Math.round(row(gy)),tip=null;
            return{c:c,gx:gx,gy:gy,g2y:G[1]!=null?Math.round(H*G[1]):null,tip:tip,ico:1}};
    wArtOf=function(k){if(!k||GVART.bypass)return oWAO(k);if(WNEW[k])return WNEW[k];if(WNEW[k]===null)return oWAO(k);var key,kind;
      if(k.indexOf('tool:')===0){var q=k.split(':');kind=q[1];key='icono/tool_'+q[1]+'_'+(q[2]||1)}else{if(!EQ[k])return oWAO(k);kind=wKind(k);key='icono/'+k}
      var e=GVART.get(key),im=e&&GVART.img(key);if(!e){WNEW[k]=null;return oWAO(k)}if(!im||!im.complete||!im.naturalWidth)return oWAO(k);
      try{WNEW[k]=wFromIco(im,e,kind)}catch(x){WNEW[k]=null}return WNEW[k]||oWAO(k)};window.GVWNEW=WNEW}
  /* build 38: acciones de P1 con animación: abrir cofres, puertas, usar objetos y sacar el arma de la espalda */
  (function(){var DUR={draw:380,door:420,chest:560,use:360};
    window.gvAct=function(k,d){GVW.act={k:k,t0:performance.now(),dur:d||DUR[k]||360}};
    window.gvActP=function(){var A=GVW.act;if(!A)return null;var p=(performance.now()-A.t0)/A.dur;if(!(p>=0&&p<1)){GVW.act=null;return null}return{k:A.k,p:p}};
    if(typeof drawWpnHand==='function'){var oDWH=drawWpnHand;drawWpnHand=function(g,x,y,f,k,p){try{if(k&&EQ[k]&&!GVART.bypass){var now=performance.now();if(k!==GVW.wk||now-(GVW.wT||0)>700){if(!GVW.act||GVW.act.k==='draw')gvAct('draw')}GVW.wk=k;GVW.wT=now;
        var AC=gvActP();if(AC&&AC.k==='draw'&&p<0){var q=AC.p,e=easeO(q),rest=wRestAng(k),bx=x-f*7,by=y-9,hx=bx+(x-bx)*e,hy=by+(y-by)*e-7*Math.sin(q*Math.PI),ang=(1-e)*(-.5)+e*rest-1.4*Math.sin(q*Math.PI);
          var keep=WSW;WSW=null;try{drawWpnAt(g,hx,hy,f,k,ang,-1)}finally{WSW=keep}wBall(g,hx,hy);if(q>.72&&q<.9){g.globalAlpha=.8;R(g,Math.round(hx+f*3),Math.round(hy-9),1,1,'#fff');R(g,Math.round(hx+f*5),Math.round(hy-6),1,1,'#fff');g.globalAlpha=1}return}}}catch(er){}return oDWH.apply(this,arguments)}}
    if(typeof dunOpen==='function'){var oDO=dunOpen;dunOpen=function(c){try{var P=DUN&&DUN.p;if(P&&c){P.f=c.x<P.x?-1:1}gvAct('chest')}catch(e){}return oDO.apply(this,arguments)}}
    if(typeof intEnter==='function'){var oIE=intEnter;intEnter=function(){var r=oIE.apply(this,arguments);try{if(INT)gvAct('door')}catch(e){}return r}}
    if(typeof intExit==='function'){var oIX=intExit;intExit=function(){var was=!!INT,r=oIX.apply(this,arguments);try{if(was)gvAct('door')}catch(e){}return r}}
    if(typeof intAct==='function'){var oIA=intAct;intAct=function(){try{if(INT)gvAct('use')}catch(e){}return oIA.apply(this,arguments)}}
    if(typeof zNearO==='function'){var oZN=zNearO;zNearO=function(){var n=oZN.apply(this,arguments);if(n&&typeof n.use==='function'&&!n.use.__gv){var u=n.use;n.use=function(){try{var P=DUN&&DUN.p;if(P)P.f=n.x<P.x?-1:1;gvAct(n.k==='door'||n.k==='ent'||n.k==='exit'?'door':'use')}catch(e){}return u.apply(this,arguments)};n.use.__gv=1}return n}}})();
  /* rebaño de los corrales: ovejas y cabras de la hoja 2 (antes vacas y cabras de píxeles sueltos) */
  if(typeof drawHerd==='function'){var oHe=drawHerd;drawHerd=function(g,b,sx,sy,t){if(!GVART.get('animal/sheep')||!GVART.get('animal/goat'))return oHe.apply(this,arguments);
    var n=Math.min(b.herd||0,6),ph=b.id*1.7,W=(T[b.type].fw||4)*TS,Hh=(T[b.type].fh||3)*TS;for(var i=0;i<n;i++){/* pastan delante del establo (el dibujo nuevo ocupa todo el terreno) */var px=sx+6+(i*(W-12)/Math.max(1,n-1))+Math.round(Math.sin(t*.25+i+ph)*3),py=sy+Hh+1+(i%2)*3,mv=Math.abs(Math.cos(t*.25+i+ph))>.6;
      if(!persona(g,i%2===0?'animal/sheep':'animal/goat',px,py,mv,i,t,.55))return oHe.apply(this,arguments)}}}
})();
