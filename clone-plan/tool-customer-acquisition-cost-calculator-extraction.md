# Customer Acquisition Cost Calculator (Tools 15) — extraction notes

Route: `app/tools/customer-acquisition-cost-calculator/page.tsx` + `Calculator.tsx`
CSS prefix: `.tca-*` (mirrors the `.tta-*` TACoS block 1:1, including ALL base
rules, inserted immediately before `/* Footer */` in `app/globals.css`).
Live HTML: `~/workspace/tool-customer-acquisition-cost-calculator/live-tool-customer-acquisition-cost-calculator.html`
(340,878 bytes; title "Customer Acquisition Cost Calculator | Free, No Email").
Walkthrough: `~/workspace/tool-customer-acquisition-cost-calculator/walkthrough-report.md`
(audited live 2026-12-09 04:53–05:01 PST).

## Verdict

`verdict.py`: **TOTAL 63 IN 55 OUT 8**. The 8 OUT are all walkthrough-variant
strings; the page is built from control-copy.txt (served DOM / JSON-LD /
inline script). OUT: hero intro (walkthrough's "calculator splits your spend
into what you paid..." version), calculator intro tail ("Six inputs. Change
any of them..."), formula callout short version ("blended CAC is simply your
total marketing cost divided by new customers acquired."), Reading P1
("...excludes agency fees and the creative that won the customer..."),
Reading P2 ("The gap between blended and paid is not noise..."), Wrong card 1
body tail (walkthrough stops at "...needs the number to be right." — control
continues "...which is precisely the store that needs the number to be
right."), Wrong card 2 body (walkthrough "Agency fees and creative
production are costs..." vs control "Agency retainers, creative production,
photography, influencer fees and tooling are all costs..."), CTA body
(walkthrough "— and usually invisible until somebody puts the non-media costs
in." vs control ", and it is usually invisible until somebody puts the
non-media costs in."). All other walkthrough strings (including all 6 FAQ
Q&As) are IN control verbatim.

## Control-proven structure (walkthrough claims checked)

- Hero is LEFT-aligned (H1 eb2a444 text-align:start, 45px; intro
  text-align:start, 19px, max-width 800px; breadcrumb start). Hero padding
  40/70, bg #F7F9FC. Pills: TWO (Calculator → `/tools/`, Marketing →
  `/resources/`); breadcrumb ends at plain "CAC". Hero caption EXISTS
  (aa182ef, center, 13px #6B7280). Hero-img container 04ac88d has NO
  max-width cap; img radius 18px, shadow; live file `tc-hero-1024x640.jpg`
  is 1600x1000 (16/10), clone keeps 16/10.
- Hero stat strip: 4 stats (INPUTS Six / RUNS IN Your browser / EMAIL
  REQUIRED No / FORMULA Printed below). No explicit alignment rule in
  LiteSpeed CSS; the clone's `.tca-stats` flex row defaults to flex-start
  (left-aligned), matching the walkthrough's "left-aligned" claim.
- Calculator: SINGLE `.dzc` card (fields auto-fit minmax(210px,1fr),
  outputs auto-fit minmax(168px,1fr)) — the walkthrough's "inputs left
  column, outputs right 2-col grid, light-grey panel" is FALSE. 6 inputs
  with `$` prefix (class `pre`) on tc_tot / tc_paid / tc_contrib and `plain`
  on the other three; steps 100 / 1 / 100 / 1 / 0.5 / 0.1; rep value is
  "1.4" in served HTML (not the float32 artefact). Tile backgrounds from
  the inline `.dzc` styles: non-key tiles `#F7F9FC`, key tile `#EFF4FD` —
  the walkthrough's "others white" is FALSE.
- All 5 eyebrows are PILL chips (parents 128e3d1/ca2a855/0937259/0d145a9/
  2f8cf64: bg #EFF4FD, border #DCE8FE, radius 999px, padding 7px 18px 7px
  15px, margin-bottom 6px, justify-content:center) — the walkthrough's
  "plain small blue text" is FALSE for all five. All 6 H2s CENTER 44px
  (d198f25/bccad2f/bce6c37/3c3d9e8/3d1e971/dc4e90a all text-align:center) —
  the walkthrough's "Next eyebrow + H2 LEFT" is FALSE. Next head container
  6ea0351 align-items:center.
- Reading is a SPLIT (text 52% / image 43%, gap 48px, row 49917b2), 2 body
  paragraphs + 3-item checklist.
- Wrong grid is 3 columns at desktop (639eafb repeat(3,1fr), gap 22px),
  2 cols ≤1024, 1 col ≤767 — 4 cards render 3+1. Icon tiles framed solid
  #0B5BF4, 46px; icons (inline SVG `e-fas-*` in served HTML): user-plus,
  file-invoice-dollar, chart-pie, hourglass-half. Closing paragraph sits
  at the END of the Wrong section, built as `.tca-closing` like
  `.tta-closing`; link "marketing guide" → `/guides/ecommerce-marketing/`.
- Next card 1 link is `/tools/ecommerce-profit-margin-calculator/`
  (walkthrough's `/tools/profit-margin-calculator/` is 0x in control);
  card 3 link is `/ecommerce-audit/` (walkthrough's `/free-ecommerce-audit/`
  is 0x). FAQ Q6 link is `/tools/customer-lifetime-value-calculator/`
  (walkthrough's `/tools/lifetime-value-calculator/` is 0x).
- CTA is the GRADIENT panel (inner container 807dc57:
  linear-gradient(125deg,#0B5BF4,#0A44C4), radius 28px, padding 72px 56px);
  buttons → `/ecommerce-audit/` + `/book-a-strategy-call/`. The
  walkthrough's "SOLID, no gradient" and its `/free-ecommerce-audit/` +
  Calendly `/strategy-call` destinations are FALSE.
- FAQ 70%/880px (88% ≤1024, 100% ≤640), answers 15.5px/1.72, 70ch — the
  dz-site-fixes inline n-accordion rule. The "keyboard hint" is the
  n-accordion widget's aria-label only, NOT printed text — not rendered
  (FaqAccordion aria-label gap, same as Tools 03/07-14).
- Footer intro is LONG in control; shared Footer untouched. Header CTA is
  Calendly `/30min` (1× in control; `/strategy-call` 0×); Header untouched.
  "desktop" appears 1× in control inside a JSON settings blob (sticky_on)
  — NOT page text; not reproduced.
- Desktop section padding 100px / CTA wrapper 90px 0 100px (5× 100/100 +
  1× 90/100 in live LiteSpeed CSS).

## Calculator (live script ported 1:1 — see Calculator.tsx)

- `g()`: parseFloat, empty/non-numeric → 0. `money()`: USD currency, no
  decimals, "—" when not finite. `num()`: toFixed(d), "—" when not finite.
- blended = cust>0 ? tot/cust : NaN; paidCac = pcust>0 ? paid/pcust : NaN;
  orders = rep>0 ? rep : 1; be1 = contrib; be12 = contrib*orders; headroom
  = isFinite(blended) ? be12-blended : NaN; payback = contrib>0 &&
  isFinite(blended) ? blended/contrib : NaN.
- Blended tile (key) gets " warn" iff finite headroom && headroom<0.
  Headroom tile gets " good" iff finite headroom>0, " warn" iff finite
  headroom<=0, plain iff headroom is NaN. Only the VALUE colour changes
  (warn #B45309, good #0D9668); the key tile keeps its #EFF4FD background.
- New customers 0/empty → blended "—", headroom "—", payback "—"; paid CAC
  and both break-evens keep values (they do not depend on cust). rep
  0/empty → orders falls back to 1, so be12 == be1.
- `func_test.py` ALL PASSED (15/15): defaults $43 / $46 / $26 / $36 / -$6 /
  1.65 (blended warn, headroom warn); total-only 18000→20000 → $48 / $46 /
  $26 / $36 / -$11 / 1.83; second case 10000/500/5000/200/$40/2 → $20 /
  $25 / $40 / $80 / $60 / 0.50 (blended plain, headroom good/green); cust
  0 and cust empty → — / $25 / $40 / $80 / — / — (both tiles plain).
  Live update, no calculate button.

## Verification

- `npm run build` exit 0; route `/tools/customer-acquisition-cost-calculator`
  present (1.97 kB).
- `verify.py` ALL PASSED: copy 75/75, links exact (incl. no
  `/free-ecommerce-audit/`, no `/tools/lifetime-value-calculator/`, no
  `/tools/profit-margin-calculator/`), FAQ 6/6 open-each + single-open +
  list 806.39px @1440 + answers 15.5px/1.72, images 5/5 naturalWidth after
  full slow scroll, overflow 0 @1440/@390, H1 45px left, H2s 44px center
  (6), eyebrows pill #EFF4FD/999px (5), CTA gradient + radius 28px + white
  H2, sections 100px / CTA 90-100px @1440, calculator computed styles
  (card 1px/20px/30px/shadow, field grid, inputs 1px/10px/12px, key tile
  #EFF4FD + 35px amber value at defaults, headroom amber -$6, non-key tile
  #F7F9FC), literal `\u2014`/`\u2019` count 0 in built HTML.
- `verdict.py`: TOTAL 63 IN 55 OUT 8 (see above).

## Images (5/5)

- Hero: REUSE `tlv-tc.webp` (viewed: hands working through acquisition
  cost figures on paper with calculator and pen, laptop at edge — exactly
  the live `tc-hero` scene; the file carries invented "ACQUISITION COST"
  property-line text on the paper, a known stand-in gap carried over from
  Tools 14). No hero generation needed.
- Reading: NEW `tca-read.webp` (viewed: team of three at a desk reviewing
  marketing spend reports with a laptop dashboard; on-screen chart text is
  small invented gibberish).
- Next card 1: REUSE `tdp-margin.webp` (live `tm-hero`).
- Next card 2: NEW `tca-roas.webp` (viewed: laptop showing a paid-media
  analytics dashboard with charts, notebook and pen beside it; screen
  labels are invented gibberish).
- Next card 3: REUSE `tpd-audit.webp`.
- Dead `media-generation-*.json` sidecars in `public/images/` deleted.

## Known gaps

- Created images are matching stand-ins, not pixel-identical (see above).
- FaqAccordion does not render live's n-accordion aria-label (accessibility
  attribute only), same as Tools 03/07-14.
- FAQ answers render as bare text (no `<p>` wrapper), so the 70ch
  max-width rule (which targets `.faq-a p`) does not apply — same as LTV;
  answers are 15.5px/1.72 per the `.tca-page .faq-a` rule.
- FAQ questions render as `<button><span>` vs live H3 (family-wide).
- Shared-header 1024px overflow exists across pages (header-only, flagged
  to Alif 2026-11-30).
