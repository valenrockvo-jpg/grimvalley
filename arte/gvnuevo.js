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
  /* en el mundo se dibuja el personaje en alta resolución, no el lienzo chico de 24×32 */
  if(typeof blitAv==='function'){var oBl=blitAv;blitAv=function(g,src,x,y,w,h,flip,lean,rot){var k=src&&src.__gvk,a=k&&GVART.get(k),im=a&&GVART.img(k);if(!im)return oBl.apply(this,arguments);
    var t=src.__gvt||0,H=h*1.12,W=a.fw*H/a.fh,sq=1+Math.sin(t*2.4)*.012;
    g.save();g.translate(Math.round(x),Math.round(y));if(rot){g.translate(0,-h/2);g.rotate(rot);g.translate(0,h/2)}if(flip)g.scale(-1,1);if(lean)g.transform(1,0,-lean,1,0,0);
    g.imageSmoothingEnabled=false;g.drawImage(im,0,0,a.fw,a.fh,-W/2,-H*sq,W,H*sq);g.restore()}}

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
  /* rebaño de los corrales: ovejas y cabras de la hoja 2 (antes vacas y cabras de píxeles sueltos) */
  if(typeof drawHerd==='function'){var oHe=drawHerd;drawHerd=function(g,b,sx,sy,t){if(!GVART.get('animal/sheep')||!GVART.get('animal/goat'))return oHe.apply(this,arguments);
    var n=Math.min(b.herd||0,6),ph=b.id*1.7,W=(T[b.type].fw||4)*TS,Hh=(T[b.type].fh||3)*TS;for(var i=0;i<n;i++){/* pastan delante del establo (el dibujo nuevo ocupa todo el terreno) */var px=sx+6+(i*(W-12)/Math.max(1,n-1))+Math.round(Math.sin(t*.25+i+ph)*3),py=sy+Hh+1+(i%2)*3,mv=Math.abs(Math.cos(t*.25+i+ph))>.6;
      if(!persona(g,i%2===0?'animal/sheep':'animal/goat',px,py,mv,i,t,.55))return oHe.apply(this,arguments)}}}
})();
