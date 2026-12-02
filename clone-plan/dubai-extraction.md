# Dubai — ecommerce-agency-dubai — extraction note

- Live page id: **1702**. Served HTML fetched 2026-12-02 (live-dub.html, 555,896 bytes).
- Page CSS: `post-1702.css` (417,911 bytes, 644 element ids). FAQ from JSON-LD
  (`faq-jsonld.json`, 8 Q&A; Q3 carries a `&mdash;` entity, unescaped in the build).
- `og:updated_time` EXISTS: **2026-10-02T08:29:43-05:00** — metadata carries
  `modifiedTime` (unlike London/Melbourne/Sydney, which had none).
- Title: "eCommerce Web Design Agency in Dubai | Dazzle Commerce". Description
  (live meta): "eCommerce web design, development and growth for Dubai and UAE
  brands - storefront builds, Amazon.ae and Noon, Arabic and English, COD done right."

## Variant verdict — 58th WHOLESALE

verdict.py greps the walkthrough's own 180 full sentences against raw served
HTML (entity-aware, punctuation-flexible): **120 IN / 60 OUT** (raw run 118/62;
2 OUTs are link-split spacing artifacts — "Not listed? … see all industries
we work with" and "Ready to compare us properly? …" — both verified IN by
direct grep). FAQ 16/16 IN. Clone carries 0 walkthrough-only strings.

## Walkthrough-vs-control differences (all control-proven)

- Hero intro completely rewritten in control ("…your own storefront,
  Amazon.ae, Noon and the regional marketplace stack — in Arabic and English,
  with cash on delivery treated as a design problem rather than a nuisance.").
- **Hero image: the walkthrough was WRONG.** Live file `/2026/09/gcc-hero.jpg`
  is a bright office scene — a woman in a patterned red/beige hijab and
  glasses at a desk, a second woman blurred behind — which MATCHES the alt
  "eCommerce web design agency team working in Dubai". There is NO dusk
  skyline hero. The walkthrough's "dusk skyline" description belongs to
  nothing on the page (the §1 skyline `gcc-market` is a DAYTIME Dubai Marina).
  Clone matches the viewed office scene.
- Hero file is `/2026/09/gcc-hero.jpg` (walkthrough's `/2025/11/` wrong).
  Skyline file is `/2026/09/gcc-market-1024x682.jpg` (walkthrough's
  `gcc-skyline.jpg` wrong). Journey files are `gcc-journey-discover /
  -research / -deliver` (walkthrough's `gcc-mobile-shopper / gcc-compare /
  gcc-delivery` wrong). **All 11 walkthrough image URLs were wrong**; control
  files are all `/2026/09/` except cases (`/2026/08/cases-*.webp`).
- §1 intro rewritten in control ("Brands that copy a Western playbook into
  the UAE almost always stall on payment and language.").
- §2 intro tail in control: "On this page they are the Dubai view; follow any
  card for the full method." All 9 service bodies have rewritten tails.
  Card 07 "eCommerce Development Company" is UNLINKED in control. Card 08 →
  `/ecommerce-creative-content/`, card 09 → `/marketplace-management-marketing/`.
  Closing in control: "…so nothing falls between store, ads and lifecycle."
  (walkthrough "store, marketplaces and media" wrong).
- §3 intro + all 3 sub bodies rewritten in control.
- §4 intro in control: "…so they compound instead of cannibalising each
  other." Channel card bodies have rewritten tails.
- §5 all 6 group bodies have rewritten tails in control.
- §6 intro in control: "…Both are fixable, and both are usually treated as
  afterthoughts." LANGUAGE body in control: "…because it promises a local
  experience it cannot deliver. If we build Arabic, we build the whole path."
  PAYMENTS body in control: "…earn enough confidence that prepaid becomes
  the easier choice for the customer." Closing in control ends "…what
  survives delivery and the return window." — NO "— and that is the number we
  manage to" tail.
- §7 intro in control: "…Each stage has its own owner and its own number."
  All 3 card bodies have rewritten tails.
- §8 intro in control drops "We work that gap deliberately." All 3 card
  bodies have rewritten tails.
- §9 intro in control: "…Each of these has a dedicated practice page with
  the full method." (walkthrough "with its own playbook").
- §10 intro in control: "…product registration and payment mix rather than
  demand." INBOUND body mentions "local entity or free-zone arrangements, and
  whether you can support Arabic properly from day one". OUTBOUND body
  rewritten in control.
- §11 steps 01/02/04/05/06 + step 03 ("happens" vs "comes") rewritten in
  control. Step 04: "…working to a calendar built around Ramadan and regional
  peaks." Step 05: "…with a weekly rhythm and a monthly deep review."
  Step 06: "…the operation can absorb them."
- §13 case bodies rewritten in control: case 1 CHALLENGE adds "and reporting
  that counted placed orders as revenue."; STRATEGY "…toward prepaid-leaning
  segments and cities."; case 2 STRATEGY "…around the real churn window in
  both languages."; RESULT "…paid media stopped being the only growth lever.";
  case 3 CHALLENGE "the brand's own resellers" WITH apostrophe (NOT
  Melbourne's "the brand own resellers" slip); STRATEGY "…in both languages
  around the questions driving returns."; RESULT "…fell within a quarter."
- §14 insight 2 in control: "…under-delivers for half the customer base."
  Insight 3 adds "Everything downstream of that number is wrong."
- CTA lead in control: "…We will come back with an honest read on what is
  fixable first — and what is not worth doing at all." (walkthrough's "where
  the kept-order margin is leaking and what we would fix first" wrong).
  NO tail.
- Header CTA: `calendly.com/dazzlecommerce/30min` 1×, `/strategy-call` 0×
  (walkthrough claim false, as usual). Footer intro is the LONG version 1×,
  walkthrough variant 0×. 0 `<table>`, 0 `<form>` in `<main>`.

## Structure (17 blocks)

Hero, §1 Market Opportunity, §2 What We Run, §3 Buying Journey, §4 Channels,
§5 Dubai Commerce (6 groups, NEW 3-col grid), §6 Customer Experience (2
groups, lang shape), §7 Acquisition, §8 Conversion and Retention,
§9 Industries (10 cards), §10 Market Expansion, §11 How We Work, §12 Why Us
(split-LEFT header, live CSS widget 1c02861 `text-align:start`), §13 Results,
§14 Market Insights, §15 FAQs, CTA.

Section backgrounds from live CSS: soft (#F7F9FC) = hero, §2, §3, §6, §8,
§11; white = §1, §4, §5, §7, §9, §10, §12, §13, §14, §15. Matches India's
soft/white pattern exactly.

## CSS probes (post-1702.css + dz-site-fixes-inline-css)

- H1 widget 8e5cae6: 53px/800/1.1/-1.8px, `text-align:start`. All 16 H2s:
  44px/800/1.15/-1px, `text-align:center` except §12 (1c02861) `start`.
- Hero img widget 715aa9d: width 100%, radius 20, shadow
  `0 18px 44px -12px rgb(9 19 37 / .22)`. dz-site-fixes forces hero 16/9
  (4/3 ≤767) via !important and all 38 content-card images to 16/10, and the
  §1 skyline + §12 why-us images to 4/3 (16/10 ≤767) — the clone's card
  16/10 and market/why 4/3 rules already match live; the hero is shown full
  3:2 per the family pattern (same documented gap class as pages 24–33).
- Icon tiles: 15 framed, 0 stacked in main; framed rule = solid #0B5BF4
  background → SOLID tiles.
- Grids (live): hero stats 2-col (margin-top -42px, padding 0 10px); market
  stats 4-col gap 22; services 4-col gap 24; journey 3-col; channels 3-col
  (live collapses to 1-col ≤1024 — clone mirrors India's 2-col ≤1024, same
  deviation India itself carries); commerce 3-col gap 24 (tablet 2, mobile 1);
  CX 2-col; acquisition 3-col; conversion 3-col; industries 5-col gap 18
  (clone uses India's 22px); expansion 2-col; steps 3-col gap 26; why 3-col;
  cases 3-col gap 26; case metrics 3-col gap 14 with top border #E6EBF3;
  insights 3-col.
- Live pill icons found in HTML: hero `fa-arrow-trend-up`, §5
  `fa-map-location-dot`, §6 `fa-user-group`, §10 `fa-cubes-stacked`, §11
  `fa-diagram-project`, §15 `fa-circle-question`. Others use inline SVGs;
  clone uses India's closest equivalents (globe, layer-group, store, compass,
  code, envelope-open-text, headset, award, chart-line, book-open).
- Case titles ALL THREE linked (navy rule): Kitchenary
  `/kitchenary-home-kitchen-shopify-usa/`, NutriBlend
  `/nutriblend-supplements-retention-uk/`, Vac & Vacuums
  `/vac-vacuums-amazon-marketplace-europe/`. Subtitles WITHOUT countries.

## Images (41, all dub-*.webp 1920×1280, in public/images/)

Viewed every live file; alts kept verbatim. Scenes matched to viewed files:
hero = office, woman in hijab at desk (NOT a skyline); skyline = daytime
Dubai Marina towers beside water; journey-discover = woman in mustard top +
patterned hijab with phone at desk; journey-research = woman in pink hijab on
laptop at white desk; journey-deliver = courier in red at white doorstep;
channel-dtc = woman holding cardboard box at clothing racks; channel-market =
worker in beanie at red racking; channel-acq = dark screen, colour bubble
chart; commerce-mall = grand mall, Moorish arches; commerce-mobile = teal
flat lay, bag + phone + card; commerce-delivery = white van, cobbled street;
commerce-payment = hand + card to pink terminal (live card carries mBank/VISA
brand text — omitted); commerce-calendar = red bags, BLACK FRIDAY tags
(text omitted); commerce-market = dim spice souk; cx-language = woman in
hijab on laptop; cx-payment = courier in yellow jacket + mask with phone and
cash; acq-earned = dark analytics dashboard; acq-paid = laptop analytics on
glass desk; acq-creative = B&W photographer at studio lighting rig;
conv-conversion = 3D floating checkout card, brown/orange; conv-retention =
mail-app close-up on phone; conv-ltv = dark warehouse racking;
ind-fashion = boutique racks, colourful garments; ind-beauty = white/blue
skincare shelves (live bottles carry CIRCADIA brand — omitted); ind-health =
supplement bottles row (live carries NOW/ADAM labels — omitted); ind-home =
minimalist living room, grey sectional; ind-electronics = headphone/audio
wall display; ind-food = coffee bags rows (live bags carry "homniom" brand —
omitted); ind-sports = group class, resistance bands; ind-jewelry = gold
chains/bracelets close-up; ind-auto = mechanic under car hood; ind-b2b =
yellow forklift, green pallets; exp-inbound = blue container ship in harbour
channel; exp-outbound = red container ship across water, hazy; whyus = four
colleagues around table with charts; case-kitchenary = white kitchen, red
pots; case-nutriblend = bearded man at retail checkout, woman with phone;
case-vac = black headphones on yellow; insight-payments = hands, gold card
over laptop; insight-retention = hands cutting open parcel; insight-strategy
= tablet with candlestick charts beside laptop.
Notes: the same model (mustard top + patterned hijab) appears in the live
hero, cx-language and journey-discover photos. dub-skyline.webp was generated
2352×1008 and centre-cropped to 1920×1280. No generations were blocked.

## Verification (localhost:4174)

- `npm run build` exit 0. 0 literal `\u2014` / `\u2019` in built HTML.
- verify.py: copy 327/327; links main 70/70 exact, 0 external; FAQ 8/8
  verbatim vs JSON-LD.
- measure.py: H1 53px left; 16 H2s 44px (15 center offset 0, §12 left);
  14 centered pills offset 0; hero + Why Us pills left by design; images
  41/41 naturalWidth>0; FAQ 806 @1440 / 859 @1024 / 342 @390; overflow 0
  @1440 / 0 @390; 245 @1024 with 0 wide `<main>` elements (known shared-header
  issue, header-only); 17 sections.
- Element screenshots verified: commerce card (mall image) and case card
  (kitchen image) render correctly. Full-page capture shows below-fold lazy
  images blank until scrolled (known Playwright artifact; naturalWidth check
  is the verification).
