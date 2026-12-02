# Daraz Seller Management — Extraction Note (Batch 3 page 13 of 22)

- Route: `app/daraz-seller-management/page.tsx` (new) + `.drz-*` CSS block in `app/globals.css`
- Live URL: https://dazzlecommerce.com/daraz-seller-management/ — fetched 2026-12-01 (518,383 bytes, page id 1219, post CSS `03425be2faee245ae68aee975407524d.css`, 437,506 bytes)
- Metadata: title "Daraz Seller Management Agency | PK, LK, BD, NP"; description "Daraz seller management for South Asian markets: Seller Center operations, catalog and listings, Daraz Ads, campaign planning, creative and marketplace growth."; canonical https://dazzlecommerce.com/daraz-seller-management/; modifiedTime 2026-09-04T08:35:19-05:00; NO og:image; twitter "Time to read" / "Less than a minute"

## (a) Variant verdict — 44th WHOLESALE variant
Parent verdict script `~/workspace/daraz/verdict.py` (normalised, punctuation-flexible greps of the walkthrough's own strings against raw served HTML): **walkthrough strings 112/138 IN, 26 OUT**. The variant rewrote all 11 section intros plus scattered bodies/tails; all H2s, all FAQ Q+A, all §12 rows and all case CHALLENGE/RESULT bodies are IN. Clone uses control copy throughout.

OUT strings (26): §1 intro; §1 card 1 body ("…without your products on the campaign pages." vs walkthrough "…on them."); §1 card 2 body ("…diagnosed as a listing-accuracy problem." vs "…a listing or expectation problem."); §1 card 3 body ("…where much of the traffic is." vs "…much of the demand is."); §1 card 6 body ("…across the whole store." vs "…across the store."); §1 card 8 body ("…where price is the primary filter." vs "…the first filter."); §2 intro ("…so that is where the emphasis sits." vs "…so our services are weighted that way too."); §3 intro ("…so operations is commercial work rather than admin." vs "…a growth lever rather than administration."); §4 intro ("…the input most sellers leave half done at upload." vs "…the input everything else … depends on."); §4 closing ("…a margin lever as much as a customer-service one." vs "…as much as a conversion one."); §5 intro ("Keywords alone address one of five." vs "That combination is why a healthy store compounds…"); §6 intro ("…the most common structural mistake on this platform." vs "…the most expensive way to run Daraz ads."); §7 intro ("…in the order they usually matter." vs "…in the order they are usually needed."); §8 intro ("…the sale is not finished until the parcel is accepted." vs "…everything downstream to the door as well."); §9 intro ("…shipping and rating performance directly suppress placement." vs "…gate visibility and campaign eligibility."); §10 intro ("…earn most of the year's margin in a handful of weeks." vs "…win the year; sellers who react to them pay for the privilege."); §10 closing ("…turn a record GMV day into a loss." vs "…lose money on their biggest day."); §11 intro ("…built around fixed dates rather than against them." vs "…built backwards from the next mega campaign."); §11 step 1 body ("…and return rates reviewed together. You keep the document either way." vs "…and return economics."); §11 step 3 body ("…with named owners, target metrics and stock and cash planning." vs "…target metrics and stock cover."); §13 card 2 body ("…rather than reactively." vs "…rather than reacted to."); §13 card 3 body ("…it decides whether the channel is profitable." vs "…whether a campaign makes money."); §13 card 4 body ("…rather than category folklore." vs "…rather than category habit."); §13 card 5 body ("…rather than a translated playbook." vs "…rather than a translated Western playbook."); §14 case 2 strategy ("…then confirm orders before dispatch." vs "…and confirm orders before dispatch."); footer intro (variant "grow profitably across every major platform" vs control LONG "grow revenue across Shopify, Amazon, WooCommerce, Walmart, TikTok Shop, eBay and Etsy").

Walkthrough structural/link claims proven WRONG against control (7):
1. Hero pill: walkthrough "no pill" — control HAS the pill chip (fa-store icon-list, "Daraz Seller Management").
2. Hero audit button: walkthrough /free-ecommerce-audit/ — slug is 0× in served HTML; control hero + CTA audit buttons both → /ecommerce-audit/.
3. §2 card 08: walkthrough /ecommerce-analytics/ — slug is 0× in served HTML; control links "Analytics & Growth Strategy" → /ecommerce-marketing/.
4. Case links: walkthrough /case-studies/ prefix — 0× in HTML; control uses bare slugs (/kitchenary-home-kitchen-shopify-usa/, /nutriblend-supplements-retention-uk/). Aurelia Studio NOT linked (verified).
5. Header CTA: walkthrough calendly /strategy-call — control is /30min (shared Header untouched).
6. Footer intro: walkthrough variant short version — control is the LONG version (shared Footer already carries it).
7. §12 Fit "table": control is div rows, 0 `<table>`.

Walkthrough claims verified IN control: §8 Conversion pill exists; §10 Campaigns section exists with pill/H2/timeline; hero stats (+3.2x / -31% / 4.7 / 2.9x); §7 tiles are 8 real `<img>` files (dzph-*.jpg); FAQ Q7 links /shopee-seller-management/ + /lazada-seller-management/ + /platforms/.

## (b) Structure — 16 sections + CTA (17 top-level blocks)
Hero (pill fa-store EXISTS, H1 53px, 3 checks, buttons "Book a Daraz audit" → /ecommerce-audit/ + "See pricing" → /pricing/, 4 stats) · §1 Problem 12 (orange tiles) · §2 Services 8 (title links 01/03/04/06/07/08, 02/05 plain; card 08 → /ecommerce-marketing/; closing → /shopee-seller-management/ + /lazada-seller-management/ + /platforms/) · §3 Operations 9 bullets (3×3 white card) · §4 Catalog 4 sub-cards with icons · §5 Organic 9 bullets · §6 Paid 9 bullets · §7 Creative 8 real `<img>` tiles + 8 bullets · §8 Conversion NAVY #091325 (journey Visibility/Listing/Order placed/Parcel accepted + 4 sub-cards, NO icons) · §9 Health 9 bullets (NO closing line on live) · §10 Campaigns (NEW vs Amazon/Walmart/eBay shape: white section, pill "Campaigns" fa-compass, timeline Nominate → Price & stock → Assets due → Traffic push → Campaign day → Post-campaign with white pill chips + #0B5BF4 arrows, 4 sub-cards with icons + check lists, closing line) · §11 How It Works 6 steps · §12 Fit navy band + 8 div rows (H4s "Business goal"/"How we help") · §13 Why Us 8 (icons + bodies) · §14 Proof 3 cases WITH images (Kitchenary + Nutriblend linked bare slugs, Aurelia plain; labels CHALLENGE/SERVICES/STRATEGY/RESULT; case names navy) · §15 FAQs 8 · CTA gradient panel, NO pill (lead tail "…tell you which two things to fix first — whether or not you hire us.").

Section backgrounds verified from live CSS: soft #F7F9FC = Hero, Services, Operations, Organic, Creative, How It Works, Why Us; navy #091325 = Conversion; white = Problem, Catalog, Paid, Health, Campaigns, Fit, Proof, FAQs.

Grids verified from live CSS: Problem 4 col/26px, Services 4 col/24px, Catalog 4 col/26px, Creative tiles 4 col/22px, Conversion 4 col/24px, Campaigns 4 col/24px, Steps 3 col/26px, Why Us 4 col/24px, Cases 3 col/26px.

## (c) Icons (all `elementor-view-framed`, verified per element in post-1219.css)
- Framed rule = solid blue #0B5BF4 bg + pale #EFF4FD icon, EXCEPT Problem cards = solid orange #F97316 + pale #FFF1E7.
- Pills: hero fa-store; §1 fa-triangle-exclamation; §2 fa-layer-group; §3 fa-globe; §4 fa-box-open; §5 fa-magnifying-glass; §6 fa-bullseye; §7 fa-camera; §8 fa-arrow-trend-up; §9 fa-shield-halved; §10 fa-compass; §11 fa-diagram-project; §12 fa-map-location-dot; §13 fa-award; §14 fa-chart-line; §15 fa-circle-question.
- Hero stats: fa-bullhorn (Campaign GMV), fa-rotate-left (COD return rate), fa-store (Seller rating), fa-chart-line (Sponsored ROAS).
- Problem cards: fa-calendar-xmark, fa-rotate-left, fa-list-check, fa-images, fa-rectangle-ad, fa-truck, fa-star-half-stroke, fa-tags, fa-language, fa-boxes-stacked, fa-chart-pie, fa-users-slash.
- Service cards: fa-gears, fa-boxes-stacked, fa-magnifying-glass-chart, fa-rectangle-ad, fa-calendar-days, fa-camera, fa-arrow-up-right-dots, fa-chart-column.
- Catalog sub-cards: fa-magnifying-glass, fa-align-left, fa-sitemap, fa-wand-magic-sparkles.
- Campaign sub-cards: fa-calendar-days, fa-tags, fa-bullhorn, fa-chart-line.
- Why Us: fa-store, fa-calendar-days, fa-rotate-left, fa-chart-line, fa-language, fa-layer-group, fa-file-invoice, fa-globe.
- Timeline arrows #0B5BF4 (white section); Conversion journey arrows #5D9BFF (navy section).
- Case metric values green #0D9668, 26px (same as Walmart).

## (d) Images — 12, all generated, 0 blocks, all 1920×1280
Live files viewed before generating (hero 1600×1100; tiles/cases 1024×683):
- `public/images/daraz-hero.webp` — live `daraz-seller-management-hero.jpg`: busy covered market aisle, stalls both sides, hanging clothes/toys, shoppers, "I ♥ HK" shirts, stall numbers 124/125. Clone: shoppers walking through a busy South Asian market stall aisle.
- `daraz-tile-main.webp` — live `dzph-zdaopzaljg-1024x683.jpg` (eyeglasses on glowing circular lit display, dark bg).
- `daraz-tile-spec.webp` — live `dzph-xpjsmamubk4-1024x683.jpg` (designer over-shoulder at brand-guidelines board on screen).
- `daraz-tile-lifestyle.webp` — live `dzph-c7b1igy1us-1024x683.jpg` (shampoo/conditioner/serum on wooden stool, burgundy backdrop, brass tap, green leaf).
- `daraz-tile-scale.webp` — live `dzph-zpz9vqqdnba-1024x646.jpg` (colorful measuring tapes tangled on white).
- `daraz-tile-banner.webp` — live `dzph-xihqik6rd9k-1024x683.jpg` (large iMac on desk showing mobile app screens, light blue mug).
- `daraz-tile-store.webp` — live `dzph-syo5eazbrls-1024x683.jpg` (man with glasses at flat screen showing 3D lamp design).
- `daraz-tile-voucher.webp` — live `dzph-osilnlacwyg-1024x683.jpg` (two people at desktop computers in office, yellow t-shirt foreground).
- `daraz-tile-video.webp` — live `dzph-h65vlv6wc7c-1024x682.jpg` (smartphone on tripod at beach filming).
- `daraz-case-kitchenary.webp` — live `dzph-sedjj4dmc9s-1024x684.jpg` (black frying pan + pot flat lay with tomatoes, basil, spaghetti, garlic on turquoise).
- `daraz-case-nutriblend.webp` — live `dzph-j8udz8j7lcq-1024x683.jpg` (black jar with plain white label on cream).
- `daraz-case-aurelia.webp` — live `dzph-e6exxeqnin4-1024x683.jpg` (woman in white shirt + blue jeans seated on wooden block in photo studio with softbox/reflector; alt says "t-shirt and denim shorts" — clone uses white t-shirt + denim shorts in a bright studio).

## (e) Verification (local, Playwright vs localhost:4174)
- Build exit 0; 0 literal `\u2014`/`\u2019` escapes in built HTML.
- Copy audit: live 367 main-text lines; 359 present in visible text; the 8 missing are FAQ answers, verified 8/8 in DOM textContent (collapsed-accordion innerText artifact, same as previous pages) → copy 367/367.
- Links main: live 25/16, built 25/16 exact match, 0 external, 0 wp-content, 0 `<table>`.
- FAQ: Q 8/8, A 8/8 verbatim vs JSON-LD; single-open works.
- H1 53px left; 16 H2s 44px center offset 0; 16 pills (hero + 15) 0 off-center.
- Images 12/12 naturalWidth 1920 (after slow scroll; case images are lazy-loaded).
- FAQ width 806px @1440 / 859px @1024 / 342px @390.
- Overflow 0 @1440/@390; 245px @1024 is header-only (main overflow 0; overflowing elements are .header-actions/.header-phone in the shared header) — the known shared-header defect flagged to Alif 2026-11-30, not a page defect.

## (f) Gaps / notes
- Created images are matching stand-ins, not pixel-identical (same as all pages).
- Live hero image carries "I ♥ HK" shirt text and stall numbers 124/125; the clone hero is a generic busy South Asian market aisle without that text.
- Pill/card icons are the live Font Awesome classes verified from control DOM/CSS (not the live site's hand-drawn SVGs where those differ).
- The Campaigns timeline chips are white pills (#FFF bg, #D9E1EE border, navy text, #0B5BF4 arrows) per live CSS; the Conversion journey chips are the navy translucent style.
