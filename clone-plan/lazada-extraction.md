# Lazada Seller Management — extraction note

- **Route:** `app/lazada-seller-management/page.tsx` (new)
- **Live URL:** https://dazzlecommerce.com/lazada-seller-management/
- **Live page id:** 1221 (`post-1221.css`, 437,506 bytes; live HTML `live-lzd.html` 516,433 bytes)
- **Title:** "Lazada Seller Management Agency | SG, MY, ID, TH, VN"
- **Meta description / og:description:** "Lazada seller management for Southeast Asia: store operations, catalog and listings, Sponsored Solutions, campaigns and vouchers, LazLive and growth."
- **modifiedTime:** 2026-09-04T08:35:34-05:00. **No og:image** on live.
- **Walkthrough:** browser task c0f85aad (2026-12-01 22:45–22:49 PST).
- **Variant: 46th WHOLESALE** — walkthrough strings 65/118 IN, 53 OUT (verdict.py, tag-stripped + punctuation-flexible normalization). Clone uses control copy throughout.

## Structure — 17 blocks (hero + 15 sections + CTA), marketplace shape + Campaigns

Hero (pill "Lazada Seller Management", fa-store SVG chip in control — walkthrough "no pill" WRONG), Problem 12, Services 8, Operations 9, Catalog 4 sub-cards, Organic 9, Paid 9, Creative 8 real `<img>` tiles + 8 bullets, Conversion navy (funnel Visibility → Listing → Cart → Purchase + 4 sub-cards, #5D9BFF arrows/checks), Health 9 (NO closing line on live — none built), Campaigns (timeline Register → Price & stock → Assets due → Traffic push → Campaign day → Post-campaign + 4 sub-cards), How It Works 6 steps + plain closing line, Fit 8 div rows (0 `<table>`), Why Us 8, Proof 3 cases WITH images, FAQ 8, gradient CTA panel WITH the "whether or not you hire us" tail.

## Control-verified facts (all re-proven against served HTML + post-1221.css + FAQ JSON-LD)

- **Hero pill EXISTS** in control (icon-list widget b4e1a6e, `e-fas-store` ×3 in page).
- **Hero stats:** +3.1x Campaign GMV / 3.7x Sponsored ROAS / LazMall Status earned / +21% Contribution.
- **Header CTA:** calendly.com/dazzlecommerce/30min ×1 in control; /strategy-call 0×.
- **Footer:** LONG intro in control ×1; walkthrough short variant ("grow profitably across platforms and markets") 0×. Shared Footer unchanged.
- **§2 card links — bare slugs, all 6 linked cards resolved from control:** 01 → /ecommerce-management/, 03 → /ecommerce-seo/, 04 → /ecommerce-ppc/, 06 → /ecommerce-creative-content/, 07 → /conversion-rate-optimization/, 08 → /ecommerce-marketing/; 02 + 05 no link. All four nested `/services/marketplace-management/lazada-seller-management/…` URLs, `/services/conversion-optimization/`, `/services/analytics-growth-strategy/` — 0× in control.
- **In-text links — bare slugs:** §3 closing /ecommerce-management/, §5 closing /ecommerce-seo/, §6 closing /ecommerce-ppc/, §7 closing /ecommerce-creative-content/. All `/services/…` forms 0×.
- **§2 closing links:** /shopee-seller-management/, /daraz-seller-management/, /platforms/ — confirmed in control.
- **Case links — bare slugs:** Kitchenary → /kitchenary-home-kitchen-shopify-usa/, Nutriblend → /nutriblend-supplements-retention-uk/ (walkthrough's /case-studies/kitchenary/ and /case-studies/nutriblend/ 0×); Aurelia Studio plain H3, NOT linked. Navy rule `.lzd-case-card h3 a { color: #091325 }` applies to the two linked names.
- **§8 Conversion pill EXISTS** in control. **§10 Campaigns section EXISTS** with that pill/H2/timeline. **§11 closing is a plain line** (control wording differs from walkthrough — see below).
- **CTA lead (control):** "Book a Lazada audit. We will review store health, catalog, content quality, Sponsored Solutions, campaign history and the full promotion stack, and tell you which two things to fix first — whether or not you hire us." Walkthrough lacked both "the full promotion stack" (vs "contribution per SKU") and the tail.
- **FAQ from JSON-LD, not the walkthrough.** Q2 and Q5 answers differ from the walkthrough in control. **FAQ Q3 "Sponsored Display per day or per thousand views" IS real control text** — it appears verbatim in the JSON-LD (and 2× in raw HTML), despite "Sponsored Display" appearing nowhere else on the page; built as-is. FAQ Q7 links resolved from control DOM: Shopee → /shopee-seller-management/, all platforms we support → /platforms/.
- **Icon tiles SOLID:** 119× `elementor-view-framed`, 0× stacked in HTML. Per-element CSS: blue #0B5BF4 bg + pale #EFF4FD icon; Problem widgets orange #F97316 bg + pale #FFF1E7 icon; Conversion funnel icons #5D9BFF. Clone uses solid blue/orange tiles throughout, `#5D9BFF` journey arrows + navy checks.
- **§7 tiles are 8 real `<img>`** (not Amazon-style text placeholders); all 12 live image files downloaded to `~/workspace/lazada/live-imgs/` and viewed.

## Walkthrough-vs-control differences (walkthrough OUT in control)

- Hero intro (control: "…campaign and voucher strategy, LazLive and creative — managed as one channel across…").
- §1 intro ("…Most struggling stores are losing on at least one, and usually on the promotion maths as well."); card 1 ("…so volume arrives at negative contribution."); card 2 ("…with none of your SKUs on the campaign pages."); card 3 (no "and need different structures"); card 4 ("…where much of the traffic sits."); card 11 ("…the only report anyone reads."); card 12 ("…surface only after the next campaign is lost.").
- §2 intro ("…so that is where the emphasis sits.").
- §3 intro ("…so operations is commercial work rather than admin.").
- §4 intro ("…and it is the one input most sellers leave half finished at upload."); §4 closing ("…which makes it one of the few ranking inputs a seller can improve directly and immediately.").
- §5 intro ("…Keyword work moves one of the five; the other four are catalog, pricing and operations problems.").
- §6 intro ("Running them on one budget rule is the most common structural mistake here.").
- §7 intro ("…in the order they usually earn their production cost.").
- §8 intro ("…and on Lazada the trust signals matter more than most sellers assume."); §8 closing ("…Where you are eligible, it is worth the service obligations.").
- §9 intro ("…restrict visibility and campaign eligibility directly." — no weekly/monthly tail).
- §10 intro ("…earn a disproportionate share of the year in a handful of windows."); §10 closing ("…is the standard way a record campaign day becomes a loss.").
- §11 intro ("…because the registration dates are fixed and everything else has to be ready before them."); step 01 ("…promotion economics reviewed together. You keep the document either way."); step 02 ("…shipping subsidy and returns."); step 03 ("…stock and cash planning."); step 04 ("…amplifying a broken one." — not "a weak one"); step 06 ("…more SKUs, a LazMall application, or another market."); closing ("…Fixing it before spending on Sponsored Solutions is the cheapest sequencing decision available.").
- §12 row 8 ("…with pricing set per market.").
- §13 card 3 ("…modelled together before registration rather than after."); card 5 ("…rather than category folklore."); card 6 ("…rather than cloned from the last."); card 7 ("…the less flattering number, and the only useful one.").
- §14 case 1 CHALLENGE ("…could be judged on its own performance."); case 2 CHALLENGE ("…GMV was growing and contribution was falling."); case 2 RESULT ("…rather than from a competitor screenshot."); case 3 RESULT ("…LazMall status earned within two quarters.").
- FAQ A2 (control: keyword-driven placement / pays for performance / "different intent profiles, different efficiency curves…"); FAQ A5 (control: "A lot, and unusually it is both visible and directly actionable…").
- CTA lead (see above). Footer intro variant. Header CTA /strategy-call. All 12 walkthrough hrefs above (nested + /services/… + /case-studies/ short forms) — 0× in control.

## Copy audit (verify.py, Playwright @ localhost:4174)

- **Copy: 376/376 live lines IN the built page, 0 missing** (textContent-based; FAQ answers verified the same way — collapsed-accordion innerText artifact).
- **Links main: live 24/16, built 24/16 exact; 0 external in main; 0 wp-content; 0 `<table>`.**
- **FAQ: Q 8/8, A 8/8 verbatim vs JSON-LD.**
- **H1 53px left; 16 H2s 44px center, offset 0; 16 pills found, 0 off-center (excl. hero).**
- **Images 12/12 naturalWidth 1920** (3 case images read 0 in the fast scroll-through — lazy-load timing; all 1920 after scrollIntoView).
- **FAQ width 806px @1440 / 859px @1024 / 342px @390; single-open works (1 open after each click).**
- **Overflow 0 @1440 / 0 @390; 245px @1024 (known shared-header-only overflow, all pages).**
- **Build exit 0; 0 literal `\u2014` / `\u2019` escapes in built HTML.**
- Screenshots checked: hero (pill, H1, stat cards over hero image) and navy Conversion (chips, arrows, 4 sub-cards, closing) and case grid — all render as designed.

## Images (12, all generated first try, 0 blocks, all 1920×1280)

| Clone file | Live file | Live scene (viewed) |
|---|---|---|
| lazada-hero.webp | lazada-seller-management-hero.jpg | Busy outdoor street market, shoppers between clothing/fruit stalls |
| lazada-tile-main.webp | dzph-ykuloqnd6cm.jpg | Photo studio set, green backdrop, small lit trees, gifts, ladder, dolly track |
| lazada-tile-promo.webp | dzph-9pwlezargc.jpg | Hands holding printed report with charts, laptop, calculator |
| lazada-tile-spec.webp | dzph-x1fzbudyjs.jpg | Over-shoulder, laptop with design software, orange layout cards |
| lazada-tile-lifestyle.webp | dzph-xcie8qxkiyc.jpg | Woman relaxing on grey sofa with a glass, magazine at edge |
| lazada-tile-variation.webp | dzph-bdpemeb8huk.jpg | Fanned colour swatch book on wooden table |
| lazada-tile-decoration.webp | dzph-xpjsmamubk4.jpg | Designer reviewing brand board on large monitor |
| lazada-tile-campaign.webp | dzph-xihqik6rd9k.jpg | Large iMac on desk showing mobile app/chat UI mockups, blue mug |
| lazada-tile-live.webp | dzph-vumif0ybo4k.jpg | Professional video camera on tripod filming a band, LCD showing performers |
| lazada-case-kitchenary.webp | dzph-d9qnd33cbjs.jpg | Wooden floating shelves with cookware, blue bowls, oil bottles, fern |
| lazada-case-aurelia.webp | dzph-m2oo37dv49a.jpg | B&W studio shot, model in white tailored suit with floral appliqués (live alt says "white dress" — the viewed scene is a suit; clone matches the viewed scene) |
| lazada-case-nutriblend.webp | dzph-4zaj4yrcaic.jpg | Clear jar of beige capsules, blank white label, green background |

Live quirks: variation tile is a fan deck, not a circle (alt loose); Aurelia alt says "white dress" but the photo is a white suit; Nutriblend clone jar has a black lid, live has none visible. All are matching stand-ins, not pixel-identical.

## CSS

New `.lzd-*` block in `app/globals.css` immediately before `/* Footer */` (158 lines, mirrored from the `.shp2-*` Shopee block with shp2→lzd): hero 53px H1, section 100px, H2 44px center, FAQ 70%/880px, navy Conversion 84/88px, `#5D9BFF` journey arrows + navy checks, compare-head navy band + alternating rows, solid blue/orange tiles, step-number blue badges, case-card navy link rule.

## Local blob SHAs (git hash-object)

- page.tsx `28d8099b37f23dca982f1032ddfe02fcc30b346a`
- globals.css `045027c08436d507f6183458fcc5f13361beeba3`
- lazada-hero.webp `ab68144bcaa8c7b4ad5ce770d1b7be0f62a3bea9`
- lazada-tile-main.webp `a55aaa8daf792eca0c467aba05e266964e8e4299`
- lazada-tile-promo.webp `45efeb04d5cafc68dfb65d6bffdbfa076cc2b45d`
- lazada-tile-spec.webp `cb7e051a9a5ceef46ade7223e7df900283e60617`
- lazada-tile-lifestyle.webp `101e2056e6954669bb59a5d4c366b4e4eb130e6c`
- lazada-tile-variation.webp `72c8e58e3ba972f0f524cd83ffc49fd4f102897a`
- lazada-tile-decoration.webp `1c03ffbf861880915d3fb154ca9df9cfe6b39b60`
- lazada-tile-campaign.webp `3ee81670197803b1b43cdeb1e3477e6c59a8caba`
- lazada-tile-live.webp `f82b38dc00a206e0aaebae50644631e9dbadbb9d`
- lazada-case-kitchenary.webp `440297a6addb38d70cee95dc2486a6fb794be587`
- lazada-case-aurelia.webp `b611059e7522e9f2663a2568fbade2a5c84401ef`
- lazada-case-nutriblend.webp `7ea86c8f3dd0cb587e91349d5e812e9ae6ebf7d3`

## Working files

`~/workspace/lazada/` — live-lzd.html, faq-jsonld.json, post-1221.css (+ css/ 29 files), sections-dump.txt, sections-text.json, verdict.py, verify.py, live-imgs/ (12 live files), shot-hero.png, shot-navy2.png, shot-cases.png.

## Gaps / notes

- Created images are matching stand-ins, not pixel-identical (see quirks above).
- Pill/card icons are closest Font Awesome equivalents — live icons are inline SVGs with no FA class names in the served HTML, so exact live icons could not be read; choices mirror the Shopee/Daraz pages.
- Shared-header 1024px overflow (245px) is the known all-pages header issue, not this page.
- NOT pushed; no STATUS.md / RECORD_REGISTER.md / MEMORY.md changes (parent does that).
