# Health & Wellness — extraction (page id 1338, fetched 2026-12-02)

Live: https://dazzlecommerce.com/health-wellness-ecommerce-agency/
Route: app/health-wellness-ecommerce-agency/page.tsx · CSS: .hlt-* block in app/globals.css
Title: "Health & Wellness eCommerce Agency | Supplements" · modifiedTime 2026-09-04T05:48:30-05:00
Variant: 65th WHOLESALE — walkthrough strings 230 IN / 32 OUT of 262 (verdict.py; 2 link-split artifacts removed).

## Walkthrough claims disproven by control (all built per control)
- Hero HAS a pill chip (fa-shield-halved, pale chip 1px #DCE8FE border, radius 999px) — "no pill" false.
- Hero is the STANDARD family hero: image right (40%), 2×2 stat grid overlapping the image bottom (margin-top -42px, white cards, 23px blue values). "4 blocks below the copy, dark numbers, NOT overlapping" is false.
- Hero intro tail: "— run by one team that understands the category is regulated, researched and repeat-purchase." (walkthrough omitted it).
- Hero file is /2026/09/health-hero.jpg, not /2025/11/…-960x540.jpg. ALL 8 walkthrough image URLs wrong; real files all /2026/09/.
- §3 service hrefs are the settled bare slugs (/ecommerce-seo/, /ecommerce-ppc/, /conversion-rate-optimization/, /email-retention-marketing/, /ecommerce-development/, /ecommerce-creative-content/) — walkthrough's short slugs 0× in control. §3 closing is "…hold the full methodology, deliverables and pricing." (Fashion/Beauty wording), not "full scope".
- §6 closing "paid advertising" → /ecommerce-ppc/ (not /paid-advertising/).
- §9 link "See our retention work" → /email-retention-marketing/ (not /email-retention/).
- §10 platform links are the settled agency/marketplace slugs, NOT /platforms/<name>/. §10 closing "Marketplace management & marketing" → /marketplace-management-marketing/ (not /marketplace-management/).
- §10 header is CENTERED (full-width header), not split-left.
- §6 split-head is text LEFT / image RIGHT; §7 split-head is image LEFT / text RIGHT. The "Labelled supplement bottles" image belongs to §7, not §6.
- H2s are CENTER except §6 and §7 (left). §5, §8, §9 headers are centered — walkthrough's "split LEFT header" for them is false.
- §11 is div rows, 0 <table>.
- §13 Why Us cards DO carry icon tiles (46px blue) — "no icons visible" false.
- §14: "NutriBlend" → /nutriblend-supplements-retention-uk/ (NO /case-studies/ prefix); "See all six" → /case-studies/; case titles unlinked.
- §15 insight titles all → /blog/ (generic index), not article URLs.
- FAQ Q3/Q4/Q5/Q6/Q7 answers are variant rewrites in the walkthrough; control answers from JSON-LD (= body).
- §9 checklist bullet 3 is TRUNCATED on live itself: "Pause, skip, swap and delay offered before cancellation is" — kept verbatim.
- §4 Journey: 7 step labels, 6 detail cards — Purchase has NO detail card.
- §8 Retention has NO closing line.
- Footer intro is the LONG form (shared Footer already carries it; untouched).

## Structure (17 sections)
Hero (pill, H1 LEFT 53px, intro, 3-check list, buttons → /ecommerce-audit/ + /pricing/, hero image right, 2×2 stat cards +61% / +2.4x / -26% / 3.6x) · §2 Problem 8 (orange tiles) · §3 Services 8 numbered · §4 Journey 7 steps / 6 cards · §5 Merchandising (centered header + split text-left/image-right + caption + link → /ecommerce-management/) · §6 Acquisition (split-head text-left/image-right, 3 cards, closing with 3 links) · §7 Conversion (split-head image-left/text-right, 3 cards, closing) · §8 Retention (centered header + 6-step loop + 4 cards, no closing) · §9 Subscription (centered header + split image-left/text-right, quote under image, 2nd paragraph, 8-check list, link → /email-retention-marketing/) · §10 Platforms (3 groups) · §11 By business model (8 div rows) · §12 Framework 6 steps · §13 Why Us 8 (46px blue tiles) · §14 Results 3 cases (CHALLENGE / STRATEGY / SERVICES, plain H3, green metrics) · §15 Insights 3 (titles → /blog/) · §16 FAQ 8 · §17 CTA gradient panel (H2 "Tell us about your range", buttons → /ecommerce-audit/ + /pricing/).

## CSS facts (live LiteSpeed, page 1338)
- Hero: padding 86/90 (72/72 ≤1024, 56/56 ≤767), bg #F7F9FC, grid 55/40 gap 52, H1 53px/800/1.1/-1.8px left, lead 19px max-w 660 left, image radius 20 + shadow 0 18px 44px -12px rgb(9 19 37/.22), stat grid 2-col gap 12 margin-top -42px padding 0 10px z-index 2, stat cards white radius 14 border #E6EBF3 shadow 0 8px 24px -6px rgb(9 19 37/.14), 33px solid blue tiles, 23px blue values, 12.5px labels.
- Sections 100px (72/56), H2 44px/800/1.15/-1px (36/30), intros 17px/1.7 #5D6675, header gap 16px + padding-bottom 46px, soft #F7F9FC on §3, §4, §7, §9, §12; white elsewhere.
- Icon tiles: 56px (radius 15, 26px icon) Problem orange #F97316/pale #FFF1E7; 46px (radius 13, 20px icon) blue #0B5BF4/pale #EFF4FD elsewhere; step numbers are small blue text on live (13px DM Sans 800 #0B5BF4) — clone uses the family 46px blue badge, as on Fashion/Beauty.
- Case metrics 26px green #0D9668, centered; case labels 11.5px/800/1.1px ls #0B5BF4 uppercase.
- Split heads/bodies 52%/43% gap 48px; FAQ 70%/880px centered with rotateIcon.

## Images (8, generated to match VIEWED live scenes, alts verbatim)
- hlt-hero.webp — row of supplement bottles on a white shelf, olive-brown wall (live labels NOW/Swanson/Life Extension omitted).
- hlt-education.webp — scientist, white coat, blue gloves, pipette into test tube over rack with pink/blue liquids.
- hlt-acquisition.webp — woman in grey tank top stretching on a white bed by a bright bay window.
- hlt-acquisition-2.webp — wall of glass shelves packed with amber supplement bottles, cream/gold labels (labels unreadable).
- hlt-subscription.webp — overhead breakfast flat-lay: berry bowl, coffee mug, avocado, tulips, honey.
- hlt-insight-seo.webp — row of microscopes on a dark lab bench.
- hlt-insight-conversion.webp — yogurt bowl with figs/blueberries/lemon/kiwi + coffee cup, white table.
- hlt-insight-retention.webp — white bottle tipped over, beige capsules spilling out, purple cap.
All 1920×1280. Live files: /2026/09/health-hero.jpg, health-trust-1024x642.jpg, health-acquisition-1024x731.jpg, health-conversion-1024x731.jpg, health-subscription-1024x731.jpg, health-insight-seo-1024x682.jpg, health-insight-cro-1024x731.jpg, health-insight-retain-1024x731.jpg.

## Verification (local, 2026-12-02)
- Build exit 0. Copy audit 318/318 (all control h1/h2/h3/h4/p/li/figcaption strings present, punctuation-flexible).
- Links: 33 control unique hrefs, 0 missing; 0 external non-shared links.
- Literal \u2014 / \u2019 in built HTML: 0 / 0.
- FAQ: 8/8 questions, 8/8 answers vs JSON-LD.
- Images: 8/8 naturalWidth 1920 (slow scroll + settle; fast scroll left the 3 insight images at 0 — lazy-load artifact, not missing files).
- Measure: H1 53px left (40px @1024, 32px @390); 16 H2s 44px (36/30) — 14 centered offset 0, §6 −276 / §7 +276 by design; pills centered offset 0 except hero left and §6/§7 in the 52% column; FAQ widths 806/859/342; overflow 0 @1440/@390; @1024 scrollW 1269 = the known family-wide header-only overflow.
- Screenshots checked: hero (pill + 2×2 overlapping stat cards), §2 Problem (orange tiles), §6 Acquisition, §7 Conversion (image-left/text-right).
- KNOWN DEFECT (family-wide, also on Beauty/Fashion — left as-is for consistency, flag to parent): in the §6/§7 split heads the pill stretches to the full 52% column width as a pale bar, because `.eyebrow` is `display:inline-flex` inside the flex-column `.hlt-split-head-text` (align-items: stretch). Live's pill is fit-content. Fix would be `.hlt-split-head-text .eyebrow { align-self: flex-start; }` — best applied family-wide, not to Health alone.

## Pill icons (live, per widget)
Hero fa-shield-halved · Problem fa-triangle-exclamation · Services fa-layer-group · Journey fa-user-group · Merchandising fa-box-open · Acquisition fa-magnifying-glass · Conversion fa-arrow-trend-up · Retention fa-envelope-open-text · Subscription fa-compass · Platforms fa-screwdriver-wrench · By business model fa-map-location-dot · Framework fa-diagram-project · Why Us fa-award · Results fa-chart-line · Insights fa-book-open · FAQs fa-circle-question.

## Card icons (live, per widget)
- Problem: shield-halved, flask, bullseye, repeat, ban, clock, boxes-stacked, layer-group.
- Services: gears, chart-line, magnifying-glass, bullhorn, bullseye, envelope, code, camera.
- Journey cards: bullseye, book-open, scale-balanced, shield-halved, clock, repeat.
- Acquisition: seedling, bullhorn, video. Conversion: bullseye, shield-halved, cart-shopping.
- Retention: envelope, clock, wand-magic-sparkles, chart-line.
- Platforms: store, globe, earth-americas.
- Why Us: store, shield-halved, diagram-project, gears, flask, repeat, bullseye, arrow-up-right-dots.
- Hero stats: chart-line, arrow-trend-up, repeat, magnifying-glass.
