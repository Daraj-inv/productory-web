"""Short names of the products: the type only, from names.txt."""
import os,re
T={}
for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'names.txt'),encoding='utf8'):
    if l[0]=='#' or ' = ' not in l: continue
    a,b=l.strip().split(' = ',1);T[a]=[]
    for x in b.split(' ; '):
        w,s,n=x.rpartition(': ');en,ar=n.split(' | ');T[a].append((re.compile(r'\b(?:'+w+')',re.I) if s else None,en.strip(),ar.strip()))
def short(cat,typ,long,ar):
    """(English, Arabic); a type that is not in names.txt keeps the name it has (medical supplies, technical fabrics)"""
    for w,e,a in T.get(cat+'>'+typ) or T.get(typ) or ():
        if not w or w.search(long): return e,a
    return long,ar
