// کانسپت ۱ — «جرقه» | رسمی و کلاسیک
// ایده: سادگی رسمی برای مکاتبات، قراردادها و کارفرمایان سازمانی؛ آرک طلایی به‌عنوان تنها عنصر تزئینی.
import { C, logo, logoPx, qr, arc, svg, phone, mail } from '../core.mjs';
import { D } from '../data.mjs';
import * as I from '../items.mjs';

const css = `
.c-spark .docflow{padding-top:25mm}
.c-spark .hd{display:flex;justify-content:space-between;align-items:flex-start}
.c-spark .hd .co{width:80mm}
.c-spark .co-fa{font-size:13.5pt;font-weight:800;line-height:1.3}
.c-spark .co-en{font-size:7.4pt;font-weight:600;letter-spacing:.03em;color:${C.g800};margin-top:1mm}
.c-spark .co-sl{font-size:8.6pt;font-weight:500;color:${C.teal};margin-top:1.2mm}
.c-spark .meta{margin-top:3.6mm;display:flex;flex-direction:column;gap:1.5mm;font-size:8.6pt;width:52mm}
.c-spark .rule{margin-top:5mm}
.c-spark .rule i{display:block;height:.7mm;background:${C.navy}}
.c-spark .rule i+i{height:.35mm;background:${C.gold};margin-top:.8mm;width:40mm;margin-inline-end:auto}
.c-spark .ft{padding-bottom:20mm;font-size:7.4pt;line-height:1.7}
.c-spark .ft-rule{height:.3mm;background:${C.navy};margin-bottom:2.2mm}
.c-spark .ft-main{display:flex;justify-content:space-between;gap:8mm}
.c-spark .ft-r{flex:1}
.c-spark .ft-l{white-space:nowrap}
.c-spark .ft-b{color:${C.g800};margin-top:.4mm}
.c-spark .ft-legal{margin-top:1.4mm;padding-top:1.2mm;border-top:.2mm dotted ${C.g500};color:${C.g800};font-size:7pt}

/* کارت ویزیت */
.c-spark .cf{position:absolute;inset:0;background:#fff;padding:6mm}
.c-spark .cf-logo{position:absolute;top:6mm;right:6mm}
.c-spark .cf-person{position:absolute;bottom:6.5mm;right:6mm;left:26mm}
.c-spark .cf-person .bar{display:block;width:11mm;height:.9mm;background:${C.gold};margin-bottom:2.6mm;margin-inline-end:auto}
.c-spark .cbk{position:absolute;inset:0;background:${C.navy};color:#fff;padding:6mm}
.c-spark .cbk .lg{position:absolute;top:5.5mm;right:6mm}
.c-spark .cbk .rows{position:absolute;top:19.5mm;right:6mm;left:28mm}
.c-spark .cbk .q{position:absolute;bottom:6mm;left:6mm;width:17mm;text-align:center;font-size:5.6pt;color:#fff}
.c-spark .cbk .q .qr{display:block;margin:0 auto 1mm}
.c-spark .cbk .q span{display:block;text-align:center}

/* فولدر */
.c-spark .ff{position:absolute;inset:0;background:${C.navy};color:#fff}
.c-spark .ff-logo{position:absolute;top:88mm;left:0;right:0;display:flex;justify-content:center}
.c-spark .ff-co{position:absolute;top:122mm;left:0;right:0;text-align:center;font-size:16pt;font-weight:800}
.c-spark .ff-sl{position:absolute;top:133mm;left:0;right:0;text-align:center;font-size:10.5pt;color:${C.gold};font-weight:500}
.c-spark .ff-label{position:absolute;left:36mm;right:36mm;bottom:36mm;border:.35mm solid rgba(255,255,255,.6);border-radius:2.5mm;padding:7mm 9mm;display:flex;flex-direction:column;gap:5.5mm;font-size:10pt}

/* بج */
.c-spark .bf{position:absolute;inset:0;background:#fff;text-align:center}
.c-spark .bf-top{height:24mm;display:flex;align-items:center;justify-content:center}
.c-spark .bf-photo{position:absolute;top:28.5mm;left:14mm;right:14mm;height:30mm;background:${C.g100};border:.25mm solid ${C.g500};border-radius:1.5mm;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
.c-spark .bf-name{position:absolute;top:62.5mm;left:3mm;right:3mm;font-size:8.4pt;font-weight:800;line-height:1.3}
.c-spark .bf-title{position:absolute;top:68mm;left:3mm;right:3mm;font-size:5.9pt;font-weight:500;color:${C.g800};line-height:1.35}
.c-spark .bf-id{position:absolute;top:74.6mm;left:0;right:0;font-size:5.8pt}
.c-spark .bf-kind{position:absolute;bottom:5.4mm;left:0;right:0;font-size:5.4pt;font-weight:700;color:${C.teal}}

/* دفترچه */
.c-spark .nf{position:absolute;inset:0;background:${C.navy};color:#fff}
.c-spark .nf-logo{position:absolute;top:66mm;left:0;right:0;display:flex;justify-content:center}
.c-spark .nf-sl{position:absolute;top:92mm;left:0;right:0;text-align:center;font-size:11pt;font-weight:600;color:${C.gold}}
.c-spark .nf-en{position:absolute;top:99mm;left:0;right:0;text-align:center;font-size:6.6pt;letter-spacing:.06em;opacity:.75}
.c-spark .nf-tag{position:absolute;bottom:14mm;left:0;right:0;text-align:center;font-size:8pt;opacity:.7}

/* کاور گزارش */
.c-spark .rc{position:absolute;inset:0;background:#fff}
.c-spark .rc-top{position:absolute;top:22mm;right:20mm;left:25mm;display:flex;justify-content:space-between;align-items:flex-start}
.c-spark .rc-code{font-size:7.5pt;color:${C.teal};padding-top:3mm;direction:ltr}
.c-spark .rc-kind{position:absolute;top:86mm;right:20mm;font-size:10pt;font-weight:700;color:${C.teal};border:.35mm solid ${C.teal};border-radius:6mm;padding:1.4mm 5mm}
.c-spark .rc-title{position:absolute;top:104mm;right:20mm;left:100mm;font-size:23pt;font-weight:800;line-height:1.35}
.c-spark .rc-title small{display:block;font-size:9pt;font-weight:500;color:${C.g800};margin-bottom:2mm}
.c-spark .rc-title .dots{display:block;width:100%;margin-top:5mm}
.c-spark .rc-fields{position:absolute;top:168mm;right:20mm;left:100mm}
.c-spark .rc-foot{position:absolute;bottom:16mm;right:20mm;font-size:8.5pt;color:${C.g800}}

/* امضای ایمیل */
.c-spark .es{width:640px;height:240px;background:#fff;border:1px solid #E3E6EA;border-radius:10px;display:flex;align-items:center;padding:22px 26px;gap:22px;direction:rtl;font-family:'Vazirmatn','Inter',sans-serif;color:${C.navy}}
.c-spark .es .sep{width:2px;align-self:stretch;background:${C.gold};border-radius:2px}
.c-spark .es-greet{font-size:12.5px;color:${C.g800};margin-bottom:3px}
.c-spark .es-name{font-size:21px;font-weight:800}
.c-spark .es-title{font-size:13.5px;font-weight:500;color:${C.g800};margin-top:2px}
.c-spark .es-co{font-size:13.5px;font-weight:700;color:${C.teal};margin:5px 0 9px}
.c-spark .es-rows{display:flex;flex-direction:column;gap:3px;font-size:12.5px;color:${C.g800}}
.c-spark .es-rows b{font-weight:600;color:${C.navy};margin-inline-end:5px}

/* اسلاید و شبکه‌های اجتماعی */
.c-spark .slide.title .sl-title:before{content:"";display:block;width:18mm;height:1.2mm;background:${C.gold};margin-bottom:5mm}
.c-spark .sl-rule{height:1.3mm;background:linear-gradient(${C.navy} 0 62%,${C.gold} 62% 100%)}
`;

const decor = () => `<svg class="decor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm" style="position:absolute;inset:0">
  ${arc(0, 297, 20.5, 0, 90, C.gold, 0.8)}
  ${arc(0, 297, 15.5, 0, 90, C.teal, 0.4)}
</svg>`;

export default {
  id: 'spark', cls: 'c-spark', num: 1, slug: '01-spark', name: 'جرقه', sub: 'رسمی و کلاسیک',
  desc: 'سفید، سرمه‌ای و یک آرک طلایی. کمترین عنصر تزئینی، بیشترین رسمیت؛ مناسب مکاتبات اداری، قراردادها، مناقصه‌ها و کارفرمایان سازمانی (توانیر، شرکت‌های توزیع، صنایع).',
  use: ['مکاتبات رسمی و قراردادها', 'مناقصه و مزایده', 'کارفرمایان دولتی و سازمانی'],
  palette: [[C.navy, 'سرمه‌ای', '۶۰٪'], [C.gold, 'طلایی', '۳۰٪'], [C.teal, 'فیروزه‌ای', '۱۰٪'], [C.red, 'قرمز (جرقه)', 'تأکیدی']],
  css,

  doc: {
    header: (kind) => `<div class="hd">
      <div class="lg">${logo('taglineColor', kind === 'letterhead' ? 44 : 36)}</div>
      <div class="co">
        <div class="co-fa">${D.companyFa}</div>
        <div class="co-en en">${D.companyEnFull}</div>
        <div class="co-sl">${D.sloganFa}</div>
        ${kind === 'letterhead' ? `<div class="meta">
          <div class="f"><b>تاریخ:</b><span class="dots"></span></div>
          <div class="f"><b>شماره:</b><span class="dots"></span></div>
          <div class="f"><b>پیوست:</b><span class="dots"></span></div>
        </div>` : ''}
      </div></div>
      <div class="rule"><i></i><i></i></div>`,
    footer: () => `<div class="ft">
      <div class="ft-rule"></div>
      <div class="ft-main">
        <div class="ft-r">
          <div><b>نشانی:</b> ${D.hq.line} — کدپستی ${D.hq.postal}</div>
          ${D.showBranch ? `<div class="ft-b"><b>شعبه:</b> ${D.branch.line} — کدپستی ${D.branch.postal}</div>` : ''}
        </div>
        <div class="ft-l">
          <div>تلفن: ${phone(D.phone)}</div>
          <div>ایمیل: ${mail(D.email)}</div>
          <div>وب‌سایت: <span class="ltr">${D.web}</span></div>
        </div>
      </div>
      <div class="ft-legal">شماره ثبت: ${D.ph.reg} &nbsp;|&nbsp; کد اقتصادی: ${D.ph.eco} &nbsp;|&nbsp; شناسه ملی: ${D.ph.nid}</div>
    </div>`,
    decor,
  },

  env: {
    logo: 'color',
    decor: (size) => {
      const [w, h, r] = size === 'dl' ? [110, 220, 17] : [229, 324, 30];
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}mm" height="${h}mm" style="position:absolute;inset:0">
        ${arc(w, h, r, 270, 360, C.gold, size === 'dl' ? 0.8 : 1.1)}
        ${arc(w, h, r * 0.74, 270, 360, C.teal, size === 'dl' ? 0.4 : 0.5)}
      </svg>`;
    },
  },

  cardFront: () => ({
    tw: 90, th: 55, marks: true,
    html: `<div class="cf">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 55" width="90mm" height="55mm" style="position:absolute;inset:0">
        ${arc(0, 55, 18, 0, 90, C.gold, 0.7)}${arc(0, 55, 13.2, 0, 90, C.teal, 0.35)}
      </svg>
      <div class="cf-logo">${logo('color', 24)}</div>
      <div class="cf-person"><i class="bar"></i>${I.personBlock(this, { chip: `display:inline-block;background:${C.navy};padding:.45mm 1.8mm .55mm;border-radius:.7mm` })}</div>
    </div>`,
  }),
  cardBack: () => ({
    tw: 90, th: 55, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${C.navy}"></div>`,
    html: `<div class="cbk">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 55" width="90mm" height="55mm" style="position:absolute;inset:0">
        ${arc(0, 0, 15, 90, 180, C.gold, 0.6)}${arc(0, 0, 10.6, 90, 180, C.teal, 0.35)}
      </svg>
      <div class="lg">${logo('dark', 17)}</div>
      ${I.contactRows(this, { showSocial: false, addr: D.hq.card, size: '6.2pt', gap: '1.5mm' })}
      <div class="q">${qr(D.qrUrl, 17, '#FFFFFF')}<span class="ltr">${D.web}</span></div>
    </div>`,
  }),

  folderFront: () => ({
    tw: 220, th: 310, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${C.navy}"></div>`,
    html: `<div class="ff">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 310" width="220mm" height="310mm" style="position:absolute;inset:0">
        ${arc(0, 0, 118, 90, 180, C.gold, 0.9)}${arc(0, 0, 106, 90, 180, C.teal, 0.45)}
      </svg>
      <div class="ff-logo">${logo('dark', 44)}</div>
      <div class="ff-co">${D.companyFa}</div>
      <div class="ff-sl">${D.sloganFa}</div>
      <div class="ff-label">
        <div class="f"><b>پروژه:</b><span class="dots"></span></div>
        <div class="f"><b>کارفرما:</b><span class="dots"></span></div>
        <div class="f"><b>تاریخ:</b><span class="dots"></span></div>
      </div>
    </div>`,
  }),

  badgeFront: () => ({
    tw: 54, th: 86, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:#fff"></div><div style="position:absolute;left:0;right:0;top:0;height:30mm;background:${C.navy}"></div><div style="position:absolute;left:0;right:0;bottom:0;height:7mm;background:${C.gold}"></div>`,
    html: `<div class="bf">
      <div class="bf-top">${logo('dark', 21)}</div>
      <div class="bf-photo">${I.icon('user', 13, `color:${C.g500};margin-bottom:-1mm`)}</div>
      <div class="bf-name">${D.person.name}</div>
      <div class="bf-title">${D.person.title}</div>
      <div class="bf-id">شماره پرسنلی: <span class="dots" style="width:14mm"></span></div>
      <div class="bf-kind">کارت شناسایی</div>
    </div>`,
  }),

  notebookFront: () => ({
    tw: 148, th: 210, marks: true,
    bleedHtml: `<div style="position:absolute;inset:0;background:${C.navy}"></div>`,
    html: `<div class="nf">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 148 210" width="148mm" height="210mm" style="position:absolute;inset:0">
        ${arc(0, 0, 84, 90, 180, C.gold, 0.8)}${arc(0, 0, 74, 90, 180, C.teal, 0.4)}
        ${arc(148, 210, 44, 270, 360, C.gold, 0.6)}
      </svg>
      <div class="nf-logo">${logo('dark', 34)}</div>
      <div class="nf-sl">${D.sloganFa}</div>
      <div class="nf-en en">${D.sloganEn}</div>
      <div class="nf-tag">یادداشت</div>
    </div>`,
  }),

  reportCover: () => ({
    tw: 210, th: 297, marks: false,
    html: `<div class="rc">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm" style="position:absolute;inset:0">
        ${arc(0, 297, 98, 0, 90, C.gold, 1.2)}${arc(0, 297, 84, 0, 90, C.gold, 0.45)}${arc(0, 297, 70, 0, 90, C.teal, 0.45)}
      </svg>
      <div class="rc-top">${logo('color', 42)}<div class="rc-code mono">${D.docCode}</div></div>
      <div class="rc-kind">گزارش فنی / پیشنهاد فنی</div>
      <div class="rc-title"><small>عنوان سند</small>عنوان پروژه یا گزارش<span class="dots"></span></div>
      <div class="rc-fields">${I.coverFields(this)}</div>
      <div class="rc-foot">${D.sloganFa} &nbsp;·&nbsp; <span class="ltr">${D.web}</span></div>
    </div>`,
  }),

  emailSig: () => `<div class="es">
    <div>${logoPx('color', 150)}</div>
    <div class="sep"></div>
    <div>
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

  stamp: { ring: 'double', sep: 'diamond' },
  pen: { body: C.navy, grip: '#12283C', tip: C.gold, point: '#9E9E9E', cap: C.gold, clip: C.gold, ring: C.gold, logoSrc: '/assets/logos/xennic-logo-website-dark.png', logoW: 16, logoX: 72, logoY: 11.7 },
  backLogo: 'dark', badgeIcon: 'iconColor',

  slide: {
    titleBg: C.navy, titleFg: '#fff', titleLogo: 'dark', contentBg: '#fff', contentFg: C.navy, contentLogo: 'color',
    decor: (kind) => kind === 'title'
      ? svg(338.67, 190.5, `${arc(0, 0, 62, 90, 180, C.gold, 1.4)}${arc(0, 0, 52, 90, 180, C.gold, 0.55)}${arc(0, 0, 42, 90, 180, C.teal, 0.55)}`, 'style="position:absolute;inset:0"')
      : svg(338.67, 190.5, `${arc(0, 190.5, 17, 0, 90, C.gold, 0.9)}${arc(0, 190.5, 12.5, 0, 90, C.teal, 0.45)}`, 'style="position:absolute;inset:0"'),
  },
  social: {
    bg: C.navy, fg: '#fff', acc: C.gold, logo: 'dark',
    decor: (kind) => {
      const h = kind === 'story' ? 508 : 285.75, r = kind === 'story' ? 120 : 90;
      return svg(285.75, h, `${arc(0, 0, r, 90, 180, C.gold, 1.6)}${arc(0, 0, r * 0.84, 90, 180, C.gold, 0.7)}${arc(0, 0, r * 0.68, 90, 180, C.teal, 0.7)}`, 'style="position:absolute;inset:0"');
    },
  },

};
