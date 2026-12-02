# TikTok Shop Agency — extraction note (Batch 3 page 12 of 22)

- Route: `app/tiktok-shop-agency/page.tsx` (new) + `.tks-*` CSS block in `app/globals.css`
- Live: https://dazzlecommerce.com/tiktok-shop-agency/ — HTML 515,125 bytes, page id 1218, LiteSpeed CSS `6f6944598a5254659bf716bb8bde53a0.css` (post-1218.css, 435,337 bytes)
- Metadata: title "TikTok Shop Agency | Creator, Affiliate & Shop Growth"; description "TikTok Shop agency for shop management, catalog, creator and affiliate programmes, LIVE commerce, shoppable video and Shop Ads. One team, one growth plan."; canonical https://dazzlecommerce.com/tiktok-shop-agency/; modifiedTime 2026-09-04T08:35:04-05:00; NO og:image; twitter "Time to read" / "Less than a minute"

## (a) Structure — 17 blocks (hero + 15 sections + CTA)
Hero (pill EXISTS in control — fa-store chip "TikTok Shop Agency"; walkthrough "no pill" WRONG) · §1 Problem 12 · §2 Services 8 · §3 Operations (1 white card, 3×3 checks) · §4 Catalog (4 sub-cards) · §5 Organic (1 white card, 3×3) · §6 Paid (1 white card, 3×3) · §7 Creative (8 image tiles + 2×4 description checks) · §8 Conversion NAVY #091325 (84/88, journey chips + 4 sub-cards, NO icons on sub-cards, plain closing note — NOT a callout) · §9 Health (1 white card, 3×3) · §10 Social Commerce (NEW vs Amazon/Walmart/eBay shape — 5-chip flow + 4 icon sub-cards) · §11 How It Works 6 steps · §12 Fit navy band? NO — white section, 8 div rows (0 `<table>`) · §13 Why Us 8 · §14 Proof 3 cases WITH images · §15 FAQ 8 · CTA gradient panel.
Section backgrounds (control): hero #F7F9FC 86/90; Problem white; Services #F7F9FC; Operations #F7F9FC; Catalog white; Organic #F7F9FC; Paid white; Creative #F7F9FC; Conversion navy 84/88; Health white; Social Commerce #F7F9FC; How It Works #F7F9FC; Fit white; Why Us #F7F9FC; Proof white; FAQ white; CTA white wrapper + gradient panel. Content sections 100px desktop (72/56 steps).

## (b) Copy audit
- Live sentences vs built HTML: **329/329 IN** (audit.py). FAQ 8/8 Q + 8/8 A verbatim vs live JSON-LD.
- Links main: **20/15 exact match**, 0 external, 0 wp-content, 0 `<table>`.
- H1 53px left (40 @1024, 32 @390); 16 H2s all 44px center offset 0 (36 @1024, 30 @390); 15 pills offset 0; FAQ width 806 @1440 / 859 @1024 / 342 @390; FAQ 8 buttons, single-open works; overflow 0 @1440/@390, 245 @1024 = known shared-header-only defect (all pages).
- Build exit 0; 0 literal `\u2014`/`\u2019` in built HTML.
- Hero stats: 340 Active affiliates (fa-clock) / +4.8x Shop GMV (fa-store) / 3.1x Shop Ads ROAS (fa-chart-line) / 4.8 Shop rating (fa-star).
- Pill icons: hero fa-store; Problem fa-triangle-exclamation; What We Do fa-layer-group; Operations fa-compass; Catalog fa-box-open; Organic fa-magnifying-glass; Paid fa-bullseye; Creative fa-camera; Conversion fa-arrow-trend-up (dark tone); Health fa-shield-halved; Social Commerce fa-map-location-dot; How It Works fa-diagram-project; Fit fa-cubes-stacked; Why Us fa-award; Proof fa-chart-line; FAQs fa-circle-question.
- Problem tiles: SOLID ORANGE #F97316 + pale #FFF1E7 icon (per-widget framed rules in post-1218.css, e.g. 72ea52e/5b3e96d/93527db); all other icon tiles SOLID BLUE #0B5BF4 + pale #EFF4FD (119× elementor-view-framed, 0 stacked). Problem icons in order: user-slash, percent, video-slash, tower-broadcast, triangle-exclamation, star-half-stroke, copy, rectangle-ad, box-open, chart-pie, clock, users-slash.
- Services icons: gears, boxes-stacked, user-group, rectangle-ad, video, tower-broadcast, arrow-up-right-dots, chart-column. Catalog sub-card icons: magnifying-glass, align-left, sitemap, wand-magic-sparkles. Social sub-card icons: user-group, handshake, video, tower-broadcast. Why Us icons: user-group, layer-group, video, calculator, tower-broadcast, shield-halved, bolt, globe.
- Case names: Men's grooming brand plain H3; **Nutriblend LINKED → /nutriblend-supplements-retention-uk/**; Aurelia Studio plain H3. Navy rule `.tks-case-card h3 a { color: #091325 }`. Labels CHALLENGE / SERVICES / STRATEGY / RESULT (singular).
- All closings are plain centered notes (no callout cards on this page): §4 catalog, §8 conversion (plain note on navy, `.tks-closing-navy`, #A9B5C8), §10 social, §11 process. Navy check circles #5D9BFF (`.tks-check-navy`) — caught missing in first build, fixed, rebuilt, verified rgb(93,155,255).

## (c) Images — 12, all generated first try, 0 blocks, all 1920×1280
Live files are all in /2026/09/ (hero `tiktok-shop-agency-hero.jpg` 1600×1100; 11× `dzph-*.jpg` 1200×800). All 12 live files downloaded to ~/workspace/tiktok/live-imgs/ and VIEWED.
- `tiktok-hero.webp` — live: smartphone in tripod clamp, screen shows man in denim overalls + cap against painted desert/cactus mural. Clone: same scene.
- `tiktok-tile-hook.webp` — live dzph-ookcpxameoc: back of blue iPhone on tripod head, laptop blurred behind, wooden desk.
- `tiktok-tile-ugc.webp` — live dzph-ajrzmx9xv7m: phone on tripod, camera app with AE/AF lock filming fairy-light flat-lay, warm bokeh.
- `tiktok-tile-demo.webp` — live dzph-8ti7jbwmx3m: black flexible mini tripod on wooden shelf, grey curtain, mouse on orange pad.
- `tiktok-tile-beforeafter.webp` — live dzph-gtypaqyspya: young woman with braided hair drawing on large digital pen display in bright studio.
- `tiktok-tile-unboxing.webp` — live dzph-pwh87ntyydy: phone on handheld gimbal by a lake at sunset, mountains (alt says "camera and tripod" — actually a gimbal; scene matched as viewed).
- `tiktok-tile-live.webp` — live dzph-0o0gux4ozx4: pro video camera on tripod, LCD showing panel discussion, studio lights.
- `tiktok-tile-card.webp` — live dzph-ka8gj7iammk: plain white ceramic bowl on white background.
- `tiktok-tile-offer.webp` — live dzph-x1fzbudyjs: designer at MacBook Pro in design app with orange poster layouts.
- `tiktok-case-grooming.webp` — live dzph-wg3j83r1ysq: men's grooming flat-lay, wooden comb, open pomade tin, soap bar, wooden razor stand, dark wood.
- `tiktok-case-nutriblend.webp` — live dzph-3ksfrv7ysoq: clear capsule bottle, blank white label, tan background.
- `tiktok-case-aurelia.webp` — live dzph-flkmxec7tx8: studio set, grey seamless backdrop, wooden armchair, plant, LED panels/spotlights, concrete floor.

## (d) Links (control, all bare slugs — 0 /services/ or /platforms/ prefixes in control)
Hero audit → /ecommerce-audit/; See pricing → /pricing/. §2: 01 /ecommerce-management/, 04 /ecommerce-ppc/, 05 /ecommerce-creative-content/, 07 /conversion-rate-optimization/, 08 /ecommerce-marketing/; closing Amazon /amazon-agency/, Shopify /shopify-agency/, platforms /platforms/. §3 closing /ecommerce-management/. §5 closing /ecommerce-seo/. §6 closing /ecommerce-ppc/. §7 closing /ecommerce-creative-content/. Nutriblend /nutriblend-supplements-retention-uk/. After cases: /case-studies/, /portfolio/. FAQ intro /faqs/. CTA audit /ecommerce-audit/, pricing /pricing/.

## (e) Walkthrough-vs-control difference list — 42nd WHOLESALE variant
Parent verdict script ~/workspace/tiktok/verdict.py: **walkthrough strings 54/95 IN, 41 OUT** (all 17 headings IN; all 12 walkthrough hrefs OUT — 0 hits in raw HTML for any /services/… or /platforms/… slug and both /2026/01/ image URLs).
OUT in control: hero intro (control: "…run by one team, because on TikTok Shop these are not separate channels."); §1 intro + card tails 1/2/3/5/6/7/9/10/11 (cards 4/8/12 IN); §2 intro + card 01/02 tails; §3 intro; §4 intro + closing tail ("…rather than a search result."); §5 intro; §6 intro; §7 intro; §8 intro + closing tail ("…before they agree to promote you."); §9 intro; §10 intro + closing ("Burying it inside “creative” is how sellers end up with a shop nobody discovers."); §11 intro + steps 01/02/03 tails + closing ("…programmes stall at month six."); §13 card 1 tail ("…switched on and left.") + card 6 tail ("…rather than appeals after."); case 1 CHALLENGE ("…no commission strategy.") + STRATEGY ("…by round number."); case 2 CHALLENGE ("…no organic content to learn from.") + RESULT ("…by more than double."); case 3 STRATEGY ("…with realistic stock cover."); FAQ A3 + A6 (control versions from JSON-LD); CTA lead ("…whether the category supports it — and what to fix first."); footer intro variant ("grow profitably across platforms, channels and markets" — control is the LONG version, shared Footer already correct).
Walkthrough claims proven WRONG against control: (1) hero "NO pill" — pill EXISTS (icon-list widget 46c13ec, fa-store + "TikTok Shop Agency"); (2) hero + CTA audit buttons → calendly — both → /ecommerce-audit/; (3) all /services/… and /platforms/… hrefs — control uses bare slugs; (4) hero image URL /2026/01/phone-on-tripod-for-filming.jpg — control is /2026/09/tiktok-shop-agency-hero.jpg; (5) case image URL /2026/01/grooming-tool-on-wooden-board.jpg — control is /2026/09/dzph-wg3j83r1ysq.jpg; (6) §11 Fit "TABLE" — div rows, 0 `<table>`; (7) CTA "blue panel" — the usual gradient panel (linear-gradient 125deg #0B5BF4→#0A44C4); (8) §9 Conversion pill — EXISTS in control (fa-arrow-trend-up).
Clone uses control copy throughout.

## (f) CSS classes
`.tks-*`: hero, hero-imgcol, hero-stats, hero-stat, hero-stat-icon, hero-btns, section, head, tile (+blue/orange/lg), card-head, prob-grid/card, services-grid/card, service-num, closing, closing-navy, list-card, list-grid, ops-grid/card, tiles-grid, tile-card, bullets-card, bullets-grid, navy, journey, journey-item, journey-chip, journey-arrow, conv-grid/card, check-navy, steps-grid/card, step-num, compare-head/row(-alt), why-grid/card, case-grid/card, case-sub, case-img, case-gallery, case-label, case-metrics, metric, case-btns, faq-list, final-cta-blue, cta-btns. Media steps ≤1024 / ≤767.

## (g) Known gaps
- Created images are matching stand-ins, not pixel-identical; live forces hero 16/9 and tiles/cases 16/10 crops (clone shows full 3:2 frames, as on pages 24–46).
- Pill/card icons are Font Awesome equivalents of live's icons (live uses FA svg set — all 16 pill icons + card icons verified present in FA Free).
- Live "unboxing" tile is a phone on a gimbal, not a tripod (alt text is wrong on live); clone matches the viewed scene.
- FAQ questions render as `<button><span>` vs live H3; shared-header 1024px overflow (245px) is the known header-only defect, not page-caused.
