// کانسپت ۲ — «مدار» | فنی و مهندسی
// ایده: زبان بصری مهندسی برق — مسیرهای مدار چاپی، شبکهٔ نقطه‌ای، فیروزه‌ای به‌عنوان رنگ فناوری، اعداد و کدها با فونت مونو.
import { C, logo, logoPx, qr, phone, mail } from '../core.mjs';
import { D } from '../data.mjs';
import * as I from '../items.mjs';
import { dots, trace } from '../motifs.mjs';

const T = C.teal, N = C.navy, G = C.gold, L = '#F5F5F5', LN = '#D5DADF';
const sv = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}mm" height="${h}mm" style="position:absolute;inset:0">${body}</svg>`;
const fields3 = `<div class="f"><b>پروژه:</b><span class="dots"></span></div><div class="f"><b>کارفرما:</b><span class="dots"></span></div><div class="f"><b>تاریخ:</b><span class="dots"></span></div>`;

const css = `
.c-madar{--tb:${N};--th-bg:${T};--th-fg:#fff;--sec:${T};--bk-bg:${L};--bk-fg:${N};--strip:${T};--sender:${N}}
.c-madar .band{position:absolute;top:0;left:0;right:0;height:40mm;background-color:${L};border-bottom:.9mm solid ${T}}
.c-madar .band:before{content:"";position:absolute;left:0;top:0;bottom:0;width:58%;background-image:radial-gradient(circle,#C4CAD1 .3mm,transparent .36mm);background-size:4mm 4mm}
.c-madar .band:after{content:"";position:absolute;left:0;right:0;bottom:-1.4mm;height:.4mm;background:${G}}
.c-madar .docflow{padding-top:52mm}
.c-madar .doc:not(.letterhead) .band{height:26mm}
.c-madar .doc:not(.letterhead) .docflow{padding-top:34mm}
.c-madar .hd{position:absolute;top:0;right:20mm;left:27mm;height:40mm;display:flex;justify-content:space-between;align-items:center}
.c-madar .doc:not(.letterhead) .hd{height:26mm}
.c-madar .hd .co{width:86mm;text-align:left}
.c-madar .co-fa{font-size:13pt;font-weight:800;line-height:1.3}
.c-madar .co-en{font-size:7.2pt;font-weight:600;color:${C.g800};margin-top:1mm}
.c-madar .co-sl{font-size:8.4pt;font-weight:500;color:${T};margin-top:1mm}
.c-madar .meta{display:flex;gap:7mm;font-size:8.4pt}
.c-madar .meta .f{flex:1}
.c-madar .meta .f b{display:inline-flex;align-items:center;gap:1.5mm}
.c-madar .meta .f b:before{content:"";width:1.7mm;height:1.7mm;background:${T};border-radius:.3mm}
.c-madar .ft{padding-bottom:20mm;font-size:6.7pt;line-height:1.6}
.c-madar .ft-rule{height:.5mm;background:${T};margin-bottom:2.2mm}
.c-madar .ft-main{display:flex;gap:6mm}
.c-madar .ft-main>div{flex:1}
.c-madar .ft-main>div+div{flex:.8}
.c-madar .ft-main b{font-weight:700;color:${T}}
.c-madar .ft-legal{margin-top:1.4mm;padding-top:1.1mm;border-top:.2mm solid ${LN};color:${C.g800};font-size:6.5pt;display:flex;justify-content:space-between;gap:6mm}

/* کارت ویزیت */
.c-madar .cf{position:absolute;inset:0;background:#fff}
.c-madar .cf-logo{position:absolute;top:6mm;right:6mm}
.c-madar .cf-person{position:absolute;bottom:6.5mm;right:6mm;left:35mm}
.c-madar .cf-web{position:absolute;left:5mm;bottom:5mm;font-size:5.4pt;color:${T};background:#fff;border:.2mm solid ${T};border-radius:.6mm;padding:.7mm 1.4mm}
.c-madar .cbk{position:absolute;inset:0;background:${L};color:${N}}
.c-madar .cbk .lg{position:absolute;top:5.5mm;right:6mm}
.c-madar .cbk .rows{position:absolute;top:19.5mm;right:6mm;left:28mm}
.c-madar .cbk .q{position:absolute;bottom:7mm;left:6mm;width:17mm;text-align:center;font-size:5.6pt}
.c-madar .cbk .q .qr{display:block;margin:0 auto 1mm}
.c-madar .cbk .q span{display:block;text-align:center}

/* فولدر */
.c-madar .ff{position:absolute;inset:0;background:${L};color:${N}}
.c-madar .ff-logo{position:absolute;top:26mm;right:22mm}
.c-madar .ff-co{position:absolute;top:70mm;right:22mm;font-size:17pt;font-weight:800}
.c-madar .ff-sl{position:absolute;top:82mm;right:22mm;font-size:10.5pt;color:${T};font-weight:500}
.c-madar .ff-label{position:absolute;left:44mm;right:64mm;bottom:100mm;background:#fff;border:.35mm solid ${T};border-radius:2mm;padding:7mm 9mm;display:flex;flex-direction:column;gap:5.5mm;font-size:10pt}

/* بج */
.c-madar .bf{position:absolute;inset:0;background:#fff;text-align:center}
.c-madar .bf-top{height:22mm;display:flex;align-items:center;justify-content:center}
.c-madar .bf-photo{position:absolute;top:29mm;left:12mm;right:12mm;height:28mm;background:${L};border:.3mm solid ${T};border-radius:1.5mm;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
.c-madar .bf-name{position:absolute;top:60.5mm;left:3mm;right:3mm;font-size:8.4pt;font-weight:800;line-height:1.3}
.c-madar .bf-title{position:absolute;top:66mm;left:3mm;right:3mm;font-size:5.9pt;font-weight:500;color:${C.g800};line-height:1.35}
.c-madar .bf-id{position:absolute;top:72.6mm;left:0;right:0;font-size:5.8pt}
.c-madar .bf-kind{position:absolute;bottom:5.4mm;left:0;right:0;font-size:5.4pt;font-weight:700;color:${T}}

/* دفترچه */
.c-madar .nf{position:absolute;inset:0;background:${L};color:${N}}
.c-madar .nf-logo{position:absolute;top:20mm;left:16mm}
.c-madar .nf-sl{position:absolute;top:46mm;left:16mm;font-size:11.5pt;font-weight:700}
.c-madar .nf-en{position:absolute;top:53mm;left:16mm;font-size:6.4pt;color:${C.g800}}
.c-madar .nf-tag{position:absolute;bottom:12mm;right:22mm;font-size:8pt;color:${T};font-weight:600}

/* کاور گزارش */
.c-madar .rc{position:absolute;inset:0;background:#fff}
.c-madar .rc-top{position:absolute;top:22mm;right:20mm;left:25mm;display:flex;justify-content:space-between;align-items:flex-start}
.c-madar .rc-code{font-size:7.2pt;color:#fff;background:${T};padding:1.4mm 3mm;border-radius:.8mm;margin-top:2mm}
.c-madar .rc-kind{position:absolute;top:80mm;right:20mm;font-size:9.5pt;font-weight:700;color:${T};display:flex;align-items:center;gap:2mm}
.c-madar .rc-kind:before{content:"";width:2.4mm;height:2.4mm;background:${T};border-radius:.4mm}
.c-madar .rc-title{position:absolute;top:94mm;right:20mm;left:80mm;font-size:23pt;font-weight:800;line-height:1.35}
.c-madar .rc-title small{display:block;font-size:9pt;font-weight:500;color:${C.g800};margin-bottom:2mm}
.c-madar .rc-title .dots{display:block;width:100%;margin-top:5mm}
.c-madar .rc-fields{position:absolute;top:160mm;right:20mm;left:86mm}
.c-madar .rc-foot{position:absolute;bottom:16mm;right:20mm;font-size:8.5pt;color:${C.g800}}

/* امضای ایمیل */
.c-madar .es{width:640px;height:240px;background:#fff;border-top:5px solid ${T};display:flex;align-items:center;padding:23px 26px 0;gap:22px;direction:rtl;font-family:'Vazirmatn','Inter',sans-serif;color:${N}}
.c-madar .es-l{flex:none;padding-inline-end:22px;border-inline-end:1px solid ${LN}}
.c-madar .es-greet{font-size:12.5px;color:${C.g800};margin-bottom:3px}
.c-madar .es-name{font-size:20px;font-weight:800}
.c-madar .es-title{font-size:13px;font-weight:500;color:${C.g800};margin-top:2px}
.c-madar .es-co{font-size:13px;font-weight:700;color:${T};margin:4px 0 8px}
.c-madar .es-rows{display:flex;flex-direction:column;gap:3px;font-size:12.5px;color:${C.g800}}
.c-madar .es-rows>div{display:flex;align-items:baseline;gap:6px}
.c-madar .es-rows>div:before{content:"";flex:none;width:5px;height:5px;background:${T};border-radius:1px;transform:translateY(-2px)}
.c-madar .es-rows b{font-weight:600;color:${N}}
.c-madar .es-rows .ltr{font-family:'JetBrains Mono','Vazirmatn',monospace;font-size:11.5px}
.c-madar .pen{background:${N}}

/* اسلاید و شبکه‌های اجتماعی */
.c-madar .sl-band{position:absolute;top:0;left:0;right:0;height:44mm;background-color:${L};border-bottom:1mm solid ${T}}
.c-madar .sl-band:before{content:"";position:absolute;left:0;top:0;bottom:0;width:46%;background-image:radial-gradient(circle,#C4CAD1 .35mm,transparent .42mm);background-size:5mm 5mm}
.c-madar .sl-band:after{content:"";position:absolute;left:0;right:0;bottom:-1.8mm;height:.5mm;background:${G}}
.c-madar .sl-bar{position:absolute;top:0;bottom:0;left:0;width:3mm;background:${T}}
.c-madar .soc-bar{position:absolute;top:0;bottom:0;left:0;width:5mm;background:${T}}
.c-madar .soc-foot{left:26mm}
`;

const decor = () => `<div class="band"></div>
  ${sv(210, 297, `<rect x="0" y="0" width="3" height="297" fill="${T}"/>
    ${trace([[3, 268], [10, 268], [15, 273], [20, 273]], T, 0.45, 1.1)}
    ${trace([[3, 281], [8, 281], [14, 287], [20, 287]], T, 0.45, 1.1)}
    ${trace([[3, 255], [13, 255], [18, 260]], G, 0.45, 1.1)}`)}`;

export default {
  id: 'madar', cls: 'c-madar', num: 2, slug: '02-madar', name: 'مدار', sub: 'فنی و مهندسی',
  desc: 'زبان بصری مهندسی برق: مسیرهای مدار چاپی، شبکهٔ نقطه‌ای و فیروزه‌ای به‌عنوان رنگ فناوری. اعداد، کد اسناد و نشانی وب با فونت مونو. مناسب گزارش‌های فنی، پروپوزال، مستندات پروژه و ارتباط با کارفرمایان صنعتی.',
  use: ['گزارش‌های فنی و پروپوزال', 'مستندات پروژه و نقشه‌ها', 'ارتباط با کارفرمایان صنعتی'],
  palette: [[N, 'سرمه‌ای', '۵۰٪'], [T, 'فیروزه‌ای', '۳۰٪'], [L, 'خاکستری روشن', '۱۵٪'], [G, 'طلایی', '۵٪']],
  css,

  doc: {
    header: (kind) => `<div class="hd">
      <div class="lg">${logo('taglineColor', kind === 'letterhead' ? 44 : 32)}</div>
      <div class="co">
        <div class="co-fa">${D.companyFa}</div>
        <div class="co-en en">${D.companyEnFull}</div>
        <div class="co-sl">${D.sloganFa}</div>
      </div></div>
      ${kind === 'letterhead' ? `<div class="meta">
        <div class="f"><b>تاریخ:</b><span class="dots"></span></div>
        <div class="f"><b>شماره:</b><span class="dots"></span></div>
        <div class="f"><b>پیوست:</b><span class="dots"></span></div>
      </div>` : ''}`,
    footer: () => `<div class="ft">
      <div class="ft-rule"></div>
      <div class="ft-main">
        <div><b>نشانی:</b> ${D.hq.line} — کدپستی ${D.hq.postal}</div>
        <div><b>شعبه:</b> ${D.branch.line} — کدپستی ${D.branch.postal}</div>
        <div><b>تماس:</b> ${phone(D.phone)} · ${mail(D.email)} · <span class="ltr">${D.web}</span></div>
      </div>
      <div class="ft-legal"><span>شماره ثبت: ${D.ph.reg} · کد اقتصادی: ${D.ph.eco} · شناسه ملی: ${D.ph.nid}</span><span class="mono">${D.docCode}</span></div>
    </div>`,
    decor,
  },

  env: {
    logo: 'color',
    decor: (size) => {
      const dl = size === 'dl';
      const [w, h, k] = dl ? [110, 220, 1] : [229, 324, 1.5];
      return sv(w, h, `<rect x="${w - 3}" y="0" width="3" height="${h}" fill="${T}"/>
        ${trace([[w - 3, h - 56 * k], [w - 14 * k, h - 56 * k], [w - 24 * k, h - 46 * k], [w - 38 * k, h - 46 * k]], T, 0.45 * k, 1.1 * k)}
        ${trace([[w - 3, h - 42 * k], [w - 10 * k, h - 42 * k], [w - 22 * k, h - 30 * k], [w - 30 * k, h - 30 * k]], T, 0.45 * k, 1.1 * k)}
        ${trace([[w - 3, h - 28 * k], [w - 9 * k, h - 28 * k], [w - 17 * k, h - 20 * k], [w - 17 * k, h - 11 * k]], T, 0.45 * k, 1.1 * k)}
        ${trace([[w - 3, h - 14 * k], [w - 11 * k, h - 14 * k], [w - 19 * k, h - 6 * k], [w - 34 * k, h - 6 * k]], G, 0.45 * k, 1.1 * k)}`);
    },
  },

  cardFront: () => ({
    tw: 90, th: 55, marks: true,
    html: `<div class="cf">
      ${sv(90, 55, `${dots('m-dg1', 0, 0, 28, 55, 2.4, 0.2, '#B4BBC3')}
        <rect x="28" y="0" width=".45" height="55" fill="${T}"/>
        ${trace([[28, 8], [23, 8], [19, 12], [19, 21]], T, 0.35, 0.9)}
        ${trace([[28, 30], [24, 30], [20, 34], [13, 34]], T, 0.35, 0.9)}`)}
      <div class="cf-logo">${logo('color', 23)}</div>
      <div class="cf-person">${I.personBlock(this, { accent: T })}</div>
      <div class="cf-web mono">${D.web}</div>
    </div>`,
  }),
  cardBack: () => ({
    tw: 90, th: 55, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${L}"></div><div style="position:absolute;left:0;right:0;bottom:0;height:6mm;background:${T}"></div>`,
    html: `<div class="cbk">
      ${sv(90, 55, dots('m-dg2', 0, 0, 26, 22, 2.4, 0.2, '#B4BBC3'))}
      <div class="lg">${logo('color', 16)}</div>
      ${I.contactRows(this, { showSocial: false, addr: D.hq.card, size: '6.2pt', gap: '1.5mm' })}
      <div class="q">${qr(D.qrUrl, 17, N, '#fff')}<span class="ltr">${D.web}</span></div>
    </div>`,
  }),

  folderFront: () => ({
    tw: 220, th: 310, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${L}"></div><div style="position:absolute;left:0;top:0;bottom:0;width:11mm;background:${T}"></div>`,
    html: `<div class="ff">
      ${sv(220, 310, `${dots('m-dg3', 8, 62, 212, 248, 5, 0.28, '#C4CAD1')}${dots('m-dg3b', 8, 0, 132, 62, 5, 0.28, '#C4CAD1')}
        ${trace([[220, 236], [176, 236], [160, 252], [124, 252]], T, 0.7, 2)}
        ${trace([[220, 254], [186, 254], [170, 270], [140, 270]], T, 0.7, 2)}
        ${trace([[220, 272], [196, 272], [182, 286], [150, 286]], T, 0.7, 2)}
        ${trace([[220, 290], [204, 290], [196, 298], [170, 298]], T, 0.7, 2)}
        ${trace([[220, 218], [192, 218], [178, 232], [152, 232]], G, 0.7, 2)}`)}
      <div class="ff-logo">${logo('color', 46)}</div>
      <div class="ff-co">${D.companyFa}</div>
      <div class="ff-sl">${D.sloganFa}</div>
      <div class="ff-label">${fields3}</div>
    </div>`,
  }),

  badgeFront: () => ({
    tw: 54, th: 86, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:#fff"></div><div style="position:absolute;left:0;right:0;top:25mm;height:3mm;background:${T}"></div>`,
    html: `<div class="bf">
      <div class="bf-top">${logo('color', 20)}</div>
      <div class="bf-photo">${I.icon('user', 12, `color:${C.g500};margin-bottom:-1mm`)}</div>
      <div class="bf-name">${D.person.name}</div>
      <div class="bf-title">${D.person.title}</div>
      <div class="bf-id">شماره پرسنلی: <span class="dots" style="width:14mm"></span></div>
      <div class="bf-kind">کارت شناسایی</div>
    </div>`,
  }),

  notebookFront: () => ({
    tw: 148, th: 210, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${L}"></div><div style="position:absolute;right:0;top:0;bottom:0;width:17mm;background:${N}"></div>`,
    html: `<div class="nf">
      ${sv(148, 210, `${dots('m-dg4', 0, 50, 134, 160, 4, 0.25, '#C4CAD1')}
        ${trace([[0, 170], [22, 170], [34, 158], [60, 158]], T, 0.55, 1.5)}
        ${trace([[0, 184], [16, 184], [30, 198], [52, 198]], T, 0.55, 1.5)}
        ${trace([[0, 156], [30, 156], [40, 146], [40, 132]], G, 0.55, 1.5)}`)}
      <div class="nf-logo">${logo('color', 34)}</div>
      <div class="nf-sl">${D.sloganFa}</div>
      <div class="nf-en en">${D.sloganEn}</div>
      <div class="nf-tag">یادداشت</div>
    </div>`,
  }),

  reportCover: () => ({
    tw: 210, th: 297, marks: false,
    html: `<div class="rc">
      ${sv(210, 297, `<rect x="0" y="0" width="3" height="297" fill="${T}"/>
        ${dots('m-dg5', 3, 196, 77, 101, 5, 0.28, '#C4CAD1')}
        ${trace([[3, 214], [30, 214], [46, 230], [78, 230]], T, 0.6, 1.8)}
        ${trace([[3, 234], [22, 234], [42, 254], [70, 254]], T, 0.6, 1.8)}
        ${trace([[3, 256], [18, 256], [34, 272], [58, 272]], T, 0.6, 1.8)}
        ${trace([[3, 276], [14, 276], [26, 288], [44, 288]], G, 0.6, 1.8)}`)}
      <div class="rc-top">${logo('color', 42)}<div class="rc-code mono">${D.docCode}</div></div>
      <div class="rc-kind">گزارش فنی / پیشنهاد فنی</div>
      <div class="rc-title"><small>عنوان سند</small>عنوان پروژه یا گزارش<span class="dots"></span></div>
      <div class="rc-fields">${I.coverFields(this)}</div>
      <div class="rc-foot">${D.sloganFa} &nbsp;·&nbsp; <span class="ltr">${D.web}</span></div>
    </div>`,
  }),

  emailSig: () => `<div class="es">
    <div class="es-l">${logoPx('color', 146)}</div>
    <div>
      <div class="es-greet">${D.greet}</div>
      <div class="es-name">${D.person.nameFull}</div>
      <div class="es-title">${D.person.title}</div>
      <div class="es-co">${D.companyFa} (${D.brand})</div>
      <div class="es-rows">
        <div><b>تلفن:</b><span class="ltr">${D.phone}</span></div>
        <div><b>ایمیل:</b><span class="ltr">${D.email}</span></div>
        <div><b>وب‌سایت:</b><span class="ltr">${D.web}</span></div>
        <div><b>نشانی:</b><span>${D.hq.card}</span></div>
      </div>
    </div>
  </div>`,

  backDecor: {
    folder: sv(220, 310, `${dots('m-dgb1', 8, 0, 212, 250, 5, 0.28, '#C4CAD1')}
      ${trace([[8, 36], [40, 36], [56, 52], [100, 52]], T, 0.7, 2)}
      ${trace([[8, 58], [28, 58], [46, 76], [78, 76]], T, 0.7, 2)}
      ${trace([[8, 80], [20, 80], [34, 94], [34, 124]], T, 0.7, 2)}
      ${trace([[8, 22], [56, 22], [70, 36], [114, 36]], G, 0.7, 2)}
      <rect x="0" y="0" width="8" height="310" fill="${T}"/>`),
    notebook: sv(148, 210, `${dots('m-dgb2', 0, 0, 134, 160, 4, 0.25, '#C4CAD1')}
      ${trace([[0, 30], [24, 30], [36, 42], [62, 42]], T, 0.55, 1.5)}
      ${trace([[0, 50], [16, 50], [28, 62], [28, 84]], T, 0.55, 1.5)}
      <rect x="134" y="0" width="14" height="210" fill="${N}"/>`),
  },

  stamp: { ring: 'ticks', sep: 'square' },
  pen: { body: '#FFFFFF', grip: T, tip: T, point: '#9E9E9E', cap: T, clip: T, ring: G, logoSrc: '/assets/logos/xennic-logo-final.png', logoW: 16, logoX: 72, logoY: 11.7 },
  backLogo: 'color', badgeIcon: 'iconColor',

  slide: {
    titleBg: L, titleFg: N, titleLogo: 'color', contentBg: '#fff', contentFg: N, contentLogo: 'color',
    decor: (kind) => kind === 'title'
      ? `<div class="sl-band"></div>${sv(338.67, 190.5, `${trace([[0, 148], [14, 148], [20, 154], [34, 154]], T, 0.6, 1.6)}${trace([[0, 160], [10, 160], [16, 166], [28, 166]], G, 0.6, 1.6)}`)}`
      : `<div class="sl-bar"></div>${sv(338.67, 190.5, `${trace([[3, 148], [14, 148], [20, 154], [34, 154]], T, 0.6, 1.6)}${trace([[3, 160], [10, 160], [16, 166], [28, 166]], G, 0.6, 1.6)}`)}`,
  },
  social: {
    bg: N, fg: '#fff', acc: G, logo: 'dark',
    decor: (kind) => {
      const h = kind === 'story' ? 508 : 285.75, k = kind === 'story' ? 1.5 : 1;
      return `<div class="soc-bar"></div>${sv(285.75, h, `${dots('m-sd', 5, 0, 150, 92 * k, 12, 1.1, '#fff', 0.16)}
        ${trace([[5, 44 * k], [26 * k, 44 * k], [38 * k, 56 * k], [70 * k, 56 * k]], T, 1.3, 3.4, N)}
        ${trace([[5, 68 * k], [18 * k, 68 * k], [30 * k, 80 * k], [52 * k, 80 * k]], G, 1.3, 3.4, N)}`)}`;
    },
  },

};
