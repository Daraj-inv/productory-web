"""Build the blog: blog.html and one blog-<slug>.html per article.

  python3 tools/blog/build.py                            build into the site folder
  python3 tools/blog/build.py --articles DIR --out DIR   try drafts elsewhere

An article is a folder articles/<slug>/ with
  meta.json   date, updated, topic, order, and for each language: title, seo_title (60 max),
              description (155 max), summary, alt
  <lang>.html the text, written natively in that language (en.html, ar.html)
In the text: <h2>Heading</h2> makes the contents list, and
  <ask h="Heading" p="One line" b="Talk to Us"></ask> makes the contact box.
  <pic f="name" alt="What it shows"></pic> puts img/blog/name.webp (1400x934) in the text. List these
  photos in tools/photos/packs.json, run tools/photos/build.py, and name that pack in meta.json ("pack").
Main photo: img/blog/<slug>.webp (1600x1067), published as a normal file.

Languages: words.json holds every fixed word of the blog, one block per language. A page carries
all its languages and shows the one the reader chose. To add a language: add its block to
words.json, its <lang>.html and meta.json entry per article, and a choice for it in i18n.js.

The menu and footer are copied from the Hotel page, so rebuild after a menu change. Canonical,
hreflang, social tags and breadcrumbs are added to every page by tools/seo.
"""
import argparse, html, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
W = json.load(open(os.path.join(HERE, "words.json")))
LANGS = list(W)
SITE = "https://productory.example/"  # tools/seo puts the real address in
START = "index.html#quote"
e = lambda s: html.escape(s, quote=True)
mark = lambda l: f' data-l="{l}"' + ("" if l == "en" else f' data-noi18n lang="{l}" dir="{W[l]["dir"]}"')

def each(get, tag="span"):
    """The same element once per language."""
    return "".join(f"<{tag}{mark(l)}>{e(get(l))}</{tag}>" for l in LANGS)

def word(k, tag="span"):
    return each(lambda l: W[l][k], tag)

def day(d, l):
    y, m, n = d.split("-")
    return f"{int(n)} {W[l]['months'].split()[int(m) - 1]} {y}"

def shell():
    t = open(os.path.join(ROOT, "hotel-hospitality.html")).read()
    css = t[t.index("<style>") + 7:t.index("/* 1 HERO")]
    css += "\n".join(x for x in t[t.index("/* 1 HERO"):t.index("</style>")].split("\n") if x.startswith((".links .tl", ".btn-dyo", "@media (min-width:1221px)")))
    head = t[t.index("<header"):t.index("</header>") + 9].replace('class="ddb cur"', 'class="ddb"').replace(' class="cur"', "")
    s = t.index('<script>\n(()=>{const nav=')
    foot = t[t.index("<footer>"):t.index("</footer>") + 9].replace('href="#start"', f'href="{START}"')
    fonts = "\n".join(re.findall(r"<link [^>]*fonts\.[^>]*>", t))
    return css, head, t[s:t.index("</script>", s) + 9], foot, fonts

def page(sh, seo, body, ld, photo=None, pack=None):
    """seo: language -> (title, description). ld: language -> structured data."""
    css, head, navjs, foot, fonts = sh
    own = open(os.path.join(HERE, "blog.css")).read()
    js = open(os.path.join(HERE, "page.js")).read()
    hide = ",".join(f"html:not([lang={l}]) [data-l={l}]" for l in LANGS) + "{display:none!important}"
    data = "".join(f' data-t-{l}="{e(seo[l][0])}" data-d-{l}="{e(seo[l][1])}"' for l in LANGS)
    pre = f'<link rel="preload" as="image" href="{photo}">\n' if photo else ""
    if pack:
        pre += f'<script src="photos.js" data-pack="photos/{pack}.txt"></script>\n'
    lds = "\n".join(f'<script type="application/ld+json" data-lang="{l}">' + json.dumps(x, ensure_ascii=False).replace("</", "<\\/") + "</script>" for l, x in ld.items())
    return f'''<!doctype html>
<html lang="en"{data}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(seo["en"][0])}</title>
<meta name="description" content="{e(seo["en"][1])}">
<script src="i18n.js" data-ar="ar.js"></script>
{pre}{fonts}
<style>{css}
/* each page holds every language; the reader sees one */
{hide}
{own}</style>
{lds}
</head>
<body>
{head}
<main id="top">
{body}
</main>
{foot}
<div class="mbar" id="mbar"><a class="btn btn-primary" href="{START}">Start Your Project</a></div>
{navjs}
<script>
{js}</script>
</body>
</html>
'''

def closer():
    return f'''<section><div class="wrap"><div class="closer"><div>{word("close_h", "h2")}{word("close_p", "p")}</div>
<div class="ctas"><a class="btn btn-primary" href="{START}">Start Your Project</a><a class="btn btn-ghost" href="{START}">Talk to Us</a></div></div></div></section>'''

def photo(a, attr):
    """One photo; its description follows the language (page.js)."""
    alts = "".join(f' data-a-{l}="{e(a[l]["alt"])}"' for l in LANGS)
    return f'<div class="ph" data-noi18n><img src="{a["photo"]}" alt="{e(a["en"]["alt"])}"{alts} width="1600" height="1067" {attr}></div>'

def card(a, cls="", first=False):
    txt = "".join(f'<div{mark(l)}><div class="meta"><b>{e(W[l]["topics"][a["topic"]])}</b><span>{a["mins"][l]}</span></div>'
                  f'<h2>{e(a[l]["title"])}</h2><p>{e(a[l]["summary"])}</p><span class="more">{W[l]["read"]}</span></div>' for l in LANGS)
    return f'<a class="post {cls}" data-k="{a["topic"]}" href="{a["file"]}">{photo(a, "" if first else "loading=lazy")}{txt}</a>'

def address(f, l):
    return SITE + ("" if l == "en" else l + "/") + f

ORG = {"@type": "Organization", "name": "Productory", "url": SITE}

def index(sh, arts, out):
    topics = list(dict.fromkeys(a["topic"] for a in arts))
    bar = ""
    if len(arts) >= 6 and len(topics) > 1:   # a filter only helps once there is something to filter
        bar = '<div class="topics">' + "".join(
            f'<button type="button" data-k="{k}" aria-pressed="{"true" if k == "all" else "false"}">' +
            (word("all") if k == "all" else each(lambda l: W[l]["topics"][k])) + "</button>" for k in ["all"] + topics) + "</div>"
    wide = 1 if len(arts) > 3 else len(arts)
    posts = "".join(card(a, "wide" if i < wide else "", i == 0) for i, a in enumerate(arts))
    links = "".join(f'<li><a href="{f}">{each(lambda l: W[l]["products"][f])}</a></li>'
                    for f in W["en"]["products"] if os.path.exists(os.path.join(ROOT, f)))
    body = f'''<section class="bhero"><div class="wrap">{word("h1", "h1")}{word("lead", "p")}{bar}</div></section>
<section class="posts"><div class="wrap plist">{posts}</div></section>
<section class="bypro"><div class="wrap">{word("make", "h2")}<ul>{links}</ul></div></section>
{closer()}'''
    ld = {l: {"@context": "https://schema.org", "@type": "Blog", "name": W[l]["h1"], "url": address("blog.html", l), "inLanguage": l, "publisher": ORG,
              "blogPost": [{"@type": "BlogPosting", "headline": a[l]["title"], "url": address(a["file"], l), "datePublished": a["date"]} for a in arts]} for l in LANGS}
    seo = {l: (W[l]["seo_title"], W[l]["description"]) for l in LANGS}
    open(os.path.join(out, "blog.html"), "w").write(page(sh, seo, body, ld))

def tables(s):
    """Label every cell with its column title, so phones can stack the rows."""
    def one(m):
        t = m[1]
        cols = [re.sub("<[^>]+>", "", c) for c in re.findall(r"<th>(.*?)</th>", t.split("</thead>")[0], re.S)]
        cells = re.findall(r"<td>(.*?)</td>", t, re.S)
        short = sum(len(c) <= 12 for c in cells) * 2 > len(cells)

        def row(r):
            n = iter(cols[1:])
            return re.sub(r"<td>", lambda _: f'<td data-h="{e(html.unescape(next(n)))}">', r[0])
        head, body = t.split("</thead>")
        body = re.sub(r"<tr>.*?</tr>", row, body, flags=re.S)
        return f'<div class="tbl{" mini" if short else ""}"{f" style=--n:{len(cols) - 1}" if short else ""}>{head}</thead>{body}</div>'
    return re.sub(r'<div class="tbl">(.*?)</div>', one, s, flags=re.S)


def text(a, l):
    s, heads, w = a["src"][l], [], W[l]
    def h2(m):
        i = f"{l}-{len(heads) + 1}"
        heads.append((i, re.sub("<[^>]+>", "", m[1])))
        return f'<h2 id="{i}">{m[1]}</h2>'
    s = tables(re.sub(r"<h2>(.*?)</h2>", h2, s, flags=re.S))
    s = re.sub(r'<pic f="([^"]*)" alt="([^"]*)"></pic>', r'<figure><img data-ph="img/blog/\1.webp" alt="\2" width="1400" height="934"></figure>', s)
    s = re.sub(r'<ask h="([^"]*)" p="([^"]*)" b="([^"]*)"></ask>',
               rf'<aside class="ask"><h3>\1</h3><p>\2</p><a class="btn btn-primary" href="{START}">\3</a></aside>', s)
    if "<ask" in s:
        sys.exit(f'{a["slug"]} {l}: an <ask> box is written wrongly')
    toc = "".join(f'<li><a href="#{i}">{t}</a></li>' for i, t in heads)
    return f'''<div class="wrap abody"{mark(l)}>
<nav class="toc" aria-label="{w["toc"]}"><b>{w["toc"]}</b><ol>{toc}</ol><a class="btn btn-primary" href="{START}">{w["start"]}</a></nav>
<article><details class="toc-m"><summary>{w["toc"]}</summary><ol>{toc}</ol></details><div class="prose">{s}
<div class="share"><b>{w["share"]}</b><button type="button" class="btn btn-ghost" data-share="wa">WhatsApp</button><button type="button" class="btn btn-ghost" data-share="in">LinkedIn</button><button type="button" class="btn btn-ghost" data-share="copy" data-done="{w["copied"]}">{w["copy"]}</button></div>
</div></article></div>'''

def article(sh, a, arts, out):
    upd = a.get("updated", a["date"])
    def top(l):
        w, m = W[l], a[l]
        when = day(upd, l) if upd == a["date"] else w["updated"].format(day(upd, l))
        return f'''<div{mark(l)}><nav class="crumb" aria-label="{w["crumb"]}"><a href="index.html">{w["home"]}</a> / <a href="blog.html">{w["blog"]}</a></nav>
<h1>{e(m["title"])}</h1><p class="stand">{e(m["summary"])}</p>
<div class="meta"><b>{e(w["topics"][a["topic"]])}</b><span>{when}</span><span>{a["mins"][l]}</span><span>{w["by"]}</span></div></div>'''
    others = sorted((x for x in arts if x is not a), key=lambda x: x["topic"] != a["topic"])[:3]
    more = f'<section class="next"><div class="wrap">{word("next", "h2")}<div class="plist">' + "".join(
        card(x, "wide" if len(others) < 3 else "") for x in others) + "</div></div></section>" if others else ""
    body = f'''<section class="ahead"><div class="wrap">{"".join(top(l) for l in LANGS)}{photo(a, "fetchpriority=high")}</div></section>
{chr(10).join(text(a, l) for l in LANGS)}
{more}
{closer()}'''
    ld = {l: {"@context": "https://schema.org", "@type": "BlogPosting", "headline": a[l]["title"], "description": a[l]["description"],
              "image": SITE + a["photo"], "datePublished": a["date"], "dateModified": upd, "inLanguage": l,
              "mainEntityOfPage": address(a["file"], l), "author": ORG, "publisher": ORG} for l in LANGS}
    seo = {l: (a[l]["seo_title"], a[l]["description"]) for l in LANGS}
    open(os.path.join(out, a["file"]), "w").write(page(sh, seo, body, ld, a["photo"], a.get("pack")))

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--articles", default=os.path.join(HERE, "articles"))
    p.add_argument("--out", default=ROOT)
    o = p.parse_args()
    arts = []
    for slug in sorted(os.listdir(o.articles)):
        d = os.path.join(o.articles, slug)
        if not os.path.exists(os.path.join(d, "meta.json")):
            continue
        a = json.load(open(os.path.join(d, "meta.json")))
        a["slug"], a["file"] = slug, f"blog-{slug}.html"
        a.setdefault("photo", f"img/blog/{slug}.webp")
        a["src"] = {l: open(os.path.join(d, l + ".html")).read() for l in LANGS}
        a["mins"] = {l: W[l]["mins"].format(max(1, round(len(re.sub(r"<[^>]+>", " ", s).split()) / 200))) for l, s in a["src"].items()}
        for l in LANGS:
            for k, n in (("seo_title", 60), ("description", 155)):
                if len(a[l][k]) > n:
                    print(f"  too long: {slug} {l} {k} is {len(a[l][k])}, the limit is {n}")
        arts.append(a)
    if not arts:
        sys.exit("no articles yet")
    arts.sort(key=lambda a: (a["date"], a.get("order", 0)), reverse=True)
    sh = shell()
    index(sh, arts, o.out)
    for a in arts:
        article(sh, a, arts, o.out)
    print(f"blog.html and {len(arts)} articles")

main()
