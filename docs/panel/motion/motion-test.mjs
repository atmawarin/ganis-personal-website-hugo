// Headless check of the site motion. Usage: node motion-test.mjs <outdir>
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";

const OUT = process.argv[2];
mkdirSync(OUT, { recursive: true });
const BASE = "http://localhost:1316";
const PORT = Number(process.env.CDP_PORT || 9337);
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", [
  "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${OUT}/profile`,
  "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "about:blank",
], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let ws, id = 0;
const pending = new Map();
const logs = [];
async function connect() {
  for (let t = 0; t < 50; t++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((p) => p.type === "page");
      if (page) { ws = new WebSocket(page.webSocketDebuggerUrl); break; }
    } catch {}
    await sleep(200);
  }
  await new Promise((r) => ws.addEventListener("open", r));
  ws.addEventListener("message", (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
    if (msg.method === "Runtime.exceptionThrown") logs.push("EXCEPTION " + JSON.stringify(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text));
    if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") logs.push("console.error " + msg.params.args.map((a) => a.value).join(" "));
  });
}
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) return { error: r.result.exceptionDetails.exception?.description };
  return r.result?.result?.value;
};
const shot = async (name) => {
  const r = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(r.result.data, "base64"));
};
const viewport = (w, h, mobile = false) => send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile });
const go = async (path) => { await send("Page.navigate", { url: BASE + path }); await sleep(150); };

const ARRIVE = ".block__h, .featured__card, .specimen-row, .truths__list li, .spine, .now, .home-letters > *";
const LOADED = ".titlepage__slug span, .namesetter, .frontispiece img, .frontispiece figcaption, .titlepage__caption, .proof, .title-block__h, .title-block__dek, .filters";
const AUDIT = `
  const A = ${JSON.stringify(ARRIVE)};
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const H = document.documentElement.scrollHeight;
  for (let y = 0; y <= H; y += 250) { scrollTo(0, y); await sleep(90); }
  await sleep(2200);
  const els = [...document.querySelectorAll(A)].filter(e => e.offsetParent !== null || e.matches('.frontispiece'));
  const vis = els.filter(e => getComputedStyle(e).display !== 'none');
  const r = {
    motion: document.documentElement.className,
    total: vis.length,
    notIn: vis.filter(e => !e.classList.contains('is-in')).map(e => e.className),
    faint: vis.filter(e => parseFloat(getComputedStyle(e).opacity) < 0.99).map(e => e.className),
    shifted: vis.filter(e => !/^(none|(0(px|%)? ?)+)$/.test(getComputedStyle(e).translate)).map(e => e.className + ' ' + getComputedStyle(e).translate),
    rulesUndrawn: [...document.querySelectorAll('.block__h')].map(h => getComputedStyle(h,'::after').transform).filter(t => t !== 'none' && t !== 'matrix(1, 0, 0, 1, 0, 0)'),
    rowsUndrawn: [...document.querySelectorAll('.specimen-row')].filter(r => r.getClientRects().length).map(r => getComputedStyle(r,'::after').transform).filter(t => t !== 'none' && t !== 'matrix(1, 0, 0, 1, 0, 0)').length,
    rowTextFaint: [...document.querySelectorAll('.specimen-row > a > *')].filter(e => e.getClientRects().length && parseFloat(getComputedStyle(e).opacity) < 0.99).length,
    spinesClipped: [...document.querySelectorAll('.spine')].map(s => getComputedStyle(s).clipPath).filter(c => !['none','inset(0px)'].includes(c)),
    loadedNotSettled: [...document.querySelectorAll(${JSON.stringify(LOADED)})].filter(e => e.getClientRects().length && (parseFloat(getComputedStyle(e).opacity) < 0.99 || !/^(none|(0(px|%)? ?)+)$/.test(getComputedStyle(e).translate) || (getComputedStyle(e).clipPath.startsWith('inset(100%')))).map(e => (e.className || e.tagName) + ' op=' + getComputedStyle(e).opacity + ' tr=' + getComputedStyle(e).translate + ' anims=' + e.getAnimations().map(a => (a.animationName || 'waapi') + ':' + a.playState).join(',')),
    hiddenText: [...document.querySelectorAll('.block__h > *')].filter(e => parseFloat(getComputedStyle(e).opacity) < 0.99 || !/^(none|(0(px|%)? ?)+)$/.test(getComputedStyle(e).translate)).map(e => e.className || e.tagName),
    rolls: document.querySelectorAll('.roll').length,
    overflowX: document.documentElement.scrollWidth > innerWidth,
  };
  scrollTo(0, 0);
  return r;`;

const report = {};
try {
  await connect();
  await send("Page.enable"); await send("Runtime.enable");

  // 1. home, desktop: load frames, then full scroll audit
  await viewport(1280, 800);
  await go("/");
  await sleep(250); await shot("home-0250ms");
  await sleep(450); await shot("home-0700ms");
  await sleep(1600); await shot("home-settled");
  report.homeDesktop = await evaluate(AUDIT);

  // section head mid-draw: scroll to Start here and catch it
  await go("/"); await sleep(1500);
  await evaluate(`document.querySelectorAll('.block__h')[2].scrollIntoView({block:'center'}); return 1`);
  await sleep(450); await shot("rule-drawing");
  await evaluate(`document.querySelector('.spines').scrollIntoView({block:'center'}); return 1`);
  await sleep(450); await shot("spines-growing");
  await sleep(1500); await shot("spines-settled");

  // 2. name switcher: normal presses, then a burst of fast presses
  await go("/"); await sleep(2000);
  report.switcher = await evaluate(`
    const s = document.querySelector('.namesetter'), cap = document.getElementById('namesetter-caption');
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const states = [];
    s.click(); await sleep(120);
    states.push({ midDrop: getComputedStyle(s).transform });
    await sleep(1000);
    states.push({ after1: getComputedStyle(s).transform, face: s.style.fontFamily, cap: cap.textContent.slice(0, 40) });
    for (let k = 0; k < 12; k++) { s.click(); await sleep(40); }
    await sleep(1200);
    const fitOk = s.scrollWidth <= s.parentElement.clientWidth + 1;
    states.push({ afterBurst: getComputedStyle(s).transform, anims: s.getAnimations().length, face: s.style.fontFamily, cap: cap.textContent.slice(0, 50), fitOk });
    return states;`);
  await shot("switcher-after-burst");
  // catch a drop/rise frame
  await evaluate(`document.querySelector('.namesetter').click(); return 1`);
  await sleep(330); await shot("switcher-rising");

  // 3. hover roll on nav
  await go("/"); await sleep(1500);
  const box = await evaluate(`const r = document.querySelector('.masthead__nav a').getBoundingClientRect(); return {x: r.x + r.width/2, y: r.y + r.height/2}`);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: box.x, y: box.y });
  await sleep(150); await shot("hover-roll-mid");
  await sleep(500);
  report.hover = await evaluate(`return getComputedStyle(document.querySelector('.masthead__nav a .roll > span')).transform`);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 5, y: 400 });

  // 4. essay index and an index page title
  await go("/articles/"); await sleep(300); await shot("articles-0300ms");
  report.articles = await evaluate(AUDIT);
  await sleep(300); await shot("articles-settled");
  report.titleGap = await evaluate(`const h=document.querySelector(".title-block__h"), d=document.querySelector(".title-block__dek"); const hb=h.getBoundingClientRect(); return { h1Bottom: hb.bottom, dekTop: d.getBoundingClientRect().top, fs: parseFloat(getComputedStyle(h).fontSize), clipBottom: hb.bottom + 0.35*parseFloat(getComputedStyle(h).fontSize) }`);
  await go("/running/"); report.running = await evaluate(AUDIT);
  await go("/reading/"); report.reading = await evaluate(AUDIT);
  await go("/about/"); report.about = await evaluate(AUDIT);

  // hash jump into a rising block must not land short
  await go("/#email-home"); await sleep(2500);
  report.hashJump = await evaluate(`const r=document.getElementById("email-home").getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), vh: innerHeight }`);
  report.preload = await evaluate(`return [...document.querySelectorAll('link[rel=preload]')].map(l=>l.href)`);

  // dark mode: settled page and the roll's red copy mid-hover
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "dark" }] });
  await go("/"); await sleep(1800); await shot("dark-settled");
  const dbox = await evaluate(`const r = document.querySelectorAll('.masthead__nav a')[1].getBoundingClientRect(); return {x: r.x + r.width/2, y: r.y + r.height/2}`);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: dbox.x, y: dbox.y });
  await sleep(160); await shot("dark-hover-mid"); await sleep(500); await shot("dark-hover-end");
  report.dark = await evaluate(`const s=document.querySelectorAll('.masthead__nav a .roll > span')[1]; return { shadow: getComputedStyle(s).textShadow, red: getComputedStyle(document.documentElement).getPropertyValue('--red') }`);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 5, y: 400 });
  await send("Emulation.setEmulatedMedia", { features: [] });

  // 5. phone
  await viewport(375, 812, true);
  await go("/"); await sleep(300); await shot("phone-0300ms");
  report.phone = await evaluate(AUDIT);
  await shot("phone-settled");

  // throttled phone: 4x CPU, slow network; above the fold must still settle
  await send("Network.enable");
  await send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 90000 });
  await go("/"); await sleep(600); await shot("throttled-0600ms"); await sleep(2400); await shot("throttled-3000ms");
  report.throttled = await evaluate(AUDIT);
  await send("Emulation.setCPUThrottlingRate", { rate: 1 });
  await send("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });

  // 6. reduced motion: no class, everything visible at once
  await viewport(1280, 800);
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await go("/"); await sleep(400);
  report.reduced = await evaluate(`const A=${JSON.stringify(ARRIVE)}; return { motion: document.documentElement.className, faint: [...document.querySelectorAll(A)].filter(e => parseFloat(getComputedStyle(e).opacity) < 0.99).length }`);
  await send("Emulation.setEmulatedMedia", { features: [] });

  // 7. failsafe: global.js blocked, motion must switch itself off
  await send("Network.enable");
  await send("Network.setBlockedURLs", { urls: ["*global*.js"] });
  await go("/"); await sleep(500);
  report.failsafeEarly = await evaluate(`await new Promise(r=>setTimeout(r,700)); const n=document.querySelector(".namesetter"), i=document.querySelector(".frontispiece img"); return { cls: document.documentElement.className, nameTranslate: getComputedStyle(n).translate, nameOpacity: getComputedStyle(n).opacity, imgClip: getComputedStyle(i).clipPath }`);
  await sleep(3200);
  report.failsafe = await evaluate(`const A=${JSON.stringify(ARRIVE)}; return { motion: document.documentElement.className, faint: [...document.querySelectorAll(A)].filter(e => parseFloat(getComputedStyle(e).opacity) < 0.99).length, nameShift: getComputedStyle(document.querySelector('.namesetter')).translate }`);
  await shot("failsafe");
  await go("/articles/"); await sleep(900);
  report.failsafeArticles = await evaluate(`const h=document.querySelector(".title-block__h"); return { cls: document.documentElement.className, clip: getComputedStyle(h).clipPath, translate: getComputedStyle(h).translate }`);
  await send("Network.setBlockedURLs", { urls: [] });
} catch (e) {
  report.crash = String(e.stack || e);
} finally {
  report.logs = logs;
  writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2));
  chrome.kill();
  console.log(JSON.stringify(report, null, 2));
  process.exit(0);
}
