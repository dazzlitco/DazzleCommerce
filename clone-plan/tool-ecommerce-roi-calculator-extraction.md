# Tools 17 — eCommerce ROI Calculator — extraction note

Route: `app/tools/ecommerce-roi-calculator/` (`page.tsx` + `Calculator.tsx`).
CSS prefix `.tri-*` (new block before `/* Footer */` in `app/globals.css`, mirrored
from the `.tro-*` ROAS block 1:1 including all base rules).
Live URL: https://dazzlecommerce.com/tools/ecommerce-roi-calculator/
Control: `~/workspace/tool-ecommerce-roi-calculator/live-tool-ecommerce-roi-calculator.html`
(340,290 bytes), LiteSpeed CSS (css*.css) + inline dz-site-fixes styles,
JSON-LD FAQPage. Walkthrough: `walkthrough-report.md` (audited live
2026-12-09 05:13–05:24 PST).

## Verdict: wholesale variant

verdict.py TOTAL 46 IN 33 OUT 13. The 13 OUT are all genuine walkthrough
errors, built from control instead:
- Formula note: walkthrough has "this runs entirely in your **own** browser";
  control is "this runs entirely in your browser" ("own" 0x). The first
  draft copied the walkthrough wording; caught by the verdict grep and
  fixed to control before verification.
- Reading P1/P2: walkthrough versions are variant. Control P1: "ROAS
  divides revenue by media spend. It ignores the cost of the goods, the
  delivery, the returns and everything you paid that was not media. On a
  healthy-looking 5x ROAS at a 32% contribution margin, the return on
  investment is about a third — real, but nothing like the impression the
  first number leaves." Control P2: "The gap widens as margin falls and as
  the non-media costs grow. That is why an agency retainer, creative
  production and tooling belong in the second input: leaving them out
  produces a number that flatters the arrangement rather than describing
  it. ROAS is a steering metric for a campaign; ROI is how the investment
  is judged."
- Wrong intro: walkthrough adds "and then disappoints the accounts.";
  control ends "which is the direction that gets budgets approved."
- Wrong card bodies (control): card 1 ends "before anything is left.";
  card 2 "can double the reported ROI on a small campaign."; card 3
  "produces a total larger than the business took."; card 4 "It is
  defensible with cohort data behind it and wishful without."
- Next card 1 href: walkthrough `/tools/profit-margin-calculator/` (0x).
  Control: FAQ Q3 AND Next card 1 both use
  `/tools/ecommerce-profit-margin-calculator/` (2x). The walkthrough's
  claimed "inconsistent slugs on the live page itself" is FALSE — no
  inconsistency exists. Both links built with the full slug.
- Next card 3 href and CTA button 1: walkthrough `/free-ecommerce-audit/`
  (0x in control). Control: `/ecommerce-audit/` (3x). CTA button 2 is
  `/book-a-strategy-call/` (4x), NOT Calendly `/30min`.
- CTA body: walkthrough "The free audit reconciles the numbers and reports
  what the return actually is." Control: "That gap is usually margin,
  non-media cost, or revenue being counted twice. The free audit reconciles
  reported performance against what the business actually took."
- Footer SHORT intro "grow profitably." is 0x; footer LONG stands
  ("grow revenue across Shopify, Amazon, WooCommerce, Walmart, TikTok Shop,
  eBay and Etsy", 1x).

## Control-proven structure

- Hero: breadcrumb Home › Resources › Tools › ROI (plain final crumb);
  two pills Calculator → `/tools/`, Marketing →
  `/guides/ecommerce-marketing/`; H1 LEFT 45px/800/1.12/-1.5px (widget
  7652999, steps 35/28); intro verbatim; stat strip INPUTS Five / RUNS IN
  Your browser / EMAIL REQUIRED No / FORMULA Printed below; buttons "Go to
  the calculator" → `#ti-calc` (fa-calculator) + "All tools" → `/tools/`
  (fa-arrow-right); hero image below text, max-width 860px centred, 16/9
  (4/3 ≤767); caption "A 5x ROAS on a 32% margin is a 33% return. Both
  numbers are true; only one pays the wages."
- Calculator: eyebrow pill "The calculator" (fa-layer-group); H2 centre
  44px "What did the investment actually return?"; intro "Five inputs.
  Change any of them and every figure updates as you type."; single
  auto-fit grid card (`.dzc` port: card 1px #E6EBF3 / radius 20 / padding
  30 / shadow; grid auto-fit minmax(210px,1fr); inputs 1px #D9E1EE /
  radius 10 / padding 12px 14px; outputs auto-fit minmax(168px,1fr),
  gap 1px, bg #E6EBF3, radius 14; `.dzc-o` bg #F7F9FC, key #EFF4FD,
  value 29px blue, key 35px, warn #B45309, good #0D9668).
- Inputs (live ids/defaults): ti_rev 50000 ($ pre), ti_spend 10000
  ($ pre), ti_other 2000 ($ pre), ti_cm 32 (% sfx), ti_rep 1.4 (no affix;
  HTML value is "1.4" — the float32 artefact 1.399999976158142 seen in the
  walkthrough is NOT reproduced).
- Outputs at defaults: $16,000 / $12,000 / $4,000 / 33.3% / 5.00x /
  86.7%. Script ported 1:1: contrib=rev*(cm/100); invest=spend+other;
  net=contrib-invest; roi=invest>0?net/invest*100:NaN;
  roas=spend>0?rev/spend:NaN; orders=rep>0?rep:1;
  roi12=invest>0?(contrib*orders-invest)/invest*100:NaN. ROI tile is the
  key tile ("dzc-o key" + " warn" iff roi finite && roi<=0); NET tile
  "dzc-o" + " good" iff net>0 else " warn". No other tile changes class.
  money() USD 0dp, pct() 1dp, num() 2dp + "x", dash (char 8212) when not
  finite. Revenue 0/empty → NO dashes (empty treated as 0); 12-month ROI
  stays blue at -100.0%.
- Reading: eyebrow pill "Reading it" (fa-book-open); H2 centre "Why ROI
  and ROAS disagree"; intro centre; split 52%/43% text-left/image-right;
  3 checklist items (no terminal punctuation); Reading image 4/3 (16/10
  ≤767). The "marketing guide" closing link sits at the END of the
  Getting it wrong section (after the cards), not under Reading.
- Wrong: eyebrow pill "Getting it wrong" (fa-layer-group); H2 centre
  "Four ways ROI gets overstated"; intro centre; 4 cards in a 3-col grid
  (4th second row); card icons fa-coins, fa-file-invoice-dollar, fa-clone,
  fa-hourglass-half (solid #0B5BF4 tiles, 46px, radius 13px).
- FAQ: eyebrow pill "Questions" (fa-circle-question); H2 centre
  "eCommerce ROI FAQs"; intro centre; 6 Q&A from JSON-LD + accordion DOM
  (walkthrough matches verbatim); Q3 inline link "profit margin
  calculator" → `/tools/ecommerce-profit-margin-calculator/`; FAQ list
  70%/880px (88% ≤1024, 100% ≤640), answers 15.5px/1.72, 70ch. The
  "keyboard hint" is the n-accordion widget's aria-label only (1x in
  control HTML), NOT printed text — not rendered (FaqAccordion aria-label
  gap, same as Tools 03/07–16).
- Next: eyebrow pill "Next" (fa-forward); H2 centre "Related tools and
  reading"; no intro; 3 cards (images 16/10); "All guides" →
  `/guides/`. Card 1 CALCULATOR "Profit margin calculator" →
  `/tools/ecommerce-profit-margin-calculator/`; card 2 CALCULATOR
  "Break-even ROAS calculator" → `/tools/break-even-roas-calculator/`;
  card 3 FREE AUDIT "Have us check the numbers" → `/ecommerce-audit/`.
- Final CTA: GRADIENT panel linear-gradient(125deg,#0B5BF4,#0A44C4)
  (container 6a6a3f7), radius 28px, padding 72px 56px; H2 centre white
  "ROAS healthy, ROI thin?"; buttons white "Request the Free Audit"
  (fa-calendar-days) → `/ecommerce-audit/` + ghost "Book a Strategy Call"
  (fa-arrow-right) → `/book-a-strategy-call/`.
- Sections: 5× 100/100 + 1× 90/100 CTA (live LiteSpeed CSS). Header CTA
  Calendly `/30min` (1x); Header untouched. Footer LONG; shared Footer
  untouched. "desktop" appears 1x in control inside a JSON settings blob
  (sticky_on) — NOT page text; not reproduced.

## Images (5/5)

- Hero REUSE `tro-roi.webp` (viewed: calculator resting on a campaign
  performance report — exact live `ti-hero` scene/alt).
- Reading NEW `tri-read.webp` (viewed: two marketers at a desk checking
  campaign figures with a calculator, laptop and papers — matches live
  `ti-read` scene/alt; on-screen chart text is small invented gibberish).
- Next 1 REUSE `tdp-margin.webp` (live `tm-hero`, alt matches exactly).
- Next 2 REUSE `tca-roas.webp` (live `uk-paid-media`, alt matches exactly).
- Next 3 REUSE `tpd-audit.webp` (live `audit-hero`, alt matches exactly:
  "Senior strategists reviewing eCommerce performance charts during an
  audit session").
- No dead `media-generation-*.json` sidecars remain.

## Verification

- `npm run build` exit 0; route `/tools/ecommerce-roi-calculator` present.
- verify.py ALL PASSED: copy 91/91, links exact, FAQ 6/6 open-each +
  single-open, FAQ list 806.39px @1440, answers 15.5px/1.72, images 5/5
  naturalWidth 1920, H1 45px left, all 6 H2s 44px centre, all 5 eyebrows
  pills #EFF4FD/999px, CTA gradient + radius 28 + white H2, sections
  100px / CTA 90px, hero img 16/9 max-width 860px, reading img 4/3,
  calculator computed styles (card 1px/20px/30px/shadow, grid, inputs
  1px/10px/12px, key tile bg #EFF4FD + value 35px blue 33.3%, net green
  $4,000, 12-month ROI blue 86.7%, non-key tile bg #F7F9FC), overflow 0
  @1440/@390, literal \u2014/\u2019 count 0.
- func_test.py ALL PASSED (26 checks): defaults $16,000 / $12,000 /
  $4,000 / 33.3% / 5.00x / 86.7% (ROI key plain/blue, net good/green);
  media-only 10000→5000 → $16,000 / $7,000 / $9,000 / 128.6% / 10.00x /
  220.0%; second case 100000/20000/5000/40%/2 → $40,000 / $25,000 /
  $15,000 / 60.0% / 5.00x / 220.0%; revenue 0 → $0 / $12,000 / -$12,000 /
  -100.0% / 0.00x / -100.0% (no dashes; ROI warns amber, net warns
  amber, 12-month ROI stays blue); revenue empty = same as 0; margin 24
  → ROI 0.0% warns, net $0 warns; live update; no calculate button.
- Full-page screenshot checked (shot-full.png in work dir).

## Known gaps

- Created image `tri-read.webp` is a matching stand-in, not
  pixel-identical; its on-screen chart text is invented gibberish.
- FaqAccordion aria-label gap (same as Tools 03/07–16).
- Note for Tools 18: `tdp-margin.webp` is the stand-in for live
  `tm-hero` (this page's Next card 1 / the Profit Margin hero image).
