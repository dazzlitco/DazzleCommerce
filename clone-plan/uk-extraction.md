# UK eCommerce Agency — extraction note (Batch 4 page 09)

Route: `app/ecommerce-agency-uk/page.tsx` · CSS: new `.uk-*` block in `app/globals.css` before `/* Footer */`
Live: https://dazzlecommerce.com/ecommerce-agency-uk/ · page id 1607 · post CSS `post-1607.css` (418,704 bytes)
Title: "eCommerce Agency UK | Dazzle Commerce" · og:updated_time / article:modified_time `2026-09-04T11:35:57-05:00` → metadata carries modifiedTime.
Header CTA in control: `calendly.com/dazzlecommerce/30min` (1×); `strategy-call` 3× = `/book-a-strategy-call/` footer links. Footer intro LONG (1×).

## Variant verdict: 61st WHOLESALE
`verdict.py` (walkthrough's own full sentences vs raw served HTML, entity-aware, tag-stripped): **266 IN / 63 OUT of 329**.
The variant rewrote: hero intro tail, §1 intro, §2 intro + 7 card bodies + closing, §3 intro + 3 card bodies, §4 intro + 3 card bodies, §5 intro + 6 card bodies + closing, §6 intro + 3 card bodies, §7 intro + 3 card bodies, §8 intro, §9 INBOUND/OUTBOUND bodies, §10 intro + 2 group bodies + disclaimer, §11 6 step bodies, §12 intro, §13 intro + 7 case texts, §14 3 card bodies, FAQ Q3 + Q4 + Q5. Clone uses control copy throughout.
No link-split artifacts in the OUT list (checked: every OUT is a genuinely rewritten sentence; the §8 closing and FAQ Q2/Q7 link-adjacent strings are IN).

## Structure: 17 top-level sections (control)
1. Hero · 2. Market Opportunity · 3. What We Run (Services) · 4. Buying Journey · 5. Channels · 6. UK eCommerce Landscape (6 items) · 7. Acquisition · 8. Conversion and Retention · 9. Industries (10 cards) · 10. Market Expansion · 11. UK and Europe (NEW) · 12. How We Work · 13. Why Us · 14. Results · 15. Market Insights · 16. FAQs · 17. CTA.

## Control-proven facts (walkthrough claims re-proved)
- Hero pill "United Kingdom" EXISTS in control. H1 "eCommerce Agency for Brands Selling Across the United Kingdom" 53px. Intro is TWO sentences in control: "…decide who grows. One eCommerce agency UK brands can hand the whole channel to, rather than three vendors and a spreadsheet." Buttons → /contact/ + /pricing/. Stats Top 3 / 9 / 10. Hero image live file /2026/09/uk-hero.jpg (walkthrough verified — correct).
- §1: pill EXISTS. H2 "A mature market where the easy growth has already been taken". Intro tail in control: "That maturity means demand is proven — and that every category already has an incumbent." Stats 25%+ Retail sold online / Next day Delivery expectation / 3-4 Channels per brand / Q4 Demand concentration. City image live file is **/2026/09/uk-market-1024x576.jpg** (walkthrough's uk-city.jpg WRONG, 0× in control).
- §2: H2 "Our eCommerce SEO agency UK services and the rest of the stack" (awkward wording verbatim in control). Intro has a second sentence about functioning as "your eCommerce SEO agency UK side". All 9 card titles linked, distinct bare slugs. Card 08 → **/ecommerce-creative-content/** (walkthrough's "verified" /creative-and-content/ WRONG, 0×). Card 09 → **/marketplace-management-marketing/** (walkthrough's /marketplace-management/ WRONG). Closing: "…so nothing falls between store, ads and lifecycle."
- §3: 7 H4 steps + 3 H3 sub-sections. Journey images /2026/09/uk-journey-{discover,research,deliver}.jpg.
- §4: platform links are **/shopify-agency/, /woocommerce-agency/, /bigcommerce-agency/, /adobe-commerce-agency/, /wix-agency/, /squarespace-agency/** (walkthrough's /shopify/ etc. WRONG). Marketplace links: /amazon-agency/, /ebay-store-management/, /etsy-shop-management/, /tiktok-shop-agency/, /marketplace-management-marketing/ (walkthrough's /amazon/ etc. WRONG). Card 2 body: "…run as an owned channel."
- §5 Landscape: 6 items in a 3-col grid (live CSS `--e-con-grid-template-columns:repeat(3, 1fr)`, gap 24px; 2-col ≤1024, 1-col ≤767). Images uk-highstreet / uk-delivery / uk-payments / uk-seasonality / uk-paid-media / uk-storewindow. Closing: "Marketplace-first, store-first and hybrid strategies all work in the UK. Choosing without looking at your margin structure does not."
- §6 Acquisition: flow Demand / Traffic / Customer / Revenue; cards Earned demand → /ecommerce-seo/, Paid demand → /ecommerce-ppc/, Creative → /ecommerce-creative-content/. Images reuse the service hero files (ecommerce-seo-hero, ecommerce-ppc-hero, ecommerce-creative-content-hero).
- §7 Conversion and Retention: flow Acquire / Convert / Retain / Grow; cards Conversion → /conversion-rate-optimization/, Retention → /email-retention-marketing/, Lifetime value → /ecommerce-management/. Images reuse conversion-rate-optimization-hero, email-retention-marketing-hero, ecommerce-management-hero.
- §8 Industries: 10 cards, titles → /<industry>-ecommerce-agency/ (fashion, beauty, health-wellness, home-furniture, electronics, food-beverage, sports-fitness, jewelry, automotive, b2b-wholesale). Closing link → /industries/. Images reuse the industry hero files (fashion-hero, beauty-hero, health-hero, home-hero, electronics-hero, food-hero, sports-hero, jewelry-hero, automotive-hero, b2b-hero).
- §9 Market Expansion: INBOUND links Marketplace management → /marketplace-management-marketing/, eCommerce management → /ecommerce-management/. OUTBOUND links: Cross-border EU → /international-ecommerce-expansion/, United States → /ecommerce-agency-usa/, Australia → /ecommerce-agency-australia/, Dubai → /ecommerce-agency-dubai/, All markets we serve → /locations-we-serve/ (walkthrough guessed /cross-border-eu/, /united-states/, /australia/, /dubai/, /locations/ — ALL WRONG).
- §10 UK and Europe: 2 groups in a 2-col grid with images (uk-europe-map, uk-eu-trade), bullets + link rows. UK INTO EUROPE links → /ecommerce-development/ + /ecommerce-management/. EUROPE INTO THE UK links → /marketplace-management-marketing/ + /amazon-agency/. Disclaimer in control: "We are not tax advisers and we do not pretend to be. We plan around the treatment your accountant confirms, and we make sure the store, listings and pricing reflect it."
- §11 How We Work: 6 steps; step 04 "…working to a shared trading calendar built around UK peak." Closing as on other pages.
- §12 Why Us: **split-left per live CSS** (H2 widget bf4fae8 `text-align:start`, 44px/36/30; 52% text col + image right). Cards: One accountable team / Margin-first reporting / Cross-border depth. Card 3 body carries an inline link "eCommerce SEO London page" → **/ecommerce-agency-london/** (walkthrough's /ecommerce-seo-london/ WRONG, 0×). Closing links → /case-studies/ + /pricing/.
- §13 Results: ALL THREE case titles linked (navy rule): Kitchenary → /kitchenary-home-kitchen-shopify-usa/, NutriBlend → /nutriblend-supplements-retention-uk/, Vac & Vacuums → /vac-vacuums-amazon-marketplace-europe/. Case 3 challenge: "the brand's own resellers" WITH apostrophe — UK does NOT have Melbourne's slip. Case 3 strategy in control: "…rewrote listing content around the specification questions driving returns." (walkthrough's "around the problems the product actually solved" is variant). Case images /2026/08/cases-{Kitchenary,Nutriblend,VAC-Vacuums}.webp.
- §14 Insights: 3 cards, titles → /blog/; "Read the blog" → /blog/. Images uk-insight-mobile / uk-insight-retention / uk-insight-strategy.
- §15 FAQ: 8/8 vs JSON-LD. Q3 control: "We plan around the VAT and duty treatment your accountant confirms, then make sure stock placement, delivered-duty pricing, listing content and checkout all reflect it. We advise on commercial structure, not on tax law." Q4 control: "It depends entirely on your category and margin structure. Both matter in the UK, and for some catalogues eBay still outperforms. See the Amazon and eBay pages…" (links → /amazon-agency/ + /ebay-store-management/). Q5: "…and the major marketplaces on the channel side. Each has its own platform page with the detail." (link → /platforms/). Q7: "Retainer-based, scoped to the channels and service lines in play…" (link → /pricing/). Q2 links → /ecommerce-management/ + /marketplace-management-marketing/.
- CTA: H2 "Ready to grow properly in the United Kingdom?"; lead ends "…If you are choosing an eCommerce agency United Kingdom side, that read is yours to keep either way." Buttons → /contact/ + /pricing/.
- No table. Footer intro LONG.

## Live images viewed (41) — live file → clone file → blob SHA
All live files /2026/09/ except cases /2026/08/. Alts kept verbatim (several are wrong on live — see below).
- uk-hero.jpg → uk-hero.webp `dca5330a` — warehouse aisle, two men walking (red beanie + box, tablet), orange racking, red/white paint buckets left, boxes right. Alt matches.
- uk-market-1024x576.jpg → uk-market.webp `6b077de8` — aerial London skyline, Shard, Thames, dramatic clouds. Alt matches. (Walkthrough's uk-city.jpg does not exist in control.)
- uk-journey-discover-1024x731.jpg → uk-journey-discover.webp `9bbdd68f` — over-shoulder close-up, woman browsing clothing store on phone (rust dress on screen; product text omitted).
- uk-journey-research-1024x682.jpg → uk-journey-research.webp `efba91b4` — woman on floor with laptop showing online store, holding black payment card.
- uk-journey-deliver-1024x682.jpg → uk-journey-deliver.webp `c2fdbab9` — courier in blue hoodie handing cardboard box to woman with clipboard beside white van.
- uk-channel-dtc-1024x731.jpg → uk-channel-store.webp `dad101d9` — flat lay on teal: white mouse, black phone ("Shop now" text omitted), miniature metal trolley.
- uk-channel-marketplace-1024x682.jpg → uk-channel-market.webp `cca6f3cc` — operative in yellow beanie reaching for box on red racking, dark aisle, trolley.
- uk-channel-growth-1024x684.jpg → uk-channel-acq.webp `9b9be223` — tablet on wooden desk, analytics dashboard (pie + line chart), white coffee cup blurred.
- uk-highstreet-1024x682.jpg → uk-land-omnichannel.webp `df9b054b` — busy London high street, grand stone buildings, shops, pedestrians, dusk (storefront brand names omitted).
- uk-delivery-1024x731.jpg → uk-land-delivery.webp `3e06a313` — yellow delivery van on narrow city street (SEDEX branding omitted).
- uk-payments-1024x683.jpg → uk-land-payments.webp `c7c93cf7` — top-down, hand holding gold contactless card to black terminal, split blue/orange background.
- uk-seasonality-1024x731.jpg → uk-land-peak.webp `5b8a34aa` — London shopping street with Christmas lights overhead, luxury storefronts, wet pavement, shoppers (brand flags omitted).
- uk-paid-media-1024x678.jpg → uk-land-paid.webp `a6637649` — laptop on table, analytics dashboard (blue heatmap, donut, world map), grey sofa behind.
- uk-storewindow-1024x731.jpg → uk-land-brand.webp `ed079e07` — luxury storefront, ornate cream stone facade, warm-lit window (HERMÈS name omitted).
- ecommerce-seo-hero-1024x704.jpg → uk-acq-earned.webp `992e5975` — close-up dark analytics dashboard, blue bar charts, bounce rate 57.1%.
- ecommerce-ppc-hero-1024x704.jpg → uk-acq-paid.webp `1c3dafab` — laptop on glossy desk, light dashboard, green/teal area charts.
- ecommerce-creative-content-hero-1024x704.jpg → uk-acq-creative.webp `302ab370` — B&W photo, photographer setting up studio lighting (C-stand, boom, softbox).
- conversion-rate-optimization-hero-1024x704.jpg → uk-conv-conversion.webp `8d8552c5` — 3D illustration, floating checkout card ($49.99, Pay button), shopping-cart + marketplace cards, warm brown tones.
- email-retention-marketing-hero-1024x704.jpg → uk-conv-retention.webp `bcc1cf6e` — extreme close-up of phone screen, blue mail app icon, red unread badge.
- ecommerce-management-hero-1024x704.jpg → uk-conv-ltv.webp `a96ad4df` — dark warehouse aisle, tall racking, shrink-wrapped boxes.
- fashion-hero-1024x682.jpg → uk-ind-fashion.webp `24b389b6` — boutique, rails of colourful patterned garments, fashion illustrations on wall, steel mezzanine.
- beauty-hero-1024x731.jpg → uk-ind-beauty.webp `536f9331` — white shelves of skincare, white/blue bottles (CIRCADIA branding omitted).
- health-hero-1024x612.jpg → uk-ind-health.webp `510ad11f` — row of supplement bottles (NOW / Life Extension branding omitted).
- home-hero-1024x640.jpg → uk-ind-home.webp `5b2d419d` — modern minimalist living room, grey modular sofa, floor-to-ceiling windows, dark wood shelving.
- electronics-hero-1024x731.jpg → uk-ind-electronics.webp `ca4165b5` — retail display wall, headphones (tan/black/cream), round speakers in muted colours, wooden shelves.
- food-hero-1024x682.jpg → uk-ind-food.webp `0ec77bfd` — rows of roasted coffee bags with colourful illustrated labels ("homniom" brand omitted).
- sports-hero-1024x682.jpg → uk-ind-sports.webp `77e37432` — group fitness class in dark gym, woman from behind holding green resistance bands overhead.
- jewelry-hero-1024x731.jpg → uk-ind-jewelry.webp `b16681b3` — warm close-up, gold chains on cream cushions, sparkling bracelet stands.
- automotive-hero-1024x576.jpg → uk-ind-auto.webp `5fafa54b` — mechanic leaning over open car bonnet inspecting engine.
- b2b-hero-1024x731.jpg → uk-ind-b2b.webp `dae31831` — yellow forklift carrying green shrink-wrapped pallets, blue/orange racking.
- uk-inbound-freight-1024x682.jpg → uk-exp-inbound.webp `7e84b250` — huge container ship, multicoloured containers, red gantry cranes at dusk (ship name omitted).
- uk-outbound-freight-1024x682.jpg → uk-exp-outbound.webp `b4aea160` — container terminal, stacked containers, ship superstructures, red cranes (terminal signage omitted).
- uk-europe-map-1024x682.jpg → uk-europe-out.webp `6b26c74e` — two delivery vans (yellow + red) on leafy residential street in European town (DHL/dpd logos omitted). Alt is about the vans, not a map — file name is misleading.
- uk-eu-trade-1024x731.jpg → uk-europe-in.webp `a756e91a` — worker in blue hoodie loading boxes into back of white delivery van on city street.
- uk-why-team-1024x682.jpg → uk-whyus.webp `cbe4f81d` — woman presenting at whiteboard with hand-drawn charts + sticky notes to colleagues (no readable words).
- cases-Kitchenary.webp → uk-case-kitchenary.webp `bed3b589` — bright modern kitchen, red pots/pans, white cabinets, gas hob. **Live alt is WRONG** ("paid media specialists reviewing campaign performance") — clone matches the viewed scene, alt kept verbatim.
- cases-Nutriblend.webp → uk-case-nutriblend.webp `d7369eb0` — retail checkout, bearded man behind white counter with card terminal, woman with curly hair paying by phone. **Live alt is WRONG** ("SEO team working through category page structure") — clone matches the viewed scene, alt kept verbatim.
- cases-VAC-Vacuums.webp → uk-case-vac.webp `aef8354e` — black over-ear headphones on bright yellow background. **Live alt is WRONG** ("marketplace team reviewing Amazon account performance") — clone matches the viewed scene, alt kept verbatim.
- uk-insight-mobile-1024x682.jpg → uk-insight-conversion.webp `1cfea5ee` — hands holding smartphone showing online shop at store entrance (floor sign text omitted).
- uk-insight-retention-1024x731.jpg → uk-insight-retention.webp `0e13f52f` — woman in light blue cardigan opening cardboard delivery box with scissors at home.
- uk-insight-strategy-1024x682.jpg → uk-insight-strategy.webp `8ac2d61c` — colleagues around white table reviewing tablet with charts and printed reports.

All 41 generated images are 1920×1280 webp. No media generation was blocked. 0 `media-generation-*` leftovers in public/images/.

## CSS notes
- `.uk-*` block mirrors Canada's ACTUAL `.can-*` block renamed 1:1 (183 lines → 192 lines with additions).
- New: `.uk-land-grid` / `.uk-land-card` / `.uk-land-img` (3-col, gap 24px — live grid; 2-col ≤1024, 1-col ≤767) and `.uk-europe-grid` / `.uk-europe-card` / `.uk-europe-img` (2-col, mirrors `.uk-exp-*`).
- Market + why images: 4/3 desktop → 16/10 at **767px** per UK's own dz-site-fixes (`@media (max-width:767px)`). Canada used @1024 for the same switch; UK control says @767, so UK uses @767.
- Hero: shown full 3:2 per family pattern (live dz-site-fixes forces 16/9 desktop → 4/3 @767) — documented gap class, same as all previous pages.
- Icon tiles SOLID: 15 framed widgets, 0 stacked; framed rule = solid #0B5BF4 bg with pale #EFF4FD icon.
- Case names NAVY #091325 (all three linked).
- Flow chips render the India family version (bordered pill + fa-arrow-right) rather than live's dz-site-fixes chevrons — documented in prior pages.
- FAQ 70%/880px centered with rotateIcon.

## Verification (parent to confirm)
- Build: `npm run build` exit 0.
- verify.py: COPY AUDIT 332/332 live strings in built; LINKS main live 74 vs built 74, 0 external; FAQ 8/8 verbatim vs JSON-LD.
- measure.py: H1 53px left; 16 H2s 44px (15 center offset 0, §12 left offset −276); 14 centered pills offset 0 (hero + §12 left by design); images 41/41 naturalWidth; FAQ 806 @1440 / 859 @1024 / 342 @390; overflow 0 @1440 / 0 @390; @1024 overflow 245px, 3 overflowing elements, 0 inside `<main>` (header-actions, header-phone, header btn — known shared-header issue).
- Built HTML grep for literal `\u2014` / `\u2019`: 0.
- Sections: 17 (hero + 15 + CTA).

## Local blob SHAs
- Page `app/ecommerce-agency-uk/page.tsx`: `88e2e8f272463eb69689aa9e66f589b3ffe2993c`
- `app/globals.css`: `9a211aed85d5743c4e477fe1c2607bda35d43953`
- Extraction `clone-plan/uk-extraction.md`: blob SHA computed by the parent at push time (self-hash would be stale after any edit).
