# Tools 20 — Cart Abandonment Calculator — extraction notes

Route: `app/tools/cart-abandonment-calculator/` (page.tsx + Calculator.tsx), CSS prefix `.tcb-*`.
Live: https://dazzlecommerce.com/tools/cart-abandonment-calculator/ — served HTML
`live-tool-cart-abandonment-calculator.html` (336,834 bytes), title "Cart Abandonment Calculator | Free, No Email".
Work dir: `~/workspace/tool-cart-abandonment-calculator/` (walkthrough-report.md, control-text.txt,
control-copy.txt, verify.py, verdict.py, func_test.py, live-css/, live-imgs/).

## Control-verified facts (served HTML + LiteSpeed CSS, NOT the walkthrough)

- Breadcrumb: Home › Resources › Tools › plain "Cart abandonment". The walkthrough's split-crumb
  claim (linked "Calculator") is FALSE — "Calculator" is the first pill chip, not a crumb.
- Pills: "Calculator" → `/tools/`; "Conversion" → `/conversion-rate-optimization/` (walkthrough
  claimed `/tools/conversion-rate-calculator/` — FALSE; that slug is only the Next card 3 target).
- H1 45px/800/1.12/−1.5px, `text-align:start` (widget cee5c46). Hero padding 40px/70px, bg #F7F9FC.
- Hero buttons: "Go to the calculator" → `#tc-calc` (NO icon); "All tools" → `/tools/` (fa-arrow-right).
  Live buttons are 12px-radius rectangles (primary #0B5BF4 + shadow, outline white 2px #D9E1EE).
- Stat strip: INPUTS Five; DEFAULT RATE 70.22% (cited); EMAIL REQUIRED No; FORMULA Printed below.
- Hero image `cart-hero-1024x640.jpg`, alt "Laptop with glasses and payment cards representing an
  abandoned online checkout". Caption: "Recovering three points of abandonment is a realistic year
  of work. Recovering thirty is a sales pitch."
- All 5 eyebrows are PILL chips (border 1px #DCE8FE, radius 999px, padding 7px/15px/18px,
  margin-bottom 6px — container 92a6ab6 proves it): calculator fa-layer-group, reading fa-book-open,
  wrong fa-layer-group, questions fa-circle-question, next fa-forward. Walkthrough's "plain left"
  claims are FALSE for every section.
- All 6 H2s 44px/800/1.15/−1px, `text-align:center` (widgets ca083a5, cbdd43a, 8282de6, 1e8238d,
  2aa7b28, cbeef89). Walkthrough's LEFT claims are FALSE for every section.
- Section-head containers: `align-items:center`, gap 16px, padding-bottom 46px. Sections desktop
  100px/100px. CTA section 90/100, inner panel radius 28px, padding 72px/56px,
  `background-image:linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)` — GRADIENT, not solid blue
  (walkthrough wrong). CTA H2 white centre.
- Reading split: text 52% / image ~43%, gap 48px, align-items center. Reading image
  `chk-cro-hero.jpg`, alt "Online checkout screen on a laptop against a plain background".
- Wrong grid 3-col (4th card wraps). Card icons: fa-basket-shopping, fa-sack-dollar, fa-percent,
  fa-envelope.
- FAQ: n-accordion widget a4d7028, all collapsed, single-open (max_items_expended: one).
  FAQ width rule IS in the served HTML inline CSS:
  `.elementor-widget-nested-accordion{width:70%!important;max-width:880px!important;...}` and
  answers `font-size:15.5px!important;line-height:1.72!important;max-width:70ch!important` — the
  family pattern holds. n-accordion title 17px, item padding 22px 26px, radius 16px, border #E6EBF3.
  Keyboard hint "Accordion. Open links with Enter or Space..." appears exactly 1× — aria-label only,
  NOT visible text (known FaqAccordion gap, same as Tools 03/07–19).
- "desktop" appears exactly 1× — inside a JSON blob (`"sticky_on":["desktop","tablet","mobile"...`),
  NOT real page content. Not reproduced.
- Next cards: STATISTICS "Cart abandonment statistics" → `/resources/statistics/cart-abandonment/`
  (image `sts-cart.jpg`); CHECKLIST "eCommerce CRO checklist" →
  `/resources/checklists/ecommerce-cro-checklist/` (image `chk-cro-card.jpg`); CALCULATOR
  "Conversion rate calculator" → `/tools/conversion-rate-calculator/` (image `tn-hero.jpg` — same alt
  as the Conversion Rate hero). "All guides" → `/guides/` (button, fa-arrow-right).
  Card images radius 12px; hero/reading images radius 18px + shadow `0 16px 40px -14px rgb(9 19 37 / .2)`.
- CTA buttons: "Request the Free Audit" → `/ecommerce-audit/` (white, NO icon); "Run the Assessment
  Yourself" → `/ecommerce-growth-assessment/` (ghost, fa-arrow-right). Walkthrough's
  `/free-ecommerce-audit/` and `/growth-assessment/` are FALSE.
- FAQ Q6 link "Verdano Foods" → `/testimonials/verdano-foods-review/` (walkthrough's
  `/case-studies/verdano-foods/` is FALSE; clone case studies live at bare slugs, and this one is a
  testimonial review at `/testimonials/verdano-foods-review/`).
- Wrong-section link "cart abandonment statistics" → `/resources/statistics/cart-abandonment/`.
- Footer LONG (shared Footer stands). Site Map → `/site-map/` (walkthrough's `/sitemap_index.xml/` FALSE).
- Header CTA Calendly `/30min` (shared Header stands). "Free account" RegisterModal is NOT part of
  this page build (clone already has RegisterModal).

## Copy: walkthrough variants (all built from control)

verdict.py TOTAL 59 IN 39 OUT 20 — every OUT item is a walkthrough string absent from control:
- Calculator intro: control ends "...only one of them is comparable to the benchmark" (walkthrough:
  "belongs in a business case").
- Formula note: control "Formula: abandoned = checkouts started × abandonment rate. Extra orders =
  checkouts started × improvement in points. Recovered contribution = extra orders × order value ×
  12 × contribution margin. The revenue-at-stake figure is deliberately separated from the
  recoverable figure, because almost none of it is actually recoverable." (walkthrough's five-sentence
  version is variant throughout).
- Reading P1/P2/P3: control versions built (P1 ends "...get approved and then disappoint."; P2 ends
  "No amount of optimisation recovers that."; P3 ends "...the only one that survives cost of goods
  and delivery.").
- All 4 Wrong-card bodies: control versions built (card 1 ends "...your benchmark comparison becomes
  meaningless."; card 2 ends "...including ones we have been asked to compete with."; card 3 ends
  "...the difference between a good project and a pointless one."; card 4 ends "...the flow will
  look two or three times more effective than it is.").
- Wrong closing: control inserts "with their source on our" before the link.
- FAQ Q1: control "The most defensible benchmark is 70.22%, averaged by Baymard Institute across 49
  separate studies. It is the default in the calculator above. Anything quoted without a source and
  a sample size should be treated as marketing rather than data."
- FAQ Q2: control "From checkout started. Basket abandonment includes browsing behaviour and produces
  a much worse number that cannot be compared to any published benchmark. Measuring the wrong one is
  the most common mistake with this metric."
- FAQ Q3–Q5 match the walkthrough; Q6 words match (link destination differs — see above).
- Next card 1 body: control ends "...each figure with its original source and year."
  (walkthrough: "and the date it was collected").
- Next card 3 body: control ends "...so you can see whether the cart is really where you are losing
  people." (walkthrough: "so you can see where people actually leave").
- CTA body: control "The calculator sizes the problem. Finding which step is losing people, and
  whether it is worth the engineering, is what the free audit does in five working days."
  (walkthrough: "whether it is worth the effort to fix, is what the audit is for").
- Wrong intro matches the walkthrough, including the truncated ending "underdeliver against their
  approval." — built verbatim.

## Calculator (live script ported 1:1)

Inputs (ids/steps/min/max from served HTML): tc_st 2000 step 10 min 0 (plain, no affix); tc_rt 70.22
step 0.1 min 0 max 100 (% suffix); tc_aov 80 step 1 min 0 ($ prefix); tc_imp 3 step 0.5 min 0
("pt" suffix); tc_cm 35 step 1 min 0 max 100 (% suffix). Abandonment-rate internal value showed a
float32 artefact (70.22000122070312) on live; clone uses 70.22.
Script: g() = parseFloat, empty/non-numeric → 0; money() = USD, 0 decimals, "—" when not finite;
num(n,0) = toFixed(0); caps: rt>100 → 100, imp>rt → rt; aband=st*(rt/100); stake=aband*aov;
extra=st*(imp/100); recMonth=extra*aov; recYear=recMonth*12; contribYear=recYear*(cm/100).
Outputs in DOM order: Recovered contribution per year (money, KEY tile), Recovered revenue per year
(money), Abandoned checkouts per month (num,0), Revenue at stake per month (money), Extra orders per
month (num,0). NO warn/good class logic in the script — key tile is statically `dzc-o key`, others
plain; no colour ever changes; no green or amber anywhere. Checkouts 0/empty → all $0/0, no dashes.
func_test.py ALL PASSED (18 checks): defaults $20,160 / $57,600 / 1404 / $112,352 / 60;
checkouts-only 4000 → $40,320 / $115,200 / 2809 / $224,704 / 120; second case 10000/50/120/10/50 →
$720,000 / $1,440,000 / 5000 / $600,000 / 1000; rate 150 capped at 100; improvement 80 with rate 50
capped at 50; checkouts 0/empty → $0/0 no dashes; key tile class static, all values blue.

## Images (5)

- `tcb-hero.webp` NEW (1600×900) — glasses resting on payment cards on a laptop keyboard; matches
  live cart-hero scene. NOTE: `tcn-hero.webp` (Tools 13 hero) was viewed and does NOT match the hero
  scene — it shows a woman shopping on a laptop, i.e. the Next 3 scene, so it is reused for Next 3.
- `tcb-read.webp` NEW (1200×900) — laptop showing "Review your bag" checkout screen, plain background.
- `tcb-stats.webp` NEW (1200×750) — hands on a laptop showing an online shopping basket (sweatshirts).
- `tcb-cro.webp` NEW (1200×750) — laptop showing a checkout form with pickup information fields.
- `tcn-hero.webp` REUSE (1920×1280) — Next card 3, alt "Shopper navigating an online store on a laptop,
  the sessions a conversion rate is measured across".

## CSS

`.tcb-*` block in app/globals.css is a mechanical 1:1 mirror of the `.tba-*` block (verified identical
modulo the prefix): desktop sections 100px/100px, CTA 90px/100px, hero 40px/70px #F7F9FC, H1 45px left,
H2 44px centre, eyebrows pill #EFF4FD, FAQ descendant selector `.tcb-page.tcb-faq .faq-list` 70%/880px
(88% ≤1024, 100% ≤640), answers 15.5px/1.72, gradient CTA via inner `.container` (no compound
`.tcb-page.final-cta-blue.container` rule; the ≤767 override is descendant form
`.tcb-page.final-cta-blue .container`).

## Verification

- `npm run build` exit 0; route `/tools/cart-abandonment-calculator/` present.
- verify.py: 51 passed, 0 failed — copy audit 90/90, links 12/12 exact, H1 45px left, all 6 H2s 44px
  centre, 5 eyebrows pill #EFF4FD/999px/#0B5BF4/14px, CTA gradient 125deg #0B5BF4→#0A44C4 radius 28px
  white H2, section padding 100/100 + CTA 90/100 @1440, calculator computed styles (card 1px/20px/
  30px/shadow, grid, inputs 1px/10px/12px/pl28/pr36/16px, key tile #EFF4FD 35px blue, plain tiles
  #F7F9FC 29px blue), defaults $20,160 / $57,600 / 1404 / $112,352 / 60, FAQ list 806.4px @1440,
  open-each 6/6 + single-open, answers 15.5px/1.72, images 5/5 naturalWidth after full scroll,
  overflow 0 @1440/@390, H1 28px @390, hero img aspect 16/9, literal \u2014/\u2019 count 0.
- verdict.py: TOTAL 59 IN 39 OUT 20 (all OUT are walkthrough variants/wrong links listed above).
- func_test.py: ALL PASSED (18 checks).

## Known gaps

- New images are matching stand-ins, not pixel-identical; on-screen text in tcb-read/tcb-stats/tcb-cro
  is small invented text (names, prices, form fields).
- FaqAccordion aria-label gap remains (keyboard hint is aria-label only on live too — the clone does
  not render it; accessibility attribute only).
- FAQ answers have no `<p>` wrapper so the 70ch rule does not apply (same as Tools 17–19).
