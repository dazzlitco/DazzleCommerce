# eCommerce CRO Checklist — extraction note

Route: `app/resources/checklists/ecommerce-cro-checklist/page.tsx` (`.chkcro-*`, verified free
before use). Live: https://dazzlecommerce.com/resources/checklists/ecommerce-cro-checklist/
Control: `live-cro-checklist.html` (465,248 bytes, HTTP 200) + `live-rest.json` (215,316 bytes).
Control text re-extracted from `<main>` and confirmed identical to `control-text.txt`: 268/268
nodes. Copy built ONLY from those nodes. Build exit 0. Verify PASS (copy 268/268, links 17/17,
anchors 29, check cards 40, images 10/10, FAQ 8/8 opened, overflow 0 @1440/@390, CTA gradient
computed, Amazon Listing Checklist regression clean).

## Structure (9 sections, mirrors Amazon Listing Checklist family)

1. Hero `#chkcro-hero` pale #F7F9FC 40/70: breadcrumb Home › Resources › Checklists ›
   eCommerce CRO Checklist; pills Checklist → /resources/checklists/, Conversion →
   /conversion-rate-optimization/; H1 45px left; intro max-width 800; meta card (CHECKS 40
   checks / TIME TO RUN Half a day / LAST UPDATED September 2026 / LEVEL Marketers & owners);
   buttons Start the checklist → #cro-product (fa-list-check icon), What to fix first →
   #chkcro-priority (no icon); hero image + standalone caption line.
2. Before `#chkcro-before` #F7F9FC 100/100: centred pill (fa-flag-checkered) + H2 44 centre +
   lead; text 52% (body + 5 green checks, NO list heading in DOM — same as Amazon, reproduced
   as-is + note) / image 43% + caption (gap 0, caption directly under image).
3. Checklist `#chkcro-list` white 50/40: sticky index 26% top 110 desktop + content 66%,
   gap 56. Five blocks 9+8+9+8+6 = 40 checks: #cro-product, #cro-basket, #cro-checkout,
   #cro-trust, #cro-measure. Each: plain "SECTION 0N" + count, H2 28px left, intro, image +
   caption, fa-regular fa-square check cards, WORTH KNOWING callout (§01 callout links
   "the product page standard" → /blog/nine-product-page-elements-that-move-conversion/).
   Hairline divider containers (border-top 1px #E6EBF3) between blocks — present in live DOM,
   included (Amazon clone omitted its equivalents; flagged).
4. Mistakes `#chkcro-mistakes` white 100/100: centred pill (fa-triangle-exclamation) + H2 +
   intro; 3 icon cards (fa-flask, fa-palette, fa-chart-line — walkthrough "bar chart" wrong);
   centred closing line.
5. Priority `#chkcro-priority` #F7F9FC 100/100: centred pill (fa-layer-group) + H2 + intro;
   9-row div table (Finding | Revenue impact | Effort), navy header, body rows 2/4/6/8 shaded
   #F7F9FC; footnote. 0 real <table> tags.
6. Next steps `#chkcro-path` white 100/100: centred pill (fa-forward) + H2 + intro; 4 numbered
   cards.
7. FAQ `#chkcro-faqs` white 100/100 (walkthrough "pale band" FALSE — no section bg in
   LiteSpeed): centred pill (fa-circle-question) + H2 + intro; 8 questions from JSON-LD + DOM;
   Q7 link → /resources/checklists/amazon-listing-checklist/, Q8 link → /ecommerce-audit/.
   List 70%/880px (806.4px @1440, 342px @390), answers 15.5px/1.72.
8. Related `#chkcro-related` white 100/100: centred pill (fa-forward) + H2 + intro; 3 image
   cards; "All guides" outline button → /guides/.
9. Final CTA: section padding 90/100; gradient panel (element 4dc585c,
   linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%), radius 28, padding 72/56) via standard
   .final-cta-blue inner-container pattern; H2 44 white centre; white button (fa-calendar-days)
   "Get your free eCommerce audit" → /ecommerce-audit/; ghost "See our CRO services" →
   /conversion-rate-optimization/.

## Corrections vs brief / walkthrough (all proved from control)

- FAQ answer size: brief said Amazon proved 16px/1.72 from widgets. Inline custom CSS in
  served HTML carries `.e-n-accordion-item>.e-con p{font-size:15.5px!important;...}` which
  overrides the 16px widget rule — live renders 15.5px. Built 15.5px. Amazon live has the
  identical inline rule, so the Amazon clone's 16px is a 0.5px pre-existing deviation (flag).
- Image aspect/max-width: inline custom CSS forces hero + block images max-width 860px centred,
  aspect 16/9 cover (4/3 ≤767); before image 4/3 (16/10 ≤767); related 16/10. Applied.
  Amazon live has equivalent rules but its clone keeps natural aspect (flag; family known gap).
- Divider hairlines between checklist blocks exist in live DOM; included (Amazon clone omits).
- Walkthrough links wrong: /insights/product-page-standard/ → control
  /blog/nine-product-page-elements-that-move-conversion/ (§01 callout + Next Steps card 1);
  /insights/abandoned-cart-flow-structure/ → /blog/abandoned-cart-flow-structure/ (Next Steps
  card 2 + Related card 2); /insights/ecommerce-growth-assessment-framework/ →
  /ecommerce-growth-assessment/ (Related card 3); "All guides" /resources/guides/ → /guides/;
  header CTA /book-a-strategy-call/ false (shared Header Calendly, untouched).
- Walkthrough image filenames chk-cro-basket/-checkout/-trust/-measure,
  abandoned-cart-flow-structure, ecommerce-growth-assessment-framework invented (0× in
  control); control files listed below.
- Walkthrough backgrounds wrong: Before is #F7F9FC (not white), FAQ is white (not pale band).
- Walkthrough mistakes icon "bar chart" wrong: SVG class fa-chart-line.
- "desktop" stray FALSE: 0× outside data-settings; none added. Built HTML desktop 0,
  literal \u2014/\u2019 0.
- Parent counts confirmed: unique hrefs 17, anchors 29, FAQ 8, checks 9+8+9+8+6 = 40,
  title/meta/Twitter data1 "Less than a minute" as briefed. CTA gradient confirmed by DOM
  containment + LiteSpeed.

## Variant verdict

Walkthrough is a paraphrased structure report (copy never quoted verbatim), so verdict.py
finds only 9 quoted strings ≥40 chars, all narration fragments: IN 0 / OUT 9 (100% raw) —
this measures paraphrase, NOT A/B variant copy. No wholesale/narrow verdict can be drawn.
Page built from control copy regardless.

## Images — 10 reuses, 0 new (all candidates viewed against control alts)

1. chk-cro-hero → /images/tcb-cro.webp (1200×750) — laptop checkout, plain background.
2. chk-cro-card → /images/crg-checkout.webp (1536×1024) — hands + payment card at checkout.
3. pdp-figure → /images/tpd-reading.webp (1920×1280) — shopper, laptop, parcels.
4. cart-figure → /images/resx-cart.webp (1536×1024) — shopper pausing with card + laptop.
5. conversion-rate-optimization-hero → /images/conversion-rate-optimization-hero.webp
   (1920×1280) — 3D checkout illustration.
6. pdp-hero → /images/gdx-pdp.webp (1792×1344) — comparing product details; invented
   "NORTHWIND" branding/prices (pre-existing).
7. ca-channel-growth → /images/ecommerce-growth-assessment-analyst.webp (1920×1280) —
   analyst with tablet charts; invented figures (pre-existing).
8. chk-seo-card → /images/tba-checklist.webp (1792×1344) — analytics sheets + laptop.
9. cart-hero → /images/tcb-hero.webp (1600×900) — glasses + payment cards on laptop.
10. audit-hero → /images/ecommerce-audit-hero.webp (1920×1280) — strategists reviewing
    charts; invented "Q3 EXPENSES" text (pre-existing).

## Known gaps

- Reuse stand-in images with small invented on-screen text/digits (items 6, 7, 10 above).
- FAQ questions render as <button><span> vs live H3; no aria-label (family gap).
- Eyebrow pill text line-height 1.3 in clone vs 1.2 in LiteSpeed (family pattern, inherited
  from Amazon mirror).
- Check H3 does not step to 16px at ≤1024 (LiteSpeed does); inherited from Amazon mirror.
- Closing line under mistakes grid carries margin-top 24 (family pattern; live widget has no
  margin rule).
- Flags for parent: Amazon clone FAQ 16px vs live 15.5px inline override; Amazon clone
  natural-aspect images vs live 16/9+860 rules; Amazon clone missing divider hairlines.
  Retro-fix only if Alif asks.
