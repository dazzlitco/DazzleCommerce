# Squarespace Agency — extraction note (Batch 3 page 06 of 177)

Route: `/squarespace-agency/` · Live URL: https://dazzlecommerce.com/squarespace-agency/
Live HTML: `~/workspace/squarespace/live-sqp.html` — **494,697 bytes**, fetched 2026-12-01 17:11 UTC (curl, no UA)
Page id: **1231** · LiteSpeed CSS: `post-1231.css` 416,342 bytes · `post-9.css` (shared Elementor)
Walkthrough: browser task 553df402, 2026-12-01 09:03–09:10 PST, cloud Environment 1, title "Squarespace Agency | Store Management & Growth" (browser-record gate fired once; identical retry started it).

## Metadata (from served HTML)
- `<title>`: **Squarespace Agency | Store Management & Growth | Dazzle Commerce**
- Description: "Squarespace agency for store management, marketing, SEO, PPC, CRO, retention and custom development. One team running your Squarespace store end to end."
- `article:modified_time`: **2026-09-04T08:32:54-05:00** (og:updated_time same)
- No og:image. Twitter label1 "Time to read" / data1 "Less than a minute" (via metadata `other`).

## Claim-by-claim resolutions (served HTML = control, canonical)
Counts below are grep counts in `live-sqp.html` unless noted.

1. **Header CTA** — `https://calendly.com/dazzlecommerce/30min` **IN ×1**; `/strategy-call` 0×. Shared Header untouched (correct already).
2. **Footer intro** — LONG version "grow revenue across Shopify, Amazon, WooCommerce, Walmart, TikTok Shop, eBay and Etsy" **IN ×1**; walkthrough's short "grow with data-driven strategy, design and technology" **OUT 0×**; the other short variant "grow profitably" **OUT 0×**. Shared Footer untouched (already correct).
3. **§2 service-card hrefs — ALL EIGHT IN as the walkthrough guessed** (walkthrough individually verified only 01):
   - 01 `/ecommerce-management/` ×3 (card + §3 closing + §4 closing) — IN
   - 02 `/ecommerce-marketing/` ×2 (card + §4 closing) — IN
   - 03 `/ecommerce-seo/` ×1 — IN
   - 04 `/ecommerce-ppc/` ×1 — IN
   - 05 `/conversion-rate-optimization/` ×3 (card + §4 closing + §6 closing) — IN
   - 06 `/email-retention-marketing/` ×2 (card + §4 closing) — IN
   - 07 `/ecommerce-development/` ×2 (card + §5 closing) — IN
   - 08 `/ecommerce-creative-content/` ×1 — IN
4. **§2 closing links** — Shopify `/shopify-agency/` IN, WooCommerce `/woocommerce-agency/` IN, Wix `/wix-agency/` IN; **"every platform we support" → `/platforms/` IN ×1 — the walkthrough's `/platforms-we-support/` is OUT 0×** (sitemap-derived guess, wrong; clone uses `/platforms/`).
5. **§6 pill** — **EXISTS in control: "Conversion", fa-user-group, widget 907d84a** — the walkthrough's "NO pill" claim is OUT, the fourth straight such claim (WooCommerce, BigCommerce, Adobe Commerce all the same). Navy section, container b4a3e29-equivalent `#091325`.
6. **§9 Fit** — **0 `<table>` tags** in served HTML (walkthrough TABLE claim OUT). Div rows with navy header band, as on all five previous platform pages.
7. **Case-name links** — **all three case names are plain `<h3>`, NOT links** (2 occurrences each = H3 + H4 sub-heading; no href). No navy case-name rule needed. Cases: Halden Ceramics (Squarespace 7.1 — homeware, UK), Ora Skincare (Squarespace Commerce — beauty, US), Fieldnote Press (Squarespace 7.1 — stationery and print).
8. **Case images / sub-headings** — Squarespace is the **FIRST platform page whose live proof cards carry images**: 3 case images + H4 sub-headings in live HTML (Shopify/WooCommerce/BigCommerce/Adobe/Platforms each had only the hero image in main, ×2 placeholder+real):
   - Halden `dzph-7zkcuhroq4-1024x683.jpg`, alt "A maker forming a clay pot by hand", caption "Halden Ceramics product imagery"
   - Ora `dzph-ynlj3rm4vti-1024x576.jpg` (16:9), alt "An armchair beside a styled shelf unit", caption "Ora Skincare product page creative"
   - Fieldnote `dzph-nxymyojuk-1024x683.jpg`, alt "Holding a finished handmade pot", caption "Fieldnote Press campaign creative"
   - Proof labels: CHALLENGE / SERVICES USED / STRATEGY / EXECUTION / **RESULTS** (plural — unlike RESULT on earlier pages). Case image CSS: `img{width:100%;border-radius:12px}`; caption H4 DM Sans 13.5px/700/1.4 #1B2437 centered; label H4 11.5px/800/1.1px #0B5BF4. Live quirk kept verbatim: the Fieldnote (stationery) case uses a pottery photo; the Ora alt does not describe skincare.
9. **FAQ Q7 Shopify link** — href `/shopify-agency/` **IN ×1** (in the Q7 answer JSX).
10. **FAQ count** — **8 questions** (intro "Eight questions…" matches). Q1–Q7 answers are control text (all differ from the walkthrough); Q8 matches the walkthrough verbatim.
11. **Hero image file** — control `wp-content/uploads/2026/09/squarespace-agency-hero.jpg` 1600×1100 **IN ×1**; walkthrough's claimed `.webp` URL **OUT 0×**. Viewed directly: two Apple desktop monitors on a light wooden desk (left mood board, right dark design UI), white keyboard, notebook, smartphone, lucky-cat figurine on red cushion, potted plant, wooden shelf, window light.
12. **H1 size (CSS-proven)** — **53px**/800/1.1/-1.8px, widget 3ed9a7d, steps 40/32 (matches IEX/MMM/Platforms/Shopify/WooCommerce/BigCommerce/Adobe). H2 44px/800/1.15/-1px, steps 36/30.

## Live CSS facts
- Icon widgets **framed 41 / stacked 0** → SOLID tiles: blue #0B5BF4 bg / pale #EFF4FD icon; Problem orange #F97316 bg / pale #FFF1E7 icon. (Live framed rule: `.elementor-widget-icon-box.elementor-view-framed .elementor-icon { background-color: #0B5BF4; color: #EFF4FD; }`; Problem uses the orange variant.)
- Hero stats (document order): fa-seedling, fa-bullseye, fa-clock, fa-chart-line. Problem icon-boxes: fa-palette, fa-magnifying-glass-minus, fa-gauge-high, fa-mobile-screen, fa-filter, fa-cart-shopping, fa-envelope-open-text, fa-code, fa-chart-line, fa-boxes-stacked, fa-users-slash, fa-arrows-turn-right. Services: fa-gears, fa-bullhorn, fa-magnifying-glass-chart, fa-rectangle-ad, fa-arrow-up-right-dots, fa-envelope, fa-code, fa-camera. Ops: fa-box-open, fa-sliders, fa-wand-magic-sparkles, fa-chart-column. Stack: fa-bullhorn, fa-chart-simple, fa-truck, fa-headset, fa-building. Why Us: fa-store, fa-people-group, fa-diagram-project, fa-calculator, fa-chart-line, fa-code, fa-arrows-up-to-line, fa-file-invoice. Pills: hero fa-globe, Problem fa-triangle-exclamation, What We Do fa-layer-group, Operations fa-compass, Growth fa-arrow-trend-up, Build fa-code, Conversion fa-user-group, Stack fa-screwdriver-wrench, How It Works fa-diagram-project, Fit fa-bullseye, Why Us fa-award, Proof fa-chart-line, FAQs fa-circle-question.
- §6 conversion cards have **NO icons** (only 5 fa-arrow-right journey arrows) — h3 + check-list only. `conversionCards` typed `{ title: string; items: string[] }[]`, no icon fields (lesson from WooCommerce/BigCommerce dead-icon cleanup applied from the start).
- §4 lane tags have arrow separators in live; clone renders chips only (established pattern).
- Section backgrounds mirror the ADC pattern (Problem white, Services soft, Operations soft, Growth white, Build soft, Conversion navy, Stack white, Process soft, Fit white, Why Us soft, Proof white, FAQ white) — live container data-settings carry only `"background_background":"classic"` with no color, so the ADC pattern is the established clone pattern for this page shape.

## Copy source
Built from **control copy** throughout (from `extraction-dump.txt`, 318 lines). Control differs from the walkthrough in: hero intro (control is a 2-part sentence ending "…Fluid Engine and custom development, and performance creative — one team running your Squarespace store end to end."), §1 intro, §2 intro, §3 intro tail, §4 intro + all 3 lane bodies, §5 intro + lead-in, §6 intro + closing, §7 intro + closing, §8 intro + step 3 + closing, §10 cards, §11 case tails, FAQ answers Q1–Q7, CTA lead. Headings, FAQ questions, §9/§10 intros and Q8 match the walkthrough. (Parent to run the definitive variant verdict with full-sentence greps of the walkthrough's strings.)

## Structure (14 sections)
Hero (pill "Squarespace eCommerce Agency", H1 53px, 3 green checks, buttons "Book a Squarespace audit" → /ecommerce-audit/ + "See pricing" → /pricing/, 4 stats +2.4x Organic sessions / +37% Conversion rate / -46% Load time / +29% Repeat revenue) · §1 Problem 12 cards · §2 What We Do 8 numbered services + closing (audit → /contact/, pricing → /pricing/) · §3 Operations 4 cards (third card "Optimization") · §4 Growth Model 3 lanes · §5 Build 10-item list · §6 Conversion navy (journey Homepage/Category/Product/Cart/Checkout/Purchase, 4 cards, no icons) · §7 Stack 5 cards · §8 How It Works 6 steps · §9 Fit 8 rows (div rows) · §10 Why Us 8 cards (card 3 "Full-Funnel Growth Strategy", card 6 "We Write Code When Needed", card 7 "Scalable Support") · §11 Proof 3 cases with images + captions + RESULTS label + green metrics · §12 FAQ 8 (intro /faqs/) · CTA "Find out what your Squarespace store is actually losing" (buttons audit → /ecommerce-audit/ + "See pricing and packages" → /pricing/).

## Images (generated, 1920×1280 WEBP, all viewed and matched to the live scenes)
- `public/images/squarespace-hero.webp` (383,282 bytes) — two monitors on a wooden desk in a design studio, mood board left, dark design UI right, lucky-cat figurine, plant, shelf, window light.
- `public/images/squarespace-case-halden.webp` (568,844) — potter's clay-covered hands shaping a terracotta pot on a spinning wheel, denim apron.
- `public/images/squarespace-case-ora.webp` (557,520) — tan leather armchair + ottoman, three tall open wooden shelving units with books/plants/art, large mirror, leafy plants.
- `public/images/squarespace-case-fieldnote.webp` (393,526) — clay-covered hands smoothing a pale grey-white clay pot on a wheel (live's pottery shot for the stationery case, kept as live does).
- No generation was blocked. No media-generation sidecars left in public/images/.

## Files (local blobs — NOT pushed)
- `app/squarespace-agency/page.tsx` — blob `7e12ac49874c8278f23c2d20eec86f29e7f856b6` (41,681 bytes)
- `app/globals.css` — blob `8f6a1fa7770fc659f3b9eeeb8a1d1cc83e0a061a` (366,101 bytes); new `.sqp-*` block (152 lines, 147 `sqp-` lines) inserted before `/* Footer */`, copied from the `.adc-*` block with `adc-` → `sqp-`, plus `.sqp-case-img img` (width 100%, radius 12px) and `.sqp-case-img-cap` (DM Sans 13.5px/700/1.4 #1B2437 centered). No other globals.css rules touched — the Batch 1 icon-tile fix (`.pf-*`/`.pt-*`/`.ea-*` solid rules + `.pf-hero-stat span:not(...)` fixes) is intact, `.loc-card-icon` still pale #EFF4FD.
- `public/images/squarespace-hero.webp` — blob `a3a6ca10caf4cd2c60347f554c5cfe940710fad1`
- `public/images/squarespace-case-halden.webp` — blob `750edf9b1a39d193ca1bd7116d183c03ef15bb5e`
- `public/images/squarespace-case-ora.webp` — blob `46721cdab12c058aa921cf568b4f977854ab209c`
- `public/images/squarespace-case-fieldnote.webp` — blob `0d1034c80a1c28ca8b1cceec1cd9e9ea094d1440`
- Extraction note: `clone-plan/squarespace-extraction.md` (this file)

## Local verification (Playwright, http://localhost:4174/squarespace-agency/)
- `npm run build` exit 0; route `/squarespace-agency` renders.
- H1 53px left; all 13 H2s 44px center offset 0; hero pill left, 12 section pills offset 0.
- Spots: hero stat icons 33px solid blue #0B5BF4 / pale #EFF4FD, values 23px blue; service tiles 46px solid blue; Problem tiles 56px solid orange #F97316 / pale #FFF1E7; lane titles 26px #0D9668; lane chips radius 999 border #D9E1EE; navy H2 white / lead #A9B5C8; journey chips rgba(255,255,255,.07)/.16, arrows #5D9BFF; step numbers 46px blue; case labels 11.5px blue 1.1px; case metrics 26px green; case names navy #091325 21px; case images radius 12px; captions 13.5px #1B2437 centered; compare head navy radius 14 14 0 0; FAQ items radius 16.
- Copy audit (schema-stripped): live 138 sentences, built 131 — missing 15 / extra 8, **ALL FAQ Q+A merge artifact** (built renders each Q+A as one text run; all 8 FAQ answers verified verbatim full-text IN via the live JSON-LD FAQPage schema). All non-FAQ copy matches 100%.
- Links: main 26/17, 0 external (matches live main exactly); whole page 302/94 (built audit script: 311/103 incl. font preconnects — externals only Calendly /30min ×2, 5 socials, mailto, fonts.googleapis/gstatic); 0 `<table>`; 0 hotlinks.
- Images: 4/4 naturalWidth 1920×1280, correct alts.
- FAQ: 8 items, single-open (open 1 → open 1 → close 0), aria-expanded true; width 806 @1440 / 859 @1024 / 342 @390.
- Overflow: 0 @1440, 0 @390; @1024 245px = known shared-header defect only (header-actions/phone/CTA).
- Screenshots viewed: hero (sec-00), Problem (sec-01), Services (sec-02), navy CRO (sec-06), Fit (sec-09), Proof (sec-11), FAQ (sec-12), CTA (sec-13) — all clean.
- Bug caught and fixed during verification: the Q7 JSX answer contained a literal `\u2014` escape inside JSX text, which rendered literally in the HTML; replaced with a real — and rebuilt (build exit 0, 0 literal `\u2014`/`\u2019` remaining).

## Known gaps (honest)
- Created images are matching stand-ins, not pixel-identical (except user-supplied assets).
- Pill/card icons are closest Font Awesome equivalents, not live's hand-drawn SVGs.
- Live Ora case image is 16:9 (1024×576); the clone's generated case images are all 3:2 (1920×1280).
- FAQ questions render as `<button><span>` vs live H3.
- Section backgrounds follow the ADC pattern (live containers carry no explicit color).
