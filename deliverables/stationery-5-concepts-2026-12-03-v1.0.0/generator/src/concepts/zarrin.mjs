// کانسپت ۵ — «زرین» | لوکس و تشریفاتی
// ایده: قاب طلایی دولایه، چیدمان متقارن و متمرکز، آرک‌های هم‌مرکز طلایی (طلوع) روی زمینهٔ سرمه‌ای؛ مناسب اسناد تشریفاتی و هدایا.
import { C, logo, logoPx, qr, arc, phone, mail } from '../core.mjs';
import { D } from '../data.mjs';
import * as I from '../items.mjs';
import { frame } from '../motifs.mjs';

const T = C.teal, N = C.navy, G = C.gold, SD = '#C9D3DD';
const sv = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}mm" height="${h}mm" style="position:absolute;inset:0">${body}</svg>`;
const fields3 = `<div class="f"><b>پروژه:</b><span class="dots"></span></div><div class="f"><b>کارفرما:</b><span class="dots"></span></div><div class="f"><b>تاریخ:</b><span class="dots"></span></div>`;
const orn = '<div class="orn"><i></i><b></b><i></i></div>';
const sunrise = (cx, cy, radii) => radii.map((r, i) => arc(cx, cy, r, 270, 360, G, i === 0 ? 0.7 : 0.3)).join('');

const css = `
.c-zarrin{--tb:${N};--th-bg:${N};--th-fg:${G};--sec:${G};--bk-bg:${N};--bk-fg:#fff;--strip:${G}}
.c-zarrin .docflow{padding:20mm 25mm 0 25mm}
.c-zarrin .hd{text-align:center}
.c-zarrin .hd .logo{margin:0 auto}
.c-zarrin .co-fa{font-size:14pt;font-weight:800;margin-top:5.8mm;line-height:1.3}
.c-zarrin .co-en{font-size:7pt;color:${C.g800};margin-top:.6mm}
.c-zarrin .co-sl{font-size:8.4pt;color:${T};margin-top:.6mm}
.c-zarrin .orn{display:flex;align-items:center;justify-content:center;gap:2.2mm;margin-top:3.5mm}
.c-zarrin .orn i{width:38mm;height:.3mm;background:${G}}
.c-zarrin .orn b{width:1.7mm;height:1.7mm;background:${G};transform:rotate(45deg)}
.c-zarrin .meta{display:flex;gap:8mm;margin-top:4mm;font-size:8.4pt}
.c-zarrin .meta .f{flex:1}
.c-zarrin .doc:not(.letterhead) .docflow{padding-top:16mm}
.c-zarrin .doc:not(.letterhead) .hd{position:relative}
.c-zarrin .doc:not(.letterhead) .hd .logo{position:absolute;right:0;top:0;margin:0}
.c-zarrin .doc:not(.letterhead) .co{padding:0 41mm}
.c-zarrin .doc:not(.letterhead) .co-fa{margin-top:0;font-size:12.5pt}
.c-zarrin .doc:not(.letterhead) .orn{margin-top:3mm}
.c-zarrin .ft{padding-bottom:20mm;text-align:center;font-size:7.1pt;line-height:1.75}
.c-zarrin .ft-rule{height:.3mm;background:${G};margin-bottom:2mm}
.c-zarrin .ft-legal{color:${C.g800};font-size:6.8pt;margin-top:.3mm}

/* کارت ویزیت */
.c-zarrin .cf{position:absolute;inset:0;background:${N};text-align:center}
.c-zarrin .cf-logo{position:absolute;top:9.5mm;left:0;right:0;display:flex;justify-content:center}
.c-zarrin .cf .orn{position:absolute;top:26.8mm;left:0;right:0;margin:0}
.c-zarrin .cf .orn i{width:16mm;height:.25mm}
.c-zarrin .cf .orn b{width:1.3mm;height:1.3mm}
.c-zarrin .cf-person{position:absolute;top:30.6mm;left:8mm;right:8mm}
.c-zarrin .cbk{position:absolute;inset:0;background:${N};color:#fff}
.c-zarrin .cbk .rows{position:absolute;top:12mm;right:9mm;left:31mm}
.c-zarrin .cbk .q{position:absolute;bottom:9.5mm;left:9mm;width:16mm;text-align:center;font-size:5.4pt;color:${G}}
.c-zarrin .cbk .q .qr{display:block;margin:0 auto 1mm}
.c-zarrin .cbk .q span{display:block;text-align:center}

/* فولدر */
.c-zarrin .ff{position:absolute;inset:0;background:${N};color:#fff;text-align:center}
.c-zarrin .ff-logo{position:absolute;top:48mm;left:0;right:0;display:flex;justify-content:center}
.c-zarrin .ff .orn{position:absolute;top:84mm;left:0;right:0;margin:0}
.c-zarrin .ff-co{position:absolute;top:93mm;left:0;right:0;font-size:16pt;font-weight:800}
.c-zarrin .ff-sl{position:absolute;top:104mm;left:0;right:0;font-size:10.5pt;color:${G}}
.c-zarrin .ff-label{position:absolute;left:48mm;right:48mm;bottom:88mm;border:.35mm solid ${G};padding:7mm 9mm;display:flex;flex-direction:column;gap:5.5mm;font-size:10pt;text-align:right}

/* بج */
.c-zarrin .bf{position:absolute;inset:0;background:${N};color:#fff;text-align:center}
.c-zarrin .bf-top{height:23mm;display:flex;align-items:center;justify-content:center}
.c-zarrin .bf-photo{position:absolute;top:25mm;left:12mm;right:12mm;height:27mm;background:#16283B;border:.3mm solid ${G};display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
.c-zarrin .bf-name{position:absolute;top:55.5mm;left:3mm;right:3mm;font-size:8pt;font-weight:800;line-height:1.3}
.c-zarrin .bf-title{position:absolute;top:61mm;left:3mm;right:3mm;font-size:5.6pt;font-weight:500;color:${G};line-height:1.35}
.c-zarrin .bf-id{position:absolute;top:67.5mm;left:0;right:0;font-size:5.6pt}
.c-zarrin .bf-kind{position:absolute;bottom:6mm;left:0;right:0;font-size:5.2pt;font-weight:700;color:${G}}
.c-zarrin .badge-back{background:${N};color:#fff}
.c-zarrin .badge-back .note{color:${SD}}
.c-zarrin .badge-back .qr path{fill:${G}}

/* دفترچه */
.c-zarrin .nf{position:absolute;inset:0;background:${N};color:#fff;text-align:center}
.c-zarrin .nf-tag{position:absolute;top:26mm;left:0;right:0;font-size:8pt;color:${G};letter-spacing:.06em}
.c-zarrin .nf-logo{position:absolute;top:52mm;left:0;right:0;display:flex;justify-content:center}
.c-zarrin .nf .orn{position:absolute;top:80mm;left:0;right:0;margin:0}
.c-zarrin .nf .orn i{width:24mm}
.c-zarrin .nf-sl{position:absolute;top:88mm;left:0;right:0;font-size:11.5pt;font-weight:600}
.c-zarrin .nf-en{position:absolute;top:95mm;left:0;right:0;font-size:6.4pt;color:${SD}}

/* کاور گزارش */
.c-zarrin .rc{position:absolute;inset:0;background:${N};color:#fff;text-align:center}
.c-zarrin .rc-code{position:absolute;top:20mm;left:0;right:0;font-size:7pt;color:${SD}}
.c-zarrin .rc-logo{position:absolute;top:34mm;left:0;right:0;display:flex;justify-content:center}
.c-zarrin .rc .orn{position:absolute;top:68mm;left:0;right:0;margin:0}
.c-zarrin .rc-kind{position:absolute;top:80mm;left:0;right:0;font-size:9pt;font-weight:600;color:${G}}
.c-zarrin .rc-title{position:absolute;top:92mm;left:30mm;right:30mm;font-size:24pt;font-weight:800;line-height:1.4}
.c-zarrin .rc-title small{display:block;font-size:9pt;font-weight:500;color:${SD};margin-bottom:2mm}
.c-zarrin .rc-title .dots{display:block;width:100%;margin-top:5mm}
.c-zarrin .rc-fields{position:absolute;top:150mm;left:0;right:0;display:flex;justify-content:center}
.c-zarrin .rc-fields .cv-fields{width:96mm}

/* امضای ایمیل */
.c-zarrin .es{position:relative;overflow:hidden;width:640px;height:240px;background:${N};color:#fff;display:flex;align-items:center;padding:19px 28px;gap:20px;direction:rtl;font-family:'Vazirmatn','Inter',sans-serif}
.c-zarrin .es-l,.c-zarrin .es-t,.c-zarrin .es-sep{position:relative}
.c-zarrin .es-l{flex:none}
.c-zarrin .es-sep{display:flex;gap:3px;align-self:stretch}
.c-zarrin .es-sep i{width:1px;background:${G}}
.c-zarrin .es-greet{font-size:12.5px;color:${SD};margin-bottom:3px}
.c-zarrin .es-name{font-size:21px;font-weight:800}
.c-zarrin .es-title{font-size:13.5px;font-weight:500;color:${SD};margin-top:2px}
.c-zarrin .es-co{font-size:13.5px;font-weight:700;color:${G};margin:5px 0 9px}
.c-zarrin .es-rows{display:flex;flex-direction:column;gap:3px;font-size:12.5px;color:#E3E8ED}
.c-zarrin .es-rows b{font-weight:600;color:${G};margin-inline-end:5px}

/* اسلاید و شبکه‌های اجتماعی */
.c-zarrin .slide{text-align:center}
.c-zarrin .sl-logo{left:0;right:0;display:flex;justify-content:center}
.c-zarrin .sl-title{left:50mm;right:50mm}
.c-zarrin .sl-title .dots{width:140mm;margin-inline:auto}
.c-zarrin .sl-sub{left:0;right:0;margin:0 auto;text-align:right}
.c-zarrin .sl-foot{justify-content:center;gap:12mm}
.c-zarrin .soc{text-align:center}
.c-zarrin .soc-logo{left:0;right:0;display:flex;justify-content:center}
.c-zarrin .soc-title .dots,.c-zarrin .soc-text .dots{width:72%;margin-inline:auto}
.c-zarrin .soc-foot{justify-content:center;gap:12mm;bottom:52mm}
.c-zarrin .soc.story .soc-foot{bottom:62mm}
`;

const decor = () => sv(210, 297, `${frame(9, 9, 192, 279, G, 0.35)}${frame(10.4, 10.4, 189.2, 276.2, G, 0.15)}`);

export default {
  id: 'zarrin', cls: 'c-zarrin', num: 5, slug: '05-zarrin', name: 'زرین', sub: 'لوکس و تشریفاتی',
  desc: 'قاب طلایی دولایه، چیدمان متقارن و متمرکز و آرک‌های هم‌مرکز طلایی روی زمینهٔ سرمه‌ای. حس کیفیت و تشریفات؛ مناسب قراردادهای کلان، گزارش‌های هیئت‌مدیره، هدایای سازمانی و جلسات رسمی.',
  use: ['قراردادهای کلان و تشریفات', 'گزارش هیئت‌مدیره و سهام‌داران', 'هدایای سازمانی'],
  palette: [[N, 'سرمه‌ای', '۷۰٪'], [G, 'طلایی', '۲۵٪'], [T, 'فیروزه‌ای', '۵٪'], [C.red, 'قرمز (جرقه)', 'تأکیدی']],
  css,

  doc: {
    header: (kind) => `<div class="hd">
      ${logo('taglineColor', kind === 'letterhead' ? 46 : 34)}
      <div class="co">
        <div class="co-fa">${D.companyFa}</div>
        <div class="co-en en">${D.companyEnFull}</div>
        <div class="co-sl">${D.sloganFa}</div>
      </div></div>
      ${orn}
      ${kind === 'letterhead' ? `<div class="meta">
        <div class="f"><b>تاریخ:</b><span class="dots"></span></div>
        <div class="f"><b>شماره:</b><span class="dots"></span></div>
        <div class="f"><b>پیوست:</b><span class="dots"></span></div>
      </div>` : ''}`,
    footer: () => `<div class="ft">
      <div class="ft-rule"></div>
      <div>${D.hq.line} — کدپستی ${D.hq.postal}</div>
      <div>شعبه: ${D.branch.line} — کدپستی ${D.branch.postal}</div>
      <div>تلفن: ${phone(D.phone)} &nbsp;·&nbsp; ایمیل: ${mail(D.email)} &nbsp;·&nbsp; وب‌سایت: <span class="ltr">${D.web}</span></div>
      <div class="ft-legal">شماره ثبت: ${D.ph.reg} &nbsp;|&nbsp; کد اقتصادی: ${D.ph.eco} &nbsp;|&nbsp; شناسه ملی: ${D.ph.nid}</div>
    </div>`,
    decor,
  },

  env: {
    logo: 'color',
    margin: dl => (dl ? '10mm' : '15mm'),
    decor: (size) => {
      const dl = size === 'dl';
      const [w, h, m] = dl ? [110, 220, 3.2] : [229, 324, 8.5];
      return sv(w, h, `${frame(m, m, w - 2 * m, h - 2 * m, G, 0.3)}${frame(m + 1.2, m + 1.2, w - 2 * m - 2.4, h - 2 * m - 2.4, G, 0.12)}`);
    },
  },

  cardFront: () => ({
    tw: 90, th: 55, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${N}"></div>`,
    html: `<div class="cf">
      ${sv(90, 55, `${frame(3.2, 3.2, 83.6, 48.6, G, 0.3)}${frame(4.2, 4.2, 81.6, 46.6, G, 0.12)}`)}
      <div class="cf-logo">${logo('dark', 24)}</div>
      ${orn}
      <div class="cf-person">${I.personBlock(this, { color: '#fff' })}</div>
    </div>`,
  }),
  cardBack: () => ({
    tw: 90, th: 55, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${N}"></div>`,
    html: `<div class="cbk">
      ${sv(90, 55, `${frame(3.2, 3.2, 83.6, 48.6, G, 0.3)}${frame(4.2, 4.2, 81.6, 46.6, G, 0.12)}`)}
      ${I.contactRows(this, { showSocial: false, addr: D.hq.card, size: '6.1pt', gap: '1.5mm', color: '#fff' })}
      <div class="q">${qr(D.qrUrl, 16, G)}<span class="ltr">${D.web}</span></div>
    </div>`,
  }),

  folderFront: () => ({
    tw: 220, th: 310, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${N}"></div>`,
    html: `<div class="ff">
      ${sv(220, 310, `${frame(10, 10, 200, 290, G, 0.5)}${frame(12, 12, 196, 286, G, 0.2)}${sunrise(110, 310, [30, 38, 46, 54, 62, 70])}`)}
      <div class="ff-logo">${logo('dark', 50)}</div>
      ${orn}
      <div class="ff-co">${D.companyFa}</div>
      <div class="ff-sl">${D.sloganFa}</div>
      <div class="ff-label">${fields3}</div>
    </div>`,
  }),

  badgeFront: () => ({
    tw: 54, th: 86, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${N}"></div>`,
    html: `<div class="bf">
      ${sv(54, 86, frame(2, 2, 50, 82, G, 0.25))}
      <div class="bf-top">${logo('dark', 18)}</div>
      <div class="bf-photo">${I.icon('user', 12, `color:${C.g500};margin-bottom:-1mm`)}</div>
      <div class="bf-name">${D.person.name}</div>
      <div class="bf-title">${D.person.title}</div>
      <div class="bf-id">شماره پرسنلی: <span class="dots" style="width:13mm"></span></div>
      <div class="bf-kind">کارت شناسایی</div>
    </div>`,
  }),

  notebookFront: () => ({
    tw: 148, th: 210, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${N}"></div>`,
    html: `<div class="nf">
      ${sv(148, 210, `${frame(8, 8, 132, 194, G, 0.4)}${frame(9.4, 9.4, 129.2, 191.2, G, 0.16)}${sunrise(74, 210, [24, 30, 36, 42, 48, 54])}`)}
      <div class="nf-tag">یادداشت</div>
      <div class="nf-logo">${logo('dark', 38)}</div>
      ${orn}
      <div class="nf-sl">${D.sloganFa}</div>
      <div class="nf-en en">${D.sloganEn}</div>
    </div>`,
  }),

  reportCover: () => ({
    tw: 210, th: 297, marks: false,
    html: `<div class="rc">
      ${sv(210, 297, `${frame(12, 12, 186, 273, G, 0.5)}${frame(14, 14, 182, 269, G, 0.2)}${sunrise(105, 297, [40, 50, 60, 70, 80, 90])}`)}
      <div class="rc-code mono">${D.docCode}</div>
      <div class="rc-logo">${logo('dark', 48)}</div>
      ${orn}
      <div class="rc-kind">گزارش فنی / پیشنهاد فنی</div>
      <div class="rc-title"><small>عنوان سند</small>عنوان پروژه یا گزارش<span class="dots"></span></div>
      <div class="rc-fields">${I.coverFields(this, { color: '#fff' })}</div>
    </div>`,
  }),

  emailSig: () => `<div class="es">
    <svg width="640" height="240" viewBox="0 0 640 240" style="position:absolute;inset:0">${frame(6, 6, 628, 228, G, 1.2)}${frame(8.5, 8.5, 623, 223, G, 0.5)}</svg>
    <div class="es-l">${logoPx('dark', 140)}</div>
    <div class="es-sep"><i></i><i></i></div>
    <div class="es-t">
      <div class="es-greet">${D.greet}</div>
      <div class="es-name">${D.person.nameFull}</div>
      <div class="es-title">${D.person.title}</div>
      <div class="es-co">${D.companyFa} (${D.brand})</div>
      <div class="es-rows">
        <div><b>تلفن:</b><span class="ltr">${D.phone}</span></div>
        <div><b>ایمیل:</b><span class="ltr">${D.email}</span></div>
        <div><b>وب‌سایت:</b><span class="ltr">${D.web}</span></div>
        <div><b>نشانی:</b>${D.hq.card}</div>
      </div>
    </div>
  </div>`,

  backBleed: { badge: `<div style="position:absolute;inset:0;background:${N}"></div>` },
  backDecor: {
    folder: sv(220, 310, `${frame(10, 10, 200, 290, G, 0.5)}${frame(12, 12, 196, 286, G, 0.2)}${[30, 38, 46, 54, 62, 70].map((r, i) => arc(110, 0, r, 90, 180, G, i === 0 ? 0.7 : 0.3)).join('')}`),
    notebook: sv(148, 210, `${frame(8, 8, 132, 194, G, 0.4)}${frame(9.4, 9.4, 129.2, 191.2, G, 0.16)}${[24, 30, 36, 42, 48, 54].map((r, i) => arc(74, 0, r, 90, 180, G, i === 0 ? 0.6 : 0.28)).join('')}`),
  },

  stamp: { ring: 'sun', sep: 'diamond' },
  pen: { body: G, grip: N, tip: N, point: '#9E9E9E', cap: N, clip: N, ring: '#FFFFFF', logoSrc: '/assets/logos/xennic-icon-black.png', logoW: 7.5, logoH: 6.75, logoX: 76, logoY: 11.6 },
  backLogo: 'dark', badgeIcon: 'iconColor',

  slide: {
    titleBg: N, titleFg: '#fff', titleLogo: 'dark', contentBg: N, contentFg: '#fff', contentLogo: 'dark',
    decor: () => sv(338.67, 190.5, `${frame(8, 8, 322.67, 174.5, G, 0.45)}${frame(9.5, 9.5, 319.67, 171.5, G, 0.2)}`),
  },
  social: {
    bg: N, fg: '#fff', acc: G, logo: 'dark',
    decor: (kind) => {
      const h = kind === 'story' ? 508 : 285.75, r = kind === 'story' ? [22, 29, 36] : [18, 23, 28];
      return sv(285.75, h, `${frame(9, 9, 267.75, h - 18, G, 0.5)}${frame(10.6, 10.6, 263.55, h - 21.2, G, 0.22)}${r.map((x, i) => arc(142.875, h - 9, x, 270, 450, G, i === 0 ? 0.9 : 0.4)).join('')}`);
    },
  },

};
