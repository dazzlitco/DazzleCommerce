# Canada — eCommerce Agency Canada — extraction note

- Live: https://dazzlecommerce.com/ecommerce-agency-canada/ (page id 1630, fetched 2026-12-02)
- Clone route: `app/ecommerce-agency-canada/page.tsx` (17 blocks: hero + 15 sections + CTA)
- CSS: `.can-*` block in `app/globals.css` (before `/* Footer */`), India's `.ind-*` block renamed 1:1
- Variant: **60th WHOLESALE** — `verdict.py`: 147 IN / 50 OUT of 197 walkthrough strings (2 link-split artifacts corrected by tag-stripping). The variant rewrote §1 intro, §2 intro + 7 card bodies + closing, §3 intro + 2 card tails, §4 intro + 2 card bodies, §5 intro + 3 card bodies, §6 intro + 2 card bodies, §7 intro + 3 card bodies, §8 intro + 2 card bodies, §9 intro, §10 intro + 2 card bodies, §11 4 step bodies, §13 intro + 7 case texts, §14 3 card bodies, FAQ Q1 + Q7. Clone uses control copy throughout.
- Verification: `verify.py` copy 332/332, links main 75/75 (0 missing, 0 extra, 0 external), FAQ 8/8 vs JSON-LD. `measure.py`: H1 53px left; 16 H2s 44px (15 center offset 0, §12 left); 14 centered pills offset 0 (hero + §12 left by design); images 39/39 naturalWidth; FAQ 806 @1440 / 859 @1024 / 342 @390; overflow 0 @1440/@390; @1024 overflow 245px header-only (3 els, 0 inside `<main>` — known shared-header issue).
- Build: `npm run build` exit 0. Built HTML grep for literal `\u2014` / `\u2019`: 0.
- Metadata: title "eCommerce Agency Canada | Dazzle Commerce"; description "Canadian eCommerce agency running store management, marketplace growth, SEO, PPC, CRO and retention, plus cross-border US selling. Book a growth call."; `og:updated_time` EXISTS 2026-09-04T11:40:19-05:00 → `modifiedTime` set; twitter label1 "Time to read" / data1 "Less than a minute".

## Control-proven facts

- Header CTA `calendly.com/dazzlecommerce/30min` 1× in served HTML; `strategy-call` 3× (footer /book-a-strategy-call/ links); `discovery-call` 0×. Walkthrough verified /30min correctly this time.
- Footer intro is the LONG version (1×).
- Hero pill EXISTS in control ("Canada", fa-arrow-trend-up) — walkthrough "NO pill" false.
- §1 pill EXISTS in control ("Market opportunity", fa-globe).
- §2: all 9 cards linked, distinct bare slugs; card 08 → /ecommerce-creative-content/, card 09 → /marketplace-management-marketing/ (both walkthrough traps confirmed). Closing "…so nothing falls between store, ads and lifecycle."
- §4 marketplaces: Amazon /amazon-agency/, Walmart /walmart-marketplace-management/, eBay /ebay-store-management/, Etsy /etsy-shop-management/, TikTok Shop /tiktok-shop-agency/, All marketplaces /marketplace-management-marketing/.
- §5: GEOGRAPHY and LANDED COST are body-text only (no bullets). LANDED COST follow-on: "We advise on commercial structure and pricing. Tax treatment itself should always be confirmed with your accountant."
- §9 industries: /<industry>-ecommerce-agency/; closing link "industries we work with" → /industries/.
- §10 OUTBOUND: USA /ecommerce-agency-usa/, UK /ecommerce-agency-uk/, Australia /ecommerce-agency-australia/, Europe /international-ecommerce-expansion/, All markets /locations-we-serve/.
- §12 Why Us is SPLIT-LEFT (H2 widget `text-align:start`, text col 52%): cards One accountable team / Margin-first reporting / Cross-border depth (no "Delivery treated as strategy" card). Closing links: "the case studies" → /case-studies/, "what engagements cost" → /pricing/.
- §13: all three case titles LINKED (navy rule); case 3 challenge is "the brand’s own resellers" WITH apostrophe — Canada does NOT have Melbourne's slip. Buttons: "Read the full case studies" → /case-studies/, "See the portfolio" → /portfolio/.
- §14 insight titles → /blog/; "Read the blog" → /blog/.
- FAQ from JSON-LD (Q1 was cut off in the walkthrough; Q7 walkthrough copy "On a fixed monthly fee…" is variant — control is "Retainer-based, scoped to the channels and service lines in play…"). Q6 carries a literal `&mdash;` entity in JSON-LD. FAQ inline links: Q1 "our US page" → /ecommerce-agency-usa/, Q4 "eCommerce management" → /ecommerce-management/ + "marketplace management" → /marketplace-management-marketing/, Q5 "platform page" → /platforms/, Q7 "pricing page" → /pricing/.
- CTA: gradient panel, lead "…what is fixable first — and what is not worth doing at all." (no tail). Buttons "Book a Canada growth call" → /contact/, "See pricing and packages" → /pricing/.
- Soft backgrounds: hero, §2, §3, §6, §8, §11 — exactly the India set.
- Icon tiles SOLID (15 framed widgets, 0 stacked in post-1630.css).
- Pill icons (control): hero fa-arrow-trend-up; §1 fa-globe; §2 fa-layer-group; §3 fa-store; §4 fa-compass; §5 fa-calendar-days; §6 fa-map-location-dot; §7 fa-code; §8 fa-envelope-open-text; §9 fa-headset; §10 fa-cubes-stacked; §11 fa-diagram-project; §12 fa-award; §13 fa-chart-line; §14 fa-book-open; §15 fa-circle-question.
- Hero stat icons: fa-globe / fa-store / fa-chart-column.
- 0 `<table>`. No FAQ-less/Results-less deviation: Canada has all 17 blocks like India.
- CSS measurements (post-1630.css): H1 53px/800/1.1/-1.8px left (steps 40/32); H2 44px/800/1.15/-1px center (steps 36/30); hero stats 2-col grid, margin-top -42px, padding 0 10px; hero stat values 23px/800 blue; market split 52% lists / 43% image; market stat values 44px/800/-1.4px blue; service bodies 15px/1.6; journey/acq/conv/insight bodies 14.5px/1.6; industry bodies 13.5px/1.55; case bodies 15px; flow chips bordered pill (border 1px #D9E1EE, radius 999, padding 14px 22px, bg #FFF) with dz-site-fixes chevrons — clone renders the India family version (bordered pill + fa-arrow-right, padding 10px 18px, border #E6EBF3) as on India/Dubai/Australia; market/why images radius 18px + shadow, aspect-ratio 4/3 desktop → 16/10 @767 (clone: `.can-why-img img` 4/3, 16/10 @1024 — the one deliberate deviation from India's 16/10 why-img); card images 16/10; FAQ 70%/880px.
- Hero image widget has NO aspect-ratio in widget CSS (dz-site-fixes forces 16/9, max-width 860px) — family pattern keeps hero full 3:2, documented gap (as on India/Dubai).

## Images (39, all 1920×1280 webp, generated to match the VIEWED live scene; live alt kept verbatim)

Live alts wrong on: journey-discover (no payment card visible — close-up of a woman with braids looking at a laptop); channel-store (no laptop — smiling owner leaning on a box); cross-us-in (pickup truck, not a freight truck); cross-landed (semi-trailer rear, not a shipping container); case-kitchenary / case-nutriblend / case-vac (alts describe Dazzle team scenes; photos are a red-cookware kitchen / a retail checkout / black headphones on yellow). Brand text omitted in generations where live photos carry it (beauty "CIRCADIA", health "NOW / Life Extension", food "homniom", exp-inbound ship name).

| Live file | Clone file | Blob SHA |
|---|---|---|
| /2026/09/ca-hero.jpg | can-hero.webp | f99d59e3d2f9d362b1948ed230cee2dadceaf3ea |
| /2026/09/ca-market-1024x682.jpg | can-skyline.webp | c17e68fce1581e61bc7702edf1ea841597e4b2dd |
| /2026/09/ca-journey-discover-1024x731.jpg | can-journey-discover.webp | 13473b9a12a0e2afe432a91df077c95641e0ca15 |
| /2026/09/ca-journey-research-1024x682.jpg | can-journey-compare.webp | e61bd33ed37886a3f29e6171266d0893a888b6c6 |
| /2026/09/ca-journey-deliver-1024x682.jpg | can-journey-delivery.webp | cac5d25b904d620a05c4a7a5b19184cf4d36f6c0 |
| /2026/09/ca-channel-dtc-1024x682.jpg | can-channel-store.webp | 9a40d20d6989275820b4fa09c3820f13c2943bd3 |
| /2026/09/ca-channel-marketplace-1024x731.jpg | can-channel-market.webp | 2b2ceac917b27d465e914194ecc8702b4fff84b8 |
| /2026/09/ca-channel-growth-1024x614.jpg | can-channel-acq.webp | 2cfc732a712f5c59de5a98e963787b672e7cf707 |
| /2026/09/ca-border-1024x731.jpg | can-cross-us-out.webp | bf154748e7767782c63c7197816ce5d50cdf162f |
| /2026/09/ca-southbound-1024x731.jpg | can-cross-us-in.webp | 03cdb402524f3e0a0bf0b96dcd6d7a2e8e32ca76 |
| /2026/09/ca-distance-1024x699.jpg | can-cross-geography.webp | dc01f2056b527317c79a5036f5455434f72248f1 |
| /2026/09/ca-duty-1024x731.jpg | can-cross-landed.webp | d3a5defd3fef0dc71872c5b5f4ee6cba24d893ff |
| /2026/09/ca-french-1024x731.jpg | can-lang-english.webp | 9579e72183afa2af9739eaf10d3ce886493cac0e |
| /2026/09/ca-bilingual-shop-1024x576.jpg | can-lang-french.webp | 8d36f948caa705d5e22f5d0019eb8639c5e5bcdf |
| /2026/09/ecommerce-seo-hero-1024x704.jpg | can-acq-earned.webp | c8b4ff8f19a6f858eb7355f6a8d8ba0f28cfd90c |
| /2026/09/ecommerce-ppc-hero-1024x704.jpg | can-acq-paid.webp | 63e4c69e20656c8fe645f56280744fec28f223f2 |
| /2026/09/ecommerce-creative-content-hero-1024x704.jpg | can-acq-creative.webp | 9537ff9a3815292fc63ddb07b47bf0acdc22239c |
| /2026/09/conversion-rate-optimization-hero-1024x704.jpg | can-conv-conversion.webp | 08460e6ab3f5a896ec842f8cfe74a86037f367a6 |
| /2026/09/email-retention-marketing-hero-1024x704.jpg | can-conv-retention.webp | c1028f5700afb76bad70eae35c5dbd4eb787da29 |
| /2026/09/ecommerce-management-hero-1024x704.jpg | can-conv-ltv.webp | 5c3b8909e065e4496b5fb0f3f8e68f3e6ed91287 |
| /2026/09/fashion-hero-1024x682.jpg | can-ind-fashion.webp | 5d357c182364d15dd8aa6f2890a304adc5299da9 |
| /2026/09/beauty-hero-1024x731.jpg | can-ind-beauty.webp | e425e7cd923ea0c0ed3d432eb95562c6006f885a |
| /2026/09/health-hero-1024x612.jpg | can-ind-health.webp | 6975e4d560c2553ac079aa84e31e897bc8dd6fe6 |
| /2026/09/home-hero-1024x640.jpg | can-ind-home.webp | 92c07aa5e1df3af506fced0b4bbef8512258c8cb |
| /2026/09/electronics-hero-1024x731.jpg | can-ind-electronics.webp | bb356582f33e2b3d88be56439b4f3abceeff7623 |
| /2026/09/food-hero-1024x682.jpg | can-ind-food.webp | 5c3e26230f97448e89e4d6ba2e497c48b4750423 |
| /2026/09/sports-hero-1024x682.jpg | can-ind-sports.webp | a98ec048fefd6559932c050745b6057f8fcdcddf |
| /2026/09/jewelry-hero-1024x731.jpg | can-ind-jewelry.webp | 47cdb76976ab10194b31a22b43b1c0be123e9490 |
| /2026/09/automotive-hero-1024x576.jpg | can-ind-auto.webp | 57638f7499497be077851942645915b294d1b88f |
| /2026/09/b2b-hero-1024x731.jpg | can-ind-b2b.webp | 1614be679d7af2ece7a39a6e4888ad1603922843 |
| /2026/09/ca-inbound-freight-1024x682.jpg | can-exp-inbound.webp | 468a758cbeb62157250efd3391a5e535158a51f7 |
| /2026/09/ca-outbound-freight-1024x678.jpg | can-exp-outbound.webp | b4657deb8c619b6bb794a9524984409849e51b58 |
| /2026/09/ca-why-team-1024x682.jpg | can-whyus.webp | bcfb830e5f76fb343b26a84667de0ff5704a9374 |
| /2026/08/cases-Kitchenary.webp | can-case-kitchenary.webp | e1b5aaee0243e1bedbbb965af3de9152ddd14fe2 |
| /2026/08/cases-Nutriblend.webp | can-case-nutriblend.webp | 0970ed275590152c934e6c35a7d5e5b9d3cf3922 |
| /2026/08/cases-VAC-Vacuums.webp | can-case-vac.webp | 8373581a991d1b26c907e5b63d998043c1a237f8 |
| /2026/09/ca-insight-mobile-1024x731.jpg | can-insight-conversion.webp | 1fc1a405f995bcbaab13c879cb0e3294e5d1acbc |
| /2026/09/ca-insight-retention-1024x731.jpg | can-insight-retention.webp | 80e37d948c59b23de08300feac55c0439c1f1957 |
| /2026/09/ca-insight-strategy-1024x731.jpg | can-insight-strategy.webp | 86d819d0ef0808cc3dc4cf44f8ae1f5bebf1bfd5 |

## Local blob SHAs (pre-push)

- page `app/ecommerce-agency-canada/page.tsx`: `6a350b547e867d7ff6c6da771225cba08cd59da3`
- `app/globals.css`: `0522e3ce2cf5d486b15cb804a504e81c24376857`
- extraction note (this file): `f2a7435790d0110f32d2d5485b1e34d328bf5079`

## Known gaps (documented, same as family)

- Created images are matching stand-ins, not pixel-identical to live photos.
- Flow chips render the India family version (bordered pill + fa-arrow-right) rather than live's dz-site-fixes chevron rendering; chip padding 10px 18px / border #E6EBF3 vs live 14px 22px / #D9E1EE.
- Live forces hero 16/9 (dz-site-fixes, max-width 860px); clone shows the full 3:2 hero frame.
- Pill/card icons are closest Font Awesome equivalents, not live's hand-drawn SVGs.
- FAQ questions render as `<button><span>` vs live H3.
- Shared-header 1024px overflow (245px) is the known header issue, unchanged by this page.
