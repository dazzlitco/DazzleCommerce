# Tools 13 — Conversion Rate Calculator — extraction

- Live URL: https://dazzlecommerce.com/tools/conversion-rate-calculator/
- Clone route: /tools/conversion-rate-calculator/
- Meta title: "Conversion Rate Calculator: Full Funnel | Free, No Email"
- Control: live-tool-conversion-rate-calculator.html (341,205 bytes, fetched
  2026-12-09; re-fetch byte-identical). Walkthrough: walkthrough-report.md.
- Verdict: WHOLESALE variant (count in verdict.py output). The walkthrough is
  wrong on ~25 points; every string below is control-proven.

## Walkthrough errors (all built from control instead)
- Hero pill 2 -> /conversion-rate-optimization/ (walkthrough said
  /resources/statistics/ecommerce-conversion-rate/ — that URL is the hero-intro
  inline link only, 1x in control).
- All 5 eyebrows are PILL chips (walkthrough said Reading/Wrong/Next were
  plain labels). All 6 H2s CENTER 44px (walkthrough said Reading/Wrong H2s
  LEFT). Reading split header is centered (61ddc94 align-items:center).
- Wrong grid is 3-col desktop, 2 <=1024, 1 <=767 (walkthrough said 4-column).
- CTA is the GRADIENT panel (walkthrough said solid bright blue); second CTA
  button is a GHOST button (transparent, 2px white/.42 border), not dark/navy.
  White CTA button icon is fa-calendar-days (like TACoS), ghost is arrow-right
  after the text.
- Hero intro, formula note, Reading P1/P2, all 4 Wrong-card bodies, FAQ Q4/Q5/Q6
  and the Wrong closing paragraph are VARIANT in the walkthrough — control
  versions built (see control-copy.txt).
- Hero image container IS capped at 860px and centered, img forced 16/9
  (4/3 <=767) — live inline dz-site-fixes rules. TACoS had no cap, 16/10.
- Reading image forced 4/3 desktop, 16/10 <=767 (live inline rules).
- Next card 2 alt is NOT truncated in control (full alt built).
- Header CTA is Calendly /30min (walkthrough said /strategy-call — 0x in
  control). Footer intro LONG. Nav Locations -> /locations-we-serve/
  (walkthrough wrote /locations/). Site Map -> /site-map/ (walkthrough wrote
  /sitemap_index.xml/). "desktop" 3x in control is a JSON blob, a checklist
  item and a Wrong-card body — NOT stray page text; not reproduced.
- FAQ Q4/Q5/Q6 answers in the walkthrough are rewritten variants; control
  answers taken from JSON-LD + accordion DOM.
- CORRECTION (found by direct grep during build): the handoff's "control
  Q1/Q2/Q3" ("What is a good conversion rate for an eCommerce store?" /
  "Is my conversion rate low because of traffic or because of the store?" /
  "How much data do I need before the number means anything?") do NOT exist
  in the served HTML (0x each). The walkthrough's 6 FAQ Q&A match JSON-LD +
  accordion DOM exactly — all 6 questions and answers are 1x in control.
  The page was first drafted with the invented Q1-Q3 and fixed to the real
  JSON-LD FAQ before verification. The walkthrough FAQ is CORRECT on this page.

## Structure (control-proven)
- Hero: breadcrumb Home › Resources › Tools › plain "Conversion rate"; two
  pills; H1 LEFT 45px; intro 19px/1.7/#5D6675 max-width 800 with inline link
  "published benchmarks by industry" -> /resources/statistics/ecommerce-conversion-rate/;
  stat strip (white card, border #E6EBF3, radius 16, padding 18/22, items 22%):
  INPUTS Six / RUNS IN Your browser / EMAIL REQUIRED No / FORMULA Printed below;
  buttons "Go to the calculator" -> #tn-calc (fa-calculator, solid blue radius 12)
  + "All tools" -> /tools/ (arrow-right after text, white, 2px #D9E1EE);
  hero image below, full-width container capped 860px, caption "The average is
  the number that hid the problem. The step rates are the number that finds it."
  Hero section bg #F7F9FC, padding 40/70.
- Calculator #tn-calc: eyebrow pill "The calculator" (fa-layer-group); H2
  "Your conversion rate, step by step"; intro; 6 inputs (grid auto-fit
  minmax(210px,1fr) — five in a row, AOV wraps); only AOV has "$" prefix;
  defaults 120000 / 54000 / 9800 / 5200 / 2160 / $80; outputs 1.8% / 45.0% /
  18.1% / 53.1% / 41.5% / $17,280. Tile colours FIXED per tile in the served
  HTML: key blue, first three plain blue, Finished checkout GREEN, Value of a
  10% lift AMBER — the live script never toggles classes. Formula note built
  verbatim from control (walkthrough version is a variant).
- Reading it: split text 52% / image 43%, gap 48px; checklist 3 items
  (blue checks); image tn-read.jpg.
- Getting it wrong: 4 cards, 3-col grid; icons code-branch, chart-line,
  chart-line, flask (cards 2 and 3 BOTH use chart-line in control); closing
  paragraph with links to /guides/ecommerce-cro/ and
  /tools/ecommerce-revenue-calculator/ at the end of the section (.tcn-closing).
- FAQ: 6 Q&A from JSON-LD + accordion DOM; n-accordion 70%/880px (88% <=1024,
  100% <=640); answers 15.5px/1.72, 70ch; title 17px/1.45; single-open, all
  collapsed; aria-label only (known FaqAccordion gap).
- Next: 3 cards (img radius 12, 16/10); "All guides" -> /guides/.
- CTA: gradient panel (inner .container), radius 28, padding 72/56; H2 "Know
  which step is leaking but not why?"; buttons "Request the Free Audit" ->
  /ecommerce-audit/ (white, calendar-days icon before text) + "Book a Strategy
  Call" -> /book-a-strategy-call/ (ghost, arrow-right after text).
- Sections 100/100 desktop (72/72 <=1024, 56/56 <=767); CTA wrapper 90/100.

## Calculator behaviour (live script ported 1:1)
- cvr=sess>0?orders/sess*100:NaN; viewRate=sess>0?views/sess*100:NaN;
  cartRate=views>0?carts/views*100:NaN; startRate=carts>0?check/carts*100:NaN;
  completeRate=check>0?orders/check*100:NaN; lift=(orders>0&&aov>0)?
  orders*0.1*aov:NaN. pct()=toFixed(1)+"%", "—" if !finite; money()=locale USD 0dp.
- Sessions 120000->100000: 2.2% / 54.0% / 18.1% / 53.1% / 41.5% / $17,280.
- Second case 50000/30000/6000/3000/1500/120: 3.0% / 60.0% / 20.0% / 50.0% /
  50.0% / $18,000.
- Sessions 0/empty: Conversion "—", Reached "—", other four KEEP values.

## CSS
- Prefix .tcn-*, new block before /* Footer */, mirrors the actual .tta-*
  block 1:1 including ALL base rules + desktop 100px section / 90/100 CTA
  rules. Per-page diffs: hero-img max-width 860px centered, img 16/9 (4/3
  <=767); split-img img 4/3 (16/10 <=767).
- Calculator uses prefixed .tcn-* classes only (Tools 08 lesson).

## Images
- tcn-hero.webp (NEW): woman in a green top at a desk, laptop showing an
  online storefront, plant and desk items. tdp-cro.webp did NOT match.
- tcn-read.webp (NEW): woman in a white blouse and black vest at a desk,
  laptop showing a storefront, plant and notebook.
- tcn-cart.webp (NEW): laptop keyboard close-up with eyeglasses and payment
  cards on the palm rest, wooden desk.
- tcn-cro.webp (NEW): close-up of hands with red nail polish holding a
  payment card over a laptop keyboard at online checkout.
- tpd-audit.webp (REUSE): senior strategists reviewing performance charts.
- All created images are matching stand-ins, not pixel-identical.

## Known gaps
- FaqAccordion does not render live's n-accordion aria-label (same known gap
  as Tools 03/07/08/09/10/11/12).
- FAQ questions render as <button><span> vs live H3.
- Created images are stand-ins; tcn-read/tcn-cart/tcn-cro may carry invented
  on-screen text.
