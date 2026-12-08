# Tool — LTV Calculator (Tools 10) — extraction note

Source: https://dazzlecommerce.com/tools/ltv-calculator/ — live served HTML
fetched fresh 2026-12-08 16:07 UTC (341,817 bytes; byte-identical to the
15:08 fetch). Walkthrough: `~/workspace/tool-ltv-calculator/walkthrough-report.md`.
Full control copy: `~/workspace/tool-ltv-calculator/control-copy.txt`.
Live CSS: `~/workspace/tool-ltv-calculator/css/post-2183.css`.
Live images: `~/workspace/tool-ltv-calculator/live-images/`.

## Verdict: WHOLESALE variant (93rd)

The walkthrough is largely a variant. Built from control-copy, not from the
walkthrough's wording. Variant strings are listed at the end of
control-copy.txt and checked in `verdict.py`.

## Page facts (control-proven)

- Title: "LTV Calculator: Cohort & Retention Curve | Free". Meta description:
  "Project lifetime value from your repeat purchase rate instead of an
  assumed lifespan. LTV at any horizon, how much lands early, and the LTV
  to CAC ratio." Twitter "Time to read / Less than a minute".
- Hero (section id `lv-hero`, bg #F7F9FC, padding 40px 0 70px desktop,
  72/72 ≤1024, 56/56 ≤767): breadcrumb Home › Resources › Tools › plain
  `<span>LTV</span>` — NO Calculator link in the breadcrumb (the walkthrough's
  split crumb is a variant). TWO hero pills (pale #EFF4FD, border #E6EBF3,
  radius 999px, padding 6px 13px, 12.5px/700, #0A4ED4): "Calculator" →
  `/tools/`, "Retention" → `/email-retention-marketing/`. H1 LEFT 45px/800/
  -1.5px (steps 35/28): "Cohort LTV Calculator". Hero intro is TWO sentences
  (walkthrough's one-sentence version is a variant): "Most lifetime value
  models ask you to pick a customer lifespan, and almost nobody has measured
  one. This works the other way round: give it the share of customers who
  order again, and it derives the expected number of orders from the
  retention curve itself — then shows how much of that value actually lands
  inside a horizon you can finance." Stat strip (white card, border #E6EBF3,
  radius 16px, padding 18px 22px): INPUTS Six / RUNS IN Your browser /
  EMAIL REQUIRED No / FORMULA Printed below. Buttons (12px-radius
  rectangles): "Go to the calculator" → `#lv-calc` (blue, fa-calculator),
  "All tools" → `/tools/` (white, 2px #D9E1EE border, fa-arrow-right).
  Hero image BELOW buttons, max-width 860px centred, radius 18px, shadow,
  aspect 16/9 (4/3 ≤767): `lv-hero-1024x640.jpg`, alt "Returning customer
  shopping online at home, the repeat purchase a retention curve is built
  from" — viewed file: smiling blonde woman in red top, sunglasses on her
  head, sitting behind a laptop at a wooden table holding a credit card,
  surrounded by paper shopping bags (burgundy, yellow, blue, grey) against
  a light grey wall. Caption (centred, 13px, #6B7280): "Lifetime value you
  collect in year four is a forecast. Lifetime value you collect in year one
  is cash."
- Calculator (anchor `#lv-calc`, NOT `#ltv-calc`; section padding 100px):
  eyebrow "The calculator" centred pill (fa-layer-group); H2 CENTRED 44px:
  "Lifetime value from a retention curve, not a guess"; intro (control):
  "The one input that matters is the repeat rate — the share of customers
  who place another order in the next period. Everything else follows from
  it." Six number inputs, no dropdowns, no buttons, fully live: AOV `lv_aov`
  $70 step 1 min 0 prefix $ ("Revenue divided by orders, before tax and
  shipping."); margin `lv_margin` 40% step 1 min 0 max 100 suffix %
  ("After cost of goods, fees, pick and pack and delivery. Not gross
  margin."); repeat rate `lv_rate` 55% step 1 min 0 max 99 suffix % ("Of the
  customers who ordered this period, the share who order again next
  period."); period `lv_period` 3 mo step 1 min 0.5 suffix mo ("Months
  between typical repeat orders. Use your median gap, not the average.");
  horizon `lv_horizon` 12 mo step 3 min 0 suffix mo ("How far ahead you are
  willing to count value. Twelve months is the usual finance answer."); CAC
  `lv_cac` $24 step 1 min 0 prefix $ ("What it costs to acquire one new
  customer, blended across channels."). Outputs in order: LTV inside your
  horizon (`lv_out_ltv`, key tile, "Contribution you can expect to collect
  by then."); Expected orders by then (`lv_out_orders`, "Including the first
  one. Derived from the repeat rate."); LTV if the curve runs out
  (`lv_out_full`, "The whole geometric series, however long it takes.");
  Share collected in the horizon (`lv_out_share`, "How much of the full
  figure lands inside it."); LTV to CAC in the horizon (`lv_out_ratio`,
  "Green at 3:1 or better, amber below 1:1."); Half the value is in by
  (`lv_out_half`, "Months until half of lifetime contribution has
  arrived."). Defaults (70/40%/55%/3/12/$24): $57 / 2.02 / $62 / 90.8% /
  2.36:1 / 3.5 mo. Second case (100/50%/40%/2/24/$30): $83 / 1.67 / $83 /
  100.0% / 2.78:1 / 1.5 mo. AOV empty/0 (other inputs at second-case
  values): LTV inside $0, Expected orders 1.67 unchanged, LTV runs out $0,
  Share collected "—", LTV:CAC 0.00:1, Half value 1.5 mo unchanged; no error
  message. Tile classes (live script): LTV tile key + warn iff ratio finite
  and <1; ratio tile good iff ratio ≥3, warn iff ratio <1, else plain (the
  1:1–3:1 band incl. default 2.36:1 gets NO class); share tile good iff
  share ≥80, warn iff share <50, else plain — at defaults share 90.8% is
  GOOD (green), ratio plain. Rendering (live inline `.dzc-*` CSS, mirrored
  in `.tlv-*`): good/warn change ONLY the value colour (good #0D9668, warn
  #B45309); the tile background stays #F7F9FC. Non-key values are 29px blue
  (#0B5BF4), key value 35px blue; tiles are #F7F9FC with 18px padding; the
  key tile bg is #EFF4FD. (An earlier draft of this note assumed a green
  tile background for good tiles — live has none.) Live script logic: `g()` parseFloat→0 if not
  finite; `money()` toLocaleString USD no decimals, "—" when not finite;
  `cm=aov*mg/100; ok=(rr>=0&&rr<1&&pl>0); n=pl>0?hz/pl:NaN;
  ordersH=(ok&&isFinite(n)&&n>=0)?(1-rr^n)/(1-rr):NaN;
  ordersInf=ok?1/(1-rr):NaN; ltvH=cm*ordersH; ltvInf=cm*ordersInf;
  share=ltvH/ltvInf*100 (only if ltvInf>0); ratio=ltvH/cac (only if cac>0);
  half=log(0.5)/log(rr)*pl`. Formula callout (one paragraph, built verbatim
  incl. grammar defect "Half the value is in by solves log(0.5) ÷ log(r)…",
  with `<em>r</em>`/`<em>n</em>`, `r<sup>n</sup>`, `<strong>Half the value
  is in by</strong>`, link "customer lifetime value calculator" →
  `/tools/customer-lifetime-value-calculator/`): "With a repeat rate r per
  period, the expected number of orders after n periods is (1 − r^n) ÷
  (1 − r), and over an unlimited horizon it is simply 1 ÷ (1 − r). Multiply
  by contribution per order and you have lifetime value without ever
  assuming a lifespan. Half the value is in by solves log(0.5) ÷ log(r) for
  the number of periods. This is a constant-rate model: it assumes the share
  who reorder stays the same period to period, which is close enough for
  planning but slightly pessimistic in the tail, because customers who have
  already reordered several times tend to keep going. No discount rate is
  applied here — the customer lifetime value calculator handles present value
  if you need it."
- Reading it (SPLIT layout: text 52% left, image 43% right, gap 48px —
  walkthrough's "image BELOW the text" is FALSE): eyebrow "Reading it"
  centred pill (fa-book-open); H2 CENTRED: "The repeat rate does almost
  all the work"; intro centred: "Small changes in one input move the answer
  more than everything else combined." P1 (control): "Expected orders is one
  divided by one minus the repeat rate, and that curve is steep. At a 40%
  repeat rate a customer places 1.67 orders. At 55% it is 2.22. At 70% it is
  3.33, and at 80% it is five. Which means a ten point improvement in repeat
  purchasing is worth more than almost any change you can make to average
  order value — and it is the single number most stores have never measured
  properly." P2 (control — "fifty-six dollars" IS in control; a live
  inconsistency vs the tool's $57, built verbatim): "The horizon tile is the
  one finance cares about. A lifetime value of sixty-two dollars is only
  useful if you can wait for it; if you are funding acquisition from cash
  flow, what matters is the fifty-six dollars that arrives inside twelve
  months. When the share collected drops below half, the model is telling
  you that most of the value you are counting on sits beyond any period you
  can reasonably plan or borrow against." Checklist (green fa-circle-check,
  19px): "Measure the repeat rate from a real cohort, not from all customers
  at once" / "Use the median gap between orders as the period, not the
  mean" / "Run it per acquisition channel — the cheapest channel often
  repeats worst". Image right, radius 18px, shadow, aspect 4/3 (16/10 ≤767):
  `lv-read-1024x658.jpg`, alt "Line chart on a laptop screen showing a
  cohort retention curve flattening over time" — viewed file: laptop on a
  white desk showing a light-blue line chart with several coloured lines, a
  hand on the keyboard, blurred office background.
- Getting it wrong (grid 3 cols, gap 22px; cards radius 22px, icon tiles
  46px solid #0B5BF4): eyebrow "Getting it wrong" centred pill
  (fa-layer-group); H2 CENTRED: "Four ways a retention curve gets
  mismeasured"; intro centred: "The model is only as good as the repeat
  rate, and the repeat rate is easy to calculate wrongly." Card 1
  (fa-users-line) "Measuring across all customers at once" — "Customers
  acquired last week have not had time to reorder, so including them drags
  the rate down. Take one cohort, give it a full period, and measure only
  that cohort." Card 2 (fa-clock) "Picking the period from the average gap"
  — "A handful of customers who reorder after two years pull the mean well
  past anything typical. The median gap between first and second order is
  the number that belongs in the period field." Card 3 (fa-chart-line)
  "Assuming the rate stays flat forever" — "It does not. The share who
  reorder rises with each repeat, because people who have bought four times
  are far likelier to buy a fifth. A constant rate is a safe planning
  assumption and a pessimistic one." Card 4 (fa-money-bill-trend-up)
  "Counting revenue instead of contribution" — "Lifetime revenue is not
  lifetime value. Only the contribution belongs to you, and on a 40% margin
  the difference between the two is a factor of two and a half." Closing
  (centred, link "retention and email guide" → `/guides/customer-retention/`):
  "Our retention and email guide covers building cohort tables and reading a
  retention curve, which is where the repeat rate in this calculator should
  come from."
- FAQ (n-accordion, single-open, all collapsed; aria-label is the "keyboard
  hint", not visible text): eyebrow "Questions" centred pill
  (fa-circle-question); H2 CENTRED: "LTV FAQs"; intro centred: "The
  questions this calculator usually raises." All 6 Q&As match the walkthrough
  plain text AND JSON-LD; Q1 and Q4 answers contain inline links "customer
  lifetime value calculator" → `/tools/customer-lifetime-value-calculator/`
  (walkthrough's quoted answers don't show them). Q1 "What is the difference
  between this and your customer lifetime value calculator?" / Q2 "What is a
  good repeat rate?" / Q3 "Why does a small change in repeat rate move LTV so
  much?" / Q4 "Should I discount future value?" / Q5 "How does this compare
  to a predictive LTV model?" / Q6 "Can I use it for a subscription
  business?" (full answers in control-copy.txt).
- Next (grid 3 cols, gap 24px; card images radius 12px, aspect 16/10):
  eyebrow "Next" IS a pill chip (proven in LiteSpeed CSS: parent container
  `6c13707` bg #EFF4FD, border #DCE8FE, radius 999px, padding 7px 18px 7px
  15px, align-self center — walkthrough's "NOT a pill chip" is FALSE; icon
  fa-forward); H2 CENTRED: "Related tools and reading"; NO intro. Card 1:
  CALCULATOR "Customer lifetime value calculator" →
  `/tools/customer-lifetime-value-calculator/` — "The finance-grade version:
  lifespan and frequency in, present value and payback months out." — image
  `tv-hero-1024x577.jpg` (live "tv-" prefix looks like a typo, built
  as-is), alt "Desk with a calculator and planning documents, modelling what
  a customer is worth over time" — viewed: overhead flat-lay of a white
  desk, white calculator showing 0, "Monthly Budget" papers with a donut
  chart, pastel pens. Card 2: CALCULATOR "Customer acquisition cost
  calculator" → `/tools/customer-acquisition-cost-calculator/` — "The other
  side of the ratio: blended and paid CAC, and the break-even your margin
  supports." — image `tc-hero-1024x640.jpg`, alt "Working through
  acquisition cost figures on paper with a calculator and pen" — viewed:
  close-up of a hand with a gold pen pointing at printed acquisition-cost
  figures on a wooden desk, grey calculator with red buttons bottom-left,
  black laptop right. Card 3: GUIDE "Retention and email guide" →
  `/guides/customer-retention/` — "Cohort tables, flows and campaign cadence
  — how to move the repeat rate this calculator runs on." — image
  `ret-hero-1024x640.jpg`, alt "Store owner packing repeat customer orders
  beside a laptop in a small eCommerce workspace" — viewed: blonde woman in
  a beige shirt packing small cardboard boxes at a wooden desk, laptop
  beside her, shipping boxes stacked behind, a black high-top sneaker on a
  box. "All guides" → `/guides/`.
- Final CTA (section 90/100; inner container `7dc4905`:
  `background_background:"gradient"`, radius 28px, padding 72px 56px,
  align-items center): H2 CENTRED white 44px: "Using a repeat rate nobody
  has measured?"; body centred #CFE0FE (control): "Most stores are. The free
  audit builds the cohort table from your own order history and tells you
  what the curve actually looks like, by channel and by first product
  bought." Buttons: "Request the Free Audit" → `/ecommerce-audit/` (white,
  fa-calendar-days); "Book a Strategy Call" → `/book-a-strategy-call/`
  (transparent ghost, 2px white border) — walkthrough's
  `/free-ecommerce-audit/` and `/contact/book-a-strategy-call/` are both
  FALSE (0× in control).
- Header CTA: Calendly 1× in served HTML — Header untouched. Footer intro:
  LONG version in control ("grow revenue across Shopify, Amazon, WooCommerce,
  Walmart, TikTok Shop, eBay and Etsy.") — shared Footer stands; walkthrough's
  SHORT variant is false.

## CSS proven (post-2183)

H1 left 45px; all section H2s center 44px/800/-1px (steps 36/30); CTA H2
center white; all 5 eyebrows are icon-list widgets in pill-chip parent
containers (bg #EFF4FD, border #DCE8FE, radius 999px, padding 7px 18px 7px
15px, margin-bottom 6px, justify-content center, align-self center); hero
pills bg #EFF4FD, border #E6EBF3, radius 999px, padding 6px 13px; section
paddings 5× 100/100 + 1× 90/100 (CTA); n-accordion width 70%/880px, answers
15.5px/1.72/70ch; buttons 12px-radius rectangles (hero primary #0B5BF4 with
shadow, "All tools" white 2px #D9E1EE, CTA white + ghost); hero img 860px/
18px/16:9; reading img 18px/4:3; card imgs 12px/16:10; wrong-grid 3 cols gap
22; next-grid 3 cols gap 24; stat strip radius 16px padding 18px 22px;
checklist icons green #0D9668 19px.

## Clone structure

- Route: `app/tools/ltv-calculator/page.tsx` + `Calculator.tsx` (client).
  Mirrors the PPC page structure 1:1 (SectionHead, hero, stats, Calculator,
  split Reading, wrong grid, FAQ via shared FaqAccordion, Next grid, CTA
  with inner `.container` — the gradient rule is a descendant selector).
- CSS: `.tlv-*` block in `app/globals.css` before `/* Footer */`, mirroring
  the actual `.tpb-*` block 1:1 plus LTV image differences (hero 860px cap +
  16/9 aspect, reading 4/3, cards 16/10) and desktop section rules
  `.tlv-page.section { padding-top: 100px; padding-bottom: 100px; }` +
  `.tlv-page.section.tlv-cta { padding-top: 90px; padding-bottom: 100px; }`.
  Buttons are the live 12px-radius rectangles (`.tlv-btn*`), NOT homepage
  pills — same as PPC.
- Calculator.tsx uses ONLY `.tlv-*` classes (the Tools 08 defect: bare
  `dzc*`/`lb`/`sb`/`hint` classes have no CSS rules and shipped unstyled).
  `pre`/`sfx` on inputs are left bare, styled via `.tlv-tool` descendant
  selectors (same as revenue). The live script is ported 1:1, including the
  exact mixed AOV-empty behaviour and the tile-class logic (ratio plain in
  the 1:1–3:1 band; share good at defaults).
- Images (all 5 NEW, 1920×1280 webp, generated to match the viewed live
  scenes — no existing repo image matched): `tlv-hero.webp` (woman at table
  with laptop, sunglasses on head, credit card, shopping bags around),
  `tlv-read.webp` (laptop line chart on white desk, hand on keyboard),
  `tlv-tv.webp` (white desk flat-lay, calculator showing 0, Monthly Budget
  papers, pastel pens), `tlv-tc.webp` (hand with gold pen pointing at
  printed cost figures, grey calculator with red buttons, black laptop),
  `tlv-ret.webp` (woman packing small cardboard boxes at desk, laptop,
  stacked shipping boxes, black sneaker). All 5 viewed after generation and
  match their live scenes. Known stand-in gaps: `tlv-read` shows a busier
  analytics dashboard than live's simple line chart; `tlv-ret` carries an
  invented "LUMI & CO." brand on boxes and tote; `tlv-tv` adds extra
  stationery (sticky notes, washi tape) not in the live flat-lay.
- FAQ: 6 Q&A from live JSON-LD + accordion DOM. Q1/Q4 answers carry the
  inline "customer lifetime value calculator" links. Known gap (family):
  FaqAccordion does not render live's aria-label keyboard hint.
- Walkthrough falsehoods (variant set, checked in verdict.py): hero intro
  one-sentence version; ONE hero pill "Retention" destination unknown;
  breadcrumb split crumb with "Calculator" link; calculator intro "…in the
  period after their last one. Pick it from a real cohort…"; Reading P1 "At
  80% it is 5, and at 90% it is 10. The difference between a business that
  keeps a third…"; Reading P2 "…most of it arrives while you are still
  paying to acquire the customer. If half of it arrives after two years, your
  acquisition budget is funding a promise, not a return. Use the horizon
  tile, not the whole-series figure…"; wrong-card bodies 1–4 tails ("Take a
  single cohort, say January buyers…", "The median gap is the one that
  describes the ordinary customer.", "The flat model is conservative in the
  tail…", "…the difference between a business that looks profitable and one
  that is."); wrong closing "…comes from." (control: "should come from.");
  CTA body "…tells you which channel is quietly repeating — and which one is
  not."; CTA links `/free-ecommerce-audit/` + `/contact/book-a-strategy-call/`;
  footer SHORT intro; Next eyebrow "NOT a pill chip"; reading "image BELOW
  the text"; hero scene "woman wearing sunglasses holding pink and yellow
  shopping bags".
- Walkthrough strings that MATCH control: title, meta, H1, stat strip, hero
  buttons, hero caption, calculator labels/helpers/outputs/defaults/second
  case/AOV-empty behaviour, formula callout, reading intro, checklist, wrong
  card titles, FAQ Q1–Q6 plain text, Next cards, "All guides" → `/guides/`,
  CTA H2, CTA "bright blue" (gradient).
