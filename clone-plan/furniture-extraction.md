# Furniture — /home-furniture-ecommerce-agency/ — extraction note

Live source: https://dazzlecommerce.com/home-furniture-ecommerce-agency/
(page id 1349, served HTML fetched 2026-12-02; LiteSpeed CSS post-1349 in
`~/workspace/furniture/css/`; walkthrough report browser task d55e98fe).
Route: `app/home-furniture-ecommerce-agency/page.tsx`. CSS: `.fur-*` block in
`app/globals.css` (mirrors the actual `.hlt-*` block, renamed).
Title: "Furniture eCommerce Agency | Home & Decor Growth".
modifiedTime: 2026-09-04T05:52:18-05:00 (live og:updated_time).

## Variant verdict — 66th WHOLESALE
verdict.py (walkthrough's own full sentences vs served control HTML):
raw 239 IN / 43 OUT of 282. Two OUTs are Elementor link-spacing artifacts
(§5 closing "The underlying method lives on…" and §13 extra line — spaces
before commas/periods around inline links in served HTML); with
punctuation-spacing normalisation the true verdict is **241 IN / 41 OUT**.
The 7 href-only OUTs are genuine: the walkthrough's 6 short slugs
(/paid-advertising/, /email-retention/, /development-technology/,
/creative-content/, /product-photography/, /marketplace-management/) are 0×
in control, and "See all six" → /portfolio/ is false (control: /case-studies/).
Clone carries control copy throughout; FAQ answers from live JSON-LD.

## Verification (local, parent to re-run)
- Build exit 0. verify.py: copy 319/319, links 32/32 control hrefs (0 missing),
  literal \u2014/\u2019 0/0, images 8/8 present, alts 8/8, FAQ 8/8 + 8/8.
- measure.py: H1 53px left (40/32 steps); 16 H2s 44px (36/30) — 14 centered
  off 0, §6 Acquisition left off −276, §7 Conversion left off +276 (split-head
  52% columns, by design); pills centered off 0 except hero (left) and §6/§7
  (left-hugging in their 52% columns: −515 / +38 by design); FAQ 806/859/342;
  overflow 0 @1440/@390; @1024 scrollW 1269 = known family-wide header-only
  overflow. Focused slow-scroll check: all 8 images naturalWidth 1920.

## Alignment (live LiteSpeed CSS, per-widget text-align rules — BS4-verified)
- H2s CENTER everywhere except §6 Acquisition and §7 Conversion
  (text-align:start, split heads). Intros text-align:center in every section
  (split-head intros are start). Pills centered in every section header;
  left-hugging inside the §6/§7 split-head text columns (container
  --align-items:flex-start). The walkthrough's "most H2s left, only
  Results/FAQ/CTA centered" is wrong — Results and FAQ H2s are center.
  (A first regex probe mis-attributed heading-widget ids to the NEXT section's
  H2 and falsely showed most H2s left; re-probed with BeautifulSoup walking
  each h2 up to its own widget div — the map above is correct.)
- Section backgrounds: soft #F7F9FC on hero, §3 Services, §4 Journey,
  §7 Conversion, §12 Framework, §14 Results; white elsewhere. All sections
  100px top/bottom padding.

## Sections (17)
1. Hero — standard family hero: pill chip fa-layer-group, H1 LEFT 53px, intro
   (tail "— run by one team that understands a sofa is researched for six weeks
   and bought in one nervous evening."), 3-check list, buttons →
   /ecommerce-audit/ + /pricing/, image right, 2×2 stat grid overlapping image
   bottom (margin-top −42px): +49% / +38% / −22% / +27% (icons fa-chart-line,
   fa-bullseye, fa-truck-fast, fa-box; solid blue 33px tiles).
2. Problem — 8 cards, ORANGE 56px solid tiles (#F97316, pale #FFF1E7 icons):
   fa-ruler-combined, fa-clock, fa-truck-fast, fa-rotate-left, fa-images,
   fa-scale-balanced, fa-boxes-stacked, fa-magnifying-glass.
3. Services — 8 NUMBERED cards 01–08, titles linked to settled bare slugs
   (/ecommerce-management/, /ecommerce-marketing/, /ecommerce-seo/,
   /ecommerce-ppc/, /conversion-rate-optimization/, /email-retention-marketing/,
   /ecommerce-development/, /ecommerce-creative-content/); card 08 body links
   "detail and scale imagery" → /ecommerce-product-photography/; closing
   "…The service pages hold the full methodology, deliverables and pricing."
4. Journey — 7 step labels (Inspiration/Browse/Compare/Visualise/Evaluate/
   Purchase/Deliver); detail cards 6 — Evaluate has NO detail card.
5. Merchandising — centered header (2 paras: para 1 is the header intro);
   split body text 52% left (para 2 + 8-check list + link → /ecommerce-management/)
   / image 43% right + caption "Inspiration → browse → compare → visualise →
   evaluate → purchase, with a page built for each step." (13px #6B7280).
6. Acquisition — split head text-left/image-right; 3 cards (46px blue tiles:
   Organic fa-seedling, Paid fa-bullhorn, Inspiration channels fa-image);
   closing with 3 inline links (/ecommerce-marketing/, /ecommerce-seo/,
   /ecommerce-ppc/).
7. Conversion — split head image-left/text-right; 3 cards (Discovery &
   comparison fa-boxes-stacked, Visualisation & confidence fa-ruler-combined,
   Cart & checkout fa-cart-shopping); closing is ONE sentence (walkthrough's
   second sentence "A change that lifts orders and lifts returns is not a win."
   is NOT in control).
8. Delivery — NEW vs Fashion/Beauty/Health: centered header; split body image
   LEFT 43% (home-delivery.jpg) + caption "Clear delivery terms convert. Vague
   ones send shoppers to a competitor who was specific." (13px #6B7280) /
   text RIGHT 52% (para 2 + 8-check list + link "See our conversion work" →
   /conversion-rate-optimization/).
9. Retention — loop labels First room / Delivery / Settle in / Next room /
   Referral / Advocate; 4 cards; NO closing line.
10. Platforms & Marketplaces — 3 groups DTC / Marketplaces / Sourcing & B2B
    (Alibaba.com, 1688, Made-in-China, DHgate — NOT regional marketplaces);
    all links settled slugs; closing links "Marketplace management & marketing"
    → /marketplace-management-marketing/ and "platforms" → /platforms/.
11. By business model — 8 DIV rows (0 <table>), head row "Your business model
    / Where we focus". Multi-brand row: "…merchandising across thousands of
    variants." (walkthrough's "SKUs" is variant).
12. Framework — 6 numbered steps.
13. Why Us — 8 cards, 46px blue tiles: fa-store, fa-ruler-combined,
    fa-diagram-project, fa-gears, fa-camera, fa-chart-simple, fa-truck-fast,
    fa-arrow-up-right-dots.
14. Results — 3 cases, labels CHALLENGE / STRATEGY / SERVICES, case titles
    PLAIN H3 (NOT linked), metrics 26px green #0D9668; buttons → /case-studies/
    + /portfolio/; extra line "Closest matching case study — Kitchenary →
    /kitchenary-home-kitchen-shopify-usa/, filed as Management + Shopify + Home
    + USA. See all six → /case-studies/."
15. Insights — 3 cards, titles → /blog/ (generic index); button "Read the blog"
    → /blog/.
16. FAQ — 8 questions, answers from JSON-LD (walkthrough Q2–Q7 variant).
    Q5 answer carries an inline link "Marketplace management & marketing" →
    /marketplace-management-marketing/. FaqAccordion rotateIcon, 70%/880px.
17. CTA — gradient panel; H2 "Tell us about your range"; body ends "…what we
    would fix first."; buttons → /ecommerce-audit/ + /pricing/.

## Images (all 1920×1280 webp, generated to match viewed live scenes)
Live files are all /2026/09/ (walkthrough's /2025/11/ URLs all wrong).
Alts kept verbatim.
- fur-hero.webp — home-hero.jpg — "A modern living room furnished around a large window" (grey modular sofa, garden windows left, dark shelving right).
- fur-merchandising.webp — home-visual-discovery.jpg — "A styled living room with a white sofa and armchairs" (bright white/cream room, curved sofa, oval coffee table).
- fur-acquisition.webp — home-acquisition.jpg — "A furnished living room with artwork on the wall" (classical portrait with gold ribbons, beige sofa, brown chairs).
- fur-acquisition-2.webp — home-conversion.jpg — "A table covered with fabric and material samples" (top-down material board: teal panel, red swatch, concrete, golf ball, houndstooth).
- fur-delivery.webp — home-delivery.jpg — "A delivery driver unloading furniture from the back of a truck" (worker + white box truck on a city street; generation omits live's legible signage/plates).
- fur-insight-seo.webp — home-insight-seo.jpg — "A grey chaise couch beside a window" (alt ≠ scene: cream L-shaped sectional in a double-height room at dusk, mountain triptych art).
- fur-insight-conversion.webp — home-insight-cro.jpg — "Striped upholstery fabric on a wooden table" (alt ≠ scene: fanned rainbow fabric swatch cards).
- fur-insight-retention.webp — home-insight-retain.jpg — "A furnished living room with a television" (terracotta sectional, tropical palm-print wall panels, cove-lit ceiling).

## Deviations carried over from the family (as on Fashion/Beauty/Health)
- Service/framework step numbers are the family 46px blue badge (live uses
  small blue text).
- Journey step 4 (Evaluate) has 7 step labels but 6 detail cards, per live.
- Figcaption style on this page is 13px/400/#6B7280 (live caption widgets),
  not the Health 13.5px/700/#1B2437.
- Split-head pill rule extended family-wide: `.fur-split-head-text.eyebrow`
  added to the existing `.fsh-/.bty-/.hlt-` fix selector (edited, not duplicated).

## Working files
`~/workspace/furniture/` — live-furniture.html, walkthrough-report.md,
control-copy.txt (content lines extracted from full-extract.txt),
full-extract.txt, faq-jsonld.json, verdict.py, verify.py, measure.py, css/.
