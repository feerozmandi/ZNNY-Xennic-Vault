// هستهٔ مشترک تولید ست اداری — ZNNY / Xennic
// Core helpers: tokens, fonts, page shell, logo, QR, arc text.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';

// مسیرها با متغیرهای محیطی قابل تغییرند:
//   ZNNY_ROOT       ریشهٔ مخزن (پیش‌فرض: دو سطح بالاتر از پوشهٔ تحویل، یعنی <repo>/)
//   ZNNY_OUT        پوشهٔ خروجی (پیش‌فرض: <repo>/deliverables/stationery-5-concepts-2026-12-03-v1.0.0)
//   ZNNY_BUILD_DIR  محل node_modules و venv (پیش‌فرض: پوشهٔ والد src، یعنی ریشهٔ generator)
// چیدمان پیش‌فرض: <repo>/deliverables/<پوشهٔ تحویل>/generator/src/core.mjs
const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_OUT = path.resolve(HERE, '../..');          // …/deliverables/<پوشهٔ تحویل>
const DEFAULT_ROOT = path.resolve(DEFAULT_OUT, '../..');  // …/<repo>
export const ROOT = process.env.ZNNY_ROOT || DEFAULT_ROOT;
export const OUT = process.env.ZNNY_OUT || DEFAULT_OUT;
export const BUILD = path.join(OUT, '.build');
export const BUILD_DIR = process.env.ZNNY_BUILD_DIR || path.resolve(HERE, '..');

// ── پالت مصوب برند (L1-BRD-002 §3) ─────────────────────────────────────────
export const C = {
  navy: '#0D1B2A', gold: '#F5B400', teal: '#0A6F6F', red: '#E31E24', white: '#FFFFFF',
  g100: '#F5F5F5', g500: '#9E9E9E', g800: '#424242',
};

// ── لوگوهای رسمی (L1-BRD-001 §3.1) ─────────────────────────────────────────
export const LOGO = {
  color: '/assets/logos/xennic-logo-final.png',                 // 500×250
  taglineColor: '/assets/logos/xennic-logo-tagline-color.png',  // 500×250
  taglineBlack: '/assets/logos/xennic-logo-tagline-black.png',  // 500×250
  web: '/assets/logos/xennic-logo-website.png',                 // 300×150
  dark: '/assets/logos/xennic-logo-website-dark.png',           // 300×150
  iconColor: '/assets/logos/xennic-icon-color.png',              // 100×90
  iconBlack: '/assets/logos/xennic-icon-black.png',              // 300×270
  monoNavy: '/assets/logos/derived/xennic-logo-mono-navy.png',   // مشتق از فایل رسمی (تک‌رنگ، هندسهٔ بدون تغییر)
};
const ASPECT = { color: 2, taglineColor: 2, taglineBlack: 2, web: 2, dark: 2, iconColor: 100 / 90, iconBlack: 300 / 270, monoNavy: 2 };

export function logo(variant, w, style = '') {
  const h = (w / ASPECT[variant]).toFixed(2);
  return `<img class="logo" src="${LOGO[variant]}" width="${w}" height="${h}" alt="Xennic" style="width:${w}mm;height:${h}mm;${style}">`;
}
export function logoPx(variant, w, style = '') {
  const h = (w / ASPECT[variant]).toFixed(1);
  return `<img class="logo" src="${LOGO[variant]}" width="${w}" height="${h}" alt="Xennic" style="width:${w}px;height:${h}px;${style}">`;
}

// ── فونت‌ها (Vazirmatn جایگزین موقت IRANSans؛ Inter؛ JetBrains Mono) ─────────
const FONT_FILES = [
  ...[300, 400, 500, 600, 700, 800, 900].flatMap((w) => [
    ['Vazirmatn', w, `vazirmatn-latin-${w}-normal.woff2`],
    ['Vazirmatn', w, `vazirmatn-arabic-${w}-normal.woff2`],
  ]),
  ...[400, 500, 600, 700].map((w) => ['Inter', w, `inter-latin-${w}-normal.woff2`]),
  ...[400, 500, 700].map((w) => ['JetBrains Mono', w, `jetbrains-mono-latin-${w}-normal.woff2`]),
];
export const FONT_LIST = FONT_FILES;

export function fontsCss(base = '/assets/fonts') {
  // ترتیب: ابتدا زیرمجموعهٔ لاتین، سپس عربی/فارسی (اولویت با فایل فارسی برای نویسه‌های مشترک)
  return FONT_FILES.map(([fam, w, file]) =>
    `@font-face{font-family:'${fam}';font-style:normal;font-display:block;font-weight:${w};src:url('${base}/${file}') format('woff2');}`
  ).join('\n');
}

export const FA = "'Vazirmatn','Inter',sans-serif";
export const EN = "'Inter','Vazirmatn',sans-serif";
export const MONO = "'JetBrains Mono','Inter',monospace";

// ── QR ──────────────────────────────────────────────────────────────────────
const qrCache = new Map();
export function qr(text, size, dark = C.navy, light = 'transparent') {
  const key = `${text}|${dark}|${light}`;
  if (!qrCache.has(key)) {
    let svg = QRCode.create(text, { errorCorrectionLevel: 'M' }).modules;
    const n = svg.size;
    const parts = [];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (svg.get(x, y)) parts.push(`M${x} ${y}h1v1h-1z`);
    const bg = light === 'transparent' ? '' : `<rect width="${n}" height="${n}" fill="${light}"/>`;
    qrCache.set(key, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges">${bg}<path d="${parts.join('')}" fill="${dark}"/></svg>`);
  }
  return `<span class="qr" style="display:inline-block;width:${size}mm;height:${size}mm">${qrCache.get(key)}</span>`;
}

// ── متن روی کمان (HarfBuzz shaping + چیدمان گلیف روی دایره) ─────────────────
const arcCache = new Map();
export function arcText({ font, text, size, radius, center = 0, side = 'top', cx = 0, cy = 0, tracking = 0, anchor = 'middle' }) {
  const key = JSON.stringify({ font, text, size, radius, center, side, cx, cy, tracking, anchor });
  if (!arcCache.has(key)) {
    const out = execFileSync(path.join(BUILD_DIR, 'venv/bin/python'), [
      path.join(HERE, 'arc_text.py'),
      '--font', path.join(OUT, 'assets/fonts', font),
      '--text', text, '--size', String(size), '--radius', String(radius),
      '--center', String(center), '--side', side, '--cx', String(cx), '--cy', String(cy),
      '--tracking', String(tracking), '--anchor', anchor,
    ], { encoding: 'utf8', maxBuffer: 1 << 26 });
    arcCache.set(key, out.trim());
  }
  return arcCache.get(key);
}

// ── هندسهٔ آرک (الهام‌گرفته از لوگو؛ زاویه‌ها برحسب درجه، ساعت‌گرد از ۱۲) ───
const rad = (d) => (d * Math.PI) / 180;
export function arcPath(cx, cy, r, a0, a1) {
  const p = (a) => `${(cx + r * Math.sin(rad(a))).toFixed(3)} ${(cy - r * Math.cos(rad(a))).toFixed(3)}`;
  const span = ((a1 - a0) % 360 + 360) % 360;
  return `M${p(a0)}A${r} ${r} 0 ${span > 180 ? 1 : 0} 1 ${p(a1)}`;
}
export function arc(cx, cy, r, a0, a1, stroke, sw, extra = '') {
  return `<path d="${arcPath(cx, cy, r, a0, a1)}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" ${extra}/>`;
}
export const svg = (w, h, body, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}mm" height="${h}mm" ${extra}>${body}</svg>`;

// ── پوستهٔ صفحه (ترim + bleed + خط برش) ─────────────────────────────────────
export const BLEED = 3;   // mm
export const MARGIN = 8;  // mm فاصلهٔ خط برش تا لبهٔ کاغذ

export function pageShell({ title, sheets, css = '', extraHead = '', cls = '' }) {
  const { tw, th } = sheets[0];
  const marks = sheets[0].marks !== false;
  const pw = marks ? tw + 2 * MARGIN : tw;
  const ph = marks ? th + 2 * MARGIN : th;
  const pages = sheets.map((s, i) => {
    const m = s.marks !== false;
    const spw = m ? s.tw + 2 * MARGIN : s.tw;
    const sph = m ? s.th + 2 * MARGIN : s.th;
    const hb = s.bleed !== false && m;
    return `<section class="pg${m ? '' : ' nomarks'}" style="width:${spw}mm;height:${sph}mm">
      ${m ? cropMarks(s.tw, s.th) : ''}
      <div class="sheet" id="sheet-${i}" style="width:${s.tw}mm;height:${s.th}mm;${s.bg ? `background:${s.bg};` : ''}">
        <div class="theme ${cls}${hb ? ' b' : ''}" style="position:absolute;inset:0">
          ${hb ? `<div class="bleed">${s.bleedHtml || ''}</div>` : ''}
          ${s.html}
        </div>
      </div>
    </section>`;
  }).join('\n');
  return `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<title>${title}</title>
<style>
${fontsCss()}
@page { size: ${pw}mm ${ph}mm; margin: 0; }
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#fff}
body{font-family:${FA};color:${C.navy};-webkit-print-color-adjust:exact;print-color-adjust:exact;text-rendering:geometricPrecision;font-kerning:normal}
.pg{position:relative;overflow:hidden;break-after:page;background:#fff}
.pg:last-child{break-after:auto}
.sheet{position:absolute;left:${marks ? MARGIN : 0}mm;top:${marks ? MARGIN : 0}mm;overflow:visible;background:#fff}
.bleed{position:absolute;inset:-${BLEED}mm;overflow:hidden;pointer-events:none}
.theme.b>:not(.bleed){background:transparent!important}
.crop{position:absolute;background:#000}
img{display:block;max-width:none}
.ltr{direction:ltr;unicode-bidi:isolate;display:inline-block}
.en{font-family:${EN};direction:ltr;unicode-bidi:isolate}
.mono{font-family:${MONO};direction:ltr;unicode-bidi:isolate}
.dots{display:inline-block;border-bottom:.28mm dotted currentColor;opacity:.5;height:.9em;vertical-align:baseline}
.cb{display:inline-block;width:2.7mm;height:2.7mm;border:.28mm solid currentColor;border-radius:.4mm;vertical-align:-.4mm;margin-inline-end:1mm}
.qr svg{display:block;width:100%;height:100%}
${css}
</style>
${extraHead}
</head>
<body>
${pages}
</body>
</html>`;
}

function cropMarks(tw, th) {
  const t = 0.12, len = MARGIN - BLEED; // 5mm
  const L = MARGIN, T = MARGIN, R = MARGIN, B = MARGIN;
  const mk = (s) => `<i class="crop" style="${s}"></i>`;
  return [
    mk(`left:0;top:${T}mm;width:${len}mm;height:${t}mm`), mk(`left:${L}mm;top:0;width:${t}mm;height:${len}mm`),
    mk(`right:0;top:${T}mm;width:${len}mm;height:${t}mm`), mk(`right:${R - t}mm;top:0;width:${t}mm;height:${len}mm`),
    mk(`left:0;bottom:${B}mm;width:${len}mm;height:${t}mm`), mk(`left:${L}mm;bottom:0;width:${t}mm;height:${len}mm`),
    mk(`right:0;bottom:${B}mm;width:${len}mm;height:${t}mm`), mk(`right:${R - t}mm;bottom:0;width:${t}mm;height:${len}mm`),
  ].join('');
}

// ── ابزارهای کوچک ───────────────────────────────────────────────────────────
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const phone = (p) => `<span class="ltr">${p}</span>`;
export const mail = (m) => `<span class="ltr">${m}</span>`;
export const mm = (v) => `${v}mm`;

export function writeFileEnsured(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  return file;
}
