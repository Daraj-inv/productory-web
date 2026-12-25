import sys,json;sys.path.insert(0,'/tmp/w')
from comp import card
from PIL import Image
J=json.load(open(sys.argv[1]));C=int(sys.argv[3]);O=Image.new('RGB',(C*400,((len(J)+C-1)//C)*500),'white')
for i,j in enumerate(J): O.paste(card(f"/tmp/w/s/{j['o']}.png").resize((394,493)),(i%C*400,i//C*500))
O.save(sys.argv[2],quality=88)
