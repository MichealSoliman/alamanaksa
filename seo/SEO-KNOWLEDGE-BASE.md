# SEO KNOWLEDGE BASE — مرجع المشروع

- **آخر مراجعة:** 2026-12-09
- **طريقة التحقق في هذه الجلسة:** المعلومات مبنية على وثائق Google Search Central الرسمية (معرفتي بها حتى منتصف 2026) + فحص حالة التحديثات الحالية عبر بحث ويب في 2026-12-09. **لم تُجلب كل صفحة رسمية حرفيًا في هذه الجلسة**؛ قبل أي قرار كبير مبني على بند معين، تُراجَع الصفحة الرسمية المرتبطة به ويُحدَّث التاريخ هنا.

## مفتاح التصنيف
- 🟢 **مؤكد من Google** — مذكور في وثائق Google الرسمية.
- 🟡 **ممارسة صناعية** — متفق عليها بين خبراء SEO، غير منصوص عليها كعامل ترتيب.
- 🔴 **فرضية** — تحتاج اختبار وقياس في Search Console قبل الاعتماد عليها.

---

## 1. المصادر الرسمية

| المصدر | الرابط | الاستخدام في المشروع |
|---|---|---|
| Google Search Central | https://developers.google.com/search | المرجع الأول |
| SEO Starter Guide | https://developers.google.com/search/docs/fundamentals/seo-starter-guide | أساسيات العناوين والبنية والروابط |
| Search Essentials | https://developers.google.com/search/docs/essentials | الحد الأدنى التقني + سياسات السبام |
| Spam Policies | https://developers.google.com/search/docs/essentials/spam-policies | doorway pages، scaled content، fake reviews |
| Crawling & Indexing | https://developers.google.com/search/docs/crawling-indexing | robots، sitemap، canonical، redirects |
| Creating helpful content | https://developers.google.com/search/docs/fundamentals/creating-helpful-content | تقييم المحتوى (Who/How/Why) |
| Structured data intro | https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data | Schema |
| Structured data general guidelines | https://developers.google.com/search/docs/appearance/structured-data/sd-policies | ممنوع وصف محتوى غير ظاهر |
| Local Business structured data | https://developers.google.com/search/docs/appearance/structured-data/local-business | MovingCompany |
| Core Web Vitals | https://developers.google.com/search/docs/appearance/core-web-vitals | LCP/INP/CLS |
| Ranking systems guide | https://developers.google.com/search/docs/appearance/ranking-systems-guide | أنظمة الترتيب المعلنة |
| Verifying Googlebot | https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot | **مرتبط مباشرة بمشكلة 403 (T1)** |
| Quality Rater Guidelines (PDF) | https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf | فهم E-E-A-T (ليس عامل ترتيب مباشر) |
| Search Status Dashboard | https://status.search.google.com/ | تواريخ التحديثات |
| Documentation updates | https://developers.google.com/search/updates | تغييرات الوثائق |
| Google Business Profile – local ranking | https://support.google.com/business/answer/7091 | الترتيب المحلي |
| Search Console | https://search.google.com/search-console/about | القياس |

## 2. حالة التحديثات (فُحصت 2026-12-09)
- **December 2026 spam update:** بدأ 2026-12-08 حسب Search Status Dashboard (التقارير الثانوية؛ يُراجع الـ dashboard مباشرة).
- **December 2026 core update:** أُعلن مسبقًا في أواخر نوفمبر؛ التقارير متضاربة حول بدئه. **لا تُقرأ أي تقلبات ترتيب خلال ديسمبر 2026 كنتيجة لتعديلاتنا** قبل انتهاء التحديثين.
- November 2026 core update: 10–24 نوفمبر.
- المصادر الثانوية التي استُخدمت للتواريخ: keywordseverywhere.com/news/google-algorithm-updates، crawlraven.com — تُعامل كثانوية.

## 3. الإجابة على أسئلة البحث الـ 15

### 1. كيف يكتشف Google الصفحات الجديدة؟
🟢 عبر الروابط من صفحات معروفة، وعبر sitemaps المرسلة، وطلبات الفهرسة في URL Inspection. الموقع الجديد بلا روابط خارجية يعتمد عمليًا على الـ sitemap و Search Console.

### 2. Crawling
🟢 Googlebot (أساسًا smartphone crawler — mobile-first indexing) يجلب الصفحات مع احترام robots.txt. حجم الزحف يتحدد بقدرة الخادم وطلب Google على المحتوى. 🟢 Google توصي بالتحقق من Googlebot عبر reverse DNS (`googlebot.com`/`google.com`) — وهذا بالضبط ما تفعله حماية Hostinger على الأرجح؛ إن كانت الحماية تحجب Googlebot الحقيقي فسيظهر ذلك في Crawl Stats وفي URL Inspection.

### 3. Indexing
🟢 Google يحلل المحتوى، يجمع الصفحات المكررة ويختار canonical، يقرر هل يفهرس الصفحة. **الفهرسة ليست مضمونة** حتى لصفحة سليمة تقنيًا.

### 4. كيف يختار Google ما يظهر؟
🟢 أنظمة الترتيب تقيّم: معنى الاستعلام، صلة المحتوى، الجودة، قابلية الاستخدام، السياق (الموقع الجغرافي للباحث — مهم جدًا لـ "نقل عفش").

### 5. العوامل المؤثرة في الترتيب
🟢 Google لا تنشر قائمة أوزان. المعلن: الصلة، الجودة/الفائدة، الروابط (PageRank ما زال أحد الأنظمة المعلنة)، page experience (كإشارة ضمن أخرى، ليست حاسمة)، الأصالة، الموقع الجغرافي.
🔴 أي ادعاء "عامل رقم 1" أو أوزان محددة = غير مثبت.

### 6. أنظمة الترتيب الأساسية
🟢 راجع Ranking systems guide: BERT، neural matching، RankBrain، passage ranking، reviews system، spam detection (SpamBrain)، link analysis، local news، freshness، deduplication، original content، site diversity. منذ مارس 2024 أصبح "helpful content" جزءًا من الأنظمة الأساسية (core) وليس نظامًا منفصلًا.

### 7. Helpful Content
🟢 المحتوى المكتوب للناس أولًا. أسئلة Google للتقييم الذاتي: هل يقدم معلومات أصلية؟ هل سيشعر القارئ أنه تعلم ما يكفي؟ هل يظهر خبرة مباشرة؟ هل كُتب أساسًا لجذب زيارات من محركات البحث؟
**تطبيقنا:** المحتوى الحالي يجتاز هذا جيدًا. الضعف: غياب أدلة الخبرة المباشرة (صور، حالات حقيقية، أرقام حقيقية).

### 8. E-E-A-T
🟢 مفهوم من Quality Rater Guidelines؛ المقيّمون لا يغيّرون الترتيب مباشرة. 🟢 Google تقول إن أنظمتها تبحث عن إشارات تتوافق مع E-E-A-T، و**الثقة (Trust) هي الأهم**.
**لشركة خدمات منزلية:** الثقة = هوية واضحة، طرق تواصل حقيقية، سجل تجاري، مراجعات، شروط واضحة.

### 9. المواقع الجديدة
🟢 لا يوجد "sandbox" رسمي حسب تصريحات Google. 🟡 عمليًا المواقع الجديدة تحتاج وقتًا لاكتساب الإشارات (روابط، سلوك، تاريخ). 🔴 المدة غير قابلة للتنبؤ — لا وعود بمواعيد.

### 10. منافسة المواقع القديمة محليًا
🟡 الاستراتيجية: (1) GBP قوي بمراجعات حقيقية (الخرائط مستقلة نسبيًا عن عمر الدومين)، (2) الفوز في long-tail (خدمات + أحياء) قبل الكلمة الرئيسية، (3) جودة محتوى واضحة التفوق، (4) روابط محلية حقيقية.

### 11. مفهرسة لكن لا تظهر
🟡 الأسباب الشائعة: ضعف الصلة مقارنة بالمنافسين، قلة الإشارات (روابط/علامة)، cannibalization، نية بحث غير مطابقة، الاستعلام محلي والباحث بعيد.

### 12. ضعف الترتيب رغم جودة المحتوى
🟡 الجودة شرط لازم غير كافٍ؛ السلطة (روابط/شهرة العلامة) والصلة المحلية (GBP) غالبًا الفارق في الخدمات المحلية.

### 13. الروابط الداخلية والخارجية
🟢 روابط `<a href>` قابلة للزحف، نص رابط وصفي، كل صفحة مهمة يجب أن يصلها رابط. 🟢 الروابط المدفوعة يجب أن تحمل `rel="sponsored"`؛ شراء الروابط لتمرير PageRank مخالف لسياسات السبام.

### 14. التشابه و Canonical
🟢 `rel=canonical` إشارة قوية وليست أمرًا. Google قد يختار canonical مختلف. 🟢 **Doorway pages** (صفحات متعددة لمدن/أحياء متشابهة تقود لنفس الوجهة) مخالفة صريحة لسياسات السبام.
🟢 **Scaled content abuse** (منذ مارس 2024): إنتاج صفحات كثيرة بلا قيمة — بأي وسيلة (بشرية أو AI) — مخالف.

### 15. البحث المحلي
🟢 حسب Google Business Profile Help: الترتيب المحلي يعتمد على **الصلة (Relevance) والمسافة (Distance) والشهرة (Prominence)**. الشهرة تتضمن المراجعات وعددها وتقييمها والروابط والمقالات.
🟢 سياسات GBP: الاسم يجب أن يطابق الاسم الحقيقي (إضافة كلمات مفتاحية للاسم مخالفة)، service-area business تخفي العنوان، لا عناوين وهمية.

## 4. قواعد Schema الحرجة للمشروع
- 🟢 لا يجوز وصف محتوى غير ظاهر للمستخدم.
- 🟢 `aggregateRating`/`Review` الذاتية (self-serving) لـ LocalBusiness/Organization **لا تُظهر نجوم** في النتائج، وتقييمات مختلقة مخالفة.
- 🟢 FAQ rich results منذ 2023 محصورة بمواقع حكومية/صحية موثوقة — FAQPage schema عندنا لن يعطي rich result لكنه غير ضار.
- 🟢 BreadcrumbList يعمل ويظهر.

## 5. Core Web Vitals (عتبات "Good" عند p75)
🟢 LCP ≤ 2.5s · INP ≤ 200ms · CLS ≤ 0.1. 🟢 page experience ليست عاملًا حاسمًا أمام صلة المحتوى.

## 6. سجل المراجعات
| التاريخ | ما تمت مراجعته | ملاحظة |
|---|---|---|
| 2026-12-09 | إنشاء الملف؛ فحص حالة تحديثات ديسمبر 2026 | لا تُقيّم تغيرات الترتيب حتى انتهاء تحديثات ديسمبر |
