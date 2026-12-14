// ممیزی کنتراست متن (WCAG 2.x) روی HTMLهای میانی آخرین render
// اجرا: node tools/contrast.mjs   (بلافاصله پس از render؛ به پوشهٔ .build نیاز دارد)
// روش: متن هر برگ شفاف می‌شود، از برگ تصویر گرفته می‌شود و رنگ پس‌زمینهٔ واقعیِ زیر هر متن
// (شامل لایه‌ها، شبه‌عناصر و گرادیان‌ها) با نمونه‌برداری پیکسلی خوانده می‌شود؛ سپس نسبت کنتراست
// با رنگ متن (با احتساب opacity) محاسبه می‌گردد. آستانه: ۴٫۵:۱ متن عادی و ۳:۱ متن بزرگ.
// در این سندباکس: AWS_LAMBDA_JS_RUNTIME=nodejs22.x را پیش از اجرا تنظیم کنید.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import { PNG } from 'pngjs';
import { OUT } from '../src/core.mjs';

const BUILD = path.join(OUT, '.build');
if (!fs.existsSync(BUILD)) { console.error('پوشهٔ .build پیدا نشد؛ ابتدا node src/render.mjs را اجرا کنید.'); process.exit(1); }

const MIME = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  const f = path.join(OUT, path.normalize(u));
  if (!f.startsWith(OUT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('404'); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const port = srv.address().port;

const files = [];
for (const d of fs.readdirSync(BUILD).sort()) {
  const dp = path.join(BUILD, d);
  if (fs.statSync(dp).isDirectory()) for (const f of fs.readdirSync(dp).sort()) if (f.endsWith('.html')) files.push(`${d}/${f}`);
  else if (d.endsWith('.html')) files.push(d);
}

const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
const hex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

const browser = await puppeteer.launch({ args: [...chromium.args, '--no-sandbox', '--disable-setuid-sandbox'], executablePath: await chromium.executablePath(), headless: true });
const page = await browser.newPage();
const ready = () => page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => (i.complete ? i.decode().catch(() => {}) : new Promise((r) => { i.onload = i.onerror = r; })))); });
const DSF = 2; // تصویربرداری در مقیاس ۲ (در مقیاس ۱ برخی برگ‌ها در headless shell ناقص رسم می‌شوند)
const agg = new Map();
let total = 0, pass = 0;

for (const f of files) {
  const url = `http://127.0.0.1:${port}/.build/${f}`;
  await page.goto(url, { waitUntil: 'networkidle0' });
  await ready();
  const dim = await page.evaluate(() => {
    const pgs = [...document.querySelectorAll('.pg')];
    if (pgs.length) { const rs = pgs.map((p) => p.getBoundingClientRect()); return { w: Math.ceil(Math.max(...rs.map((r) => r.width))), h: Math.ceil(rs.reduce((s, r) => s + r.height, 0)) }; }
    const es = document.querySelector('.es') || document.body; const r = es.getBoundingClientRect();
    return { w: Math.ceil(r.width), h: Math.ceil(r.height) };
  });
  await page.setViewport({ width: dim.w, height: dim.h, deviceScaleFactor: DSF });
  await page.goto(url, { waitUntil: 'networkidle0' });
  await ready();
  const hasSheets = await page.evaluate(() => document.querySelectorAll('.sheet').length);
  const n = hasSheets || (await page.evaluate(() => (document.querySelector('.es') ? 1 : 0)));
  for (let si = 0; si < n; si++) {
    const items = await page.evaluate((si) => {
      const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(',').map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
      const sheets = [...document.querySelectorAll('.sheet')];
      const root = sheets.length ? sheets[si] : document.querySelector('.es');
      if (!root) return null;
      const rr = root.getBoundingClientRect(); const out = [];
      for (const el of root.querySelectorAll('*')) {
        if (el.closest('svg')) continue;
        let txt = ''; for (const nd of el.childNodes) if (nd.nodeType === 3) txt += nd.textContent;
        txt = txt.replace(/\s+/g, ' ').trim(); if (!txt) continue;
        const cs = getComputedStyle(el); const fg = parse(cs.color);
        if (!fg || fg.a === 0 || cs.visibility === 'hidden') continue;
        const rng = document.createRange(); rng.selectNodeContents(el);
        const rects = [...rng.getClientRects()].filter((r) => r.width > 1 && r.height > 1); if (!rects.length) continue;
        let op = 1; for (let e = el; e && e !== document.documentElement; e = e.parentElement) op *= parseFloat(getComputedStyle(e).opacity);
        const fs = parseFloat(cs.fontSize), fw = parseInt(cs.fontWeight) || 400;
        const cls = (el.getAttribute('class') || '').split(/\s+/).filter(Boolean).slice(0, 3).join('.');
        out.push({ txt: txt.slice(0, 40), fg, op, large: fs >= 24 || (fs >= 18.66 && fw >= 700), fs: +fs.toFixed(1), fw, cls, tag: el.tagName.toLowerCase(),
          rects: rects.slice(0, 8).map((r) => ({ x: r.left - rr.left, y: r.top - rr.top, w: r.width, h: r.height })) });
      }
      return out;
    }, si);
    if (!items) continue;
    await page.addStyleTag({ content: 'html body *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}' });
    const el = await page.$(hasSheets ? `#sheet-${si}` : '.es');
    const png = PNG.sync.read(await el.screenshot({ type: 'png' }));
    const W = png.width, H = png.height, D = png.data;
    const at = (x, y) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return null; const i = (y * W + x) * 4; return [D[i], D[i + 1], D[i + 2]]; };
    for (const it of items) {
      const cnt = new Map();
      for (const r of it.rects) for (let i = 1; i <= 9; i++) for (let j = 1; j <= 3; j++) {
        const c = at((r.x + (r.w * i) / 10) * DSF, (r.y + (r.h * j) / 4) * DSF); if (!c) continue;
        const k = c.join(','); cnt.set(k, (cnt.get(k) || 0) + 1);
      }
      if (!cnt.size) continue;
      const bg = [...cnt.entries()].sort((a, b) => b[1] - a[1])[0][0].split(',').map(Number);
      const a = it.fg.a * it.op; const fg = [0, 1, 2].map((i) => it.fg[['r', 'g', 'b'][i]] * a + bg[i] * (1 - a));
      const r = ratio(fg, bg); const need = it.large ? 3 : 4.5; total++;
      if (r >= need) { pass++; continue; }
      const k = `${hex(fg)}|${hex(bg)}|${r.toFixed(2)}|${it.cls}|${need}`;
      const cur = agg.get(k) || { ...it, fg: hex(fg), bg: hex(bg), r: +r.toFixed(2), need, n: 0, files: new Set(), samples: new Set() };
      cur.n++; cur.files.add(f); cur.samples.add(it.txt); agg.set(k, cur);
    }
  }
}

const rows = [...agg.values()].sort((a, b) => b.n - a.n);
console.log(`files: ${files.length}, text elements: ${total}, passing: ${pass}, failing: ${total - pass}, distinct failures: ${rows.length}`);
for (const x of rows) console.log(`${String(x.n).padStart(4)}  ${x.fg} on ${x.bg}  ratio ${x.r} (need ${x.need})  ${x.fs}px/${x.fw}  ${x.tag}.${x.cls}  files: ${[...x.files].slice(0, 6).join(', ')}${x.files.size > 6 ? ' …' : ''}  «${[...x.samples][0]}»`);
console.log('problems:', rows.length);
await browser.close();
srv.close();
process.exit(rows.length ? 1 : 0);
