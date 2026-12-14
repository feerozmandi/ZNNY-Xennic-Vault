// داده‌های محتوایی ست اداری — همهٔ مقادیر از مستندات مخزن استخراج شده‌اند.
// منبع هر مقدار در ستون «src» آمده است تا در README قابل استناد باشد.

export const D = {
  // ── هویت (L1-BRD-001 §4.5، L1-LEG-001 §2) ──
  brand: 'Xennic',
  companyFa: 'شرکت سهامی خاص زر نور نیرو یکتا',
  companyFaShort: 'شرکت زر نور نیرو یکتا',
  companyEn: 'Zar Noor Niroo Yekta Co.',
  companyEnFull: 'Zar Noor Niroo Yekta Co. (Private Joint Stock)',
  sloganFa: 'مهندسی انرژی، ساختن آینده',
  sloganEn: 'Engineering Energy. Building the Future.',
  story: 'از جرقه تا روشنایی',
  values: 'هوشمند، دقیق، پایدار',
  taglineEn: 'Power Electrical Engineering',
  greet: 'با احترام،',          // §6.4 قالب امضای ایمیل
  pillars: ['Electrical Engineering', 'Smart Technologies', 'Sustainable Innovation'],
  pillarsFa: ['مهندسی برق', 'فناوری‌های هوشمند', 'نوآوری پایدار'],

  // ── نشانی و تماس (L1-LEG-001 §2، L1-LEG-004 §2.1، FND-001 §3) ──
  hq: {
    city: 'تهران',
    line: 'نظام‌آباد شمالی، کوچه شهید حسن مومنی، خیابان شهید جعفر عبدیلی، پلاک ۸۳، طبقه ۴',
    short: 'تهران، نظام‌آباد شمالی، خیابان شهید جعفر عبدیلی، پلاک ۸۳، طبقه ۴',
    card: 'تهران، نظام‌آباد شمالی، خ. شهید جعفر عبدیلی، پلاک ۸۳، طبقه ۴',
    postal: '۱۶۳۶۹۸۵۹۴۲',
  },
  branch: {
    line: 'مازندران، فریدونکنار، اوکسرکریم‌کلا، کوچه گلزار ۶، بن‌بست رضا توحیدی، پلاک ۰، طبقه همکف',
    postal: '۴۷۵۱۱۹۶۶۵۸',
  },
  showBranch: true, // در صورت عدم تأیید مالک false شود
  phone: '۰۹۱۲ ۴۵۳ ۳۸۷۸',
  email: 'info@xennic.ir',
  web: 'xennic.ir',
  qrUrl: 'https://xennic.ir',
  social: { ig: '@xennic.ir', tg: '@xennicco', li: 'Xennic' },
  showSocial: true,

  // ── اشخاص (L1-LEG-001 §4، FND-001 §3) ──
  person: {
    name: 'احمد فیروزمندی بندپی',
    nameFull: 'مهندس احمد فیروزمندی بندپی',
    title: 'رئیس هیئت مدیره و قائم‌مقام مدیرعامل',
    specialty: 'مهندس برق قدرت',
  },

  // ── جای‌خالی‌های حقوقی (L1-LEG-001 §8: ثبت نهایی انجام نشده) ──
  ph: { reg: '............', eco: '............', nid: '............' },

  // ── خدمات (L2-TEC-001 §2) ──
  services: [
    'مشاوره فنی برق صنعتی',
    'طراحی برق ساختمان',
    'نظارت بر پروژه‌های توزیع',
    'ممیزی انرژی',
    'طراحی سیستم ارت و صاعقه',
    'آموزش فنی',
  ],

  // ── کدگذاری اسناد (کتابچه، فصل ۲۶-۳) ──
  docCode: 'ZNNY-DOC-XXX-YYYY-NNN',

  date: '۱۴۰۵/۰۹/۱۲',       // 2026-12-03
  version: '1.0.0',
};
