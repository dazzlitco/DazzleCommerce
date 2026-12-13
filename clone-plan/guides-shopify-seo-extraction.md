# Shopify SEO guide — extraction note

Route: `app/guides/shopify-seo/page.tsx` · Live: https://dazzlecommerce.com/guides/shopify-seo/
Built 2026-12-12, page 7 of the authorized next-10 run (128 of 177 when pushed). NOT pushed by builder.

## Method / control
- Control: `live-guide-shopify-seo.html` (plain live URL, 504,858 bytes) + `live-rest.json`.
- `control-text.txt` extracted first (483 nodes); all copy built from it only.
- CSS prefix `.shsg-*` verified FREE (0 in globals.css, 0 in tsx) before CSS work.
  Block inserted immediately before `/* Footer */` in `app/globals.css`.
- **LiteSpeed element CSS is byte-identical to the Etsy SEO guide's**: same Elementor
  element ids throughout; rule-set diff of this page's `css-proof.md` vs
  `guide-etsy-seo/css-proof.md` = 0 differing rules, 0 unique element rules (both ways).
  So the `.etsg-*` block was mirrored 1:1 with prefix/id substitution
  (`.shsg-*`, `shopseo-*` section ids), plus two additions below.
- Section backgrounds/paddings proven per-section from this page's LiteSpeed CSS:
  hero #F7F9FC 40/70; summary transparent 66/24; contents/examples/frameworks #F7F9FC
  100/100; audience/chapters/checklists/takeaways/related #FFF (chapters 50/40, rest
  100/100); services #F7F9FC 84/84; CTA 90/100 wrapper.
- Headings: H1 46px left (36 @1024, 29 @767); section H2s 44px centre (36/30);
  summary H2 27px left; chapter H2s 30px left. Section eyebrows are centred pill chips
  (#EFF4FD bg, 999px radius); summary/chapter eyebrows plain small-caps. Walkthrough's
  "all headings left-aligned" is FALSE, same as the Etsy guide.
- Sticky chapter rail exists (element 1a57514: sticky top, offset 110, desktop only);
  26% width, static full-width ≤1024. The "chapter jump list" is this rail.
- Icons proved from control DOM: hero buttons book-open/arrow-right; eyebrows camera
  (Contents), flag-checkered (Before you start), layer-group (Worked examples / Take
  these with you / Frameworks / In summary), forward (Go deeper / Keep reading);
  audience user-tie/store/magnifying-glass; checklists flag-checkered/layer-group/
  gauge-high; services magnifying-glass/bag-shopping/code; CTA calendar-days/arrow-right.
- Div tables (5): head navy #091325 white text; body rows alternate #FFF/#F7F9FC with
  row 2 shaded (nth-child 3,5,7) — proved per row container in LiteSpeed CSS.
- No FAQ (no FAQPage JSON-LD) — none added. 0 real `<table>` tags. "desktop" 0×
  outside data-settings — no stray added.

## Final CTA
- GRADIENT, per parent correction: element 4efae6f `background_background: gradient`,
  `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28px, padding 72/56,
  gap 18, align-items center. The earlier prep "solid" claim traced to the hero element
  e2b2ee6 (`classic`, id shopseo-hero). Standard `.final-cta-blue` inner-container
  pattern used; verified by computed backgroundImage/radius/H2 colour (white, 44px,
  centre).

## Corrections to brief / walkthrough (built from control)
- **Executive summary has FIVE bullets, not six** (brief + walkthrough both claimed six;
  control icon-list 1881e00 has 5 circle-check items, nodes 0025–0029). H2 "in five
  points" matches. There IS an intro paragraph (node 0024) — walkthrough claimed none.
- Hero caption EXISTS in control (node 0021, "Most Shopify SEO work is merchandising
  and data work…") — walkthrough said no caption in rendered view.
- Go deeper hrefs proved by DOM position: eCommerce SEO → /ecommerce-seo/,
  Shopify Store Management → /shopify-agency/, eCommerce Development →
  /ecommerce-development/ (title + "Read more →" both).
- Related-card labels by DOM position: "Complete guide · 38 min" (eCommerce SEO),
  "Complete guide · 37 min" (eCommerce Marketing), "Short guide · 8 min" (Product Page
  Standard). The 3 absolute hrefs normalised to relative.
- Chapter times sum to 34 min vs hero "32 min read" — both reproduced verbatim.
- Links: 22 unique hrefs in control `<main>`, exact match in clone (empty diffs).

## Deliberate deviations from the Etsy mirror
- `.shsg-chapter-cta` adds `background: #F7F9FC` (live container 19cee9e) — the Etsy
  mirror omits it, so the Etsy guide's chapter-03 card renders transparent on white.
- Explicit `background: #FFF` on audience/chapters/checklists/takeaways/related
  sections (transparent-render guard).
- `.shsg-checklist-sub a` link style added (card 2 sub contains the meta description
  generator link; no equivalent on the Etsy page).

## Images — 7 reuses, 0 new (all viewed against control alts)
1. Hero shopseo-hero → `cmpseo-related-shopify.webp` (2288×1088; store owner at laptop
   with orders dashboard + packing boxes). `gdx-shopseo.webp` also matches the alt but
   is 4:3; the wide crop fits the hero better.
2. Ch2 shopseo-collections → `cmpseo-shopify.webp` (2288×1088; shopper browsing
   clothing collection grid with filters).
3. Ch3 shopseo-products → `tli-product.webp` (1920×1280; merchant photographing a
   trainer with a phone — note visible swoosh-like logo on the shoe, pre-existing reuse).
4. Ch4 shopseo-technical → `cmpseo-headless.webp` (1920×1280; HTML/CSS code editor +
   storefront preview).
5. Related ecs-hero → `ecs-hero.webp` (1792×1120).
6. Related mkg-hero → `mkg-hero.webp` (1792×1120).
7. Related pdp-hero → `gdx-pdp.webp` (1792×1344).
No image upload needed for this page.

## Verification (builder)
- `npm run build` exit 0.
- `verify.py` PASS (all 42 checks): copy audit 483/483 control nodes; links 22/22
  exact; images 7/7 naturalWidth > 0 after full scroll; CTA gradient
  `linear-gradient(125deg, rgb(11, 91, 244), rgb(10, 68, 196))`, radius 28px, H2
  white/44px/centre; eyebrow pill #EFF4FD/999px; H1 46px left, contents H2 44px
  centre, summary H2 27px left, chapter H2 30px left; all 11 section
  backgrounds/paddings; div-table head white-on-navy, even rows shaded, first cell
  navy bold; example/related/meta/framework labels not clobbered; sticky rail
  top 110px; breadcrumb exact; no FAQ; overflow 0 @1440/@390; literal
  `\u2014`/`\u2019` 0; mobile H1 29px, H2 30px, rail static.
- Sibling regression: Etsy SEO guide renders (H2 44px centre, overflow 0, CTA gradient
  intact) — no cross-page CSS bleed.

## Variant verdict
- `verdict.py`: TOTAL 246 quoted sentences ≥40 chars; RAW IN 117 OUT 129 (52% out);
  CLEAN entity-aware IN 118 OUT 128 (52% out). Apostrophe-normalised IN 120 OUT 126
  (51% out). OUT includes walkthrough commentary/truncation fragments, but genuine-copy
  OUT is large (~68 candidates): summary bullets, contents descriptions, chapter
  standfirsts/paragraphs, takeaways and framework lines are systematically rewritten
  in the walkthrough (e.g. summary bullet 1 "…collection pages are thin and rare" vs
  control "…default collection template is close to empty"; six-bullet summary with no
  intro vs control intro + five). **Wholesale variant** — parent to confirm count.

## Known gaps
- Reuse images are stand-ins with small invented on-screen text/digits (hero "Atelier
  Bloom", ch2 "EVERLINE", ch4 "NORDHAUS"); ch3 shoe carries a swoosh-like logo.
- Hero image aspect 2.1:1 vs live 1024×640 (1.6:1); ch2 image 2.1:1 vs live
  1024×658. Related images forced 16/10 by CSS as on live/Etsy.
- Shared family gaps: pill/card icons are Font Awesome equivalents of live inline
  SVGs; summary card left-border radius pattern as mirrored.
