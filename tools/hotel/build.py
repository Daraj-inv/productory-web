import base64, json, os, re, sys
R = '/home/user/productory-web/'
W = '/tmp/hhw/'
B = '/tmp/hhbuild/'
tx = open(R + 'textiles-apparel.html', encoding='utf-8').read().split('\n')

def img(n):
    return 'data:image/webp;base64,' + base64.b64encode(open(W + n + '.webp', 'rb').read()).decode()

def find(pat, start=0):
    for i in range(start, len(tx)):
        if pat in tx[i]:
            return i
    raise SystemExit('missing ' + pat)

s1 = find('<style>'); e1 = find('</style>', s1)
hs = find('<header'); he = find('</header>', hs)
ds = find('<dialog'); de = find('</dialog>', ds)
fo = find('<footer'); mb = find('id="mbar"')
nav_s = find('<script>', find('<script src="ar.js"'))
nav_e = find('</script>', nav_s)
tbl = [l for l in tx if 'fz-tbl td[data-l]' in l][0]

base_css = '\n'.join(tx[s1:e1 + 1])
tx_css = '\n'.join(tx[e1 + 1:find('</style>', e1 + 1) + 1])
header = '\n'.join(tx[hs:he + 1])
# industries menu: point hotel item to this page and mark it current
header = header.replace('<a href="textiles-apparel.html" class="cur">', '<a href="textiles-apparel.html">')
header = re.sub(r'<a href="[^"]*"( data-cat="2")?>Hotel &amp; (Corporate|Hospitality) Supplies</a>',
                '<a href="hotel-hospitality.html" class="cur">Hotel &amp; Hospitality Supplies</a>', header)
assert 'hotel-hospitality.html' in header
extra = open(B + 'extra.css', encoding='utf-8').read()
tx_css = tx_css.replace('</style>', extra + '</style>')
body = open(B + 'body.html', encoding='utf-8').read()
body = re.sub(r'\{IMG:([\w-]+)\}', lambda m: img(m.group(1)), body)
imgs = {k: img(k) for k in ['bed', 'bath', 'amen', 'robe', 'inroom', 'table', 'uniform', 'house', 'spa']}
ar = open(B + 'ar.json', encoding='utf-8').read() if os.path.exists(B + 'ar.json') else '{}'
main = open(B + 'main.js', encoding='utf-8').read()
head = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Hotel &amp; Hospitality Supplies Made in Egypt | Productory</title>
<meta name="description" content="Hotel supplies made in Egypt in your hotel's identity: bed linen, towels, amenities, slippers, in-room accessories, tableware, uniforms and spa. Sample first, fixed price, QC photos, duty-free access to Europe, the Gulf and Africa.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Cairo:wght@500;600;700;800&display=swap">'''
out = '\n'.join([
    head, base_css, tx_css, '</head>', '<body>', header, '', body, '', '\n'.join(tx[ds:de + 1]), '',
    tx[fo], tx[mb],
    '<script src="ar.js"></script>',
    '\n'.join(tx[nav_s:nav_e + 1]),
    '<script>Object.assign(window.PT_AR=window.PT_AR||{},' + ar + ');</script>',
    '<script>window.HHIMG=' + json.dumps(imgs) + ';</script>',
    '<script src="lib/d3-array.min.js"></script>',
    '<script src="lib/d3-geo.min.js"></script>',
    '<script src="lib/topojson-client.min.js"></script>',
    main, tbl, '<script src="i18n.js"></script>', '</body>', '</html>', ''])
open(R + 'hotel-hospitality.html', 'w', encoding='utf-8').write(out)
print(len(out) // 1024, 'KB')
