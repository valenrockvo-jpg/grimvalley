import json,base64,io,re
from PIL import Image,ImageDraw,ImageFont
D=json.load(open('objetos.json'))
F='/usr/share/fonts/truetype/dejavu/'
ft=ImageFont.truetype(F+'DejaVuSerif-Bold.ttf',64);fh=ImageFont.truetype(F+'DejaVuSerif-Bold.ttf',38);fl=ImageFont.truetype(F+'DejaVuSans.ttf',14);fs=ImageFont.truetype(F+'DejaVuSans.ttf',22)
W=2400;BG=(19,16,26);CARD=(34,28,46);GOLD=(232,184,74);INK=(236,226,204);MUTE=(169,157,184)
def im(o):return Image.open(io.BytesIO(base64.b64decode(o['src'].split(',')[1]))).convert('RGBA')
def cofre(big,op):
    c=Image.new('RGBA',(20,16),(0,0,0,0));d=ImageDraw.Draw(c);w=14 if big else 10;x=10-w//2;y=4
    d.rectangle([x,y,x+w-1,y+8],fill='#3a2614' if op else '#6b4a2e');d.rectangle([x,y,x+w-1,y+1],fill='#2a1a0e' if op else '#8a6240')
    if not op:d.rectangle([9,y+3,10,y+5],fill='#f4d264')
    return c
obj=[o for o in D if o['cat']=='obj']
G=[('Armas (99)',lambda o:o['s']=='w'),('Armaduras (18)',lambda o:o['s']=='a'),('Cascos (16)',lambda o:o['s']=='h'),('Botas (15)',lambda o:o['s']=='b'),('Guantes y amuletos',lambda o:o['s'] in('g','r')),('Pociones',lambda o:o['s']=='p'),('Comida y consumibles (30)',lambda o:o['s'] in('c','f')),('Herramientas y semillas (17)',lambda o:o['s']=='x'),('Materiales (14)',lambda o:o['s']=='m')]
secs=[]
for t,f in G:secs.append((t,[(o['n'],im(o)) for o in obj if f(o)],6,96))
secs.append(('Minerales (13)',[(o['n'],im(o)) for o in D if o['cat']=='min'],6,96))
secs.append(('Cofres de las mazmorras',[('Cofre cerrado',cofre(0,0)),('Cofre abierto',cofre(0,1)),('Cofre grande cerrado',cofre(1,0)),('Cofre grande abierto',cofre(1,1))],6,120))
CAT={'base':'básico','cook':'cocina','sleep':'dormir','craft':'fabricar','plant':'cultivo','deco':'decoración'}
secs.append(('Modo construcción del mundo abierto (28 piezas)',[(o['n']+' · '+CAT.get(o['s'],o['s']),im(o)) for o in D if o['cat']=='mwb'],4,200))
pad=40;y=220;lay=[]
for t,items,sc,cell in secs:
    cw=max(cell,150);cols=(W-2*pad)//(cw+12);rows=(len(items)+cols-1)//cols;ch=cell+40
    lay.append((t,items,sc,cell,cw,cols,ch,y));y+=70+rows*(ch+12)+30
img=Image.new('RGB',(W,y+40),BG);d=ImageDraw.Draw(img)
d.text((pad,50),'Grimvalley · objetos y construcción',font=ft,fill=GOLD)
d.text((pad,135),'Íconos de los 216 objetos, los minerales, los cofres y las piezas que se construyen en el mundo abierto. Sacados del juego.',font=fs,fill=MUTE)
for t,items,sc,cell,cw,cols,ch,y0 in lay:
    d.text((pad,y0),t,font=fh,fill=INK);y1=y0+70
    for i,(n,x) in enumerate(items):
        cx=pad+(i%cols)*(cw+12);cy=y1+(i//cols)*(ch+12)
        d.rounded_rectangle([cx,cy,cx+cw,cy+ch],8,fill=CARD,outline=(58,48,72))
        s=max(1,min(sc,(cw-12)//x.width,(cell-12)//x.height));r=x.resize((x.width*s,x.height*s),Image.NEAREST)
        img.paste(r,(cx+(cw-r.width)//2,cy+(cell-r.height)//2+4),r)
        n=n if len(n)<=22 else n[:21]+'…';tw=d.textlength(n,font=fl);d.text((cx+(cw-tw)/2,cy+cell+8),n,font=fl,fill=INK)
img.save('grimvalley-objetos.png',optimize=True);print(img.size)
