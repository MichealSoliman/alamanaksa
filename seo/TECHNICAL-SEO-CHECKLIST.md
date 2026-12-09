# TECHNICAL SEO CHECKLIST

- **آخر فحص:** 2026-12-09 (الموقع المنشور) · مكمّل لـ `docs/technical-seo-checklist.md` (قائمة البناء الأصلية).
- ✅ = مُتحقق بالدليل · ⚠️ = يحتاج إجراء · ⏳ = لم يُقس · 🔁 = متابعة دورية

## 1. الزحف والوصول
- [✅] **T1 مُغلق 2026-12-09:** Rich Results Test جلب الصفحة بنجاح — Googlebot الحقيقي يمر؛ الـ 403 للـ bots المزيّفة فقط. (الأصل: T1 Googlebot UA → 403.) التحقق: Rich Results Test (`https://search.google.com/test/rich-results`) على الرئيسية + URL Inspection Live Test بعد إضافة GSC. إن فشل: hPanel → Security / LiteSpeed bot protection → السماح لـ Googlebot المُتحقق منه (**لا يُعدّل إلا بموافقتك**).
- [✅] robots.txt: `Allow: /` + Sitemap.
- [✅] لا روابط داخلية مكسورة (فحص 53 صفحة).
- [✅] لا صفحات يتيمة.
- [✅] المحتوى في HTML الخام (لا اعتماد على JS).
- [🔁] GSC → Settings → Crawl stats: نسبة 403/5xx = 0.

## 2. الفهرسة
- [✅] **T2** الموقع مربوط بـ GSC (2026-12-09). [⏳] التأكد من إرسال sitemap.xml وحالته Success.
- [✅] sitemap.xml: 53 URL، كلها 200 + canonical + indexable.
- [✅] canonical ذاتي مطلق على 53/53.
- [✅] `meta robots: index, follow` على 53/53؛ صفحات الأخطاء `noindex`.
- [✅] 404 حقيقي (ليس soft 404).
- [🔁] GSC → Pages: متابعة "Discovered – currently not indexed" و"Crawled – currently not indexed".
- [ ] `lastmod` يتغير **فقط** عند تغيير حقيقي (`contentDate`).

## 3. Redirects و Host
- [✅] http → https (301)، www → non-www (301)، `/index.html` → `/` (301)، إضافة trailing slash (301).
- [⚠️] T8 سلسلة redirect من قفزتين لـ `http://www.` — P3؛ إن كان hPanel يفرض HTTPS، يمكن إيقافه والاعتماد على `.htaccess` (**إعداد استضافة — يحتاج موافقتك**).
- [ ] HSTS: يُفعّل فقط بعد التأكد من HTTPS على كل الـ variants (معلق في `.htaccess`).

## 4. الأداء و Core Web Vitals
- [⏳] PageSpeed Insights (موبايل/ديسكتوب): الرئيسية، `/services/furniture-moving/`، `/areas/al-malqa/`، `/blog/how-to-pack-furniture/`.
- [✅] brotli مفعل (الرئيسية 8.7KB مضغوطة)، cache headers صحيحة، CSS 28KB، خطوط woff2 محلية مع preload.
- [ ] عند إضافة صور حقيقية: WebP/AVIF، `width`/`height`، `loading="lazy"` تحت الطية، لا lazy لصورة LCP، `fetchpriority="high"` لصورة البطل.
- [🔁] GSC → Core Web Vitals (بعد توفر بيانات CrUX).

## 5. البيانات المنظمة
- [✅] JSON-LD صالح على 53/53؛ لا تقييمات مختلقة.
- [✅] Rich Results Test للرئيسية (2026-12-09): Local businesses ✅ (non-critical issues — تحتاج تفاصيل) + Organization ✅. [⏳] باقي العينة + Schema Markup Validator (`https://validator.schema.org/`) لعينة: رئيسية، خدمة، حي، مقال.
- [⚠️] `MovingCompany` ينقصه: `email`، `sameAs` (GBP + حسابات حقيقية)، `openingHoursSpecification`، `foundingDate`، `identifier` (السجل التجاري) — **تُضاف فقط بقيم حقيقية** عبر `site.config.js`.
- [ ] لا `address` إلا إن كان مقرًا حقيقيًا يستقبل العملاء ويظهر في GBP.

## 6. HTML والمحتوى
- [✅] H1 واحد لكل صفحة، لا تكرار Title/H1/Description.
- [✅] إزالة `TODO` من `/contact/` و`/about/` و`security.txt` (محليًا 2026-12-09 — ⏳ بانتظار الرفع).
- [✅] alt لكل الصور.
- [⚠️] og:image واحدة لكل الصفحات — لاحقًا صور خاصة لكل خدمة.

## 7. الربط الداخلي
- [⚠️] إضافة كل الخدمات إلى الفوتر (انظر architecture §6).
- [ ] breadcrumb الجهات بعد إنشاء صفحاتها.

## 8. النشر
- [⚠️] النسخة المنشورة أقدم من المحلية (فرق تصميمي فقط). بعد أي تعديل: `npm run check` → رفع الملفات المتغيرة + `assets/` + `sitemap.xml`.
- [ ] بعد كل نشر: فحص 5 URLs عشوائية = 200، و`/contact/` بلا TODO.

## 9. أوامر التحقق القابلة للتكرار
```bash
# حالة كل URLs في sitemap
curl -s https://alamanaksa.com/sitemap.xml | grep -o "<loc>[^<]*" | sed 's/<loc>//' | while read u; do curl -s -o /dev/null -w "%{http_code} $u\n" "$u"; done
# البحث عن TODO في الموقع المنشور
for p in / /contact/ /about/; do curl -s https://alamanaksa.com$p | grep -c TODO; done
# Redirects
for u in http://alamanaksa.com/ http://www.alamanaksa.com/ https://www.alamanaksa.com/; do curl -s -o /dev/null -w "%{http_code} -> %{redirect_url}\n" $u; done
```
