// فهرست کانسپت‌ها و اقلام ست اداری
import * as I from './items.mjs';
import spark from './concepts/spark.mjs';
import madar from './concepts/madar.mjs';
import parto from './concepts/parto.mjs';
import shabakeh from './concepts/shabakeh.mjs';
import zarrin from './concepts/zarrin.mjs';

export const CONCEPTS = [spark, madar, parto, shabakeh, zarrin];

export const ITEMS = [
  { key: 'letterhead', num: '01', title: 'سربرگ رسمی', size: 'A4 — ۲۱۰×۲۹۷ میلی‌متر', file: '01-letterhead', sheets: (c) => [I.docSheet(c, 'letterhead')] },
  { key: 'business-card', num: '02', title: 'کارت ویزیت (دو رو)', size: '۹۰×۵۵ میلی‌متر', file: '02-business-card', sheets: (c) => [c.cardFront(), c.cardBack()], pages: ['front', 'back'] },
  { key: 'envelope-dl', num: '03', title: 'پاکت ملخی DL', size: '۱۱۰×۲۲۰ میلی‌متر', file: '03-envelope-dl', sheets: (c) => [I.envelopeSheet(c, 'dl')] },
  { key: 'envelope-a4', num: '04', title: 'پاکت A4 (C4)', size: '۲۲۹×۳۲۴ میلی‌متر', file: '04-envelope-a4', sheets: (c) => [I.envelopeSheet(c, 'c4')] },
  { key: 'folder', num: '05', title: 'فولدر مدارک (دو رو)', size: '۲۲۰×۳۱۰ میلی‌متر', file: '05-folder', sheets: (c) => [c.folderFront(), I.folderBackSheet(c)], pages: ['front', 'back'] },
  { key: 'id-badge', num: '06', title: 'کارت شناسایی (دو رو)', size: '۵۴×۸۶ میلی‌متر', file: '06-id-badge', sheets: (c) => [c.badgeFront(), I.badgeBackSheet(c)], pages: ['front', 'back'] },
  { key: 'notebook', num: '07', title: 'دفترچه یادداشت (دو رو)', size: 'A5 — ۱۴۸×۲۱۰ میلی‌متر', file: '07-notebook', sheets: (c) => [c.notebookFront(), I.notebookBackSheet(c)], pages: ['front', 'back'] },
  { key: 'pen', num: '08', title: 'خودکار', size: 'پیش‌نمایش برداری', file: '08-pen', sheets: (c) => [I.penSheet(c)] },
  { key: 'stamp', num: '09', title: 'مهر گرد شرکت', size: 'قطر ۴۰ میلی‌متر', file: '09-stamp', sheets: (c) => [I.stampSheet(c)] },
  { key: 'invoice', num: '10', title: 'صورتحساب (فاکتور)', size: 'A4 — ۲۱۰×۲۹۷ میلی‌متر', file: '10-invoice', sheets: (c) => [I.docSheet(c, 'invoice')] },
  { key: 'minutes', num: '11', title: 'صورت‌جلسه', size: 'A4 — ۲۱۰×۲۹۷ میلی‌متر', file: '11-minutes', sheets: (c) => [I.docSheet(c, 'minutes')] },
  { key: 'report-cover', num: '12', title: 'گزارش فنی / پروپوزال (کاور + صفحهٔ محتوا)', size: 'A4 — ۲۱۰×۲۹۷ میلی‌متر', file: '12-report-cover', sheets: (c) => [c.reportCover(), I.docSheet(c, 'report')], pages: ['', 'content'] },
  { key: 'email-signature', num: '13', title: 'امضای ایمیل', size: '۶۴۰×۲۴۰ پیکسل', file: '13-email-signature', sig: true },
  { key: 'contract', num: '14', title: 'قرارداد', size: 'A4 — ۲۱۰×۲۹۷ میلی‌متر', file: '14-contract', sheets: (c) => [I.docSheet(c, 'contract')] },
  { key: 'checklist', num: '15', title: 'چک‌لیست کنترل کیفیت', size: 'A4 — ۲۱۰×۲۹۷ میلی‌متر', file: '15-checklist', sheets: (c) => [I.docSheet(c, 'checklist')] },
  { key: 'slide', num: '16', title: 'قالب پاورپوینت (۱۶:۹)', size: '۳۳۸٫۷×۱۹۰٫۵ میلی‌متر', file: '16-slide', sheets: (c) => [I.slideSheet(c, 'title'), I.slideSheet(c, 'content')], pages: ['title', 'content'] },
  { key: 'social-post', num: '17', title: 'پست شبکه‌های اجتماعی (اینستاگرام / تلگرام)', size: '۱۰۸۰×۱۰۸۰ پیکسل', file: '17-social-post', sheets: (c) => [I.socialSheet(c, 'post')], scale: 1 },
  { key: 'social-story', num: '18', title: 'استوری اینستاگرام', size: '۱۰۸۰×۱۹۲۰ پیکسل', file: '18-social-story', sheets: (c) => [I.socialSheet(c, 'story')], scale: 1 },
];
