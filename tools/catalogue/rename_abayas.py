"""24 Dec 2026: five abaya names corrected to match their photos. Swap NEW and OLD to go back."""
import re, os
R = os.path.abspath(os.path.dirname(__file__) + '/../..') + '/'
N = [('01', 'Classic closed abaya', 'Wide sleeve open abaya', 'عباية مفتوحة بأكمام واسعة'), ('03', 'Butterfly abaya', 'Blazer style abaya', 'عباية بتصميم بليزر'),
     ('04', 'Kimono abaya', 'Belted trench abaya', 'عباية ترنش بحزام'), ('05', 'Belted abaya', 'Open butterfly abaya', 'عباية فراشة مفتوحة'), ('12', 'Kaftan abaya', 'Sleeveless inner dress', 'فستان داخلي بدون أكمام')]
def do(f, g):
    s = open(R + f).read(); t = g(s); assert t != s, f; open(R + f, 'w').write(t); print(f, 'ok')
def data(s):   # only the Abayas shelf: the Dresses shelf has its own, correct, Kimono and Butterfly abayas
    for c, o, n, _ in N:
        s = s.replace(f'"{o}":["abaya-product-c-ab-{c}"', f'"{n}":["abaya-product-c-ab-{c}"').replace(f'"id":"abaya-product-c-ab-{c}","n":"{o}"', f'"id":"abaya-product-c-ab-{c}","n":"{n}"').replace(f'"Abayas|{o}"', f'"Abayas|{n}"')
    def lst(m):
        q = m[0]
        for _, o, n, _ in N: q = q.replace(f'"{o}"', f'"{n}"')
        return q
    return re.sub(r'"p":\["Classic closed abaya"[^\]]*\]', lst, s)
if __name__ == '__main__':
    for f in ('catalogue-data.js', 'cat3-data.js', 'sv2-data.js', 'ci-1.js'): do(f, data)
    do('ar.js', lambda s: s.replace('"Classic closed abaya":', ''.join(f'"{n}": "{a}",\n' for _, _, n, a in N if f'"{n}"' not in s) + '"Classic closed abaya":', 1))
