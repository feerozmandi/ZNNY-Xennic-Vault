// بررسی خودکار چیدمان: امضای ایمیل، پشت بج، پاکت‌ها — روی HTMLهای میانی (.build) آخرین render
// اجرا: node tools/verify.mjs   (پس از render؛ در این سندباکس: AWS_LAMBDA_JS_RUNTIME=nodejs22.x)
// بررسی خودکار چیدمان: امضای ایمیل (شکستن نشانی)، پشت بج (سرریز نام شرکت)، پاکت (سرریز فرستنده)
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import { OUT } from '../src/core.mjs';
import { CONCEPTS } from '../src/index.mjs';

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
const browser = await puppeteer.launch({ args: [...chromium.args, '--no-sandbox', '--disable-setuid-sandbox'], executablePath: await chromium.executablePath(), headless: true });
const page = await browser.newPage();
let problems = 0;
const ready = () => page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => (i.complete ? i.decode().catch(() => {}) : new Promise((r) => { i.onload = i.onerror = r; })))); });
for (const c of CONCEPTS) {
  // امضای ایمیل
  await page.setViewport({ width: 640, height: 240, deviceScaleFactor: 1 });
  await page.goto(`http://127.0.0.1:${port}/.build/${c.slug}/13-email-signature.html`, { waitUntil: 'networkidle0' });
  await ready();
  const sig = await page.evaluate(() => {
    const rows = [...document.querySelectorAll('.es-rows > div')];
    const addr = rows[rows.length - 1];
    const cs = getComputedStyle(addr);
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.6;
    const r = addr.getBoundingClientRect();
    const inner = addr.lastElementChild ? addr.lastElementChild.getBoundingClientRect() : r;
    const es = document.querySelector('.es'); const g = document.querySelector('.es-greet');
    return { lines: Math.round(r.height / lh), h: r.height, lh, fs: cs.fontSize, right: r.right, innerRight: inner.right, innerLeft: inner.left, overflow: es.scrollHeight - es.clientHeight, greet: g ? g.textContent.trim() : '' };
  });
  const sigOk = sig.lines === 1 && sig.overflow <= 1 && sig.greet === 'با احترام،';
  if (!sigOk) problems++;
  console.log(`${c.slug} sig: lines=${sig.lines} h=${sig.h.toFixed(1)} lh=${sig.lh.toFixed(1)} fs=${sig.fs} overflow=${sig.overflow} greet=${sig.greet ? 'yes' : 'NO'} ${sigOk ? 'OK' : 'PROBLEM'}`);

  // پشت بج
  await page.setViewport({ width: 800, height: 800, deviceScaleFactor: 1 });
  await page.goto(`http://127.0.0.1:${port}/.build/${c.slug}/06-id-badge.html`, { waitUntil: 'networkidle0' });
  await ready();
  const badge = await page.evaluate(() => {
    const sheet = document.querySelector('#sheet-1 .badge-back') || document.querySelector('.badge-back');
    const co = sheet.querySelector('.co');
    const s = sheet.getBoundingClientRect(), r = co.getBoundingClientRect();
    const kids = [...sheet.children].map((k) => { const q = k.getBoundingClientRect(); return { cls: k.className, l: q.left - s.left, r: q.right - s.left, w: q.width }; });
    return { sw: s.width, coL: r.left - s.left, coR: r.right - s.left, coW: r.width, kids };
  });
  const badgeOk = badge.coL >= -0.5 && badge.coR <= badge.sw + 0.5;
  if (!badgeOk) problems++;
  console.log(`${c.slug} badge: sheet=${badge.sw.toFixed(1)} co=[${badge.coL.toFixed(1)}, ${badge.coR.toFixed(1)}] w=${badge.coW.toFixed(1)} ${badgeOk ? 'OK' : 'OVERFLOW'}`);
  const wide = badge.kids.filter((k) => k.l < -0.5 || k.r > badge.sw + 0.5);
  if (wide.length) { problems++; console.log('   overflowing children:', JSON.stringify(wide)); }

  // پاکت‌ها: بلوک فرستنده و متن روی نوار
  for (const [file, sel] of [['03-envelope-dl.html', '.env.dl'], ['04-envelope-a4.html', '.env.c4']]) {
    await page.goto(`http://127.0.0.1:${port}/.build/${c.slug}/${file}`, { waitUntil: 'networkidle0' });
    await ready();
    const env = await page.evaluate((sel) => {
      const e = document.querySelector(sel);
      const s = e.getBoundingClientRect();
      const snd = e.querySelector('.env-sender').getBoundingClientRect();
      const rec = e.querySelector('.env-rec').getBoundingClientRect();
      const lg = e.querySelector('.env-logo').getBoundingClientRect();
      const texts = [...e.querySelectorAll('svg text')].map((t) => { const q = t.getBoundingClientRect(); return { t: t.textContent, l: q.left - s.left, r: q.right - s.left }; });
      return { w: s.width, h: s.height, snd: [snd.left - s.left, snd.top - s.top, snd.right - s.left, snd.bottom - s.top], rec: [rec.left - s.left, rec.top - s.top, rec.right - s.left, rec.bottom - s.top], lg: [lg.left - s.left, lg.top - s.top, lg.right - s.left, lg.bottom - s.top], texts };
    }, sel);
    const inside = (b) => b[0] >= -0.5 && b[1] >= -0.5 && b[2] <= env.w + 0.5 && b[3] <= env.h + 0.5;
    const overlap = (a, b) => !(a[2] <= b[0] || b[2] <= a[0] || a[3] <= b[1] || b[3] <= a[1]);
    const ok = inside(env.snd) && inside(env.rec) && inside(env.lg) && !overlap(env.snd, env.rec) && !overlap(env.snd, env.lg) && env.texts.every((t) => t.l >= -0.5 && t.r <= env.w + 0.5);
    if (!ok) problems++;
    console.log(`${c.slug} ${file}: ${ok ? 'OK' : 'PROBLEM'} snd=[${env.snd.map((v) => v.toFixed(1))}] rec=[${env.rec.map((v) => v.toFixed(1))}] texts=${JSON.stringify(env.texts.map((t) => [t.t, +t.l.toFixed(1), +t.r.toFixed(1)]))}`);
  }
}
console.log('problems:', problems);
await browser.close();
srv.close();
