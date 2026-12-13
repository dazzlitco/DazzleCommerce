# Shopify vs WooCommerce comparison — extraction note

Page 5 of the authorized next-10 run; 126 of 177 when pushed. Built 2026-12-12, NOT pushed.
Route: `app/guides/comparisons/shopify-vs-woocommerce/page.tsx` (new) + `.cmpsw-*` CSS block
immediately before `/* Footer */` in `app/globals.css` (prefix verified FREE: 0 in globals.css,
0 in tsx before work; id selectors page-scoped as `.cmpsw-page#cmpsw-*`).

## Control
- Plain live URL HTML 485,174 bytes + WP REST 242,404 bytes (fetched 2026-12-10).
- `control-text.txt` extracted first (412 nodes); copy built ONLY from it + JSON-LD/DOM.
- LiteSpeed CSS downloaded to `all.css` (865,881 bytes, 30 files) for alignment/padding proofs.
- Title "Shopify vs WooCommerce Compared | Dazzle Commerce"; meta desc "A trading-led
  comparison…"; twitter data1 "Less than a minute"; og:image dzph-rqmwnkrlvuw.jpg 1200x800;
  modifiedTime 2026-09-05T21:16:25-05:00. (A second meta description "Hosted guardrails…"
  exists later in the document; the head one above is canonical.)
- 0 real `<table>` tags (div rows). rsaquo 4×. "desktop" 2× outside data-settings, both in
  the dzph-osilnlacwyg alt — no stray added; alt used verbatim.

## Structure (11 sections, live ids)
Hero `#cmpsw-hero` (breadcrumb, pills "Comparison" singular → /guides/comparisons/ +
"Store platforms" → /platforms/, H1 left, meta strip before buttons, buttons →
#cmpsw-verdict/#cmpsw-matrix, image + caption) → short answer `#cmpsw-verdict` (plain
eyebrow, H2 27px left, 2 cards 6 items each, chips "Faster to trade"/"More control") →
at a glance `#cmpsw-matrix` (centred pill + H2 44px, 10-row div table) → rounds wrapper
`#cmpsw-rounds` (sticky TOC "COMPARED ON" 26% top 110 desktop-only, 8 rounds
`#sw-cost…#sw-exit`, each eyebrow ROUND 0N + time, H2 29px left, intro, image + caption,
Shopify-blue/WooCommerce-purple columns with "Watch out:" callouts, pale-green edge box;
round 01 extra cost div table 6 rows; round 04 WORTH KNOWING info box with link
"complete guide to Shopify SEO" → /guides/shopify-seo/; round 06 paragraph + "See our CRO
service" → /conversion-rate-optimization/) → decision framework `#cmpsw-score` (centred
pill fa-scale-balanced + H2, 8-row div table If/weight/points, 3 icon cards) → next steps
`#cmpsw-path` (4 numbered cards, titles linked) → FAQ `#cmpsw-faqs` (8, JSON-LD + DOM; Q7
"partners" → /partners/; Q8 "free eCommerce audit" → /ecommerce-audit/ + "Shopify profit
calculator" → /tools/shopify-profit-calculator/) → related services `#cmpsw-services`
(centred pill fa-signs-post + H2 44px centre, icons fa-brands fa-shopify / fa-wordpress /
fa-magnifying-glass-chart) → keep reading `#cmpsw-related` (3 image cards GUIDE/COMPARISON/
INSIGHT + All guides) → final CTA (gradient panel, inner-container pattern).

## Proved from LiteSpeed CSS / DOM (2026-12-12)
- Paddings: hero 40/70 #F7F9FC, verdict 66/30, matrix 100/100 #F7F9FC, rounds 50/40,
  score 100/100 #F7F9FC, path/faqs/related 100/100, services 84/84 #F7F9FC, CTA outer
  90/100. Tablet 72/72, mobile 56/56 throughout.
- CTA element b5d987b: background-image linear-gradient(125deg,#0B5BF4,#0A44C4), radius
  28px, padding 72/72/56, align-items center. H2 44px centre white. NOT solid.
- H1 45px left (35/28); SA H2 27px left (25/22); round H2s 29px left (26/23); all other
  H2s 44px centre (36/30) — including Related services.
- Eyebrows: icon-list pill chips (bg #EFF4FD, border #DCE8FE, radius 999, padding
  7/18/7/15, centred) for At a glance (fa-layer-group), Decision framework
  (fa-scale-balanced), Next steps (fa-forward), Questions (fa-circle-question), Related
  services (fa-signs-post), Keep reading (fa-forward). THE SHORT ANSWER is plain
  text-editor 12.5px #0A4ED4 ls 1.1px left.
- Div tables shade EVEN body rows (#F7F9FC rows 2/4/6…; header #091325 radius 14 top).
- Col H3s 19px: Shopify #0A4ED4, WooCommerce #8B5CF6. SA chips green #0A7A55 / purple
  #6D3FD4. SA list icons green #0D9668; round column icons blue/purple matching H3s.
- TOC sticky proved from data-settings (sticky top, desktop only, offset 110,
  sticky_parent yes); col width 26%; card white/border #E6EBF3/radius 18/padding 22.
- FAQ list 70%/880px (88% ≤1024, 100% ≤640), answers 15.5px/1.72 max-width 70ch,
  descendant selector.
- Hero pill 1 "Comparison" (singular, node 0009); breadcrumb crumb "Comparisons" (plural).

## Corrections to brief / walkthrough (built from control)
- Unique hrefs in `<main>`: **27**, not parent brief's 26 (10 anchors + 17 paths; the
  brief's own list contains 27 — arithmetic miscount, third time).
- SA lists are **6 items each**, not 7 (brief + walkthrough both wrong).
- Related services eyebrow is a centred pill and H2 is 44px centre — brief's
  "plain eyebrow left + H2 left" and walkthrough's same claim are WRONG.
- All walkthrough `/services/*` links wrong; control bare slugs used (/shopify-agency/,
  /woocommerce-agency/, /ecommerce-development/, /conversion-rate-optimization/,
  /ecommerce-seo/). Keep-reading card 3 → /blog/why-ecommerce-audits-find-the-wrong-problem/.
- CTA gradient, not walkthrough's "SOLID bright blue". "desktop" stray false (alt only).
- Walkthrough SA check icons "blue/purple" wrong — SA icons are green #0D9668.
- Round 06 intro "it runs in Shopify favour" reproduced verbatim (missing possessive on
  live). No curly apostrophes anywhere in control text.

## Variant verdict
Walkthrough quoted strings ≥40 chars vs control (entity-aware): TOTAL 236, IN 162, OUT 74,
raw OUT share 31%. Genuine-copy OUT subset ≈20 sentences (8% of total): round 02–08
intros/edge bodies and framework/next-step bodies rewritten in the rendered view
(e.g. "Shopify's favour for most brands", "category of work from your week"). Rest of OUT
is walkthrough prose fragments. Parent to make the wholesale/narrow call; built from
control regardless.

## Images (12: 11 reuses viewed vs alts + 1 new)
1. Hero dzph-rqmwnkrlvuw → tli-roas.webp (laptop + coffee; established mapping from
   Amazon vs Walmart related card).
2. R01 roas-hero → tbr-roas.webp (hand, calculator, printed charts).
3. R02 ecommerce-development-hero → ecommerce-development-hero.webp (code on laptop).
4. R03 dzph-osilnlacwyg → ecommerce-web-design-hero.webp (two people at desktop screens;
   established mapping).
5. R04 ecommerce-seo-hero → ecommerce-seo-hero.webp (analytics charts).
6. R05 platforms-hero → platforms-hero.webp (team around table).
7. R06 conversion-rate-optimization-hero → conversion-rate-optimization-hero.webp
   (checkout UI).
8. R07 dzph-ynllmmwbdi0 → **cmpsw-scale.webp (NEW, generated)** — tablet with rising
   performance graph; invented "+128%"/"248.6K" figures.
9. R08 dzph-d01coasdr0 → ecommerce-creative-content-category-content.webp (figures on
   screen; established mapping; invented NASDAQ text).
10. Related 1 shopseo-hero → gdx-shopseo.webp (store owner managing orders; invented
    "LUMIÈRE" brand).
11. Related 2 walmart-marketplace-management-hero → walmart-hero.webp (stocked aisle).
12. Related 3 audit-hero → ecommerce-audit-hero.webp (strategists reviewing charts).

## Verification (verify.py, parent-pattern)
Build exit 0. Copy 412/412 nodes ≥12 chars. Links 27/27 exact (empty diffs both ways).
FAQ 8/8 present + all 8 opened. Images 12/12 naturalWidth>0 after full scroll. Literal
\u2014/\u2019 = 0. "desktop" in built main = 1 (alt only). Computed: H1 45 left; SA H2 27
left; round H2s 29 left; matrix/framework/next/faq/services/related H2s 44 centre; CTA
gradient 125deg + radius 28 + white H2; eyebrow pill bg rgb(239,244,253) radius 999;
plain eyebrow 12.5px #0A4ED4 transparent bg; edge label 12px #0A7A55, info label 12.5px
#0A4ED4 (specificity trap avoided — labels at (0,3,1)); table head #091325/white text,
body row1 white row2 #F7F9FC; TOC sticky top 110px; FAQ width 806.4px @1440 / 342px
@390; overflow 0 @1440/@390. Regression: Etsy SEO Tools + Best SEO H1s 45px left,
overflow 0 — no cross-page CSS bleed.

## Defects caught/fixed during build
- CSS transform line-filter initially dropped both responsive grid rules (lines contained
  the unused .cmpsw-decides-grid selector); restored without it before build/verify.

## Known gaps
- Created/reuse images are stand-ins with small invented on-screen text/digits
  (cmpsw-scale figures, gdx-shopseo "LUMIÈRE", category-content NASDAQ line, checkout
  card numbers).
- FAQ `<button>` vs live H3, no aria-label (shared gap).
- Services icons fa-brands substitutions for live custom brand SVGs (same as Best SEO).
- Hero/round/related images forced 16/9 / 16/10 / 16/10 per family pattern.
