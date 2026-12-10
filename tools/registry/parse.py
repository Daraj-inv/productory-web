import re,json,collections
VIEW={'a':'front','b':'back','c':'c','d':'d','e':'detail','s':'s','t':'top','h':'hero','w':'w'}
VW_WORDS={'front':'front','back':'back','hero':'hero','detail':'detail','top':'top','bottom':'bottom','side':'side',
 'flat':'flat','open':'open','closed':'closed','lineup':'s','texture':'detail'}
COLS={'white','black','taupe','sand','mocha','navy','olive','ivory'}
def clean(n):
    n=n.split('/')[-1].lower()
    n=re.sub(r'\.(jpe?g|png|webp)$','',n); n=re.sub(r'\.jp$','',n)
    n=n.replace('.','').strip('_')
    return n
def parse(n):
    t=clean(n).split('_'); t=[x for x in t if x]
    # code = tokens up to and including first token with digit, plus following pure-number token
    code=[];i=0
    while i<len(t):
        code.append(t[i])
        if re.search(r'\d',t[i]):
            i+=1
            if i<len(t) and re.fullmatch(r'\d+',t[i]): code.append(t[i]); i+=1
            break
        i+=1
    if not any(re.search(r'\d',x) for x in code): return None
    rest=t[i:]
    view='front'; col=None
    m=re.fullmatch(r'(\d+)([a-z])',code[-1])
    if m and m.group(2) in VIEW: code[-1]=m.group(1); view=VIEW[m.group(2)]
    # leading single letter view
    if rest and len(rest[0])==1 and rest[0] in VIEW: view=VIEW[rest[0]]; rest=rest[1:]
    # trailing
    while rest:
        x=rest[-1]
        if x in COLS: col=x; rest=rest[:-1]; continue
        if len(x)==1 and x in VIEW: view=VIEW[x] if view=='front' else view; rest=rest[:-1]; continue
        if x in VW_WORDS and (len(rest)>1 or x in('top','bottom')): 
            v=VW_WORDS[x]
            if view=='front' or v in('top','bottom'): view=v
            rest=rest[:-1]; continue
        break
    if rest and rest[0] in COLS: col=rest[0]; rest=rest[1:]
    return '_'.join(code), ' '.join(rest), view, col
