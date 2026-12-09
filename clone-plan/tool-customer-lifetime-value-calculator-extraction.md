# Customer Lifetime Value Calculator — extraction note (Tools 14)

Route: `app/tools/customer-lifetime-value-calculator/` (`page.tsx` + `Calculator.tsx`).
CSS prefix `.tcl-*` (new block in `app/globals.css`, immediately before `/* Footer */`,
mirrors the `.tta-*` TACoS block 1:1 except where CLV control differs).
Live source: `~/workspace/tool-customer-lifetime-value-calculator/live-tool-customer-lifetime-value-calculator.html`
(340,692 bytes, title "Customer Lifetime Value Calculator | Free, No Email").
Walkthrough: `~/workspace/tool-customer-lifetime-value-calculator/walkthrough-report.md`
(audited live 2026-12-09 04:09–04:17 PST). Control-copy:
`~/workspace/tool-customer-lifetime-value-calculator/control-copy.txt`.

## Built from control, not the walkthrough

The walkthrough is a wholesale variant in many places. Everything below is
proven in the served HTML + LiteSpeed CSS (widget ids in parentheses).
`verdict.py` (walkthrough copy strings vs served HTML): **TOTAL 96 IN 58 OUT 38**
(parent re-runs and uses parent numbers; the OUT list is padded with report
scaffolding fragments — the genuine variant copy is the Reading paragraphs,
all 4 Wrong-card bodies, the formula callout, the CTA body/solid claim and
the slug claims).

### Walkthrough claims proven FALSE in control

- **Calculator eyebrow "plain small blue text, LEFT, not a pill" — FALSE.**
  All 5 eyebrows are pill chips (parents bg `#EFF4FD`, border `#DCE8FE`,
  radius 999px, padding 7px 15px/18px, margin-bottom 6px).
- **Calc/Reading H2s LEFT — FALSE.** All 6 H2s are CENTRE 44px
  (calc `1c6c04c`, Reading `798ae3f`, Wrong `ce0edf2`, FAQ `81fc333`,
  Next `f2117bb`). H1 `853a00d` LEFT 45px.
- **Reading has 3 body paragraphs — FALSE.** Control has 2: P1 (revenue
  instead of contribution; lifespan five years) and P2 (time/discounting;
  PV tile turns amber). Walkthrough P2/P3 merge into control P2.
- **Wrong-card bodies — variant on all 4 cards.** Control endings:
  card 1 "...only the contribution is yours, and the gap is the whole
  margin structure of the business."; card 2 "...If your cohort data shows
  most customers stop after eighteen months, using three years doubles the
  answer."; card 3 "...Segment by acquisition channel first — the cheapest
  channel often delivers the worst cohort."; card 4 "...The present value
  and payback tiles exist so that decision is taken deliberately rather
  than discovered later."
- **Formula callout "what the conversion costs you" — FALSE.** Control:
  "what the **convention** costs you" (build control verbatim).
- **CTA solid bright blue — FALSE.** CTA panel container `5b207cb` is the
  **gradient** (`linear-gradient(125deg,#0B5BF4,#0A44C4)`), radius 28px,
  padding 72px 56px; wrapper `b04cd38` 90/100. Buttons: Request the Free
  Audit → `/ecommerce-audit/` (3× in HTML), Book a Strategy Call →
  `/book-a-strategy-call/` (4×). `/free-ecommerce-audit/` is **0×** in
  served HTML. CTA body control: "It usually is, and the honest figure is
  usually shorter. The free audit rebuilds it from your own cohorts rather
  than from a number somebody picked."
- **Next card 3 → `/free-ecommerce-audit/` — FALSE.** Control:
  card 1 → `/tools/customer-acquisition-cost-calculator/` (not
  `/tools/cac-calculator/`, 0×), card 2 →
  `/tools/ecommerce-profit-margin-calculator/` (not
  `/tools/profit-margin-calculator/`, 0×), card 3 → `/ecommerce-audit/`.
  FAQ Q6 link "CAC calculator" →
  `/tools/customer-acquisition-cost-calculator/`.
- **Header CTA `/book-a-strategy-call/` — FALSE.** Control header CTA is
  Calendly `https://calendly.com/dazzlecommerce/30min` (1×);
  `/strategy-call/` 0×. Shared Header untouched.
- **Footer SHORT variant — FALSE.** Footer intro is LONG in control
  ("grow revenue across Shopify, Amazon, WooCommerce, Walmart, TikTok Shop,
  eBay and Etsy"). Shared Footer untouched.
- **Keyboard hint printed above questions — FALSE.** It is the n-accordion
  widget's `aria-label` only (1×). Not rendered (FaqAccordion gap, same as
  Tools 03/07–13).
- **Stray "desktop" text — NOT page text.** "desktop" 1× only inside a JSON
  settings blob (`sticky_on`). Not reproduced.
- **Reading checklist item 1 / "no Reading H3"** — the walkthrough's
  structural notes are otherwise consistent with control; checklist 3 items
  verbatim.

### Control-proven structure

- Breadcrumb plain "Lifetime value" (Home › Resources › Tools › Lifetime
  value). Two hero pills: Calculator → `/tools/`, Retention →
  `/guides/customer-retention/`. H1 LEFT "Customer Lifetime Value
  Calculator". Hero intro verbatim (control-copy.txt). Buttons "Go to the
  calculator" → `#tv-calc` + "All tools" → `/tools/`. Stat strip:
  INPUTS Six / RUNS IN Your browser / EMAIL REQUIRED No / FORMULA Printed
  below. Hero image below text full-width + caption EXISTS ("A lifetime
  value you cannot finance is a forecast, not an asset.").
- Hero image container `2056d09` max-width 860px, img 16/9. Reading image
  `232c67a` 4/3. Next card images `dab2455`/`e1b371c`/`4b79dd2` 16/10.
  Reading split: text 52% (`6648f71`) / image 43% (`a2565ce`), gap 48px,
  row `c8cad8b`. Wrong grid `d5503dd` 3-col, gap 22px. Wrong icon tiles
  framed solid `#0B5BF4`, 46px, pale `#EFF4FD` icon, 20px svg.
  Checklist icon green `#0D9668`.
- Sections: 5× 100/100 + 1× 90/100 CTA in LiteSpeed CSS.
- FAQ: LiteSpeed n-accordion rule — width 70%!important / max-width 880px
  (88% ≤1024, 100% ≤640); answers 15.5px/1.72, max-width 70ch; item title
  17px/700, padding 22px 26px; icon 26px circle `#EFF4FD`, rotates 45° when
  open. Widget `fd8c383`, section `14dfd14` 100/100. FAQ copy is the
  walkthrough's 6 Q&A verbatim (JSON-LD + accordion DOM agree).
- Closing paragraph sits at the END of the Wrong section (built as
  `.tcl-closing` like `.tdp-closing`/`.tta-closing`): links "retention
  guide" → `/guides/customer-retention/` and "LTV calculator" →
  `/tools/ltv-calculator/` (different slug from this page — control
  verbatim).
- Metadata: `data1` "Less than a minute"; description "Work out lifetime
  contribution, its present value, the LTV to CAC ratio and how long
  acquisition takes to pay back. Free, no email, formula on the page."
- Site Map href `https://dazzlecommerce.com/site-map/` (shared Footer
  `/site-map/`). Locations nav `/locations-we-serve/` (4×); `/locations/` 0×.

## Calculator (script ported 1:1 from served HTML)

Inputs (ids as live): `tv_aov` $80 (`pre` $), `tv_cm` 32% (`sfx` %),
`tv_freq` 1.9 (plain), `tv_yrs` 2.5 yr (`sfx` yr), `tv_cac` $43 (`pre` $),
`tv_disc` 10% (`sfx` %).
Formulas: `perYear = aov*(cm/100)*freq`; `ltv = perYear*yrs`;
`pv = (d>0 && yrs>0) ? perYear*(1-(1+d)^-yrs)/d : ltv`;
`ratio = cac>0 ? ltv/cac : NaN`; `months = perYear>0 ? cac/(perYear/12) : NaN`;
`lifeOrders = freq*yrs`. Money: USD, 0 decimals; ratio 2dp; months 1dp;
orders 2dp. `num()`/`money()` return "—" when not finite.
Tile classes: ratio tile is the **key** tile (`tcl-o key`, 35px, `#EFF4FD`
bg) + `warn` iff finite ratio and ratio ≤ 1. PV tile `tcl-o` + `warn` iff
finite pv and cac > 0 and pv < cac. Other four tiles always plain blue.
Only the VALUE colour changes (warn `#B45309`); tile backgrounds never
change. No "good" branch exists in the live script.

Verified cases (`func_test.py`, 17/17 PASS):
- Defaults: $49 / $122 / $103 / 2.83 / 10.6 / 4.75; ratio 2.83 plain blue,
  PV $103 plain blue (103 > 43).
- AOV-only 80→100: $61 / $152 / $129 / 3.53 / 8.5 / 4.75 unchanged.
- Second case 100/40%/3/4yr/$50/5%: $120 / $480 / $426 / 9.60 / 5.0 / 12.00.
- AOV 0/empty (from defaults): $0 / $0 / $0 / 0.00 / "—" / 4.75 — only
  Months dashes; ratio 0.00 and PV $0 both amber.
- Fully live, no calculate button; updates on typing.

## Images (5)

| Slot | File | Status |
|---|---|---|
| Hero | `tlv-tv.webp` | REUSE (LTV hero; overhead white desk, calculator, "Monthly Budget" papers, pastel pens — matches live `tv-hero-1024x577.jpg`) |
| Reading | `tcl-read.webp` | NEW — viewed: woman's hands, black calculator with red buttons, printed chart papers on wooden desk; matches live `tv-read-1024x658.jpg` (hand with gold pen, printed figures, grey calculator red buttons, black laptop) |
| Next 1 (CAC) | `tlv-tc.webp` | REUSE — **viewed**: hand with gold pen on an "ACQUISITION COST" sheet, grey calculator with red buttons bottom-left, black laptop right; matches live `tc-hero-1024x640.jpg`. This is the same live file the LTV page's card 1 already stands in for. (A `tcl-cac.webp` was generated for this slot first, then deleted as a duplicate once the reuse was confirmed by viewing the actual file.) |
| Next 2 (margin) | `tdp-margin.webp` | REUSE — **viewed**: white calculator reading "12480.00" beside green-header spreadsheet, laptop, plant; matches live `tm-hero-1024x640.jpg` |
| Next 3 (audit) | `tpd-audit.webp` | REUSE (shared audit scene) |

Known gaps: `tcl-read` calculator keys carry small invented glyphs;
`tlv-tc` sheet carries invented "ACQUISITION COST / $1,334,900.00"
figures; `tdp-margin` display reads "12480.00" + invented spreadsheet
gibberish (known from Discount). Images are matching stand-ins, not
pixel-identical. No dead `media-generation-*.json` sidecars remain.

## Verification

- `npm run build` exit 0; route `/tools/customer-lifetime-value-calculator/` present.
- `verify.py` — **ALL PASS**: copy audit 79/79 (full sentences,
  entity-aware; includes title/meta/alts + collapsed-FAQ DOM text —
  innerText-only audit was 66/76 with the 10 misses all proven artefacts:
  meta title/description, joined stat line, one image alt, 6 collapsed
  FAQ answers); links 10/10 exact, no variant slugs; overflow 0 @1440/@390;
  H1 45px left; all 6 H2s 44px centre; 5 eyebrows pill `#EFF4FD`/999px;
  CTA gradient + radius 28 + white H2; FAQ list 806.4px @1440; FAQ 6/6
  open-each single-open; answers 15.5px/1.72; images 5/5 naturalWidth>0;
  calculator computed styles (card 1px/20px/30px/shadow, grid, inputs
  1px/10px/12px, key value 35px blue); sections 100px + CTA 90/100 @1440;
  hero-img capped 860px; literal `\u2014`/`\u2019` count 0.
- `func_test.py` — **17/17 PASS** (defaults, AOV-only, second case,
  AOV 0/empty, warn classes, no calculate button, restore defaults).
- `verdict.py` — TOTAL 96 IN 58 OUT 38 (see "Built from control" above).

## Notes for the parent / next page

- Do NOT push from this agent; code + images await parent push + blob
  verification. Records (STATUS.md / RECORD_REGISTER.md / MEMORY.md) not
  touched by this agent.
- FaqAccordion aria-label gap remains (same as Tools 03/07–13).
- Next page (Tools 15, CAC calculator) can reuse `tlv-tc.webp` as its
  hero image — it is the stand-in for live `tc-hero-1024x640.jpg`.
