from PIL import Image,ImageDraw,ImageFont,ImageFilter
import glob,subprocess
src=glob.glob('/tmp/bmz/*/bm_family_adhesives/screen.jpeg')[0]
im=Image.open(src).convert('RGB');S=8
D=lambda x,y:(800+x*.34,880+y*.34)
fp=subprocess.run(['fc-match','-f','%{file}','Liberation Sans:bold'],capture_output=True,text=True).stdout
f=ImageFont.truetype(fp,11*S)
t=Image.new('L',(60*S,14*S),0);ImageDraw.Draw(t).text((2*S,0),'KALKA',font=f,fill=255);t=t.crop(t.getbbox()).resize((38*S,9*S),3).rotate(90,expand=True)
u=Image.new('L',(80*S,20*S),0);ImageDraw.Draw(u).text((2*S,0),'KALKA',font=ImageFont.truetype(fp,14*S),fill=255);u=u.crop(u.getbbox()).resize((52*S,12*S),3)
x0,y0=(round(v) for v in D(101,501));x1,y1=(round(v) for v in D(264,551));w,h=x1-x0,y1-y0
c=Image.new('RGB',(w,h));px=c.load()
for x in range(w):
  a,b=im.getpixel((x0+x,y0-2)),im.getpixel((x0+x,y1+1))
  for y in range(h):px[x,y]=tuple(round(p+(q-p)*y/h) for p,q in zip(a,b))
c=c.filter(ImageFilter.GaussianBlur(1)).resize((w*S,h*S),3);m=Image.new('L',c.size,0);m.paste(u,((c.width-u.width)//2,(c.height-u.height)//2));c.paste((38,72,140),mask=m)
im.paste(c.resize((w,h),Image.LANCZOS).filter(ImageFilter.GaussianBlur(.35)),(x0,y0))
for cx,y0,y1 in ((1717,334,466),(1826,334,466),(1938,334,466)):
  x0,yy0=D(cx-19,y0);x1,yy1=D(cx+19,y1);box=tuple(round(v) for v in (x0,yy0,x1,yy1))
  c=im.crop(box);w,h=c.size
  e=[im.getpixel((xx,yy)) for xx in (box[0]-1,box[2]) for yy in range(box[1]+3,box[1]+25)];bg=tuple(sorted(v[n] for v in e)[len(e)//2] for n in range(3))
  L=c.resize((w*S,h*S),3);L=Image.new('RGB',L.size,bg)
  m=Image.new('L',L.size,0);m.paste(t,((L.width-t.width)//2,(L.height-t.height)//2))
  L.paste((240,240,238),mask=m);im.paste(L.resize((w,h),Image.LANCZOS).filter(ImageFilter.GaussianBlur(.35)),box)
im.save('/home/user/productory-web/img/bm/family_adhesives.webp',quality=82,method=6)
im.crop((800,880,1480,1120)).resize((2040,720),3).save('s/adh.png')
