# Tools index — extraction note

Route: `app/tools/page.tsx` · Live: https://dazzlecommerce.com/tools/ · Page id 2042
Sources: `~/workspace/tools-index/walkthrough-report.md` (cloud-browser walkthrough, 2026-12-08),
`~/workspace/tools-index/live-tools-index.html` (426,241 bytes, title "Free eCommerce Tools &amp; Calculators | Dazzle",
dateModified 2026-09-12T11:00:51-05:00), 30 LiteSpeed CSS files in `~/workspace/tools-index/css/`
(page CSS `d544fe616ca6af882de13664fec9ddee.css`).

## Variant verdict — WHOLESALE
verdict.py: **TOTAL 209 IN 169 OUT 40**. Of the 40 OUT, 12 are extraction artifacts, not real
differences: 4 stat-strip joins ("TOOLS LIVE — Twenty" etc. — separate `<p>`s in control),
"Seventeen are calculators …; three are generators" (walkthrough paraphrase of the hero intro),
"Use the calculator" (walkthrough's own meta-commentary — no such button exists), and 6
popup/newsletter lines (timed popup "Get the eCommerce benchmarks…" + newsletter block — not page
content, not built). **28 genuine variant strings** — the walkthrough landed on a variant:
- Eyebrow "Why these tools" → control "Why these three".
- Why intro + both body paragraphs rewritten in the walkthrough.
- 12 of the 20 card descriptions rewritten (CAC, LTV, CRO, TACoS, discount, LTV2, AOV, revenue,
  FBA, Shopify, Etsy, meta, product — full list in verdict.py OUT).
- All 5 Limits bodies + Limits closing rewritten; Coming intro ("none of them exist yet" →
  "none of them are built yet"), coming card 1 ("growth assessment page" → "assessment page"),
  coming closing ("the same as the rest" → "the same as the other three").
- Elsewhere checklists ("the reason after it" → "the reason second") and statistics
  ("rather than take it on trust" → "rather than trust it") descriptions rewritten.
- Structural walkthrough claims PROVEN FALSE against control: Before/Limits/In production/
  Elsewhere eyebrows are PILL chips (not plain labels); their H2s are CENTER (not left);
  discount slug is `/tools/discount-profit-calculator/` (not `/tools/discount-and-profit-calculator/`);
  walkthrough's `/2026/11/` image paths are ALL 404 — real files are at `/2026/09/` (md-hero at `/2026/10/`).
Built from CONTROL throughout.

## DISCOUNT SLUG (decides the route for the rest of the run)
Control: `/tools/discount-profit-calculator/` — the walkthrough's
`/tools/discount-and-profit-calculator/` is 0× in control; the sitemap was right.

## Sections (9)
§1 Hero 75bb793 · §2 Why 8043c27 · §3 Tools listing 87d4076 (id `tl-index`) · §4 Before you start
d5a83c3 · §5 Limits 08542dd · §6 In production 8405ca7 · §7 FAQ 143404d (id `tl-faqs`) ·
§8 Elsewhere b4baac4 · §9 Final CTA d2fb2ae. All sections 100px/100px (72/56 steps); Tools #FFF,
Coming #F7F9FC, others white (no explicit bg); CTA 90px/100px; hero 40px/70px, bg #F7F9FC, gap 14px.

## Hero
- Breadcrumb "Home › Resources › Tools" (13.5px DM Sans #6B7280; Home → `/`, Resources → `/resources/`).
- TWO pill chips: "Resources" (LINK → `/resources/`) + "Free · nothing gated" (plain text).
  Pills #EFF4FD bg, 1px #E6EBF3 border, radius 999, padding 6px 13px; text 12.5px 700 ls .4px #0A4ED4.
- H1 "Free eCommerce Tools and Calculators" LEFT 45px/800/1.12/-1.5px #091325 (steps 35/28).
- Intro 19px/1.7 #5D6675, max-width 800, left. Control intro says "Seventeen are calculators …;
  three are generators" while the grid shows 18 calculators + 2 generators — built verbatim, NOT "fixed".
- Stat strip: white card radius 16, 1px #E6EBF3, padding 18px 22px, margin-top 8px, gap 16/18;
  4 columns 22% each (100% stacked ≤1024); labels 11.5px 800 ls 1.1px #6B7280; values 15.5px 700 #1B2437.
  TOOLS LIVE Twenty / COST Free / EMAIL REQUIRED No / FORMULAS SHOWN On every calculator.
- Buttons radius 12px (NOT homepage pills): primary blue #0B5BF4, white text, fa-calculator before,
  "See the tools" → `#tl-index`, shadow `0 10px 26px -6px rgb(11 91 244/.42)`; secondary white bg,
  2px #D9E1EE border, navy text, fa-arrow-right after (row-reverse), "All resources" → `/resources/`.
  Both padding 17px 28px, 16px 700.
- Hero image radius 18, shadow `0 16px 40px -14px rgb(9 19 37/.2)`, width 100%; caption centered
  13px #6B7280: "A calculator is only useful if you can see what it assumed. Each of these shows
  the formula and states its limits."

## Headings / eyebrows / intros
- ALL 7 section eyebrows are PILL chips: parent container #EFF4FD bg, 1px #DCE8FE border, radius 999,
  padding 7px 18px 7px 15px, margin-bottom 6px, align-self center, width fit-content.
  Icons: Why fa-award, Tools fa-screwdriver-wrench, Before fa-flag-checkered, Limits fa-layer-group,
  In production fa-box-open, FAQ fa-circle-question, Elsewhere fa-signs-post. Text/icon #0B5BF4, 14px 700.
- ALL H2s CENTER 44px/800/1.15/-1px #091325 (steps 36/30); CTA H2 white #FFF.
- ALL intros CENTER 17px/1.7 #5D6675 (16px step). Header containers: column, align-items center,
  gap 16px, padding-bottom 46px.

## Why split
Row, space-between, align center, gap 48px, margin-top 8px; text col 52%, image col 43%
(100% each ≤1024). Body 17px/1.78 #5D6675 left (16px step); checklist fa-circle-check GREEN #0D9668,
19px icon, text 16px/1.6 #5D6675, gap 13px. Image radius 18 + shadow (live file 1024×576, 16:9 —
generated file cropped to 1920×1080).

## Tools grid (20 cards, control order)
3 cols, gap 24px (2 ≤1024, 1 ≤767). Card: white, 1px #E6EBF3, radius 22, padding 18px/18px/24px
(26px/24px ≤767), gap 10px. Image width 100%, radius 12. Category H4 12px 800 ls 1px #0B5BF4.
Title H3 18px 800/1.35/-.4px #091325 (17px step), title IS the only link. Description 14.5px/1.6 #5D6675.
NO badges, NO category headings, one continuous grid. Order (category — title — href):
1 MARGIN eCommerce profit margin calculator → /tools/ecommerce-profit-margin-calculator/
2 PAID MEDIA Break-even ROAS calculator → /tools/break-even-roas-calculator/
3 PAID MEDIA ROAS calculator → /tools/roas-calculator/
4 MARKETING eCommerce ROI calculator → /tools/ecommerce-roi-calculator/
5 CONVERSION Cart abandonment recovery calculator → /tools/cart-abandonment-calculator/
6 MARKETPLACE Break-even ACoS calculator → /tools/break-even-acos-calculator/
7 ACQUISITION Customer acquisition cost calculator → /tools/customer-acquisition-cost-calculator/
8 RETENTION Customer lifetime value calculator → /tools/customer-lifetime-value-calculator/
9 CONVERSION Conversion rate calculator → /tools/conversion-rate-calculator/
10 MARKETPLACE Amazon TACoS calculator → /tools/amazon-tacos-calculator/
11 PRICING Discount and profit calculator → /tools/discount-profit-calculator/
12 RETENTION LTV calculator → /tools/ltv-calculator/
13 PAID MEDIA PPC budget calculator → /tools/ppc-budget-calculator/
14 CONVERSION Average order value calculator → /tools/average-order-value-calculator/
15 GROWTH eCommerce revenue calculator → /tools/ecommerce-revenue-calculator/
16 MARKETPLACE Amazon FBA profit calculator → /tools/amazon-fba-profit-calculator/
17 PLATFORM Shopify profit calculator → /tools/shopify-profit-calculator/
18 MARKETPLACE Etsy fee calculator → /tools/etsy-fee-calculator/
19 SEO Meta description generator → /tools/meta-description-generator/
20 CONTENT Product description generator → /tools/product-description-generator/
"All guides" → /guides/ below the grid (BUTTON — see below).

## Before you start
Grid 4 cols gap 26px (2/1 steps). Card white, 1px #E6EBF3, radius 22, padding 30px/26px
(26px/24px ≤767), gap 14px. H3 19px 800/1.28/-.4px #091325 (18/17 steps); card 4 H3
"A conversion rate you trust" IS a link → /tools/conversion-rate-calculator/. Bullets: blue
#0B5BF4 fa-circle-check 19px, text 16px/1.6 #5D6675, gap 13px. Icon tiles framed = SOLID blue
#0B5BF4 bg, pale #EFF4FD icon, 20px icon, padding 13px, radius 13px (46px tile):
fa-percent, fa-truck, fa-rotate-left, fa-chart-line. Closing paragraph center 15.5px #6B7280,
with inline link "growth assessment" → /ecommerce-growth-assessment/.

## Limits
Grid 3 cols gap 22px (2/1 steps). Item white, 1px #E6EBF3, radius 22, padding 26px/24px/28px,
gap 12px. H3 19px. Text 15.5px/1.7 #5D6675. Icons framed solid blue (same 46px tile):
fa-clock-rotate-left, fa-diagram-project, fa-chart-pie, fa-boxes-stacked, fa-floppy-disk.
Item 1 has inline link "lifetime value calculator" → /tools/customer-lifetime-value-calculator/.
Closing paragraph center 15px #6B7280.

## In production (coming next)
Grid 3 cols gap 24px. Card white, 1px #E6EBF3, radius 22, padding 18px/18px/26px (26px/24px ≤767),
gap 10px. Image radius 14. Category 12.5px 800 ls .3px PURPLE #6D3FD4 (all three: ASSESSMENT,
PAID MEDIA, CONVERSION). H3 19px 800/1.35/-.4px #091325 (18.5/18 steps), titles NOT links.
Description 15px/1.65 #5D6675. Status line 14.5px 700/1.5 #6B7280: "In production — not yet published".
Closing: "When one of these goes live it appears in the section above with the formula printed,
the same as the other three."

## FAQ
Nested accordion, default all collapsed, max one open, plus/minus icons; title 17px Plus Jakarta
Sans 700/1.45; item white bg, 1px #E6EBF3 border, radius 16px, title padding 22px 26px; answer
16px/1.72 #5D6675, answer container padding-bottom 24px, sides 26px. FAQ container e589dce has
NO width rule in control → full 1200px container width (NOT the family 70%/880px) —
`.tli-page.faq-list { max-width: none; width: 100%; }`. 8 Q&A from JSON-LD, DOM answers match
JSON-LD text exactly. Inline links: Q4 "ROAS definition" → /resources/glossary/roas/,
Q6 "lifetime value calculator" → /tools/customer-lifetime-value-calculator/,
Q8 "statistics pages" → /resources/statistics/. Shared FaqAccordion with `rotateIcon`.

## Elsewhere
Grid 3 cols gap 24px; cards same shape as tool cards (image radius 12, cat 12px 800 ls 1px #0B5BF4,
title H3 18px IS the link, desc 14.5/1.6). CHECKLISTS eCommerce checklists → /resources/checklists/;
TEMPLATES eCommerce templates → /resources/templates/; STATISTICS eCommerce statistics →
/resources/statistics/. H2 "Four other branches" with only 3 cards — verified in control.

## "All guides" (twice — after tools grid and after elsewhere)
A BUTTON: white bg, 2px #D9E1EE border, radius 12px, padding 17px 28px, fa-arrow-right icon
(row-reverse, icon after text), centered (wrapper row, justify center, margin-top 30px) → /guides/.

## CTA
Inner container = gradient `linear-gradient(125deg,#0B5BF4,#0A44C4)`, radius 28, padding 72/56
(44/24 ≤1024). Markup uses the inner-container pattern:
`<section class="section final-cta-blue tli-page tli-cta"><div class="container">…`
≤1024 override is the compound-descendant form `.tli-page.final-cta-blue .container`.
H2 white, lead center 17px #CFE0FE max-width 640. Buttons radius 12: primary "Request the Free Audit"
→ /ecommerce-audit/ — white bg, BLUE #0B5BF4 text, fa-calendar-days before; secondary
"Run the Assessment Yourself" → /ecommerce-growth-assessment/ — transparent bg, white text,
2px white/42% border, fa-arrow-right after. Button row: center, gap 16, margin-top 16.

## Footer / popup
Footer intro is the LONG version — shared Footer untouched. The timed popup/modal ("Get the
eCommerce benchmarks other agencies charge for") is NOT page content — not built.

## Images (28 total)
Real files at /wp-content/uploads/2026/09/ (md-hero.jpg at /2026/10/). All 28 live files viewed.
27 NEW generated images (tli-*.webp, 1920×1280 except tli-why 1920×1080 cropped to live 16:9):
tli-hero, tli-why, tli-margin, tli-roas, tli-roas2, tli-roi, tli-acos, tli-cac, tli-ltv, tli-cro,
tli-tacos, tli-discount, tli-ltv2, tli-ppc, tli-aov, tli-revenue, tli-fba, tli-shopify, tli-etsy,
tli-meta, tli-product, tli-assessment, tli-feed, tli-ab, tli-checklists, tli-templates, tli-stats.
1 REUSED repo image: `tvd-checkout.webp` (cart abandonment card — matches live cart-hero scene).
NOT reused: `tlm-dashboard.webp` (dark dashboard, does not match live light uk-paid-media scene),
`tlm-charts.webp` (tablet candlestick, no match). All alt texts copied verbatim from control.

## Verification (verify.py, 2026-12-08)
- Copy 159/159 lines present vs control-copy.txt; FAQ 8/8 questions visible, 8/8 answers in built HTML.
- Links: control 38 total / 30 unique; built 38 total / 30 unique; MISSING {} / EXTRA {}.
- Literal `\u2014` / `\u2019` in built HTML: 0.
- H1 45px left; all 8 H2s CENTER 44px; sections 9; tool cards 20, coming 3, elsewhere 3.
- Images 28/28 naturalWidth 1920, 0 with nw=0 (after FULL slow scroll re-reading scrollHeight).
- Overflow 0px @1440 and 0px @390.
- CTA computed: backgroundImage linear-gradient(125deg, rgb(11,91,244), rgb(10,68,196)), radius 28px,
  H2 rgb(255,255,255). Stat strip computed: white bg, radius 16px.
- Eyebrow computed (all 7): bg rgb(239,244,253), border rgb(220,232,254), radius 999px,
  padding 7px 18px 7px 15px.
- Build: npm run build exit 0, /tools route present.
