# Wix Agency — extraction note (Batch 3 page 07 of 177)

Route: `/wix-agency/` · Live: https://dazzlecommerce.com/wix-agency/
Live HTML: `~/workspace/wix/live-wix.html`, **494,769 bytes**, fetched 2026-12-01 17:27 UTC.
Page id **1230** (`page-id-1230`). Walkthrough: browser task 3b9ed0f2, 2026-12-01 09:21–09:27 PST,
cloud Environment 1, title "Wix Agency | Store Management & Growth | Dazzle".

## Metadata (from served HTML)

- Title: `Wix Agency | Store Management & Growth | Dazzle` (exact; ends "| Dazzle").
- Description: "Wix agency for store management, marketing, SEO, PPC, CRO, retention and Velo
  development. One team running your Wix or Wix Studio store end to end."
- `dateModified`: 2026-09-04T08:37:27-05:00. Canonical: https://dazzlecommerce.com/wix-agency/.
- **No og:image.** Twitter label1/data1 via `other` ("Time to read" / "Less than a minute").

## Structure (14 sections)

Hero + §1 Problem (12 cards) + §2 What We Do (8 services) + §3 Operations (4 cards) +
§4 Growth Model (3 lanes) + §5 Build (10 items) + §6 Conversion (navy) + §7 Stack (5 lists) +
§8 How It Works (6 steps) + §9 Fit (8 rows) + §10 Why Us (8 cards) + §11 Proof (3 cases) +
§12 FAQ (8) + gradient CTA. No pill on the CTA. H1 **53px** (widget 232464d, steps 40/32),
H2 44px centered. Icon widgets **framed 41 / stacked 0** → solid tiles
(blue #0B5BF4 / pale #EFF4FD; Problem orange #F97316 / pale #FFF1E7).

Pills (from live `e-fas-*` classes): hero fa-globe "Wix eCommerce Agency", Problem
fa-triangle-exclamation, What We Do fa-layer-group, Operations fa-compass, Growth
fa-arrow-trend-up, Build fa-code, **Conversion fa-user-group (widget c6813e4)**,
Stack fa-screwdriver-wrench, How It Works fa-diagram-project, Fit fa-bullseye,
Why Us fa-award, Proof fa-chart-line, FAQs fa-circle-question.
Hero stat icons by document order: fa-seedling / fa-bullseye / fa-clock / fa-chart-line.
Problem icons: fa-magnifying-glass-minus, fa-gauge-high, fa-mobile-screen, fa-boxes-stacked,
fa-puzzle-piece, fa-cart-shopping, fa-envelope-open-text, fa-code, fa-chart-line, fa-image,
fa-users-slash, fa-arrows-turn-right. Services icons: fa-gears, fa-bullhorn,
fa-magnifying-glass-chart, fa-rectangle-ad, fa-arrow-up-right-dots, fa-envelope, fa-code,
fa-camera. Ops icons: fa-box-open, fa-sliders, fa-wand-magic-sparkles, fa-chart-column.
Stack icons: fa-bullhorn, fa-chart-simple, fa-truck, fa-headset, fa-building. Why-us icons:
fa-store, fa-people-group, fa-diagram-project, fa-calculator, fa-chart-line, fa-code,
fa-arrows-up-to-line, fa-file-invoice.

## Claim-by-claim resolutions (served HTML = control)

| # | Claim | Verdict |
|---|-------|---------|
| 1 | Header CTA → `https://calendly.com/dazzlecommerce/30min` | **IN ×1**. `/strategy-call` ×3 are all `/book-a-strategy-call/` (nav/footer). Shared Header unchanged. |
| 2 | Footer intro "grow profitably — without the overhead of building an in-house team" | **OUT 0×**. LONG intro IN ×1 ("grow revenue across Shopify, Amazon, WooCommerce, Walmart, TikTok Shop, eBay and Etsy"). Shared Footer unchanged. |
| 3 | §2 service hrefs (all 8 individually inspected) | **ALL IN** in main (relative hrefs): /ecommerce-management/ ×2, /ecommerce-marketing/ ×2, /ecommerce-seo/ ×1, /ecommerce-ppc/ ×1, /conversion-rate-optimization/ ×3, /email-retention-marketing/ ×2, /ecommerce-development/ ×2, /ecommerce-creative-content/ ×1. |
| 4 | §2 closing links | **ALL IN**: /shopify-agency/ ×2, /woocommerce-agency/ ×1, /squarespace-agency/ ×1, /platforms/ ×1. Walkthrough's /platforms-we-support/ OUT 0×. |
| 5 | §6 CRO section has NO pill | **OUT — pill EXISTS** ("Conversion", fa-user-group, widget c6813e4). Fifth straight false "no pill" claim (WooCommerce, BigCommerce, Adobe, Squarespace, Wix). |
| 6 | §9 Fit is a TABLE ("Your goal" / "How we help") | **OUT — 0 `<table>`** in main and whole HTML. Div rows, navy header band, as on all prior platform pages. |
| 7 | Case-name link status (walkthrough silent) | **NOT links — plain `<h3>`** (Thistle & Fern ×2, Ridgeway Supply ×1, Marlowe Kids ×2 — H3 + H4 sub-heading). No navy link rule needed; names render navy #091325 as plain text. |
| 8 | All three proof cards carry images + H4 sub-headings | **IN**: `dzph-zsgwcw70cts` / `dzph-z4subnxru` / `dzph-74jerqtn1v4` (10× each in main incl. srcset); H4s "Thistle & Fern product imagery" (via `&amp;` variant ×1), "Ridgeway mobile rebuild" ×1, "Marlowe Kids lifestyle creative" ×1. **Live quirk kept**: Thistle (home fragrance) uses a pottery photo, alt "Shaping clay on a potter's wheel". |
| 9 | §6 conversion cards have icons | **OUT — no icons** (h3 + check-list only). `conversionCards` typed without an icon field from the start. |
| 10 | Hero image file `wix-agency-hero.jpg` | **IN ×4** (1600×1100). Walkthrough's `.webp` URL OUT 0×. Viewed directly: warm wooden desk from above, Apple iMac (green screen) left, large monitor top (savanna sunset + blue-green image), closed space-grey + silver laptops, white keyboard/mouse, potted succulent, smartphone, small action camera, kraft notebook with circular logo, lucky-cat figurine blurred foreground. |
| 11 | FAQ Q7 "Shopify" link → /shopify-agency/ | **IN ×2** in main (§2 closing + Q7 answer). |
| 12 | FAQ count | **8** (JSON-LD FAQPage `mainEntity` ×8; questions 8/8 in built and live). |
| 13 | H1 size | **53px** CSS-proven (widget 232464d; steps 40/32). Same as IEX/MMM/Platforms/Shopify/WooCommerce/BigCommerce/Adobe/Squarespace. |
| 14 | Main links | **26 total / 17 unique, 0 external** — matches live exactly (live main 26/17, 0 external). Main has **0 /contact/** links (audit + CTA links go to /ecommerce-audit/ ×2, /pricing/ ×2). |

## Copy: control vs walkthrough (differences found while building — parent does the formal variant verdict)

FAQ answers are taken from the live **JSON-LD FAQPage schema** (`~/workspace/wix/faq-jsonld.json`),
NOT the walkthrough: Q1–Q6 and Q8 differ from the walkthrough (Q7 matches verbatim).
Three further control-copy fixes were caught by the copy audit during verification and applied:

1. §5 Build intro has a second control sentence the walkthrough omitted:
   "Wix Studio and Velo cover far more than most agencies assume."
2. §6 Product card: control "Imagery, **option selection** and stock messaging" (walkthrough: "variant selection").
3. §6 Checkout & Testing card: control "**Checkout friction, wallets and shipping transparency**"
   (walkthrough: "Express payments, shipping transparency and checkout friction").

Hero intro control matches the walkthrough verbatim: "Wix Stores operations, catalog and
merchandising, SEO, paid media, CRO, email and retention, Velo development and the store
management to hold it together." (confirmed by the clean copy audit — no hero-intro diff).

## Bug caught and fixed during verification

Q7 FAQ answer was written as JSX text containing a literal `\u2014` escape, which rendered
literally in the HTML (same bug class as Squarespace Q7). Replaced with a real —, rebuilt.
Built HTML now has **0** literal single-backslash `\u2014`/`\u2019`. All other `\u2014`/`\u2019`
occurrences in page.tsx are inside string literals (valid escapes).

## Files (local only — NOT pushed)

- `app/wix-agency/page.tsx` — 41,470 bytes, blob `280cb16b5dd012d91ff6998c17ca8f99ed125347`
- `app/globals.css` — `.wix-*` block already present, lines 4223–4375 (153 lines, 147 lines
  containing `wix-`, 0 `sqp-` leftovers); globals.css blob `36d35fa0fcf0a2a854c278007c2325080f273892`
  (unchanged by this page — block pre-existed; no globals.css edit was needed)
- `public/images/wix-hero.webp` — 492,536 bytes, 1920×1280, blob `bc6f674e4b78d858343e931a4dbb415f4790ae47`
- `public/images/wix-case-thistle.webp` — 700,760 bytes, 1920×1280, blob `6553253f60d00204f2690969927760a1b0d69d46`
- `public/images/wix-case-ridgeway.webp` — 385,278 bytes, 1920×1280, blob `ac25ad176d0a501ac21c767f0b10c49e4a993864`
- `public/images/wix-case-marlowe.webp` — 374,500 bytes, 1920×1280, blob `9d54287b23dc783219a6b1510c88e9a385c37566`
- All four images generated first try, no blocks; `.json` sidecars deleted.
- Working dir `~/workspace/wix/`: live-wix.html, live-hero.jpg, live-case-*.jpg, faq-jsonld.json,
  transform.py (SQP-template transform + assertions), audit.py, verify.py, verify/sec-*.png.

## Local verification

- `npm run build` exit 0; `/wix-agency` 573 B.
- Alignment @1440: H1 53px left; all 13 H2s 44px center offset 0; 13 pills (hero left,
  12 section pills offset 0). FAQ width **806 @1440 / 859 @1024 / 342 @390**.
- Spot checks: hero stat icon solid blue 33px / pale icon, stat value 23px blue; problem tile
  solid orange 56px / pale icon; navy H2 white, navy lead #A9B5C8; journey chips white-on-navy;
  step numbers blue 46px; case labels 11.5px blue UPPERCASE; case metrics 26px green;
  case names navy 21px; case images radius 12px, captions 13.5px #1B2437 centered;
  compare head navy radius 14 14 0 0; FAQ item radius 16px.
- Copy audit (JSON-LD stripped from live): **live 140 sentences, built 134; missing 14 / extra 8 —
  ALL the known FAQ Q+A merge artifact** (live splits each FAQ Q and answer-lead; built joins
  them). FAQ 8/8 Q + 8/8 A verbatim via JSON-LD. 0 content hotlinks (6 `dazzlecommerce.com`
  occurrences in built HTML are canonical/og:url/RSC metadata + footer mailto, same as Squarespace).
- Links: main 26/17, 0 external (matches live exactly); whole page 302/94, externals only
  Calendly /30min, 5 socials, mailto.
- Images: 4/4 naturalWidth 1920×1280.
- FAQ: 8 items, single-open (1 open after click 1, 1 after click 3, 0 after close), aria-expanded true.
- Overflow: **0 @1440, 0 @390**; @1024 **245px = known shared-header defect only**
  (DIV.header-actions, A.header-phone, A.btn — all inHeader=true).
- Screenshots viewed: sec-00 hero (clean — desk scene, 4 stat cards), sec-06 navy Conversion
  (pill present, no card icons), sec-11 Proof (3 case images + captions + navy names + green
  metrics), sec-12 FAQ (8 questions, 70% width), sec-13 CTA (gradient panel, white H2).
- 14 sections found by the screenshot pass.
