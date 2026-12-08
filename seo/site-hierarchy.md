# Site hierarchy and internal linking

```mermaid
graph TD
  H[/ Homepage<br>شركة نقل عفش بالرياض/] --> S[/services/]
  H --> N[/areas/]
  H --> I[/cities/<br>نقل عفش خارج الرياض]
  H --> B[/blog/]
  H --> A[/about/] & C[/contact/] & F[/faq/]
  S --> S1[12 service pages]
  N --> N1[North: النرجس · الياسمين · الملقا · الصحافة]
  N --> N2[Centre: العليا · السليمانية]
  N --> N3[East: الروضة · النسيم · الرمال · الحمراء]
  N --> N4[South: العزيزية · الشفا]
  I --> R[9 route pages]
  B --> P[10 articles]
  S1 <-->|complementary| S1
  S1 -->|typical districts| N1 & N2 & N3 & N4
  N1 & N2 & N3 & N4 -->|services used| S1
  N1 -.same sector only.- N1
  R -->|hub, packing, storage| I
  R -->|long-distance guide| P
  P -->|contextual| S1
  P <-->|related| P
  S1 -->|guides| P
```

| From | Links to |
|---|---|
| Every page | Header (home, services, neighborhoods, intercity, blog, about, contact); footer (key services, directories, legal); breadcrumb to parent + home |
| Homepage | All 12 services + intercity hub (cards), all 12 districts by sector, all 9 routes, 3 guides, about |
| Service page | 3–4 complementary services (sidebar), 2–4 districts, 1–2 guides, directories |
| District page | 4 services, other districts in the same sector, 1 guide, directory |
| Route page | 8 other routes, intercity hub, packing, storage, 2 guides |
| Article | 1–3 services in context + related links, 2 related articles |

The audit (`npm run audit`) reports orphan pages and pages linked only from the header/footer.
Current state: no orphans; every indexable page has contextual inbound links.
