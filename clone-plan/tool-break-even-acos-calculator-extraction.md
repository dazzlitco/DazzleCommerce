# Break-Even ACoS Calculator — Tools 19 extraction

- Live URL: https://dazzlecommerce.com/tools/break-even-acos-calculator/
- Route: `app/tools/break-even-acos-calculator/` (`page.tsx` + `Calculator.tsx`)
- CSS prefix: `.tba-*` (block immediately before `/* Footer */` in `app/globals.css`)
- Mirror: Tools 18 eCommerce Profit Margin Calculator (`.tpm-*`), with the
  live-proven deviations listed under "Deviations from `.tpm-*`" below.
- Control: `live-tool-break-even-acos-calculator.html` (337,784 bytes, fetched
  2026-12-09), `post-2048.css` (85,674 bytes), inline `dz-site-fixes` style,
  all 29 linked LiteSpeed CSS files in `css/`. Walkthrough audited live
  2026-12-09 05:58–06:07 PST at 1366px.
- Verdict: walkthrough strings vs served HTML — TOTAL 54 IN 41 OUT 13
  (`verdict.py`). All 13 OUT are walkthrough variants/wrong claims; the
  build uses control throughout.
- Metadata: title "Break-Even ACoS Calculator for Amazon | Free";
  description (JSON-LD Article) "Find your Amazon break-even ACoS after
  referral fees, FBA and returns, and what it means for a TACoS target.
  Free, no email, formula printed on the page."; canonical
  `/tools/break-even-acos-calculator/`; keywords "break even acos calculator,
  amazon acos calculator, acos calculator"; datePublished 2026-09-12.

## Walkthrough claims proven FALSE in control (built from control)

- FAQ/Next eyebrows + H2s are CENTRE, not left. FAQ H2 "Break-even ACoS
  FAQs" centre 44px; Next H2 "Related tools and reading" centre 44px.
- "All guides" → `/guides/`, not `/resources/guides/` (0× in control).
- Final CTA panel is the GRADIENT (`linear-gradient(125deg,#0B5BF4 0%,
  #0A44C4 100%)`, radius 28px), not solid blue. Buttons: "Request the Free
  Audit" → `/ecommerce-audit/`; "Amazon Management" → `/amazon-agency/`
  (not "Book a Strategy Call").
- Header CTA is Calendly `/30min` (shared Header, untouched); the
  walkthrough's `/free-strategy-call/` is 0× in control.
- Footer is LONG ("grow revenue across Shopify, Amazon, WooCommerce,
  Walmart, TikTok Shop, eBay and Etsy" 1×; "grow profitably" 0×). The
  walkthrough's SHORT intro is absent.
- "desktop" appears exactly once in the whole served HTML, inside the
  header JSON settings blob (`"sticky_on":["desktop","tablet","mobile"]`) —
  not page content; not reproduced.
- Keyboard hint is the n-accordion aria-label only, not visible text
  (known FaqAccordion gap, same as Tools 03/07–18).
- Reading has only 2 paragraphs in control. The walkthrough's third
  paragraph ("It comes out before advertising does. Using a storefront
  gross margin will give a figure that looks generous…") is absent/variant.
  Reading P2 control version differs from the walkthrough ("TACoS measures
  the same spend against everything you sold, so it falls as organic rank
  improves even when campaign efficiency has not changed — which is why it
  is the better number to steer a whole account by.").
- All 4 Wrong-card bodies differ from the walkthrough (control versions in
  `control-text.txt`). Wrong grid is 3-col (`repeat(3,1fr)`, gap 22px),
  not the walkthrough's unclear "4 columns".
- Cross-link paragraph: the walkthrough's truncated "If Amazon FBA profit
  calculator builds it from the fee preview." is WRONG. Control: "If you
  need the contribution figure this calculator asks for, the Amazon FBA
  profit calculator builds it from the fee preview." — complete sentence.
- FAQ Q2, Q3, Q5 answers differ from the walkthrough (JSON-LD canonical;
  Q1, Q4, Q6 match). Q6 has a link in the accordion DOM to
  `/tools/break-even-roas-calculator/`.
- Calculator layout is a single auto-fit grid
  (`repeat(auto-fit,minmax(210px,1fr))`, gap 16px), not "first five in a
  5-column row + organic on a second row".
- Second functional case: 60/20/12%/4/10%/50% → 43.2% / 32.4% / $26 /
  $11 / 21.6%. The brief's shorthand "50/20/15%/6/5%/50%" does NOT
  reproduce $26 (it gives $16); the walkthrough's 60/20/12/4/10/50 values
  do. Built and tested with the walkthrough values.

## Control-proven facts

### Hero (left)
- Breadcrumb: Home (`/`) › Resources (`/resources/`) › Tools (`/tools/`) ›
  "Break-even ACoS" (plain). 13.5px/1.6 `#6B7280`.
- Pills: "Calculator" → `/tools/`; "Marketplace" → `/amazon-agency/`.
  Pill text 12.5px/700/0.4px `#0A4ED4`, bg `#EFF4FD`, border `#E6EBF3`,
  radius 999px, padding 6px 13px.
- H1 "Break-Even ACoS Calculator", left, 45px/800/1.12/-1.5px (35px ≤1024,
  28px ≤767).
- Intro (verbatim): "Break-even ACoS is not a rule of thumb, it is your
  contribution margin. Enter your price, cost, referral fee and fulfilment
  and this returns the advertising cost of sale at which a campaign stops
  making money — plus what that implies for a total ACoS target across the
  account." 19px/1.7 `#5D6675`, max-width 800px, left.
- Stat strip: INPUTS Six / RUNS IN Your browser / EMAIL REQUIRED No /
  FORMULA Printed below. Labels 11.5px/800/1.1px `#6B7280`, values
  15.5px/700 `#1B2437`, strip bg `#FFF`, border `#E6EBF3`, radius 16px,
  padding 18px 22px, stat cols 22%.
- Buttons: "Go to the calculator" → `#ta-calc` (fa-percent icon, primary
  bg `#0B5BF4`, 16px/700, padding 17px 28px, radius 12px, shadow
  `0 10px 26px -6px rgb(11 91 244 /.42)`); "All tools" → `/tools/`
  (fa-arrow-right after, outline bg `#FFF`, border 2px `#D9E1EE`, 16px,
  padding 17px 28px, radius 12px).
- Hero padding 40/70 desktop, 72/72 at ≤1024, 56/56 at ≤767; bg `#F7F9FC`.
- Hero image below text, full-width: `acos-hero.jpg`, alt "Laptop showing
  an advertising analytics dashboard used to manage Amazon ACoS"; image
  widget `5e50900` max-width 860px (`!important`, inline dz-site-fixes),
  img width 100%, aspect-ratio 16/9, object-fit cover, radius 18px,
  shadow; at ≤767 aspect 4/3.
- Caption (verbatim, centred, 13px/1.5 `#6B7280`): "On Amazon the fees
  come out before advertising does, which is why a storefront margin
  figure will mislead you here."

### Calculator (anchor `#ta-calc`)
- Eyebrow pill "The calculator" (fa-layer-group), centred; H2 "What ACoS
  can you actually afford?", centre, 44px/800/1.15/-1px (36px ≤1024,
  30px ≤767); intro (verbatim, centre, 17px/1.7 `#5D6675`): "Six inputs,
  all of which you can read off a settlement report. Everything updates
  as you type." Section 100/100.
- Inputs (DOM order, live ids/defaults/steps): Selling price `ta_pr` 40
  step 1 `$` pre, helper "The price the customer pays, excluding tax.";
  Landed cost of goods `ta_cg` 14 step 0.5 `$` pre, helper "Unit cost
  including duty and inbound freight to the fulfilment centre."; Referral
  fee `ta_rf` 15 step 0.5 max 100 `%` sfx, helper "Category referral fee.
  Fifteen per cent covers most categories."; Fulfilment fee per unit
  `ta_fb` 5.5 step 0.25 `$` pre, helper "FBA pick, pack and weight
  handling, or your own cost if you fulfil."; Return rate `ta_rt` 6 step
  0.5 max 100 `%` sfx, helper "As a share of units shipped. Include the
  fees you do not get back."; Organic share of sales `ta_org` 60 step 1
  max 100 `%` sfx, helper "Sales not attributed to ads. Used for the
  TACoS figure only."
- Live `.dzc` CSS (inline in served HTML, ported 1:1): card white, border
  `#E6EBF3`, radius 20px, padding 30px, shadow
  `0 18px 44px -18px rgb(9 19 37 /.16)`; grid
  `repeat(auto-fit,minmax(210px,1fr))`, gap 16px; label 14px/700
  `#091325`; hint 12.5px `#6B7280`; input 16px `#091325`, border
  `#D9E1EE`, radius 10px, padding 12px 14px; `pre` padding-left 28px;
  `sfx` padding-right 36px; outputs grid
  `repeat(auto-fit,minmax(168px,1fr))`, gap 1px, bg `#E6EBF3`, border
  `#E6EBF3`, radius 14px; `.dzc-o` bg `#F7F9FC`, padding 18px; `.key` bg
  `#EFF4FD`; value 29px/800/-1px blue `#0B5BF4`; `.key b` 35px; `.warn b`
  `#B45309`; `.good b` `#0D9668`; label `.lb` 13px/700 `#1B2437`; sub
  `.sb` 12.5px `#6B7280`; formula note 14px/1.7 `#6B7280`, `strong`
  `#1B2437`; at ≤600px card padding 20px, values 26px, key 30px.
- Five outputs (DOM order): Break-even ACoS (`ta_out_be`, key tile)
  "Above this, the ad spend exceeds what the sale earns"; Target for 25%
  profit (`ta_out_t25`) "Leaving a quarter of contribution as profit";
  Contribution per unit (`ta_out_contrib`) "After fees, cost and returns,
  before advertising"; Amazon fees per unit (`ta_out_fee`) "Referral plus
  fulfilment"; Equivalent break-even TACoS (`ta_out_tacos`) "Across total
  sales at your organic share".
- Formula note (verbatim, with `<em>all</em>`): "Formula: contribution =
  (price − cost − referral fee − fulfilment) × (1 − return rate).
  Break-even ACoS = contribution ÷ price. Break-even TACoS = break-even
  ACoS × (1 − organic share), because TACoS measures ad spend against
  *all* sales rather than only attributed ones." No calculate button; live
  update on typing.
- Script (live, ported 1:1): `fee=pr*(rf/100)`;
  `contrib=(pr-cg-fee-fb)*(1-(rt/100))`; `be=pr>0?(contrib/pr)*100:0`;
  `t25=be*0.75`; `share=org>100?100:org`; `tacos=be*(1-(share/100))`;
  `ta_out_be` = contrib>0? `pct(be)` : `"loss at $0 ads"`;
  `ta_out_contrib` = `money(contrib)`; `ta_out_fee` = `money(fee+fb)`;
  `ta_out_t25` = contrib>0? `pct(t25)` : `"n/a"`; `ta_out_tacos` =
  contrib>0? `pct(tacos)` : `"n/a"`; `money()` = USD currency, no
  decimals, "—" when not finite; `pct()` = `toFixed(1)+"%"`, "—" when not
  finite. Key-tile logic: the be tile's parent className is set to
  `"dzc-o key"` + (`" warn"` iff contrib<=0) — it replaces the whole
  className. No other tile ever gets good/warn; no green anywhere.
- Functional cases (func_test.py 17/17): defaults 34.1% / 25.6% / $14 /
  $12 / 13.6%; price-only 40→50 → 43.2% / 32.4% / $22 / $13 / 17.3%;
  second case 60/20/12%/4/10%/50% → 43.2% / 32.4% / $26 / $11 / 21.6%;
  price 0/empty with second-case other inputs → "loss at $0 ads" / "n/a" /
  −$22 / $4 / "n/a", no dashes, only the break-even tile text turns amber
  (#B45309). (Browser renders "-$22" with a hyphen-minus; the
  walkthrough's "−$22" is the same value.)

### Reading it
- Eyebrow pill "Reading it" (fa-book-open), centred; H2 "Break-even ACoS
  is your contribution margin", centre, 44px; intro (verbatim, centre,
  17px): "Not a benchmark, not a category average, and not the number
  your competitor quoted at a conference."
- Split: flex row, space-between, gap 48px, align center; text col 52%,
  image col 43%. Header-to-content gap 46px (see deviations).
- P1 (verbatim): "The two figures are the same thing expressed
  differently. If a unit leaves you 32% of the selling price after cost,
  referral fee, fulfilment and returns, then 32% is exactly the ACoS at
  which advertising consumes all of it. There is no industry answer to
  what ACoS you should target, because the answer is a property of your
  product and your fee structure."
- P2 (verbatim, control): "The TACoS figure matters more than most sellers
  treat it. ACoS only counts sales the ads claimed. TACoS measures the
  same spend against everything you sold, so it falls as organic rank
  improves even when campaign efficiency has not changed — which is why
  it is the better number to steer a whole account by."
- Paragraphs 17px/1.78 `#5D6675`, gap 18px.
- Checklist (3 items, verbatim, 16px/1.6 `#5D6675`, green check 19px
  `#0D9668`, gap 13px): "Run it per ASIN, not once for the catalogue" /
  "Launch periods deliberately run above break-even to buy rank" /
  "A falling TACoS with flat ACoS means organic is doing more work".
- Image: `acos-figure.jpg`, alt "Seller packing marketplace orders beside
  a laptop showing account performance", radius 18px, shadow
  `0 16px 40px -14px rgb(9 19 37 / .2)`, aspect 4/3 desktop, 16/10 ≤767.

### Getting it wrong
- Eyebrow pill "Getting it wrong" (fa-layer-group), centred; H2 "Four
  ways sellers miscalculate this", centre, 44px; intro (verbatim, centre,
  17px): "Each of these makes the affordable ACoS look higher than it is."
- Grid 3-col (`repeat(3,1fr)`, gap 22px; 2-col ≤1024, 1-col ≤767). Cards:
  bg `#FFF`, border `#E6EBF3`, radius 22px, padding 26px 24px 28px, gap
  12px; icon tiles framed → solid `#0B5BF4`, 20px, padding 13px, radius
  13px; card H3 19px/800/1.28/-0.4px `#091325`, left; card body 15.5px/1.7
  `#5D6675`, left.
- Card icons (control-verified): fa-receipt (Forgetting the referral fee),
  fa-box-open (Underestimating fulfilment), fa-rotate-left (Treating
  returns as free), fa-chart-line (Judging launches on ACoS).
- Card bodies (control, verbatim — all differ from the walkthrough):
  card 1 "Forgetting the referral fee" — "It comes out before advertising
  does. Using a storefront gross margin on an Amazon calculation typically
  overstates affordable ACoS by fifteen points."; card 2 "Underestimating
  fulfilment" — "Weight handling, oversize bands and storage all sit on
  top of the pick and pack fee. Read it from a settlement report rather
  than the fee estimator."; card 3 "Treating returns as free" — "On a
  returned unit you lose the fulfilment fee and frequently the unit
  itself. A six per cent return rate is not a six per cent problem.";
  card 4 "Judging launches on ACoS" — "A launch buys rank and is expected
  to run above break-even for a period. Killing it on ACoS at week three
  is how sellers pay for the expensive part and then skip the payoff."
- Cross-link paragraph (control, verbatim, 15px/1.7 `#6B7280`, centred):
  "What ACoS and TACoS each measure, and when to use which, is set out on
  our ACoS definition. The Amazon TACoS calculator works out the
  account-wide version of the same measure, against total sales rather
  than ad sales. If you need the contribution figure this calculator asks
  for, the Amazon FBA profit calculator builds it from the fee preview."
  Links: `/resources/glossary/acos/`,
  `/tools/amazon-tacos-calculator/`,
  `/tools/amazon-fba-profit-calculator/`.

### FAQ
- Eyebrow pill "Questions" (fa-circle-question), centred; H2 "Break-even
  ACoS FAQs", centre, 44px. No lead. 6 questions, all collapsed initially,
  single-open.
- FAQ answers from JSON-LD (canonical); Q2, Q3, Q5 differ from the
  walkthrough (full JSON-LD FAQ is in the served HTML; Q1, Q4, Q6 match).
  Q6 has a link in the accordion DOM to
  `/tools/break-even-roas-calculator/` ("break-even ROAS calculator"
  anchor text; JSON-LD text has no link).
- FAQ widget width rule (inline dz-site-fixes style):
  `.elementor-widget-n-accordion,.elementor-widget-nested-accordion{
  width:70%!important;max-width:880px!important;margin-left:auto!important;
  margin-right:auto!important}`, 88% at ≤1024, 100% at ≤640; answers
  `p{font-size:15.5px!important;line-height:1.72!important;
  max-width:70ch!important}`; title 17px/700 `#091325`, padding 22px 26px,
  item radius 16px, border `#E6EBF3`, icon 15px, rotate 45deg when open
  with bg `#0B5BF4`. Keyboard hint is the aria-label only (known gap).

### Next ("Related tools and reading")
- Eyebrow pill "Next" (fa-forward), centred; H2 "Related tools and
  reading", centre, 44px. No lead. Grid `repeat(3,1fr)`, gap 24px.
- Cards: bg `#FFF`, border `#E6EBF3`, radius 22px, padding 18px top /
  24px bottom / 18px sides, gap 10px; image radius 12px, aspect 16/10,
  object-fit cover; kicker 12px/800/1px `#0B5BF4`, left, uppercase; title
  18px/800/1.35/-0.4px `#091325`, left; body 14.5px/1.6 `#5D6675`, left.
- Card 1: DEFINITION, "What is ACoS?", body "The formula, ACoS against
  TACoS, and why break-even equals contribution margin.", link
  `/resources/glossary/acos/`, image `mena-channel-growth.jpg` alt
  "Analytics workspace showing eCommerce performance charts" (reuse
  `tro-analytics.webp`).
- Card 2: CHECKLIST, "Amazon listing checklist", body "Thirty-eight
  checks across catalogue data, copy, imagery, keywords and conversion.",
  link `/resources/checklists/amazon-listing-checklist/`, image
  `chk-seo-card.jpg` alt "Printed analytics sheets and a laptop used for
  an eCommerce SEO review" (NEW `tba-checklist.webp`).
- Card 3: CASE STUDY, "Vac & Vacuums on Amazon", body "Buy-box share up
  44% and returns down 17%, after one catalogue problem was found behind
  both.", link `/vac-vacuums-amazon-marketplace-europe/`, image
  `acos-figure.jpg` (reuse of the Reading image `tba-read.webp`).
- "All guides" button → `/guides/` (fa-arrow-right after), outline 16px,
  padding 17px 28px, border 2px `#D9E1EE`.

### Final CTA
- Outer section 90/100; inner panel is a GRADIENT —
  `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28px, padding
  72px, align-items center. H2 "Spending above break-even without meaning
  to?", centre, 44px, white. Body (verbatim, centre, 17px/1.7 `#CFE0FE`,
  max-width 640px): "It is the most common thing we find on marketplace
  accounts, and it rarely shows up in the campaign report. The free audit
  covers account health, catalogue and pricing policy in five working
  days."
- Buttons: "Request the Free Audit" → `/ecommerce-audit/`
  (fa-calendar-days, white bg, color `#0B5BF4`, 16px, padding 17px 28px,
  radius 12px); "Amazon Management" → `/amazon-agency/` (fa-arrow-right
  after, transparent, border 2px `rgb(255 255 255 /.42)`, white text,
  16px, padding 17px 28px, radius 12px).
- CTA section uses the inner-`.container` pattern (section does NOT carry
  `container` itself — the gradient rule is a descendant selector). The
  ≤767 override is descendant form (`.tba-page.final-cta-blue .container`
  — never the compound `.tba-page.final-cta-blue.container`).

## Eyebrow icons (control-verified)
- Calculator: fa-layer-group; Reading: fa-book-open; Wrong:
  fa-layer-group; Questions: fa-circle-question; Next: fa-forward.
- Hero primary button icon: fa-percent. "All tools" / "Amazon Management"
  / "All guides": fa-arrow-right (after text). CTA white: fa-calendar-days.

## Images (5)
- Hero `acos-hero.jpg` → REUSE `tpm-acos.webp` (Tools 18 Next card 2
  stand-in; file viewed and confirmed: laptop on a desk showing an
  advertising analytics dashboard, blue/white charts; 1920×1200).
- Reading `acos-figure.jpg` → NEW `tba-read.webp` (1792×1344; viewed:
  person packing a cardboard marketplace order on a wooden table beside
  a laptop showing account performance charts, tape roll visible);
  reused as Next card 3.
- Next 1 `mena-channel-growth.jpg` → REUSE `tro-analytics.webp` (viewed
  and confirmed: analytics workspace with eCommerce performance charts
  on a large monitor; 1792×1344).
- Next 2 `chk-seo-card.jpg` → NEW `tba-checklist.webp` (1792×1344;
  viewed: printed analytics sheets and a laptop on a desk).
- Next 3 → reuse `tba-read.webp`.
- No dead `media-generation-*.json` sidecars left in `public/images/`.

## Deviations from `.tpm-*` (all live-proven on this page)
- Hero intro 19px / max-width 800px (`.tpm-*` 17px/760px — Tools 18 live
  intro was also 19px, so this is a family error, not a per-page
  difference).
- Wrong-card body 15.5px (`.tpm-*` 15px — Tools 18 live also 15.5px).
- Next-card padding 18px 18px 24px and image radius 12px (`.tpm-*`
  18px 24px / 14px); card uses flex column gap 10px (live) instead of
  child margins.
- Hero buttons and CTA buttons 16px, padding 17px 28px (`.tpm-*` 15.5px /
  12px 22px hero, 13px 24px CTA); hero primary shadow
  `0 10px 26px -6px rgb(11 91 244 /.42)`.
- CTA body color `#CFE0FE`, max-width 640px (`.tpm-*` lead `#dbe7ff`,
  max-width 720px).
- Breadcrumb 13.5px/1.6 (`.tpm-*` 14px); caption 13px/1.5 (`.tpm-*`
  13px/1.6).
- Cross-link paragraph 15px/1.7, no max-width (`.tpm-*` 16.5px/1.75,
  max-width 820px).
- Hero pill text 12.5px/700/0.4px `#0A4ED4`, pill padding 6px 13px,
  border `#E6EBF3` (`.tpm-hero-pill` 13px `#0b5bf4`, 6px 14px, border
  `#dce8fe`).
- Section-head gap 46px (`.tba-head` margin-bottom 46px) — all five live
  header containers carry `padding-bottom:46px` (`.tpm-*` 32px).
- Reading paragraphs 17px/1.78 (`.tpm-*` 1.75); split `align-items:
  center` (live) vs `.tpm-*` flex-start.
- Checklist 16px/1.6 `#5D6675`, not bold, gap 13px (`.tpm-*` 15.5px/600/
  `#1b2437`, gap 12px).
- Eyebrow icon 16px (`.tpm-*` 14px).
- Hero padding 72/72 at ≤1024 and 56/56 at ≤767 (live; `.tpm-*` has no
  such media rules — family gap).
- Everything else mirrors `.tpm-*` 1:1, including hero padding 40/70,
  hero-img 860px cap + 16/9 (live-proven via the inline style), Reading
  split 52%/43% gap 48px with Reading image 4/3, Wrong grid 3-col gap
  22px, cards radius 22, FAQ descendant selector, CTA ≤767 descendant
  override, and the ≤600px calculator rules.

## Verification (local, `npm run build` exit 0)
- `verify.py`: 50 passed, 0 failed — copy 92/92, links 13/13 exact, FAQ
  open-each 6/6 + single-open + list 806.4px @1440, images 5/5
  naturalWidth after full scroll, overflow 0 @1440/@390, H1 45px left /
  28px @390, H2s 44px centre, eyebrows pill #EFF4FD 999px #0B5BF4 14px,
  CTA gradient + radius 28px + white H2 + lead #CFE0FE/640px, calculator
  computed styles (card 1px/20px/30px/shadow, grid, input 1px/10px/12px/
  pl28/16px, key tile #EFF4FD, plain tiles #F7F9FC, key value 35px blue,
  plain values 29px blue), defaults 34.1% / 25.6% / $14 / $12 / 13.6%,
  section padding 100/100 + CTA 90/100 @1440, literal `\u2014`/`\u2019`
  count 0 in built HTML.
- `func_test.py`: ALL PASSED (17/17).
- `verdict.py`: TOTAL 54 IN 41 OUT 13.

## Known gaps
- `FaqAccordion` aria-label gap remains (keyboard hint is the aria-label
  only, not visible text).
- FAQ answers have no `<p>` wrapper, so the 70ch rule does not apply
  (same as LTV/Tools 17–18).
- New images are matching stand-ins with small invented on-screen text
  (dashboard digits in `tba-read.webp`, sheet text in
  `tba-checklist.webp`); `tpm-acos.webp` and `tro-analytics.webp` reuses
  likewise carry small invented on-screen text.
