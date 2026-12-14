// کانسپت ۴ — «شبکه» | مینیمال و ماژولار
// ایده: فضای سفید فراوان، خطوط نازک و آرک پیکسلی (شبکه‌ای از مربع‌های ماژولار)؛ تأکید بر تایپوگرافی و سیستم ۸ پیکسلی برند.
import { C, logo, logoPx, qr, phone, mail } from '../core.mjs';
import { D } from '../data.mjs';
import * as I from '../items.mjs';
import { frame, pixelArc } from '../motifs.mjs';

const T = C.teal, N = C.navy, G = C.gold, L = '#F5F5F5', LN = '#B8BEC6';
const sv = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}mm" height="${h}mm" style="position:absolute;inset:0">${body}</svg>`;
const fields3 = `<div class="f"><b>پروژه:</b><span class="dots"></span></div><div class="f"><b>کارفرما:</b><span class="dots"></span></div><div class="f"><b>تاریخ:</b><span class="dots"></span></div>`;
const px = (R, cell) => pixelArc(0, 220, R, cell, [N, G, T], 3);

const css = `
.c-shabakeh{--tb:${LN};--th-bg:#fff;--th-fg:${N};--sec:${T};--bk-bg:#fff;--bk-fg:${N};--strip:${T}}
.c-shabakeh .docflow{padding:25mm 22mm 0 25mm}
.c-shabakeh .hd{display:flex;justify-content:space-between;align-items:flex-start}
.c-shabakeh .hd .co{width:78mm}
.c-shabakeh .co-fa{font-size:11.5pt;font-weight:700;line-height:1.3}
.c-shabakeh .co-en{font-size:6.6pt;color:${C.g800};margin-top:.8mm}
.c-shabakeh .co-sl{font-size:7.6pt;color:${C.g800};margin-top:.8mm}
.c-shabakeh .rule{margin-top:5mm;height:.25mm;background:${N}}
.c-shabakeh .meta{margin-top:3mm;display:flex;gap:8mm;font-size:8pt;color:${C.g800}}
.c-shabakeh .meta .f{flex:1}
.c-shabakeh .meta b{font-weight:600;color:${N}}
.c-shabakeh .ft{padding-bottom:20mm;text-align:center;font-size:6.8pt;line-height:1.75;color:${C.g800}}
.c-shabakeh .ft-rule{height:.25mm;background:${N};margin-bottom:2.2mm}
.c-shabakeh .ft b{font-weight:600;color:${N}}
.c-shabakeh .ft-legal{font-size:6.3pt;color:${C.g800};margin-top:.5mm}

/* کارت ویزیت */
.c-shabakeh .cf{position:absolute;inset:0;background:#fff}
.c-shabakeh .cf-logo{position:absolute;top:6mm;right:6mm}
.c-shabakeh .cf-co{position:absolute;top:19mm;right:6mm;font-size:6pt;font-weight:600;color:${C.g800}}
.c-shabakeh .cf-person{position:absolute;bottom:6.5mm;right:6mm;left:24mm}
.c-shabakeh .cbk{position:absolute;inset:0;background:#fff;color:${N}}
.c-shabakeh .cbk .co{position:absolute;top:7mm;right:8mm;font-size:6.6pt;font-weight:700}
.c-shabakeh .cbk .rows{position:absolute;top:15.5mm;right:8mm;left:34mm}
.c-shabakeh .cbk .q{position:absolute;bottom:9mm;left:8mm;width:17mm;text-align:center;font-size:5.6pt}
.c-shabakeh .cbk .q .qr{display:block;margin:0 auto 1mm}
.c-shabakeh .cbk .q span{display:block;text-align:center}

/* فولدر */
.c-shabakeh .ff{position:absolute;inset:0;background:#fff;color:${N}}
.c-shabakeh .ff-logo{position:absolute;top:26mm;right:22mm}
.c-shabakeh .ff-co{position:absolute;top:66mm;right:22mm;font-size:15pt;font-weight:700}
.c-shabakeh .ff-sl{position:absolute;top:77mm;right:22mm;font-size:9.5pt;color:${T}}
.c-shabakeh .ff-label{position:absolute;left:112mm;right:22mm;bottom:52mm;display:flex;flex-direction:column;gap:7mm;font-size:10pt}

/* بج */
.c-shabakeh .bf{position:absolute;inset:0;background:#fff;text-align:center}
.c-shabakeh .bf-top{height:22mm;display:flex;align-items:center;justify-content:center}
.c-shabakeh .bf-photo{position:absolute;top:24mm;left:12mm;right:12mm;height:30mm;background:${L};border:.25mm solid ${LN};display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
.c-shabakeh .bf-name{position:absolute;top:58mm;left:3mm;right:3mm;font-size:8.4pt;font-weight:700;line-height:1.3}
.c-shabakeh .bf-title{position:absolute;top:63.5mm;left:3mm;right:3mm;font-size:5.9pt;font-weight:500;color:${C.g800};line-height:1.35}
.c-shabakeh .bf-id{position:absolute;top:70mm;left:0;right:0;font-size:5.8pt}
.c-shabakeh .bf-kind{position:absolute;bottom:5.4mm;left:0;right:0;font-size:5.4pt;font-weight:700;color:${T}}

/* دفترچه */
.c-shabakeh .nf{position:absolute;inset:0;background:#fff;color:${N}}
.c-shabakeh .nf-logo{position:absolute;top:18mm;right:18mm}
.c-shabakeh .nf-sl{position:absolute;top:58mm;right:18mm;font-size:13pt;font-weight:700}
.c-shabakeh .nf-en{position:absolute;top:66mm;right:18mm;font-size:6.4pt;color:${C.g800}}
.c-shabakeh .nf-tag{position:absolute;bottom:14mm;left:18mm;font-size:8pt;color:${T};font-weight:600}

/* کاور گزارش */
.c-shabakeh .rc{position:absolute;inset:0;background:#fff}
.c-shabakeh .rc-top{position:absolute;top:22mm;right:20mm;left:25mm;display:flex;justify-content:space-between;align-items:flex-start}
.c-shabakeh .rc-code{font-size:7.2pt;color:${C.g800};padding-top:3mm}
.c-shabakeh .rc-kind{position:absolute;top:80mm;right:20mm;font-size:9pt;font-weight:600;color:${T};letter-spacing:.02em}
.c-shabakeh .rc-title{position:absolute;top:92mm;right:20mm;left:84mm;font-size:24pt;font-weight:700;line-height:1.35}
.c-shabakeh .rc-title small{display:block;font-size:9pt;font-weight:500;color:${C.g800};margin-bottom:2mm}
.c-shabakeh .rc-title .dots{display:block;width:100%;margin-top:5mm}
.c-shabakeh .rc-fields{position:absolute;top:150mm;right:20mm;left:90mm}
.c-shabakeh .rc-foot{position:absolute;bottom:16mm;right:20mm;font-size:8.5pt;color:${C.g800}}

/* امضای ایمیل */
.c-shabakeh .es{position:relative;overflow:hidden;width:640px;height:240px;background:#fff;border-top:3px solid ${T};display:flex;align-items:center;padding:17px 26px;gap:22px;direction:rtl;font-family:'Vazirmatn','Inter',sans-serif;color:${N}}
.c-shabakeh .es-l,.c-shabakeh .es-t{position:relative}
.c-shabakeh .es-l{flex:none}
.c-shabakeh .es-greet{font-size:12.5px;color:${C.g800};margin-bottom:3px}
.c-shabakeh .es-name{font-size:20px;font-weight:700}
.c-shabakeh .es-title{font-size:13px;font-weight:500;color:${C.g800};margin-top:2px}
.c-shabakeh .es-co{font-size:13px;font-weight:600;color:${T};margin:5px 0 9px}
.c-shabakeh .es-rows{display:flex;flex-direction:column;gap:3px;font-size:12.5px;color:${C.g800}}
.c-shabakeh .es-rows b{font-weight:600;color:${N};margin-inline-end:5px}
.c-shabakeh .pen{background:${T}}

/* اسلاید و شبکه‌های اجتماعی */
.c-shabakeh .sl-foot{left:86mm}
.c-shabakeh .slide.content .sl-foot{left:38mm}
.c-shabakeh .soc-foot{left:126mm}
`;

const decor = () => sv(210, 297, pixelArc(0, 297, 26, 2.6, [N, G, T], 3));

export default {
  id: 'shabakeh', cls: 'c-shabakeh', num: 4, slug: '04-shabakeh', name: 'شبکه', sub: 'مینیمال و ماژولار',
  desc: 'فضای سفید فراوان، خطوط نازک و آرک پیکسلی ساخته‌شده از مربع‌های ماژولار (سیستم ۸ پیکسلی برند). سبک، امروزی و کم‌مصرف در چاپ؛ مناسب مکاتبات روزمره، یادداشت‌ها، دفترچه و ارتباط با مخاطبان جوان‌تر و دیجیتال.',
  use: ['مکاتبات روزمره و داخلی', 'دفترچه و یادداشت', 'ارتباط دیجیتال و شبکه‌های اجتماعی'],
  palette: [['#FFFFFF', 'سفید', '۷۰٪'], [N, 'سرمه‌ای', '۲۰٪'], [T, 'فیروزه‌ای', '۷٪'], [G, 'طلایی', '۳٪']],
  css,

  doc: {
    header: (kind) => `<div class="hd">
      <div class="lg">${logo('taglineColor', kind === 'letterhead' ? 42 : 36)}</div>
      <div class="co">
        <div class="co-fa">${D.companyFa}</div>
        <div class="co-en en">${D.companyEnFull}</div>
        <div class="co-sl">${D.sloganFa}</div>
      </div></div>
      <div class="rule"></div>
      ${kind === 'letterhead' ? `<div class="meta">
        <div class="f"><b>تاریخ:</b><span class="dots"></span></div>
        <div class="f"><b>شماره:</b><span class="dots"></span></div>
        <div class="f"><b>پیوست:</b><span class="dots"></span></div>
      </div>` : ''}`,
    footer: () => `<div class="ft">
      <div class="ft-rule"></div>
      <div><b>نشانی:</b> ${D.hq.line} — کدپستی ${D.hq.postal}</div>
      <div><b>شعبه:</b> ${D.branch.line} — کدپستی ${D.branch.postal}</div>
      <div><b>تلفن:</b> ${phone(D.phone)} &nbsp;·&nbsp; <b>ایمیل:</b> ${mail(D.email)} &nbsp;·&nbsp; <b>وب‌سایت:</b> <span class="ltr">${D.web}</span></div>
      <div class="ft-legal">شماره ثبت: ${D.ph.reg} · کد اقتصادی: ${D.ph.eco} · شناسه ملی: ${D.ph.nid}</div>
    </div>`,
    decor,
  },

  env: {
    logo: 'color',
    decor: (size) => {
      const dl = size === 'dl';
      const [w, h, m, R, cell] = dl ? [110, 220, 4, 26, 2.6] : [229, 324, 7, 44, 4.4];
      return sv(w, h, `${frame(m, m, w - 2 * m, h - 2 * m, N, 0.25)}${pixelArc(w, h, R, cell, [N, G, T], 3, 0.22, -1)}`);
    },
  },

  cardFront: () => ({
    tw: 90, th: 55, marks: true,
    html: `<div class="cf">
      ${sv(90, 55, pixelArc(0, 55, 18, 1.8, [N, G, T], 3))}
      <div class="cf-logo">${logo('color', 20)}</div>
      <div class="cf-person">${I.personBlock(this, { accent: T, nameSize: '10pt' })}</div>
    </div>`,
  }),
  cardBack: () => ({
    tw: 90, th: 55, marks: true,
    html: `<div class="cbk">
      ${sv(90, 55, `${frame(3, 3, 84, 49, N, 0.2)}<rect x="29.8" y="8" width=".2" height="39" fill="${LN}"/>`)}
      <div class="co">${D.companyFa}</div>
      ${I.contactRows(this, { showSocial: false, addr: D.hq.card, size: '6.2pt', gap: '1.5mm' })}
      <div class="q">${qr(D.qrUrl, 17)}<span class="ltr">${D.web}</span></div>
    </div>`,
  }),

  folderFront: () => ({
    tw: 220, th: 310, marks: true,
    html: `<div class="ff">
      ${sv(220, 310, pixelArc(0, 310, 96, 6, [N, G, T], 3))}
      <div class="ff-logo">${logo('color', 40)}</div>
      <div class="ff-co">${D.companyFa}</div>
      <div class="ff-sl">${D.sloganFa}</div>
      <div class="ff-label">${fields3}</div>
    </div>`,
  }),

  badgeFront: () => ({
    tw: 54, th: 86, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:#fff"></div><div style="position:absolute;left:0;right:0;top:0;height:4.2mm;background:${T}"></div>`,
    html: `<div class="bf">
      ${sv(54, 86, pixelArc(0, 86, 12, 1.5, [N, G, T], 3))}
      <div class="bf-top">${logo('color', 18)}</div>
      <div class="bf-photo">${I.icon('user', 13, `color:${C.g500};margin-bottom:-1mm`)}</div>
      <div class="bf-name">${D.person.name}</div>
      <div class="bf-title">${D.person.title}</div>
      <div class="bf-id">شماره پرسنلی: <span class="dots" style="width:14mm"></span></div>
      <div class="bf-kind">کارت شناسایی</div>
    </div>`,
  }),

  notebookFront: () => ({
    tw: 148, th: 210, marks: true,
    html: `<div class="nf">
      ${sv(148, 210, pixelArc(148, 210, 64, 4, [N, G, T], 3, 0.22, -1))}
      <div class="nf-logo">${logo('color', 30)}</div>
      <div class="nf-sl">${D.sloganFa}</div>
      <div class="nf-en en">${D.sloganEn}</div>
      <div class="nf-tag">یادداشت</div>
    </div>`,
  }),

  reportCover: () => ({
    tw: 210, th: 297, marks: false,
    html: `<div class="rc">
      ${sv(210, 297, pixelArc(0, 297, 112, 7, [N, G, T], 3))}
      <div class="rc-top">${logo('color', 38)}<div class="rc-code mono">${D.docCode}</div></div>
      <div class="rc-kind">گزارش فنی / پیشنهاد فنی</div>
      <div class="rc-title"><small>عنوان سند</small>عنوان پروژه یا گزارش<span class="dots"></span></div>
      <div class="rc-fields">${I.coverFields(this)}</div>
      <div class="rc-foot">${D.sloganFa} &nbsp;·&nbsp; <span class="ltr">${D.web}</span></div>
    </div>`,
  }),

  emailSig: () => `<div class="es">
    <svg width="640" height="237" viewBox="0 0 640 237" style="position:absolute;inset:0">${pixelArc(0, 237, 56, 7, [N, G, T], 3)}</svg>
    <div class="es-l">${logoPx('color', 130)}</div>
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
    folder: sv(220, 310, `<g transform="scale(1 -1)">${pixelArc(220, 0, 84, 6, [N, G, T], 3, 0.22, -1)}</g>`),
    notebook: sv(148, 210, `<g transform="scale(1 -1)">${pixelArc(0, 0, 52, 4, [N, G, T], 3)}</g>`),
  },

  stamp: { ring: 'dotted', sep: 'dot' },
  pen: { body: '#FFFFFF', grip: '#E9ECEF', tip: N, point: '#9E9E9E', cap: N, clip: N, ring: G, logoSrc: '/assets/logos/xennic-icon-color.png', logoW: 7.5, logoH: 6.75, logoX: 76, logoY: 11.6 },
  backLogo: 'color', badgeIcon: 'iconColor',

  slide: {
    titleBg: '#fff', titleFg: N, titleLogo: 'color', contentBg: '#fff', contentFg: N, contentLogo: 'color',
    decor: (kind) => kind === 'title'
      ? sv(338.67, 190.5, pixelArc(0, 190.5, 76, 6.5, [N, G, T], 3))
      : sv(338.67, 190.5, pixelArc(0, 190.5, 26, 4, [N, G, T], 3)),
  },
  social: {
    bg: '#fff', fg: N, acc: T, logo: 'color',
    decor: (kind) => {
      const h = kind === 'story' ? 508 : 285.75, ly = kind === 'story' ? 150 : 88;
      return sv(285.75, h, `<rect x="18" y="${ly}" width="249.75" height=".4" fill="${N}"/>${pixelArc(0, h, 112, 9, [N, G, T], 3)}`);
    },
  },

};
