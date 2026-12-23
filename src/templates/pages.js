/**
 * Page renderers. Each returns { path, title, description, body, crumbs, schema, ... } for layout().
 */
const C = require('./components.js');
const services = require('../content/services.js');
const neighborhoods = require('../content/neighborhoods.js');
const regions = require('../content/regions.js');
const routes = require('../content/routes.js');
const posts = require('../content/posts.js');
const core = require('../content/core.js');
const landing = require('../content/landing.js');
const SUMMARIES = require('../content/summaries.js');

const { esc, icon, B, abs, SITE, isReal } = C;
const { SECTORS } = neighborhoods;
const { CATEGORIES } = posts;

const svc = (slug) => services.find((s) => s.slug === slug);
const hood = (slug) => neighborhoods.find((n) => n.slug === slug);
const post = (slug) => posts.find((p) => p.slug === slug);
/** Region hub page for a district sector (null for sectors without a hub, e.g. centre). */
const regionOf = (sector) => regions.find((r) => r.sector === sector) || null;
const must = (x, what) => { if (!x) throw new Error(`Unknown reference: ${what}`); return x; };

const HOME = { name: 'الرئيسية', path: '/' };
const SERVICES = { name: 'خدماتنا', path: '/services/' };
const HOODS = { name: 'أحياء الرياض', path: '/areas/' };
const INTER = { name: 'النقل بين المدن', path: '/cities/' };
const BLOG = { name: 'المدونة', path: '/blog/' };

const fmtDate = (iso) => new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(iso));

/** Sidebar used by service / neighborhood / route pages. */
function sidebar(title, links) {
  return `<!--shared--><aside class="space-y-6 lg:sticky lg:top-28 lg:self-start">
  <div class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-900 to-brand-950 p-6 text-white shadow-xl shadow-brand-950/15 ring-1 ring-white/15">
    <div class="pointer-events-none absolute -top-12 end-0 h-32 w-32 rounded-full bg-accent-400/15 blur-2xl" aria-hidden="true"></div>
    <p class="relative text-lg font-extrabold text-white">اطلب تسعيرة لنقلك</p>
    <p class="relative mt-2 leading-7 text-brand-100/95">أرسل صور القطع وتفاصيل الموقعين عبر واتساب، وسنرد عليك بتسعيرة واضحة.</p>
    <a href="${C.waHref()}" class="btn-primary relative mt-5 w-full" rel="noopener" data-track="cta">${icon('whatsapp', 'h-5 w-5')}واتساب</a>
    <a href="${C.phoneHref}" class="btn-outline relative mt-3 w-full" data-track="phone">${icon('phone', 'h-5 w-5')}اتصل الآن</a>
  </div>
  ${links && links.length ? `<nav aria-label="${esc(title)}" class="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm"><p class="mb-4 border-b border-slate-100 pb-3 text-base font-extrabold text-brand-900">${esc(title)}</p><ul class="space-y-1.5">${links
    .map((l) => `<li><a class="group flex items-center gap-2 rounded-xl px-2.5 py-2 text-sm font-bold text-brand-700 transition-all hover:bg-brand-50 hover:text-brand-900" href="${l.href}">${icon('arrow', 'h-4 w-4 shrink-0 text-accent-600 transition-transform group-hover:-translate-x-0.5')}${esc(l.text)}</a></li>`).join('')}</ul></nav>` : ''}
</aside><!--/shared-->`;
}

function twoCol(main, aside) {
  return `<section class="section"><div class="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]"><div>${main}</div>${aside}</div></section>`;
}

/* ================================================================= HOME */
function home() {
  const h = core.home;
  const sectorBlocks = Object.entries(SECTORS).map(([key, label]) => {
    const list = neighborhoods.filter((n) => n.sector === key);
    const r = regionOf(key);
    const heading = r ? `<a href="/areas/${r.slug}/" class="transition-colors hover:text-accent-600">نقل عفش ${label}</a>` : label;
    return `<div class="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div class="flex items-center justify-between border-b border-slate-200/70 bg-slate-50/80 px-6 py-4">
        <h3 class="flex items-center gap-2.5 text-lg font-extrabold text-brand-900"><span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100/80 text-brand-700">${icon('pin', 'h-4 w-4')}</span>${heading}</h3>
      </div>
      <ul class="flex flex-wrap gap-2.5 p-6">${list
      .map((n) => `<li><a href="/areas/${n.slug}/" class="inline-block rounded-full border border-slate-200 bg-slate-50/80 px-4 py-1.5 text-sm font-bold text-brand-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-accent-400 hover:bg-amber-50 hover:text-brand-900 hover:shadow-sm">حي ${n.name}</a></li>`).join('')}</ul>
    </div>`;
  }).join('');

  const body = `
<section class="relative overflow-hidden border-b border-accent-400/20 bg-gradient-to-bl from-brand-950 via-brand-900 to-brand-800 text-white">
  <div class="bg-arch-grid pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <div class="pointer-events-none absolute -top-24 start-1/4 h-80 w-80 rounded-full bg-accent-400/15 blur-3xl" aria-hidden="true"></div>
  <div class="pointer-events-none absolute -bottom-24 end-1/4 h-72 w-72 rounded-full bg-brand-600/25 blur-3xl" aria-hidden="true"></div>
  <div class="container relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.15fr_.85fr] lg:gap-12">
    <div>
      <p class="eyebrow-dark"><span class="h-1.5 w-1.5 rounded-full bg-accent-400" aria-hidden="true"></span>${esc(B.name)}</p>
      <h1 class="mt-4 text-2xl !text-white md:text-4xl md:leading-[1.25]">${esc(h.h1)}</h1>
      <p class="mt-5 max-w-2xl text-lg leading-8 text-brand-100/95">${h.lead}</p>
      <div class="mt-8 flex flex-wrap gap-3.5">
        <a href="${C.waHref()}" class="btn-primary" rel="noopener" data-track="cta">${icon('whatsapp', 'h-5 w-5')}اطلب تسعيرة عبر واتساب</a>
        <a href="${C.phoneHref}" class="btn-outline" data-track="phone">${icon('phone', 'h-5 w-5')}اتصل بنا</a>
      </div>
      <ul class="mt-9 grid gap-3 text-sm font-semibold text-brand-50 sm:grid-cols-2">${h.heroPoints.map((p) => `<li class="flex items-center gap-2.5 rounded-xl bg-white/[0.07] px-3.5 py-2.5 ring-1 ring-white/10 backdrop-blur-sm">${icon('check', 'h-5 w-5 shrink-0 text-accent-400')}<span>${p}</span></li>`).join('')}</ul>
    </div>
    <div class="relative mx-auto w-full max-w-md lg:max-w-none">
      <div class="rounded-3xl bg-gradient-to-br from-white/10 to-white/[0.03] p-4 shadow-2xl ring-1 ring-white/20 backdrop-blur-sm">
        <img src="/assets/images/hero/moving-truck-illustration.svg" alt="رسم توضيحي لشاحنة نقل عفش محمّلة بكراتين وأثاث مغلّف" width="560" height="420" fetchpriority="high" decoding="async" class="h-auto w-full rounded-2xl">
      </div>
    </div>
  </div>
</section>
${C.summaryBox({ lines: [
    'نقل أثاث البيوت والشقق والفلل والمكاتب داخل الرياض ومنها إلى جميع مدن المملكة.',
    'تغليف وفك وتركيب، وتخزين في مستودع خاص بالشركة، ودينا ودباب للقطع القليلة. لا نستخدم ونشًا.',
  ] })}

<section class="section"><div class="container">
  <div class="rounded-3xl border border-brand-100/90 bg-gradient-to-bl from-brand-50/60 via-white to-amber-50/40 p-7 shadow-sm md:p-10" data-reveal>
    <div class="max-w-4xl border-s-4 border-accent-400 ps-6"><h2 class="text-2xl md:text-4xl">${esc(h.introTitle)}</h2><div class="mt-3 text-lg leading-8 text-slate-700">${h.intro}</div></div>
  </div>
</div></section>

<section class="section bg-section-warm border-y border-slate-200/70" aria-labelledby="services-title"><div class="container">
  <p class="eyebrow">خدماتنا</p>
  <h2 id="services-title" class="mt-3 text-2xl md:text-4xl">خدمات نقل العفش بالرياض</h2>
  <p class="mb-10 mt-3 max-w-2xl text-lg text-slate-600">كل خدمة لها صفحة تشرح طريقة العمل وما تحتاج معرفته قبل الحجز.</p>
  ${C.cardGrid([...services.map((s) => ({ href: `/services/${s.slug}/`, title: s.name, text: s.card, icon: s.icon })),
    { href: '/cities/', title: 'نقل العفش خارج الرياض', text: 'نقل الأثاث من الرياض إلى جدة والدمام ومكة والمدينة وغيرها، بتغليف للمسافات الطويلة.', icon: 'route' }])}
</div></section>

<section class="section" aria-labelledby="why-title"><div class="container">
  <h2 id="why-title" class="text-2xl md:text-4xl">${esc(h.whyTitle)}</h2>
  <ul class="mt-10 grid gap-px overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-200/90 shadow-sm md:grid-cols-2 lg:grid-cols-3" data-reveal>${h.why.map((w) => `<li class="group bg-white p-7 transition-colors duration-200 hover:bg-brand-50/35 md:p-8"><span class="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-50 to-amber-100/90 text-accent-600 ring-1 ring-amber-200/80 transition-transform duration-200 group-hover:scale-105">${icon(w.icon)}</span><h3 class="text-lg font-extrabold text-brand-900">${esc(w.t)}</h3><p class="mt-2.5 leading-7 text-slate-600">${w.d}</p></li>`).join('')}</ul>
</div></section>

<section class="section bg-brand-50/60 border-y border-brand-100/80" aria-labelledby="process-title"><div class="container">
  <h2 id="process-title" class="text-2xl md:text-4xl">كيف يتم نقل العفش معنا؟</h2>
  <div class="relative mt-10" data-reveal>
    <div class="pointer-events-none absolute inset-x-12 top-6 hidden h-0.5 bg-gradient-to-l from-brand-200 via-accent-400/70 to-brand-200 lg:block" aria-hidden="true"></div>
    <ol class="relative grid gap-6 border-s-2 border-brand-200 ps-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5 lg:border-s-0 lg:ps-0">${h.process.map((p, i) => `<li class="relative rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300/70 hover:shadow-md"><span class="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-900 text-base font-extrabold text-accent-400 shadow-sm ring-4 ring-brand-50">0${i + 1}</span><h3 class="text-base font-extrabold text-brand-900">${esc(p.t)}</h3><p class="mt-2 text-sm leading-7 text-slate-600">${p.d}</p></li>`).join('')}</ol>
  </div>
</div></section>

<section class="section"><div class="container grid gap-8 md:grid-cols-2" data-reveal>
  ${h.highlights.map((x, idx) => `<div class="rounded-2xl border border-slate-200/90 border-t-4 ${idx === 0 ? 'border-t-brand-800' : 'border-t-accent-500'} bg-white p-7 shadow-sm transition-shadow hover:shadow-md md:p-8"><h2 class="text-xl md:text-2xl">${esc(x.t)}</h2><p class="mt-3 leading-8 text-slate-700">${x.d}</p></div>`).join('')}
</div></section>

<section class="section bg-section-warm border-y border-slate-200/70" aria-labelledby="areas-title"><div class="container">
  <h2 id="areas-title" class="text-2xl md:text-4xl">نقل العفش بين أحياء الرياض</h2>
  <p class="mt-3 max-w-3xl text-lg leading-8 text-slate-600">${h.areasText}</p>
  <div class="mt-10 grid gap-6 md:grid-cols-2" data-reveal>${sectorBlocks}</div>
  <p class="mt-8 text-slate-700">ونخدم كذلك أحياء <a href="/areas/west-riyadh/" class="font-bold text-brand-700 underline decoration-accent-400 decoration-2 underline-offset-4 hover:text-brand-900">غرب الرياض</a> مثل ظهرة لبن والسويدي والعريجاء.</p>
  <a href="/areas/" class="btn-ghost mt-8">${icon('pin', 'h-5 w-5')}دليل أحياء الرياض</a>
</div></section>

<section class="section" aria-labelledby="intercity-title"><div class="container">
  <h2 id="intercity-title" class="text-2xl md:text-4xl">نقل العفش من الرياض إلى مدن المملكة</h2>
  <p class="mt-3 max-w-3xl text-lg leading-8 text-slate-600">${h.intercityText}</p>
  <ul class="mt-8 flex flex-wrap gap-3" data-reveal>${routes.map((r) => `<li><a href="/cities/${r.slug}/" class="inline-flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-4 py-3 font-bold text-brand-800 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-accent-400 hover:bg-amber-50/70 hover:text-brand-950 hover:shadow-md">${icon('route', 'h-5 w-5 text-accent-600')}<span>الرياض ← ${r.city}</span></a></li>`).join('')}</ul>
</div></section>

<!-- Testimonials: intentionally omitted until genuine, verifiable customer reviews exist (see docs/missing-business-info.md). -->

<section class="section bg-section-warm border-t border-slate-200/70" aria-labelledby="blog-title"><div class="container">
  <h2 id="blog-title" class="text-2xl md:text-4xl">أدلة تساعدك قبل النقل</h2>
  <div class="mt-10">${C.cardGrid(['furniture-moving-cost-riyadh', 'furniture-moving-checklist', 'how-to-pack-furniture'].map((s) => { const p = must(post(s), s); return { href: `/blog/${p.slug}/`, title: p.h1, text: p.description, icon: 'article', more: 'اقرأ الدليل' }; }))}</div>
</div></section>

${C.faqBlock(h.faqs, 'أسئلة شائعة عن نقل العفش بالرياض')}
${C.ctaBlock()}`;

  return {
    path: '/', title: h.title, description: h.description, body, updated: C.config.modifiedDate,
    schema: [C.faqNode('/', h.faqs)],
  };
}

/* ================================================================= SERVICES */
function servicesIndex() {
  const p = core.servicesIndex;
  const crumbs = [HOME, SERVICES];
  const body = `${C.hero({ h1: p.h1, lead: p.lead, crumbs, summary: { lines: [`${services.length} خدمة، من التغليف والفك حتى النقل والتركيب والتخزين، ويمكن الجمع بين أكثر من خدمة في نقل واحد.`] } })}
<section class="section"><div class="container">
  ${C.cardGrid(services.map((s) => ({ href: `/services/${s.slug}/`, title: s.name, text: s.card, icon: s.icon })))}
  <div class="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-8">
    <h2 class="text-2xl">نقل العفش خارج الرياض</h2>
    <p class="mt-3 max-w-3xl leading-8 text-slate-700">${p.intercity}</p>
    <a href="/cities/" class="btn-ghost mt-5">${icon('route', 'h-5 w-5')}خدمة النقل بين المدن</a>
  </div>
  <div class="prose-ar mt-14">${p.body}</div>
</div></section>
${C.ctaBlock()}`;
  return {
    path: '/services/', title: p.title, description: p.description, body, crumbs, webPageType: 'CollectionPage',
    schema: [{ '@type': 'ItemList', '@id': `${abs('/services/')}#list`, itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/services/${s.slug}/`), name: s.name })) }],
  };
}

function servicePage(s) {
  const path = `/services/${s.slug}/`;
  const crumbs = [HOME, SERVICES, { name: s.name, path }];
  const rel = s.related;
  const main = `${C.contentBody(s.sections)}`;
  const aside = sidebar('خدمات مكمّلة', rel.services.map((x) => { const t = must(svc(x), x); return { href: `/services/${t.slug}/`, text: t.name }; }));
  const body = `${C.hero({ h1: s.h1, lead: s.lead, crumbs, eyebrow: 'خدمة', waText: `السلام عليكم، أرغب في الاستفسار عن خدمة ${s.name}.`, summary: { lines: [`<strong>${esc(s.name)}:</strong> ${s.card}`] } })}
${twoCol(main, aside)}
${C.faqBlock(s.faqs, `أسئلة شائعة عن ${s.name}`)}
${C.relatedBlock([
    { title: 'أحياء نخدمها بهذه الخدمة', links: rel.neighborhoods.map((x) => { const n = must(hood(x), x); return { href: `/areas/${n.slug}/`, text: `نقل عفش حي ${n.name}` }; }) },
    { title: 'أدلة ذات صلة', links: rel.posts.map((x) => { const p = must(post(x), x); return { href: `/blog/${p.slug}/`, text: p.h1 }; }) },
    { title: 'تصفح المزيد', links: [{ href: '/prices/', text: 'أسعار نقل العفش بالرياض' }, { href: '/services/', text: 'جميع خدمات نقل العفش' }, { href: '/cities/', text: 'نقل العفش إلى مدن أخرى' }] },
  ], `أحياء وأدلة مرتبطة بخدمة ${s.name}`)}
${C.ctaBlock(undefined, undefined, `السلام عليكم، أرغب في تسعيرة لخدمة ${s.name}.`)}`;
  return {
    path, title: s.title, description: s.description, body, crumbs,
    schema: [{ ...C.serviceNode(path, s.name, s.description, s.keyword), ...(s.photo ? { image: abs(s.photo.src) } : {}) }, C.faqNode(path, s.faqs)],
  };
}

/* ================================================================= NEIGHBORHOODS */
function neighborhoodsIndex() {
  const p = core.neighborhoodsIndex;
  const crumbs = [HOME, HOODS];
  const groups = Object.entries(SECTORS).map(([key, label]) => {
    const list = neighborhoods.filter((n) => n.sector === key);
    return `<section aria-labelledby="sec-${key}" class="mt-12 first:mt-0"><h2 id="sec-${key}" class="mb-6 text-2xl">أحياء ${label}</h2>${C.cardGrid(list.map((n) => ({ href: `/areas/${n.slug}/`, title: `نقل عفش حي ${n.name}`, text: n.lead.split('.')[0] + '.', icon: 'pin' })))}</section>`;
  }).join('');
  const regionGrid = `<section aria-labelledby="sec-regions" class="mb-14"><h2 id="sec-regions" class="mb-6 text-2xl">نقل العفش حسب جهات الرياض</h2>${C.cardGrid(regions.map((r) => ({ href: `/areas/${r.slug}/`, title: `نقل عفش ${r.name}`, text: r.lead.split('.')[0] + '.', icon: 'route' })), 'sm:grid-cols-2 lg:grid-cols-4')}</section>`;
  const body = `${C.hero({ h1: p.h1, lead: p.lead, crumbs, summary: { lines: [`نخدم أحياء الرياض في ${regions.length} جهات، و${neighborhoods.length} حيًا لكل منها صفحة توضح طبيعة النقل فيه.`] } })}
<div class="section"><div class="container">${regionGrid}${groups}
  <div class="prose-ar mt-14">${p.body}</div>
</div></div>
${C.ctaBlock()}`;
  return { path: '/areas/', title: p.title, description: p.description, body, crumbs, webPageType: 'CollectionPage' };
}

function neighborhoodPage(n) {
  const path = `/areas/${n.slug}/`;
  const region = regionOf(n.sector);
  // Breadcrumb mirrors URL depth (audit rule); the region hub is linked from the sidebar instead.
  const crumbs = [HOME, HOODS, { name: `حي ${n.name}`, path }];
  const nearby = neighborhoods.filter((x) => x.sector === n.sector && x.slug !== n.slug);
  const main = `${C.contentBody(n.sections)}
${region ? `<!--shared--><p class="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5 leading-8 text-slate-700">حي ${esc(n.name)} من أحياء ${esc(region.name)}. لمعرفة ما يميز النقل في الجهة كلها وبقية أحيائها، راجع صفحة <a class="font-bold text-brand-600 underline" href="/areas/${region.slug}/">نقل عفش ${esc(region.name)}</a>.</p><!--/shared-->` : ''}
<h2 class="mb-6 mt-12 text-2xl md:text-[1.75rem]">خدماتنا لسكان حي ${esc(n.name)}</h2>
${C.cardGrid(n.services.map((x) => { const s = must(svc(x), x); return { href: `/services/${s.slug}/`, title: s.name, text: s.card, icon: s.icon }; }), 'sm:grid-cols-2')}`;
  const aside = sidebar(`أحياء أخرى في ${SECTORS[n.sector]}`, [
    ...(region ? [{ href: `/areas/${region.slug}/`, text: `نقل عفش ${region.name}` }] : []),
    ...nearby.map((x) => ({ href: `/areas/${x.slug}/`, text: `نقل عفش حي ${x.name}` })),
  ]);
  const body = `${C.hero({ h1: n.h1, lead: n.lead, crumbs, eyebrow: SECTORS[n.sector], waText: `السلام عليكم، أرغب في تسعيرة نقل عفش من/إلى حي ${n.name}.`, summary: { lines: [`نقل عفش حي ${esc(n.name)} في ${SECTORS[n.sector]}، والخدمات المتاحة لسكان الحي: ${n.services.slice(0, 4).map((x) => must(svc(x), x).name).join('، ')}.`] } })}
${twoCol(main, aside)}
${C.faqBlock(n.faqs, `أسئلة عن نقل العفش في حي ${n.name}`)}
${C.relatedBlock([
    { title: 'أدلة مفيدة', links: n.posts.map((x) => { const p = must(post(x), x); return { href: `/blog/${p.slug}/`, text: p.h1 }; }) },
    { title: 'تصفح المزيد', links: [{ href: '/prices/', text: 'تكلفة نقل العفش وما يحددها' }, { href: '/areas/', text: 'دليل أحياء الرياض' }, { href: '/services/', text: 'جميع خدماتنا' }] },
  ], `أدلة تفيدك قبل النقل في حي ${n.name}`)}
${C.ctaBlock(`نقل عفشك من أو إلى حي ${n.name}`, undefined, `السلام عليكم، أرغب في تسعيرة نقل عفش من/إلى حي ${n.name}.`)}`;
  return {
    path, title: n.title, description: n.description, body, crumbs,
    schema: [{
      '@type': 'Service', '@id': `${abs(path)}#service`, name: n.keyword, serviceType: 'نقل العفش', url: abs(path),
      provider: { '@id': `${SITE}/#business` },
      areaServed: { '@type': 'Place', name: `حي ${n.name}، الرياض`, containedInPlace: { '@type': 'City', name: 'الرياض' } },
    }, C.faqNode(path, n.faqs)],
  };
}

/* ================================================================= REGION HUBS */
function regionPage(r) {
  const path = `/areas/${r.slug}/`;
  const crumbs = [HOME, HOODS, { name: r.name, path }];
  const districts = neighborhoods.filter((n) => n.sector === r.sector);
  const districtBlock = districts.length
    ? `<h2 class="mb-6 mt-12 text-2xl md:text-[1.75rem]">أحياء ${esc(r.name)} التي نخدمها</h2>
${C.cardGrid(districts.map((n) => ({ href: `/areas/${n.slug}/`, title: `نقل عفش حي ${n.name}`, text: n.lead.split('.')[0] + '.', icon: 'pin' })), 'sm:grid-cols-2')}`
    : '';
  const examples = r.examples && r.examples.length
    ? `<p class="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 leading-8 text-slate-700">من الأحياء التي نخدمها في ${esc(r.name)}: ${r.examples.map((x) => `<strong>${esc(x)}</strong>`).join('، ')}، وغيرها. إن لم تجد حيك، أرسل موقعه عبر واتساب.</p>`
    : '';
  const main = `${C.contentBody(r.sections)}${examples}${districtBlock}
<h2 class="mb-6 mt-12 text-2xl md:text-[1.75rem]">خدمات مطلوبة في ${esc(r.name)}</h2>
${C.cardGrid(r.services.map((x) => { const s = must(svc(x), x); return { href: `/services/${s.slug}/`, title: s.name, text: s.card, icon: s.icon }; }), 'sm:grid-cols-2')}`;
  const aside = sidebar('جهات أخرى في الرياض', regions.filter((x) => x.slug !== r.slug).map((x) => ({ href: `/areas/${x.slug}/`, text: `نقل عفش ${x.name}` })));
  const body = `${C.hero({ h1: r.h1, lead: r.lead, crumbs, eyebrow: 'جهات الرياض', waText: `السلام عليكم، أرغب في تسعيرة نقل عفش في ${r.name}.`, summary: { lines: [`نقل عفش ${esc(r.name)}: نخدم أحياء منها ${(districts.length ? districts.map((n) => n.name) : (r.examples || [])).slice(0, 4).map(esc).join('، ')}، وغيرها.`] } })}
${twoCol(main, aside)}
${C.faqBlock(r.faqs, `أسئلة عن نقل العفش في ${r.name}`)}
${C.relatedBlock([
    { title: 'أدلة مفيدة', links: r.posts.map((x) => { const p = must(post(x), x); return { href: `/blog/${p.slug}/`, text: p.h1 }; }) },
    { title: 'تصفح المزيد', links: [{ href: '/best-moving-company-riyadh/', text: 'كيف تختار أفضل شركة نقل عفش؟' }, { href: '/prices/', text: 'كم سعر نقل العفش بالرياض؟' }, { href: '/areas/', text: 'دليل أحياء الرياض' }, { href: '/services/', text: 'جميع خدماتنا' }, { href: '/cities/', text: 'نقل العفش خارج الرياض' }] },
  ], `أدلة وروابط للنقل في ${r.name}`)}
${C.ctaBlock(`نقل عفشك في ${r.name}`, undefined, `السلام عليكم، أرغب في تسعيرة نقل عفش في ${r.name}.`)}`;
  return {
    path, title: r.title, description: r.description, body, crumbs,
    schema: [{
      '@type': 'Service', '@id': `${abs(path)}#service`, name: r.keyword, serviceType: 'نقل العفش', url: abs(path),
      provider: { '@id': `${SITE}/#business` },
      areaServed: { '@type': 'Place', name: `${r.name}`, containedInPlace: { '@type': 'City', name: 'الرياض' } },
    }, C.faqNode(path, r.faqs)],
  };
}

/* ================================================================= INTERCITY */
function intercityHub() {
  const p = core.intercityHub;
  const crumbs = [HOME, INTER];
  const body = `${C.hero({ h1: p.h1, lead: p.lead, crumbs, waText: 'السلام عليكم، أرغب في تسعيرة نقل عفش من الرياض إلى مدينة أخرى.', summary: { lines: [`ننقل العفش من الرياض إلى جميع مدن المملكة، ولـ ${routes.length} وجهات صفحات مفصلة.`, 'النقل الطويل يحتاج تغليفًا أحكم، وموعد التسليم يُنسق معك كتابيًا.'] } })}
<section class="section"><div class="container">
  <h2 class="mb-8 text-2xl md:text-3xl">اختر وجهتك</h2>
  ${C.cardGrid(routes.map((r) => ({ href: `/cities/${r.slug}/`, title: `من الرياض إلى ${r.city}`, text: r.lead.split('.')[0] + '.', icon: 'route' })))}
  <div class="mt-14">${C.contentBody(p.sections)}</div>
</div></section>
${C.faqBlock(p.faqs, 'أسئلة عن نقل العفش خارج الرياض')}
${C.ctaBlock('تخطط للانتقال إلى مدينة أخرى؟', undefined, 'السلام عليكم، أرغب في تسعيرة نقل عفش من الرياض إلى مدينة أخرى.')}`;
  return {
    path: '/cities/', title: p.title, description: p.description, body, crumbs,
    schema: [{ ...C.serviceNode('/cities/', 'نقل العفش خارج الرياض', p.description, 'نقل العفش بين المدن'), areaServed: { '@type': 'Country', name: 'المملكة العربية السعودية' } }, C.faqNode('/cities/', p.faqs)],
  };
}

function routePage(r) {
  const path = `/cities/${r.slug}/`;
  const crumbs = [HOME, INTER, { name: `من الرياض إلى ${r.city}`, path }];
  const confirm = `<div class="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6">
  <h2 class="text-xl">قبل التحميل إلى ${esc(r.city)}: ما نتفق عليه معك</h2>
  <ul class="mt-4 grid gap-2 sm:grid-cols-2">${r.prep
    .map((x) => `<li class="flex items-start gap-2">${icon('check', 'mt-1 h-5 w-5 shrink-0 text-accent-600')}${esc(x)}</li>`).join('')}</ul>
</div>`;
  const others = routes.filter((x) => x.slug !== r.slug);
  const aside = sidebar('وجهات أخرى', others.map((x) => ({ href: `/cities/${x.slug}/`, text: `من الرياض إلى ${x.city}` })));
  const body = `${C.hero({ h1: r.h1, lead: r.lead, crumbs, eyebrow: 'النقل بين المدن', waText: `السلام عليكم، أرغب في تسعيرة نقل عفش من الرياض إلى ${r.city}.`, summary: { lines: [`نقل عفش من الرياض إلى ${esc(r.city)} بتغليف أحكم للمسافة الطويلة. ومن أهم ما نتفق عليه معك قبل التحميل: ${esc(r.prep[0])}.`] } })}
${twoCol(C.contentBody(r.sections) + confirm, aside)}
${C.faqBlock(r.faqs, `أسئلة عن نقل العفش إلى ${r.city}`)}
${C.relatedBlock([
    { title: 'خدمات تحتاجها للنقل الطويل', links: [{ href: '/cities/', text: 'نقل العفش خارج الرياض' }, { href: '/services/furniture-packing/', text: 'تغليف العفش' }, { href: '/services/furniture-storage/', text: 'تخزين العفش مؤقتًا' }, { href: '/prices/', text: 'كيف يُحسب سعر نقل العفش؟' }] },
    { title: 'أدلة مفيدة', links: [{ href: '/blog/moving-between-saudi-cities/', text: must(post('moving-between-saudi-cities'), 'x').h1 }, { href: '/blog/how-to-pack-furniture/', text: must(post('how-to-pack-furniture'), 'x').h1 }] },
  ], `خدمات وأدلة للنقل إلى ${r.city}`)}
${C.ctaBlock(`انقل عفشك إلى ${r.city}`, undefined, `السلام عليكم، أرغب في تسعيرة نقل عفش من الرياض إلى ${r.city}.`)}`;
  return {
    path, title: r.title, description: r.description, body, crumbs,
    schema: [{
      '@type': 'Service', '@id': `${abs(path)}#service`, name: r.keyword, serviceType: 'نقل العفش بين المدن', url: abs(path),
      provider: { '@id': `${SITE}/#business` },
      areaServed: [{ '@type': 'City', name: 'الرياض' }, { '@type': 'City', name: r.city }],
    }, C.faqNode(path, r.faqs)],
  };
}

/* ================================================================= BLOG */
function blogIndex() {
  const p = core.blogIndex;
  const crumbs = [HOME, BLOG];
  const used = Object.keys(CATEGORIES).filter((k) => posts.some((x) => x.category === k));
  const body = `${C.hero({ h1: p.h1, lead: p.lead, crumbs, summary: { facts: false, lines: [`${posts.length} دليلًا عمليًا عن التغليف والفك والتركيب والتخزين وتكلفة النقل والنقل بين المدن.`] } })}
<div class="section"><div class="container">${used.map((k) => `<section class="mt-12 first:mt-0" aria-labelledby="cat-${k}"><h2 id="cat-${k}" class="mb-6 text-2xl">${CATEGORIES[k]}</h2>${C.cardGrid(posts.filter((x) => x.category === k).map((x) => ({ href: `/blog/${x.slug}/`, title: x.h1, text: x.description, icon: 'article', more: 'اقرأ المقال' })))}</section>`).join('')}${p.body ? `<div class="prose-ar mt-14">${p.body}</div>` : ''}</div></div>
${C.ctaBlock()}`;
  return {
    path: '/blog/', title: p.title, description: p.description, body, crumbs, webPageType: 'CollectionPage',
    schema: [{ '@type': 'Blog', '@id': `${abs('/blog/')}#blog`, name: p.h1, url: abs('/blog/'), inLanguage: 'ar-SA', publisher: { '@id': `${SITE}/#business` } }],
  };
}

function postPage(p) {
  const path = `/blog/${p.slug}/`;
  const crumbs = [HOME, BLOG, { name: p.h1, path }];
  const published = p.published || C.config.contentDate;
  const updated = p.updated || published;
  const meta = `<!--shared--><p class="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-sm text-slate-600"><span>التصنيف: <strong class="text-brand-800">${CATEGORIES[p.category]}</strong></span><span class="text-slate-300" aria-hidden="true">|</span><span>نُشر: <time datetime="${published}">${fmtDate(published)}</time></span>${updated !== published ? `<span class="text-slate-300" aria-hidden="true">|</span><span>آخر تحديث: <time datetime="${updated}">${fmtDate(updated)}</time></span>` : ''}<span class="text-slate-300" aria-hidden="true">|</span><span>بواسطة: ${esc(B.name)}</span></p><!--/shared-->`;
  const body = `${C.hero({ h1: p.h1, lead: p.lead, crumbs, eyebrow: CATEGORIES[p.category], ctaText: 'استشرنا في نقلك', summary: { facts: false, lines: must(SUMMARIES.posts[p.slug], `summary for post ${p.slug}`) } })}
<article class="section"><div class="container max-w-4xl">${meta}${C.contentBody(p.sections, { toc: p.sections.length >= 4 })}</div></article>
${C.faqBlock(p.faqs, `أسئلة حول ${p.keyword}`)}
${C.relatedBlock([
    { title: 'خدمات مرتبطة بهذا الدليل', links: p.relatedServices.map((x) => { const s = must(svc(x), x); return { href: `/services/${s.slug}/`, text: s.name }; }) },
    { title: 'اقرأ أيضًا', links: p.relatedPosts.map((x) => { const q = must(post(x), x); return { href: `/blog/${q.slug}/`, text: q.h1 }; }) },
  ], `خدمات وأدلة في ${CATEGORIES[p.category]}`)}
${C.ctaBlock()}`;
  const schema = [{
    '@type': 'Article', '@id': `${abs(path)}#article`, headline: p.h1, description: p.description,
    datePublished: published, dateModified: updated, inLanguage: 'ar-SA', articleSection: CATEGORIES[p.category],
    mainEntityOfPage: { '@id': `${abs(path)}#webpage` }, image: p.photo ? [abs(p.photo.src), `${SITE}/assets/images/general/og-default.png`] : `${SITE}/assets/images/general/og-default.png`,
    author: { '@id': `${SITE}/#business` }, publisher: { '@id': `${SITE}/#business` },
  }];
  if (p.faqs && p.faqs.length) schema.push(C.faqNode(path, p.faqs));
  return { path, title: p.title, description: p.description, body, crumbs, schema, ogType: 'article', updated };
}

/* ================================================================= CORE / TRUST PAGES */
function simplePage(key, parentCrumbs = [HOME]) {
  const p = core[key];
  const crumbs = [...parentCrumbs, { name: p.crumb, path: p.path }];
  const body = `${C.hero({ h1: p.h1, lead: p.lead, crumbs, summary: SUMMARIES.core[key] })}
<section class="section"><div class="container max-w-4xl">${C.contentBody(p.sections)}</div></section>
${p.faqs ? C.faqBlock(p.faqs, p.faqTitle) : ''}
${C.ctaBlock()}`;
  const schema = [];
  if (p.faqs) schema.push(C.faqNode(p.path, p.faqs));
  return { path: p.path, title: p.title, description: p.description, body, crumbs, schema, webPageType: p.webPageType };
}

/** Commercial landing pages (/prices/, /best-…/, /cheapest-…/) — content in src/content/landing.js. */
function landingPage(p) {
  const crumbs = [HOME, { name: p.crumb, path: p.path }];
  const body = `${C.hero({ h1: p.h1, lead: p.lead, crumbs, summary: must(SUMMARIES.landing[p.key], `summary for ${p.key}`) })}
<section class="section"><div class="container max-w-4xl">${C.contentBody(p.sections)}</div></section>
${C.faqBlock(p.faqs, p.faqTitle)}
${C.relatedBlock([{ title: 'اقرأ أيضًا', links: p.related.map(([href, text]) => ({ href, text })) }], 'صفحات تساعدك على القرار')}
${C.ctaBlock()}`;
  const schema = [C.faqNode(p.path, p.faqs)];
  if (p.offerFrom) {
    schema.push({
      ...C.serviceNode(p.path, 'نقل العفش بالرياض', p.description, 'نقل العفش'),
      offers: { '@type': 'Offer', url: abs(p.path), priceSpecification: { '@type': 'PriceSpecification', minPrice: p.offerFrom, priceCurrency: 'SAR' } },
    });
  }
  return { path: p.path, title: p.title, description: p.description, body, crumbs, schema };
}

function contactPage() {
  const p = core.contact;
  const crumbs = [HOME, { name: p.crumb, path: p.path }];
  const endpoint = C.config.contactForm.endpoint;
  // No email line at all until the business has a real address (owner, 2026-12-09: none yet).
  const email = isReal(B.email)
    ? `<li><a class="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 font-bold text-brand-700 shadow-sm transition-all hover:border-brand-300 hover:text-brand-900 hover:shadow-md" href="mailto:${esc(B.email)}"><span class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-accent-600">${icon('mail', 'h-6 w-6')}</span><span dir="ltr">${esc(B.email)}</span></a></li>` : '';
  const addr = B.address && isReal(B.address.street)
    ? `<li class="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm"><span class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-accent-600">${icon('pin', 'h-6 w-6')}</span><span>${esc([B.address.street, B.address.district, B.address.city].filter(Boolean).join('، '))}</span></li>` : '';
  const hours = isReal(B.hours) ? `<li class="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm"><span class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-accent-600">${icon('clock', 'h-6 w-6')}</span><span>${esc(B.hours)}</span></li>` : '';
  const options = services.map((s) => `<option>${esc(s.name)}</option>`).join('') + '<option>نقل العفش خارج الرياض</option><option>أخرى</option>';
  const field = (id, label, input) => `<div><label for="${id}" class="mb-1.5 block text-sm font-bold text-brand-900">${label}</label>${input}</div>`;
  const inputCls = 'block w-full rounded-xl border border-slate-300/90 bg-slate-50/40 px-4 py-3 text-base transition-colors focus:border-brand-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-200';
  const body = `${C.hero({ h1: p.h1, lead: p.lead, crumbs, summary: { facts: false, lines: [`تواصل معنا في أي وقت، فنحن نعمل 24 ساعة: اتصال أو واتساب على <a class="font-bold text-brand-700 underline" href="${C.phoneHref}" dir="ltr">${esc(C.phoneLabel)}</a>.`, 'أرسل صور القطع وموقعي التحميل والتنزيل لتصلك تسعيرة مبدئية، والسعر النهائي في معاينة مجانية.', 'تبدأ الأسعار من 200 ريال حسب الكمية، وعلى العفش ضمان كامل.'] } })}
<section class="section bg-section-warm"><div class="container grid gap-12 lg:grid-cols-[1fr_1.3fr]">
  <div>
    <h2 class="text-2xl">وسائل التواصل</h2>
    <ul class="mt-6 space-y-4 text-base sm:text-lg">
      <li><a class="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 font-bold text-brand-700 shadow-sm transition-all hover:border-brand-300 hover:text-brand-900 hover:shadow-md" href="${C.phoneHref}" data-track="phone"><span class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-accent-600">${icon('phone', 'h-6 w-6')}</span><span dir="ltr">${esc(C.phoneLabel)}</span></a></li>
      <li><a class="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 font-bold text-brand-700 shadow-sm transition-all hover:border-brand-300 hover:text-brand-900 hover:shadow-md" href="${C.waHref()}" rel="noopener" data-track="whatsapp"><span class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-whats-600">${icon('whatsapp', 'h-6 w-6')}</span><span>محادثة واتساب</span></a></li>
      ${email}${addr}${hours}
    </ul>
    <div class="prose-ar mt-10">${p.aside}</div>
  </div>
  <div class="rounded-2xl border border-slate-200/90 border-t-4 border-t-accent-400 bg-white p-6 shadow-md md:p-8">
    <h2 class="text-2xl">نموذج طلب تسعيرة</h2>
    <p class="mt-2 text-slate-600">${endpoint ? 'املأ البيانات وسنتواصل معك.' : 'عند الإرسال تُفتح محادثة واتساب برسالة جاهزة تحتوي على بياناتك.'}</p>
    <form class="mt-6 grid gap-5 sm:grid-cols-2" ${endpoint ? `action="${esc(endpoint)}" method="post"` : 'action="#" method="post"'} data-contact-form novalidate>
      ${field('f-name', 'الاسم', `<input id="f-name" name="name" type="text" autocomplete="name" required class="${inputCls}">`)}
      ${field('f-phone', 'رقم الجوال', `<input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required pattern="[0-9+\\s]{9,15}" dir="ltr" class="${inputCls} text-end">`)}
      ${field('f-service', 'الخدمة المطلوبة', `<select id="f-service" name="service" required class="${inputCls}">${options}</select>`)}
      ${field('f-date', 'التاريخ المفضل (اختياري)', `<input id="f-date" name="date" type="date" class="${inputCls}">`)}
      ${field('f-from', 'من (الحي أو المدينة)', `<input id="f-from" name="from" type="text" required class="${inputCls}">`)}
      ${field('f-to', 'إلى (الحي أو المدينة)', `<input id="f-to" name="to" type="text" required class="${inputCls}">`)}
      <div class="sm:col-span-2">${field('f-details', 'تفاصيل إضافية (الدور، المصعد، القطع الكبيرة)', `<textarea id="f-details" name="details" rows="4" class="${inputCls}"></textarea>`)}</div>
      <div class="hidden" aria-hidden="true"><label for="f-hp">اترك هذا الحقل فارغًا</label><input id="f-hp" name="company_website" type="text" tabindex="-1" autocomplete="off"></div>
      <div class="sm:col-span-2">
        <button type="submit" class="btn-primary w-full sm:w-auto" data-track="cta">${icon('whatsapp', 'h-5 w-5')}إرسال الطلب</button>
        <p class="mt-3 text-sm text-slate-500">باستخدامك النموذج توافق على <a class="font-bold text-brand-600 underline" href="/privacy-policy/">سياسة الخصوصية</a>.</p>
        <noscript><p class="mt-3 rounded-xl bg-amber-50 p-3 font-bold text-slate-800">النموذج يحتاج إلى تفعيل JavaScript. يمكنك التواصل معنا مباشرة عبر الهاتف أو واتساب.</p></noscript>
        <p data-form-status role="status" aria-live="polite"></p>
      </div>
    </form>
  </div>
</div></section>`;
  return { path: p.path, title: p.title, description: p.description, body, crumbs, webPageType: 'ContactPage' };
}

function errorPage(code) {
  const p = core[`e${code}`];
  const body = `<section class="section"><div class="container max-w-3xl text-center">
  <p class="text-7xl font-extrabold text-accent-500">${code}</p>
  <h1 class="mt-4 text-3xl">${esc(p.h1)}</h1>
  <p class="mt-4 text-lg leading-8 text-slate-600">${p.lead}</p>
  <div class="mt-8 flex flex-wrap justify-center gap-3"><a href="/" class="btn-primary">العودة إلى الرئيسية</a><a href="/services/" class="btn-ghost">خدماتنا</a><a href="/contact/" class="btn-ghost">تواصل معنا</a></div>
</div></section>`;
  return { path: `/${code}.html`, title: p.title, description: p.lead, body, noIndex: true, isError: true };
}

/** Every page of the site, in sitemap order. */
function allPages() {
  return [
    { group: 'pages', ...home() },
    { group: 'pages', ...simplePage('about') },
    { group: 'pages', ...contactPage() },
    { group: 'pages', ...simplePage('faq') },
    { group: 'pages', ...simplePage('privacy') },
    { group: 'pages', ...simplePage('terms') },
    ...landing.map((l) => ({ group: 'pages', keyword: l.keyword, ...landingPage(l) })),
    { group: 'services', ...servicesIndex() },
    ...services.map((s) => ({ group: 'services', keyword: s.keyword, ...servicePage(s) })),
    { group: 'neighborhoods', ...neighborhoodsIndex() },
    ...regions.map((r) => ({ group: 'neighborhoods', keyword: r.keyword, ...regionPage(r) })),
    ...neighborhoods.map((n) => ({ group: 'neighborhoods', keyword: n.keyword, ...neighborhoodPage(n) })),
    { group: 'intercity', ...intercityHub() },
    ...routes.map((r) => ({ group: 'intercity', keyword: r.keyword, ...routePage(r) })),
    { group: 'blog', ...blogIndex() },
    ...posts.map((p) => ({ group: 'blog', keyword: p.keyword, ...postPage(p) })),
    { group: 'error', ...errorPage(404) },
    { group: 'error', ...errorPage(500) },
  ];
}

module.exports = { allPages };
