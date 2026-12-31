"""photos/tee.txt: everything the round neck T-shirt needs first, in the order it is needed.
The preview's server sends whole files only, so without this the T-shirt waited for packs of 5 MB.
Run again after photos/p-0, w-m, w-f, dt-01 or dt-09 change, then build.py. Keys: tee-first.json (file, key)."""
import json
R='/home/user/productory-web/'
want=json.load(open(R+'tools/studio2/tee-first.json'));have={}
for f in {w[0] for w in want}:
    for l in open(R+f,encoding='utf8'):have[f,l.split('\t',1)[0]]=l if l.endswith('\n') else l+'\n'
out=[];m={};off=0
for f,k in want:
    l=have[f,k];m[k]=[off,len(l.encode())];off+=len(l.encode());out.append(l)
open(R+'photos/tee.txt','w',encoding='utf8').write(''.join(out))
open(R+'tools/studio2/tee-first.js','w').write('/* made by teefirst.py */\nconst TF='+json.dumps(m,separators=(',',':'))+';\n{const g=PACK.get;PACK.get=(u,k,o,l,z)=>TF[k]&&/^photos\\/(p-0|w-m|w-f|dt-01|dt-09)\\.txt$/.test(u)?g("photos/tee.txt",k,TF[k][0],TF[k][1]):g(u,k,o,l,z)}\n')
print(len(m),off)
