/* Used by build.py: turns the words of each page into Arabic once, with the site's own i18n.js, and
   saves the finished page.   node arabic.js <site folder> <jobs.json>   prints words left in English */
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const [out, jobsFile] = process.argv.slice(2);
const jobs = JSON.parse(fs.readFileSync(jobsFile, "utf8"));
/* Arabic that a page keeps in its own scripts: Object.assign(window.PT_AR=…,{…}) */
function words(html) {
  let out = "";
  for (const m of html.matchAll(/Object\.assign\(window\.PT_AR=window\.PT_AR\|\|\{\},\{/g)) {
    let i = m.index + m[0].length, depth = 1, quote = "";
    for (; depth && i < html.length; i++) {
      const c = html[i];
      if (quote) { if (c === "\\") i++; else if (c === quote) quote = ""; }
      else if (c === '"' || c === "'" || c === "`") quote = c;
      else if (c === "{") depth++;
      else if (c === "}") depth--;
    }
    out += html.slice(m.index, i) + ");\n";
  }
  return out && `<script data-words>${out}</script>`;
}
const HOLD = /<script\b(?![^>]*\b(?:i18n|rp-data)\.js)[^>]*>[\s\S]*?<\/script>/gi;

(async () => {
  const pages = {}, left = {};
  const srv = http.createServer((q, r) => {
    const p = decodeURIComponent(q.url.split("?")[0]), f = path.join(out, p);
    if (pages[p]) { r.setHeader("content-type", "text/html; charset=utf-8"); return r.end(pages[p]); }
    if (p.endsWith(".js") && fs.existsSync(f)) { r.setHeader("content-type", "text/javascript; charset=utf-8"); return r.end(fs.readFileSync(f)); }
    r.statusCode = 404; r.end();
  });
  await new Promise(ok => srv.listen(0, "127.0.0.1", ok));
  const base = "http://127.0.0.1:" + srv.address().port, br = await chromium.launch();
  for (const [page, html] of Object.entries(jobs)) {
    /* the page's other scripts wait outside while its words are translated */
    const held = [];
    pages["/ar/" + page] = html.replace(HOLD, m => `<script type="text/held">${held.push(m) - 1}</script>`)
      .replace(/<script[^>]*\bi18n\.js[^>]*><\/script>/, m => m + words(html));
    const tab = await br.newPage();
    await tab.route("**/*", r => r.request().url().startsWith(base) ? r.continue() : r.abort());
    await tab.goto(`${base}/ar/${page}`, { waitUntil: "load" });
    await tab.waitForFunction(() => window.PT_lang && PT_lang() === "ar", null, { timeout: 30000 });
    left[page] = await tab.evaluate(() => PT_missing().filter(t => !/[\u0600-\u06ff]/.test(t)));
    /* what i18n.js added while running is not part of the page */
    const done = await tab.evaluate(() => {
      document.querySelector("script[data-words]")?.remove();
      document.querySelectorAll("head script[src]").forEach(s => { if (/^ar(-|\.js)|\/ar(-\w+)?\.js|-ar\.js/.test(s.getAttribute("src"))) s.remove(); });
      document.querySelectorAll("head style").forEach(s => { if (s.textContent.startsWith("html.pt-wait")) s.remove(); });
      return "<!doctype html>\n" + document.documentElement.outerHTML;
    });
    await tab.close();
    fs.writeFileSync(path.join(out, "ar", page), done.replace(/<script type="text\/held">(\d+)<\/script>/g, (_, n) => held[+n]));
  }
  await br.close(); srv.close();
  console.log(JSON.stringify(left));
})().catch(e => { console.error(e); process.exit(1); });
