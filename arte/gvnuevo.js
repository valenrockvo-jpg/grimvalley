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
})();
