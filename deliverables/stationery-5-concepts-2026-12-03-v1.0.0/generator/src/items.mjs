// قالب‌های مشترک اقلام ست اداری (محتوا و ساختار پایه) — ظاهر اختصاصی هر کانسپت
// از ماژول همان کانسپت تزریق می‌شود.
import { C, logo, qr, arc, arcPath, arcText, svg, phone, mail, FA, EN, MONO } from './core.mjs';
import { D } from './data.mjs';

const fa = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

// ── CSS مشترک اسناد A4 ──────────────────────────────────────────────────────
export const docCss = `
.doc{position:absolute;inset:0;font-size:9.5pt;line-height:1.55}
.docflow{position:absolute;inset:0;display:flex;flex-direction:column;padding:22mm 20mm 0 25mm}
.docbody{flex:1;display:flex;flex-direction:column;min-height:0}
.subject{display:flex;gap:2mm;align-items:baseline;font-size:10.5pt;font-weight:700;margin-top:9mm}
.subject .dots{flex:1}
.conf{display:flex;gap:5mm;align-items:center;font-size:7.3pt;color:${C.g800};margin-top:auto;padding:3mm 0 4mm}
.conf>span{display:inline-flex;align-items:center}
.conf .lbl{font-weight:600}
.f{display:flex;gap:1.5mm;align-items:baseline}
.f b{font-weight:600;white-space:nowrap}
.f .dots{flex:1}

/* فاکتور */
.inv-title{display:flex;justify-content:space-between;align-items:baseline;margin:6mm 0 3.5mm}
.inv-title .t{font-size:14pt;font-weight:800}
.inv-title .sn{font-size:8.5pt}
.inv-meta{display:flex;gap:8mm;margin-bottom:3.5mm}
.inv-meta .col{flex:1;display:flex;flex-direction:column;gap:1.7mm;font-size:8.4pt}
table.inv-table{width:100%;border-collapse:collapse;font-size:8.4pt;table-layout:fixed}
.inv-table th,.inv-table td{border:.25mm solid var(--tb,${C.navy});padding:1.3mm 1.4mm;text-align:center;vertical-align:middle}
.inv-table th{font-weight:700;background:var(--th-bg,${C.g100});color:var(--th-fg,${C.navy});height:9mm}
.inv-table td{height:7.6mm}
.inv-bottom{display:flex;gap:6mm;margin-top:3mm;align-items:flex-start}
.inv-tot{border-collapse:collapse;font-size:8.4pt;width:74mm}
.inv-tot th,.inv-tot td{border:.25mm solid var(--tb,${C.navy});padding:1.5mm 2mm}
.inv-tot th{text-align:right;font-weight:600;width:46mm}
.inv-tot td{width:28mm}
.inv-tot .sum th,.inv-tot .sum td{font-weight:800;background:var(--th-bg,${C.g100});color:var(--th-fg,${C.navy})}
.words{flex:1;font-size:8.4pt;display:flex;gap:1.5mm;align-items:baseline;padding-top:1.6mm}
.words .dots{flex:1}
.inv-sign{display:flex;gap:6mm;margin-top:4mm}
.inv-sign>div{flex:1;height:21mm;border:.25mm dashed var(--tb,${C.navy});border-radius:1.5mm;display:flex;justify-content:center;padding-top:2mm;font-size:8pt;font-weight:600}

/* صورت‌جلسه */
.min-head{display:flex;justify-content:space-between;align-items:flex-end;margin:4mm 0 2.5mm}
.min-head .t{font-size:15pt;font-weight:800}
.min-head .code{font-size:7.5pt;color:${C.g800}}
.min-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.6mm 7mm;font-size:8.4pt;margin-bottom:2.4mm}
.min-grid .f.wide{grid-column:span 3}
.min-sec{font-size:9pt;font-weight:700;margin:2mm 0 .8mm;display:flex;align-items:center;gap:2mm}
.min-sec:before{content:"";width:1.4mm;height:3.4mm;background:var(--sec,${C.gold});border-radius:.5mm}
.min-lines{display:flex;flex-direction:column;gap:4.2mm;padding-top:1mm}
.min-lines .dots{width:100%}
table.min-table{width:100%;border-collapse:collapse;font-size:8.2pt;table-layout:fixed}
.min-table th,.min-table td{border:.25mm solid var(--tb,${C.navy});padding:1.2mm 1.4mm;text-align:center}
.min-table th{font-weight:700;background:var(--th-bg,${C.g100});color:var(--th-fg,${C.navy})}
.min-table td{height:5.6mm}
.min-sign{display:flex;gap:6mm;margin-top:3mm}
.min-sign>div{flex:1;height:15mm;border:.25mm dashed var(--tb,${C.navy});border-radius:1.5mm;display:flex;justify-content:center;padding-top:1.6mm;font-size:7.8pt;font-weight:600}
.min-ctrl{margin-top:2.5mm;border:.25mm solid var(--tb,${C.navy});border-radius:1.2mm;padding:1.6mm 2.2mm;font-size:7.2pt;display:flex;flex-wrap:wrap;gap:1.2mm 6mm;align-items:center}
.min-ctrl b{font-weight:600}
.min-ctrl .st{display:inline-flex;align-items:center;gap:.6mm}

/* قرارداد */
.ct-head{display:flex;justify-content:space-between;align-items:flex-end;margin:4mm 0 2.5mm}
.ct-head .t{font-size:15pt;font-weight:800}
.ct-head .code{font-size:7.5pt;color:${C.g800}}
.ct-meta{display:flex;gap:7mm;font-size:8.4pt;margin-bottom:3mm}
.ct-meta .f{flex:1}
.ct-parties{display:flex;gap:6mm;margin-bottom:1.5mm}
.ct-party{flex:1;border:.25mm solid var(--tb,${C.navy});border-radius:1.2mm;padding:0 2.6mm 2.4mm;display:flex;flex-direction:column;gap:1.7mm;font-size:8.2pt;overflow:hidden}
.ct-party .pt{background:var(--th-bg,${C.g100});color:var(--th-fg,${C.navy});font-weight:700;font-size:8.8pt;margin:0 -2.6mm 1mm;padding:1.4mm 2.6mm}
.ct-party .f b{width:24mm}
table.ct-table{width:100%;border-collapse:collapse;font-size:8.2pt;table-layout:fixed}
.ct-table th,.ct-table td{border:.25mm solid var(--tb,${C.navy});padding:1.2mm 1.6mm;height:6.4mm}
.ct-table th{font-weight:600;background:var(--th-bg,${C.g100});color:var(--th-fg,${C.navy});text-align:right;width:34mm}
.ct-sign{display:flex;gap:6mm;margin-top:auto;padding-top:4mm}
.ct-sign>div{flex:1;height:23mm;border:.25mm dashed var(--tb,${C.navy});border-radius:1.5mm;display:flex;flex-direction:column;align-items:center;padding-top:1.8mm;font-size:8pt;font-weight:700;line-height:1.55}
.ct-sign small{font-weight:500;font-size:7pt;color:${C.g800}}

/* چک‌لیست */
.ck-table td.st{white-space:nowrap}
.ck-table .st span{display:inline-flex;align-items:center;gap:.5mm;margin-inline-end:2.4mm;font-size:7.4pt}
.ck-table .st .cb{width:2.3mm;height:2.3mm;margin-inline-end:.3mm;vertical-align:-.3mm}
.ck-table tr.grp td{background:var(--th-bg,${C.g100});color:var(--th-fg,${C.navy});font-weight:700;text-align:right;height:5.2mm;padding:0 1.6mm}

/* صفحهٔ محتوای گزارش / پروپوزال */
.rp-h1{font-size:13pt;font-weight:800;margin:5mm 0 2mm;display:flex;align-items:center;gap:2mm}
.rp-h1:first-child{margin-top:1mm}
.rp-h1:before{content:"";flex:none;width:1.6mm;height:4.6mm;background:var(--sec,${C.gold});border-radius:.5mm}
.rp-h2{font-size:10pt;font-weight:700;margin:3mm 0 1.5mm}
.rp-lines{display:flex;flex-direction:column;gap:4.2mm;padding-top:.5mm}
.rp-lines .dots{width:100%}
.rp-list{display:flex;flex-direction:column;gap:2.8mm;font-size:9pt;padding-inline-start:5mm}
.rp-list .li{display:flex;gap:2mm;align-items:baseline}
.rp-list .li:before{content:"";flex:none;width:1.5mm;height:1.5mm;background:var(--sec,${C.gold});border-radius:.3mm;transform:translateY(-.2mm)}
.rp-list .dots{flex:1}
table.rp-table{width:100%;border-collapse:collapse;font-size:8.2pt;table-layout:fixed;margin-top:1mm}
.rp-table th,.rp-table td{border:.25mm solid var(--tb,${C.navy});padding:1.2mm 1.4mm;text-align:center}
.rp-table th{font-weight:700;background:var(--th-bg,${C.g100});color:var(--th-fg,${C.navy})}
.rp-table td{height:6.2mm}
.rp-fig{margin-top:2mm;height:42mm;border:.25mm dashed var(--tb,${C.navy});border-radius:1.5mm;display:flex;align-items:center;justify-content:center;color:${C.g800};font-size:8.5pt;background:${C.g100}}
.rp-cap{font-size:7.6pt;color:${C.g800};text-align:center;margin-top:1.4mm}
.rp-pn{margin-top:auto;padding-top:3mm;font-size:7.6pt;color:${C.g800};display:flex;justify-content:space-between}
`;

// ── بدنهٔ اسناد ─────────────────────────────────────────────────────────────
export const letterheadBody = () => `
  <div class="subject"><span>موضوع:</span><span class="dots"></span></div>
  <div class="conf"><span class="lbl">سطح محرمانگی:</span><span><i class="cb"></i>عمومی</span><span><i class="cb"></i>داخلی</span><span><i class="cb"></i>محرمانه</span><span><i class="cb"></i>خیلی محرمانه</span></div>`;

export const invoiceBody = () => {
  const rows = Array.from({ length: 9 }, (_, i) => `<tr><td>${fa(i + 1)}</td><td></td><td></td><td></td><td></td><td></td></tr>`).join('');
  return `
  <div class="inv-title"><span class="t">صورتحساب فروش کالا و خدمات</span><span class="sn">شماره سریال: <span class="dots" style="width:26mm"></span></span></div>
  <div class="inv-meta">
    <div class="col">
      <div class="f"><b>تاریخ صدور:</b><span class="dots"></span></div>
      <div class="f"><b>شماره قرارداد / سفارش:</b><span class="dots"></span></div>
      <div class="f"><b>نام خریدار:</b><span class="dots"></span></div>
    </div>
    <div class="col">
      <div class="f"><b>نشانی خریدار:</b><span class="dots"></span></div>
      <div class="f"><b>تلفن:</b><span class="dots"></span></div>
      <div class="f"><b>کد اقتصادی / شناسه ملی خریدار:</b><span class="dots"></span></div>
    </div>
  </div>
  <table class="inv-table">
    <colgroup><col style="width:10mm"><col><col style="width:17mm"><col style="width:17mm"><col style="width:28mm"><col style="width:28mm"></colgroup>
    <thead><tr><th>ردیف</th><th>شرح کالا یا خدمات</th><th>واحد</th><th>مقدار</th><th>مبلغ واحد (ریال)</th><th>مبلغ کل (ریال)</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="inv-bottom">
    <div class="words"><b>مبلغ قابل پرداخت به حروف:</b><span class="dots"></span></div>
    <table class="inv-tot">
      <tr><th>جمع کل</th><td></td></tr>
      <tr><th>تخفیف</th><td></td></tr>
      <tr><th>مالیات بر ارزش افزوده (طبق قانون)</th><td></td></tr>
      <tr class="sum"><th>مبلغ قابل پرداخت</th><td></td></tr>
    </table>
  </div>
  <div class="inv-sign"><div>مهر و امضای فروشنده</div><div>مهر و امضای خریدار</div></div>`;
};

export const minutesBody = () => {
  const att = Array.from({ length: 4 }, (_, i) => `<tr><td>${fa(i + 1)}</td><td></td><td></td><td></td></tr>`).join('');
  const res = Array.from({ length: 4 }, (_, i) => `<tr><td>${fa(i + 1)}</td><td></td><td></td><td></td></tr>`).join('');
  const lines = (n) => `<div class="min-lines">${'<span class="dots"></span>'.repeat(n)}</div>`;
  return `
  <div class="min-head"><span class="t">صورت‌جلسه</span><span class="code">کد سند: <span class="mono">${D.docCode}</span></span></div>
  <div class="min-grid">
    <div class="f"><b>شماره جلسه:</b><span class="dots"></span></div>
    <div class="f"><b>تاریخ:</b><span class="dots"></span></div>
    <div class="f"><b>مکان:</b><span class="dots"></span></div>
    <div class="f"><b>ساعت شروع:</b><span class="dots"></span></div>
    <div class="f"><b>ساعت پایان:</b><span class="dots"></span></div>
    <div class="f"><b>دبیر جلسه:</b><span class="dots"></span></div>
    <div class="f wide"><b>موضوع جلسه:</b><span class="dots"></span></div>
  </div>
  <div class="min-sec">حاضران</div>
  <table class="min-table">
    <colgroup><col style="width:10mm"><col style="width:60mm"><col><col style="width:38mm"></colgroup>
    <thead><tr><th>ردیف</th><th>نام و نام خانوادگی</th><th>سمت / واحد</th><th>امضا</th></tr></thead>
    <tbody>${att}</tbody>
  </table>
  <div class="min-sec">دستور جلسه</div>${lines(2)}
  <div class="min-sec">مشروح مذاکرات</div>${lines(3)}
  <div class="min-sec">مصوبات</div>
  <table class="min-table">
    <colgroup><col style="width:10mm"><col><col style="width:40mm"><col style="width:28mm"></colgroup>
    <thead><tr><th>ردیف</th><th>شرح مصوبه</th><th>مسئول اجرا</th><th>مهلت</th></tr></thead>
    <tbody>${res}</tbody>
  </table>
  <div class="min-sign"><div>امضای دبیر جلسه</div><div>تأیید رئیس جلسه</div></div>
  <div class="min-ctrl">
    <span><b>نسخه:</b> <span class="dots" style="width:12mm"></span></span>
    <span><b>تهیه‌کننده:</b> <span class="dots" style="width:24mm"></span></span>
    <span><b>بازبین:</b> <span class="dots" style="width:24mm"></span></span>
    <span><b>تأییدکننده:</b> <span class="dots" style="width:24mm"></span></span>
    <span><b>تاریخ بازنگری بعدی:</b> <span class="dots" style="width:20mm"></span></span>
    <span class="st"><b>وضعیت سند:</b><span><i class="cb"></i>پیش‌نویس</span><span><i class="cb"></i>مصوب</span><span><i class="cb"></i>منسوخ</span></span>
    <span class="st"><b>پیوست:</b> <span class="dots" style="width:16mm"></span></span>
  </div>`;
};

export const contractBody = () => {
  const lines = (n) => `<div class="min-lines">${'<span class="dots"></span>'.repeat(n)}</div>`;
  return `
  <div class="ct-head"><span class="t">قرارداد</span><span class="code">کد سند: <span class="mono">${D.docCode}</span></span></div>
  <div class="ct-meta">
    <div class="f"><b>شماره قرارداد:</b><span class="dots"></span></div>
    <div class="f"><b>تاریخ انعقاد:</b><span class="dots"></span></div>
    <div class="f"><b>پیوست:</b><span class="dots"></span></div>
  </div>
  <div class="ct-parties">
    <div class="ct-party"><div class="pt">کارفرما</div>
      <div class="f"><b>شخص حقوقی:</b><span class="dots"></span></div>
      <div class="f"><b>نماینده:</b><span class="dots"></span></div>
      <div class="f"><b>سمت:</b><span class="dots"></span></div>
      <div class="f"><b>نشانی:</b><span class="dots"></span></div>
    </div>
    <div class="ct-party"><div class="pt">پیمانکار</div>
      <div class="f"><b>شخص حقوقی:</b><span>${D.companyFa}</span></div>
      <div class="f"><b>نماینده:</b><span>${D.person.nameFull}</span></div>
      <div class="f"><b>سمت:</b><span>${D.person.title}</span></div>
      <div class="f"><b>نشانی:</b><span>${D.hq.short}</span></div>
    </div>
  </div>
  <div class="min-sec">ماده ۱ — موضوع قرارداد</div>${lines(2)}
  <div class="min-sec">ماده ۲ — مدت، مبلغ و شرایط پرداخت</div>
  <table class="ct-table">
    <tr><th>مدت قرارداد</th><td></td><th>تاریخ شروع</th><td></td></tr>
    <tr><th>مبلغ قرارداد (ریال)</th><td></td><th>تاریخ پایان</th><td></td></tr>
    <tr><th>نحوه پرداخت</th><td colspan="3"></td></tr>
  </table>
  <div class="min-sec">ماده ۳ — تعهدات پیمانکار</div>${lines(2)}
  <div class="min-sec">ماده ۴ — تعهدات کارفرما</div>${lines(2)}
  <div class="min-sec">ماده ۵ — شرایط عمومی و حل اختلاف</div>${lines(2)}
  <div class="ct-sign">
    <div>کارفرما<small>نام و سمت نماینده</small><small>مهر و امضا</small></div>
    <div>پیمانکار<small>${D.person.nameFull}</small><small>مهر و امضا</small></div>
    <div>شاهد<small>نام و نام خانوادگی</small><small>امضا</small></div>
  </div>`;
};

export const checklistBody = () => {
  const groups = [
    ['الف) مدارک و مستندات', ['کامل بودن مدارک، نقشه‌ها و پیوست‌ها', 'تأیید مدارک توسط کارفرما / دستگاه نظارت', 'ثبت و بایگانی مستندات پروژه']],
    ['ب) طراحی و محاسبات', ['رعایت استانداردها و آیین‌نامه‌های مرتبط', 'بازبینی محاسبات و تطابق با نقشه‌ها', 'تأیید نهایی طراحی پیش از اجرا']],
    ['ج) اجرا و کنترل کیفیت', ['کنترل کیفیت مصالح و تجهیزات ورودی', 'تطابق اجرا با نقشه‌های مصوب', 'ثبت نتایج آزمون‌ها و بازرسی‌ها']],
    ['د) ایمنی و تحویل', ['رعایت الزامات ایمنی کارگاه (HSE)', 'رفع نواقص و تأیید نهایی کارفرما', 'تحویل نهایی و آموزش بهره‌بردار']],
  ];
  const st = '<span><i class="cb"></i>بله</span><span><i class="cb"></i>خیر</span><span><i class="cb"></i>نامربوط</span>';
  let n = 0;
  const rows = groups.map(([g, items]) => `<tr class="grp"><td colspan="4">${g}</td></tr>` + items.map((t) => `<tr><td>${fa(++n)}</td><td style="text-align:right">${t}</td><td class="st">${st}</td><td></td></tr>`).join('')).join('');
  return `
  <div class="min-head"><span class="t">چک‌لیست کنترل کیفیت</span><span class="code">کد سند: <span class="mono">${D.docCode}</span></span></div>
  <div class="min-grid">
    <div class="f"><b>پروژه:</b><span class="dots"></span></div>
    <div class="f"><b>واحد:</b><span class="dots"></span></div>
    <div class="f"><b>تاریخ:</b><span class="dots"></span></div>
    <div class="f"><b>نسخه:</b><span class="dots"></span></div>
    <div class="f"><b>تهیه‌کننده:</b><span class="dots"></span></div>
    <div class="f"><b>بازبین:</b><span class="dots"></span></div>
  </div>
  <table class="min-table ck-table">
    <colgroup><col style="width:10mm"><col><col style="width:50mm"><col style="width:40mm"></colgroup>
    <thead><tr><th>ردیف</th><th>شرح مورد بررسی</th><th>وضعیت</th><th>توضیحات</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="min-sign"><div>تهیه‌کننده</div><div>بازبین</div><div>تأییدکننده</div></div>
  <div class="min-ctrl">
    <span><b>نسخه:</b> <span class="dots" style="width:12mm"></span></span>
    <span><b>تاریخ بازنگری بعدی:</b> <span class="dots" style="width:20mm"></span></span>
    <span class="st"><b>وضعیت سند:</b><span><i class="cb"></i>پیش‌نویس</span><span><i class="cb"></i>مصوب</span><span><i class="cb"></i>منسوخ</span></span>
    <span class="st"><b>پیوست:</b> <span class="dots" style="width:16mm"></span></span>
  </div>`;
};

export const reportBody = () => {
  const lines = (n) => `<div class="rp-lines">${'<span class="dots"></span>'.repeat(n)}</div>`;
  const rows = D.services.map((t, i) => `<tr><td>${fa(i + 1)}</td><td style="text-align:right">${t}</td><td></td><td></td></tr>`).join('');
  return `
  <div class="rp-h1">۱. معرفی پروژه</div>${lines(3)}
  <div class="rp-h2">۱-۱. اهداف و دامنهٔ کار</div>
  <div class="rp-list">${'<div class="li"><span>هدف یا دامنهٔ کار</span><span class="dots"></span></div>'.repeat(3)}</div>
  <div class="rp-h1">۲. شرح خدمات</div>
  <table class="rp-table">
    <colgroup><col style="width:10mm"><col><col style="width:44mm"><col style="width:34mm"></colgroup>
    <thead><tr><th>ردیف</th><th>شرح خدمت</th><th>خروجی</th><th>زمان‌بندی</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="rp-h1">۳. برآورد اولیه</div>
  <div class="rp-fig">تصویر / نمودار</div>
  <div class="rp-cap">شکل ۱ — عنوان نمودار یا تصویر</div>
  <div class="rp-pn"><span>${D.companyFa} (${D.brand})</span><span>صفحهٔ ۲</span></div>`;
};

export function docSheet(c, kind) {
  const body = kind === 'letterhead' ? letterheadBody() : kind === 'invoice' ? invoiceBody() : kind === 'contract' ? contractBody() : kind === 'checklist' ? checklistBody() : kind === 'report' ? reportBody() : minutesBody();
  return {
    tw: 210, th: 297, marks: false,
    html: `<div class="doc ${c.cls} ${kind}">${c.doc.decor()}<div class="docflow">${c.doc.header(kind)}<div class="docbody ${kind}">${body}</div>${c.doc.footer()}</div></div>`,
  };
}

// ── پاکت نامه ───────────────────────────────────────────────────────────────
export const envCss = `
.env{position:absolute;inset:0;font-size:8pt;line-height:1.5}
.env-logo{position:absolute;top:var(--m);right:var(--m)}
.env-stamp{position:absolute;top:var(--m);left:var(--m);width:var(--sw);height:var(--sh);border:.3mm dashed ${C.g500};border-radius:1.2mm;display:flex;align-items:center;justify-content:center;color:${C.g800};font-size:6.6pt}
.env-rec{position:absolute;top:var(--rt);right:var(--m);width:var(--rw);display:flex;flex-direction:column;gap:var(--rg);font-size:var(--rf)}
.env-rec .pc{align-items:center;gap:2mm}
.pb{display:inline-block;width:var(--pb);height:calc(var(--pb)*1.25);border:.28mm solid ${C.navy};border-radius:.6mm}
.env-sender{position:absolute;bottom:var(--m);left:var(--m);width:var(--sw2);font-size:var(--sf);color:var(--sender,${C.navy});display:flex;flex-direction:column;gap:.7mm}
.env-sender .sn{font-weight:700;font-size:calc(var(--sf)*1.08)}
`;

export function envelopeSheet(c, size) {
  const dl = size === 'dl';
  const tw = dl ? 110 : 229, th = dl ? 220 : 324;
  const m = c.env.margin ? c.env.margin(dl) : dl ? '8mm' : '15mm';
  const vars = dl
    ? `--m:${m};--sw:22mm;--sh:26mm;--sw2:62mm;--rt:92mm;--rw:74mm;--rg:4.6mm;--rf:7.6pt;--pb:4.6mm;--sf:6.3pt`
    : `--m:${m};--sw:30mm;--sh:36mm;--sw2:120mm;--rt:140mm;--rw:150mm;--rg:6.5mm;--rf:10pt;--pb:7mm;--sf:8.6pt`;
  const boxes = '<i class="pb"></i>'.repeat(10);
  return {
    tw, th, marks: true, bleedHtml: c.env.bleed ? c.env.bleed(size) : '',
    html: `<div class="env ${c.cls} ${size}" style="${vars}">
      ${c.env.decor(size)}
      <div class="env-logo">${logo(c.env.logo, dl ? 30 : 46)}</div>
      <div class="env-stamp">محل الصاق تمبر</div>
      <div class="env-rec">
        <div class="f"><b>گیرنده:</b><span class="dots"></span></div>
        <div class="f"><span class="dots"></span></div>
        <div class="f"><span class="dots"></span></div>
        <div class="f pc"><b>کدپستی:</b><span class="ltr">${boxes}</span></div>
      </div>
      <div class="env-sender">
        <div class="sn">${D.companyFa}</div>
        <div>${D.hq.short}</div>
        <div>تلفن: ${phone(D.phone)} &nbsp;|&nbsp; کدپستی: ${D.hq.postal}</div>
        <div>${mail(D.email)} &nbsp;|&nbsp; <span class="ltr">${D.web}</span></div>
      </div>
    </div>`,
  };
}

// ── مهر گرد شرکت (L1-BRD-002 §6.6) ─────────────────────────────────────────
export function stampSvg(c) {
  const col = C.navy;
  const s = c.stamp || {};
  const ring = s.ring || 'double';
  const sep = s.sep || 'diamond';
  const R = 20;
  const persian = arcText({ font: 'vazirmatn-arabic-700-normal.woff2', text: D.companyFa, size: 3.25, radius: 15.15, center: 0, side: 'top' });
  const latin = arcText({ font: 'inter-latin-600-normal.woff2', text: 'ZAR NOOR NIROO YEKTA CO.', size: 2.05, radius: 17.55, center: 180, side: 'bottom', tracking: 0.22 });
  const seps = [-90, 90].map((a) => {
    const x = (16.6 * Math.sin((a * Math.PI) / 180)).toFixed(2), y = (-16.6 * Math.cos((a * Math.PI) / 180)).toFixed(2);
    if (sep === 'diamond') return `<rect x="${x - 0.75}" y="${y - 0.75}" width="1.5" height="1.5" fill="${col}" transform="rotate(45 ${x} ${y})"/>`;
    if (sep === 'dot') return `<circle cx="${x}" cy="${y}" r=".8" fill="${col}"/>`;
    if (sep === 'square') return `<rect x="${x - 0.7}" y="${y - 0.7}" width="1.4" height="1.4" fill="${col}"/>`;
    if (sep === 'spark') return `<path d="M${x} ${y - 1.3}L${+x + 0.45} ${y - 0.45}L${+x + 1.3} ${y}L${+x + 0.45} ${+y + 0.45}L${x} ${+y + 1.3}L${x - 0.45} ${+y + 0.45}L${x - 1.3} ${y}L${x - 0.45} ${y - 0.45}Z" fill="${col}"/>`;
    return `<circle cx="${x}" cy="${y}" r=".8" fill="${col}"/>`;
  }).join('');
  let outer = `<circle r="${R}" fill="none" stroke="${col}" stroke-width=".65"/>`;
  if (ring === 'double') outer += `<circle r="18.95" fill="none" stroke="${col}" stroke-width=".22"/>`;
  if (ring === 'ticks') {
    let t = '';
    for (let a = 0; a < 360; a += 6) {
      const r0 = 18.6, r1 = a % 30 === 0 ? 19.6 : 19.15;
      t += `<path d="M${(r0 * Math.sin((a * Math.PI) / 180)).toFixed(2)} ${(-r0 * Math.cos((a * Math.PI) / 180)).toFixed(2)}L${(r1 * Math.sin((a * Math.PI) / 180)).toFixed(2)} ${(-r1 * Math.cos((a * Math.PI) / 180)).toFixed(2)}" stroke="${col}" stroke-width=".18"/>`;
    }
    outer += t;
  }
  if (ring === 'dashed') outer += `<circle r="18.9" fill="none" stroke="${col}" stroke-width=".25" stroke-dasharray="1.1 .8"/>`;
  if (ring === 'dotted') outer += `<circle r="18.85" fill="none" stroke="${col}" stroke-width=".5" stroke-dasharray="0.01 1.25" stroke-linecap="round"/>`;
  if (ring === 'sun') {
    let t = '';
    for (let a = 0; a < 360; a += 10) {
      const r0 = 18.7, r1 = 19.7;
      t += `<path d="M${(r0 * Math.sin((a * Math.PI) / 180)).toFixed(2)} ${(-r0 * Math.cos((a * Math.PI) / 180)).toFixed(2)}L${(r1 * Math.sin((a * Math.PI) / 180)).toFixed(2)} ${(-r1 * Math.cos((a * Math.PI) / 180)).toFixed(2)}" stroke="${col}" stroke-width=".35" stroke-linecap="round"/>`;
    }
    outer += t;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-21 -21 42 42" width="40mm" height="40mm" style="color:${col}">
    ${outer}
    <g fill="${col}">${persian}</g>
    <g fill="${col}">${latin}</g>
    ${seps}
    <circle r="13.35" fill="none" stroke="${col}" stroke-width=".24"/>
    <image href="/assets/logos/derived/xennic-logo-mono-navy.png" x="-9.6" y="-7.4" width="19.2" height="9.6"/>
    <path d="M-8.2 4.1H8.2" stroke="${col}" stroke-width=".2"/>
    <text x="0" y="7.1" text-anchor="middle" direction="rtl" font-family="'Vazirmatn'" font-weight="700" font-size="1.95" fill="${col}">شماره ثبت: ${D.ph.reg}</text>
    <text x="0" y="10.3" text-anchor="middle" direction="rtl" font-family="'Vazirmatn'" font-weight="500" font-size="1.55" fill="${col}">تهران</text>
  </svg>`;
}

export function stampSheet(c) {
  return {
    tw: 50, th: 50, marks: false,
    html: `<div class="stamp ${c.cls}" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">${stampSvg(c)}</div>`,
  };
}

// ── پشت فولدر / دفترچه / بج (مشترک با کلاس‌های تم) ─────────────────────────
export const backCss = `
.folder-back{position:absolute;inset:0;background:var(--bk-bg,${C.navy});color:var(--bk-fg,#fff)}
.folder-back .in{position:absolute;right:14mm;left:14mm;bottom:14mm;display:flex;justify-content:space-between;align-items:flex-end;gap:10mm;font-size:7.6pt;line-height:1.7}
.folder-back .tx{max-width:120mm}
.folder-back .tx b{font-weight:700}
.nb-back{position:absolute;inset:0;background:var(--bk-bg,${C.navy});color:var(--bk-fg,#fff)}
.nb-back .in{position:absolute;right:14mm;left:14mm;bottom:12mm;text-align:center;font-size:7pt;line-height:1.8}
.nb-back .in .logo{margin:0 auto 5.5mm}
.badge-back{position:absolute;inset:0;background:#fff;color:${C.navy};text-align:center;font-size:5.6pt;line-height:1.55;padding:6mm 4mm 0}
.badge-back .logo{margin:0 auto 5.2mm}
.badge-back .co{font-weight:700;font-size:6.3pt;margin-bottom:1mm}
.badge-back .qr{margin:3mm auto 2mm}
.badge-back .note{margin-top:2mm;color:${C.g800};font-size:5.2pt}
.badge-back .strip{position:absolute;left:0;right:0;bottom:0;height:4mm;background:var(--strip,${C.gold})}
`;

export function folderBackSheet(c) {
  return {
    tw: 220, th: 310, marks: true, bleedHtml: `<div style="position:absolute;inset:0;background:var(--bk-bg,${C.navy})"></div>`,
    html: `<div class="folder-back ${c.cls}">${c.backDecor?.folder || ''}
      <div class="in">
        <div class="tx"><b>${D.companyFa}</b><br>${D.hq.short} — کدپستی ${D.hq.postal}<br>تلفن: ${phone(D.phone)} &nbsp;|&nbsp; ${mail(D.email)} &nbsp;|&nbsp; <span class="ltr">${D.web}</span></div>
        <div>${logo(c.backLogo || 'dark', 28)}</div>
      </div>
    </div>`,
  };
}

export function notebookBackSheet(c) {
  return {
    tw: 148, th: 210, marks: true, bleedHtml: `<div style="position:absolute;inset:0;background:var(--bk-bg,${C.navy})"></div>`,
    html: `<div class="nb-back ${c.cls}">${c.backDecor?.notebook || ''}<div class="in">${logo(c.backLogo || 'dark', 22)}<div>${D.companyFa}</div><div class="ltr">${D.web}</div></div></div>`,
  };
}

export function badgeBackSheet(c) {
  return {
    tw: 54, th: 86, marks: true, bleedHtml: c.backBleed?.badge || '',
    html: `<div class="badge-back ${c.cls}">${c.backDecor?.badge || ''}
      ${logo(c.badgeIcon || 'iconColor', 13)}
      <div class="co">${D.companyFa}</div>
      <div>کارت شناسایی پرسنل</div>
      ${qr(D.qrUrl, 17)}
      <div>${D.hq.short}</div>
      <div>تلفن: ${phone(D.phone)}</div>
      <div class="ltr">${D.web}</div>
      <div class="note">در صورت یافتن کارت، لطفاً با شمارهٔ ${phone(D.phone)} تماس بگیرید.</div>
      <div class="strip"></div>
    </div>`,
  };
}

// ── آیکون‌های خطی (سبک خطی، ۲px، گوشهٔ گرد — L1-BRD-002 §5.2) ───────────────
export const icons = {
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h3l2 5-2 1.5a11 11 0 0 0 5.5 5.5L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>`,
  web: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
  post: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h4M7 13h4M15 9h2M15 13h2"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8.5" r="4.2"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg>`,
};
export const icon = (name, size, style = '') => `<span class="ic" style="display:inline-block;width:${size}mm;height:${size}mm;${style}">${icons[name]}</span>`;

// ── ردیف‌های تماس (کارت ویزیت، امضای ایمیل) ─────────────────────────────────
export const contactRows = (c, { color = 'inherit', size = '6.4pt', gap = '1.7mm', showAddr = true, showSocial = true, addr = D.hq.short, postal = true } = {}) => `
  <div class="rows" style="display:flex;flex-direction:column;gap:${gap};font-size:${size};color:${color};line-height:1.45">
    <div class="r">${icon('phone', 3.1)}<span class="ltr">${D.phone}</span></div>
    <div class="r">${icon('mail', 3.1)}<span class="ltr">${D.email}</span></div>
    <div class="r">${icon('web', 3.1)}<span class="ltr">${D.web}</span></div>
    ${showAddr ? `<div class="r">${icon('pin', 3.1)}<span>${addr}${postal ? ` — کدپستی ${D.hq.postal}` : ''}</span></div>` : ''}
    ${showSocial && D.showSocial ? `<div class="r">${icon('user', 3.1)}<span class="ltr">${D.social.ig} &nbsp;·&nbsp; ${D.social.tg} &nbsp;·&nbsp; ${D.social.li}</span></div>` : ''}
  </div>`;

export const rowsCss = `
.rows .r{display:flex;gap:1.6mm;align-items:flex-start}
.rows .ltr{white-space:nowrap}
.rows .ic{flex:none;margin-top:.15mm}
.rows .ic svg{display:block;width:100%;height:100%}
`;

// ── بلوک نام روی کارت ویزیت ─────────────────────────────────────────────────
export const personBlock = (c, { color = 'inherit', accent = C.gold, nameSize = '10.5pt', titleSize = '7pt', specSize = '6.6pt', chip = '' } = {}) => `
  <div class="person" style="color:${color}">
    <div style="font-size:${nameSize};font-weight:800;line-height:1.3">${D.person.nameFull}</div>
    <div style="font-size:${titleSize};font-weight:500;margin-top:.8mm;opacity:.92">${D.person.title}</div>
    <div style="font-size:${specSize};font-weight:600;margin-top:.6mm;color:${accent};${chip}">${D.person.specialty}</div>
  </div>`;

// ── فیلدهای کاور گزارش ─────────────────────────────────────────────────────
export const coverFields = (c, { color = 'inherit', dot = 'currentColor', w = '62mm' } = {}) => `
  <div class="cv-fields" style="display:flex;flex-direction:column;gap:3.4mm;font-size:9.5pt;color:${color}">
    <div class="f"><b>نام پروژه:</b><span class="dots" style="width:${w}"></span></div>
    <div class="f"><b>کارفرما:</b><span class="dots" style="width:${w}"></span></div>
    <div class="f"><b>تهیه‌کننده:</b><span class="dots" style="width:${w}"></span></div>
    <div class="f"><b>تاریخ:</b><span class="dots" style="width:${w}"></span></div>
    <div class="f"><b>نسخه:</b><span class="dots" style="width:${w}"></span></div>
    <div class="f"><b>سطح محرمانگی:</b><span><i class="cb"></i>عمومی</span><span><i class="cb"></i>داخلی</span><span><i class="cb"></i>محرمانه</span></div>
  </div>`;

// ── خودکار (پیش‌نمایش برداری) ───────────────────────────────────────────────
export function penSvg(c) {
  const p = c.pen;
  // بدنه: x=34..136، قطر 10.6mm؛ نوک تا x=14؛ گیره و دکمه در انتها
  const body = `<rect x="34" y="9.7" width="102" height="10.6" rx="2.2" fill="${p.body}"/>`;
  const hl = `<rect x="34" y="9.7" width="102" height="3.1" rx="1.6" fill="#fff" opacity=".14"/>`;
  const grip = `<path d="M36.2 9.7H56V20.3H36.2a2.2 2.2 0 0 1-2.2-2.2V11.9a2.2 2.2 0 0 1 2.2-2.2Z" fill="${p.grip}"/>` +
    [38, 41, 44, 47, 50, 53].map((x) => `<path d="M${x} 10.4V19.6" stroke="${p.body}" stroke-opacity=".35" stroke-width=".35"/>`).join('');
  const tip = `<path d="M34 10.1 18.2 13.9V16.1L34 19.9Z" fill="${p.tip}"/><path d="M18.2 14.3 14.6 14.7V15.3L18.2 15.7Z" fill="${p.point}"/>`;
  const cap = `<rect x="134" y="10.6" width="8.5" height="8.8" rx="2.4" fill="${p.cap}"/><rect x="142.5" y="12.6" width="4.2" height="4.8" rx="1.6" fill="${p.tip}"/>`;
  const clip = `<path d="M96 9.7V7.2a1.6 1.6 0 0 1 1.6-1.6h30.2a1.8 1.8 0 0 1 1.8 1.8v1.1h-30.8v1.2Z" fill="${p.clip}"/>`;
  const ring = `<rect x="56" y="9.7" width="1.6" height="10.6" fill="${p.ring}"/><rect x="132" y="9.7" width="1.6" height="10.6" fill="${p.ring}"/>`;
  const lg = `<image href="${p.logoSrc}" x="${p.logoX ?? 72}" y="${p.logoY ?? 11.3}" width="${p.logoW ?? 15}" height="${p.logoH ?? (p.logoW ?? 15) / 2}"/>`;
  const shadow = `<ellipse cx="76" cy="22.6" rx="64" ry="1.5" fill="#0D1B2A" opacity=".1"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 30" width="150mm" height="30mm">${shadow}${tip}${body}${grip}${hl}${ring}${lg}${cap}${clip}</svg>`;
}
export function penSheet(c) {
  return { tw: 150, th: 30, marks: false, html: `<div class="pen ${c.cls}" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">${penSvg(c)}</div>` };
}

// ── اسلاید پاورپوینت (۱۶:۹) و پست/استوری شبکه‌های اجتماعی ─────────────────
export const slideCss = `
.slide{position:absolute;inset:0;background:var(--bg);color:var(--fg);font-size:10pt;line-height:1.6;overflow:hidden}
.sl-logo{position:absolute;top:16mm;right:20mm}
.sl-title{position:absolute;top:72mm;right:20mm;left:76mm;font-size:32pt;font-weight:800;line-height:1.35}
.sl-title small{display:block;font-size:12pt;font-weight:500;opacity:.85;margin-bottom:3mm}
.sl-title .dots{display:block;width:100%;margin-top:8mm}
.sl-sub{position:absolute;top:140mm;right:20mm;width:112mm;display:flex;flex-direction:column;gap:3mm;font-size:11pt}
.sl-foot{position:absolute;left:20mm;right:20mm;bottom:11mm;display:flex;justify-content:space-between;align-items:center;font-size:8.5pt;opacity:.9}
.sl-head{position:absolute;top:14mm;right:20mm;left:20mm;display:flex;justify-content:space-between;align-items:center}
.sl-h1{font-size:21pt;font-weight:800}
.sl-rule{position:absolute;top:33.5mm;right:20mm;left:20mm;height:.6mm;background:var(--sec,${C.gold})}
.sl-body{position:absolute;top:44mm;right:20mm;left:20mm;bottom:26mm;display:flex;gap:16mm}
.sl-bullets{flex:1.25;display:flex;flex-direction:column;gap:9mm;font-size:13.5pt;padding-top:2mm}
.sl-bullets .b{display:flex;gap:3mm;align-items:baseline}
.sl-bullets .b:before{content:"";flex:none;width:2.8mm;height:2.8mm;background:var(--sec,${C.gold});border-radius:.7mm;transform:translateY(.2mm)}
.sl-bullets .dots{flex:1}
.sl-box{flex:1;border:.35mm dashed currentColor;border-radius:2mm;display:flex;align-items:center;justify-content:center;opacity:.55;font-size:10pt}
`;

export function slideSheet(c, kind) {
  const s = c.slide || {};
  const title = kind === 'title';
  const bg = title ? s.titleBg || C.navy : s.contentBg || '#fff';
  const fg = title ? s.titleFg || '#fff' : s.contentFg || C.navy;
  const lg = title ? s.titleLogo || s.logo || 'dark' : s.contentLogo || s.logo || 'color';
  const body = title
    ? `<div class="sl-logo">${logo(lg, 44)}</div>
      <div class="sl-title"><small>ارائهٔ فنی · معرفی شرکت</small>عنوان ارائه<span class="dots"></span></div>
      <div class="sl-sub">
        <div class="f"><b>ارائه‌دهنده:</b><span class="dots"></span></div>
        <div class="f"><b>تاریخ:</b><span class="dots"></span></div>
      </div>
      <div class="sl-foot"><span>${D.companyFa} (${D.brand})</span><span class="ltr">${D.web}</span></div>`
    : `<div class="sl-head"><div class="sl-h1">عنوان اسلاید</div>${logo(lg, 27)}</div>
      <div class="sl-rule"></div>
      <div class="sl-body">
        <div class="sl-bullets">${'<div class="b"><span>نکتهٔ کلیدی</span><span class="dots"></span></div>'.repeat(4)}</div>
        <div class="sl-box">تصویر / نمودار</div>
      </div>
      <div class="sl-foot"><span>${D.sloganFa}</span><span class="ltr">${D.web}</span><span>۲</span></div>`;
  return { tw: 338.67, th: 190.5, marks: false, html: `<div class="slide ${c.cls} ${kind}" style="--bg:${bg};--fg:${fg}">${s.decor ? s.decor(kind) : ''}${body}</div>` };
}

export const socCss = `
.soc{position:absolute;inset:0;background:var(--bg);color:var(--fg);overflow:hidden}
.soc-logo{position:absolute;top:18mm;right:18mm}
.soc-body{position:absolute;right:18mm;left:18mm;top:104mm;display:flex;flex-direction:column;gap:9mm}
.soc-kicker{font-size:13pt;font-weight:700;color:var(--acc)}
.soc-title{font-size:36pt;font-weight:800;line-height:1.35}
.soc-title .dots{display:block;width:100%;margin-top:9mm}
.soc-text{font-size:14.5pt;line-height:1.9;opacity:.92}
.soc-text .dots{display:block;width:100%;margin-top:8mm}
.soc-foot{position:absolute;left:18mm;right:18mm;bottom:18mm;display:flex;justify-content:space-between;align-items:center;font-size:13pt;font-weight:700}
.soc-foot .ltr{font-family:'Inter',sans-serif}
.soc.story .soc-body{top:190mm}
.soc.story .soc-title{font-size:40pt}
.soc.story .soc-foot{bottom:44mm}
`;

export function socialSheet(c, kind) {
  const base = c.social || {};
  const s = { ...base, ...(base[kind] || {}) };
  const story = kind === 'story';
  const vars = `--bg:${s.bg || C.navy};--fg:${s.fg || '#fff'};--acc:${s.acc || C.gold}`;
  return {
    tw: 285.75, th: story ? 508 : 285.75, marks: false,
    html: `<div class="soc ${c.cls} ${kind}" style="${vars}">${s.decor ? s.decor(kind) : ''}
      <div class="soc-logo">${logo(s.logo || 'dark', 60)}</div>
      <div class="soc-body">
        <div class="soc-kicker">${D.pillarsFa.join(' &nbsp;·&nbsp; ')}</div>
        <div class="soc-title">عنوان پست<span class="dots"></span></div>
        <div class="soc-text">متن کوتاه پست یا نکتهٔ آموزشی<span class="dots"></span></div>
      </div>
      <div class="soc-foot"><span class="ltr">@xennic.ir</span><span class="ltr">${D.web}</span></div>
    </div>`,
  };
}
