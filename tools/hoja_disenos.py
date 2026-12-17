import json,base64,io,re
from PIL import Image,ImageDraw,ImageFont
D=json.load(open('disenos/catalogo.json'))
F='/usr/share/fonts/truetype/dejavu/'
ft=ImageFont.truetype(F+'DejaVuSerif-Bold.ttf',64);fh=ImageFont.truetype(F+'DejaVuSerif-Bold.ttf',38);fl=ImageFont.truetype(F+'DejaVuSans.ttf',15);fs=ImageFont.truetype(F+'DejaVuSans.ttf',22)
AN={'fish':'Pez','deer':'Ciervo','boar':'Jabalí','rabbit':'Conejo','goat':'Cabra','wolf':'Lobo','dog':'Perro','cat':'Gato','horse':'Caballo','chicken':'Gallina','fox':'Zorro','stag':'Venado','bear':'Oso','squirrel':'Ardilla','hedgehog':'Erizo','badger':'Tejón','owl':'Búho','duck':'Pato','frog':'Rana','turtle':'Tortuga','lynx':'Lince','moose':'Alce','bison':'Bisonte','sheep':'Oveja','pig':'Cerdo','butterfly':'Mariposa'}
def im(o):return Image.open(io.BytesIO(base64.b64decode(o['src'].split(',')[1]))).convert('RGBA')
def clean(n):return re.sub(r'^[^\wÁÉÍÓÚÑáéíóúñ]+','',n).strip()
W=2400;BG=(19,16,26);CARD=(34,28,46);GOLD=(232,184,74);INK=(236,226,204);MUTE=(169,157,184)
secs=[('El P1 (aspecto actual)','p1u',4,140),('Diseños de las 28 clases (no se usan hoy)','p1',4,140),('Aldeanos','aldeano',6,150),('Enemigos (73)','enemigo',8,150),('Jefes (14)','jefe',3,240),('Animales (26)','animal',6,140),('Árboles','arbol',5,160),('Edificios (197) · nivel 1 y nivel 4','edif',2,190)]
blocks=[]
for title,cat,sc,cell in secs:
    L=[o for o in D if o['cat']==cat]
    if cat=='edif':
        by={}
        for o in L:by.setdefault(o['id'].rsplit('_',1)[0],[]).append(o)
        items=[(v[0]['n'],[im(x) for x in v]) for v in by.values()]
    else:
        items=[(AN.get(o['id'],clean(o['n'])) if cat=='animal' else clean(o['n']),[im(o)]) for o in L]
    blocks.append((title,cat,sc,cell,items))
# calcular altura
pad=40;y=220
layout=[]
for title,cat,sc,cell,items in blocks:
    cw=cell+(cell if cat=='edif' else 0)//2
    cols=max(1,(W-2*pad)//(cw+12));rows=(len(items)+cols-1)//cols
    ch=cell+40
    layout.append((title,cat,sc,cell,items,cw,cols,ch,y));y+=70+rows*(ch+12)+30
mapa=[o for o in D if o['id']=='pueblo']
H=y+(900 if mapa else 0)+60
img=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(img)
d.text((pad,50),'Grimvalley · todos los diseños',font=ft,fill=GOLD)
d.text((pad,135),'Sacados del código del juego (versión 2.0.0-beta6). Cada sprite ampliado sin suavizar para que se vean los píxeles.',font=fs,fill=MUTE)
for title,cat,sc,cell,items,cw,cols,ch,y0 in layout:
    d.text((pad,y0),title,font=fh,fill=INK);y1=y0+70
    for i,(name,ims) in enumerate(items):
        cx=pad+(i%cols)*(cw+12);cy=y1+(i//cols)*(ch+12)
        d.rounded_rectangle([cx,cy,cx+cw,cy+ch],8,fill=CARD,outline=(58,48,72))
        # escalar imagenes para caber
        tot=sum(x.width for x in ims)+6*(len(ims)-1);mh=max(x.height for x in ims)
        s=max(1,min(sc,(cw-12)//max(1,tot),(cell-12)//max(1,mh)))
        if (cw-12)<tot*s or (cell-12)<mh*s: s=1
        xx=cx+(cw-(tot*s+6*(len(ims)-1)))//2
        for x in ims:
            r=x.resize((x.width*s,x.height*s),Image.NEAREST) if s>1 else x
            if r.width>cw-8 or r.height>cell-8:
                f=min((cw-8)/r.width,(cell-8)/r.height);r=r.resize((max(1,int(r.width*f)),max(1,int(r.height*f))),Image.NEAREST)
            img.paste(r,(xx,cy+cell-4-r.height),r);xx+=r.width+6
        n=name if len(name)<=24 else name[:23]+'…'
        tw=d.textlength(n,font=fl);d.text((cx+(cw-tw)/2,cy+cell+8),n,font=fl,fill=INK)
if mapa:
    yy=layout[-1][8]+70+((len(layout[-1][4])+layout[-1][6]-1)//layout[-1][6])*(layout[-1][7]+12)+30
    d.text((pad,yy),'Terreno y ríos (mapa del pueblo)',font=fh,fill=INK)
    m=im(mapa[0]);f=(W-2*pad)/m.width;m=m.resize((W-2*pad,int(m.height*f)),Image.NEAREST);m=m.crop((0,0,m.width,min(m.height,800)))
    img.paste(m,(pad,yy+70))
img.save('grimvalley-disenos.png',optimize=True)
print(img.size)
