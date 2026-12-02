# AliExpress Seller Management — extraction note (Batch 3 page 18)

- Route: `app/aliexpress-seller-management/page.tsx` (1,274 lines)
- Live: https://dazzlecommerce.com/aliexpress-seller-management/ — page id 1224, post CSS `b70388073ea747b8b731b4597ce21ea5.css` (439,990 bytes), live HTML `live-alx.html` (522,343 bytes)
- Metadata: title "AliExpress Seller Management Agency | Cross-Border"; og:description "AliExpress seller management for cross-border growth: store operations, international catalog, listing optimization, ads, promotions and global strategy."; modifiedTime 2026-09-04T08:36:00-05:00; twitter "Time to read" / "Less than a minute"; NO og:image.
- CSS: new `.alx-*` block (160 lines) in `app/globals.css` before `/* Footer */`, mirrored from the `.non-*` block (same 154 rules, renamed). NOTE: the `.jum-*` block (Jumia, built in parallel) sits between the `.non-*` and `.alx-*` blocks — the alx block was inserted by content-anchored copy, not line numbers.

## Structure (17 blocks: hero + 15 sections + CTA, 16 H2s)

Hero (pill EXISTS in control — icon-list chip, `fas fa-arrow-trend-up`, NOT the store SVG used on Daraz–Jumia), H1 "AliExpress Seller Management for Cross-Border Marketplace Growth" 53px, lead per control, 3 check bullets, buttons "Book an AliExpress audit" → /ecommerce-audit/ + "See pricing" → /pricing/, stats +3.4x 11.11 GMV / 4.8 Store DSR / +29% Contribution / 3.9x Ad ROAS. Hero image = container port at sunset.
§1 Problem (12 cards, orange solid tiles) · §2 Services (8 cards, 01/03/04/06/07/08 linked, 02+05 plain) · §3 Operations (9 bullets, 3-col list card) · §4 Catalog (4 sub-cards) · §5 Organic (9 bullets) · §6 Paid (9 bullets) · §7 Creative (8 bare-image tiles + 8 bullets) · §8 Conversion (NAVY #091325, funnel Visibility → Listing → Cart → Purchase → **Delivered as described** — FIVE steps, not four — + 4 sub-groups Positioning/Presentation/Trust/Offer, no icons on sub-cards, navy checks #5D9BFF) · §9 Health (9 bullets, NO closing line in control) · **§10 Cross-Border (NEW — replaces Campaigns/Regional; pill "Cross-Border", H2 "Cross-border marketplace growth", timeline Market selection → Localization → Pricing & duty → Shipping method → Delivery promise → Post-purchase + 4 sub-cards Market Localization / International Pricing / International Catalog Strategy / Cross-Border Operations)** · §11 How It Works (6 steps) · §12 Fit (navy band + 8 alternating div rows, 0 `<table>`) · §13 Why Us (8 cards) · §14 Proof (3 NEW cases: Nordvelt, Casa Lumo, Ridgeline Tech — plain H3, NOT links; labels CHALLENGE/SERVICES/STRATEGY/RESULT) · §15 FAQ (8) · CTA gradient panel.

Section backgrounds (control-verified per data-id): Services/Operations/Organic/Creative/How It Works/Why Us = #F7F9FC; Problem/Catalog/Paid/Health/Cross-Border/Fit/Proof/FAQ = white; Conversion = #091325 navy; CTA = gradient panel.

## Control facts (walkthrough claims proven WRONG — clone uses control)

- Walkthrough is a WHOLESALE variant: 41/80 walkthrough strings IN, 39 OUT (`verdict.py`). Rewritten in control: hero intro, §1 intro + cards 6/8/9/10/11, §2 intro + card 03, §3 intro, §4 intro + closing, §5 intro, §6 intro, §7 intro, §8 intro + closing, §9 intro, §10 intro + closing, §11 intro + all 6 step bodies + closing, §13 cards 1/5, §14 Nordvelt STRATEGY/RESULT, Casa CHALLENGE/STRATEGY, Ridgeline CHALLENGE/STRATEGY, CTA lead, footer intro.
- §12 Fit is NOT a real table: 0 `<table>` in served HTML — div rows, as on every previous page.
- §2 card 04 → /ecommerce-ppc/ (walkthrough's /ppc-paid-advertising/ = 0× in control); §6 closing → /ecommerce-ppc/ (same).
- §2 closing "Alibaba.com B2B" → /alibaba-b2b-agency/ (walkthrough's /alibaba-seller-management/ = 0× in control).
- CTA lead in control: "…and tell you which two things to fix first — whether or not you hire us." (walkthrough's "which three changes would move contribution most", no tail, = 0×). CTA is the gradient panel.
- Footer LONG intro in control ("grow revenue across Shopify, Amazon, WooCommerce, Walmart, TikTok Shop, eBay and Etsy"); walkthrough's "grow profitably across platforms, channels and countries" = 0×.
- Header CTA /30min (1×); "strategy-call" 3× are the /book-a-strategy-call/ footer links.
- Hero pill EXISTS (fa-arrow-trend-up icon-list chip); walkthrough's "no separate pill text" is wrong.
- Hero image file: control is /2026/09/aliexpress-seller-management-hero.jpg; walkthrough's /2025/11/ URL is wrong. All 8 tile + 3 case files are /2026/09/dzph-*.jpg in control, NOT the walkthrough's /2025/11/pexels-*.jpg URLs.
- Nordvelt case image is a plain white cylinder (dzph-ani3eqlfepk), NOT the argan-oil board — the walkthrough's "same file as creative tile 1" claim is wrong in control.
- §9 Health has NO closing line in control (verified: next element after the 9 bullets is the §10 pill).
- §14 case names are NOT links (no `<a>` on any case H3 in control); the `.alx-case-card h3 a` navy rule is present in the mirrored CSS but unused.
- FAQ Q7 inline links verified in control: Amazon → /amazon-agency/, eBay → /ebay-store-management/, all platforms → /platforms/.

## Icons (from live DOM, in order)

- Pills: hero fa-arrow-trend-up; Problem fa-triangle-exclamation; What We Do fa-layer-group; Operations fa-store; Catalog fa-box-open; Organic fa-magnifying-glass; Paid fa-bullseye; Creative fa-camera; Conversion fa-globe (dark tone on navy); Health fa-shield-halved; Cross-Border fa-calendar-days; How It Works fa-diagram-project; Fit fa-compass; Why Us fa-award; Proof fa-chart-line; FAQs fa-circle-question.
- Hero stats: +3.4x fa-sack-dollar; 4.8 fa-store; +29% fa-chart-column; 3.9x fa-chart-line.
- Problem cards: fa-earth-americas, fa-calculator, fa-truck-plane, fa-star-half-stroke, fa-scale-unbalanced, fa-list-check, fa-calendar-xmark, fa-rectangle-ad, fa-percent, fa-boxes-stacked, fa-chart-pie, fa-users-slash.
- Service cards: fa-gears, fa-boxes-stacked, fa-magnifying-glass-chart, fa-rectangle-ad, fa-percent, fa-camera, fa-arrow-up-right-dots, fa-chart-column.
- Catalog sub-cards: fa-magnifying-glass, fa-align-left, fa-sitemap, fa-wand-magic-sparkles.
- Cross-Border sub-cards: fa-earth-europe, fa-tags, fa-box-open, fa-truck-plane.
- Why Us cards: fa-globe, fa-language, fa-calculator, fa-truck-plane, fa-star, fa-chart-line, fa-file-invoice, fa-layer-group.
- Icon tiles SOLID (control: 40 framed icon widgets, 0 stacked; framed rule = solid #0B5BF4 bg + pale #EFF4FD icon; Problem = solid #F97316 + pale #FFF1E7).

## Links (main content, control)

22 links / 15 distinct, 0 external: hero /ecommerce-audit/ + /pricing/; §2 cards /ecommerce-management/, /ecommerce-seo/, /ecommerce-ppc/, /ecommerce-creative-content/, /conversion-rate-optimization/, /ecommerce-marketing/; §2 closing /alibaba-b2b-agency/ + /platforms/; §3 /ecommerce-management/; §5 /ecommerce-seo/; §6 /ecommerce-ppc/; §7 /ecommerce-creative-content/; §14 /case-studies/ + /portfolio/; FAQ intro /faqs/; FAQ Q7 /amazon-agency/ + /ebay-store-management/ + /platforms/; CTA /ecommerce-audit/ + /pricing/.

## Images (12, all 1920×1280, all generated first try, 0 blocks)

Live files viewed (all /2026/09/): hero `aliexpress-seller-management-hero.jpg` (container port at sunset, pink sky, KALMAR cranes, blue-container truck); tiles `dzph-fbd9esmhvpo` (argan oil product board: Ela De Pure bottle + texture swatch + argan nuts + benefits), `dzph-tnbdrx9yaxk` (coiled white tape measure on bright pink), `dzph-xpjsmamubk4` (designer reviewing brand board on screen), `dzph-wzqmozrq1vu` (living room, tan leather chairs, stove, forest windows), `dzph-z2que2jxt9u` (fan of colour swatch strips), `dzph-faopbpmznfq` (blue/yellow retractable tape measure, blade extended), `dzph-xihqik6rd9k` (large monitor showing mobile app designs, mint mug), `dzph-syo5eazbrls` (man with glasses viewing technical 3D drawings on a monitor); cases `dzph-ani3eqlfepk` (plain white cylinder on white), `dzph-wahfnoqbynm` (three measuring tapes/rulers side by side), `dzph-osilnlacwyg` (two people at iMacs in an office, man in yellow shirt foreground).

| Clone file | Blob SHA (short) | Live file |
|---|---|---|
| aliexpress-hero.webp | c55db936 | aliexpress-seller-management-hero.jpg |
| aliexpress-tile-main.webp | 468fb3b1 | dzph-fbd9esmhvpo-1024x683.jpg |
| aliexpress-tile-scale.webp | e47cc11b | dzph-tnbdrx9yaxk-1024x683.jpg |
| aliexpress-tile-spec.webp | e7c053f6 | dzph-xpjsmamubk4-1024x683.jpg |
| aliexpress-tile-lifestyle.webp | 00333b27 | dzph-wzqmozrq1vu-1024x683.jpg |
| aliexpress-tile-variation.webp | 56a9ab2c | dzph-z2que2jxt9u-1024x683.jpg |
| aliexpress-tile-sizing.webp | a3238a12 | dzph-faopbpmznfq-1024x683.jpg |
| aliexpress-tile-store.webp | 6e613360 | dzph-xihqik6rd9k-1024x683.jpg |
| aliexpress-tile-campaign.webp | a2be6ec7 | dzph-syo5eazbrls-1024x683.jpg |
| aliexpress-case-nordvelt.webp | 0a3a62be | dzph-ani3eqlfepk-1024x683.jpg |
| aliexpress-case-casalumo.webp | ec7c9594 | dzph-wahfnoqbynm-1024x683.jpg |
| aliexpress-case-ridgeline.webp | 11bebfe2 | dzph-osilnlacwyg-1024x683.jpg |

## Local verification (Playwright, localhost:4174)

- Build exit 0; 0 literal `\u2014`/`\u2019` in built HTML.
- Copy audit: 371/371 live lines IN, 0 missing.
- Links main: live 22/15 = built 22/15 exact, 0 external, 0 wp-content, 0 `<table>`.
- FAQ: Q 8/8, A 8/8 verbatim vs JSON-LD; single-open works (1 open after each click).
- H1 53px left; 16 H2s 44px center, offset 0; 16 pills, 0 off-center.
- Images 12/12 naturalWidth 1920 (3 case images read 0 in the fast scroll-through — lazy-load timing, all 1920 after scrollIntoView, same artifact as Shopee/Lazada/noon).
- FAQ width 806px @1440 / 859px @1024 / 342px @390; overflow 0 @1440/@390, 245px @1024 (header-only, known shared-header issue).
- Navy check circles rgb(93,155,255); case names navy rgb(9,19,37); navy section bg rgb(9,19,37), height 917px, H2 white.
- Screenshots: shot-hero.png, shot-navy2.png, shot-cases2.png (the first navy/cases shots caught mid smooth-scroll; retaken and verified).

## Local blob SHAs

- `app/aliexpress-seller-management/page.tsx`: `e5a9bd880ce86630e3cf4a82a03d7ce7725308d6`
- `app/globals.css`: `534cb4784bb0b795cad6984ce761b1074bedd0ff`
- Extraction note: this file (`clone-plan/aliexpress-extraction.md`)

## Gaps / notes

- Created images are matching stand-ins, not pixel-identical; the live tile/case photos are generic stock (Pexels-style dzph files) whose alts do not match the tile headings — clone matches the viewed scenes and keeps live alts verbatim.
- Pill/card icons are the closest Font Awesome equivalents of the live icons (live mixes FA `<i>` icons and Elementor `e-fas-*` SVGs; clone uses the FA class for each).
- The local http server on port 4174 was left running in the background (started for verification).
- Variant ordinal: walkthrough 41/80 IN, 39 OUT = wholesale. Jumia's verdict is still pending at build time — if Jumia is wholesale 48th, this is 49th; if Jumia is not wholesale, this is 48th. Parent to confirm numbering.
