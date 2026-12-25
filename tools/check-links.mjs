// Checks every internal link, image and #anchor in the built site. No dependencies: node tools/check-links.mjs public
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
const root = process.argv[2] || "public";
const HOST = /^https?:\/\/(?:www\.)?(?:ganisatmawarin\.com|localhost:\d+)/;
const SKIP = /^\/running\/log(\/|$)/; // proxied to another site by netlify.toml
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const pages = walk(root).filter((p) => p.endsWith(".html"));
const dec = (s) => s.replace(/&amp;/g, "&").replace(/&#34;|&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#43;/g, "+");
const ids = new Map();
const idsOf = (p) => { if (!ids.has(p)) ids.set(p, new Set([...readFileSync(p, "utf8").matchAll(/\sid=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map((m) => dec(m[1] ?? m[2] ?? m[3])))); return ids.get(p); };
const bad = new Set(); let n = 0;
for (const page of pages) {
  const html = readFileSync(page, "utf8").replace(/<script\b[\s\S]*?<\/script>/g, "");
  for (const m of html.matchAll(/\s(?:href|src)=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
    let url = dec(m[1] ?? m[2] ?? m[3]).trim().replace(HOST, "");
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) continue;
    n++;
    const [path, hash] = url.split("#");
    const clean = decodeURI(path.split("?")[0]);
    if (SKIP.test(clean)) continue;
    let target = clean === "" ? page : clean.startsWith("/") ? join(root, clean) : join(dirname(page), clean);
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, "index.html");
    if (!existsSync(target)) { bad.add(`${page}: ${url}`); continue; }
    if (hash && hash !== "top" && target.endsWith(".html") && !idsOf(target).has(decodeURIComponent(hash))) bad.add(`${page}: ${url} (no such anchor)`);
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt(=|\s|>)/.test(m[0])) bad.add(`${page}: image without alt: ${m[0].slice(0, 90)}`);
}
if (bad.size) { console.error([...bad].join("\n")); console.error(`${bad.size} problems`); process.exit(1); }
console.log(`links ok: ${n} internal links in ${pages.length} pages`);
