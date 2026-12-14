// رندر ست اداری: HTML → PDF (برداری، آمادهٔ چاپ) و PNG (پیش‌نمایش)
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { PNG } from 'pngjs';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import { OUT, BUILD, BUILD_DIR, ROOT, C, FONT_LIST, pageShell, fontsCss, writeFileEnsured, LOGO } from './core.mjs';
import * as I from './items.mjs';
import { CONCEPTS, ITEMS } from './index.mjs';

const args = process.argv.slice(2);
const only = (args.find((a) => a.startsWith('--only=')) || '').replace('--only=', '').split(',').filter(Boolean);
const onlyItems = (args.find((a) => a.startsWith('--items=')) || '').replace('--items=', '').split(',').filter(Boolean);
const skipBoards = args.includes('--no-boards');

const MIME = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.css': 'text/css', '.pdf': 'application/pdf', '.jpg': 'image/jpeg', '.json': 'application/json' };

function startServer() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const u = decodeURIComponent(req.url.split('?')[0]);
      const f = path.join(OUT, path.normalize(u));
      if (!f.startsWith(OUT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('404'); return; }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(f).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve({ srv, port: srv.address().port }));
  });
}

function prepareAssets() {
  const src = path.join(ROOT, '02_PreLaunch/L1-BRD/attachments');
  const dst = path.join(OUT, 'assets/logos');
  fs.mkdirSync(dst, { recursive: true });
  if (fs.existsSync(src)) {
    fs.rmSync(path.join(dst, 'derived'), { recursive: true, force: true });
    fs.mkdirSync(path.join(dst, 'derived'), { recursive: true });
    for (const f of fs.readdirSync(src)) fs.copyFileSync(path.join(src, f), path.join(dst, f));
    // نسخهٔ تک‌رنگ (مرکب مهر) از لوگوی رسمی: هندسه و آلفا بدون تغییر، فقط رنگ یکنواخت.
    for (const [name, [r, g, b]] of [['mono-navy', [13, 27, 42]]]) {
      const png = PNG.sync.read(fs.readFileSync(path.join(src, 'xennic-logo-final.png')));
      for (let i = 0; i < png.data.length; i += 4) { png.data[i] = r; png.data[i + 1] = g; png.data[i + 2] = b; }
      fs.writeFileSync(path.join(dst, `derived/xennic-logo-${name}.png`), PNG.sync.write(png));
    }
  } else {
    const need = ['xennic-logo-final.png', 'derived/xennic-logo-mono-navy.png'];
    const missing = need.filter((f) => !fs.existsSync(path.join(dst, f)));
    if (missing.length) throw new Error(`پوشهٔ لوگوهای مخزن پیدا نشد (${src}) و این فایل‌ها در ${dst} موجود نیستند: ${missing.join('، ')} — متغیر ZNNY_ROOT را تنظیم کنید.`);
    console.warn(`⚠ ${src} پیدا نشد؛ از assets/logos موجود در خروجی استفاده می‌شود.`);
  }

  const fdir = path.join(OUT, 'assets/fonts');
  const pk = path.join(BUILD_DIR, 'node_modules/@fontsource');
  if (fs.existsSync(pk)) {
    fs.mkdirSync(fdir, { recursive: true });
    for (const [, , file] of FONT_LIST) {
      const fam = file.startsWith('vazirmatn') ? 'vazirmatn' : file.startsWith('inter') ? 'inter' : 'jetbrains-mono';
      fs.copyFileSync(path.join(pk, fam, 'files', file), path.join(fdir, file));
    }
    for (const [fam, dir] of [['Vazirmatn', 'vazirmatn'], ['Inter', 'inter'], ['JetBrains Mono', 'jetbrains-mono']]) {
      fs.copyFileSync(path.join(pk, dir, 'LICENSE'), path.join(fdir, `LICENSE-${dir}.txt`));
    }
  } else {
    const missing = FONT_LIST.filter(([, , file]) => !fs.existsSync(path.join(fdir, file)));
    if (missing.length) throw new Error('فونت‌ها در node_modules/@fontsource پیدا نشدند؛ ابتدا npm install اجرا کنید یا ZNNY_BUILD_DIR را تنظیم کنید.');
    console.warn('⚠ node_modules/@fontsource پیدا نشد؛ از assets/fonts موجود در خروجی استفاده می‌شود.');
  }
}

const mm2px = (mm) => mm * 3.7795275591;
const pngScale = (tw, th) => Math.max(1.5, Math.min(6, 2200 / (Math.max(tw, th) * 3.7795275591)));

async function waitReady(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => (i.complete ? i.decode().catch(() => {}) : new Promise((r) => { i.onload = i.onerror = r; }))));
  });
  await page.evaluate(() => document.fonts.ready);
  const over = await page.evaluate(() => [...document.querySelectorAll('.docbody')].filter((b) => b.scrollHeight > b.clientHeight + 2).map((b) => `${b.className}: ${b.scrollHeight}>${b.clientHeight}`));
  if (over.length) console.error('OVERFLOW:', over.join(' | '));
}

async function renderItem(page, port, c, item) {
  const dir = path.join(OUT, 'concepts', c.slug);
  fs.mkdirSync(dir, { recursive: true });
  if (item.sig) return renderSig(page, port, c, item, dir);
  const sheets = item.sheets(c);
  const html = pageShell({
    title: `${c.name} — ${item.title}`,
    sheets,
    cls: c.cls,
    css: [I.docCss, I.envCss, I.backCss, I.rowsCss, I.slideCss, I.socCss, c.css].join('\n'),
  });
  const rel = `.build/${c.slug}/${item.file}.html`;
  writeFileEnsured(path.join(OUT, rel), html);
  const { tw, th } = sheets[0];
  const scale = item.scale || pngScale(tw, th);
  const marks = sheets[0].marks !== false;
  await page.setViewport({ width: Math.ceil(mm2px(tw + (marks ? 16 : 0))), height: Math.ceil(mm2px(th + (marks ? 16 : 0))), deviceScaleFactor: scale });
  await page.goto(`http://127.0.0.1:${port}/${rel}`, { waitUntil: 'networkidle0' });
  await waitReady(page);
  await page.pdf({ path: path.join(dir, `${item.file}.pdf`), printBackground: true, preferCSSPageSize: true });
  const outs = [];
  for (let i = 0; i < sheets.length; i++) {
    const suffix = item.pages && item.pages[i] ? `-${item.pages[i]}` : '';
    const p = path.join(dir, `${item.file}${suffix}.png`);
    const el = await page.$(`#sheet-${i}`);
    await el.screenshot({ path: p, type: 'png' });
    outs.push(p);
  }
  return outs;
}

async function renderSig(page, port, c, item, dir) {
  const html = `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><style>${fontsCss()}
  *{box-sizing:border-box;margin:0;padding:0}body{width:640px;height:240px;background:#fff;overflow:hidden}body.${c.cls}
  .ltr{direction:ltr;unicode-bidi:isolate;display:inline-block}
  ${c.css}</style></head><body class="${c.cls}">${c.emailSig()}</body></html>`;
  const rel = `.build/${c.slug}/${item.file}.html`;
  writeFileEnsured(path.join(OUT, rel), html);
  await page.setViewport({ width: 640, height: 240, deviceScaleFactor: 2 });
  await page.goto(`http://127.0.0.1:${port}/${rel}`, { waitUntil: 'networkidle0' });
  await waitReady(page);
  const p = path.join(dir, `${item.file}.png`);
  await page.screenshot({ path: p, type: 'png' });
  return [p];
}

async function main() {
  console.log(`ROOT=${ROOT}\nOUT=${OUT}\nBUILD_DIR=${BUILD_DIR}`);
  prepareAssets();
  const { srv, port } = await startServer();
  const execPath = await chromium.executablePath();
  const browser = await puppeteer.launch({
    args: [...chromium.args, '--no-sandbox', '--disable-setuid-sandbox', '--allow-file-access-from-files'],
    executablePath: execPath, headless: true,
  });
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error('PAGE ERROR:', e.message));
  page.on('console', (m) => { if (m.type() === 'error') console.error('CONSOLE:', m.text()); });
  const t0 = Date.now();
  for (const c of CONCEPTS) {
    if (only.length && !only.includes(c.id)) continue;
    for (const item of ITEMS) {
      if (onlyItems.length && !onlyItems.includes(item.key)) continue;
      const outs = await renderItem(page, port, c, item);
      console.log(`✓ ${c.slug}/${item.file} → ${outs.length} png`);
    }
  }
  if (!skipBoards) {
    const { renderBoards, renderOverview } = await import('./board.mjs');
    await renderBoards(page, port, { only });
    if (!only.length && !onlyItems.length) await renderOverview(page, port);
  }
  await browser.close();
  srv.close();
  console.log(`done in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}

main().catch((e) => { console.error(e); process.exit(1); });
