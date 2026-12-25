import sys,glob,os
from PIL import Image,ImageFilter,ImageDraw,ImageChops
def card(f,W=560,H=700,bg=(236,236,235)):
    im=Image.open(f).convert('RGBA').resize((W,H),Image.LANCZOS);a=im.getchannel('A')
    S=Image.new('RGB',(W,H),bg)
    # light from the left: soft gradient + cast shadow to the right and a contact shadow
    g=Image.linear_gradient('L').rotate(90,expand=True).resize((W,H));S=Image.composite(S,Image.new('RGB',(W,H),(246,246,245)),g.point(lambda v:int(v*.9)))
    for off,bl,op in [((18,20),26,.20),((5,7),7,.20)]:
        m=ImageChops.offset(a,*off).filter(ImageFilter.GaussianBlur(bl)).point(lambda v:int(v*op));S.paste((60,60,66),(0,0),m)
    S.paste(im,(0,0),im);return S
if __name__=='__main__':
    F=sorted(glob.glob('/tmp/w/s/*.png'));w,h=280,350;C=8
    O=Image.new('RGB',(C*w,((len(F)+C-1)//C)*(h+14)),'white');d=ImageDraw.Draw(O)
    for i,f in enumerate(F): O.paste(card(f).resize((w-4,h)),(i%C*w,i//C*(h+14)));d.text((i%C*w,i//C*(h+14)+h),os.path.basename(f),fill='black')
    O.save('/tmp/w/s.jpg',quality=88)
