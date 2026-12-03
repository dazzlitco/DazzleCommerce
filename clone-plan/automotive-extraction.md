# Automotive eCommerce Agency — extraction note (Batch 5 page 10)

Route: `app/automotive-ecommerce-agency/page.tsx` (1,231 lines, 17 sections).
CSS: `.aut-*` block (173 lines) in `app/globals.css` before `/* Footer */`, mirroring the
actual `.jwl-*` block 1:1, renamed `jwl-` → `aut-`. Family pill fix extended with
`.aut-split-head-text .eyebrow` (line 8897).

## Variant verdict — 71st WHOLESALE
verdict.py: 85 walkthrough strings → **38 IN / 47 OUT raw**; 1 artifact (§7 closing
sentence split by link tags in control — present) → **true 39 IN / 46 OUT**.
Control = served HTML `~/workspace/automotive/live-automotive.html` (524,939 bytes) + 29
LiteSpeed CSS files in `~/workspace/automotive/css/`. Walkthrough report:
`~/workspace/automotive/walkthrough-report.md` (33,433 bytes, browser task aa1006df,
2026-12-02 22:31–22:34 PST).

## Control-proven corrections to the walkthrough
- Hero HAS a pill chip (icon-list widget d5df1a3, `e-fas-flag-checkered`); H1 53px LEFT;
  intro tail the walkthrough missed: "…because in this category the entire business rests
  on whether the part fits the car."; hero + CTA audit buttons → `/ecommerce-audit/`
  (NOT Calendly — 1 calendly href in served HTML, the header CTA only); stats are the
  standard 2×2 overlapping grid (margin-top -42px, padding 0 10px), values +46% / -38% /
  +2.6x / 3.2x, icons fa-chart-line / fa-rotate-left / fa-chart-simple /
  fa-magnifying-glass.
- §2 Problem: 8 cards, ALL solid ORANGE #F97316 framed 56px tiles (per-widget rules):
  fa-car, fa-rotate-left, fa-boxes-stacked, fa-diagram-project, fa-magnifying-glass,
  fa-table-list, fa-tags, fa-users. Intro + 6 of 8 card bodies rewritten in control.
- §3 Services hrefs are the settled bare slugs: 03 `/ecommerce-seo/` (NOT
  `/automotive-seo/`), 05 `/conversion-rate-optimization/` (NOT `/cro/`), 06
  `/email-retention-marketing/` (NOT `/email-marketing/`), 08
  `/ecommerce-creative-content/` (NOT `/creative-services/`).
- §4 Fitment H2 is CENTER in control (walkthrough "left" FALSE); centered header + split
  body text-left/image-right; caption "Year → make → model → engine → compatible parts.
  Everything else is built on this."
- §5 Data: centered header + split body image-left/text-right; pull-quote figcaption
  "At automotive catalog scale, data governance is the merchandising strategy." (13px/400/
  #6B7280, centered, DM Sans).
- §6 Journey: 7 strip labels (Problem/Identify/Confirm fit/Compare/Purchase/Fit/Reorder)
  with pale #D9E1EE arrow separators; 6 detail cards WITH 46px solid BLUE tiles.
- §7 Acquisition / §8 Conversion are the split LEFT heads (52% text column, gap 48);
  §7 text-left/image-right, §8 image-left/text-right; all 6 cards carry 46px solid BLUE
  tiles (walkthrough "no icons" false for §9 too).
- §9 Platforms: 3 groups DO carry 46px solid BLUE tiles; Amazon → `/amazon-agency/`
  (NOT `/amazon-management/`), Alibaba → `/alibaba-b2b-agency/` (NOT
  `/alibaba-management/`); closing → `/marketplace-management-marketing/` (NOT
  `/marketplace-management/`). Marketplaces group has NO Etsy.
- §10 Retention: 6-step timeline with BLUE arrow separators; 4 cards WITH 46px solid
  BLUE tiles; NO closing line.
- §11 By business model: 8 div rows, 0 `<table>`; NAVY #091325 header band
  (radius 14px 14px 0 0, padding 16/26).
- §12 Framework intro ends "…with fitment and data governance at the front where this
  category needs them."; step 02 body ends "…including return reasons." (live wording).
- §13 Why Us: 8 cards WITH 46px solid BLUE tiles; intro ends "…every other improvement
  in this category depends on."
- §14 Results: case titles plain H3 NOT linked; "Vac & Vacuums" →
  `/vac-vacuums-amazon-marketplace-europe/` (NOT `/case-studies/vac-and-vacuums/`);
  extra line files it as **Marketplace + Amazon + Electronics + Europe** (bold).
  Case 1 Strategy ends "…added fitment confirmation in cart."; case 2 Strategy ends
  "…and rebuilt internal linking."; case 3 Challenge ends "…so customers bought at a
  worse margin."
- §15 Insights: all titles + "Read the blog" → `/blog/`; excerpts differ slightly from
  walkthrough (see page file).
- §16 FAQ: questions match walkthrough; answers Q1/Q2/Q4 match; **Q3/Q5/Q6/Q7/Q8 are
  control versions from JSON-LD** (`~/workspace/automotive/faq-jsonld.json`; accordion
  DOM == JSON-LD for all 8). Q5 has inline links "eBay store management" →
  `/ebay-store-management/` and "Amazon agency" → `/amazon-agency/`.
- §17 CTA: H2 "Tell us about your catalog"; body "Send us your store, your fitment
  sources and the number you want to move. We will come back with where the data is
  failing and what it is costing you."
- Footer intro in control is the LONG form — shared Footer untouched.

## Layout (control-proven)
- Soft #F7F9FC: hero, §3 Services, §4 Fitment, §6 Journey, §8 Conversion, §10
  Retention, §13 Why Us. White: §2, §5, §7, §9, §11, §12, §14, §15, §16, CTA wrapper.
  Content sections 100px (72/56). H2s 44px CENTER except §7/§8 split heads LEFT.
  H1 53px/800/1.1/-1.8px LEFT (steps 40/32). Pill icons (16): hero fa-flag-checkered,
  Problem fa-triangle-exclamation, Services fa-store, Fitment fa-box-open, Data
  fa-chart-simple, Journey fa-user-group, Acquisition fa-magnifying-glass, Conversion
  fa-arrow-trend-up, Platforms fa-screwdriver-wrench, Retention fa-envelope-open-text,
  Model fa-layer-group, Framework fa-diagram-project, Why Us fa-award, Results
  fa-chart-line, Insights fa-book-open, FAQs fa-circle-question.
- Title "Automotive eCommerce Agency | Auto Parts Growth"; modifiedTime
  2026-09-04T06:11:08-05:00; twitter data1 "9 minutes".

## Images (8, all `aut-*.webp`, 1920×1280, in public/images/)
Real files all `/2026/09/*.jpg` — walkthrough's `/2025/11/*.webp` URLs ALL wrong.
aut-hero (mechanic leaning over black car engine bay, dark/moody), aut-fitment (chrome/blue
classic V8 engine bay), aut-catalog (silver/red vintage coupe rear view in warehouse),
aut-acquisition (mechanic in black hoodie + gloves, work light), aut-conversion (drilled/
slotted disc, silver caliper, wheel removed), aut-insight-seo (bare brake disc/hub, NO tyre),
aut-insight-cro (performance brake assembly on stand, bright workshop), aut-insight-retain
(silver multi-spoke alloy wheel, red caliper, drilled disc). Alts verbatim from live.
ALT mismatches (generation matches VIEWED scene, alt kept verbatim): insight-seo alt says
"tyre" but scene is a bare brake disc/hub with no tyre; conversion alt says "on a wheel"
but the wheel is removed. Brand text omitted in generations: "Impala" script (fitment valve
cover), Japanese plate + "Fairlady 2000" badge (catalog car), "VAN…" hoodie text
(acquisition), "brembo" red caliper lettering (insight-cro), caliper lettering + center-cap
logo (insight-retain). No generations blocked.

## Verification (local, build exit 0)
- Copy 306/306 true (verify.py innerText raw 282/306 — 24 OUT are all collapsed-FAQ
  sentences; open-each-FAQ check proves all 8 answers verbatim vs JSON-LD).
- Links 31/31 expected hrefs, 0 missing; forbidden slugs 0 (no /automotive-seo/,
  /cro/, /email-marketing/, /creative-services/, /amazon-management/,
  /alibaba-management/, /marketplace-management/, /case-studies/vac-and-vacuums/).
- Images 8/8 naturalWidth 1920 (full slow scroll, page ~19,000px tall).
- FAQ widths 806/859/342; overflow 0 @1440/@390, @1024 header-only 245px.
- H1 53px left @1440; 16 H2s 44px (14 center, §7/§8 left by design); pills centered
  except hero (−85) and §7/§8 (−110), both by design; split pills hug text (122/123px
  vs 599px parent — family fix works). Literal `\u2014`/`\u2019` in built HTML: 0.
