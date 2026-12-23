"""Make the ready-to-host website, with everything search engines need.

  python3 tools/seo/build.py            check only: every page has a good title, description, links
  python3 tools/seo/build.py --out DIR  write the website into DIR

Edit two files, never the output:
  site.json   the web address ("domain", e.g. https://www.example.com), contact details, codes from
              Google Search Console and Bing. While "domain" is empty the output tells search engines
              to stay away, so a test copy can never be indexed by accident.
  pages.json  title, description and type of every page: [English, Arabic].
              type: home, service, industry, product, article or page. "hide": true keeps a page out
              of Google. "ready": one Ready Products type gets its own page. "image": share picture
              (otherwise the first photo of the page). "reserve": the part a script fills later.

What it adds to each page: English at /page.html and finished Arabic at /ar/page.html, canonical and
hreflang links, share previews, structured data, sitemap.xml, robots.txt, 404.html, and photos as
normal image files. The pages in the repository stay as they are for the preview.
Own JSON-LD in a page (articles): mark it data-lang="en" or "ar" and use https://productory.example/.
Needs Pillow, and Node with Playwright for the Arabic pages (arabic.js).
"""
import argparse, datetime, functools, html, json, os, re, shutil, subprocess, sys, tempfile
from html.parser import HTMLParser

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
PLACEHOLDER = "https://productory.example"
FOLDERS = ("img", "gfx", "lib", "photos")
LANGS = ("en", "ar")
SITE = json.load(open(os.path.join(HERE, "site.json")))
PAGES = json.load(open(os.path.join(HERE, "pages.json")))
DOMAIN = SITE["domain"].rstrip("/")
esc = functools.partial(html.escape, quote=True)


def read(p):
    return open(os.path.join(ROOT, p), encoding="utf-8").read()


def source(page):
    return "ready-type.html" if PAGES[page].get("ready") else page


# pages planned in pages.json but not built yet are left out until their file exists
COMING = [p for p in PAGES if not os.path.exists(os.path.join(ROOT, source(p)))]
for p in COMING:
    del PAGES[p]


def path(page, lang):
    p = "" if page == "index.html" else page
    if SITE["hide_html_ending"]:
        p = re.sub(r"\.html$", "", p)
    return ("/ar/" if lang == "ar" else "/") + p


def url(page, lang):
    return DOMAIN + path(page, lang)


# ---------------------------------------------------------------- checks

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.ids, self.h1, self.noalt = [], set(), 0, 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        self.h1 += tag == "h1"
        self.noalt += tag == "img" and "alt" not in a
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])


def check():
    bad = []
    titles = {}
    for f in sorted(os.listdir(ROOT)):
        if f.endswith(".html") and f not in PAGES:
            bad.append(f"{f}: not in pages.json, so it would be missing from the website")
    parsed = {}
    for page, p in PAGES.items():
        parsed[page] = Links()
        parsed[page].feed(one_language(read(source(page)), "ar"))
        for i, lang in enumerate(LANGS):
            t, d = p["title"][i], p["description"][i]
            if not t or len(t) > 62:
                bad.append(f"{page} {lang}: title has {len(t)} letters, keep it under 62")
            if not 40 <= len(d) <= 158 and not p.get("hide"):
                bad.append(f"{page} {lang}: description has {len(d)} letters, keep it 40 to 158")
            if t in titles and not p.get("hide"):
                bad.append(f"{page} {lang}: same title as {titles[t]}")
            titles[t] = page
        if parsed[page].noalt:
            bad.append(f"{page}: {parsed[page].noalt} photos without a description (alt)")
        if parsed[page].h1 > 1:
            bad.append(f"{page}: {parsed[page].h1} main headings (h1), should be one")
    for page, l in parsed.items():
        for h in set(l.links):
            if re.match(r"[a-z]+:|//", h) or "${" in h:
                continue
            f, _, anchor = h.partition("#")
            f = f.split("?")[0] or page
            if f not in parsed:
                if not os.path.exists(os.path.join(ROOT, f)):
                    bad.append(f"{page}: link to {f}, which does not exist")
    return bad


# ---------------------------------------------------------------- head

def share_image(page):
    p = PAGES[page]
    if p.get("image"):
        return p["image"]
    if p.get("ready"):
        c = re.search(r'"c":(\d+),"s":"%s"' % re.escape(p["ready"]), read("rp-data.js"))
        return f"img/rp/{c[1]}.webp"
    m = re.search(r'<img[^>]*?(?:src|data-ph)="(img/[^"]+)"', read(source(page)))
    return m[1] if m else PAGES["index.html"]["image"]


def structured(page, lang):
    i, p = LANGS.index(lang), PAGES[page]
    org = {"@type": "Organization", "@id": DOMAIN + "/#company", "name": SITE["name"],
           "url": DOMAIN + "/", "description": SITE["description"],
           "address": {"@type": "PostalAddress", "addressLocality": SITE["city"], "addressCountry": SITE["country"]}}
    for k, v in (("email", SITE["email"]), ("telephone", SITE["phone"]), ("sameAs", SITE["social"]),
                 ("logo", SITE["logo"] and DOMAIN + "/" + SITE["logo"])):
        if v:
            org[k] = v
    ref = {"@id": org["@id"]}
    web = {"@type": "WebPage", "@id": url(page, lang) + "#page", "url": url(page, lang),
           "name": p["title"][i], "description": p["description"][i], "inLanguage": lang,
           "isPartOf": {"@id": DOMAIN + "/#website"}}
    graph = [org, {"@type": "WebSite", "@id": DOMAIN + "/#website", "name": SITE["name"], "url": DOMAIN + "/",
                   "inLanguage": list(LANGS), "publisher": ref}, web]
    if p["type"] in ("service", "industry"):
        graph.append({"@type": "Service", "name": p["short"][i], "description": p["description"][i],
                      "serviceType": "Private label and contract manufacturing" if p["type"] == "industry" else PAGES[page]["short"][0],
                      "url": url(page, lang), "provider": ref})
    if p["type"] != "home":
        trail = [("index.html", None)]
        if p["type"] == "product":
            trail.append(("ready-products.html", None))
        if p["type"] == "article":
            trail.append(("blog.html", None))
        trail.append((page, None))
        graph.append({"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": n + 1, "name": PAGES[f]["short"][i], "item": url(f, lang)}
            for n, (f, _) in enumerate(trail)]})
    return {"@context": "https://schema.org", "@graph": graph}


def head(page, lang):
    i, p = LANGS.index(lang), PAGES[page]
    t, d = esc(p["title"][i]), esc(p["description"][i])
    out = [f"<title>{t}</title>", f'<meta name="description" content="{d}">']
    if p.get("hide") or not DOMAIN:
        out.append('<meta name="robots" content="noindex">')
    else:
        out.append('<meta name="robots" content="max-image-preview:large">')
    if DOMAIN:
        if not p.get("hide"):
            out.append(f'<link rel="canonical" href="{url(page, lang)}">')
            out += [f'<link rel="alternate" hreflang="{h}" href="{url(page, l)}">'
                    for h, l in (("en", "en"), ("ar", "ar"), ("x-default", "en"))]
        pic = f"{DOMAIN}/share/{page[:-5]}.jpg"
        out += [f'<meta property="og:{k}" content="{esc(v)}">' for k, v in (
            ("site_name", SITE["name"]), ("type", "article" if p["type"] == "article" else "website"),
            ("title", p["title"][i]), ("description", p["description"][i]), ("url", url(page, lang)),
            ("locale", ("en_US", "ar_EG")[i]), ("locale:alternate", ("ar_EG", "en_US")[i]),
            ("image", pic), ("image:width", "1200"), ("image:height", "630"), ("image:alt", p["short"][i]))]
        out.append('<meta name="twitter:card" content="summary_large_image">')
        if not p.get("hide"):
            out.append('<script type="application/ld+json">'
                       + json.dumps(structured(page, lang), ensure_ascii=False).replace("</", "<\\/") + "</script>")
        if page == "index.html":
            for n, k in (("google-site-verification", "google_verification"), ("msvalidate.01", "bing_verification")):
                if SITE[k]:
                    out.append(f'<meta name="{n}" content="{esc(SITE[k])}">')
    return "\n".join(out)


# ---------------------------------------------------------------- pages

def root_paths(s, files):
    """"img/a.webp" becomes "/img/a.webp", so the same file works from / and from /ar/."""
    s = re.sub(r"""(["'`(\s,=]|&quot;)(?=(?:%s)/[\w$'"`])""" % "|".join(FOLDERS), r"\1/", s)
    return re.sub(r"""(["'` ])(?=(?:%s)["'`?\s])""" % "|".join(re.escape(f) for f in files), r"\1/", s)


def compose(page, lang, files):
    s = read(source(page))
    if page == "index.html":  # the preview wraps this page and leaves its head tags in the body
        a, b = s.index("<body>"), s.index("<header")
        top = s[a + 6:b]
        cut = top.rindex("</style>") + 8
        s = s[:a].replace("</head>", "") + top[:cut] + "\n</head>\n<body>" + top[cut:] + s[b:]
        s = re.sub(r'<meta name="?claude:[^>]*>\n?', "", s)
    s = re.sub(r"<title>.*?</title>\n?", "", s, count=1, flags=re.S)
    s = re.sub(r'<meta name="description"[^>]*>\n?', "", s, count=1)
    other = "ar" if lang == "en" else "en"
    keep = lambda m: "" if f'data-lang="{other}"' in m[0] else m[0].replace(PLACEHOLDER, DOMAIN)
    s = re.sub(r'<script type="application/ld\+json".*?</script>\n?', keep if DOMAIN else "", s, flags=re.S)
    s = one_language(s, other)
    h = head(page, lang)
    s = re.sub(r"(<meta charset=[^>]*>)", lambda m: m[1] + "\n" + h, s, count=1, flags=re.I)
    attrs = f' lang="{lang}" dir="{"rtl" if lang == "ar" else "ltr"}"'
    if not PAGES[page].get("own_language"):
        attrs += f' data-other="{path(page, other)}"'
    if PAGES[page].get("ready"):
        attrs += f' data-type="{PAGES[page]["ready"]}"'
    s = re.sub(r"<html[^>]*>", f"<html{attrs}>", s, count=1)
    s = re.sub(r'<img((?:(?!\bsrc=)[^>])*?)data-ph="(img/[^"]+)"', r'<img\1src="\2" data-later', s)
    # photos that waited for photos.js now wait for the reader to scroll near them
    s = re.sub(r'<img(?=[^>]*\bdata-later\b)(?![^>]*\bloading=)', '<img loading="lazy"', s).replace(" data-later", "")
    s = re.sub(r'(<script[^>]*?) data-pack="[^"]*"', r"\1", s)
    if PAGES[page].get("ready"):
        s = ready_top(s, page)
    if PAGES[page].get("reserve"):  # keep the footer still while a script fills the page
        s = s.replace("</head>", f'<style>{PAGES[page]["reserve"]}{{min-height:100vh}}</style>\n</head>', 1)
    return root_paths(s, files)


def one_language(s, other):
    """Blog pages hold both languages in one file: drop every element marked data-l="<other>"."""
    while m := re.search(rf'<([a-z][a-z0-9]*)\b[^>]*\bdata-l="{other}"[^>]*>', s):
        depth, end = 0, None
        for t in re.finditer(rf"<(/?){m[1]}\b[^>]*>", s[m.start():]):
            depth += -1 if t[1] else 1
            if not depth:
                end = m.start() + t.end()
                break
        assert end, "a data-l element is never closed"
        s = s[:m.start()] + s[end:]
    return s


def ready_top(s, page):
    """The name and photo that rp-type.js would add, already in the page."""
    data = json.loads(re.search(r"window\.RP_DATA=(\{.*?\});?\s*$", read("rp-data.js"), re.S)[1])
    d = next(x for x in data["doors"] if x["s"] == PAGES[page]["ready"])
    for a, b in (('<h1 id="th"></h1>', f'<h1 id="th">{esc(d["n"])}</h1>'),
                 ('<p class="lead" id="tlead"></p>', f'<p class="lead" id="tlead">{esc(d["i"])}</p>'),
                 ('<figure id="tfig"></figure>', f'<figure id="tfig"><img src="img/rp/{d["c"]}.webp" alt="{esc(d["n"])}"></figure>')):
        assert a in s, "ready-type.html changed, update ready_top in tools/seo/build.py"
        s = s.replace(a, b)
    return s


def home_links(s, lang):
    """Links to index.html become / or /ar/. Last step: the Arabic words are looked up with their links."""
    return re.sub(r'href="index\.html(?=["#])', f'href="{path("index.html", lang)}', s)


def script(name, files):
    s = read(name) if name != "photos.js" else open(os.path.join(HERE, "photos-live.js"), encoding="utf-8").read()
    ready = {p["ready"]: f for f, p in PAGES.items() if p.get("ready")}
    if name == "rp-data.js":
        s += ("\nwindow.RP_LINK=function(s){var m=%s;return m[s]||\"ready-type.html?t=\"+s};" % json.dumps(ready))
    if name in ("rp-page.js", "rp-type.js"):
        s, n = re.subn(r"ready-type\.html\?t='\+(\w)\.s\+'", r"'+RP_LINK(\1.s)+'", s)
        assert n, name + ": links to ready-type.html changed, update tools/seo/build.py"
    if name == "photos.js":
        return s
    return root_paths(s, files) if name.endswith(".js") else s


def arabic(jobs, out):
    with tempfile.NamedTemporaryFile("w", suffix=".json", encoding="utf-8") as f:
        json.dump(jobs, f)
        f.flush()
        r = subprocess.run(["node", os.path.join(HERE, "arabic.js"), out, f.name], stdout=subprocess.PIPE, text=True, check=True)
    return json.loads(r.stdout)


# ---------------------------------------------------------------- the rest

def changed(page):
    d = subprocess.run(["git", "log", "-1", "--format=%cs", "--", source(page)], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    return d or datetime.date.today().isoformat()


def sitemap():
    rows = []
    for page, p in PAGES.items():
        if p.get("hide"):
            continue
        alt = "".join(f'<xhtml:link rel="alternate" hreflang="{h}" href="{url(page, l)}"/>'
                      for h, l in (("en", "en"), ("ar", "ar"), ("x-default", "en")))
        rows += [f"<url><loc>{url(page, l)}</loc><lastmod>{changed(page)}</lastmod>{alt}</url>" for l in LANGS]
    return ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
            'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + "\n".join(rows) + "\n</urlset>\n")


def picture(page, out):
    from PIL import Image, ImageOps
    im = ImageOps.exif_transpose(Image.open(os.path.join(ROOT, share_image(page))))
    if im.mode != "RGB":
        im = im.convert("RGBA")
        back = Image.new("RGB", im.size, "#ffffff")
        back.paste(im, mask=im.getchannel("A"))
        im = back
    ImageOps.fit(im, (1200, 630), centering=(.5, .4)).save(os.path.join(out, "share", page[:-5] + ".jpg"), quality=82)


NOT_FOUND = """<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page not found | Productory</title><meta name="robots" content="noindex">
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:14px;padding:24px;text-align:center;font:17px/1.6 "Plus Jakarta Sans",Cairo,system-ui,sans-serif;color:#14142B;background:#fff}h1{margin:0;font-size:32px}p{margin:0}a{color:inherit;font-weight:700}</style></head>
<body><h1>This page is not here</h1><p><a href="/">Go to the Productory home page</a></p>
<p lang="ar" dir="rtl">هذه الصفحة غير موجودة. <a href="/ar/">الصفحة الرئيسية</a></p></body></html>
"""


def build(out):
    if os.path.exists(out):
        sys.exit(out + " already exists; give a new folder")
    tracked = [f for f in subprocess.run(["git", "ls-files", "-z"], cwd=ROOT, capture_output=True, text=True).stdout.split("\0") if f]
    files = [f for f in tracked if "/" not in f and f.endswith((".js", ".css"))]
    for d in ("ar", "share"):
        os.makedirs(os.path.join(out, d))
    for f in tracked:
        if f.split("/")[0] in ("img", "gfx", "lib"):
            os.makedirs(os.path.dirname(os.path.join(out, f)), exist_ok=True)
            if f.endswith(".js") and f.startswith("gfx/"):
                open(os.path.join(out, f), "w", encoding="utf-8").write(root_paths(read(f), files))
            else:
                shutil.copyfile(os.path.join(ROOT, f), os.path.join(out, f))
    for f in files:
        open(os.path.join(out, f), "w", encoding="utf-8").write(script(f, files))
    jobs = {}
    for page, p in PAGES.items():
        open(os.path.join(out, page), "w", encoding="utf-8").write(home_links(compose(page, "en", files), "en"))
        s = compose(page, "ar", files)
        if p.get("own_language"):
            open(os.path.join(out, "ar", page), "w", encoding="utf-8").write(s)
        else:
            jobs[page] = s
        picture(page, out)
    left = arabic(jobs, out)
    for page in jobs:
        f = os.path.join(out, "ar", page)
        s = open(f, encoding="utf-8").read()
        open(f, "w", encoding="utf-8").write(home_links(s, "ar"))
    open(os.path.join(out, "404.html"), "w", encoding="utf-8").write(NOT_FOUND)
    if DOMAIN:
        robots = f"User-agent: *\nAllow: /\n\nSitemap: {DOMAIN}/sitemap.xml\n"
        open(os.path.join(out, "sitemap.xml"), "w", encoding="utf-8").write(sitemap())
    else:
        robots = "User-agent: *\nDisallow: /\n"
    open(os.path.join(out, "robots.txt"), "w").write(robots)
    for page, words in left.items():
        if words:
            print(f"still English in /ar/{page}: {words[:6]}")
    print(f"{len(PAGES)} pages in 2 languages written to {out}" + ("" if DOMAIN else " (no domain yet: hidden from search engines)"))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--out")
    ap.add_argument("--domain", help="try another address without editing site.json")
    a = ap.parse_args()
    if a.domain:
        DOMAIN = a.domain.rstrip("/")
    problems = check()
    if COMING:
        print("not built yet, left out: " + ", ".join(COMING))
    print("\n".join(problems) or "all pages pass the checks")
    if a.out:
        build(os.path.abspath(a.out))
    elif problems:
        sys.exit(1)
