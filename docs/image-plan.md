# Image plan

## Current state (honest)

* (2026-12-14) 7 real company photos are now used — see `src/content/photos.js`. Before that, no photographs were used. The site ships only original vector graphics:
  `src/assets/images/hero/moving-truck-illustration.svg` (homepage hero, illustration — not presented as a photo),
  `src/assets/images/general/pattern-boxes.svg` (decorative), `src/assets/favicon.svg` (logo mark).
* Generated rasters: app icons (`assets/images/logo/*.png`), `favicon.ico`, and a simple branded
  `assets/images/general/og-default.png` (1200×630) used for social sharing. **Replace the OG image** with a designed one containing the logo and name.
* Stock photos must not be presented as the company's own work. If stock is used, use it only for generic illustration, never captioned as "our team/our truck".

## Photos to shoot (real company work)

Export as WebP (and optionally AVIF), longest side ≤ 1600 px, ~100–200 KB, sRGB. Place under `src/assets/images/<folder>/`.

| File name | Page | Suggested alt text |
|---|---|---|
| `hero/furniture-moving-riyadh.webp` | Home hero (replace SVG; no lazy-load, `fetchpriority="high"`) | فريق الأمانة يحمّل أثاثًا مغلفًا في شاحنة نقل بالرياض |
| `services/furniture-moving-inside-riyadh.webp` | /services/furniture-moving/ | تحميل عفش منزل داخل الرياض بترتيب منظم |
| `services/furniture-packing-riyadh.webp` | /services/furniture-packing/ | تغليف كنبة ببطانية حماية ونايلون قبل النقل |
| `services/furniture-dismantling-riyadh.webp` | /services/furniture-dismantling/ | فك دولاب غرفة نوم وترقيم ألواحه |
| `services/furniture-installation-riyadh.webp` | /services/furniture-installation/ | تركيب دولاب وضبط أبوابه بعد النقل |
| `services/kitchen-dismantling-installation-riyadh.webp` | /services/kitchen-dismantling-installation/ | فك خزائن مطبخ علوية قبل نقلها |
| `services/furniture-storage-riyadh.webp` | /services/furniture-storage/ | أثاث مغلف ومرتب استعدادًا للتخزين |
| `services/furniture-lifting-riyadh.webp` | /services/furniture-lifting/ | رفع كنبة بالونش إلى شرفة دور علوي |
| `services/furniture-lowering-riyadh.webp` | /services/furniture-lowering/ | تنزيل أثاث من شقة بدور مرتفع |
| `services/apartment-moving-riyadh.webp` | /services/apartment-moving/ | حماية جدران المصعد أثناء نقل شقة |
| `services/villa-moving-riyadh.webp` | /services/villa-moving/ | نقل مجلس كبير من فيلا |
| `services/office-moving-riyadh.webp` | /services/office-moving/ | كراتين مكتب مرقمة حسب الأقسام |
| `services/heavy-furniture-moving-riyadh.webp` | /services/heavy-furniture-moving/ | نقل ثلاجة كبيرة على عربة نقل |
| `neighborhoods/furniture-moving-<slug>.webp` | each district page | Only a photo genuinely taken in that district. Otherwise no image — do **not** reuse one generic image across districts. |
| `blog/<article-slug>.webp` | each article | Photo illustrating the article's how-to (e.g. packed dishes for the packing guide). |

## How to add an image to content

```html
<figure>
  <picture>
    <source srcset="/assets/images/services/furniture-packing-riyadh.avif" type="image/avif">
    <img src="/assets/images/services/furniture-packing-riyadh.webp" alt="..." width="1200" height="800" loading="lazy" decoding="async">
  </picture>
</figure>
```

`components.js` exposes a `figure()` helper for the simple case. The audit flags missing `alt`, `width` and `height`.
