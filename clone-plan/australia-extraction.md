# Australia — ecommerce-agency-australia — extraction note

- Live page id: **1654**. Served HTML fetched 2026-12-02 (live-aus.html).
  Main content extracted to main.html; text dump to text-dump.txt.
- Page CSS: LiteSpeed `post-1654` CSS (27 of 28 files in css/; post-1654
  rules in css/c8.css) + dz-site-fixes inline CSS (dz-site-fixes.css).
- `og:updated_time` EXISTS: **2026-09-04T13:17:19-05:00** — metadata carries
  `modifiedTime`.
- Title: "eCommerce Agency Australia | Dazzle Commerce". Description
  (live meta): "eCommerce agency for Australian brands - the national picture
  on marketplaces, freight and demand. City-level work starts with our Sydney
  page."

## Variant verdict — 59th WHOLESALE

verdict.py greps the walkthrough's own 104 full sentences against raw served
HTML (entity-aware, punctuation-flexible): **72 IN / 32 OUT** (raw run 71/33;
1 OUT is a link-split spacing artifact — "Not listed? … see all industries
we work with" — verified IN by direct grep). Clone carries 0
walkthrough-only strings.

## Shape — control-confirmed (7 blocks)

Hero, Buying Journey, The Australian Market, Industries, Market Expansion,
Market Insights, CTA. **NO FAQ section, NO Results/cases section, NO What We
Run, NO Channels, NO How We Work, NO Why Us** — confirmed from the served
HTML structure: the page has exactly 7 top-level e-con sections
(e11ac49, b228275, 46174f1, 46d5741, 1090db8, 6c9cbba, 06b446d); "faq"
appears 3x in the HTML (footer/nav links only), "frequently asked" 0x.
Footer intro is the LONG version. No table anywhere.

## Walkthrough-vs-control differences (all control-proven)

- **Hero pill EXISTS in control** (icon-list widget 8b0d918, fa-arrow-trend-up,
  "Australia") — walkthrough "NO pill" false.
- Hero intro rewritten in control: "We run eCommerce management and
  marketing for Australian brands — your own storefront, Amazon, eBay and
  the marketplace stack. This page is the national picture: see all nine
  service lines for the full method, or go straight to the city pages for
  Sydney, Melbourne and Brisbane." Links use SINGLE quotes in the HTML
  (`<a href='/services/'>` — double-quote greps miss them).
- Hero stats 5/9/10 with labels "Metro markets" / "Service lines" /
  "Industry practices" (identical values AND labels to Sydney). Stat icons:
  e-fas-globe, e-fas-store, fa-chart-column.
- §1: H2 "How Australian shoppers actually decide". All 3 card bodies
  rewritten in control (tails differ from the walkthrough).
- §2: H2 "Growing across the Australian eCommerce market". All 6 card bodies
  rewritten in control. Card 1 body carries the inline link "Sydney
  eCommerce agency" → /ecommerce-agency-sydney/.
- §3: intro rewritten in control ("Category economics differ more than
  channel tactics do. Each of these has a dedicated practice page with the
  full method."). All 10 industry titles link to /<industry>-ecommerce-agency/
  (fashion, beauty, health-wellness, home-furniture, electronics,
  food-beverage, sports-fitness, jewelry, automotive, b2b-wholesale).
  Closing: "Not listed? The framework still applies — see all industries we
  work with." (link → /industries/).
- §4: intro tail rewritten in control (drops "We plan entry and exit on
  landed cost, returns and support — in that order."). Inbound body and
  outbound body rewritten. Inbound link is
  /marketplace-management-marketing/ (walkthrough's
  /marketplace-management/ wrong). "All markets we serve" →
  /locations-we-serve/ (walkthrough's /locations/ wrong). §4 cards carry
  blue check-list bullets (3 each) the paragraph extraction initially
  missed — INBOUND: "Australian 3PL versus shipping cross-border per order",
  "GST treatment and duty-inclusive pricing at checkout", "Marketplace
  account structure alongside a local storefront"; OUTBOUND: "The United
  States and United Kingdom where language and category fit are strong",
  "New Zealand and Asia Pacific where freight lanes are shorter", "The Gulf
  and wider Europe where marketplaces can lead the entry".
- §5: all 3 card bodies rewritten in control. Card titles all → /blog/;
  "Read the blog" → /blog/.
- CTA lead rewritten in control: "Tell us what you sell, which channels you
  run and what your freight profile looks like. We will come back with an
  honest read on what is fixable first — and what is not worth doing at all."
  (walkthrough's "plan for Australia" version is variant copy).
- Footer intro: control is the LONG version (walkthrough's variant form 0x).
- **11 of the 12 walkthrough "verified" image URLs are wrong** (only
  au-hero.jpg matched). Control files are all /2026/09/:
  au-hero.jpg, au-journey-discover-1024x682.jpg,
  au-journey-research-1024x682.jpg, au-journey-deliver-1024x731.jpg,
  au-cities.webp, au-geography-1024x682.jpg, au-mobile-1024x731.jpg,
  au-dtc-vs-marketplace-1024x731.jpg, au-delivery-experience-1024x577.jpg,
  au-paid-media-1024x609.jpg, fashion-hero-1024x682.jpg,
  beauty-hero-1024x731.jpg, health-hero-1024x612.jpg,
  home-hero-1024x640.jpg, electronics-hero-1024x731.jpg,
  food-hero-1024x682.jpg, sports-hero-1024x682.jpg,
  jewelry-hero-1024x731.jpg, automotive-hero-1024x576.jpg,
  b2b-hero-1024x731.jpg, au-inbound-freight-1024x576.jpg,
  au-outbound-freight-1024x731.jpg, au-insight-mobile-1024x684.jpg,
  au-insight-retention-1024x682.jpg, au-insight-strategy-1024x682.jpg.
  All 25 downloaded to live-imgs/ and viewed via 4 contact sheets.

## Suspect claims re-proved

- Header CTA /30min: IN in control (1x in served HTML); "strategy-call"
  3x = /book-a-strategy-call/ footer links.
- "Marketplace management" → /marketplace-management-marketing/ (confirmed).
- "All markets we serve" → /locations-we-serve/ (confirmed).
- §1 pill "Buying journey" EXISTS; §2 pill "The Australian market" EXISTS;
  hero pill "Australia" EXISTS.
- Industry image files are India's files (fashion/beauty/health/home/
  electronics/food/sports/jewelry/automotive/b2b hero files) — confirmed in
  control HTML.

## Layout (control CSS, element-id rules)

- Hero: flat #F7F9FC, padding 86/90; H1 53px/800/1.1/-1.8px left; text col
  55%, image col 40%; hero img radius 20, shadow
  `0 18px 44px -12px rgb(9 19 37/.22)`, max-width 860px, aspect 16/9
  (dz-site-fixes forces 16/9; 4/3 ≤767). Stats 5/9/10: H3 23px/800 blue
  #0B5BF4, labels 12.5px #5D6675, start-aligned; 2-col grid, margin-top
  -42px, padding 0 10px; stat cards white bg, 1px #E6EBF3 border, radius 14,
  shadow `0 8px 24px -6px rgb(9 19 37/.14)`, padding 14.
- Sections: hero #F7F9FC 86/90; §1 journey #F7F9FC 100/100; §2–§5 white
  100/100; CTA 90/100 white. H2 44px/800/1.15/-1px center (steps 36/30);
  header blocks gap 16px + padding-bottom 46px; intros centered.
- Pill chip: 1px #DCE8FE border, radius 999, padding 7/15/18,
  margin-bottom 6px, #EFF4FD bg. Pill icons: hero fa-arrow-trend-up;
  §1 e-fas-store (inline SVG); §2 fa-map-location-dot; §3 e-fas-headset
  (SVG); §4 fa-cubes-stacked; §5 e-fas-book-open (SVG).
- §1 flow: 7 H4 steps (15px base, 14px ≤767, center, #091325, nowrap) in
  flex-row-wrap-centered container with chevron separators (8px, border
  #C3D0E4, rotate 45°; column ≤767, chevron rotate 135°); 3 cards, 3-col
  grid gap 24 (2-col ≤1024, 1-col ≤767).
- Cards (journey/market/expansion): white bg, 1px #E6EBF3 border, radius 22,
  gap 9, padding 16/16/22 (26/24 ≤767); images 16/10, radius 12. Card
  bodies 14.5px/1.6 #5D6675 (NOT 15px — widget rules say 14.5px). Market
  card eyebrow H4 12px blue #0B5BF4; card H3 17.5px #091325.
- Industry cards: 5-col grid gap 18 (3-col ≤1024, 2-col ≤767); gap 6,
  padding 12/12/16 (26/24 ≤767); H3 15.5px/800/1.35/-0.2px #091325, titles
  linked (navy); body 13.5px/1.55 #5D6675; images radius 10.
- Expansion bullets: icon-list fa-circle-check BLUE #0B5BF4 19px, text
  16px/1.6 #5D6675. Expansion link rows: wrapping flex row gap 8; each link
  its own pill (radius 999, 1px #E6EBF3 border, #EFF4FD bg, padding 7/13);
  link text 13.5px #1B2437 (15px ≤1024).
- Insight cards: gap 10, padding 18/18/24 (26/24 ≤767); titles linked navy
  → /blog/; "Read the blog" button white bg, navy text, 2px #D9E1EE
  border, container centered.
- CTA: gradient panel, H2 center, intro center; lead as above; buttons →
  /contact/ (fa-calendar-days) + /pricing/ (fa-arrow-right SVG).

## Images (generated, 1920x1280, aus-*.webp in public/images/)

aus-hero, aus-journey-discover, aus-journey-research, aus-journey-delivery,
aus-market-sydney, aus-market-distance, aus-market-mobile, aus-market-channel,
aus-market-expectations, aus-market-acquisition, aus-ind-fashion,
aus-ind-beauty, aus-ind-health, aus-ind-home, aus-ind-electronics,
aus-ind-food, aus-ind-sports, aus-ind-jewelry, aus-ind-auto, aus-ind-b2b,
aus-exp-inbound, aus-exp-outbound, aus-insight-conversion,
aus-insight-retention, aus-insight-strategy (25 total).
Brand text omitted in generated images, matching the family rule: "Super
Internet eCommerce Market" phone screen (journey-discover), "Shop now" phone
(market-mobile), NOW/Life Extension bottles (ind-health), "homniom" coffee
bags (ind-food), MAERSK ship (exp-inbound). No media-generation-*.json
sidecars left in public/images/.

## Verification (localhost:4174, built page)

- `npm run build` exit 0; route /ecommerce-agency-australia present.
- verify.py: copy 131/131 IN, 0 missing; links 24/24 exact, 0 missing,
  0 extra, 0 external in main; literal \u2014 / \u2019 in built HTML: 0.
- measure.py: H1 53px left; all 6 H2s 44px centered; all 5 section pills
  offset 0 (hero pill left by design); 25/25 images naturalWidth > 0;
  overflow 0 @1440 and @390; @1024 scrollW 1269 (245px — the known
  shared-header issue, header-only: header-actions / header-phone / btn;
  0 <main> elements overflow).
- Screenshots checked: hero + flow + journey + market cards, expansion
  cards (port images, blue checks, pale link pills), insight cards,
  CTA gradient panel.
