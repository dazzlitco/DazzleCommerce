# Amazon TACoS Calculator — extraction notes (Tools 12)

Source: https://dazzlecommerce.com/tools/amazon-tacos-calculator/
Fetched: 2026-12-09, live-tool-amazon-tacos-calculator.html, 342,548 bytes,
title "Amazon TACoS Calculator: Total Ad Cost of Sale | Free".
Fresh re-fetch byte-identical to first fetch (no rotation between fetches).
Walkthrough: walkthrough-report.md (live audit 2026-12-09 03:56–04:02 PST).
Control copy: control-copy.txt. FAQ control: faq-control.json
(JSON-LD == accordion DOM, verbatim).

## Verdict: WHOLESALE variant (walkthrough wrong on ~30 points)

The walkthrough is a variant in many places. The page is built from
control-copy.txt (served DOM / JSON-LD / inline script), NOT walkthrough
wording. verdict.py: walkthrough strings vs control, TOTAL/IN/OUT +
17 control proofs. Walkthrough errors proven in control:

- HERO: H1 is LEFT (1cb5d6b text-align:start, 45px), not centred.
  Intro is the control version ("…whether advertising is buying organic
  rank or just renting sales. This works out both from one period of
  data, puts the organic share beside them, and prints the break-even
  TACoS your margin can actually carry.") — the walkthrough's tail
  ("into TACoS, ACoS, the organic share and the break-even you are
  measuring against, in one place") is variant.
- CALCULATOR LAYOUT: single .dzc card (grid auto-fit minmax(210px,1fr)
  fields; outputs auto-fit minmax(168px,1fr)) — the walkthrough's
  "inputs LEFT column, outputs RIGHT-hand 2-column grid" is FALSE.
  Intro tail is control ("Everything recalculates as you type and
  nothing leaves your browser."), not "not guessed".
- FORMULA NOTE: control version ("…which is why ACoS is always the
  larger of the two and why it can look healthy while the account is
  going backwards. Break-even TACoS is simply your contribution margin:
  once total ad spend exceeds the total contribution those sales
  produced, the account is buying revenue at a loss regardless of what
  any individual campaign reports.") — the walkthrough's version is
  variant.
- ALL 5 EYEBROWS ARE PILL CHIPS (parents 07824b5/17d0978/e5fa6ad/e4f2e35/
  c40e6fc: bg #EFF4FD, border #DCE8FE, radius 999px, padding 7px 18px
  7px 15px, margin-bottom 6px) — the walkthrough's "plain small blue
  uppercase text" is FALSE for all five.
- ALL 6 H2s CENTER 44px (b7d526a/d7e30e2/6c30904/98fb82a/6cb03d9/92687e5)
  — the walkthrough's "Reading/Wrong H2 LEFT" is FALSE.
- READING: intro is control ("…tell you everything.", not "everything
  worth knowing"); P1/P2 are control versions (P1: "advertising is
  winning rank and reviews, organic sales are picking up the slack…";
  P2: "should raise it for a quarter, because you are paying for a
  position you do not yet hold. What matters is whether you decided
  to do that…").
- WRONG CARDS: all 4 bodies are control versions (see control-copy.txt).
  Grid is 3 columns at desktop (befae08 repeat(3,1fr), gap 22px), 2 cols
  <=1024, 1 col <=767 — the walkthrough's "2×2" is FALSE (4 cards
  render 3+1). Closing paragraph sits at END of Wrong section (6277ade,
  before FAQ), built as .tta-closing like .tdp-closing.
- FAQ: all 6 ANSWERS are control versions (JSON-LD == DOM); the
  walkthrough's answers are variant. Keyboard hint is the n-accordion
  aria-label only (not rendered — same known FaqAccordion gap as
  Tools 03/07–11).
- NEXT: card 2 link is /guides/marketplace-selling/ (walkthrough's
  /guides/marketplace-selling-guide/ is 0× in control); card 3 link is
  /ecommerce-audit/ (walkthrough's /free-ecommerce-audit/ is 0×). Card
  bodies are control versions (card 1 "…what it costs to beat it.";
  card 2 "…in the order they actually matter."; card 3 "…where it is
  renting sales.").
- CTA: GRADIENT panel (inner container 6caa02d:
  linear-gradient(125deg,#0B5BF4,#0A44C4), radius 28px, padding 72px
  56px). Buttons -> /ecommerce-audit/ + /book-a-strategy-call/. The
  walkthrough's "SOLID, no gradient" and its /free-ecommerce-audit/ +
  Calendly /strategy-call destinations are FALSE.
- HEADER CTA is Calendly /30min (1× in control; /strategy-call 0×).
  Header untouched.
- FOOTER intro is LONG (shared Footer). "desktop" appears 1× in control
  inside a JSON settings blob (sticky_on) — NOT page text; do NOT
  reproduce.
- Hero alt verbatim: "Cartons loaded in a delivery truck at a
  fulfilment warehouse, the shipments Amazon advertising spend is
  measured against" — the walkthrough's "garbled/truncated" reading
  is wrong; the alt is complete.

## Structure (control)

Hero (fd973ee, 40/70, bg #F7F9FC): breadcrumb Home(/) › Resources
(/resources/) › Tools(/tools/) › plain "Amazon TACoS"; TWO pills
(Calculator -> /tools/, Amazon -> /amazon-agency/); H1 left 45px;
intro left 19px/1.7 #5D6675 max-width 800px; stat strip card 53428f0
(bg #FFF, border #E6EBF3, radius 16px, padding 18px 22px, margin-top
8px; each stat 22%): INPUTS Six / RUNS IN Your browser / EMAIL
REQUIRED No / FORMULA Printed below; buttons "Go to the calculator"
-> #ta-calc (solid #0B5BF4, radius 12px, padding 17px 28px) +
"All tools" -> /tools/ (white, 2px #D9E1EE, radius 12px); hero image
below text, full width, container 1caae7c padding-top 34px, img 2ec3fd2
width 100%, radius 18px, shadow 0 16px 40px -14px rgba(9,19,37,.2),
NO width cap, 16/10 (live file ta-hero.jpg 1600×1000); caption
0eb2ad5 centre 13px #6B7280: "A falling TACoS on rising sales is the
only version of this number worth celebrating."

Calculator (section id ta-calc, 1d7ebf6, 100/100): eyebrow pill "The
calculator" (icon fa-layer-group); H2 centre 44px "TACoS, ACoS and
what the gap between them means"; intro (see control-copy.txt).
Single .dzc card: bg #fff, border 1px #E6EBF3, radius 20px, padding
30px, shadow 0 18px 44px -18px rgba(9,19,37,.16). Fields grid
repeat(auto-fit,minmax(210px,1fr)) gap 16px; outputs grid
repeat(auto-fit,minmax(168px,1fr)) gap 1px on #E6EBF3 background,
radius 14px, margin-top 26px. Output tile bg #F7F9FC, padding 18px,
value 29px #0B5BF4; TACoS tile .dzc-o.key bg #EFF4FD, value 35px.
Inputs ($ prefix except margin % suffix, step 100/100/100/0.5/100/100,
min 0, margin max 100): Advertising spend 4200 / Ad-attributed sales
16800 / Total sales 52000 / Contribution margin before ads 32 /
Ad spend, previous period 3600 / Total sales, previous period 41000.
Outputs at defaults: TACoS 8.1% / ACoS 25.0% / Organic share 67.7% /
Change -0.7 pp / Break-even 32.0% / Contribution $12,440. Formula
note (.dzc-note) is the control text (see control-copy.txt).
No calculate button; live update on input/change.

Reading (d2d8813, 100/100): eyebrow pill "Reading it" (fa-book-open);
H2 centre "The direction matters more than the number"; intro (control
version); P1/P2 (control versions); checklist 3 items; SPLIT layout
(row 967ad95 flex row, space-between, align center, gap 48px,
margin-top 8px; text 52% a99694e / image 43% 2be9a2c). Image
ta-read.jpg (1400×900), alt "Chart on a computer screen tracking an
advertising cost of sale trend across months"; radius 18px, shadow,
no aspect forcing. No links.

Getting it wrong (f28730e, 100/100): eyebrow pill "Getting it wrong"
(fa-layer-group); H2 centre "Four ways TACoS gets misread"; intro
"Each of these produces a number that is arithmetically correct and
tells you the wrong thing."; 4 cards, 3-col desktop grid (befae08,
gap 22px; 2 cols <=1024, 1 col <=767), card radius 22px, padding
26px 24px 28px, border #E6EBF3; icon tiles 46px solid #0B5BF4,
20px icon, radius 13px, icon #EFF4FD; icons layer-group / bullseye /
calendar-week / tag. Closing paragraph at end of section (6277ade)
with two inline links (break-even ACoS calculator ->
/tools/break-even-acos-calculator/; Amazon FBA profit calculator ->
/tools/amazon-fba-profit-calculator/), built as .tta-closing.

FAQ (7db7081, 100/100): eyebrow pill "Questions" (fa-circle-question);
H2 centre "TACoS FAQs"; intro "The questions this calculator usually
raises."; n-accordion, all-collapsed, single-open, aria-label only
(not rendered). Width 70%/880px (88% <=1024, 100% <=640); answers
15.5px/1.72, max-width 70ch. Q&A from JSON-LD + accordion DOM only
(see faq-control.json).

Next (0f94453, 100/100): eyebrow pill "Next" (fa-forward); H2 centre
"Related tools and reading"; NO intro. 3 cards (243ed3c, 3 cols,
gap 24px; 2 cols <=1024, 1 col <=767), card radius 22px, padding
18px 18px 24px; img radius 12px, 16/10. Card 1 CALCULATOR
"Break-even ACoS calculator" -> /tools/break-even-acos-calculator/
(img acos-hero.jpg, alt "Laptop showing an advertising analytics
dashboard used to manage Amazon ACoS"); card 2 GUIDE "Marketplace
selling guide" -> /guides/marketplace-selling/ (img mpg-hero.jpg,
alt "Team packing marketplace orders together in a small eCommerce
fulfilment workspace"); card 3 FREE AUDIT "Have us read the account"
-> /ecommerce-audit/ (img audit-hero.jpg, alt "Senior strategists
reviewing eCommerce performance charts during an audit session").
"All guides" -> /guides/ (outline button, margin-top 30px, centred).

Final CTA (beeedc6, 90/100): GRADIENT panel (6caa02d,
linear-gradient(125deg,#0B5BF4,#0A44C4), radius 28px, padding 72px
56px). H2 centre 44px white "TACoS creeping up and nobody can say
why?"; body (control version): "It is usually one auto campaign, one
competitor bidding on your brand, or organic rank quietly slipping.
The free audit reads the account per ASIN and tells you which of the
three it is."; buttons "Request the Free Audit" -> /ecommerce-audit/
(white solid, radius 12px, padding 17px 28px) + "Book a Strategy
Call" -> /book-a-strategy-call/ (ghost, transparent, white text, 2px
border rgba(255,255,255,.42)).

## Calculator script (ported 1:1 in Calculator.tsx)

ids: ta_spend, ta_adrev, ta_total, ta_margin, ta_prevspend, ta_prevtotal.
tacos = tot>0 ? sp/tot*100 : NaN; acos = ar>0 ? sp/ar*100 : NaN;
org = (tot>0 && tot>=ar) ? (tot-ar)/tot*100 : NaN;
prev = ptot>0 ? psp/ptot*100 : NaN;
chg = (finite tacos && finite prev) ? tacos-prev : NaN;
be = mg>0 ? mg : NaN; profit = tot>0 ? tot*mg/100-sp : NaN.
Change text: finite ? (chg>0?"+":"")+chg.toFixed(1)+" pp" : "—".
Money: USD 0dp; pct: toFixed(1)+"%".
Tile classes: TACoS "dzc-o key" + " warn" iff finite tacos && finite
be && tacos>be. Change "dzc-o" + (finite chg ? (chg<0 ? " good" :
(chg>0 ? " warn" : "")) : ""). Profit "dzc-o" + (finite profit ?
(profit>0 ? " good" : " warn") : ""). Other three tiles always plain.
Only the VALUE colour changes (warn #B45309, good #0D9668).
Notes: profit==0 -> warn (profit>0 is false); change==0 -> plain
(no class); total sales 0/empty -> tacos/org/chg/profit "—", acos and
break-even KEEP values; ad-attributed sales > total sales -> organic
share "—" (FAQ Q6 case).

Verified cases (func_test.py): defaults 8.1% / 25.0% / 67.7% / -0.7 pp /
32.0% / $12,440 (change + profit GOOD); spend-only 4200->5200:
10.0% / 31.0% / 67.7% / +1.2 pp / 32.0% / $11,440 (change WARN);
second case 6000/20000/60000/25/5000/50000: 10.0% / 30.0% / 66.7% /
0.0 pp / 25.0% / $9,000 (change PLAIN at 0.0); total sales 0/empty:
— / 30.0% / — / — / 25.0% / —; amber case spend 20000 margin 25%:
38.5% / 119.0% / 67.7% / +29.7 pp / 25.0% / -$7,000 (tacos, change,
profit all WARN); adrev 60000 > total 52000: 8.1% / 7.0% / — / -0.7 pp /
32.0% / $12,440.

## Images

Live files (viewed in ~/workspace/tool-amazon-tacos-calculator/live-img/):
- ta-hero.jpg: white delivery van full of cardboard boxes at a
  warehouse, GLOBAL24 livery ("Send it. Return it. Sell Globally." /
  www.global24.com). NOT the VAC case-study scene — different photo.
- ta-read.jpg: laptop with a magenta/purple trading chart, papers,
  red notebook.
- acos-hero.jpg: laptop analytics dashboard.
- mpg-hero.jpg: man and woman packing orders at a wooden table with
  boxes and a clothing rack.
- audit-hero.jpg: strategists around a table with charts.

Clone images (public/images/, all 1920×1280 webp unless noted):
- Hero REUSE tli-tacos.webp (existing Tools-index card image — viewed:
  white van loaded with cardboard boxes, same scene as ta-hero, no
  GLOBAL24 branding visible). Do NOT reproduce GLOBAL24 brand text.
- Reading NEW tta-read.webp (over-shoulder laptop with magenta/purple
  chart).
- Card 1 NEW tta-acos.webp (laptop analytics dashboard).
- Card 2 NEW tta-pack.webp (man and woman packing orders).
- Card 3 REUSE tpd-audit.webp (viewed: matches audit-hero — man
  pointing at chart, woman beside him, same audit-session scene;
  established precedent, also used on Discount/FBA/AOV/Etsy/Meta).
Known gaps: tta-read chart text may be invented gibberish; tta-acos
dashboard numbers are invented; tta-pack scene matches live but is a
stand-in; hero reuse tli-tacos is a tighter/different crop than live
ta-hero; images are matching stand-ins, not pixel-identical.

## CSS

.tta-* block in app/globals.css before /* Footer */, mirroring the
actual .tdp-* Discount block 1:1 including ALL base rules, plus
desktop rules .tta-page.section { padding-top:100px;
padding-bottom:100px; } + .tta-page.section.tta-cta { padding-top:90px;
padding-bottom:100px; }, FAQ 70%/880px pattern, and prefixed
.tta-tool/.tta-grid/.tta-f/.tta-ip/.tta-o/.tta-out/.tta-lb/.tta-sb/
.tta-hint/.tta-note calculator rules (Tools 08 lesson: bare dzc*
classes have NO CSS rules). Hero H1 left 45px, hero-img no width cap,
16/10 aspect-ratio (live ta-hero is 1600×1000). Reading split 52%/43%
gap 48px. Wrong/Next grids 3-col desktop. CTA inner-container gradient
pattern (gradient rule is a descendant selector — see the Tools 08/CTA
lessons). verify.py checks calculator computed styles, desktop section
padding (100px/90px), split widths, grid columns and hero image box
in addition to copy/links/FAQ/images/overflow.
