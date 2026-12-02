# Made-in-China B2B Agency — extraction note (Batch 3 page 21 of 22)

Route: `app/made-in-china-b2b-agency/page.tsx` · CSS prefix `.mic-*` (159 lines, globals.css before `/* Footer */`)
Live: https://dazzlecommerce.com/made-in-china-b2b-agency/ · WordPress page id 1233
Title: "Made-in-China Agency | Supplier & Lead Management" · og:updated_time 2026-09-04T08:36:38-05:00
Twitter: "Time to read" / "Less than a minute"

## Variant verdict: WHOLESALE variant — 52nd confirmed
Walkthrough (browser task d0572b7e, 2026-12-02 02:18–02:21 PST) vs served HTML control:
verdict.py: 20 of 39 walkthrough strings OUT in control; all control counterparts IN.
Walkthrough strings OUT in control (clone uses control):
- Hero intro "built to turn a Made-in-China.com account into a wholesale order pipeline." → control: "…run as a B2B lead engine for manufacturers selling into export markets."
- §1 intro "Twelve problems block most accounts here — and most of them are invisible from inside the factory." → control: "Made-in-China.com is an export marketplace built around manufacturing credibility. Twelve problems below, and most suppliers we audit are losing on at least six of them."
- §2 intro "…the audit report is the credibility signal, so it comes first, not as a badge in a corner." → control: "On Made-in-China.com the audit report is the credibility document buyers read first, so showroom evidence and inquiry handling carry more weight than listing volume."
- §3 intro "…reads it before they read your quotation. Our job is to make the capabilities they are checking for visible, complete and current." → control: "…reads it before your product page and decides from it whether you are worth an inquiry."
- §4 intro "Buyers filter on specification, certification, lead time and order size." → control: "…and the attribute fields decide whether you appear in that filtered view at all."
- §4 closing long tail (inquiries-no-orders / dashboard) → control shorter: "The metric that matters is inquiries per product, not orders per visit. A product with showroom traffic and no inquiries is usually missing specification depth, or carries an MOQ that screens out the buyers who found it."
- §5 intro "A lot of it is in your control." → control: "…and response performance together. Keyword work alone moves one of the four."
- §6 intro "…measured and judged." → control: "…measured and excluded — the goal is fewer, better-qualified conversations rather than more clicks."
- §7 intro "…and each step has different work." → control: "…through quotations and people, not through a checkout."
- §7 closing "…by replying inside the buyer's window, with a quotation that answers the questions that decide a shortlist." → control: "…by replying inside the buyer’s working day, quoting with lead times and tier pricing, and following up more than once."
- §8 intro "…audit reports, capacity, production lines, quality control, packaging, and a track record of supplying their market." → control: "…audit findings, certification scans, production line photography and tolerance detail. Eight asset types below, in the order they earn their production cost."
- §9 intro "It is the decision this page is built around." → control: "…Most suppliers skip this and market to everyone equally, which means marketing to nobody in particular."
- §10 intro "…so we report inquiries, quotations, samples and orders by product line and by market." → control: "…and response performance feeds back into visibility."
- §11 intro "…if the inquiry gets answered and the quotation gets read." → control: "…because visibility only matters if the inquiry it produces gets answered properly."
- §11 closing "Buyers shortlist from who replies inside their window — not from who has the better showroom." → control: "Buyers shortlist from who replies first with something useful, long before they compare on price."
- CTA lead "…and return a prioritised fix list for the next quarter." (no tail) → control HAS the tail: "…then name the two fixes that matter most — whether or not you hire us."
- Footer intro "grow through strategy, store management, marketing and technology" → control is the LONG version (shared Footer already carries it).
- FAQ Q1, Q2, Q3, Q4, Q6, Q7 answers differ from walkthrough (control answers taken from JSON-LD); Q5 and Q8 match walkthrough.
- Walkthrough §9 "Three H3 groups" — control has FOUR (Market Prioritisation / Positioning / Commercial Terms / Account Development).
- Walkthrough hero file /2026/09/hero-image-12.webp — 0× in control; control hero file is `made-in-china-b2b-agency-hero.jpg` (4×).
- Walkthrough Weiland case file istockphoto-1363102215-612x612-1.jpg — 0× in control; control file is `dzph-xbwf6tesfm-1024x576.jpg`.
Walkthrough claims CONFIRMED by control: header CTA calendly.com/dazzlecommerce/30min (1×, /strategy-call 0×); `<table` 0× (Fit is div rows); CTA tail 1×; /ppc-paid-advertising/ 0×, /ecommerce-ppc/ 5×; bare /creative-content/ 0×, /ecommerce-creative-content/ 5×; /alibaba-b2b-agency/ 6×, /alibaba-agency/ 0×; /1688-b2b-agency/ 5×, /dhgate-b2b-agency/ 4×; /aliexpress-seller-management/ 3×; §9 closing "Certification is the dividing line…" IN; FAQ Q5 + Q8 IN.

## Structure: 17 blocks (hero + 15 sections + CTA), 16 H2s
B2B shape, closest to Alibaba. Hero pill EXISTS in control — icon-list chip, `fas fa-arrow-trend-up`, "Made-in-China.com B2B Management".
- §1 Problem (12 cards, white, 100px) · §2 Services (8, #F7F9FC) · §3 Profile (9 bullets, #F7F9FC, NO image) · §4 Catalog (4 sub-groups, white) · §5 Organic (9 bullets, #F7F9FC) · §6 Paid (9 bullets, white) · §7 Pipeline (NAVY #091325, 84/88; funnel Visibility → Buyer inquiry/RFQ → Qualified lead → Sample & negotiation → Wholesale order as H4 chips + 4 sub-groups) · §8 Content (8 tiles, white) · §9 Markets (6 step H4s + 4 sub-groups, #F7F9FC) · §10 Health (9 bullets, white, NO closing) · §11 How It Works (6 steps, step 05 "Advertise & Acquire", #F7F9FC) · §12 Fit (header row + 8 div rows, white) · §13 Why Us (8, #F7F9FC) · §14 Proof (3 cases, white) · §15 FAQs (8, white) · CTA gradient panel (90/100).
- All §4/§7/§9/§11 closings are PLAIN lines. §10 has NO closing line.

## Icons (all resolved from live HTML: `<i>` classes + inline SVG `e-fas-*` classes)
- Pills: hero fa-arrow-trend-up, Problem fa-triangle-exclamation, What We Do fa-layer-group, Profile fa-compass, Catalog fa-box-open, Organic fa-magnifying-glass, Paid fa-bullseye, Pipeline fa-map-location-dot, Content fa-camera, Markets fa-globe, Health fa-shield-halved, How It Works fa-diagram-project, Fit fa-cubes-stacked, Why Us fa-award, Proof fa-chart-line, FAQs fa-circle-question.
- Hero stats: fa-file-signature / fa-clock / fa-chart-column / fa-gauge-high.
- Problem (12): fa-cart-shopping, fa-clock, fa-file-circle-question, fa-certificate, fa-list-check, fa-image, fa-magnifying-glass-minus, fa-rectangle-ad, fa-language, fa-scale-unbalanced, fa-chart-pie, fa-users-slash.
- Services (8): fa-gears, fa-boxes-stacked, fa-magnifying-glass-chart, fa-rectangle-ad, fa-file-signature, fa-camera, fa-earth-europe, fa-chart-column.
- Catalog sub-groups: fa-magnifying-glass, fa-align-left, fa-layer-group, fa-wand-magic-sparkles.
- Markets sub-groups: fa-earth-europe, fa-bullseye, fa-file-contract, fa-arrows-rotate. Pipeline funnel steps + Markets steps use fa-arrow-right separators.
- Why Us (8): fa-handshake, fa-stopwatch, fa-certificate, fa-filter, fa-earth-europe, fa-chart-line, fa-file-invoice, fa-layer-group.
- Icon tiles SOLID: 12 icon-box widgets, ALL framed. Framed rule = solid #0B5BF4 bg / pale #EFF4FD icon (blue); Problem = solid #F97316 / pale #FFF1E7 (orange). Matches Alibaba.

## Links (control-verified per element)
- Hero: /ecommerce-audit/ + /pricing/. §2 titles: 01 → /ecommerce-management/, 03 → /ecommerce-seo/, 04 → /ecommerce-ppc/, 06 → /ecommerce-creative-content/, 07 + 08 → /ecommerce-marketing/ (02 + 05 no link).
- §2 cross-ref: Alibaba.com → /alibaba-b2b-agency/, 1688 → /1688-b2b-agency/, DHgate → /dhgate-b2b-agency/, all platforms we support → /platforms/.
- §3 closing → /ecommerce-management/; §5 closing → /ecommerce-seo/; §6 closing → /ecommerce-ppc/; §8 closing → /ecommerce-creative-content/.
- §13 last card: Alibaba.com → /alibaba-b2b-agency/, 1688 → /1688-b2b-agency/.
- §14: "Read the full case studies" → /case-studies/, "See the portfolio" → /portfolio/. Case names NOT linked (plain H3).
- FAQ intro → /faqs/. FAQ Q7 answer links: Alibaba.com → /alibaba-b2b-agency/, all platforms we support → /platforms/.
- CTA: /ecommerce-audit/ + /pricing/. Header CTA calendly.com/dazzlecommerce/30min (shared Header, unchanged).

## Images (12, all 1920×1280 webp, created to match VIEWED live files, alts verbatim)
Live files all /2026/09/:
- mic-hero.webp — live `made-in-china-b2b-agency-hero.jpg`: textile factory, blue steel beams, silver pipes, red fabric through a machine, white fabric pile on green cart.
- mic-tile-main.webp — `dzph-zdaopzaljg`: eyeglasses on a lit circular retail display (dark).
- mic-tile-drawings.webp — `dzph-xpjsmamubk4`: designer reviewing a brand board on screen.
- mic-tile-factory.webp — `dzph-nltmtf0vzvq`: orange crates of fish on a factory conveyor, worker in blue at a keyboard in a booth.
- mic-tile-quality.webp — `dzph-1smvmzthzc4`: woman in light-blue uniform inspecting beige textile on a white table, blue trolleys behind.
- mic-tile-cert.webp — `dzph-uvzwct3onsg`: woman in hairnet at a blue textile cutting machine, holding brown fabric.
- mic-tile-custom.webp — `dzph-8mcsyimzrgy`: plain brown cardboard shipping box.
- mic-tile-packaging.webp — `dzph-onbsohz0oig`: warehouse aisle, tall yellow/blue pallet racking, yellow forklift.
- mic-tile-video.webp — `dzph-gjmqzjpuf30`: two men around a yellow forklift, one standing on the guard rail with a small camera.
- mic-case-weiland.webp — `dzph-xbwf6tesfm-1024x576`: workers on an assembly line, white tubs, orange coiled hoses (16:9 live).
- mic-case-nordray.webp — `dzph-fbbmvefl0eq`: three men around a large green industrial press.
- mic-case-kaisen.webp — `dzph-v7brdlkbzpy`: same green press scene as Nordray, different crop (man in white leaning in closer).
Gaps (honest): created images are matching stand-ins, not pixel-identical. Tile alts are mismatched to captions on live (eyeglasses for "Main product image", cardboard box for "Customisation & OEM examples", forklift for "Factory tour video still"); two textile tiles are near-duplicates; Nordray/Kaisen live photos are the same scene in different crops. Clone matches viewed scenes, alts kept verbatim. Pill/card icons are FA equivalents of live's inline SVGs.

## Verification (Playwright, localhost:4174)
- Build: exit 0. Literal `\u2014` / `\u2019` in built HTML: 0.
- Copy audit: live 383 lines, 0 missing.
- Links main: live 25/14, built 25/14 exact, 0 external.
- FAQ: Q 8/8, A 8/8 verbatim vs JSON-LD. Accordion single-open verified (click 1 → 1 open, click 2 → 1 open).
- H1: 53px, left, x=144. H2s: 16 checked, 0 bad (44px center, offset 0). Pills: 16, 0 off-center (excl hero).
- Images: 12/12 naturalWidth 1920 (after slow scroll; first verify pass showed 3 case images at 0 — lazy-load timing only, re-checked 12/12).
- FAQ widths: 806px @1440 / 859px @1024 / 342px @390.
- Overflow: 0 @1440 / 245 @1024 / 0 @390. The 245px @1024 is the known shared-header overflow (.header-actions right=1269, A.header-phone right=1031) — header-only, same on every platform page, flagged to Alif 2026-11-30.
- `<table>` in main: 0. wp-content refs in built HTML: 0.
- Screenshots: shot-hero.png, shot-pipeline.png (navy), shot-tiles.png, shot-proof.png, shot-faq.png (Q7 open), shot-cta.png, shot-navy.png, shot-cases.png.
