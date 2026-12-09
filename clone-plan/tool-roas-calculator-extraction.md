# Tools 16 — ROAS Calculator — extraction notes

Source: https://dazzlecommerce.com/tools/roas-calculator/ (live served HTML
`live-tool-roas-calculator.html`, 338,859 bytes; walkthrough
`walkthrough-report.md`, audited live 2026-12-09 05:01–05:12 PST).
Built from CONTROL (served HTML + JSON-LD + accordion DOM + LiteSpeed CSS),
not walkthrough wording. Route: `app/tools/roas-calculator/` (page.tsx +
Calculator.tsx), CSS prefix `.tro-*` in `app/globals.css`.

## Variant verdict

99th wholesale variant (verdict.py TOTAL 79 IN 73 OUT 6). The 6 OUT are
all genuine walkthrough errors/variants — the page was built from control:

1. Hero pill 2: walkthrough `/services/ppc-management/` — 0× in control.
   Control: `Paid media` → `/ecommerce-ppc/` (control line 263).
2. Reading P1 (walkthrough): "…its own rules, so their figures overlap in
   ways no report shows you. The only number that cannot be inflated is the
   one built from your own order system." — 0× in control. Control P1:
   "Each platform decides for itself which orders it caused, using its own
   attribution window and its own modelling. Neither is dishonest, and both
   will happily claim the same order. That is why the fifth output matters:
   if the channels together claim more revenue than the store actually took,
   the combined figure is inflated by however much they overlap."
3. Reading P2 (walkthrough): "…the revenue figure comes from your own back
   office rather than a platform. It is the one to watch for the business,
   even when it moves slower than a campaign figure." — 0× in control.
   Control P2: "Blended ROAS — total store revenue over total media spend,
   sometimes called MER — cannot be double-counted, because the numerator
   comes from your own back office. It is a blunter instrument, and it
   includes revenue the advertising had nothing to do with, but it moves
   when the business moves. Use channel figures to steer and the blended
   figure to judge."
4. Wrong card 1 body (walkthrough): "…The paid share of store revenue shows
   how far over the line they are." — 0× in control. Control: "Two
   platforms claiming the same order produce a total larger than the
   business took. The paid share output flags it the moment it goes over
   100%."
5. Wrong card 2 body (walkthrough): "…the ROAS they report is too high by
   the return rate." — 0× in control. Control: "Platforms report the order
   at checkout, not after the return. On a category with meaningful returns
   this reorders which campaigns look best."
6. Wrong card 4 body (walkthrough): "Holding prospecting to the same target
   as retargeting is how accounts quietly shrink." — 0× in control.
   Control: "Retargeting re-converts people other campaigns already
   reached, so it always wins on ROAS. Holding prospecting to that target
   is how growing accounts stop growing."

## Walkthrough structural claims proven FALSE in control

- Calculator eyebrow "The calculator" is a PILL (icon-list widget e11ff06
  inside pill container ba36897: border #DCE8FE, radius 999px, padding
  7px 7px 15px 18px, justify-content center, elementor-align-center) —
  NOT plain blue small-caps left. Same pill-container pattern for Reading
  (3c7d1e1/e508e2c), Wrong (2dc66b8/3c6f884), FAQ (4da1494/e33ad65), Next
  (090545b/66cfc08). Eyebrow icons (live SVG classes): calculator +
  wrong = fa-layer-group, reading = fa-book-open, FAQ = fa-circle-question
  (`<i class="fas fa-circle-question">`), next = fa-forward.
- Calculator H2 is CENTRE 44px (widget c6e744b), not left. All 6 H2s centre
  44px/800/1.15/-1px; H1 widget d6a6dff 45px/800/1.12/-1.5px LEFT; CTA H2
  e5aec16 44px centre, white #FFF.
- CTA panel 24d49b4 is the GRADIENT linear-gradient(125deg,#0B5BF4,#0A44C4),
  radius 28px, padding 72px 56px — walkthrough "solid bright blue" FALSE.
  Buttons: white 877d7aa (fa-calendar-days) → /ecommerce-audit/; ghost
  d2fb530 (fa-arrow-right) → /book-a-strategy-call/.
- Calculator layout is a single auto-fit grid card (`.dzc-grid`
  auto-fit minmax(210px,1fr)), NOT left-inputs/right-outputs split.
- Wrong grid is 3-col (4th card wraps), icons are elementor-widget-icon,
  view-framed, SOLID #0B5BF4 bg, #EFF4FD icon, padding 13px, radius 13px,
  20px (tile 46px): card 1 e-fas-clone, card 2 fas fa-rotate-left, card 3
  e-fas-percent, card 4 e-fas-bullseye.
- "desktop" occurs only inside a JSON settings blob
  (`"sticky_on":["desktop","tablet","mobile"]`) — NOT page text; not
  reproduced.
- Footer Site Map IS `/site-map/` in control (3×); shared Footer already
  carries it. Header CTA is Calendly `/30min` (1×); `/strategy-call/` 0×.
  Footer intro LONG; shared Footer untouched.

## Control-proven structure

- Hero: breadcrumb Home / Resources / Tools / plain "ROAS"; pills
  Calculator → /tools/, Paid media → /ecommerce-ppc/ (separate pill
  containers d03b179/5c48dbf, border #E6EBF3, radius 999px, padding
  6px 13px); H1 left 45px; intro (see copy audit); stat strip box 9d77109
  (border #E6EBF3, radius 18px, padding 24px): INPUTS Six / RUNS IN Your
  browser / EMAIL REQUIRED No / FORMULA Printed below; buttons "Go to the
  calculator" → #tz-calc (solid blue bd3c290, fa-calculator, 16px/700,
  radius 12px, padding 17px 28px, shadow) + "All tools" → /tools/ (white
  outline 86ed47c, fa-arrow-right); hero image below, container 251623d
  max-width 860px centred, img 16/9 (4/3 ≤767); caption exists.
- Hero section 0da23a4: padding 40px 0 70px, gap 14px, bg #F7F9FC.
- Calculator section id `tz-calc` (container 4100795). 6 inputs, 6 outputs.
- Reading: split 52%/43% (containers 945d71d/212573b), image 12f2628 4/3
  (16/10 ≤767), checklist 3, no terminal punctuation.
- Getting it wrong: 3-col grid, 4th wraps; closing paragraph with link
  "PPC guide" → /guides/ecommerce-ppc/.
- FAQ: 6 Q&A from JSON-LD + accordion DOM (walkthrough matches verbatim
  once tags stripped). Inline links Q1 "ROAS definition" →
  /resources/glossary/roas/, Q3 "break-even ROAS calculator" →
  /tools/break-even-roas-calculator/, Q5 "ROI calculator" →
  /tools/ecommerce-roi-calculator/, Q6 "break-even ACoS calculator" →
  /tools/break-even-acos-calculator/. Keyboard hint is the n-accordion
  aria-label only (FaqAccordion aria-label gap remains).
- Next: card 1 CALCULATOR "Break-even ROAS calculator" →
  /tools/break-even-roas-calculator/; card 2 CALCULATOR "eCommerce ROI
  calculator" → /tools/ecommerce-roi-calculator/; card 3 DEFINITION
  "What is ROAS?" → /resources/glossary/roas/ (analytics workspace image,
  NOT the audit scene). "All guides" → /guides/ (button 105f20c, same
  outline style as hero "All tools").
- Sections: 5× 100/100 (0197e6d, 2892510, 4100795, 972eadd, e8cbc7f) +
  CTA 90/100 (ba3212a). FAQ list 70%/880px (88% ≤1024, 100% ≤640),
  answers 15.5px/1.72, max-width 70ch (dz-site-fixes inline CSS).

## Calculator (ported 1:1 from the live inline script)

- Inputs: tz_sa 12000, tz_ra 48000, tz_sb 6000, tz_rb 15000, tz_tot 90000,
  tz_tgt 4 (steps 100/100/100/100/100/0.1; target is `sfx` "x", others
  `pre` "$").
- roasA = sa>0 ? ra/sa : NaN; roasB = sb>0 ? rb/sb : NaN;
  combined = spend>0 ? paidRev/spend : NaN;
  blended = spend>0 && tot>0 ? tot/spend : NaN;
  share = tot>0 ? paidRev/tot*100 : NaN;
  maxSpend = tgt>0 ? paidRev/tgt : NaN.
- money() USD 0dp, pct() 1dp, num() 2dp + "x", dash (char 8212) if not
  finite. Empty/non-numeric parses as 0.
- COMBINED tile is the key tile: `"dzc-o key"` + `" warn"` iff combined
  finite && tgt>0 && combined<tgt. SHARE tile warns iff share>100. No
  green class anywhere. Only the value colour changes (warn #B45309);
  key tile keeps #EFF4FD background.
- Defaults: 4.00x / 2.50x / 3.50x / 5.00x / 70.0% / $15,750 (Combined amber).
  Spend-A-only 12000→15000: 3.20x / 2.50x / 3.00x / 4.29x / 70.0% /
  $15,750. Second case 10000/50000/5000/10000/80000/5: 5.00x / 2.00x /
  4.00x / 5.33x / 75.0% / $12,000. Channel A spend 0/empty: Channel A
  ROAS "—" only, Combined 10.50x, Blended 15.00x, rest keep values.
  Share 126.0% (total 50000) → share tile warns, value amber.
- Fully live, no calculate button.

## Images (5)

- Hero NEW `tro-hero.webp` (1792×1344): hand pressing keys on a black
  desk calculator over printed charts/notebook — matches live tz-hero.
  Alt: "Calculating return on ad spend at a desk beside channel
  performance charts".
- Reading NEW `tro-read.webp` (1792×1344, landscape redo after a first
  portrait generation): grey laptop corner beside printed spreadsheet
  pages with charts — matches live tz-read. Alt: "Channel-reported
  revenue printouts laid out beside a laptop showing the store total".
- Next 1 REUSE `tca-roas.webp` (from CAC Tools 15; alt matches exactly):
  "Laptop showing paid media performance analytics" — live
  uk-paid-media.
- Next 2 NEW `tro-roi.webp` (1792×1344): calculator resting on a campaign
  performance report — matches live ti-hero. Alt: "Calculator resting on
  a campaign performance report, working out marketing return on
  investment". NOTE for Tools 17 (eCommerce ROI Calculator): its hero
  image has this same alt — reuse `tro-roi.webp` there.
- Next 3 NEW `tro-analytics.webp` (1792×1344): analytics workspace with
  eCommerce performance charts on a large monitor — matches live
  mena-channel-growth. Alt: "Analytics workspace showing eCommerce
  performance charts".
- Known gaps: chart/dashboard on-screen text in tro-hero/tro-read/
  tro-roi/tro-analytics is small invented gibberish (illegible at display
  size); matching stand-ins, not pixel-identical. FaqAccordion aria-label
  gap remains (same as Tools 03/07–15).

## Verification

- `npm run build` exit 0; route `/tools/roas-calculator` present.
- verify.py ALL PASSED: copy 79/79, links exact (18 links), FAQ open-each
  6/6 + single-open, FAQ list 806.39px @1440, answers 15.5px/1.72, images
  5/5 naturalWidth, overflow 0 @1440/@390, H1 45px left, H2s 44px centre
  (6), eyebrows pill #EFF4FD/999px (5), CTA gradient + radius 28px + white
  H2, section padding 100px / CTA 90px, calc card 1px/20px/30px/shadow,
  field grid, inputs 1px/10px/12px, key (Combined) tile #EFF4FD + 35px
  amber 3.50x, share blue 70.0%, non-key tiles #F7F9FC, hero img 16/9
  max-width 860px, reading img 4/3, literal \u2014/\u2019 count 0.
- verdict.py TOTAL 79 IN 73 OUT 6 (all 6 OUT genuine walkthrough errors).
- func_test.py ALL PASSED (21 checks): defaults, spend-A-only, second
  case, target-3 plain Combined, spend-A 0/empty, share 126.0% warn,
  no calculate button.
- Full-page screenshot at 1440 checked: hero, calculator card, CTA
  gradient panel and footer all render as designed.
