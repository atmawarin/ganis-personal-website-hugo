// Checks the hand-made data files against the content they point at. No dependencies: node tools/check-data.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
const read = (p) => readFileSync(p, "utf8");
const bad = [];
const need = (ok, msg) => { if (!ok) bad.push(msg); };
const essay = (s) => `content/articles/${s}.md`;
const unq = (s) => (s.startsWith('"') ? JSON.parse(s) : s);

// keyboards: 71 rows, 5 kept, as in the database and in the essay
const kb = read("data/keyboards.yaml").split(/^- /m).slice(1);
const f = (b, k) => (b.match(new RegExp(`^ *${k}: (.*)$`, "m")) || [])[1];
need(kb.length === 71, `keyboards: ${kb.length} rows, expected 71`);
need(kb.filter((b) => f(b, "kept") === "true").length === 5, "keyboards: expected 5 kept");
need(new Set(kb.map((b) => f(b, "slug"))).size === kb.length, "keyboards: duplicate slug");
for (const b of kb) {
  const s = f(b, "slug");
  need(f(b, "line")?.length > 10, `keyboards: ${s} has no sentence`);
  need((f(b, "photo") === "true") === existsSync(`static/images/articles/keyboards/71/${s}.webp`), `keyboards: photo of ${s}`);
}

// shelf: every book and essay exists, and `said` is word for word in that essay
let book = "";
for (const line of read("data/shelf.yaml").split("\n")) {
  const k = line.match(/^([\w-]+):$/);
  if (k) { book = k[1]; need(existsSync(`content/reading/${book}.md`), `shelf: no book ${book}`); continue; }
  const e = line.match(/essay: ([\w-]+)/), p = line.match(/page: \/([\w-]+)/), said = line.match(/said: ("(?:[^"\\]|\\.)*")/);
  if (e) need(existsSync(essay(e[1])), `shelf: no essay ${e[1]}`);
  if (said) { const src = e ? essay(e[1]) : `content/${p[1]}/_index.md`; need(existsSync(src) && read(src).includes(JSON.parse(said[1])), `shelf: ${book}: not word for word in ${src}`); }
}

// truths: every link starts exactly one line
const truths = read("data/home.yaml").split(/^truths:$/m)[1].split("\n").filter((l) => l.startsWith("  - ")).map((l) => (l.match(/^ {2}- (?:\{ t: )?("(?:[^"\\]|\\.)*")/) || [])[1]).map((s) => (s ? JSON.parse(s) : ""));
const starts = [...(read("data/true_links.yaml") + read("data/shelf.yaml")).matchAll(/(?:starts|truth): ("(?:[^"\\]|\\.)*")/g)].map((m) => JSON.parse(m[1]));
for (const s of starts) { const n = truths.filter((t) => t.startsWith(s)).length; need(n === 1, `truths: "${s}" matches ${n} lines`); }

// next essays: published, same language, and every published essay is somebody's next
const fm = (s) => read(essay(s));
const live = readdirSync("content/articles").filter((x) => x.endsWith(".md") && x !== "_index.md").map((x) => x.slice(0, -3)).filter((s) => !/^draft: true/m.test(fm(s)));
const lang = (s) => (fm(s).match(/^lang_code: "?(\w+)/m) || [])[1];
const next = Object.fromEntries(read("data/next.yaml").split("\n").filter((l) => /^[\w-]+: /.test(l)).map((l) => l.split(": ").map((x) => unq(x.trim()))));
for (const s of live) {
  need(next[s], `next: ${s} has no next essay`);
  if (next[s]) need(live.includes(next[s]) && lang(s) === lang(next[s]), `next: ${s} -> ${next[s]} is unpublished or in another language`);
  need(Object.values(next).includes(s), `next: nothing leads to ${s}`);
}

// every content file has a description
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : e.name.endsWith(".md") ? [`${d}/${e.name}`] : []));
for (const p of walk("content")) need(/^description: *\S/m.test(read(p).split("\n---")[0]), `no description: ${p}`);

if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log(`data ok: ${kb.length} keyboards, ${starts.length} truth links, ${live.length} essays in the loop`);
