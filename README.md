# Productory website

Productory designs, sources and manufactures products under your brand in Egypt, and ships them worldwide.

## Pages
- `index.html` — homepage: "What do you want to make?" hero, industries wall, brand preview, 6-step journey, client dashboard demo, Productory Hub teaser, 7 signature features, services, Why Egypt, quote form.
- `hub.html` — Productory Hub (market intelligence): trade globe, opportunity score, AI summary, top markets, trend, radar, tenders, Egypt Advantage Simulator.
- `i18n.js` — English / Arabic (RTL) toggle.

The pages open as they are (`index.html`), which is what the preview uses.

## Launch and SEO
`python3 tools/seo/build.py --out DIR` writes the website to put on the hosting: English at `/page.html`, Arabic at `/ar/page.html`, canonical and hreflang links, share previews, structured data, `sitemap.xml`, `robots.txt` and `404.html`. Put the web address in `tools/seo/site.json` first; titles and descriptions are in `tools/seo/pages.json` (every new page needs an entry). Without `--out` it only checks the pages.
All figures are illustrative sample data. Factory names are never shown.

## Before every update of the preview

`NODE_PATH=$(npm root -g) node tools/check/top.js` opens every page (English and Arabic, desktop and phone, alone and framed the way the preview frames it), scrolls, clicks and measures. It must say `0 wrong`: a page opens at its top, and only Back returns to the place the visitor left.
