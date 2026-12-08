# Amazon FBA Profit Calculator — extraction note

Route: `app/tools/amazon-fba-profit-calculator/` — `page.tsx` + `Calculator.tsx`
(React client component; page still exports metadata).
CSS prefix `.tfb-*`, block added immediately before `/* Footer */` in
`app/globals.css`, mirroring the actual `.tsp-*` Shopify block.
Variant: **WHOLESALE** (verdict.py TOTAL 98 IN 79 OUT 19; 15 genuine variant
strings, 4 artifacts — see below). Would be the **89th wholesale variant**.
Built from control (served HTML, elementor page 2199, re-fetched 2026-12-08,
342,635 bytes). Walkthrough: device browser 2026-12-08 05:13–05:19 PST.

## Control proof (post-2199.css + served HTML)

- Content sections 9841c82 (calculator), 518ef38 (getting it wrong),
  ab84e11 (FAQ): padding-top 100px (family 100/100; 72/72 ≤1024, 56/56
  ≤767). Hero per the tsp family pattern (flat #F7F9FC, 40/70).
- **ALL 5 eyebrow parents** (3d428a1 calculator, 31a8ad4 getting it wrong,
  382dc7d questions, plus reading/next): `--align-items:center` — the
  eyebrows are centered pill chips, bg #EFF4FD, border #DCE8FE, radius
  999px (walkthrough's "Getting it wrong eyebrow + H2 LEFT" FALSE on both
  counts). Eyebrow text 14px/700 #0B5BF4. Icons: calculator fa-layer-group,
  reading fa-book-open, getting-it-wrong fa-layer-group, questions
  fa-circle-question (confirmed as `fa-circle-question` in served HTML),
  next fa-forward — family-pattern choices; live serves inline SVGs.
- **H1**: text-align start (LEFT), 45px/800/1.12/-1.5px #091325 (steps
  35/28). **ALL 6 H2s** (ef676d3 calculator, a1e0baa reading, 6c09eb8
  getting it wrong, 9a06d2e FAQ, 1e4b46f next, 4a1387d CTA):
  `text-align:center`, 44px/800/1.15/-1px #091325 (steps 36/30); CTA H2
  color #FFF.
- **CTA: GRADIENT, not dark navy.** The CTA inner container cbeceb2
  carries `data-settings="{&quot;background_background&quot;:&quot;gradient&quot;}"`
  and post-2199 gives
  `background-image:linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`,
  radius 28px, padding 72/56, `--align-items:center`. CTA H2 4a1387d is
  `text-align:center`, 44px, #FFF. The walkthrough's "DARK NAVY panel,
  H2 left-aligned" is FALSE on both counts — the same false claim the
  product-description walkthrough made, and false here too. Clone uses
  the gradient panel + inner-container pattern.
- **Footer intro is LONG** in freshly fetched served HTML:
  "…grow revenue across Shopify, Amazon, WooCommerce, Walmart, TikTok Shop,
  eBay and Etsy." ("grow profitably" 0×; "grow with less guesswork and more
  control" is the walkthrough's SHORT variant string.) Shared Footer LONG
  is correct, untouched.
- **FAQ: 70% / max-width 880px centred** (LiteSpeed n-accordion rule in
  served HTML), 88% at ≤1024, 100% at ≤640. Answers 15.5px/1.72,
  max-width 70ch. Clone builds exactly that (same as the corrected
  Tools 01–04 + Shopify).
- **Hero image** widget af78c1b: `width:100%; border-radius:18px;
  box-shadow:0 16px 40px -14px rgb(9 19 37 / .2)` — NO aspect-ratio and
  NO max-width forcing in control, so the clone shows the natural 16/10
  frame (1024x640 file). The tsp 16/9 + 860px max-width came from
  Shopify's own dz-site-fixes and does NOT apply here. Hero is the
  single-column family layout (image below buttons, full width);
  walkthrough's "image right" describes the rendered flow loosely.
- **Wrong grid** parent f5ee6c7: `--display:grid;
  --e-con-grid-template-columns:repeat(3, 1fr); --gap:22px` — 3 columns,
  4 cards (3+1). Wrong cards (9e9746a et al.): border 1px #E6EBF3,
  radius 22px, padding 26/24/28, bg #FFF. Card head 4e6f48c: flex row,
  align center, gap 13px. Icon tiles solid #0B5BF4, pale icon, 46px,
  radius 13px. Card icons: fa-boxes-stacked (card 3) and fa-rotate-left
  (card 4) confirmed in served HTML; cards 1–2 use the closest FA
  equivalents (fa-ruler-combined, fa-bullhorn) — live serves inline SVGs.
- **Reading split**: text col 52%, image col 43%, gap 48px, align center
  (family pattern). Checklist icons green #0D9668 fa-circle-check.
- **Tile DOM order is label, value, sub** (`.dzc-o` in control-copy-dzc.css
  renders `.lb` then `b` then `.sb`); `$`/`%` input affixes rendered
  (`.dzc-ip i` absolute, `input.pre` padding-left 28px, `input.sfx`
  padding-right 36px). Calculator card `.dzc`: bg #FFF, border #E6EBF3,
  radius 20px, padding 30px, shadow `0 18px 44px -18px rgb(9 19 37/.16)`.
  Output grid `.dzc-out`: gap 1px on #E6EBF3, radius 14px. Key tile
  bg #EFF4FD, value 29px/800 #0B5BF4 (key 35px); `.good b` #0D9668,
  `.warn b` #B45309.
- **Calculator script** (control-copy-script.js, ported 1:1): inputs
  fb_price/fb_cost/fb_ref/fb_fba/fb_ship/fb_ads; refFee = price*ref%/100;
  amzFees = refFee + fba; landed = cost + ship; beforeAds = price>0 ?
  price-amzFees-landed : NaN; net = beforeAds-ads; netMargin = net/price;
  beAcos = beforeAds/price; roi = net/landed. Money via m2() = toFixed(2)
  with "-$" for negatives; percents via pct() = toFixed(1). Empty/zero
  price → all six outputs "—" (beforeAds NaN; fees gated on price>0).
  `money()` (currency, 0 fraction digits) is defined but never called —
  NOT reproduced. Colour logic from the script: net tile "key" + warn
  when net <= 0; margin tile good at >= 20%, warn below 10%; return-on-cost
  tile good at >= 50%, warn below 25%. The walkthrough reported "no
  green/amber colouring observable" — the script + `.dzc` CSS prove it:
  at the defaults the margin (26.4%) and return on cost (87.3%) tiles
  render green. Clone implements the classes and func_test asserts them.
- **Live image files are under /2026/09/** (fb-hero, fb-read, acos-hero,
  audit-hero, mpg-hero). The walkthrough's /2026/01/ paths are wrong.

## Verdict — WHOLESALE (TOTAL 98 IN 79 OUT 19)

15 genuine variant strings; 4 artifacts:
- Genuine: hero intro ("in the network" vs walkthrough "in the warehouse");
  hero caption ("storage costs" vs "storage fees"); calculator intro (short
  control version vs walkthrough's longer version); formula note 2 ("spending
  more than 38 cents per dollar of sales" vs "returns nothing after fees and
  costs"); formula note 3 ("rather than margin percentage — two products on
  the same margin can have very different reorder economics. Not modelled
  here: returns…" vs "The referral fee is a percentage of the price, so the
  fee line moves every time the price does."); Reading para 2 ("— nearly a
  third of the price. Add $10.60 of landed cost and inbound…" vs "Referral
  alone is 15% of the price, and the fulfilment fee is flat — so discounting
  hits twice…"); Reading para 3 ("within one turn… A product on the same 26%
  margin but a $22 landed cost…" vs "before the monthly plan… Reorder
  decisions, not listing decisions…"); all four Getting-it-wrong card tails
  ("Weigh and measure the packed unit…" / "Dividing by attributed units
  flatters the per-unit figure badly…" / "Slow movers carry storage for
  months and the surcharge on ageing stock is brutal." / "On apparel and
  electronics that alone can remove several points of margin…" vs the
  walkthrough's tails); FAQ Q5 answer ("Yes, with one substitution. Replace
  the FBA fulfilment fee with your own pick, pack and delivery cost per
  order…" vs walkthrough's "No. FBM, Fulfilled by Merchant, has its own
  costs…"); Next card 3 description ("earning their storage" vs "earning
  their keep"); CTA body ("says which products deserve the next reorder and
  which should be wound down" vs "then tells you which products to promote,
  which to reprice and which to drop. Half a catalogue is more than enough
  when it is the profitable half."); footer SHORT intro (variant string).
- Artifacts (not copy differences): "Live update" and "Clear/reset" are the
  walkthrough's own section labels, not page copy. Reading para 1 is split
  across TWO text-editor widgets in control (sentence 1 in one widget,
  the rest in the next) — the walkthrough quoted them as one paragraph, so
  the contiguous string is OUT while both halves are IN; the clone renders
  the same text. The footer address string is split across DOM elements in
  control (Suite 480 present in the footer); the walkthrough's single-line
  form is OUT only as a contiguous string — shared Footer chrome, not page
  copy.
- Breadcrumb note: the walkthrough's "Amazon FBA profit Calculator" crumb
  matched IN only via the page-title substring; control's actual last crumb
  is "Amazon FBA profit" (no "Calculator") — the clone uses that.
- Link claims proven false in control: hero pill "Amazon" → /amazon-agency/
  (0× /platforms/amazon/); Next card 2 → /guides/marketplace-selling/
  (0× /guides/marketplace-selling-guide/); Next card 3 + CTA primary →
  /ecommerce-audit/ (0× /free-ecommerce-audit/); "All guides" → /guides/
  (walkthrough agrees here; 0× /resources/guides/).

## Sections (7)

1. Hero — breadcrumb (Home › Resources › Tools › "Amazon FBA profit"),
   pills Calculator → /tools/ + Amazon → /amazon-agency/, H1 left 45px,
   intro, 4-col stat strip (INPUTS Six / RUNS IN Your browser / EMAIL
   REQUIRED No / FORMULA Printed below), buttons "Go to the calculator" →
   #fb-calc + "All tools" → /tools/, hero image below + caption.
2. Calculator (#fb-calc) — eyebrow pill "The calculator", H2 center
   "Every fee against the same unit", intro, six number inputs with $/%
   affixes + helpers, six output tiles (label/value/sub), three formula
   notes. Fully live, no buttons, no validation.
3. Reading it — eyebrow pill, H2 center "Margin decides whether to list.
   Return on cost decides what to reorder.", 3 paragraphs, 3-item
   checklist, image right (tfb-prep).
4. Getting it wrong — eyebrow pill, H2 center "Four ways FBA profit gets
   overstated", intro, 4 cards (3-col grid), closing sentence with links
   → /tools/break-even-acos-calculator/ + /tools/amazon-tacos-calculator/.
5. FAQ — eyebrow pill "Questions", H2 center "FBA profit FAQs", intro,
   6 Q&A single-open (JSON-LD + accordion DOM), 70%/880px.
6. Next — eyebrow pill "Next", H2 center "Related tools and reading",
   no intro, 3 cards (CALCULATOR Break-even ACoS → /tools/break-even-acos-
   calculator/; GUIDE Marketplace selling guide → /guides/marketplace-
   selling/; FREE AUDIT Have us check the catalogue → /ecommerce-audit/),
   "All guides" button → /guides/.
7. Final CTA — GRADIENT panel (inner-container pattern), H2 center
   "Half the catalogue barely breaking even?", body, buttons "Request the
   Free Audit" → /ecommerce-audit/ + "Book a Strategy Call" →
   /book-a-strategy-call/.

## Calculator behaviour (func_test.py, 14 checks, all pass)

- Defaults 34.99/9.50/15/5.69/1.10/4.20 → $9.25 / 26.4% / $10.94 /
  $13.45 / 38.4% / 87.3%.
- Second case 49.99/12.00/8/6.50/1.50/5.00 → $20.99 / 42.0% / $10.50 /
  $25.99 / 52.0% / 155.5%.
- Price-only 49.99 → $22.00 / 44.0% / $13.19 / $26.20 / 52.4% / 207.6%.
- Empty price and price = 0 → all six outputs "—", no validation UI.
- Live update on typing (no button). Tile classes: margin "good" + ROI
  "good" at defaults; net "key warn" + margin "warn" + ROI "warn" on a
  negative-net case; margin plain at 14.3%. Inputs display "34.99" / "5.69"
  (no floating-point artefacts).

## Images (5/5 naturalWidth 1920)

- tfb-hero.webp (NEW) — viewed vs fb-hero-1024x640.jpg: warehouse aisle,
  tall racking of shrink-wrapped cartons, workers in the aisle. Match.
- tfb-prep.webp (NEW) — viewed vs fb-read-1024x658.jpg: hands taping a
  cardboard carton shut with red packing tape. Match.
- tfb-team.webp (NEW) — viewed vs mpg-hero-1024x640.jpg: two people
  packing marketplace orders together at a table in a small fulfilment
  workspace, laptop + stacked cartons. Match.
- tsp-read.webp (REUSED) — viewed vs acos-hero-1024x640.jpg: laptop
  close-up of the realtime analytics dashboard ("Right now 32", "Top
  Active Pages"). The live acos-hero is the SAME photo as the Shopify
  sp-read scene the tsp-read recreation was generated against. Reuse
  correct.
- tpd-audit.webp (REUSED) — viewed vs audit-hero-1024x640.jpg: senior
  strategists reviewing printed performance charts at a table, calculator
  on the table. Framing differs (live is a hands close-up; tpd-audit is
  wider with faces visible) but the scene matches its ALT and the
  Etsy/Shopify reuse precedent. Reuse stands.
- No new generations needed for this page. No dead
  media-generation-*.json sidecars in public/images/.

## Verification (parent re-run, this build)

- Build exit 0. verify.py PASS: copy 93/93, links 15 total / 11 unique
  exact, FAQ 6/6 open-each (answers match control), images 5/5 at 1920,
  overflow 0 @1440/@390, CTA gradient `linear-gradient(125deg, rgb(11, 91,
  244), rgb(10, 68, 196))` radius 28px white H2 center 44px, all 5
  eyebrows pill #EFF4FD/999px, H1 45px left, all 6 H2s 44px center @1440
  (30px @390), FAQ list 806px @1440 (342px @390), defaults exact, literal
  escapes 0.
- verify.py needed two fixes (both mirror the Shopify verify.py): copy
  audit reads textContent, not innerText (collapsed .faq-a answers carry
  `hidden` and innerText excludes them); FAQ questions read via
  `.faq-q span:first-child` (the button textContent includes the "+"
  toggle). These were verify-script bugs, not page bugs.
- Known gap (same as Meta Description Generator): the clone's
  FaqAccordion does not render live's aria-label / keyboard hint
  ("Accordion. Open links with Enter or Space, close with Escape, and
  navigate with Arrow Keys."). Accessibility attribute only, not visible
  copy.
- NOT PUSHED. Awaiting parent verdict check, image upload, and code push.
