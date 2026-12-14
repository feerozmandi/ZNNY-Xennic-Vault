// کانسپت ۳ — «پرتو» | جسور و مدرن
// ایده: نوار مورب طلایی (پرتو) با خط جرقهٔ قرمز، از قطر لوگو الهام گرفته؛ نوار کناری سرمه‌ای برای انسجام بصری و خوانایی بالا.
import { C, logo, logoPx, qr, phone, mail } from '../core.mjs';
import { D } from '../data.mjs';
import * as I from '../items.mjs';
import { poly } from '../motifs.mjs';

const T = C.teal, N = C.navy, G = C.gold, R = C.red;
const sv = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}mm" height="${h}mm" style="position:absolute;inset:0">${body}</svg>`;
const fields3 = `<div class="f"><b>پروژه:</b><span class="dots"></span></div><div class="f"><b>کارفرما:</b><span class="dots"></span></div><div class="f"><b>تاریخ:</b><span class="dots"></span></div>`;

const css = `
.c-parto{--tb:${N};--th-bg:${N};--th-fg:#fff;--sec:${G};--bk-bg:${N};--bk-fg:#fff;--strip:${G}}
.c-parto .docflow{padding:25mm 50mm 0 20mm}
.c-parto .hd{display:flex;justify-content:space-between;align-items:flex-start}
.c-parto .hd .co{width:84mm}
.c-parto .co-fa{font-size:15pt;font-weight:800;line-height:1.3}
.c-parto .co-en{font-size:7.2pt;font-weight:600;color:${C.g800};margin-top:1mm}
.c-parto .co-sl{font-size:8.6pt;font-weight:500;color:${T};margin-top:1.2mm}
.c-parto .meta{margin-top:4mm;display:flex;gap:6mm;font-size:8.6pt}
.c-parto .meta .f{flex:1}
.c-parto .rule{margin-top:5mm;height:2mm;width:56mm;background:${G}}
.c-parto .ft{padding-bottom:20mm;font-size:7.2pt;line-height:1.7}
.c-parto .ft-rule{height:.3mm;background:${N};margin-bottom:2mm}
.c-parto .ft-legal{color:${C.g800};font-size:7pt;margin-top:.3mm}
.c-parto .sb-logo{position:absolute;top:14mm;right:5mm}
.c-parto .sb-tag{position:absolute;top:32mm;right:5mm;width:25mm;text-align:center;font-family:'Inter',sans-serif;font-size:4.2pt;font-weight:600;color:#9DD4D4;letter-spacing:.02em;direction:ltr}
.c-parto .sb-ct{position:absolute;right:5mm;bottom:14mm;width:24mm;color:#fff;font-size:6.2pt;line-height:1.75;border-top:.4mm solid ${G};padding-top:2.5mm}
.c-parto .sb-ct b{font-weight:600;color:${G}}
.c-parto .sb-ct .ltr{display:block}
.c-parto .sb-ct .ad{display:block;margin-top:2mm}

/* پاکت */
.c-parto .env.dl .env-sender{bottom:24mm}
.c-parto .env.c4 .env-sender{bottom:29mm}

/* کارت ویزیت */
.c-parto .cf{position:absolute;inset:0;background:${N}}
.c-parto .cf-logo{position:absolute;top:6mm;right:6mm}
.c-parto .cf-person{position:absolute;bottom:6.5mm;right:6mm;left:26mm}
.c-parto .cbk{position:absolute;inset:0;background:${G};color:${N}}
.c-parto .cbk .co{position:absolute;top:6mm;right:6mm;font-size:7.4pt;font-weight:800}
.c-parto .cbk .rows{position:absolute;top:15mm;right:6mm;left:28mm}
.c-parto .cbk .q{position:absolute;bottom:6mm;left:6mm;width:17mm;text-align:center;font-size:5.6pt}
.c-parto .cbk .q .qr{display:block;margin:0 auto 1mm}
.c-parto .cbk .q span{display:block;text-align:center}

/* فولدر */
.c-parto .ff{position:absolute;inset:0;background:${N};color:#fff}
.c-parto .ff-logo{position:absolute;top:26mm;right:22mm}
.c-parto .ff-co{position:absolute;top:74mm;right:22mm;font-size:17pt;font-weight:800}
.c-parto .ff-sl{position:absolute;top:86mm;right:22mm;font-size:10.5pt;color:${G};font-weight:500}
.c-parto .ff-label{position:absolute;left:100mm;right:22mm;bottom:44mm;border:.35mm solid rgba(255,255,255,.75);padding:7mm 8mm;display:flex;flex-direction:column;gap:5.5mm;font-size:10pt}

/* بج */
.c-parto .bf{position:absolute;inset:0;background:#fff;text-align:center}
.c-parto .bf-top{height:30mm;display:flex;align-items:center;justify-content:center}
.c-parto .bf-photo{position:absolute;top:44mm;left:13mm;right:13mm;height:20mm;background:${C.g100};border:.25mm solid ${C.g500};border-radius:1.5mm;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
.c-parto .bf-name{position:absolute;top:66.5mm;left:3mm;right:3mm;font-size:8pt;font-weight:800;line-height:1.3}
.c-parto .bf-title{position:absolute;top:71.6mm;left:3mm;right:3mm;font-size:5.5pt;font-weight:500;color:${C.g800};line-height:1.35}
.c-parto .bf-id{position:absolute;top:76.6mm;left:0;right:0;font-size:5.4pt}
.c-parto .bf-kind{position:absolute;bottom:4mm;left:0;right:0;font-size:5.2pt;font-weight:700;color:${T}}

/* دفترچه */
.c-parto .nf{position:absolute;inset:0;background:${G};color:${N}}
.c-parto .nf-logo{position:absolute;top:24mm;right:18mm}
.c-parto .nf-sl{position:absolute;top:78mm;right:18mm;font-size:12pt;font-weight:700}
.c-parto .nf-tag{position:absolute;bottom:14mm;right:18mm;font-size:8.5pt;font-weight:600}

/* کاور گزارش */
.c-parto .rc{position:absolute;inset:0;background:#fff}
.c-parto .rc-top{position:absolute;top:22mm;right:20mm;left:25mm;display:flex;justify-content:space-between;align-items:flex-start}
.c-parto .rc-code{font-size:7.5pt;color:${N};padding-top:3mm;direction:ltr;font-weight:600}
.c-parto .rc-kind{position:absolute;top:72mm;right:20mm;font-size:10pt;font-weight:700;color:${N};background:${G};padding:1.4mm 5mm}
.c-parto .rc-title{position:absolute;top:88mm;right:20mm;left:60mm;font-size:24pt;font-weight:800;line-height:1.35}
.c-parto .rc-title small{display:block;font-size:9pt;font-weight:500;color:${C.g800};margin-bottom:2mm}
.c-parto .rc-title .dots{display:block;width:100%;margin-top:5mm}
.c-parto .rc-fields{position:absolute;top:140mm;right:20mm;left:96mm}
.c-parto .rc-foot{position:absolute;bottom:8mm;right:20mm;font-size:8.5pt;color:#fff}

/* امضای ایمیل */
.c-parto .es{position:relative;overflow:hidden;width:640px;height:240px;background:${N};color:#fff;display:flex;align-items:center;padding:17px 26px;gap:22px;direction:rtl;font-family:'Vazirmatn','Inter',sans-serif}
.c-parto .es-l,.c-parto .es-t{position:relative}
.c-parto .es-l{flex:none}
.c-parto .es-greet{font-size:12.5px;color:#C9D3DD;margin-bottom:3px}
.c-parto .es-name{font-size:21px;font-weight:800}
.c-parto .es-title{font-size:13.5px;font-weight:500;color:#C9D3DD;margin-top:2px}
.c-parto .es-co{font-size:13.5px;font-weight:700;color:${G};margin:5px 0 9px}
.c-parto .es-rows{display:flex;flex-direction:column;gap:3px;font-size:12.5px;color:#E3E8ED}
.c-parto .es-rows b{font-weight:600;color:${G};margin-inline-end:5px}
`;

const decor = () => `${sv(210, 297, `<rect x="176" y="0" width="34" height="297" fill="${N}"/>
    <rect x="175.4" y="0" width=".6" height="297" fill="${G}"/>
    ${poly([[0, 46], [0, 22], [22, 0], [46, 0]], G)}
    ${poly([[0, 54], [0, 51.5], [51.5, 0], [54, 0]], R)}`)}
  <div class="sb-logo">${logo('dark', 25)}</div>
  <div class="sb-tag">${D.taglineEn}</div>
  <div class="sb-ct"><b>تماس</b><span class="ltr">${D.phone}</span>${mail(D.email)}<span class="ltr">${D.web}</span><span class="ad"><b>نشانی</b>${D.hq.card}</span></div>`;

export default {
  id: 'parto', cls: 'c-parto', num: 3, slug: '03-parto', name: 'پرتو', sub: 'جسور و مدرن',
  desc: 'نوار مورب طلایی با خط جرقهٔ قرمز، الهام‌گرفته از قطر لوگو، همراه با نوار کناری سرمه‌ای. کنتراست بالا و حضور بصری قوی؛ مناسب ارائه‌ها، مناقصه‌ها، کارت ویزیت و اقلام تبلیغاتی.',
  use: ['ارائه و مناقصه', 'کارت ویزیت و اقلام تبلیغاتی', 'مکاتبات با کنتراست بالا'],
  palette: [[N, 'سرمه‌ای', '۵۵٪'], [G, 'طلایی', '۳۰٪'], [R, 'قرمز (جرقه)', '۵٪'], [T, 'فیروزه‌ای', '۱۰٪']],
  css,

  doc: {
    header: (kind) => `<div class="hd"><div class="co">
        <div class="co-fa">${D.companyFa}</div>
        <div class="co-en en">${D.companyEnFull}</div>
        <div class="co-sl">${D.sloganFa}</div>
        ${kind === 'letterhead' ? `<div class="meta">
          <div class="f"><b>تاریخ:</b><span class="dots"></span></div>
          <div class="f"><b>شماره:</b><span class="dots"></span></div>
          <div class="f"><b>پیوست:</b><span class="dots"></span></div>
        </div>` : ''}
      </div></div>
      <div class="rule"></div>`,
    footer: () => `<div class="ft">
      <div class="ft-rule"></div>
      <div>شعبه: ${D.branch.line} — کدپستی ${D.branch.postal}</div>
      <div class="ft-legal">شماره ثبت: ${D.ph.reg} &nbsp;|&nbsp; کد اقتصادی: ${D.ph.eco} &nbsp;|&nbsp; شناسه ملی: ${D.ph.nid}</div>
    </div>`,
    decor,
  },

  env: {
    logo: 'color',
    decor: (size) => {
      const dl = size === 'dl';
      const [w, h, b, r] = dl ? [110, 220, 10, 52] : [229, 324, 14, 80];
      return sv(w, h, `<rect x="0" y="${h - b}" width="${w}" height="${b}" fill="${N}"/>
        ${poly([[w, h - r], [w, h - r * 0.55], [w - r * 0.55, h], [w - r, h]], G)}
        ${poly([[w, h - r - 8], [w, h - r - 5.5], [w - r - 5.5, h], [w - r - 8, h]], R)}
        <text x="${dl ? 8 : 15}" y="${h - b / 2 + 1.2}" direction="ltr" text-anchor="start" font-family="Inter" font-size="${dl ? 4.4 : 6}" fill="#fff">xennic.ir</text>`);
    },
  },

  cardFront: () => ({
    tw: 90, th: 55, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${N}"></div>`,
    html: `<div class="cf">
      ${sv(90, 55, `${poly([[0, 38], [0, 15], [15, 0], [38, 0]], G)}${poly([[0, 46], [0, 44], [44, 0], [46, 0]], R)}`)}
      <div class="cf-logo">${logo('dark', 22)}</div>
      <div class="cf-person">${I.personBlock(this, { color: '#fff' })}</div>
    </div>`,
  }),
  cardBack: () => ({
    tw: 90, th: 55, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${G}"></div>`,
    html: `<div class="cbk">
      ${sv(90, 55, `${poly([[0, 26], [0, 10], [10, 0], [26, 0]], N)}${poly([[0, 33], [0, 31], [31, 0], [33, 0]], R)}`)}
      <div class="co">${D.companyFa}</div>
      ${I.contactRows(this, { showSocial: false, addr: D.hq.card, size: '6.2pt', gap: '1.5mm', color: N })}
      <div class="q">${qr(D.qrUrl, 17, N)}<span class="ltr">${D.web}</span></div>
    </div>`,
  }),

  folderFront: () => ({
    tw: 220, th: 310, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${N}"></div>`,
    html: `<div class="ff">
      ${sv(220, 310, `${poly([[0, 185], [0, 225], [85, 310], [125, 310]], G)}${poly([[0, 176], [0, 178.5], [131.5, 310], [134, 310]], R)}`)}
      <div class="ff-logo">${logo('dark', 46)}</div>
      <div class="ff-co">${D.companyFa}</div>
      <div class="ff-sl">${D.sloganFa}</div>
      <div class="ff-label">${fields3}</div>
    </div>`,
  }),

  badgeFront: () => ({
    tw: 54, th: 86, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:#fff"></div><div style="position:absolute;left:0;right:0;top:0;height:33mm;background:${N}"></div>`,
    html: `<div class="bf">
      ${sv(54, 86, `${poly([[0, 30], [54, 23], [54, 31], [0, 38]], G)}${poly([[0, 41.5], [54, 34.5], [54, 35.7], [0, 42.7]], R)}`)}
      <div class="bf-top">${logo('dark', 20)}</div>
      <div class="bf-photo">${I.icon('user', 10, `color:${C.g500};margin-bottom:-1mm`)}</div>
      <div class="bf-name">${D.person.name}</div>
      <div class="bf-title">${D.person.title}</div>
      <div class="bf-id">شماره پرسنلی: <span class="dots" style="width:13mm"></span></div>
      <div class="bf-kind">کارت شناسایی</div>
    </div>`,
  }),

  notebookFront: () => ({
    tw: 148, th: 210, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${G}"></div>`,
    html: `<div class="nf">
      ${sv(148, 210, `${poly([[0, 140], [0, 175], [35, 210], [70, 210]], N)}${poly([[0, 131], [0, 133.5], [76.5, 210], [79, 210]], R)}`)}
      <div class="nf-logo">${logo('taglineBlack', 42)}</div>
      <div class="nf-sl">${D.sloganFa}</div>
      <div class="nf-tag">یادداشت</div>
    </div>`,
  }),

  reportCover: () => ({
    tw: 210, th: 297, marks: false,
    html: `<div class="rc">
      ${sv(210, 297, `${poly([[0, 196], [0, 210], [210, 270], [210, 256]], G)}
        ${poly([[0, 188], [0, 190.5], [210, 250.5], [210, 248]], R)}
        ${poly([[0, 210], [210, 270], [210, 297], [0, 297]], N)}`)}
      <div class="rc-top">${logo('color', 42)}<div class="rc-code mono">${D.docCode}</div></div>
      <div class="rc-kind">گزارش فنی / پیشنهاد فنی</div>
      <div class="rc-title"><small>عنوان سند</small>عنوان پروژه یا گزارش<span class="dots"></span></div>
      <div class="rc-fields">${I.coverFields(this)}</div>
      <div class="rc-foot">${D.sloganFa} &nbsp;·&nbsp; <span class="ltr">${D.web}</span></div>
    </div>`,
  }),

  emailSig: () => `<div class="es">
    <svg width="640" height="240" viewBox="0 0 640 240" style="position:absolute;inset:0">${poly([[0, 58], [0, 24], [24, 0], [58, 0]], G)}${poly([[0, 66], [0, 63.5], [63.5, 0], [66, 0]], R)}</svg>
    <div class="es-l">${logoPx('dark', 140)}</div>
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

  backDecor: {
    folder: sv(220, 310, `${poly([[0, 74], [0, 38], [38, 0], [74, 0]], G)}${poly([[0, 83], [0, 80.5], [80.5, 0], [83, 0]], R)}`),
    notebook: sv(148, 210, `${poly([[0, 54], [0, 26], [26, 0], [54, 0]], N)}${poly([[0, 62], [0, 59.5], [59.5, 0], [62, 0]], R)}`),
  },

  stamp: { ring: 'double', sep: 'spark' },
  pen: { body: N, grip: '#12283C', tip: G, point: '#9E9E9E', cap: G, clip: G, ring: R, logoSrc: '/assets/logos/xennic-logo-website-dark.png', logoW: 16, logoX: 72, logoY: 11.7 },
  backLogo: 'dark', badgeIcon: 'iconColor',

  slide: {
    titleBg: N, titleFg: '#fff', titleLogo: 'dark', contentBg: '#fff', contentFg: N, contentLogo: 'color',
    decor: (kind) => kind === 'title'
      ? sv(338.67, 190.5, `${poly([[0, 64], [0, 30], [30, 0], [64, 0]], G)}${poly([[0, 74], [0, 71], [71, 0], [74, 0]], R)}`)
      : sv(338.67, 190.5, `${poly([[0, 190.5], [0, 166], [24.5, 190.5]], G)}${poly([[0, 163], [0, 161], [29.5, 190.5], [27.5, 190.5]], R)}`),
  },
  social: {
    bg: N, fg: '#fff', acc: G, logo: 'dark',
    story: { bg: G, fg: N, acc: N, logo: 'taglineBlack' },
    decor: (kind) => kind === 'story'
      ? sv(285.75, 508, `${poly([[0, 120], [0, 58], [58, 0], [120, 0]], N)}${poly([[0, 134], [0, 130.5], [130.5, 0], [134, 0]], R)}`)
      : sv(285.75, 285.75, `${poly([[0, 84], [0, 40], [40, 0], [84, 0]], G)}${poly([[0, 97], [0, 93.5], [93.5, 0], [97, 0]], R)}`),
  },

};
