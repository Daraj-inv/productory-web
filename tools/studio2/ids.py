"""python3 -I ids.py <saved list_assets answer>: matches the uploaded files with /home/user/blobs2 by sha256 and writes assets-ids.txt"""
import sys,json,re,glob,hashlib,os
t=open(sys.argv[1]).read();m=dict((s,i) for i,s in re.findall(r'"opaque_id":"([0-9a-f]{32})","url":"[^"]*","content_type":"application/json","size_bytes":\d+,"sha256":"([0-9a-f]{64})"',t))
f=sorted(glob.glob('/home/user/blobs2/s-*.json'));r=[m.get(hashlib.sha256(open(x,'rb').read()).hexdigest()) for x in f]
print('missing',[os.path.basename(f[i]) for i,x in enumerate(r) if not x])
if all(r):open(os.path.dirname(os.path.abspath(__file__))+'/assets-ids.txt','w').write('\n'.join(r)+'\n')
