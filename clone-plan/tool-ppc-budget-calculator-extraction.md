# PPC Budget Calculator — extraction notes (Tools 09)

Source: https://dazzlecommerce.com/tools/ppc-budget-calculator/
Control: served HTML re-fetched 2026-12-08 15:40 UTC (`live-tool-ppc-budget-calculator-fresh.html`,
342,221 bytes, byte-identical to the 15:33 UTC fetch). Elementor post CSS: `css/post-2187.css`
(85,925 bytes, elementor-post-2187). Walkthrough: `~/workspace/tool-ppc-budget-calculator/walkthrough-report.md`
(audited live 2026-12-08 06:23–06:32 PST).

## Verdict: WHOLESALE A/B variant (92nd)

`verdict.py`: TOTAL 119, IN 100, OUT 19. Every OUT item is a genuine
walkthrough variant/falsehood (18 variant strings + 1 stale-snapshot artifact),
plus structural falsehoods proven in control CSS/HTML (see below). The page was
built entirely from control copy, not from the walkthrough.

### Walkthrough strings NOT in control (variant — do not build)

- Hero intro (walkthrough's short version). Control is the longer version
  ending "…and whether the margin behind it can carry the answer."
- The long "body copy" under the hero ("…It is not a starting point, and it is
  not a guess. This page makes that chain explicit…"). Control has only the
  short caption sentence (see below).
- Calculator intro (walkthrough's "Every change updates the answer immediately
  — there is nothing to submit and no email is collected"). Control ends
  "…Six inputs, all of which you either know or can pull in five minutes."
- Formula callout (walkthrough's short version). Control is the long version
  with "…at the defaults that is 635 orders, 19,853 clicks and $16,875…"
  and the auction-ceiling warning.
- Reading P2 and P3 (walkthrough versions). Control P2 has the $26.56 /
  $23,800 / 41% worked example; control P3 has the "about sixteen per cent"
  figure and the CRO business-case close.
- All four "Getting it wrong" card bodies (walkthrough versions).
- Template link `/tools/ppc-budget-template/` (0× in control). Control is
  `/resources/templates/ppc-budget-template/` (3×: closing paragraph, FAQ Q2,
  Next card 2).
- FAQ Q1 answer (walkthrough version). Control Q1 starts "Enough to buy the
  orders your target needs at the cost per order your margin can carry —
  which is what this calculator works out rather than guesses at.
  Percentage-of-revenue rules of thumb are popular because they are easy…"
- Next card 3 link `/resources/guides/ecommerce-ppc-guide/` (0×). Control:
  `/guides/ecommerce-ppc/`.
- "All guides" → `/resources/guides/` (0×). Control: `/guides/`.
- All three Next cards sharing `hero-1024x640.jpg` (bare `/2026/09/hero-1024x640.jpg`
  is 0× in control). Control has three distinct files (see Images).
- Reading image file `pb-reading-it-1024x640.jpg` (0×). Control:
  `pb-read-1024x658.jpg`.
- CTA body (walkthrough version). Control: "The gap is usually the conversion
  rate the plan assumes. The free audit checks whether paid traffic converts
  the way the spreadsheet says before the money goes out of the door."
- Footer SHORT intro ("…scale with strategy, operations and technology that
  actually work." — 0×). Control carries the LONG intro (shared Footer stands).
- "AOV reads 95" — stale accessibility-snapshot artifact; served HTML has
  `value="85"`.

### Walkthrough structural claims proven FALSE in control

- "ONE hero pill (Paid media)". Control has TWO pills: "Calculator" →
  `/tools/` and "Paid media" → `/ecommerce-ppc/` (pill chips bg `#EFF4FD`,
  border 1px `#E6EBF3`, radius 999px, padding 6px 13px; text DM Sans
  12.5px/700/1.3, letter-spacing .4px, `#0A4ED4`; 15px at ≤767px).
- Breadcrumb split crumb (plain "PPC budget" + link "Calculator" → `/tools/`).
  Control breadcrumb widget (`2df12ce`) is `Home › Resources › Tools ›
  <span>PPC budget</span>` — final crumb plain text, no link. Breadcrumb text
  DM Sans 13.5px/1.6 `#6B7280` (15px ≤767px).
- "Hero image right of the text". Control hero container (`9c5abd4`) is
  `flex-direction:column`, bg `#F7F9FC`, padding 40px top / 70px bottom
  (72/72 ≤1024, 56/56 ≤767), gap 14px. The hero is SINGLE-COLUMN; the image
  sits BELOW the buttons, full container width (image widget `6678f29`:
  width/max-width initial; img width 100%, radius 18px, shadow
  `0 16px 40px -14px rgb(9 19 37 /.2)`, NO max-width and NO aspect-ratio rule
  — unlike AOV's 860px cap / 16:9).
- "No caption under the hero image". A caption EXISTS (widget `2401fef`,
  centered, DM Sans 13px/1.5 `#6B7280`, 15px ≤767px): "A budget is a
  consequence of a target, a conversion rate and a click price. It is not a
  starting point."
- Header CTA "Get Free Strategy Call" → `/book-a-strategy-call/`. Control
  header CTA is Calendly `https://calendly.com/dazzlecommerce/30min` (1× in
  served HTML). Shared Header untouched.
- "Revenue target emptied → five outputs become —" (walkthrough §2). FALSE
  against the live script (see Calculator). Emptying revenue gives
  $0 / $0 / — / — / 2.63x / $0. Only conversion rate 0 (or AOV 0) dashes
  five outputs. The clone ports the script faithfully; func_test asserts
  the script behaviour.

## Control facts

- Title: "PPC Budget Calculator: Spend to Hit Target | Free". Meta description:
  "Work backwards from a revenue target to the paid media budget it needs, with
  the daily spend, cost per order and the break-even ROAS your margin has to
  beat." Canonical: https://dazzlecommerce.com/tools/ppc-budget-calculator/.
  Twitter "Time to read": "Less than a minute". OG image: `pb-hero.jpg`.
- H1 LEFT 45px/800/1.12/-1.5px `#091325` (35px ≤1024, 28px ≤767):
  "PPC Budget Calculator".
- Hero intro (control, max-width 800px, DM Sans 19px/1.7 `#5D6675`, 18px ≤767px):
  "Most paid media budgets are set by taking last month and adding a bit. This
  does it the other way round: start with the revenue the business needs, work
  back through order value, conversion rate and cost per click, and find out
  what the plan actually costs — and whether the margin behind it can carry
  the answer."
- Buttons: "Go to the calculator" → `#pb-calc` (primary, bg `#0B5BF4`, white,
  radius 12px, padding 17px 28px, shadow, calculator icon); "All tools" →
  `/tools/` (white, `#091325`, 2px `#D9E1EE` border, radius 12px, arrow-right
  icon). Buttons container margin-top 14px, gap 14px.
- Stat strip: white card, border 1px `#E6EBF3`, radius 16px, padding 18px 22px
  (16px ≤767px), margin-top 8px, gap 16px 18px, flex-wrap. Pairs 22% wide
  (100% ≤1024). Label DM Sans 11.5px/800/1.4, letter-spacing 1.1px, `#6B7280`
  (15px ≤767px); value 15.5px/700/1.4 `#1B2437` (15px ≤767px). INPUTS Six /
  RUNS IN Your browser / EMAIL REQUIRED No / FORMULA Printed below.
- Sections (calculator `47f4e96`, Reading `bdfe478`, wrong `d896409`, FAQ
  `232de2e`, Next `3b75c76`): padding 100px top/bottom desktop, 72/72 ≤1024,
  56/56 ≤767. CTA wrapper (`2e02d8d`): 90px 0 100px (72/72 ≤1024, 56/56 ≤767).
- ALL H2s CENTER 44px/800/1.15/-1px `#091325` (36px ≤1024, 30px ≤767; CTA white).
  All 5 eyebrows are pills: bg `#EFF4FD`, border 1px `#DCE8FE`, radius 999px,
  padding 7px 18px 7px 15px, margin-bottom 6px, `--align-self:center`;
  eyebrow text DM Sans 14px/700/1.2 `#0B5BF4`, icon 16px. Section header
  parents have `--align-items:center`, gap 16px, padding-bottom 46px.
  Section intros: center, DM Sans 17px/1.7 `#5D6675` (16px ≤767px).
- Eyebrow icons (per section, from the icon-list SVGs): calculator
  `fa-layer-group`; Reading `fa-book-open`; Getting it wrong `fa-layer-group`;
  FAQ `fa-circle-question`; Next `fa-forward`. (Same set as AOV.)

### Calculator `#pb-calc` (html widget `3234252`)

- Eyebrow "The calculator" (CENTERED pill); H2 CENTERED "What the target
  costs, before anyone commits to it"; intro (control): "Start with the revenue
  number the business has already agreed, then let the account data decide what
  it takes to get there. Six inputs, all of which you either know or can pull
  in five minutes."
- Six number inputs, no dropdowns, no buttons, fully live (defaults/steps/min/
  max from served HTML; display clean values "3.2"/"0.85" — do NOT reproduce
  the DOM float artefacts `3.200000047683716`/`0.8500000238418579`):
  1. Revenue target for the period, $ prefix, 120000, step 1000, min 0 —
     "Total online revenue the period has to produce, all channels together."
  2. Share coming from paid, % suffix, 45, step 5, min 0, max 100 —
     "How much of that target paid media is expected to carry."
  3. Average order value, $ prefix, 85, step 1, min 0 —
     "Revenue divided by orders on paid traffic, which is often lower than the
     site average."
  4. Conversion rate on paid traffic, % suffix, 3.2, step 0.1, min 0, max 100 —
     "Orders divided by paid sessions. Use last quarter, not your best month."
  5. Average cost per click, $ prefix, 0.85, step 0.05, min 0 —
     "Blended across the campaigns that would carry this budget."
  6. Contribution margin, % suffix, 38, step 1, min 0, max 100 —
     "After cost of goods, fees and delivery, before advertising."
- Outputs (tile DOM order label, value, sub; first tile `dzc-o key`, 35px value):
  Budget for the period $16,875 ("What the paid share of the target costs to
  deliver."); Daily budget $563 ("Across a thirty-day month, before any
  pacing."); Cost per order $27 ("Cost per click divided by conversion rate.");
  ROAS this plan implies 3.20x ("Green when it clears break-even, amber when
  it does not."); Break-even ROAS to beat 2.63x ("One divided by your
  contribution margin."); Contribution after ad spend $3,645 ("What the plan
  leaves once the media is paid for.").
- Second case 200000/60%/120/4%/1.20/50% → $30,000 / $1,000 / $30 / 4.00x /
  2.00x / $30,000 (walkthrough-verified, script-consistent).
- Live script (captured verbatim from served HTML): `money()` uses
  `toLocaleString(undefined,{style:"currency",currency:"USD",
  maximumFractionDigits:0})`; ROAS/break-even via `toFixed(2)+"x"`;
  `paidRev=tgt*sh`; `orders=aov>0?paidRev/aov:NaN`;
  `clicks=(cvr>0&&isFinite(orders))?orders/cvr:NaN`;
  `budget=(isFinite(clicks)&&cpc>0)?clicks*cpc:NaN`;
  `daily=isFinite(budget)?budget/30:NaN`;
  `cpa=(orders>0&&isFinite(budget))?budget/orders:NaN`;
  `roas=budget>0?paidRev/budget:NaN`; `be=mg>0?1/mg:NaN`;
  `profit=isFinite(budget)?paidRev*mg-budget:NaN`.
  Colour classes: budget tile `warn` iff `profit<0`; ROAS tile `good` iff
  `roas>=be`, `warn` iff `roas<be` (both finite); profit tile `good` iff
  `profit>=0`, `warn` iff `profit<0` (finite); Daily, CPO and break-even
  tiles never classed. Break-even depends only on margin, so it stays when
  CR=0 or revenue is emptied.
- Formula note: ONE plain `<p class="dzc-note">` (no `<strong>` inside —
  the `.dzc-note strong` rule is unused here): "Paid revenue is the target
  times the paid share. Divide by average order value for the orders required,
  divide again by the conversion rate for the clicks, and multiply by cost per
  click for the budget — at the defaults that is 635 orders, 19,853 clicks and
  $16,875. Cost per order simplifies to cost per click divided by conversion
  rate, so it moves on those two alone. The figure this calculator cannot give
  you is whether the auctions will actually deliver that many clicks at that
  price: past a certain volume the cost per click rises, and the honest way to
  find that ceiling is to walk the budget up and watch it."
- `.dzc-*` inline styles ported verbatim (see `.tpb-tool` block in globals.css).

### Reading it

- Eyebrow "Reading it" (CENTERED pill); H2 CENTERED "The budget is an output,
  and the click price is the risk"; intro "Two of these six inputs decide
  almost everything, and only one of them is under your control."
- P2 (control): "Cost per order is cost per click divided by conversion rate,
  which means the budget scales linearly with the click price and inversely
  with the conversion rate. Take the defaults: at a 3.2% conversion rate and 85
  cents a click, an order costs $26.56 and the plan works comfortably. Let the
  click price drift to $1.20 and the same target needs $23,800 — a 41% increase
  in budget for exactly the same revenue, with nothing having changed on the
  site at all."
- P3 (control): "That asymmetry is why conversion rate work usually beats bid
  work. A move from 3.2% to 3.8% cuts the required budget by about sixteen per
  cent and keeps cutting it every month afterwards, while a bid reduction that
  wins you a lower click price is competitive and temporary. Run the plan at
  both your current conversion rate and a realistic improved one before signing
  off the number — the gap between them is the business case for the CRO work."
- Checklist (green `fa-circle-check`, text DM Sans 16px/1.6 `#5D6675`):
  "Use paid-traffic conversion rate and order value, not sitewide figures";
  "Model a 20% higher click price as well — auctions do not stay still";
  "Check the answer against what the account can actually spend at that price".
- Layout: split row, justify space-between, align-items center, gap 48px;
  text column 52%, image column 43% (100% ≤1024). Reading image: width 100%,
  radius 18px, shadow, NO aspect-ratio rule. Body text DM Sans 17px/1.78
  `#5D6675` (16px ≤767px).

### Getting it wrong

- Eyebrow "Getting it wrong" (CENTERED pill); H2 CENTERED "Four ways a PPC
  budget goes wrong on paper"; intro "Each of these produces a plan that is
  internally consistent and undeliverable."
- Grid 3 cols desktop → 2 ≤1024 → 1 ≤767, gap 22px. Cards: bg `#FFF`, border
  1px `#E6EBF3`, radius 22px, padding 26px 24px 28px (26px 24px ≤767px),
  flex column, gap 12px. Icon+title in a row sub-container (gap 13px,
  align-items center). Icon tiles `elementor-view-framed` → SOLID `#0B5BF4`
  bg, pale `#EFF4FD` icon, 20px, padding 13px, radius 13px (46px tile).
  Card H3 Plus Jakarta 19px/800/1.28/-0.4px `#091325` (18px ≤1024, 17px ≤767);
  card text DM Sans 15.5px/1.7 `#5D6675` (15px ≤767px).
- Cards (control bodies):
  1. `fa-chart-simple` — "Using sitewide conversion rate" — "Paid traffic
     converts differently from email, direct and organic, usually worse.
     Planning a paid budget on a blended rate understates the clicks needed,
     often by a third, and the overspend appears in week two."
  2. `fa-arrow-trend-up` — "Assuming the click price holds at scale" —
     "Doubling the budget does not buy twice the clicks at the same price. You
     buy the cheap inventory first, and the marginal click gets steadily
     dearer. Any large increase should be modelled at a higher cost per click
     than today."
  3. `fa-crosshairs` — "Setting the budget before the target" — "A budget
     chosen first is a number with no argument behind it. Working back from
     revenue at least makes the assumptions visible, so the conversation
     becomes about whether the conversion rate is real rather than whether the
     budget feels big."
  4. `fa-people-arrows` — "Ignoring what paid takes from organic" — "Some
     share of paid orders would have arrived through organic or direct anyway.
     Without a holdout test that share is unknowable, so treat the contribution
     figure here as the optimistic end of the range."
- Link paragraph (center, DM Sans 15px/1.7 `#6B7280`): "Our break-even ROAS
  calculator works the margin side in more detail, and the PPC budget template
  takes the answer from this page and paces it across a quarter by channel.
  Running it the other way — from the traffic you already have to the revenue
  it produces — is the eCommerce revenue calculator." Links:
  break-even ROAS calculator → `/tools/break-even-roas-calculator/`; PPC
  budget template → `/resources/templates/ppc-budget-template/`; eCommerce
  revenue calculator → `/tools/ecommerce-revenue-calculator/`. (No top margin
  in live widget CSS; the clone uses the family 24px convention from AOV.)

### FAQ

- Eyebrow "Questions" (CENTERED pill); H2 CENTERED "PPC budget FAQs"; intro
  "The questions this calculator usually raises." Single-open, all collapsed
  (`default_state:"all_collapsed"`, `max_items_expended:"one"`). The keyboard
  hint is the accordion's aria-label ("Accordion. Open links with Enter or
  Space, close with Escape, and navigate with Arrow Keys."), NOT visible text
  — same known gap as Tools 03/07 (FaqAccordion does not render it).
- FAQ ONLY from JSON-LD + accordion DOM. 6 Q&A (Q1 answer is the control
  version; Q2–Q6 match the walkthrough):
  Q1 "How much should I spend on Google Ads?" — "Enough to buy the orders your
  target needs at the cost per order your margin can carry — which is what this
  calculator works out rather than guesses at. Percentage-of-revenue rules of
  thumb are popular because they are easy, but they ignore conversion rate,
  order value and click price entirely, and those three decide the answer.
  Start from the target, check the implied ROAS against break-even, and only
  then compare the figure to what you spent last year."
  Q2 "What is the difference between this and the PPC budget template?" —
  "This calculator sizes the budget. The PPC budget template is a spreadsheet
  that takes a budget you have already agreed and paces it — splitting it by
  channel and campaign, tracking spend against plan week by week, and flagging
  when a campaign is running hot. Size it here, pace it there." (inline link
  "PPC budget template" → `/resources/templates/ppc-budget-template/`)
  Q3 "Should I use a thirty-day month for the daily budget?" — "It is the
  convention and it is what platforms use for a monthly cap, which is why this
  calculator does the same. If you are planning an actual calendar month,
  divide the total by the real number of days instead — the difference between
  28 and 31 days is more than ten per cent of daily spend, which is enough to
  matter at the end of February."
  Q4 "What if the implied ROAS is below break-even?" — "Then the plan loses
  money on first purchase, and you have three honest options: raise the
  conversion rate, raise average order value, or accept the loss deliberately
  because the customer is worth more than one order. Our LTV calculator tells
  you whether the third option is real for your repeat rate, rather than a
  hope." (inline link "LTV calculator" → `/tools/ltv-calculator/`)
  Q5 "Does this cover Meta, Amazon or Microsoft Ads?" — "Yes. The arithmetic
  is platform-agnostic — any channel where you have a cost per click, a
  conversion rate and an order value fits the same model. Run it once per
  channel rather than once blended, because the click prices and conversion
  rates usually differ by more than the budget split does."
  Q6 "Why is my budget so much bigger than last year for the same target?" —
  "Almost always the click price. Cost per order is cost per click divided by
  conversion rate, so a 30% rise in click price puts 30% on the budget with
  nothing else changing. Enter last year’s cost per click alongside this
  year’s and the gap between the two budgets is the auction inflation you are
  absorbing."
- FAQ n-accordion rule (dz-site-fixes inline CSS): width 70% / max-width
  880px centred, 88% ≤1024, 100% ≤640; item bg `#FFF`, border 1px `#E6EBF3`,
  radius 16px; title 17px/1.45 `#091325` Plus Jakarta 700, padding 22px 26px;
  icon 26px circle bg `#EFF4FD` color `#0B5BF4`, rotates 45° + bg `#0B5BF4`
  when open; answer p 15.5px/1.72, max-width 70ch; ≤640 title padding
  19px 20px, 16px.

### Next

- Eyebrow "Next" (CENTERED pill); H2 CENTERED "Related tools and reading";
  NO intro. Grid 3 cols → 2 ≤1024 → 1 ≤767, gap 24px. Cards: bg `#FFF`,
  border 1px `#E6EBF3`, radius 22px, padding 18px 18px 24px (26px 24px ≤767px),
  gap 10px. Card images: width 100%, radius 12px, NO aspect-ratio rule.
  Kicker H4 DM Sans 12px/800/1.3, letter-spacing 1px, `#0B5BF4` (11.5px ≤767);
  title H3 Plus Jakarta 18px/800/1.35/-0.4px `#091325` (17px ≤767); body DM
  Sans 14.5px/1.6 `#5D6675` (15px ≤767px).
- Card 1: CALCULATOR — "Break-even ROAS calculator" →
  `/tools/break-even-roas-calculator/` — "The margin side in detail: the return
  on ad spend a campaign has to beat before it makes money." — image
  `uk-paid-media-1024x678.jpg`, alt "Laptop showing paid media performance
  analytics".
- Card 2: TEMPLATE — "PPC budget template" →
  `/resources/templates/ppc-budget-template/` — "Takes the budget this page
  sizes and paces it across a quarter by channel, with variance flagged
  weekly." — image `usa-paid-media-1024x678.jpg`, alt "Overhead view of a
  laptop showing paid media performance charts".
- Card 3: GUIDE — "eCommerce PPC guide" → `/guides/ecommerce-ppc/` —
  "Account structure, bidding, feeds and measurement — how the budget gets
  spent once it is agreed." — image `epp-hero-1024x640.jpg`, alt "Marketer
  reviewing an eCommerce paid advertising performance dashboard on a laptop".
- "All guides" → `/guides/` (container margin-top 30px).

### Final CTA

- GRADIENT confirmed: container `731896c` carries
  `background_background:"gradient"` +
  `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28px, padding
  72px 56px (44px 24px ≤767px; NO ≤1024 override), `--align-items:center`,
  gap 18px. Wrapper `2e02d8d` padding 90px 0 100px (72/72 ≤1024, 56/56 ≤767).
  H2 CENTERED 44px white "Budget agreed, confidence low?" Body (control,
  max-width 640px, center, 17px/1.7 `#CFE0FE`): "The gap is usually the
  conversion rate the plan assumes. The free audit checks whether paid traffic
  converts the way the spreadsheet says before the money goes out of the
  door." Buttons: "Request the Free Audit" → `/ecommerce-audit/` (white bg,
  `#0B5BF4` text, radius 12px, calendar-days icon); "Book a Strategy Call" →
  `/book-a-strategy-call/` (transparent, white text, 2px `rgb(255 255 255/.42)`
  border, radius 12px, arrow-right icon).
- Footer intro LONG in served HTML. Shared Footer untouched.

## Images

Live files downloaded and VIEWED (do not trust ALT text alone):
- `pb-hero-1024x640.jpg` — top-down flat lay on white marble: rolled US dollar
  banknotes (rubber band) left, black Casio fx-350ES scientific calculator
  centre (display "5986"), spiral notepad right, silver pen far right.
  Walkthrough scene claim accurate.
- `pb-read-1024x658.jpg` — top-down on a wooden desk: blue spiral notebook
  left, small black pocket calculator on it, handwritten notes on white paper
  right, green pen, black pen, green highlighter. (Handwriting is illegible
  scribbles; the generated replacement keeps it that way.)
- `uk-paid-media-1024x678.jpg` — silver laptop on a dark table showing a
  Google-Analytics-style dashboard (blue cohort grid, line charts, world map,
  blue donut), grey sofa + bright window behind.
- `usa-paid-media-1024x678.jpg` — overhead view of a silver laptop on dark
  grey fabric with wooden floor at the bottom, same analytics dashboard
  (blue cohort grid + donut). Same photo shoot as uk-paid-media, different
  angle — NOT the same file.
- `epp-hero-1024x640.jpg` — over-the-shoulder of a man in a suit reviewing a
  laptop with a dark red/maroon trading-style dashboard (candlestick chart),
  papers on a white desk.

Clone images (all 1920×1280):
- Hero: REUSED `/images/tli-ppc.webp` — black scientific calculator, rolled
  banknotes in a paper band, spiral notepad, silver pen on white marble. Same
  scene as live pb-hero (different arrangement); the revenue page already
  validated this reuse for the same live file.
- Card 1: REUSED `/images/tli-roas.webp` — laptop on a dark table showing a
  blue analytics dashboard (cohort heatmap + donut), grey sofa + window
  behind. Same scene family as live uk-paid-media.
- Reading: NEW `tpb-read.webp` — blue spiral notebook + black calculator,
  handwritten notes, green pen, black pen, green highlighter on a wooden desk.
  Matches live pb-read (extra coffee cup/plant are minor).
- Card 2: NEW `tpb-template.webp` — overhead silver laptop on dark grey fabric
  with wooden floor edge, blue cohort grid + donut on screen. Matches live
  usa-paid-media. (`tli-templates.webp` was checked: a desk shot with a hand
  on the keyboard — not a match.)
- Card 3: NEW `tpb-guide.webp` — over-the-shoulder man in a suit, dark red
  candlestick dashboard, papers on a white desk. Matches live epp-hero.
- No image generation was blocked. Dead `media-generation-*.json` sidecars
  deleted.

## CSS notes (`.tpb-*` in `app/globals.css`, before `/* Footer */`)

- Mirrors the actual `.tav-*` AOV block 1:1 except where PPC control differs
  (see the block comment). Notable PPC-specific proofs:
  - Desktop section padding 100px and CTA wrapper 90px 0 100px are set
    explicitly (tsp/tfb pattern). NOTE: the `.tav-*` and `.trv-*` blocks LACK
    these desktop rules — Tools 07/08 sections render at the global 72px at
    desktop instead of live 100px, and their CTAs at 72px instead of 90/100.
    Flagged to parent; not fixed here.
  - Hero/reading/card images carry NO aspect-ratio and NO max-width (live has
    none); AOV's 860px cap / 16:9 / 4:3 / 16:10 rules were NOT copied.
  - Responsive type steps are PPC's own, all at ≤767px (hero intro 18px,
    section intros 16px, reading body 16px, crumb/pill text 15px, stat
    label/value 15px, card text 15px, wrong text 15px); wrong H3 18px at
    ≤1024; CTA container 44px 24px at ≤767px only (AOV put it at ≤1024);
    stats card padding 16px at ≤767px.
  - FAQ uses the mandatory 70%/880px descendant-selector pattern
    (`.tpb-page.tpb-faq .faq-list`); answers 15.5px/1.72, 70ch.
  - Buttons are the live 12px-radius rectangles (`.tpb-btn*`), NOT homepage
    pills — same as the rest of the tools family.

## Verification (local, `npm run build` exit 0)

- `verify.py`: ALL PASSED — copy 89/89; links 18/18 exact in `<main>`; images
  5/5 at naturalWidth 1920 after full scroll; H1 45px left; all 6 H2s 44px
  center (CTA white); all 5 eyebrows pill `#EFF4FD`/999px; FAQ 6/6 open-each,
  list 806.4px @1440, answers 15.5px/1.72; CTA gradient renders, radius 28px,
  white H2; overflow 0 @1440/@390; H1 28px / H2 30px @390; calculator defaults
  $16,875 / $563 / $27 / 3.20x / 2.63x / $3,645; no calculate button;
  literal `\u2014`/`\u2019` count 0.
- `func_test.py`: ALL PASSED (23 checks) — defaults; second case
  200000/60/120/4/1.20/50 → $30,000 / $1,000 / $30 / 4.00x / 2.00x / $30,000;
  amber case (margin 20) → ROAS 4.00x < break-even 5.00x, Budget/ROAS/
  Contribution amber, Daily/CPO stay blue, contribution −$6,000; CR 0 → five
  "—" + break-even stays; revenue emptied → $0 / $0 / — / — / 2.63x / $0
  (script behaviour, walkthrough's "five dashes" is wrong); AOV 0 → five "—"
  + break-even stays; live update (AOV 85→86 → $16,679); no calculate button.

## Flags for the parent (out of scope for this page)

1. **AOV calculator renders UNSTYLED on the pushed page.** The AOV
   `Calculator.tsx` uses bare classes `dzc`, `dzc-grid`, `dzc-f`, `dzc-ip`,
   `hint`, `dzc-out`, `dzc-o`, `lb`, `sb`, `dzc-note` — but `globals.css`
   contains NO `.dzc*` rules at all (only the per-page `.tsp-/.tfb-/.trv-/.
   tav-*` calculator rules, which nothing on the AOV page references). Every
   other tools calculator uses its prefixed classes; only AOV uses `dzc`.
   The AOV calculator therefore has no card border/shadow, no input grid, no
   output-tile styling and no green/amber tile colours. The `.tav-*`
   calculator rules exist but are dead code. Needs a fix pass (rename the
   classes in `Calculator.tsx` to `tav-*`, mirroring Shopify's).
2. **Tools 07 (revenue) and Tools 08 (AOV) lack desktop section padding.**
   Their blocks have only the ≤1024 (72px) and ≤767 (56px) rules; the
   `.xx-page.section { padding: 100px 0 }` and CTA 90px/100px desktop rules
   that `.tsp-*`/`.tfb-*` carry are missing, so both pages render sections at
   the global 72px at desktop instead of live 100px. PPC's `.tpb-*` block
   includes them.
3. Known gaps carried over: FaqAccordion aria-label (keyboard hint) not
   rendered (same as Tools 03/07); closing-paragraph top margin 24px is the
   family convention (no margin in the live widget CSS); pill/card icons are
   Font Awesome equivalents, not live's hand-drawn SVGs; created images are
   matching stand-ins, not pixel-identical (except the two reuses, which match
   their live scenes).
