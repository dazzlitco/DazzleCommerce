# Walmart Marketplace Management — extraction note

Live: `live-wlm.html` 496,291 bytes, page id **1215**, post CSS `css-19.css` 396,471 bytes (`.elementor-1215`). Walkthrough: browser task 2aaaca85, 2026-12-01 19:57–20:02 PST. Built from CONTROL copy throughout.

## Metadata
- Title: "Walmart Marketplace Management Agency | Dazzle Commerce"; description: "Walmart Marketplace management: seller account operations, catalog and listing quality, Walmart Connect advertising, content and marketplace growth."; modifiedTime 2026-09-04T08:34:24-05:00; NO og:image; twitter label1 "Time to read" / data1 "Less than a minute".

## Claim resolutions (walkthrough vs served HTML)
- **IN:** hero pill "Walmart Marketplace" (icon-list chip, #EFF4FD + store mark); H1 (53px CSS-proven, widget 4d83242, steps 40/32); hero intro/checks/buttons (audit → /ecommerce-audit/, pricing → /pricing/); stats 94 / +2.4x / 3.8x / 99.1%; hero file `walmart-marketplace-management-hero.jpg` 1600×1100, aisle + "Breakfast" sign + refrigerated cases; §2 title links (01 /ecommerce-management/, 02 NO-LINK, 03 /ecommerce-seo/, 04 /ecommerce-ppc/, 05 /ecommerce-creative-content/, 06 /conversion-rate-optimization/, 07 NO-LINK, 08 /ecommerce-marketing/); §2 closing Amazon → /amazon-agency/, platforms → /platforms/; §3/§5/§6/§9 = ONE white card holding 3 icon-list widgets × 3 items; §7 = REAL `<img>` tiles (8, `dzph-*.jpg`), 0 "Search:" lines on page; §7 alts all IN; §8 = 4 H3 groups (Positioning/Presentation/Price & Trust/Alignment) — walkthrough's "three" is a self-contradiction, FOUR is correct; §8 navy #091325 (container 6820b7d); §11 = REAL H4 headings "Business goal" / "How we help", navy band cfb042c, 0 `<table>`; §13 images + links (Kitchenary → /kitchenary-home-kitchen-shopify-usa/, img `dzph-kwu5cl0lsxs-1024x683.jpg`; VAC → /vac-vacuums-amazon-marketplace-europe/, img `dzph-hfwlpta16v0-1024x683.jpg`; Harvest NO link, img `dzph-scznlg6rrhq-1024x683.jpg`); labels CHALLENGE/SERVICES/STRATEGY/RESULT (singular, no EXECUTION); Q7 anchors "our Amazon page" → /amazon-agency/, "all platforms" → /platforms/; header Calendly /30min ×1 IN, `/strategy-call` 0×; footer LONG intro IN ×1, variant OUT — shared Footer unchanged, shared Header unchanged.
- **OUT (walkthrough wrong):** CTA is a GRADIENT panel (`linear-gradient(125deg,#0B5BF4,#0A44C4)`, container 1f73752), NOT a dark navy band; CTA lead tail "…then show you the sequence that would move revenue fastest" is OUT — control: "…and tell you which two things to fix first — whether or not you hire us."; footer intro "grow with less waste and more control" is the variant, OUT.
- **Control differs from walkthrough (variant tails — parent to verdict):** §1 intro LONGER in control (adds "honest test" sentences); §2 intro tail; §2 card 03 body ends "listing quality scoring."; §3/§4/§5/§6/§7/§8/§9 intros; §10 steps 01/02/03/06 + closing; §11 row 1; §12 cards 1–5 tails; §13 Kitchenary CHALLENGE/STRATEGY, VAC CHALLENGE/STRATEGY, Harvest CHALLENGE/RESULT tails; FAQ Q3/Q4/Q5 completely different in control; §1 card 8 tail resolved from control: "Walmart Fulfillment Services adopted or avoided without modelling the fee, delivery-speed and visibility effects."

## CSS-proven sizes
- H1 53px (40/32 steps); H2 44px/800/1.15/-1px center; lead 19px hero / 17px sections; hero 86/90 (72/72 ≤1024, 56/56 ≤767); sections 100px (72/56); stat tiles 33×33 solid blue; icon tiles 56/46px, framed rules solid blue #0B5BF4/pale #EFF4FD, Problem solid orange #F97316/pale #FFF1E7; §8 navy 84/88; case cards padding 26px 24px (container 85d490e), img radius 12px, gap 14; tile H4 DM Sans 13.5px/700 #1B2437 centered, img radius 12px; tile grid 4 cols gap 22; Fit head 42fr/56fr; FAQ 70%/880px.
- §6 conversion cards: NO icons (same as store pages). Case names navy #091325 via `.wlm-case-card h3 a`.

## Icons (FA5 metadata match, 0 unmatched in main)
- Pills (icon-list widgets): hero fa-store; §1 fa-triangle-exclamation; §2 fa-globe; §3 fa-layer-group; §4 fa-box-open; §5 fa-magnifying-glass; §6 fa-bullseye; §7 fa-camera; §8 fa-arrow-trend-up; §9 fa-shield-halved; §10 fa-diagram-project; §11 fa-compass; §12 fa-award; §13 fa-chart-line; §14 fa-circle-question.
- Problem (orange, DOM order): fa-clipboard-check, fa-copy, fa-tags, fa-truck-fast, fa-rectangle-ad, fa-boxes-stacked, fa-image, fa-truck-ramp-box, fa-star-half-stroke, fa-chart-pie, fa-triangle-exclamation, fa-users-slash.
- Services: fa-gears, fa-boxes-stacked, fa-magnifying-glass-chart, fa-rectangle-ad, fa-camera, fa-arrow-up-right-dots, fa-truck-ramp-box, fa-chart-column.
- Catalog sub-cards: fa-magnifying-glass, fa-align-left, fa-sitemap, fa-wand-magic-sparkles.
- Why Us: fa-store, fa-layer-group, fa-clipboard-check, fa-chart-line, fa-images, fa-arrows-rotate, fa-file-invoice, fa-globe.
- Hero stats: 94 fa-boxes-stacked, +2.4x fa-chart-line, 3.8x fa-chart-column, 99.1% fa-truck-fast. Buttons: fa-calendar-days / fa-arrow-right.

## Images (12, all generated first try, no blocks; viewed live files first)
- hero: supermarket aisle, "Breakfast" sign, refrigerated cases far end.
- Tiles: Main = white game controller close-up (coloured ABXY); Infographics = woman artist on digital tablet, olive shirt; Lifestyle = styled interior, white table, vase with dried plant, wine shelves; Comparison = over-shoulder laptop design work; Video = smartphone on gimbal + mini tripod by window, pink curtains; Rich media = designer reviewing large screen with brand board; Brand page = large iMac with mobile app screens, mint mug; Seasonal = man with glasses viewing monitor with 3D headphone render.
- Cases: Kitchenary = stainless pots on gas hob; VAC = dark beer bottle, red "LAGER" label, black background (alt kept verbatim despite mismatch); Harvest = warehouse, tall racking, yellow crates + cardboard boxes.
- VAC came out 1600×1600, center-cropped to 1600×1066 (≈3:2). All others 1920×1280.

## Verification (local, `npm run build` exit 0)
- Copy: live 138 / built 138 sentences; missing 7 / extra 7 = FAQ "+" toggle artifact only (answer first-sentences prefixed "+ " in extracted text). FAQ 8/8 Q + 8/8 A verbatim vs JSON-LD (entity-corrected).
- Links main: live 23/15 = built 23/15, 0 external, 0 live-only, 0 built-only, 0 `<table>`, 0 wp-content. Whole-page diff = live absolute dazzlecommerce.com URLs vs clone relative equivalents + feeds (established pattern).
- Alignment @1440: H1 53px left; 14 H2s 44px center offset 0; 13 section pills offset 0; hero pill left.
- Images: 12/12 loaded — hero + 8 tiles 1920×1280, Kitchenary/Harvest 1920×1280, VAC 1600×1066.
- FAQ: 8 items, single-open 0→1→1→0, width 806 @1440 / 859 @1024 / 342 @390.
- Overflow: 0 @1440, 0 @390; @1024 245px = known shared-header defect only (header-actions/header-phone/btn right 1269).
- Built HTML: 0 literal `\u2014` / `\u2019`. Page written with actual — / ’ characters.
