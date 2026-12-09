# CHANGELOG — SEO

صيغة كل مدخل: التاريخ · ما تغيّر · الملفات · السبب · النتيجة المتوقعة · طريقة القياس · الحالة

---

## 2026-12-09 — المرحلة 1: الاستكشاف (لا تعديل على الموقع)
- **ما تغيّر:** إنشاء نظام ملفات SEO في `seo/` (13 ملفًا). **لم يُعدّل أي ملف من ملفات الموقع أو `src/` أو إعدادات الاستضافة.**
- **الملفات:** `seo/SEO-MASTER-PLAN.md`، `SEO-KNOWLEDGE-BASE.md`، `WEBSITE-SEO-AUDIT.md`، `KEYWORD-MASTER-DATABASE.csv`، `COMPETITOR-ANALYSIS.md`، `WEBSITE-SEO-ARCHITECTURE.md`، `CONTENT-STRATEGY-90-DAYS.md`، `TECHNICAL-SEO-CHECKLIST.md`، `BACKLINK-STRATEGY.md`، `LOCAL-SEO-STRATEGY.md`، `SEO-PROGRESS-REPORT.md`، `CHANGELOG-SEO.md`، `NEXT-ACTIONS.md`.
- **السبب:** طلب المالك بدء المشروع بمرحلة استكشافية قبل أي تعديل.
- **المكان:** `seo/` محجوب في `.htaccess` (`RewriteRule ^(...|seo|...)`) ومُدرج في `PRIVATE_DIRS`؛ `npm run build` يعيد كتابة `seo/keyword-map.csv` فقط ولا يمس الملفات الجديدة.
- **النتيجة المتوقعة:** أساس موثق لقرارات التنفيذ.
- **القياس:** موافقة المالك على NEXT-ACTIONS.
- **الحالة:** ✅

## 2026-12-09 — تحقق: Googlebot الحقيقي غير محجوب (T1 مُغلق)
- **الدليل:** Rich Results Test على `https://alamanaksa.com/` → "Crawled successfully on Dec 9, 2026, 11:57:59 AM"، و2 valid items (Local businesses مع non-critical issues، Organization).
- **الاستنتاج:** الـ 403 لـ UA "Googlebot" من IPs غير تابعة لـ Google هو حماية ضد الـ bots المزيّفة فقط. لا إجراء مطلوب على الاستضافة.
- **المالك:** الموقع رُبط بـ Google Search Console. لا يوجد Google Business Profile.
- **الحالة:** ✅

## 2026-12-09 — B1: إزالة placeholders البريد الإلكتروني من الموقع
- **ما تغيّر:** (1) `site.config.js`: `email: null` بدل `'TODO_EMAIL'` (المالك: لا يوجد بريد حاليًا). (2) `src/templates/pages.js`: سطر البريد في `/contact/` لا يُعرض إطلاقًا ما لم يوجد بريد حقيقي (كان يعرض `[TODO: البريد الإلكتروني]` + `mailto:TODO_EMAIL`). (3) `scripts/build.js`: `security.txt` → `Contact: https://alamanaksa.com/contact/` بدل `mailto:TODO_EMAIL` (RFC 9116 يقبل https URI). (4) `src/content/core.js`: نقل تعليق TODO من HTML المنشور في `/about/` إلى تعليق JS في المصدر.
- **الملفات المولّدة المتغيرة:** `contact/index.html`، `about/index.html`، `security.txt`، `.well-known/security.txt`؛ باقي الصفحات تغيّر فيها `?v=hash` للـ CSS/JS فقط (مُتحقق بـ git diff).
- **السبب:** نص TODO ظاهر للزوار وGoogle = إشارة سلبية على الثقة (Trust في E-E-A-T) ويبدو كموقع غير مكتمل.
- **الاختبار:** `npm run check` → 0 errors، 1 warning (`hasOwnStorage` غير معروف). `grep TODO` على كل HTML المولّد = لا نتائج.
- **النتيجة المتوقعة:** صفحة تواصل نظيفة؛ لا أثر على الترتيب يمكن قياسه مباشرة.
- **القياس:** بعد الرفع: `curl -s https://alamanaksa.com/contact/ | grep -c TODO` = 0.
- **الحالة:** ✅ محليًا · ⏳ **بانتظار رفع المالك للملفات إلى Hostinger**

## 2026-12-09 — B3: كل الخدمات الـ 12 في الفوتر
- **ما تغيّر:** `src/templates/components.js` → `FOOTER_SERVICES` من 6 إلى 12 خدمة؛ عمود الخدمات بعرض عمودين (`lg:grid-cols-5` + `lg:col-span-2`، قائمة `grid-cols-2`).
- **السبب:** تدقيق T17 — 6 خدمات كانت تصلها روابط من 6–14 صفحة فقط (المكاتب 6، المطابخ 9، التنزيل 9، الشقق 11، الفلل 12، الثقيل 14).
- **الاختبار:** `npm run check` → 0 errors؛ كل خدمة الآن مربوطة من 52 صفحة؛ لقطات الفوتر 1366px و820px سليمة.
- **النتيجة المتوقعة:** زحف أسرع وتوزيع أهمية داخلية متساوٍ على صفحات الخدمات.
- **القياس:** GSC → Links → Internal links لكل صفحة خدمة؛ ظهور الصفحات الست في Pages (indexed).
- **الحالة:** ✅ محليًا · ⏳ بانتظار الرفع

## 2026-12-09 — المستودع: `hasOwnStorage: true`
- **ما تغيّر:** `site.config.js` → `hasOwnStorage: true`؛ صفحة `/services/furniture-storage/`: الوصف والبطاقة وقسم "مستودعنا وشروط التخزين" تذكر مستودعًا خاصًا بالشركة. **لم يُذكر الموقع أو المساحة أو التكييف** (غير مزوّدة).
- **السبب:** تأكيد المالك؛ إزالة آخر placeholder warning؛ ميزة تنافسية مقابل amana0furniture.com الذي يسوّق "مستودعات".
- **الحالة:** ✅ محليًا · ⏳ الرفع

## 2026-12-09 — N5: صفحة جديدة `/services/dyna-moving/` (دينا ودباب نقل عفش)
- **Primary KW:** دينا نقل عفش بالرياض · **Secondary:** دباب نقل عفش، دينا نقل اثاث، نقل قطع اثاث.
- **السبب:** كل المنافسين المحللين يستهدفون "دينا"؛ المالك أكد تقديم دينا + دباب بالسائق والعمال.
- **ضوابط:** لا أحجام سيارات ولا عدد أسطول ولا أسعار. 440 كلمة، أقصى تشابه مع أي صفحة 2.7%.
- **الربط:** الفوتر (كل الصفحات)، `/areas/south-riyadh/`، `/services/`.
- **القياس:** GSC → Performance → Query يحتوي "دينا" أو "دباب".

## 2026-12-09 — N2/N3/N4/N6: صفحات الجهات الأربع
- **الصفحات:** `/areas/north-riyadh/`، `/areas/east-riyadh/`، `/areas/south-riyadh/`، `/areas/west-riyadh/` — محتوى في `src/content/regions.js`، قالب `regionPage()` في `src/templates/pages.js`، تسجيل الكلمات في `scripts/build.js`.
- **الزوايا:** الشمال = بيوت جديدة وفلل متعددة الطوابق · الشرق = بيوت قائمة وعمائر بالدرج + مخططات جديدة · الجنوب = رحلات عبر المدينة ونقل جزئي · الغرب = عمائر وبيوت عائلية (لا صفحات أحياء غربية بعد؛ الأحياء مذكورة كنص فقط).
- **ضوابط anti-doorway:** أقصى تشابه 2.6%؛ كل صفحة 335–378 كلمة؛ قائمة `verify` لكل صفحة للمراجعة.
- **الربط:** `/areas/` (شبكة جهات أعلى الصفحة)، الرئيسية (عناوين الجهات صارت روابط + سطر غرب الرياض)، الفوتر، الشريط الجانبي لكل صفحة حي. **breadcrumb الأحياء لم يتغير** (قاعدة audit: عمق breadcrumb = عمق URL).
- **القياس:** GSC → Queries "شمال/شرق/جنوب/غرب الرياض".

## 2026-12-09 — B8: تقليل التكرار القالبي في صفحات المدن الـ 9
- **ما تغيّر:** صندوق "ما الذي نؤكده معك قبل التحميل؟" (6 بنود متطابقة في الصفحات التسع) → "قبل التحميل إلى {المدينة}: ما نتفق عليه معك" بأربعة بنود خاصة بكل وجهة (`prep` في `src/content/routes.js`).
- **القياس قبل/بعد (5-gram Jaccard على `<main>` كاملًا):** أقصى 24.3% → **18.8%**، متوسط ~21% → **16.7%**. بدون القوالب المشتركة (sidebar/روابط/CTA الموحدة في كل الموقع): متوسط **6.8%**.
- **الحالة:** ✅ محليًا · ⏳ الرفع

## 2026-12-09 — حالة البناء النهائية قبل الرفع
- `npm run check` → **60 ملفًا (58 صفحة indexable)، 0 أخطاء، 0 تحذيرات**. sitemap = 58 URL. لا روابط داخلية مكسورة. لا "TODO" في أي HTML. الـ build warning الوحيد: `commercialRegistration` (لا يظهر في الموقع لأنه يُعرض فقط عند توفره).
