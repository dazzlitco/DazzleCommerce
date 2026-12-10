# eCommerce SEO guide — extraction note

Route: `app/guides/ecommerce-seo/page.tsx` · CSS prefix `.ecs-*` · 13 sections, NO FAQ.
Live URL: https://dazzlecommerce.com/guides/ecommerce-seo/
Control: served HTML `live-guide-ecommerce-seo.html` (HTTP 200, 522,625 bytes) + WP REST
`live-rest.json` (page slug `ecommerce-seo`, modified `2026-09-18T06:05:05`).
Walkthrough: `walkthrough-report.md` (2026-12-10 09:33–09:44 PST, 1366px).

## Verdict: WHOLESALE variant

`verdict.py` (all quoted strings ≥12 chars from the walkthrough vs control):
TOTAL 390, IN 189, OUT 201, OUT share 52%. The share is inflated by structural
scaffolding fragments in the quoted set (same inflation as PPC's builder verdict,
70%); direction is unambiguous — the walkthrough is variant on nearly all body copy
(hero intro, summary intro + all 5 items, contents intro, before-you-start intro +
audience item 1 + NOT WRITTEN FOR paragraph, ch1–ch8 bodies, worked-example
explanations, framework intros/closings, takeaways intro + items 1/8 + closing,
CTA body) and on links, anchors, CTA colour, meta-strip order, eyebrow pills,
H2 alignments and the "desktop" stray. The build is from control text nodes only
(`control-text.txt`, 548 nodes); the walkthrough was used for structure only.

## Verification (verify.py — PASS)

- Build: `npm run build` exit 0; route served HTTP 200 at
  `http://localhost:4174/guides/ecommerce-seo/`.
- Copy: **462/462** control `<main>` text nodes found in clone innerText.
- Links: **24/24** unique control hrefs found (absolute related H3s normalised).
- Images: **7/7** loaded (naturalWidth > 0 after full slow scroll).
- Overflow: 0px at 1440 and 390.
- CTA: computed `linear-gradient(125deg, rgb(11,91,244), rgb(10,68,196))`, radius
  28px, white H2; button 2 ghost (transparent bg, white text).
- Eyebrows: 8/8 pill chips (bg #EFF4FD, radius 999px); summary eyebrow plain.
- Paddings @1440: hero 40/70, summary 66/24, chapters 50/40, services 84/84,
  contents/audience/examples/checklists/frameworks/takeaways/related 100/100,
  CTA 90/100.
- Literal `\u2014` / `\u2019` escapes in built HTML: 0.
- Sticky index: position sticky, top 110px.
- Div-table header: first cell white on navy (#091325).
- H1 46px left; summary H2 27px left; contents H2 44px centre; chapter H2s 30px
  left; audience/examples/related/takeaways H2s centre.
- SEO-specific: meta strip padding 18px 22px; NOT WRITTEN FOR padding
  24px 26px 24px 24px; hero caption centre 13px #6B7280; chapter link buttons plain
  left-aligned outline (transparent wrap); contents cards COLUMN layout (number bar
  524px wide, no row wrapper); hero 1792×1120 (16:10); ch3 image no caption, ch6/ch8
  images with centre captions; index links dark #1B2437 with blue (#0A4ED4) bold
  numbers; Expert View navy #091325 inside chapter 03; related label 11.5px;
  summary icons blue #0B5BF4; checklist icons green #0D9668.

## Control-proven corrections (walkthrough wrong)

- Title tag literally "The Complete Guide to eCommerce SEO | Dazzle Commerce"
  (ends "| Dazzle Commerce", not "| Dazzle"). Meta description: "An eight-chapter
  eCommerce SEO guide: demand mapping, category architecture, faceted navigation,
  product content at scale, technical work and measurement." Canonical verified.
  Twitter data1 "Less than a minute".
- Hero pill 2 "eCommerce SEO" → `/ecommerce-seo/` (service page); pill 1
  "Complete guide" → `/guides/`. `/guides/ecommerce-seo/` is 0× in `<main>`.
- Go deeper cards use BARE slugs: `/ecommerce-seo/`, `/ecommerce-development/`,
  `/ecommerce-audit/` (all three `/services/...` walkthrough URLs 0× in `<main>`).
- Ch3 link "Read the article" → `/blog/category-pages-are-undervalued-in-ecommerce-seo/`.
- Ch5 link "Read the product page standard" →
  `/blog/nine-product-page-elements-that-move-conversion/`.
- Ch7 link "Read the article" → `/blog/get-products-cited-by-ai-assistants/`; the
  closing sentence does NOT end at "and" — control reads in full: "Our article on
  getting products cited by AI assistants covers what these surfaces actually read
  and what they ignore."
- Related card 3 → `/guides/ecommerce-cro/` (walkthrough's
  `/guides/ecommerce-conversion-rate-optimization/` 0×). Related H3s absolute in
  control — normalised to relative.
- Chapter anchors (control ids): #ch-different, #ch-demand, #ch-architecture (NOT
  #ch-category), #ch-facets, #ch-product, #ch-technical, #ch-authority (NOT
  #ch-content), #ch-measure. Used everywhere (Contents, sticky index, hero button).
- Ch6 H2 is LONGER than the Contents/sticky title: chapter H2 "eCommerce SEO best
  practices that actually matter at scale" vs Contents/sticky "Technical foundations
  that actually matter" — both built verbatim.
- CTA panel IS a gradient (data-settings `background_background: gradient`); the
  walkthrough's "SOLID bright blue" is wrong for the sixth guide in a row. CTA
  button 1 "Request an SEO review" → `/contact/`; button 2 "How our SEO works" →
  `/ecommerce-seo/`.
- "desktop" stray FALSE: 0 occurrences in the whole document after stripping
  `data-settings`.
- Meta strip is label/value pairs BEFORE the buttons in control DOM (same as PPC;
  walkthrough had it backwards).
- Checklist 2 intro link "meta description generator" is RELATIVE
  `/tools/meta-description-generator/` (absolute URL 0×).
- Ch4 intro link "which eCommerce platform is best for SEO" →
  `/guides/comparisons/best-ecommerce-platform-for-seo/`; it sits INLINE in the
  lead paragraph ("…the platform itself can veto the decision for you — see [link]
  for what each one will and will not let you index."). Ch4 closing "Shopify SEO
  guide" → `/guides/shopify-seo/` (inline in the closing paragraph, not a button).
- Assessment links 0× in `<main>`; `/how-we-work/` 0× in `<main>`.
- Zero real `<table>` tags; all tables are div rows.
- Visible breadcrumb IS present: Home › Resources › Guides › eCommerce SEO (plain
  final crumb; separators `&rsaquo;`, 3×).
- NO FAQ section. No FaqAccordion.

## Per-section CSS proof (LiteSpeed CSS, elementor-2111 post CSS = css/live-18.css)

- **CSS prefix `.ecs-*` is FREE** (0 in `app/globals.css`, 0 in `app/**/*.tsx`
  before writing). The Batch 2 eCommerce SEO service page at `app/ecommerce-seo/`
  does not use `ecs-` classes. New block (265 lines, 277 `ecs-` occurrences)
  immediately before `/* Footer */`, mirroring the `.ppg-*` block.
- **Paddings:** hero 40/70, summary 66/24, contents/audience/examples/checklists/
  frameworks/takeaways/related 100/100, chapters wrapper 50/40, each chapter 30/30,
  services 84/84, CTA 90/100.
- **H2s:** H1 46px left #091325; summary 27px left; section H2s 44px CENTRE;
  chapter H2s 30px left; CTA 44px centre white. Walkthrough's "most section H2s
  left" is WRONG — all section H2s are centre, same as CRG/PPC.
- **Eyebrows:** all 8 section eyebrows ARE pill chips (pill on the eyebrow's parent
  container: border 1px #DCE8FE, radius 999px, bg #EFF4FD, padding 7px/7px/15px/18px,
  margin-bottom 6px). Walkthrough's "most plain" is WRONG. Summary eyebrow plain.
  Chapter eyebrows plain 12px/800 #0A4ED4 + reading time at right. KEY TAKEAWAY /
  FRAMEWORK labels plain 12.5px/800 #0A4ED4. NOT WRITTEN FOR label 12.5px/800
  #B45309.
- **Hero:** meta strip white bg, border 1px #E6EBF3, radius 16px, padding
  18px 22px (RET values, NOT PPC's 16px), gap 16/18, margin-top 8px; label
  11.5px/800 #6B7280, value 15.5px/700 #1B2437. Buttons: primary #0B5BF4
  (fa-book-open, left); outline white/#091325 2px #D9E1EE (fa-arrow-right,
  row-reverse). Hero image radius 18px, shadow `0 16px 40px -14px rgb(9 19 37/.2)`;
  image+caption container gap 10px, padding-top 34px; caption centre 13px
  (15px mobile) #6B7280. Hero column gap 14px. Pills are plain text links in pale
  chips (no icons in the pill itself — the fa-book-open/fa-arrow-right icons are
  on the hero BUTTONS).
- **Summary:** panel bg #EFF4FD, border-left 4px #0B5BF4, radius 4px 20px 20px 4px,
  padding 34/38/34/34, gap 14px. Intro 17px/1.8 #1B2437. List = icon-list
  fa-circle-check BLUE #0B5BF4, text 16px/1.6 #5D6675, gap 13px (NOT numbered —
  walkthrough wrong). Closing 14.5px #6B7280.
- **Contents:** grid 2-col, gap 20px; cards COLUMN layout (RET-style): white,
  1px border #E6EBF3, radius 22px, padding 20px, column, gap 12px; number =
  full-width pale bar #EFF4FD, radius 10px, padding 5px 0, centred, 14px/800
  #0A4ED4. Card H3 17.5px/800 #091325; desc 14.5px #5D6675; time 12.5px/700 #6B7280.
- **Before you start:** grid 3-col, gap 24px; cards white/1px #E6EBF3/radius 22px/
  padding 26px 24px; icon LEFT of H3 in solid blue tile (#0B5BF4, icon #EFF4FD,
  20px, padding 13px, radius 13px). Icons: fa-user-tie, fa-sitemap, fa-code-branch.
  H3 18px/800 #091325; body 15px #5D6675. NOT WRITTEN FOR box: bg #FFF7ED,
  border-left 4px #F97316, radius 4px 16px 16px 4px, margin-top 24px, padding
  24/26/24/24, gap 9px; body 16px/1.75 #1B2437.
- **Sticky index:** left-rail white card, sticky top 110px (desktop, parent yes),
  1px border #E6EBF3, radius 18px, padding 22px, gap 12px; label "CHAPTERS"
  12px/800 #0A4ED4; links 14px #1B2437 with bold blue (#0A4ED4) number, 11px bottom
  margin. Row gap 56px between rail and chapter column.
- **Chapters:** standfirst 18px/400 #1B2437, line-height 1.7; body 17.5px #5D6675,
  line-height 1.85; H3s 21px/800 #091325. Bullets disc, padding-left 22px, gap 10px,
  bold lead-ins. Numbered steps: 30px pale number tile (#EFF4FD, radius 9px,
  14px/800 #0A4ED4), text 17.5px #5D6675, gap 8px 14px. Div tables: header bg
  #091325 (white 13.5px/700 text), body rows white/#F7F9FC alternating, 1px borders
  #E6EBF3, radius 14px, cell padding 15px 20px (header 14px 20px); first col 34%
  bold #1B2437 left; other cols 30% centred. Chapter link buttons: outline (white
  bg, #091325 text, 2px border #D9E1EE, radius 12px, padding 17px 28px), plain
  left-aligned, NO icons. Chapter images radius 16px, same shadow; captions centre
  13px #6B7280 (ch6, ch8); ch3 image has NO caption. KEY TAKEAWAY: bg #EFF4FD,
  border-left 4px #0B5BF4, radius 4px 16px 16px 4px, padding 24/28/24/26, gap 9px;
  label 12.5px/800 #0A4ED4; body 16.5px/1.78 #1B2437.
- **Expert View:** navy #091325, radius 18px, padding 28/30/26/30, gap 12px; quote
  18px/500 white left; label 12.5px/800 #93B4FF; attribution 14.5px #AEBBD2
  (`<strong>Dazzle Commerce</strong> · Organic search team`); sits at the END of
  chapter 03 (inside the ch-architecture container, after the internal-linking
  list), with NO padded wrapper (no extra margins). Walkthrough's "bordered/light
  panel" is WRONG. Control quote: "When a store tells us its blog is not
  converting, the problem is almost always that the blog is ranking for terms the
  category pages should own, and the category pages are ranking for nothing at
  all." (differs from the walkthrough's wording).
- **Worked examples:** grid 3-col, gap 22px; cards white/1px #E6EBF3/radius 22px/
  padding 24px 22px 26px, gap 12px. Label 11.5px/800 #0A4ED4; H3 18px/800 #091325;
  Before/After box bg #F7F9FC, radius 12px, padding 16px, gap 10px; pair text
  14.5px #5D6675 (each pair is ONE paragraph with `<br>` lines — ex1 has two lines
  per pair: H1 + Title tag); outcome 14.5px/1.65 #5D6675. Footnote centre 15px
  #6B7280, margin-top 24px.
- **Checklists:** grid 3-col, gap 22px; cards white/1px #E6EBF3/radius 22px/
  padding 26px 24px 28px, gap 12px. Head: icon LEFT of H3 (solid blue tile),
  H3 18px/800 #091325, sub 14.5px #6B7280. Icons: fa-map, fa-layer-group,
  fa-gauge-high. Items: fa-circle-check GREEN #0D9668, text 16px/1.6 #5D6675,
  gap 13px. Closing line centre 15px #6B7280, margin-top 24px.
- **Frameworks:** stack gap 24px; cards white/1px #E6EBF3/radius 22px/padding
  30/32/30/30, gap 12px. Label 11.5px/800 #0A4ED4; H3 22px/800 #091325; intro
  16px/1.75 #5D6675. Framework One table + 2 paragraphs (14px #6B7280 close, left);
  Framework Two 7 numbered steps + closing 14px #6B7280 left.
- **Key takeaways:** card white/1px #E6EBF3/radius 22px/padding 32px 32px 34px
  30px, gap 16px; steps gap 13px. Closing line BELOW card: left 14.5px #6B7280,
  margin-top 24px.
- **Go deeper:** grid 3-col, gap 24px; cards white/1px #E6EBF3/radius 22px/
  padding 32px, gap 12px. Head: icon LEFT of H3 (solid blue tile); H3 19px/800
  #091325 (linked); body 15.5px/1.7 #5D6675; "Read more →" 14.5px/700 #0A4ED4.
  Icons: fa-magnifying-glass (eCommerce SEO), fa-code (Development & Technology),
  fa-clipboard-check (Free eCommerce Audit).
- **Related guides:** grid 3-col, gap 24px; cards white/1px #E6EBF3/radius 22px/
  padding 18px 18px 24px, gap 10px. Image radius 12px; label "Complete guide ·
  NN min" 11.5px/800 #0B5BF4 left; H3 18px/800 #091325 (linked); desc 14.5px
  #5D6675. "All guides" button centred, margin-top 30px (outline, fa-arrow-right).
- **Final CTA:** section padding 90/100; inner panel gradient
  `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28px, padding 72px,
  align-items center, gap 18px. H2 44px centre white; body #CFE0FE 17px/1.7 centre
  max-width 640px. Button 1 white bg #0B5BF4 text (fa-calendar-days, left);
  Button 2 ghost transparent/white text/2px rgba(255,255,255,.42) border
  (fa-arrow-right, row-reverse).

## Image mapping (control DOM order)

| Control file | Clone file | Source |
|---|---|---|
| ecs-hero.jpg (1024x640, 16:10) | `ecs-hero.webp` (1792×1120) | Centre-crop of `gdx-ecs.webp` (1792×1344, 4:3) to 16:10, as PPC cropped its hero. Viewed: shopper browsing "Women's Clothing" category page with filters/product grid on a laptop — exact match for the alt. |
| ecs-category.jpg (1024x658) | `ecs-category.webp` (1536×1024) | NEW generated. Viewed: woman comparing products on a collection page with filters and Compare buttons on a laptop — exact match. |
| ecs-technical.jpg (1024x658) | `ecs-technical.webp` (1536×1024) | NEW generated. Viewed: laptop showing code editor + "Crawl Data" dashboard with status codes — exact match. |
| ecs-measure.jpg (1024x658) | `ecs-measure.webp` (1536×1024) | NEW generated. Viewed: laptop showing "Organic Landing Page Performance" dashboard — exact match. |
| shopseo-hero.jpg (1024x640) | `gdx-shopseo.webp` (reuse, 1792×1344) | Viewed: store owner at laptop with Orders dashboard, boxes, "LUMIÈRE" branding — exact match. |
| mkg-hero.jpg (1024x640) | `gdx-mkg.webp` (reuse, 1792×1344) | Viewed: "Performance Overview" report with channel charts reviewed in a meeting setting — exact match (previously verified). |
| crg-hero.jpg (1024x577, 16:9) | `gdx-crg.webp` (reuse, 1792×1344) | Viewed: shopper entering card details at checkout (Payment Details page, VISA card on desk) — exact match. Full alt from control: "Shopper entering card details at an online store checkout, the step where most eCommerce conversion is lost" (walkthrough truncated it). |

Image positions in DOM: ecs-category follows ch3 lead ("The category layer is
where…"), before "The category page is a merchandising decision…"; ecs-technical
follows ch6 P1 ("Technical SEO on a store is not a 200-item audit…"), before its
caption + "The five that matter"; ecs-measure follows ch8 P1 ("Organic search is
the easiest channel…"), before its caption + "The four views worth building".
Ch3 image has NO caption; ch6 caption "Measure the templates that carry revenue, on
the devices customers actually use."; ch8 caption "Report by template and by
intent. Total organic sessions is the number that hides the problem."; hero caption
"The page that decides which product gets seen is usually the least-optimised page
on the store."

## Known gaps

- Created images are stand-ins with small invented on-screen text/digits (hero
  inherits gdx-ecs's invented "aurelle" store name, product names/prices; new images
  carry small invented digits/text, e.g. ecs-technical's crawl-data figures,
  ecs-measure's dashboard numbers; gdx-shopseo carries invented "LUMIÈRE" brand text;
  gdx-crg carries invented VISA card digits and on-screen text).
- No pixel-level side-by-side against the live rendered page has been done.
- Framework/example/checklist/service/related card paddings are family-mirrored
  from PPC/CRG where LiteSpeed proof was identical; the example-box bg (#F7F9FC),
  card paddings and gaps were proved per-widget in live-18.css.
- The `.ecs-*` block was adapted from `.ppg-*` by a scripted transform; one defect
  was caught by verify.py and fixed before PASS: the transform left 12 stale
  `#epp-summary` / `#epp-chapters` / `#epp-services` ID selectors (the `ppg`→`ecs`
  rename did not cover the `epp-` section ids), so summary/chapters/services
  paddings and the summary H2 override did not apply on the first verify run.
  Fixed to `#ecs-*`; verify then PASS. No other page is affected (the ecs block is
  page-scoped; the PPC block is untouched).

## Files

- `app/guides/ecommerce-seo/page.tsx` (new)
- `app/globals.css` (new `.ecs-*` block before `/* Footer */` + one
  `.ecs-chapter-cap` rule)
- `public/images/ecs-hero.webp`, `ecs-category.webp`, `ecs-technical.webp`,
  `ecs-measure.webp` (new; 3 reuses are existing files)
- Work files: `~/workspace/guide-ecommerce-seo/` — `live-guide-ecommerce-seo.html`,
  `live-rest.json`, `walkthrough-report.md`, `control-text.txt` (548 nodes),
  `css/` (28 LiteSpeed files), `css-proof.md`, `verify.py`, `verdict.py`,
  `extraction.md` (this note).

NOT pushed. No records/MEMORY/Header/Footer edits.
