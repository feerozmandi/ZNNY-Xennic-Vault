// بررسی خودکار PDFهای خروجی: اندازهٔ صفحه، تعداد صفحه و جاسازی فونت‌ها
// اجرا: node tools/validate.mjs   (پس از render)
import fs from 'node:fs'; import path from 'node:path';
import { OUT } from '../src/core.mjs';
const expect = { '01-letterhead': [210, 297, 1], '02-business-card': [106, 71, 2], '03-envelope-dl': [126, 236, 1], '04-envelope-a4': [245, 340, 1], '05-folder': [236, 326, 2], '06-id-badge': [70, 102, 2], '07-notebook': [164, 226, 2], '08-pen': [150, 30, 1], '09-stamp': [50, 50, 1], '10-invoice': [210, 297, 1], '11-minutes': [210, 297, 1], '12-report-cover': [210, 297, 2], '14-contract': [210, 297, 1], '15-checklist': [210, 297, 1], '16-slide': [338.7, 190.5, 2], '17-social-post': [285.8, 285.8, 1], '18-social-story': [285.8, 508, 1], board: [420, 297, 1] };
let bad = 0, n = 0;
for (const d of fs.readdirSync(path.join(OUT, 'concepts')).sort()) {
  for (const f of fs.readdirSync(path.join(OUT, 'concepts', d)).filter((x) => x.endsWith('.pdf')).sort()) {
    const b = fs.readFileSync(path.join(OUT, 'concepts', d, f)); const s = b.toString('latin1');
    const key = f.replace('.pdf', '');
    const mb = [...s.matchAll(/\/MediaBox\s*\[\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\]/g)].map((m) => [+m[3] - +m[1], +m[4] - +m[2]]);
    const pages = (s.match(/\/Type\s*\/Page[^s]/g) || []).length;
    const fonts = (s.match(/\/FontFile2/g) || []).length;
    const imgs = (s.match(/\/Subtype\s*\/Image/g) || []).length;
    const e = expect[key];
    const ok = e && mb.length && mb.every(([w, h]) => Math.abs(w / 2.83465 - e[0]) < 0.6 && Math.abs(h / 2.83465 - e[1]) < 0.6) && pages === e[2];
    if (!ok) { bad++; console.log('✗', d, f, mb.map((x) => x.map((v) => (v / 2.83465).toFixed(1)).join('x')).join(','), 'pages', pages, 'expected', e); }
    n++;
    if (d === '01-spark') console.log(' ', f.padEnd(26), mb[0].map((v) => (v / 2.83465).toFixed(1)).join('×').padEnd(12), 'pages', pages, 'fonts', fonts, 'images', imgs, (b.length / 1024).toFixed(0) + 'KB');
  }
}
const pngs = fs.readdirSync(path.join(OUT, 'concepts')).flatMap((d) => fs.readdirSync(path.join(OUT, 'concepts', d)).filter((x) => x.endsWith('.png')));
console.log(`PNG files: ${pngs.length}`);
console.log(`checked ${n} PDFs, problems: ${bad}`);
