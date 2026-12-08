# Shopify Profit Calculator — extraction note

Route: `app/tools/shopify-profit-calculator/` — `page.tsx` + `Calculator.tsx`
(React client component; page still exports metadata).
CSS prefix `.tsp-*`, block added immediately before `/* Footer */` in
`app/globals.css`, mirroring the actual `.tef-*` / `.tmd-*` blocks.
Variant: **WHOLESALE** (verdict.py TOTAL 100 IN 88 OUT 12, all 12 genuine).
Built from control (served HTML, elementor page 2203, re-fetched 2026-12-08,
343,132 bytes). Walkthrough: device browser 2026-12-08 04:52–04:56 PST.

## Control proof (LiteSpeed CSS `4200b1992f1c54dd23c15bf1db95cf47.css`)

- Hero section 0654785: padding 40/70 (72/72 ≤1024, 56/56 ≤767), bg #F7F9FC,
  flex column, gap 14px. Hero image BELOW buttons full-width (walkthrough's
  "image right" FALSE); image container edc13d9 padding-top 34px, gap 10px.
- Content sections 4c43d9b (calculator), aba9e83 (reading), afa696d (getting
  it wrong), a1ea29b (FAQ), 2babf94 (next): padding 100/100 (72/72, 56/56),
  NO background-color rules (transparent). CTA section 4607c39: 90/100.
- **ALL 5 eyebrow containers** (f3a4631 calculator, b33b6c3 reading,
  6ee3e26 getting it wrong, 6889f5b questions, 5d3bf4a next): pill chips —
  border 1px #DCE8FE, radius 999px, bg #EFF4FD, padding 7px 18px 7px 15px,
  margin-bottom 6px, `--align-self:center`, justify-content center
  (walkthrough's "plain text" FALSE for Reading / Getting-it-wrong / FAQ).
  Eyebrow icon-list text 14px/700 #0B5BF4. Icons: calculator fa-layer-group,
  reading fa-book-open, getting-it-wrong fa-layer-group, questions
  fa-circle-question, next fa-forward.
- **H1** (cc9719f): text-align start (LEFT), 45px/800/1.12/-1.5px #091325
  (steps 35/28). **ALL 6 H2s** (6e0d21c, 71b5152, 45db983, 147f8b2, 1bf5f15,
  cafff5e): text-align center, 44px/800/1.15/-1px #091325 (steps 36/30);
  CTA H2 color #FFF.
- **CTA inner** 0f3970a: `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`,
  radius 28px, padding 72/56 (44/24 ≤767), gap 18px — **GRADIENT confirmed**
  (walkthrough's "bright blue panel" = the gradient). CTA buttons container
  b3f675e: justify center, gap 16px. CTA body 656877f: max-width 640px,
  center, 17px/1.7 #CFE0FE.
- Hero intro 79b10d7: max-width 800px, left, 19px/1.7 #5D6675 (18px step).
  Calculator intro 619d08f: center, 17px/1.7 #5D6675 (16px step). Reading
  para a0a57b4: left, 17px/1.78 #5D6675. FAQ intro cc566c3 + wrong intro
  41b1191: center, 17px/1.7 #5D6675.
- Stat strip d6cca66: white bg, border #E6EBF3, radius 16px, gap 16/18,
  margin-top 8px, padding 18px (16px ≤1024); label 13d7bfb: 11.5px/800/1.4
  ls 1.1px #6B7280; value 168be8d: 15.5px/700/1.4 #1B2437.
- Hero buttons container 6f027c6: row, justify flex-start, gap 14px,
  margin-top 14px. Hero pills container ef39ef3: row, gap 8px, padding-top
  14px; pill containers 820d304/b1bf1a5: border 1px #E6EBF3, radius 999px,
  padding 6/13, bg #EFF4FD; pill text f7b4cb2: 12.5px/700 ls .4px #0A4ED4.
  Breadcrumb 9770fb0: 13.5px/400/1.6 #6B7280, left. Header blocks
  eb0d981/e974a66/f171ffa/4251fa6/20b6949: align-items center, gap 16px,
  padding-bottom 46px.
- Reading split 2c2035c: flex row, justify space-between, align center,
  gap 48px, margin-top 8px; text col d1bd6fe 52%, image col 9e8f0ac 43%.
  Checklist icon-list 325c48f: icon #0D9668 green (fa-circle-check), text
  16px #5D6675, item gap 13px.
- Wrong grid 52040c1: 3 cols, gap 22px (2 ≤1024, 1 ≤767); wrong cards
  997ac0c: border 1px #E6EBF3, radius 22px, padding 26/24/28 (26/24 ≤1024),
  bg #FFF, column gap 12px; card head dc6c943: flex ROW, align center,
  gap 13px; card H3 19px/800/1.28 #091325 (18/17 steps); card body
  8140a91: 15.5px/1.7 #5D6675 (15px step). Icon tiles: framed view,
  bg #0B5BF4, icon #EFF4FD, font-size 20px, padding 13px, radius 13px
  (= 46px tile). Icons: puzzle-piece, truck, credit-card, chart-pie.
- Next grid fd290cf: 3 cols, gap 24px (2/1 breakpoints); next cards
  ef2223b/ad7c8e4/7b0bcad: border 1px #E6EBF3, radius 22px, padding
  18/18/24 (26/24 ≤1024), bg #FFF; next H4 5e4bdfa: 12px/800/1.3 ls 1px
  #0B5BF4 (11.5px step); next H3 18px/800/1.35 ls -.4px #091325 (17px
  step); next card images radius 12px. "All guides" container 15afb15:
  justify center, margin-top 30px.
- Hero image widget c0a65e1: img width 100%, radius 18px, shadow
  `0 16px 40px -14px rgb(9 19 37 /.2)`; reading image 98f5616: radius
  18px, same shadow.
- Live buttons are 12px-radius rectangles (hero primary 5af5c44: bg
  #0B5BF4, 16px/700 white, padding 17/28, shadow
  `0 10px 26px -6px rgb(11 91 244 / .42)`; hero secondary 8f07932: bg
  #FFF, 16px/700 #091325, border 2px #D9E1EE; CTA primary 4a56e6a: bg
  #FFF, 16px/700 #0B5BF4; CTA secondary caf6a21: bg transparent, 16px/700
  white, border 2px rgb(255 255 255 /.42)) — the clone uses 12px
  rectangles (tef/tmd family precedent), NOT homepage pills.
- Button icons (from markup): "Go to the calculator" fa-calculator (before
  text); "All tools" fa-arrow-right (after); "All guides" fa-arrow-right;
  "Request the Free Audit" fa-calendar-days (before); "Book a Strategy
  Call" fa-arrow-right (after). Hero pills are plain text links, no icons.

## dz-site-fixes inline CSS (in the served HTML — authoritative)

- `.elementor-widget-n-accordion` (this page's FAQ is an n-accordion,
  widget 63deb97, `<details>`-based): width 70% !important, max-width
  880px !important, margin auto; gap 14px; item bg #FFF, border 1px
  #E6EBF3, radius 16px; open item border #B7CEFB + shadow; title
  17px/700/1.45 #091325, padding 22/26, hover #0B5BF4; icon 26px circle,
  bg #EFF4FD, color #0B5BF4, rotates 45deg + solid blue when open;
  answer `.e-con p` 15.5px/1.72, max-width 70ch; width 88% ≤1024,
  100% ≤640 (title padding 19/20, 16px ≤640).
  **Correction vs the tef/tmd pages:** those built the FAQ full-width
  (max-width none). This page's dz-site-fixes block proves 70%/880px,
  so the Shopify FAQ is built 70%/880px (measured 806px @1440 — the
  family measurement) with 15.5px answers. Answers use
  `FaqAccordion` with `rotateIcon`.
- Hero image widget c0a65e1: max-width 860px !important, margin auto,
  img aspect-ratio 16/9 !important, object-fit cover (4/3 ≤767).
- Next card images 3513f2c/b982b50/3594475: aspect-ratio 16/10 !important,
  object-fit cover. Reading image 98f5616: aspect-ratio 4/3 !important
  (16/10 ≤767). All three aspect rules are applied in `.tsp-*` CSS.

## Calculator JS (live inline script, widget ba6e7b4, 1,913 chars, ported 1:1)

Input ids `sp_aov, sp_cost, sp_rate, sp_fulfil, sp_ads, sp_fixed`; output
ids `sp_out_contrib, sp_out_margin, sp_out_fees, sp_out_maxcac,
sp_out_orders, sp_out_rev`. `g(i)` = parseFloat or 0. `money(n)` =
`toLocaleString(undefined,{style:"currency",currency:"USD",
maximumFractionDigits:0})`. `pct(n)` = `n.toFixed(1)+"%"`. `num(n,d)` =
`n.toFixed(d===undefined?2:d)`. `m2(v)` = negative `"-$"+num(-v,2)` else
`"$"+num(v,2)`; DASH = char 8212. Formulas: `fees = aov>0? aov*rate/100:
NaN`; `beforeAds = aov>0? aov-cost-fees-ful: NaN`; `contrib =
isFinite(beforeAds)? beforeAds-ads: NaN`; `margin = (aov>0 &&
isFinite(contrib))? contrib/aov*100: NaN`; `orders = (contrib>0 &&
fixed>=0)? Math.ceil(fixed/contrib): NaN`; `breakRev = (contrib>0 &&
aov>0)? fixed/(contrib/aov): NaN`. Class logic: contrib tile parent =
`"dzc-o key"` + `" warn"` if contrib<=0; margin tile parent = `"dzc-o"` +
`" good"` if margin>=25, `" warn"` if margin<10; orders tile parent =
`"dzc-o"` + `" warn"` if not finite. Listeners: `input` + `change` on
each field; `calc()` on load. Input steps/mins from control: aov step 1
min 0 value 59 class `pre`; cost step 0.5 min 0 value 21 `pre`; rate step
0.1 min 0 value 3.4 `sfx` (%) with max 100; fulfil step 0.25 min 0 value
6.40 `pre`; ads step 0.5 min 0 value 12 `pre`; fixed step 100 min 0 value
2400 `pre`.

`.dzc` inline style block ported as `.tsp-*` (same values): `.dzc` DM
Sans, #5D6675, bg #fff, border 1px #E6EBF3, radius 20px, padding 30px,
shadow `0 18px 44px -18px rgb(9 19 37 /.16)`; `.dzc-grid` auto-fit
minmax(210px,1fr), gap 16px; `.dzc-f` flex column gap 6px, label 700 14px
#091325 lh 1.4, `.hint` 12.5px #6B7280 lh 1.5; `.dzc-ip` relative flex,
`i` absolute left 13px 15px #6B7280, `i.sfx` right 13px; `.dzc input`
100%, 16px, #091325, bg #fff, border 1px #D9E1EE, radius 10px, padding
12px 14px lh 1.4, `.pre` padding-left 28px, `.sfx` padding-right 36px,
focus-visible outline 2px #0B5BF4 offset 1px border-color #0B5BF4;
`.dzc-out` margin-top 26px, grid auto-fit minmax(168px,1fr), gap 1px, bg
#E6EBF3, border 1px #E6EBF3, radius 14px, overflow hidden; `.dzc-o` bg
#F7F9FC, padding 18px, flex column gap 4px, `.key` bg #EFF4FD, `b` Plus
Jakarta Sans 29px 800 ls -1px lh 1.12 #0B5BF4 tabular-nums, `.key b`
35px, `.warn b` #B45309, `.good b` #0D9668, `.lb` 13px 700 #1B2437 lh
1.4, `.sb` 12.5px #6B7280 lh 1.5; `.dzc-note` margin-top 18px, 14px lh
1.7 #6B7280, `strong` #1B2437; @media ≤600px: `.dzc` padding 20px,
`.dzc-o b` 26px, `.dzc-o.key b` 30px.

**Deterministic defaults (59/21/3.4/6.40/12/2400): $17.59, 29.8%, $2.01,
$29.59, 137, $8,048** (breakRev = 2400/(17.594/59) ≈ 8048.198 →
money() rounds to 8048). The walkthrough's first-load $8,049 and the
FAQ's "about $8,050" are live's own loose wording; the clone uses the
JS-determined $8,048 and reproduces the FAQ copy verbatim. AOV 59→60:
$18.56 / 30.9% / $2.04 / $30.56 / 130 / $7,759. Second case
(80/30/2.9%/5/10/1800): $32.68, margin 40.8% (exact 40.85% — the float
gives "40.8" via toFixed(1), reproduced by using the same call), $2.32,
$42.68, 56, $4,406 (from UNROUNDED order count 1800÷32.68 ≈ 55.08 × 80,
NOT 56 × 80 = $4,480). Empty or 0 AOV: NO error — all six outputs "—".
No clear/reset control; reloading restores defaults. Display 3.4 and
6.40 — the float artefacts the walkthrough saw in the DOM
(3.4000000953674316 / 6.400000095367432) and the "[invalid]" flag on the
fulfilment field are NOT reproduced.

**Two corrections vs the Etsy clone:** (1) tile DOM order is the live
order — label, value, sub — the Etsy clone renders value first; (2) the
`$` prefix / `%` suffix affixes inside the inputs (`.dzc-ip i`) are
rendered — the Etsy clone omits them.

## Links (control, main content, 16 total / 10 unique, in order)

`/` (Home), `/resources/`, `/tools/` (breadcrumb), `/tools/` (hero pill
"Calculator"), `/shopify-agency/` (hero pill "Shopify" — walkthrough's
`/platforms/shopify/` FALSE), `#sp-calc`, `/tools/` (All tools),
`/tools/ecommerce-profit-margin-calculator/` + `/tools/average-order-value-calculator/`
(Getting-it-wrong closing), `/tools/ecommerce-profit-margin-calculator/`
(FAQ Q5 inline link), `/tools/ecommerce-profit-margin-calculator/` +
`/tools/average-order-value-calculator/` (Next cards 1–2),
`/ecommerce-audit/` (Next card 3 "Have us read the P&L" — walkthrough's
`/free-ecommerce-audit/` FALSE), `/guides/` ("All guides" — walkthrough's
`/resources/guides/` FALSE), `/ecommerce-audit/` + `/book-a-strategy-call/`
(CTA). `/free-ecommerce-audit/` and `/resources/guides/` are 0× in the
served HTML. `id="sp-calc"` is on the calculator SECTION (4c43d9b), not
the tool div.

## FAQ (from JSON-LD + accordion DOM — they match exactly)

Q1 answer is the JSON-LD version (walkthrough's Q1 is a variant). Q3 says
"about $8,050 of revenue" while the tool shows $8,048 — reproduced
verbatim; the disagreement is live. Q5 answer contains an inline link
"eCommerce profit margin calculator" →
`/tools/ecommerce-profit-margin-calculator/` (passed as ReactNode).
Single-open accordion, `rotateIcon` (rotating "+" circle). Live FAQ is a
nested accordion (`<details>`); the clone's FaqAccordion does not render
live's aria-label "Accordion. Open links with Enter or Space, close with
Escape, and navigate with Arrow Keys" (accessibility attribute only).

## Footer — CORRECTION to the prep note

The prep summary said this page's control carries the SHORT footer intro
("…grow profitably."). The freshly fetched served HTML carries the LONG
intro: "A full-service eCommerce management and marketing agency helping
online brands and marketplace sellers grow revenue across Shopify, Amazon,
WooCommerce, Walmart, TikTok Shop, eBay and Etsy." — "grow profitably"
is 0× in the served HTML. The shared Footer (LONG version) is therefore
correct for this page and was left untouched. The walkthrough's SHORT
intro is a genuine variant string (verdict OUT #12).

## Images (live files viewed 2026-12-08; ALT text does NOT match scenes)

- sp-hero-1024x640.jpg = close-up of hands placing a white
  tissue-paper-wrapped parcel into an open kraft cardboard box on a wooden
  table (NOT a warehouse merchant). NEW `tsp-hero.webp` (1920×1280).
- sp-read-1024x658.jpg = angled laptop close-up, light analytics screen
  ("Right now 32", small charts, "Top Active Pages" list), dark
  background, keyboard visible. `tef-read.webp` is a DARK dashboard and
  does NOT match → NEW `tsp-read.webp` (1920×1280).
- tm-hero-1024x640.jpg = white calculator beside a printed spreadsheet
  with green header rows. REUSED `tef-tm.webp` (viewed: same scene).
- av-hero-1024x640.jpg = small metal shopping trolley with beauty
  products (orange bottle, white/green jar, black dropper bottle) on a
  plain beige background. NEW `tsp-aov.webp` (1920×1280).
- audit-hero-1024x640.jpg = overhead hands reviewing printed charts +
  calculator at a wooden table. REUSED `tpd-audit.webp` (family precedent
  from the Etsy page; framing differs — generated file shows two people
  at a table reviewing a chart sheet with a calculator — same subject:
  audit review with charts + calculator at a wooden table; the live ALT
  "Senior strategists reviewing eCommerce performance charts during an
  audit session" matches the generated framing better than the live file).
- Live ALTs used verbatim in the clone (hero: "Merchant packing a
  customer order into a carton, the fulfilment cost a Shopify store
  carries itself"; read: "Laptop open on a desk where a store owner
  reviews plan, app and payment costs"; card 1/2/3 ALTs as in control).

## Walkthrough errors (control-proven)

Hero "image right" FALSE (image below buttons, full-width, max 860px,
16/9). Pill "Shopify" → `/platforms/shopify/` FALSE (`/shopify-agency/`).
Hero intro, calculator intro, formula callout, Reading paras 2–3,
Getting-it-wrong card bodies 1/2/4, FAQ Q1, Next card 2 + 3
descriptions, footer intro — all variant copy (12 genuine OUT).
"Reading it" / "Getting it wrong" / "Questions" eyebrows are pills, not
plain text; Reading + Getting-it-wrong H2s are CENTER, not LEFT. Next
card 3 + CTA primary → `/free-ecommerce-audit/` FALSE
(`/ecommerce-audit/`); "All guides" → `/resources/guides/` FALSE
(`/guides/`). CTA is the GRADIENT panel (walkthrough's "bright blue
panel" = the gradient). The $8,049 first-load figure is a live transient;
the JS-determined value is $8,048. The 3.4/6.40 float artefacts and the
"[invalid]" flag are DOM artefacts, not displayed copy.

## Verification

- `npm run build` exit 0; route `/tools/shopify-profit-calculator`
  rendered (2.29 kB).
- verify.py: **PASS** — copy 71/71, links 16/10 exact, H1 45px left,
  all 6 H2s 44px center @1440 (30px @390, H1 28px @390), images 5/5
  naturalWidth 1920×1280, overflow 0 @1440/@390, CTA gradient
  `linear-gradient(125deg, rgb(11, 91, 244), rgb(10, 68, 196))` radius
  28px H2 white, all 5 eyebrows pill #EFF4FD/999px/#DCE8FE, hero pills
  pill, hero img max-width 860px aspect 16/9 (rendered 860px wide),
  reading img aspect 4/3, card imgs aspect 16/10, FAQ list 806px @1440
  (70% of 1152px container content), FAQ open-each 6/6, literal
  `\u2014`/`\u2019` 0, default outputs $17.59/29.8%/$2.01/$29.59/$8,048
  present.
- verdict.py: **TOTAL 100 IN 88 OUT 12** (3 artifacts excluded:
  browser placeholder data URI, "[invalid]" flag, "how it works"
  label) — WHOLESALE variant.
- func_test.py: **PASS (19/19)** — defaults exact, AOV-60 exact,
  second case exact (incl. 40.8% and $4,406), empty/0 AOV all dashes,
  margin tile "good" @defaults, "warn" at 3.3% margin, contrib tile
  "warn" when negative, rate displays "3.4", fulfilment displays "6.40".

## Known gaps (carried)

- Created images are matching stand-ins, not pixel-identical (except
  the two reused family files).
- The clone's FaqAccordion does not render live's aria-label (see FAQ).
- Metadata "Time to read" = "Less than a minute" is the family
  convention (present in live twitter:data1 for this page: "Less than a
  minute" — verified in served HTML).
