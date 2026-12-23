/**
 * Shared template components. Build-time only: every function returns an HTML string.
 * Production pages are fully static — nothing here runs in the browser.
 */
const config = require('../../site.config.js');

const SITE = config.siteUrl.replace(/\/$/, '');
const B = config.business;

/* ---------------------------------------------------------------- helpers */
const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** True when a config value is a real value, not a TODO placeholder / empty. */
const isReal = (v) => v !== null && v !== undefined && v !== '' && !String(v).startsWith('TODO');

const abs = (path) => SITE + path;

const phoneHref = `tel:${B.phone}`;
const phoneLabel = isReal(B.phone) ? B.phone.replace(/^\+966/, '0') : '[TODO: رقم الجوال]';

function waHref(text = 'السلام عليكم، أرغب في الاستفسار عن خدمة نقل العفش.') {
  return `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(text)}`;
}

/* ---------------------------------------------------------------- icons */
const ICONS = {
  truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  box: '<path d="M3 8l9-4 9 4v9l-9 4-9-4z"/><path d="M3 8l9 4 9-4M12 12v9"/>',
  tools: '<path d="M14.5 5.5a4 4 0 0 0 4.9 4.9L10 19.8a2.1 2.1 0 0 1-3-3l9.4-9.4a4 4 0 0 0-1.9-1.9z"/>',
  bolt: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><circle cx="12" cy="12" r="3"/>',
  warehouse: '<path d="M3 21V9l9-5 9 5v12"/><path d="M7 21v-7h10v7M7 17.5h10"/>',
  up: '<path d="M12 20V6M6 12l6-6 6 6"/><path d="M4 21h16"/>',
  down: '<path d="M12 4v14M6 12l6 6 6-6"/><path d="M4 3h16"/>',
  building: '<path d="M5 21V3h10v18M15 9h4v12M8.5 7h3M8.5 11h3M8.5 15h3"/><path d="M3 21h18"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v11h14V10M10 21v-6h4v6"/>',
  office: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',
  weight: '<path d="M7 9h10l3 11H4z"/><circle cx="12" cy="6" r="2.5"/>',
  kitchen: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 10h16M8 6.5h.01M12 6.5h.01M9 14v3"/>',
  route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  whatsapp: '<path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z"/><path d="M9.2 8.8c.3 2.9 2.6 5.3 5.6 5.7l.9-1.4-1.8-.9-.8.7a4 4 0 0 1-1.9-1.9l.7-.8-.9-1.8z"/>',
  check: '<path d="M5 12.5l4 4L19 6.5"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  list: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  arrow: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  article: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
};
function icon(name, cls = 'h-6 w-6') {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ICONS.check}</svg>`;
}

/* ---------------------------------------------------------------- navigation */
const NAV = [
  { href: '/', label: 'الرئيسية' },
  { href: '/services/', label: 'خدماتنا' },
  { href: '/areas/', label: 'أحياء الرياض' },
  { href: '/cities/', label: 'النقل بين المدن' },
  { href: '/blog/', label: 'المدونة' },
  { href: '/about/', label: 'من نحن' },
  { href: '/contact/', label: 'تواصل معنا' },
];

function isActive(href, path) {
  if (href === '/') return path === '/';
  return path.startsWith(href);
}

function header(path) {
  const links = NAV.map((n) => {
    const cur = isActive(n.href, path);
    return `<li><a href="${n.href}" class="flex min-h-[44px] items-center rounded-xl px-3.5 py-2 text-sm font-bold transition-all duration-150 lg:min-h-0 ${cur ? 'bg-brand-50 text-brand-800 ring-1 ring-brand-200/70 lg:relative lg:bg-white/10 lg:text-accent-300 lg:ring-0 lg:after:absolute lg:after:inset-x-3 lg:after:-bottom-1 lg:after:h-0.5 lg:after:rounded-full lg:after:bg-accent-400' : 'text-brand-900 hover:bg-slate-100 hover:text-brand-700 lg:text-brand-100/90 lg:hover:bg-white/10 lg:hover:text-white'}"${cur ? ' aria-current="page"' : ''}>${n.label}</a></li>`;
  }).join('');
  return `<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-brand-900">تخطَّ إلى المحتوى</a>
<header class="sticky top-0 z-50 border-b border-white/10 bg-brand-950/95 text-white shadow-lg shadow-brand-950/25 backdrop-blur-md" data-header>
  <div class="container flex h-16 items-center justify-between gap-3 lg:h-20 lg:gap-4">
    <a href="/" class="group flex shrink-0 items-center gap-3" aria-label="${esc(B.name)} — الصفحة الرئيسية">
      <img src="/assets/images/logo/logo.svg" alt="" width="44" height="44" class="h-10 w-10 rounded-xl shadow-md ring-1 ring-accent-400/40 transition-transform duration-200 group-hover:scale-105 lg:h-11 lg:w-11">
      <span class="leading-tight">
        <span class="block text-base font-extrabold tracking-tight text-white sm:text-lg">${esc(B.shortName)}</span>
        <span class="block text-[11px] font-semibold text-accent-300 sm:text-xs">نقل عفش بالرياض</span>
      </span>
    </a>
    <nav aria-label="القائمة الرئيسية" class="order-3 lg:order-2 lg:flex-1">
      <button type="button" class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 lg:hidden" aria-expanded="false" aria-controls="main-menu" data-menu-toggle>
        <span class="sr-only" data-menu-label>فتح القائمة</span>
        <span data-icon-open>${icon('menu')}</span><span data-icon-close hidden>${icon('close')}</span>
      </button>
      <div id="main-menu" class="absolute inset-x-0 top-16 hidden flex-col gap-3 rounded-b-2xl border-t border-slate-200 bg-white/95 p-4 shadow-2xl backdrop-blur-md lg:static lg:flex lg:flex-row lg:items-center lg:justify-center lg:gap-0 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none" data-menu>
        <ul class="flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-center lg:gap-1 xl:gap-1.5">${links}</ul>
        <div class="grid grid-cols-2 gap-2 border-t border-slate-200/80 pt-3 lg:hidden">
          <a href="${phoneHref}" class="btn-primary !min-h-[44px] !text-sm" data-track="phone">${icon('phone', 'h-4 w-4')}اتصال</a>
          <a href="${waHref()}" class="btn-whatsapp !min-h-[44px] !text-sm" rel="noopener" data-track="whatsapp">${icon('whatsapp', 'h-4 w-4')}واتساب</a>
        </div>
      </div>
    </nav>
    <div class="order-2 ms-auto hidden items-center gap-2 sm:flex lg:order-3 lg:ms-0">
      <a href="${waHref()}" class="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-whats-600 px-3.5 py-2 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-whats-700" rel="noopener" aria-label="تواصل عبر واتساب" data-track="whatsapp">${icon('whatsapp', 'h-4 w-4')}<span class="hidden xl:inline">واتساب</span></a>
      <a href="${phoneHref}" class="btn-primary !min-h-[42px] !px-4 !py-2 !text-sm" data-track="phone">${icon('phone', 'h-4 w-4')}<span dir="ltr">${esc(phoneLabel)}</span></a>
    </div>
  </div>
</header>`;
}

const FOOTER_SERVICES = [
  ['/services/furniture-moving/', 'نقل العفش داخل الرياض'],
  ['/services/furniture-packing/', 'تغليف الأثاث'],
  ['/services/furniture-dismantling/', 'فك الأثاث'],
  ['/services/furniture-installation/', 'تركيب الأثاث'],
  ['/services/furniture-storage/', 'تخزين العفش'],
  ['/services/furniture-lifting/', 'رفع العفش بدون مصعد'],
  // All 12 services are linked site-wide so none depends on a few contextual links (SEO audit T17, 2026-12-09).
  ['/services/furniture-lowering/', 'تنزيل العفش من الأدوار العليا'],
  ['/services/kitchen-dismantling-installation/', 'فك وتركيب المطابخ'],
  ['/services/apartment-moving/', 'نقل الشقق'],
  ['/services/villa-moving/', 'نقل الفلل'],
  ['/services/office-moving/', 'نقل المكاتب'],
  ['/services/heavy-furniture-moving/', 'نقل الأثاث الثقيل'],
  ['/services/dyna-moving/', 'دينا ودباب نقل عفش'],
];

function footer() {
  const col = (title, items, wrap = '', list = 'space-y-2.5') => `<div class="${wrap}"><h2 class="mb-4 inline-block border-b-2 border-accent-400/60 pb-1.5 text-base font-extrabold text-white">${title}</h2><ul class="${list}">${items
    .map(([h, t]) => `<li><a class="inline-block text-brand-200/90 transition-colors hover:text-accent-300" href="${h}">${t}</a></li>`).join('')}</ul></div>`;
  const cr = isReal(B.commercialRegistration) ? `<p>السجل التجاري: ${esc(B.commercialRegistration)}</p>` : '';
  const hours = isReal(B.hours) ? `<li class="flex items-center gap-2.5 text-brand-100">${icon('clock', 'h-5 w-5 shrink-0 text-accent-400')}<span>${esc(B.hours)}</span></li>` : '';
  return `<footer class="border-t-2 border-accent-500/40 bg-gradient-to-b from-brand-950 to-[#22050d] pb-24 pt-16 text-sm text-brand-200 lg:pb-12">
  <div class="container grid gap-10 md:grid-cols-2 lg:grid-cols-12">
    <div class="lg:col-span-4">
      <div class="mb-4 flex items-center gap-3">
        <img src="/assets/images/logo/logo.svg" alt="" width="44" height="44" class="h-11 w-11 rounded-xl shadow-md ring-1 ring-accent-400/40">
        <p class="text-base font-extrabold leading-snug text-white">${esc(B.name)}</p>
      </div>
      <p class="max-w-sm leading-7 text-brand-200/90">خدمات نقل وتغليف وفك وتركيب الأثاث داخل الرياض ومنها إلى مدن المملكة، مع تنسيق واضح لكل خطوة قبل يوم النقل.</p>
      <ul class="mt-6 space-y-3">
        <li><a class="inline-flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-2 font-bold text-white ring-1 ring-white/10 transition-all hover:bg-white/10 hover:text-accent-300" href="${phoneHref}" data-track="phone">${icon('phone', 'h-5 w-5 text-accent-400')}<span dir="ltr">${esc(phoneLabel)}</span></a></li>
        <li><a class="inline-flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-2 font-bold text-white ring-1 ring-white/10 transition-all hover:bg-white/10 hover:text-accent-300" href="${waHref()}" rel="noopener" data-track="whatsapp">${icon('whatsapp', 'h-5 w-5 text-accent-400')}<span>واتساب</span></a></li>
        ${hours}
      </ul>
    </div>
    ${col('خدماتنا', [...FOOTER_SERVICES, ['/services/', 'جميع الخدمات']], 'lg:col-span-4', 'grid grid-cols-2 gap-x-6 gap-y-2.5')}
    ${col('مناطق الخدمة', [['/areas/', 'أحياء الرياض'], ['/areas/north-riyadh/', 'شمال الرياض'], ['/areas/east-riyadh/', 'شرق الرياض'], ['/areas/south-riyadh/', 'جنوب الرياض'], ['/areas/west-riyadh/', 'غرب الرياض'], ['/cities/', 'نقل العفش خارج الرياض'], ['/cities/riyadh-to-jeddah/', 'من الرياض إلى جدة'], ['/cities/riyadh-to-dammam/', 'من الرياض إلى الدمام']], 'lg:col-span-2')}
    ${col('الشركة', [['/about/', 'من نحن'], ['/prices/', 'الأسعار'], ['/blog/', 'المدونة'], ['/faq/', 'الأسئلة الشائعة'], ['/contact/', 'تواصل معنا'], ['/privacy-policy/', 'سياسة الخصوصية'], ['/terms-and-conditions/', 'الشروط والأحكام']], 'lg:col-span-2')}
  </div>
  <div class="container mt-12 border-t border-white/10 pt-6 text-center text-xs leading-6 text-brand-300">
    ${cr}
    <p>© <span data-year>${new Date(config.contentDate).getFullYear()}</span> ${esc(B.name)}. جميع الحقوق محفوظة.</p>
  </div>
</footer>
<div class="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2.5 border-t border-slate-200/90 bg-white/95 p-2.5 shadow-[0_-8px_24px_rgba(15,23,42,0.1)] backdrop-blur-md lg:hidden">
  <a href="${phoneHref}" class="btn-primary !min-h-[44px]" data-track="phone">${icon('phone', 'h-5 w-5')}اتصال</a>
  <a href="${waHref()}" class="btn-whatsapp !min-h-[44px]" rel="noopener" data-track="whatsapp">${icon('whatsapp', 'h-5 w-5')}واتساب</a>
</div>
<div class="fixed bottom-6 left-6 z-40 hidden flex-col gap-3 lg:flex">
  <a href="${phoneHref}" class="flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-b from-accent-300 to-accent-400 text-brand-950 shadow-xl shadow-brand-950/25 ring-4 ring-accent-400/25 transition-all duration-200 hover:scale-105 hover:ring-accent-400/45" style="width:3.25rem;height:3.25rem" aria-label="اتصل بنا الآن" title="اتصل بنا" data-track="phone">${icon('phone', 'h-6 w-6')}</a>
  <a href="${waHref()}" class="flex h-13 w-13 items-center justify-center rounded-full bg-whats-600 text-white shadow-xl shadow-whats-700/35 ring-4 ring-whats-600/25 transition-all duration-200 hover:scale-105 hover:bg-whats-700 hover:ring-whats-600/45" style="width:3.25rem;height:3.25rem" rel="noopener" aria-label="تواصل معنا عبر واتساب" title="واتساب" data-track="whatsapp">${icon('whatsapp', 'h-7 w-7')}</a>
</div>`;
}

/* ---------------------------------------------------------------- page pieces */
function breadcrumbs(items) {
  if (!items || items.length < 2) return '';
  const li = items.map((it, i) => {
    const last = i === items.length - 1;
    return `<li class="flex items-center gap-2">${i ? '<span aria-hidden="true" class="text-brand-300/80">‹</span>' : ''}${last
      ? `<span aria-current="page" class="font-bold text-white">${esc(it.name)}</span>`
      : `<a href="${it.path}" class="transition-colors hover:text-accent-300">${esc(it.name)}</a>`}</li>`;
  }).join('');
  return `<nav aria-label="مسار التنقل" class="mb-5"><ol class="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs text-brand-100 ring-1 ring-white/15 backdrop-blur-sm sm:text-sm">${li}</ol></nav>`;
}

/** Page hero with the single H1 of the page. */
/** Confirmed company facts appended to most «الخلاصة» boxes (seo/facts.md only). */
const SUMMARY_FACTS = () => [
  'تبدأ الأسعار من 200 ريال حسب الكمية، ويتحدد السعر النهائي في معاينة مجانية.',
  'نعمل 24 ساعة، وعلى العفش ضمان كامل.',
  `للتسعيرة: اتصال أو واتساب على <a class="font-bold text-brand-700 underline" href="${phoneHref}" dir="ltr">${esc(phoneLabel)}</a>.`,
];

/** «الخلاصة» box right under the hero: page-specific lines, then (optionally) the shared facts. */
function summaryBox(summary) {
  if (!summary || !summary.lines || !summary.lines.length) return '';
  const li = (x) => `<li class="flex items-start gap-2.5">${icon('check', 'mt-1 h-5 w-5 shrink-0 text-accent-600')}<span>${x}</span></li>`;
  const facts = summary.facts === false ? '' : `<!--shared-->${SUMMARY_FACTS().map(li).join('')}<!--/shared-->`;
  return `<div class="container pt-10 md:pt-12"><aside class="summary-box rounded-2xl border border-accent-400/40 border-s-4 border-s-accent-400 bg-amber-50/50 p-5 shadow-sm md:p-6" aria-label="الخلاصة">
  <p class="text-lg font-extrabold text-brand-900">الخلاصة</p>
  <ul class="mt-3 space-y-2 leading-7 text-slate-700">${summary.lines.map(li).join('')}${facts}</ul>
</aside></div>`;
}

function hero({ h1, lead, crumbs, eyebrow, ctaText = 'اطلب تسعيرة مجانية', waText, summary }) {
  return `<section class="relative overflow-hidden border-b border-accent-400/20 bg-gradient-to-bl from-brand-950 via-brand-900 to-brand-800 text-white">
  <div class="bg-arch-grid pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <div class="pointer-events-none absolute -top-24 start-1/3 h-72 w-72 rounded-full bg-accent-400/15 blur-3xl" aria-hidden="true"></div>
  <div class="pointer-events-none absolute -bottom-24 end-1/4 h-64 w-64 rounded-full bg-brand-600/25 blur-3xl" aria-hidden="true"></div>
  <div class="container relative py-14 md:py-20">
    ${breadcrumbs(crumbs)}
    ${eyebrow ? `<p class="eyebrow-dark mb-3"><span class="h-1.5 w-1.5 rounded-full bg-accent-400" aria-hidden="true"></span>${esc(eyebrow)}</p>` : ''}
    <h1 class="mt-1 max-w-3xl text-2xl !text-white md:text-[2.25rem] md:leading-tight">${esc(h1)}</h1>
    ${lead ? `<p class="mt-5 max-w-2xl text-lg leading-8 text-brand-100/95">${lead}</p>` : ''}
    <div class="mt-8 flex flex-wrap gap-3.5">
      <a href="${waHref(waText)}" class="btn-primary" rel="noopener" data-track="cta">${icon('whatsapp', 'h-5 w-5')}${ctaText}</a>
      <a href="${phoneHref}" class="btn-outline" data-track="phone">${icon('phone', 'h-5 w-5')}اتصل الآن</a>
    </div>
  </div>
</section>${summaryBox(summary)}`;
}

function faqBlock(faqs, heading = 'أسئلة شائعة') {
  if (!faqs || !faqs.length) return '';
  return `<section class="section bg-section-warm border-t border-slate-200/70" aria-labelledby="faq-title"><div class="container max-w-4xl">
  <h2 id="faq-title" class="mb-8 text-2xl md:text-3xl">${heading}</h2>
  <div class="space-y-3.5" data-faq data-reveal>${faqs.map((f) => `<details class="faq-item"><summary>${esc(f.q)}</summary><div class="faq-answer"><p>${f.a}</p></div></details>`).join('')}</div>
</div></section>`;
}

function ctaBlock(title = 'جاهزون لتنظيم نقل عفشك؟', text = 'أرسل لنا تفاصيل النقل: الحي أو المدينة، نوع السكن، الدور، وأبرز القطع، وسنعود إليك بتسعيرة واضحة بعد المعاينة أو الصور.', waText) {
  return `<!--shared--><section class="relative overflow-hidden border-t border-accent-400/20 bg-gradient-to-bl from-brand-950 via-brand-900 to-brand-800 py-14 text-white md:py-20"><div class="bg-arch-grid pointer-events-none absolute inset-0" aria-hidden="true"></div><div class="pointer-events-none absolute -top-20 end-1/4 h-64 w-64 rounded-full bg-accent-400/15 blur-3xl" aria-hidden="true"></div><div class="container relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
  <div class="max-w-2xl"><h2 class="text-2xl !text-white md:text-3xl">${esc(title)}</h2><p class="mt-3 text-lg leading-8 text-brand-100/95">${text}</p></div>
  <div class="flex flex-wrap gap-3.5">
    <a href="${waHref(waText)}" class="btn-primary" rel="noopener" data-track="cta">${icon('whatsapp', 'h-5 w-5')}احجز عبر واتساب</a>
    <a href="/contact/" class="btn-outline" data-track="cta">نموذج طلب الخدمة</a>
  </div>
</div></section><!--/shared-->`;
}

/** Grid of link cards. items: {href, title, text, icon} */
function cardGrid(items, cols = 'md:grid-cols-2 lg:grid-cols-3') {
  return `<!--shared--><ul class="grid gap-6 ${cols}" data-reveal>${items.map((c) => `<li><a href="${c.href}" class="card group relative flex h-full flex-col overflow-hidden">
    <span class="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-brand-700 via-accent-400 to-brand-700 opacity-0 transition-opacity duration-200 group-hover:opacity-100" aria-hidden="true"></span>
    ${c.icon ? `<span class="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100/70 text-brand-700 ring-1 ring-brand-200/70 transition-all duration-200 group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-accent-300 group-hover:to-accent-400 group-hover:text-brand-950 group-hover:ring-accent-400">${icon(c.icon)}</span>` : ''}
    <span class="text-lg font-extrabold text-brand-900 transition-colors group-hover:text-brand-700">${esc(c.title)}</span>
    ${c.text ? `<span class="mt-2 flex-1 leading-7 text-slate-600">${c.text}</span>` : ''}
    <span class="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 transition-colors group-hover:text-accent-600">${esc(c.more || 'التفاصيل')} <span class="transition-transform duration-200 group-hover:-translate-x-1">${icon('arrow', 'h-4 w-4')}</span></span>
  </a></li>`).join('')}</ul><!--/shared-->`;
}

/** Related-links block used at the bottom of leaf pages. groups: [{title, links:[{href,text}]}] */
function relatedBlock(groups, heading = 'روابط قد تهمك') {
  const g = groups.filter((x) => x.links && x.links.length);
  if (!g.length) return '';
  return `<section class="section border-t border-slate-200/70 bg-white" aria-labelledby="related-title"><div class="container">
  <h2 id="related-title" class="mb-8 text-2xl md:text-3xl">${esc(heading)}</h2>
  <div class="grid gap-6 md:grid-cols-${Math.min(g.length, 3)}">${g.map((x) => `<div class="rounded-2xl border border-slate-200/90 bg-slate-50/60 p-6 shadow-sm"><h3 class="mb-4 text-lg font-extrabold text-brand-900">${esc(x.title)}</h3><ul class="space-y-2.5">${x.links
    .map((l) => `<li><a href="${l.href}" class="inline-flex items-center gap-2 rounded-lg py-0.5 font-bold text-brand-700 transition-colors hover:text-brand-900">${icon('arrow', 'h-4 w-4 shrink-0 text-accent-600')}${esc(l.text)}</a></li>`).join('')}</ul></div>`).join('')}</div>
</div></section>`;
}

/** Long-form article body: sections [{h2, html}] with optional table of contents. */
function contentBody(sections, { toc = false } = {}) {
  const ids = sections.map((s, i) => s.id || `s${i + 1}`);
  const tocCols = sections.length >= 4 ? 'sm:grid-cols-2' : '';
  const tocHtml = toc ? `<nav aria-label="محتويات الصفحة" class="mb-10 rounded-2xl border border-brand-200/70 bg-gradient-to-bl from-brand-50/60 to-white p-6 shadow-sm"><p class="mb-4 flex items-center gap-2 text-base font-extrabold text-brand-900">${icon('list', 'h-5 w-5 text-accent-600')}محتويات الصفحة</p><ol class="grid gap-x-6 gap-y-2 ${tocCols} list-decimal ps-6 text-sm font-bold text-brand-700 sm:text-base">${sections
    .map((s, i) => `<li><a class="inline-block py-0.5 transition-colors hover:text-brand-900 hover:underline" href="#${ids[i]}">${esc(s.h2)}</a></li>`).join('')}</ol></nav>` : '';
  return `${tocHtml}<div class="prose-ar">${sections.map((s, i) => `<h2 id="${ids[i]}">${esc(s.h2)}</h2>\n${s.html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>')}${s.figure ? figure(s.figure) : ''}`).join('\n')}</div>`;
}

/**
 * Real company photo (see src/content/photos.js and docs/image-plan.md).
 * img: { src (900w .webp), src600?, alt, caption?, w, h } — portrait photos are capped in width.
 */
function figure(img) {
  if (!img) return '';
  const srcset = img.src600 ? ` srcset="${img.src600} 600w, ${img.src} 900w" sizes="(min-width: 640px) 26rem, 100vw"` : '';
  return `<figure class="not-prose mx-auto my-8 max-w-[26rem] overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
  <img src="${img.src}"${srcset} alt="${esc(img.alt)}" width="${img.w || 900}" height="${img.h || 600}" loading="lazy" decoding="async" class="block h-auto w-full">
  ${img.caption ? `<figcaption class="px-4 py-3 text-center text-sm leading-6 text-slate-600">${esc(img.caption)}</figcaption>` : ''}
</figure>`;
}

/* ---------------------------------------------------------------- structured data */
function businessNode() {
  const node = {
    '@type': 'Organization', // LocalBusiness types need a real address (seo/SITE-SPEC.md §5.6)
    '@id': `${SITE}/#business`,
    name: B.name,
    alternateName: B.nameEn,
    url: `${SITE}/`,
    logo: `${SITE}/assets/images/logo/logo-512.png`,
    image: `${SITE}/assets/images/general/og-default.png`,
    description: 'شركة نقل عفش بالرياض: نقل وتغليف وفك وتركيب وتخزين الأثاث داخل الرياض ومنها إلى جميع مدن المملكة. تبدأ الأسعار من 200 ريال والسعر النهائي بعد معاينة مجانية، وعلى العفش ضمان كامل، والعمل 24 ساعة.',
    areaServed: [
      { '@type': 'City', name: 'الرياض', containedInPlace: { '@type': 'Country', name: 'المملكة العربية السعودية' } },
      { '@type': 'Country', name: 'المملكة العربية السعودية' },
    ],
    knowsAbout: ['نقل العفش', 'تغليف الأثاث', 'فك وتركيب الأثاث', 'فك وتركيب المطابخ', 'تخزين الأثاث', 'نقل العفش بين المدن'],
  };
  if (isReal(B.phone)) node.telephone = B.phone;
  if (isReal(B.email)) node.email = B.email;
  if (B.address && isReal(B.address.street)) {
    node.address = { '@type': 'PostalAddress', streetAddress: B.address.street, addressLocality: B.address.city, postalCode: B.address.postalCode, addressCountry: B.address.country };
  }
  node.hasOfferCatalog = {
    '@type': 'OfferCatalog', name: 'خدمات نقل العفش',
    itemListElement: [
      ...require('../content/services').map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: abs(`/services/${s.slug}/`) } })),
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'نقل العفش خارج الرياض', url: abs('/cities/') } },
    ],
  };
  if (B.sameAs && B.sameAs.length) node.sameAs = B.sameAs;
  if (isReal(B.phone)) node.contactPoint = { '@type': 'ContactPoint', telephone: B.phone, contactType: 'customer service', areaServed: 'SA', availableLanguage: ['ar'],
    hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' } };
  return node;
}

function websiteNode() {
  return { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: B.name, inLanguage: 'ar-SA', publisher: { '@id': `${SITE}/#business` } };
}

function breadcrumbNode(crumbs) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(crumbs[crumbs.length - 1].path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

function faqNode(path, faqs) {
  const strip = (h) => h.replace(/<[^>]+>/g, '');
  return {
    '@type': 'FAQPage', '@id': `${abs(path)}#faq`,
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })),
  };
}

function serviceNode(path, name, description, serviceType) {
  return {
    '@type': 'Service', '@id': `${abs(path)}#service`, name, description, serviceType: serviceType || name,
    url: abs(path), provider: { '@id': `${SITE}/#business` },
    areaServed: { '@type': 'City', name: 'الرياض' },
  };
}

module.exports = {
  SITE, B, config, esc, isReal, abs, icon, waHref, phoneHref, phoneLabel,
  header, footer, breadcrumbs, hero, summaryBox, faqBlock, ctaBlock, cardGrid, relatedBlock, contentBody, figure,
  businessNode, websiteNode, breadcrumbNode, faqNode, serviceNode,
};
