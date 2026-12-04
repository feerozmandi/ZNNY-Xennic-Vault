// بورد ارائهٔ هر کانسپت (A3 افقی) — چیدمان همهٔ اقلام در یک نگاه
import fs from 'node:fs';
import path from 'node:path';
import { OUT, C, logo, fontsCss, writeFileEnsured, FA, EN } from './core.mjs';
import { D } from './data.mjs';
import { CONCEPTS } from './index.mjs';

const mm2px = (mm) => mm * 3.7795275591;
const fa = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

const fig = (c, x, y, w, file, cap) => {
  const src = `../../concepts/${c.slug}/${file}`;
  return `<figure style="left:${x}mm;top:${y}mm;width:${w}mm"><img src="${src}" alt=""><figcaption>${cap}</figcaption></figure>`;
};

export function boardHtml(c) {
  const s = c.slug;
  const chips = c.palette.map(([hex, name, share]) => `<span class="chip"><i style="background:${hex}"></i><b>${name}</b><em class="mono">${hex}</em><small>${share}</small></span>`).join('');
  return `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>بورد کانسپت ${c.name}</title>
<style>
${fontsCss('../../assets/fonts')}
@page{size:420mm 297mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{width:420mm;height:297mm;overflow:hidden;background:${C.g100};font-family:${FA};color:${C.navy};position:relative;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.ltr{direction:ltr;unicode-bidi:isolate;display:inline-block}
.mono{font-family:'JetBrains Mono',monospace;direction:ltr;unicode-bidi:isolate}
header{position:absolute;top:9mm;right:14mm;left:14mm;height:27mm;display:flex;justify-content:space-between;align-items:flex-start;gap:10mm}
header .num{font-size:8.4pt;font-weight:700;color:${C.teal}}
header h1{font-size:21pt;font-weight:800;line-height:1.2;margin-top:.6mm}
header h1 span{font-size:11pt;font-weight:500;color:${C.g800};margin-inline-start:3mm}
header p{font-size:8pt;line-height:1.6;color:${C.g800};max-width:200mm;margin-top:1.6mm}
header .side{text-align:left;flex:none;width:156mm}
header .side .logo{margin-inline-start:auto}
header .chips{display:flex;gap:2mm;justify-content:flex-end;margin-top:2mm;flex-wrap:wrap}
.chip{display:inline-flex;align-items:center;gap:1.2mm;font-size:6.4pt;background:#fff;border:.2mm solid #E1E4E8;border-radius:4mm;padding:.9mm 2.2mm .9mm 2.6mm}
.chip i{width:3.6mm;height:3.6mm;border-radius:50%;border:.2mm solid rgba(13,27,42,.25)}
.chip b{font-weight:700}
.chip em{font-style:normal;color:${C.g800};font-size:5.6pt}
.chip small{color:${C.g800};font-size:5.6pt}
header .use{font-size:6.6pt;color:${C.g800};margin-top:1.8mm}
header .use b{font-weight:700;color:${C.navy}}
figure{position:absolute;margin:0}
figure img{display:block;width:100%;height:auto;box-shadow:0 .5mm 2.2mm rgba(13,27,42,.2);border:.12mm solid rgba(13,27,42,.12)}
figure figcaption{font-size:6.2pt;text-align:center;margin-top:1.6mm;color:${C.g800};white-space:nowrap}
.foot{position:absolute;bottom:5mm;right:14mm;left:14mm;display:flex;justify-content:space-between;font-size:6pt;color:${C.g800}}
</style></head><body>
<header>
  <div>
    <div class="num">کانسپت ${fa('0' + c.num)} از ۰۵ · ۱۸ قلم</div>
    <h1>${c.name}<span>${c.sub}</span></h1>
    <p>${c.desc}</p>
  </div>
  <div class="side">
    ${logo('color', 30, 'margin-inline-start:auto')}
    <div class="chips">${chips}</div>
    <div class="use"><b>کاربرد پیشنهادی:</b> ${c.use.join(' · ')}</div>
  </div>
</header>
${fig(c, 12, 40, 62, '01-letterhead.png', 'سربرگ رسمی — A4')}
${fig(c, 80, 40, 62, '10-invoice.png', 'صورتحساب — A4')}
${fig(c, 148, 40, 62, '11-minutes.png', 'صورت‌جلسه — A4')}
${fig(c, 12, 133, 62, '12-report-cover.png', 'گزارش فنی / پروپوزال — A4')}
${fig(c, 80, 133, 62, '14-contract.png', 'قرارداد — A4')}
${fig(c, 148, 133, 62, '15-checklist.png', 'چک‌لیست کنترل کیفیت — A4')}
${fig(c, 12, 232, 90, '16-slide-title.png', 'پاورپوینت — اسلاید عنوان (۱۶:۹)')}
${fig(c, 110, 232, 90, '16-slide-content.png', 'پاورپوینت — اسلاید محتوا')}

${fig(c, 220, 40, 54, '05-folder-front.png', 'فولدر — رو')}
${fig(c, 280, 40, 54, '05-folder-back.png', 'فولدر — پشت')}
${fig(c, 340, 40, 56, '04-envelope-a4.png', 'پاکت A4 (C4)')}

${fig(c, 220, 128, 34, '07-notebook-front.png', 'دفترچه — رو')}
${fig(c, 259, 128, 34, '07-notebook-back.png', 'دفترچه — پشت')}
${fig(c, 298, 128, 25, '03-envelope-dl.png', 'پاکت DL')}
${fig(c, 328, 128, 27, '06-id-badge-front.png', 'بج — رو')}
${fig(c, 360, 128, 27, '06-id-badge-back.png', 'بج — پشت')}

${fig(c, 220, 187, 42, '02-business-card-front.png', 'کارت ویزیت — رو')}
${fig(c, 220, 217.7, 42, '02-business-card-back.png', 'کارت ویزیت — پشت')}
${fig(c, 268, 191, 134, '13-email-signature.png', 'امضای ایمیل')}

${fig(c, 220, 252, 30, '17-social-post.png', 'پست اینستاگرام')}
${fig(c, 256, 252, 16.9, '18-social-story.png', 'استوری')}
${fig(c, 279, 252, 30, '09-stamp.png', 'مهر گرد شرکت')}
${fig(c, 315, 258, 93, '08-pen.png', 'خودکار')}
<div class="foot"><span>شرکت سهامی خاص زر نور نیرو یکتا (Xennic) — ست اداری، نسخهٔ ${D.version}</span><span>${D.date}</span></div>
</body></html>`;
}

export async function renderBoards(page, port, { only = [] } = {}) {
  for (const c of CONCEPTS) {
    if (only.length && !only.includes(c.id)) continue;
    const dir = path.join(OUT, 'concepts', c.slug);
    if (!fs.existsSync(path.join(dir, '01-letterhead.png'))) continue;
    const rel = `.build/${c.slug}/board.html`;
    writeFileEnsured(path.join(OUT, rel), boardHtml(c));
    await page.setViewport({ width: Math.ceil(mm2px(420)), height: Math.ceil(mm2px(297)), deviceScaleFactor: 1.6 });
    await page.goto(`http://127.0.0.1:${port}/${rel}`, { waitUntil: 'networkidle0' });
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => (i.complete ? i.decode().catch(() => {}) : new Promise((r) => { i.onload = i.onerror = r; })))); });
    await page.screenshot({ path: path.join(dir, 'board.png'), type: 'png' });
    await page.pdf({ path: path.join(dir, 'board.pdf'), width: '420mm', height: '297mm', printBackground: true, preferCSSPageSize: true });
    console.log(`✓ ${c.slug}/board`);
  }
}

// ── بورد مقایسه‌ای هر ۵ کانسپت (A3 افقی) ────────────────────────────────────
export function overviewHtml() {
  const cols = CONCEPTS.map((c, i) => {
    const X = (dx) => 420 - 10 - 76 - i * 81 + dx; // چیدمان راست‌به‌چپ
    const chips = c.palette.map(([hex]) => `<i style="background:${hex}"></i>`).join('');
    return `<div class="col" style="right:${10 + i * 81}mm">
      <div class="ch"><span class="n">${fa('0' + c.num)}</span><b>${c.name}</b><em>${c.sub}</em><span class="dots">${chips}</span></div>
    </div>
    ${fig(c, X(3), 52, 70, '01-letterhead.png', 'سربرگ A4')}
    ${fig(c, X(0), 160, 36, '02-business-card-front.png', 'کارت ویزیت — رو')}
    ${fig(c, X(40), 160, 36, '02-business-card-back.png', 'کارت ویزیت — پشت')}
    ${fig(c, X(0), 191, 44, '05-folder-front.png', 'فولدر')}
    ${fig(c, X(50), 191, 26, '03-envelope-dl.png', 'پاکت DL')}
    ${fig(c, X(0), 259, 76, '13-email-signature.png', '')}`;
  }).join('\n');
  return `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>مقایسهٔ ۵ کانسپت ست اداری Xennic</title>
<style>
${fontsCss('../../assets/fonts')}
@page{size:420mm 297mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{width:420mm;height:297mm;overflow:hidden;background:${C.g100};font-family:${FA};color:${C.navy};position:relative;-webkit-print-color-adjust:exact;print-color-adjust:exact}
header{position:absolute;top:9mm;right:10mm;left:10mm;height:22mm;display:flex;justify-content:space-between;align-items:flex-start}
header h1{font-size:17pt;font-weight:800;line-height:1.3}
header p{font-size:8.4pt;color:${C.g800};margin-top:1.6mm}
.col{position:absolute;top:33mm;width:76mm}
.ch{display:flex;align-items:baseline;gap:2.2mm;height:9mm;border-bottom:.3mm solid ${C.navy};padding-bottom:1.6mm}
.ch .n{font-size:8pt;font-weight:800;color:#fff;background:${C.navy};border-radius:1mm;padding:.4mm 1.6mm}
.ch b{font-size:14pt;font-weight:800}
.ch em{font-style:normal;font-size:7.4pt;color:${C.g800}}
.ch .dots{margin-inline-start:auto;display:inline-flex;gap:1.1mm}
.ch .dots i{width:3.2mm;height:3.2mm;border-radius:50%;border:.2mm solid rgba(13,27,42,.3)}
figure{position:absolute;margin:0}
figure img{display:block;width:100%;height:auto;box-shadow:0 .4mm 1.8mm rgba(13,27,42,.2);border:.1mm solid rgba(13,27,42,.12)}
figure figcaption{font-size:5.6pt;text-align:center;margin-top:1.2mm;color:${C.g800};white-space:nowrap;height:2.6mm}
.foot{position:absolute;bottom:4mm;right:10mm;left:10mm;display:flex;justify-content:space-between;font-size:6pt;color:${C.g800}}
</style></head><body>
<header>
  <div><h1>ست اداری شرکت سهامی خاص زر نور نیرو یکتا (Xennic)</h1><p>مقایسهٔ ۵ کانسپت · نسخهٔ ${D.version} · ${D.date} · هر کانسپت شامل ۱۸ قلم: سربرگ، کارت ویزیت، پاکت DL و A4، فولدر، کارت شناسایی، دفترچه، خودکار، مهر، صورتحساب، صورت‌جلسه، گزارش فنی، قرارداد، چک‌لیست، پاورپوینت، امضای ایمیل، پست و استوری</p></div>
  ${logo('color', 36)}
</header>
${cols}
<div class="foot"><span>طراحی بر پایهٔ L1-BRD-001/002 و L1-LEG-001 · لوگوهای رسمی مخزن بدون تغییر (مهر: نسخهٔ تک‌رنگ مشتق) · فونت Vazirmatn (OFL) جایگزین موقت IRANSans</span><span>deliverables/stationery-5-concepts-2026-12-03-v1.0.0</span></div>
</body></html>`;
}

export async function renderOverview(page, port) {
  if (CONCEPTS.some((c) => !fs.existsSync(path.join(OUT, 'concepts', c.slug, '01-letterhead.png')))) return;
  const rel = '.build/overview.html';
  writeFileEnsured(path.join(OUT, rel), overviewHtml());
  await page.setViewport({ width: Math.ceil(mm2px(420)), height: Math.ceil(mm2px(297)), deviceScaleFactor: 1.6 });
  await page.goto(`http://127.0.0.1:${port}/${rel}`, { waitUntil: 'networkidle0' });
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => (i.complete ? i.decode().catch(() => {}) : new Promise((r) => { i.onload = i.onerror = r; })))); });
  await page.screenshot({ path: path.join(OUT, 'overview.png'), type: 'png' });
  await page.pdf({ path: path.join(OUT, 'overview.pdf'), width: '420mm', height: '297mm', printBackground: true, preferCSSPageSize: true });
  console.log('✓ overview');
}
