# Tools 18 — eCommerce Profit Margin Calculator — Extraction

- Live URL: https://dazzlecommerce.com/tools/ecommerce-profit-margin-calculator/
- Route: `app/tools/ecommerce-profit-margin-calculator/` (`page.tsx` + `Calculator.tsx`)
- CSS prefix: `.tpm-*` (block immediately before `/* Footer */` in `app/globals.css`)
- Control: `~/workspace/tool-ecommerce-profit-margin-calculator/live-tool-ecommerce-profit-margin-calculator.html` (341,095 bytes, Elementor page id 2151)
- Walkthrough: `~/workspace/tool-ecommerce-profit-margin-calculator/walkthrough-report.md`
- Verdict: **TOTAL 55 IN 28 OUT 27** — wholesale variant. Every OUT is a walkthrough claim proven false in served HTML; every control claim checked is IN.

## What the walkthrough got wrong (built from control instead)

- Hero intro is the control version ("Most stores know their gross margin and almost none know what is left after payment fees, fulfilment, returns and marketing…"); the walkthrough's "This one takes six inputs and returns three figures" is variant (0×).
- Pill 2 "Margin" → `/guides/ecommerce-growth/`; `/margin-calculator/` is 0×.
- Formula note is the long control version (with the returns-assumption sentence and "Nothing is sent anywhere"); the walkthrough's short version is variant.
- Reading P1/P2 are the control versions (merchandising number / pool that has to cover marketing…); both walkthrough paragraphs are variant.
- All 4 Wrong-card bodies are control versions (endings: "…overstate gross margin by several points on this alone." / "…before anybody handles the parcel at your end." / "…the gap is where a plan quietly stops working." / "…Run this per group and set targets per group.").
- Following paragraph links are all `/tools/`-prefixed or `/guides/ecommerce-growth/`; every bare slug the walkthrough claimed (`/growth-guide/`, `/discount-profit-calculator/`, `/average-order-value-calculator/`, `/shopify-margin-calculator/`, `/amazon-fba-margin-calculator/`) is 0×. Closing sentence: "The other half of contribution per order is basket size…" (not "average order").
- FAQ Q6 link → `/tools/break-even-roas-calculator/` (bare slug 0×).
- Next cards: 1 → `/tools/break-even-roas-calculator/`, 2 → `/tools/break-even-acos-calculator/`, 3 → `/ecommerce-audit/` (walkthrough's `/free-ecommerce-audit/` 0×). "All guides" → `/guides/` (not `/resources/guides/`).
- CTA is the GRADIENT panel (`linear-gradient(125deg,#0B5BF4,#0A44C4)`, radius 28px, padding 72px 56px), body is the control version ("It usually is the first time somebody puts the delivery and returns lines in…"), buttons → `/ecommerce-audit/` + `/book-a-strategy-call/` (walkthrough's `/free-ecommerce-audit/` + Calendly `/strategy-call` are 0×).
- Footer is the shared LONG intro ("grow revenue across Shopify, Amazon, WooCommerce, Walmart, TikTok Shop, eBay and Etsy"); the "across 50+ markets worldwide" variant and the SHORT "grow profitably." version are both 0×.
- Header CTA is Calendly `/30min` (shared Header, unchanged).
- Stray "desktop" appears 1× only as `&quot;desktop&quot;` inside a JSON settings blob (`sticky_on`) — not page text, not reproduced.
- Hero is LEFT (H1 `text-align:start` 45px/800/1.12/−1.5px; breadcrumb/pills/intro/buttons all start-aligned), NOT centred as the walkthrough claimed.
- All 5 eyebrows are PILL chips (#EFF4FD, 1px #DCE8FE, radius 999px, padding 7px 18px 7px 15px, centred) — walkthrough's "plain blue LEFT" is false on all 5. Eyebrow icons: calculator fa-layer-group, reading fa-book-open, wrong fa-layer-group, FAQ fa-circle-question, next fa-forward.
- All 6 H2s CENTRE 44px/800/1.15/−1px (CTA H2 white); walkthrough's "Reading/Wrong/FAQ/Next H2s LEFT" is false.
- Wrong grid is 3-col desktop (2-col ≤1024, 1-col ≤767), gap 22px — walkthrough's 2×2 is false.
- Tile colours: base `.dzc-o` #F7F9FC, key (contribution) #EFF4FD only — the walkthrough's "gross margin tile pale grey/white, other five pale blue" is wrong. Live has NO dash-specific colour rule: a "—" renders in the default blue value colour.
- Reading H2 grammar slip built verbatim: "Which of the three you are actually run on".
- Payment-fees internal value showed a float32 artefact (2.9000000953674316); clone uses 2.9.

## Control-proven structure

- Hero: bg #F7F9FC, padding 40px 0 70px; breadcrumb Home › Resources › Tools › "Profit margin" (plain); 2 pills; H1 left 45px; intro 17px/1.7 max-width 760px; stat strip white, 1px #E6EBF3, radius 16px, padding 18px 22px (16px ≤1024), items 22% wide, label 11.5px/800/1.1px #6B7280, value 15.5px/700 #1B2437 — INPUTS Six / RUNS IN Your browser / EMAIL REQUIRED No / FORMULA Printed below; buttons are 12px-radius rectangles (solid blue #0B5BF4 + shadow; white with 2px #D9E1EE border): "Go to the calculator" → `#tm-calc` (fa-calculator), "All tools" → `/tools/` (fa-arrow-right); hero image max-width 860px centred, 16/9 (4/3 ≤767), radius 18px, shadow; caption plain `<p>`, centre, 13px #6B7280: "Gross margin pays for nothing. Contribution is the pool everything else comes out of."
- Calculator: single auto-fit grid card; live inline `.dzc` styles ported 1:1 into `.tpm-*` (the live `.dzc` block is byte-identical to ROI's). Inputs (live step/min): Selling price $80 step 1, Landed cost $32 step 0.5, Payment/channel fees 2.9% step 0.1 max 100, Pick/pack/delivery $6 step 0.5, Return rate 8% step 0.5 max 100, Marketing cost per order $14 step 0.5. Outputs in DOM order label/value/sub: Gross margin, Contribution per order (KEY), Contribution margin, Net profit per order, Net margin, Markup on cost.
- Calculator script (live, ported 1:1): `fees=price*(fee/100); gross=price-cogs; grossPct=price>0?gross/price*100:NaN; markup=(cogs>0&&price>0)?gross/cogs*100:NaN; kept=price-cogs-fees-ship; retCost=ship+fees; contrib=(1-r)*kept-r*retCost; contribPct=price>0?contrib/price*100:NaN; net=contrib-mkt; netPct=price>0?net/price*100:NaN`. money() USD 0dp, pct() 1dp, dash (U+2014) when not finite. Contrib tile `key` + `warn` iff contrib ≤ 0; net tile `good` iff net > 0 else `warn`. Values: non-key 29px blue #0B5BF4, key 35px blue, warn #B45309, good #0D9668.
- Functional cases (all pass in func_test.py): defaults 60.0% / $36 / 44.8% / $22 / 27.3% / 150.0%; price-only 80→100 → 68.0% / $54 / 53.7% / $40 / 39.7% / 212.5%; second case 120/50/5%/10/10%/$20 → 58.3% / $47 / 39.2% / $27 / 22.5% / 140.0% (walkthrough line 42 — the brief's shorthand "3%/8/5%" is wrong; 5/10/10 reproduces the expected outputs exactly); price 0/empty → four % dashes, contribution −$35, net −$49 (both warn amber); price 30 → contrib −$9 warns.
- Formula note (control, verbatim): "Formula: gross profit = price − landed cost. Contribution = (1 − return rate) × (price − cost − fees − delivery) − return rate × (delivery + fees). Net = contribution − marketing. Returns are assumed to come back resellable, with the outbound delivery and the payment fee lost; if yours are written off or cost you to process, add that to cost of goods. Nothing is sent anywhere — this runs entirely in your browser."
- Reading: centred header; split text 52% / image 43%, gap 48px; P1/P2 control verbatim; checklist (fa-circle-check green #0D9668, 19px) 3 items verbatim.
- Wrong: cards white, 1px #E6EBF3, radius 22px, padding 26px 24px 28px; icon tiles solid #0B5BF4, pale #EFF4FD icons, 20px, 13px padding, radius 13px; icons: card 1 fa-file-invoice, card 2 fa-rotate-left, card 3 fa-percent, card 4 fa-layer-group; H3 left 19px/800/1.28/−.4px. Closing paragraph (control) with 5 links, at end of Wrong section.
- FAQ: 6 Q&A from JSON-LD + accordion DOM; Q6 inline link "break-even ROAS calculator" → `/tools/break-even-roas-calculator/`. FAQ list 70%/880px (88% ≤1024, 100% ≤640), answers 15.5px/1.72, max-width 70ch. The width rule lives in the inline `dz-site-fixes-inline-css` `<style>` block in the served HTML head, NOT in LiteSpeed CSS. Keyboard hint is the n-accordion widget's aria-label only, not printed text (known FaqAccordion gap).
- Next: 3-col grid, gap 24px; cards white, 1px #E6EBF3, radius 22px, padding 18px 24px; H4 left 12px/800/1px #0B5BF4; H3 title left 18px/800/1.35/−.4px (link, navy #091325); body left 14.5px/1.6 #5D6675. Card 1: CALCULATOR / Break-even ROAS calculator → `/tools/break-even-roas-calculator/`; card 2: CALCULATOR / Break-even ACoS calculator → `/tools/break-even-acos-calculator/`; card 3: FREE AUDIT / Have us check the numbers → `/ecommerce-audit/`. "All guides" → `/guides/`.
- CTA: gradient panel via inner `.container` (global `.final-cta-blue .container` rule; the `.tpm-*` block carries only the ≤767 mobile override `44px 24px`, descendant form — a compound `.tpm-page.final-cta-blue.container` selector was caught and removed before verification, it never matches). H2 "Contribution thinner than you expected?"; body control version; buttons: "Request the Free Audit" (white, blue text, radius 12, fa-calendar-days) → `/ecommerce-audit/`; "Book a Strategy Call" (transparent, white text, 2px white/42% border, radius 12, fa-arrow-right) → `/book-a-strategy-call/`.
- Desktop rules: `.tpm-page.section` 100px/100px; `.tpm-page.section.tpm-cta` 90px/100px.

## Images (5)

- Hero: REUSE `tdp-margin.webp` (viewed: white desktop calculator on a grey desk beside a printed spreadsheet with a green header, coffee mug, pen — matches live `tm-hero` alt "Calculator beside a margin spreadsheet on a desk, working out eCommerce profit per order"). Same stand-in already used for Tools 11 Next 1 / Tools 17 Next 1.
- Reading: NEW `tpm-read.webp` (1920×1440) — viewed: overhead, hand pressing keys on a black calculator on an open lined notebook, pen, printed figures sheet. Matches live `tm-read` scene (viewed live file: hand on black calculator, display "2052", notebook + pen). Generated display reads "1248.60" (invented digits).
- Next 1: REUSE `tca-roas.webp` (live `uk-paid-media`, alt "Laptop showing paid media performance analytics").
- Next 2: NEW `tpm-acos.webp` (1920×1200) — viewed: laptop showing an analytics dashboard with charts/metrics/donut, keyboard foreground. Matches live `acos-hero` scene (viewed live file: laptop with "Right now 32" web-analytics dashboard). On-screen numbers are invented.
- Next 3: REUSE `tpd-audit.webp` (live `audit-hero`, alt "Senior strategists reviewing eCommerce performance charts during an audit session").
- No generation was blocked. Dead `media-generation-*.json` sidecars deleted.

## Verification

- `npm run build` exit 0; route `/tools/ecommerce-profit-margin-calculator` present.
- `verify.py`: ALL PASS — copy 93/93, links 19/19 exact (14 unique), FAQ open-each 6/6 + single-open + list 806.4px @1440, answers 15.5px/1.72, images 5/5 naturalWidth after full slow scroll, overflow 0 @1440/@390, H1 45px left, H2s 44px centre (6), CTA H2 white, eyebrows pill #EFF4FD/999px, CTA gradient/radius 28px, calc card 1px/20px/30px/shadow, grid, inputs 1px/10px/12px, tiles #F7F9FC / key #EFF4FD, values 29px/35px blue, section padding 100px, CTA 90px/100px, literal `\u2014`/`\u2019` count 0.
- `func_test.py`: 11/11 PASS (defaults, price-only, second case, price 0/empty + warn colours, contrib-warn case).
- Two verify.py test bugs fixed during the run (not page defects): FAQ answers were checked after the single-open loop closed them (now checked while each is open); expected FAQ line-height corrected to 26.66px (15.5 × 1.72).

## Known gaps

- FaqAccordion aria-label gap remains (accessibility attribute only).
- Created images are matching stand-ins, not pixel-identical; on-screen chart/calculator digits in `tpm-read.webp` / `tpm-acos.webp` are invented.
- Live has no dash-colour rule, so "—" values render blue like other values (the walkthrough's "dashes dark grey" is not in live CSS).
- Metadata Twitter "Time to read" value follows family convention ("Less than a minute").
