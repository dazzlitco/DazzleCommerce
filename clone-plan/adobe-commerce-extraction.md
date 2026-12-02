# Adobe Commerce Agency — extraction note (Batch 3 page 05 of 177)

- Live URL: https://dazzlecommerce.com/adobe-commerce-agency/
- Live HTML: `live-adc.html`, 488,114 bytes, fetched 2026-12-01 16:54 UTC (HTTP 200).
- Page id: 1213 (`wp-json/wp/v2/pages/1213`, `elementor-post-1213-css`); post-9 is the theme template.
- Post CSS: `post-1213.css`, 407,947 bytes (LiteSpeed `3087d431079fa2f47550d045582add7c.css`).
- Title (served HTML): `Adobe Commerce &amp; Magento Agency | Dazzle Commerce`.
- modifiedTime: `2026-09-03T12:04:38-05:00`.
- Meta description: "Adobe Commerce and Magento agency for store management, marketing, SEO, PPC, CRO, retention, B2B configuration, upgrades and performance engineering."
- Twitter: card `summary_large_image`, label1 "Time to read", data1 "Less than a minute". NO og:image in served HTML.
- Walkthrough: browser task, 2026-12-01 08:44–08:53 PST, title "Adobe Commerce & Magento Agency | Dazzle Commerce".

## Claim-by-claim resolutions (served HTML = control)

- (a) HEADER CTA: `/30min` IN (1 occurrence, header button). `/strategy-call` ×3 are ALL `/book-a-strategy-call/` footer links, not the header CTA. Shared Header NOT changed.
- (b) FOOTER INTRO: LONG version ("grow revenue across Shopify, Amazon, WooCommerce, Walmart, TikTok Shop, eBay and Etsy") IN (1). Walkthrough's SHORT version ("grow profitably — without the overhead of building everything in-house") OUT (0). Shared Footer NOT changed.
- (c) HERO INTRO: walkthrough quote OUT — it is a truncation. Control full text (2 sentences, ends with a period): "Management, marketing, development and creative for Adobe Commerce and Magento Open Source merchants — large catalogs, multi-store, B2B and the operational complexity that comes with both. One Magento eCommerce agency for the storefront, the search traffic and the catalogue, rather than three vendors blaming each other."
- (d) HERO IMAGE FILE: walkthrough's URL OUT — `adobe-commerce-hero.webp` occurs 0 times. Control file: `wp-content/uploads/2026/09/adobe-commerce-agency-hero.jpg`, 1600×1067, alt "Interior of a large modern department store with merchandise displays" (viewed directly before generating). Generated `public/images/adobe-commerce-hero.webp` matches the scene (long central aisle, fluted white columns, dark ceiling with track spotlights, wooden counters, kimono mannequins + folding fans left, straw bags/hats/bouquets right, shoppers, blue display tables mid-distance, tiled floor).
- (e) §6 PILL: walkthrough "NO pill" OUT. Control HAS the pill: icon-list widget `a3f5adb`, `fa-user-group`, text `Conversion`, centred, inside the §6 section container (`b4a3e29`/`549fa74`). Third consecutive page where the walkthrough claimed no §6 pill and control had one (WooCommerce, BigCommerce, Adobe Commerce). Built with the pill, dark tone.
- (f) §9 FIT TABLE: walkthrough "TABLE" OUT — `<table>` count 0. Div rows with a navy header band (`a6c9b9d`, background #091325, "Your goal" / "How we help"). Built as div rows, same as Platforms/Shopify/WooCommerce/BigCommerce.
- (g) CASE-NAME LINKS: Northwind Supply NOT a link (plain H3), Luxury Comforts NOT a link (plain H3), VAC Vacuums LINKED — but the walkthrough's slug OUT: control href is `/vac-vacuums-amazon-marketplace-europe/` (1 occurrence, NO `/case-studies/` prefix — same reused slug as BigCommerce's VAC link). Navy rule applied: `.adc-case-card h3 a { color: #091325 }` (verified: linked name renders rgb(9,19,37)).
- (h) §2 SERVICE-CARD HREFS: all 8 IN as walkthrough claimed: Management → `/ecommerce-management/`, Marketing → `/ecommerce-marketing/`, Magento SEO → `/ecommerce-seo/`, PPC → `/ecommerce-ppc/`, CRO → `/conversion-rate-optimization/`, Email & Retention → `/email-retention-marketing/`, Development → `/ecommerce-development/`, Creative & Content → `/ecommerce-creative-content/`.
- (i) IN-TEXT LINKS: §2 closing audit → `/contact/` IN (NOT `/ecommerce-audit/`), pricing page → `/pricing/` IN. §3 closing → `/ecommerce-management/` IN. §4 closing → `/ecommerce-marketing/`, `/conversion-rate-optimization/`, `/email-retention-marketing/` IN. §5 closing → `/ecommerce-development/` IN. §6 closing CRO page → `/conversion-rate-optimization/` IN. FAQ intro → `/faqs/` IN. Proof buttons → `/case-studies/`, `/portfolio/` IN. Hero buttons → `/ecommerce-audit/`, `/pricing/` IN. CTA buttons → `/ecommerce-audit/`, `/pricing/` IN. Main links live 24/15 — built 24/15, exact match, 0 external in main.
- (j) H2s: all 13 IN verbatim, including the non-standard ones: "Magento development & technology" (§5), "Extensions & integrations" (§7), "Adobe Commerce & Magento FAQs" (§12). H1 IN: "An Adobe Commerce Agency for Catalogs That Outgrew Everything Else".
- (k) FAQ: 8 questions, nested-accordion widget `c20380a` (fa-plus/fa-minus toggles). Site-wide rule in `dz-site-fixes-inline-css`: `.elementor-widget-nested-accordion{width:70%!important;max-width:880px!important;...}`. Built with shared FaqAccordion + rotateIcon at the live width.
- (l) ICON TILES: `elementor-view-framed` 120, `elementor-view-stacked` 0 — SOLID everywhere (blue #0B5BF4 bg + #EFF4FD icon; orange #F97316 bg + #FFF1E7 icon).
- (m) §6 SECTION BACKGROUND: navy #091325 (container `b4a3e29`), same as BigCommerce §6. Section backgrounds: hero #F7F9FC, §1 white, §2 #F7F9FC, §3 #F7F9FC, §4 white, §5 #F7F9FC, §6 navy, §7 white, §8 #F7F9FC, §9 white, §10 #F7F9FC, §11 white, §12 white, CTA white wrapper + gradient panel.

## CSS-proven sizes (post-1213.css)

- H1 (widget `492ff4b`): 53px/800/1.1em/-1.8px #091325, steps 40px / 32px.
- H2s: 44px (all 13 content H2 widgets).
- Hero: 86/90 flat #F7F9FC (72/72 ≤1024, 56/56 ≤767). Grid 55/40 gap 52. Lead 19px max-width 660 left. Hero image radius 20 + shadow. Stat grid 2 cols, gap 12, margin-top -42px, padding 0 10px; white cards radius 14, 33px solid blue tiles, 23px blue values, 12.5px labels.
- Sections 100px (72/56). Header blocks gap 16px + padding-bottom 46px. Intros 17px/1.7 #5D6675 centered.

## Structure (14 sections)

Hero (pill "Adobe Commerce & Magento", fa-box-open; 3 checks; 4 stats 2.3s Mobile LCP / 48k SKUs managed / +34% B2B repeat orders / -41% Extension count; stat icons fa-mobile-screen, fa-boxes-stacked, fa-repeat, fa-chart-column — verified by document order, each icon widget immediately precedes its stat value) · §1 Problem (12 cards, orange 56px tiles) · §2 What We Do (8 numbered services, all titles links) · §3 Operations (4 cards: Products & Catalog, Store Operations, Technical Health, Reporting) · §4 Growth Model (3 lanes, label chips + down arrows) · §5 Build (10-item list, 2×5) · §6 CRO navy (journey chips Homepage/Category/Product/Cart/Checkout/Purchase; 4 cards, NO icons on live — see note below) · §7 Stack (5 cards) · §8 How It Works (6 steps, 46px blue badges) · §9 Fit (8-row compare, navy header band) · §10 Why Us (8 cards) · §11 Proof (3 cases + 2 buttons) · §12 FAQ (8 Q+A) · CTA (no pill, gradient panel).

## Pill icons (live's own FA choices)

Hero fa-box-open · Problem fa-triangle-exclamation · What We Do fa-layer-group · Operations fa-compass · Growth Model fa-arrow-trend-up · Build fa-code · Conversion (§6) fa-user-group · Stack fa-screwdriver-wrench · How It Works fa-diagram-project · Fit fa-bullseye · Why Us fa-award · Proof fa-chart-line · FAQs fa-circle-question.

## Card icons (live's own FA choices)

- Problem (12, orange tiles): fa-gauge-high, fa-plug-circle-exclamation, fa-money-bill-trend-up, fa-database, fa-magnifying-glass, fa-box-open, fa-briefcase, fa-server, fa-cart-arrow-down, fa-users-slash, fa-rotate-right, fa-chart-pie.
- Services (8, 46px blue tiles): fa-gears, fa-bullhorn, fa-magnifying-glass-chart, fa-rectangle-ad, fa-arrow-up-right-dots, fa-envelope-open-text, fa-code, fa-camera.
- Operations (4): fa-box-open, fa-sliders, fa-wand-magic-sparkles, fa-chart-column.
- Stack (5): fa-bullhorn, fa-chart-simple, fa-truck-fast, fa-headset, fa-database.
- Why Us (8): fa-store, fa-layer-group, fa-screwdriver-wrench, fa-sack-dollar, fa-chart-line, fa-people-group, fa-briefcase, fa-file-invoice.
- Conversion (§6, navy): NO icons on live — the 4 cards are h3 + check-list only. (Flag: the BigCommerce clone page renders conversion-card icons fa-compass / fa-bag-shopping / fa-mobile-screen / fa-credit-card, but BGC live HTML has fa-compass ×1 — the Operations pill only — and fa-bag-shopping / fa-credit-card / fa-mobile-screen ×0 in main. The BGC page's conversion-card icons appear to be invented, not live's. ADC was built without them, per live.)

## Walkthrough-vs-control differences (for the parent's variant verdict — NOT a verdict)

The walkthrough text differs from control in many places; the build uses control throughout. Diffs found while extracting (parent to confirm with full-sentence greps): hero intro truncated; hero image file .webp vs control .jpg; footer short intro OUT; §6 pill claimed absent, present in control; §9 claimed table, 0 tables in control; VAC slug claimed with /case-studies/ prefix, control has none. Copy diffs: §1 intro + card bodies 1, 2, 3, 5, 6, 7, 9, 10, 12; §2 intro + card 3/7 extended bodies; §3 intro; §4 intro + all 3 lane bodies; §5 intro + lead-in; §6 intro; §7 intro + closing; §8 intro + steps 1, 2, 3, 5, 6 + closing; §10 cards 2, 3, 6, 7, 8; §11 Northwind challenge/execution, Luxury challenge/execution/result (cache hit rate "under 40%" in control vs "62%" in walkthrough; next upgrade "a third of the previous one" vs "down by more than half"), VAC challenge/execution/result; FAQ answers 2, 3, 4, 5, 6, 8 (Q1 and Q7 match); CTA lead tail ("tell you what to fix first, whether or not you hire us" vs walkthrough "give you a number for what it costs to run and what it would cost to fix"). §9 rows, §2/§3/§4/§5/§6 closing lines, §8 step 4, §10 cards 1/4/5, §11 case names/subs/metrics, and FAQ Q1/Q7 match the walkthrough.

## Build & verification (local only, NOT pushed)

- Files: `app/adobe-commerce-agency/page.tsx` (43,257 bytes, blob `07fc1871b87f418c30d266c49038b89cc1331efe`); `app/globals.css` `.adc-*` block, 151 lines before `/* Footer */` (blob `8ba511f21d7be9e67ca8371f7b3eab8049742fe1`); `public/images/adobe-commerce-hero.webp` (631,686 bytes, 1920×1280, blob `9428f7afe710c84eeeba8fc35042574ed334874c`).
- `npm run build` exit 0; route `/adobe-commerce-agency/` renders (200).
- Alignment @1440: H1 53px left; all 13 H2s 44px center offset 0; 13 pills (12 centered offset 0, hero pill left); FAQ width 806 @1440 / 859 @1024 / 342 @390.
- Copy audit: live 142 sentences, built 134 — the only diff is the 8 FAQ Q+A pairs merged in the built accordion text (same known artifact as Shopify); FAQ Q 8/8 and A 8/8 verified verbatim separately. One real transcription error caught by the audit and fixed before rebuild: §9 "Generate sales quickly" read "structured around margin" — control is "structured for margin"; re-verified in the browser after the fix.
- Links: main 24/15, 0 external — exact match to live main. Whole page built 300/95 vs live 302/98; the diff is only absolute-vs-relative URL formatting in the shared header/footer (live uses `https://dazzlecommerce.com/...`, clone uses `/...`).
- Images: 1/1, naturalWidth 1920×1280, correct alt.
- FAQ: 8 questions, single-open (open 1, switch to 3rd → still 1 open, close → 0), aria-expanded true.
- Overflow: 0 @1440, 0 @390; @1024 245px = known shared-header defect only (`.header-actions`, `.header-phone`, header `.btn`).
- Computed spots: hero stat icons solid blue 33px; problem tiles solid orange 56px; card tiles solid blue 46px; step numbers blue 46px; case labels 11.5px #0B5BF4 uppercase; case metrics 26px green #0D9668; case name/link navy #091325; compare head navy radius 14 14 0 0; navy H2 white, navy lead #A9B5C8; journey chips rgba(255 255 255/.07).
- Screenshots viewed: hero, Problem, Services, Build, navy CRO, Fit (re-shot after the margin fix), Proof, FAQ, CTA. Remaining sections (Operations, Growth, Stack, Steps, Why Us) follow the identical verified patterns with computed-style checks passing.
- CSS: `.adc-*` block derived from the verified `.bgc-*` block (renamed). No shared/global rules touched; the parent's unpushed Batch 1 icon-tile fix left alone.
- Buttons: homepage `.btn` pills WITH live's icons (fa-calendar-days before primary text, fa-arrow-right after secondary text).
