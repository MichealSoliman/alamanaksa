/**
 * REAL COMPANY PHOTOS (supplied by the owner 2026-12-14; originals in src/assets/photos-originals/, not deployed).
 * Processed: camera watermark cropped, WebP 900w + 600w, no EXIF. Alt/captions describe only what is visible —
 * no claimed location, date or customer. Each photo is used on ONE page, in the section it illustrates.
 *
 * Usage: require('./photos').apply(pages, 'services') after content merges.
 */
const P = (file, w, h, alt, caption) => ({ src: `/assets/images/${file}.webp`, src600: `/assets/images/${file}-600.webp`, w, h, alt, caption });

const PHOTOS = {
  services: {
    'furniture-packing': { section: 'مواد التغليف ووظيفة كل منها',
      img: P('services/furniture-packing-riyadh', 900, 1104, 'كنبة مغلفة بالكامل بنايلون التغليف المطاطي الأزرق قبل نقلها', 'من أعمالنا: كنبة مغلفة بالنايلون المطاطي من كل الجهات، بما فيها الأرجل، قبل التحميل.') },
    'heavy-furniture-moving': { section: 'طريقة التعامل مع كل قطعة ثقيلة',
      img: P('services/heavy-furniture-moving-riyadh', 900, 1104, 'ثلاجة كبيرة بابين مغلفة بالنايلون وأبوابها مثبتة قبل النقل', 'من أعمالنا: ثلاجة بابين مغلفة وأبوابها مثبتة، جاهزة للنقل وهي قائمة.') },
    'apartment-moving': { section: 'ما الذي يميّز نقل الشقق؟',
      img: P('services/apartment-moving-riyadh', 900, 1204, 'كرسي مجلس مغلف بالنايلون مع وسائده داخل شقة قبل نقلها', 'من أعمالنا: كرسي مجلس مغلف مع وسائده داخل الشقة، جاهز للخروج إلى المصعد.') },
    'furniture-moving': { section: 'خطوات النقل يوم التنفيذ',
      img: P('services/furniture-moving-inside-riyadh', 900, 1104, 'صندوق سيارة نقل محمل بأثاث خشبي ومراتب مغلفة بالنايلون ومرتبة قائمة', 'من أعمالنا: تحميل منظم داخل صندوق السيارة؛ الألواح والقطع قائمة ومغلفة ومتلاصقة حتى لا تتحرك.') },
  },
  posts: {
    'how-to-pack-furniture': { section: 'تغليف كل نوع من القطع',
      img: P('blog/wrapped-tall-furniture-corner-guards', 900, 1104, 'قطعة أثاث طويلة مغلفة بالنايلون المطاطي مع زوايا حماية على الأركان', 'زوايا الحماية على الأركان تحت طبقة النايلون: هنا يحدث معظم الخدش أثناء الحمل.') },
    'moving-heavy-furniture': { section: 'الغسالة',
      img: P('blog/washing-machine-wrapped-for-moving', 900, 1104, 'غسالة ملابس مغلفة بالكامل بالنايلون المطاطي استعدادًا للنقل', 'غسالة مغلفة بعد تفريغ الماء منها؛ الغطاء العلوي مثبت حتى لا ينفتح أثناء الحمل.') },
  },
  core: {
    intercityHub: { section: 'كيف يتم النقل بين المدن؟',
      img: P('general/truck-loaded-intercity-move', 900, 1104, 'صندوق سيارة نقل محمل بترتيب: مراتب وأثاث مغلف في الأعلى وكراتين وحقائب في الأسفل', 'من أعمالنا: حمولة مرتبة للنقل الطويل؛ الكراتين متراصة بلا فراغات، والقطع المغلفة مثبتة فوقها وبجانبها.') },
  },
};

/** Attach each photo to the section whose h2 matches; throws if a page or section is missing. */
function apply(pages, group) {
  const map = PHOTOS[group] || {};
  const list = Array.isArray(pages) ? pages : null;
  for (const [key, { section, img }] of Object.entries(map)) {
    const page = list ? list.find((p) => p.slug === key) : pages[key];
    if (!page) throw new Error(`photos: unknown ${group} page "${key}"`);
    const s = (page.sections || []).find((x) => x.h2 === section);
    if (!s) throw new Error(`photos: section "${section}" not found on ${group}/${key}`);
    s.figure = img;
    page.photo = page.photo || img;
  }
  return pages;
}

module.exports = { PHOTOS, apply };
