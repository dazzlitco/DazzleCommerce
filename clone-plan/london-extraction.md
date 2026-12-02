# London — eCommerce Agency London — extraction note

- Route: `app/ecommerce-agency-london/page.tsx` (876 lines, new)
- Live URL: https://dazzlecommerce.com/ecommerce-agency-london/
- Live page id: 2254 · Live title: "eCommerce SEO London | eCommerce Agency | Dazzle Commerce"
- Variant: **54th wholesale** — walkthrough strings 17 IN / 44 OUT of 61 (verdict.py raw)
- Working dir: `~/workspace/london/` — live HTML `live-lon.html` (427,304 B), LiteSpeed CSS `post-2254.css` (255,387 B), FAQ JSON-LD `faq-jsonld.json`, text dump `text-dump.txt` (335 lines), `verdict.py`, `verify.py`, `measure.py`
- Build: `npm run build` exit 0 · 0 literal `\u2014` / `\u2019` in built HTML
- No `og:updated_time` / `dateModified` on live — metadata omits `modifiedTime`. Description + canonical from live `<meta name="description">` / canonical link. twitter "Time to read" / "Less than a minute".

## Sections (10)

1. Hero — pill "London & South East" (fa-arrow-trend-up), H1 "eCommerce SEO London, Built to Earn Revenue" 53px left, control intro, 4 green-check bullets, buttons "Book a London growth call" → /contact/ + "See pricing" → /pricing/, stats 27% UK retail online (fa-globe) / 9 Service lines (fa-store) / 10 Industry practices (fa-chart-column), hero image.
2. Market Opportunity — pill "Market opportunity" (fa-globe) EXISTS in control (walkthrough "NO pill" false). H2 "The most expensive traffic in the UK, and the fastest delivery". Two H3 groups ("Where the opportunity sits" 5 bullets; "What makes it hard" 5 bullets) in a 52% column + Tower Bridge image in a 43% column, then FOUR stat cards in a 4-col grid (27.3% Online retail share / 1 in 3 Orders returned / 77% Check returns first / Oct-Dec Peak trading, each with sub-label).
3. What We Run — pill "What we run" (fa-layer-group). H2 "eCommerce SEO, Shopify Development and Growth in London". 9 numbered cards in a **4-col grid** (number H6 13px/800/1.2/1px #0B5BF4 + 46px solid-blue icon tile in a flex row gap 13px + linked H3 title + body). ALL 9 titles linked with DISTINCT bare slugs; card 09 is **/marketplace-management-marketing/**, NOT bare /marketplace-management/. Closing line (control): "…the email that follows the order are never written by three different agencies."
4. Channels — pill "Channels" (fa-compass). H2 "Where London brands win revenue". 3 cards (image 16/10 on top, H3, body, link rows): "Your own storefront" (6 platform links, /shopify-agency/ etc. — walkthrough's bare /shopify/ form is wrong), "Marketplaces UK shoppers use" (Amazon.co.uk → /amazon-agency/, eBay → /ebay-store-management/, Etsy → /etsy-shop-management/, TikTok Shop → /tiktok-shop-agency/, All marketplaces → /marketplace-management-marketing/), "Acquisition and retention" (SEO/PPC/CRO/Email & retention).
5. Delivery Experience — pill "Delivery experience" (fa-truck-fast). H2 "Same-day in London, lockers everywhere else". 2-col grid of bordered cards, each image on top: "THE PROMISE" / "Setting a promise you can hold" (4 bullets + links eCommerce management → /ecommerce-management/, CRO → /conversion-rate-optimization/) and "THE EXPERIENCE" / "What happens after dispatch" (4 bullets + links Email & retention → /email-retention-marketing/, Creative & content → /ecommerce-creative-content/). Closing (control): "…matches what the warehouse can actually do." (walkthrough "deliver" is wrong).
6. How We Work — pill "How we work" (fa-diagram-project). H2 "Our growth framework". 6 step cards (blue 46px number badges, 3-col grid): 01 Understand, 02 Audit, 03 Strategize, 04 Execute, 05 Optimize, 06 Scale — step-06 body embeds the link "eCommerce agency work across the UK" → /ecommerce-agency-uk/. Closing: "The senior people who scoped the work are the ones who do it. No handover to a junior pod once the contract is signed."
7. Why Us — pill "Why us" (fa-award). H2 "Why London brands choose Dazzle Commerce". **Split header: text left (52%) + team image right (43%) — H2/intro/pill LEFT-aligned per live CSS (text-align:start), the one left-aligned header on this page.** 3 cards (46px solid-blue icon tile + H3 + body + 3 blue-check bullets): "One accountable team" (fa-circle-check), "Delivery treated as strategy" (fa-circle-check), "Margin-first reporting" (fa-chart-line). Closing with TWO links: "the case studies" → /case-studies/ and "what engagements cost" → /pricing/.
8. Results — pill "Results" (fa-chart-line). H2 "What this looks like in practice". 3 case cards, image FIRST, then H3 (linked), subtitle, labels **MARKET CHALLENGE / STRATEGY / SERVICES / RESULT** (in that order — STRATEGY before SERVICES), then 3-col metrics (26px green #0D9668 values). **ALL THREE case titles ARE linked** (Kitchenary → /kitchenary-home-kitchen-shopify-usa/, NutriBlend → /nutriblend-supplements-retention-uk/, Vac & Vacuums → /vac-vacuums-amazon-marketplace-europe/) — navy rule `.lon-case-card h3 a { color:#091325 }` applies. Links "Read the full case studies" → /case-studies/ + "See the portfolio" → /portfolio/.
9. FAQs — pill "FAQs" (fa-circle-question). H2 "Questions London brands ask us". 8 Q+A from JSON-LD (all 8 walkthrough answers were IN). In-text links: Q1 eCommerce SEO page → /ecommerce-seo/, Q2 marketplace management → /marketplace-management-marketing/, Q4 Amazon → /amazon-agency/ + eBay → /ebay-store-management/, Q5 platform page → /platforms/, Q7 pricing page → /pricing/. Accordion `rotateIcon`, 70%/880px.
10. CTA — H2 "Ready to grow your London brand properly?" (NO pill). Lead (control): "Tell us what you sell, which channels you run and where your search visibility stands today. We will come back with an honest read on what is fixable first — and what is not worth doing at all." — NO tail. Gradient panel (`final-cta-blue` on the section). Buttons "Book a London growth call" → /contact/ + "See pricing and packages" → /pricing/.

## Verification (local, Playwright + static)

- Copy audit: **224/224** live strings in built (text-dump.txt, deduped, entity/whitespace-normalised)
- Links main: **live 46 vs built 46, exact multiset match, 0 external in main**
- FAQ: **8/8 verbatim vs JSON-LD** (questions + answers, link text inlined)
- H1: 53px left · H2s: 44px, 8 centred offset 0; §6 H2 44px **left** (offset −276 vs section centre = left-aligned in its 52% column, per live CSS; pill/H2/lead all at column left edge, offset 0)
- Pills: all 7 centred pills offset 0 · Hero pill left (in hero grid, per pattern)
- Images: **11/11 naturalWidth > 0** (see note below on the count)
- FAQ width: 806px @1440 / 859px @1024 / 342px @390
- Overflow: 0 @1440 / 0 @390 · Sections: 10
- FAQ accordion click tested: Q1 opens, answer visible, toggle rotates
- Screenshots in `~/workspace/london/`: shot-hero, shot-s1, shot-s2, shot-s3, shot-s5/s5b, shot-s6, shot-s7, shot-cta, shot-faq — all visually correct

## Images — 11 total (not 12)

The brief said 12, but the page carries **11 unique image files** (hero + 10 content: Tower Bridge, 3 channels, 2 delivery, 1 why-us, 3 cases). All 11 generated 1920×1280 with `media.generate_image`, 0 blocked. Clone images match the VIEWED live scenes; alts kept verbatim from live (all three case alts are wrong on live — kitchen / retail checkout / headphones, not teams — kept verbatim per method).

| File | Live file | Live scene (viewed) | Blob SHA |
|---|---|---|---|
| lon-hero.webp | /2026/10/ldn-hero-london-skyline.jpg | Shard across a green park, trees framing, lawn, bench, person walking | 32dfc1997e288ab664adf3c5428e7344f8428cf2 |
| lon-tower-bridge.webp | /2026/10/ldn-market-tower-bridge.jpg | Tower Bridge deck at dusk through the arch, blue chains, orange sky | 6e1790e1506b0483c8cb37ccb394d36d0e84199e |
| lon-channel-store.webp | /2026/09/au-channel-dtc-1024x682.jpg | Woman packing black high-top sneakers at a desk, laptop + printer | cca67d33accdaf38acd26af8141e7555da911884 |
| lon-channel-market.webp | /2026/09/au-channel-marketplace-1024x731.jpg | Cluttered stockroom corner, stacks of small brown boxes by a bright window | 7c6e26f3a947ec3ea336cb82bb6e879128705e0f |
| lon-channel-acq.webp | /2026/09/au-channel-growth-1024x682.jpg | Tablet on light wooden desk showing analytics dashboard, rising line chart | d94a64e5d5b8d5754a9a178541f40194131bfdd2 |
| lon-delivery-promise.webp | /2026/09/au-shipping-1-1024x731.jpg | BLACK-AND-WHITE courier from behind loading parcels in a van, hand truck, bicycle | 40a5257b15aebf699fb9b3fbe416b277a8fe418c |
| lon-delivery-experience.webp | /2026/09/au-shipping-2-1024x682.jpg | Cardboard box with red FRAGILE label at a pale blue-grey door in a brick wall | 0c829877492e22e054f044de7904c8fa7d6c5a8a |
| lon-whyus.webp | /2026/09/au-why-team-1024x576.jpg | Three business people in a meeting around a table with a laptop | 8276d0ba71a7f04ced7dc36280614571cc6f3c0e |
| lon-case-kitchenary.webp | /2026/08/cases-Kitchenary.webp | Bright modern kitchen, red enamel cookware on white island/shelves | 5aca96f1d7c5e331346c5521a95e05e326f964e3 |
| lon-case-nutriblend.webp | /2026/08/cases-Nutriblend.webp | Retail checkout, bearded man behind white counter with card terminal, woman paying by phone | 72b7ef2282b6d6c1fcae5adfa63e642abe5c1fa8 |
| lon-case-vac.webp | /2026/08/cases-VAC-Vacuums.webp | Black over-ear headphones on a bright yellow background | c8b427b3c7e93893ec65efc0406ef3c5e0318252 |

## CSS — `.lon-*` block in app/globals.css (before `/* Footer */`)

- `.lon-page.section` 100px (72/56); h2 44px/800/1.15/−1px center; `.lead` 17px/1.7 #5D6675 center; `.section-soft` #F7F9FC
- `.lon-head` gap 16/pb 46; `.lon-head-left` left-aligned (rules scoped `.lon-page.section .lon-head-left h2/.lead` to beat the section h2 rule — the unscoped form lost)
- Hero: 86/90 #F7F9FC, grid 55/40 gap 52, h1 53px left, lead 19px/1.68 max 660 left, hero-img 16/9 + shadow, hero-stats 2-col grid margin-top −42px padding 0 10px, 33px solid-blue tiles
- `.lon-tile` 46px radius 13 font 20px; `.lon-tile-blue` solid #0B5BF4/#EFF4FD — **SOLID on this page** (element-id framed rules in post-2254.css say #0B5BF4 bg / #EFF4FD icon for every widget; unlike Locations We Serve page id 20, whose framed rule is pale)
- `.lon-market-split` flex 52%/43% gap 48; `.lon-market-img img` 4/3 radius 18 + shadow (16/10 ≤1024); `.lon-market-stats` 4-col gap 22 padding-top 44; stat cards radius 22 border #E6EBF3 padding 30/18 centered; value H3 44px/800 blue; label H4 15px/700 #1B2437
- `.lon-service-grid` 4-col gap 24; cards radius 22 border #E6EBF3 padding 26/24 gap 10; `.lon-service-num` 13px/800/1.2/1px #0B5BF4; H3 18px/800, link navy
- `.lon-channel-grid` 3-col gap 24; cards radius 22 padding 26/24 gap 9; image 16/10 radius 12; H3 17.5px/800; `.lon-link-rows` 13.5px DM Sans #1B2437 (15px ≤1024)
- `.lon-deliv-grid` 2-col gap 24; cards radius 22 padding 26/24 gap 9; image 16/10 radius 12; `.lon-deliv-eyebrow` 12px/800/1px #0B5BF4; H3 19px/800
- `.lon-step-grid` 3-col gap 26; step cards radius 22 padding 32/26; `.lon-step-num` blue 46px badge radius 13 shadow; H3 19px
- `.lon-why-split` flex 52%/43% gap 48 margin-bottom 40; `.lon-why-img img` 16/10 radius 18 + shadow; `.lon-why-grid` 3-col gap 24; cards radius 22 padding 26/24 gap 12
- `.lon-case-grid` 3-col gap 26; case cards radius 22 padding 18/28/18/18 gap 14; image 16/10 radius 12; H3 21px/800, `h3 a` navy #091325; sub 14.5px #6B7280; labels 11.5px/800/1.1px #0B5BF4 uppercase; metrics 3-col, values 26px #0D9668, labels 12.5px #6B7280
- `.lon-closing` margin-top 30, centered, 15.5px/1.7 #6B7280 (links blue)
- FAQ: `.lon-page .faq-list` 70%/max-width 880px centered + rotateIcon rules (26px circle toggle #EFF4FD/blue, 45° on open)
- CTA: `.lon-page.section.lon-cta` padding-top 90px; `.lon-page.final-cta-blue h2` white; lead #CFE0FE max 640
- Media ≤1024: sections/hero 72px, h1 40px, h2 36px, service/channel/step/case/why grids 2-col, splits column, market-stats 2-col, FAQ 88%; ≤767: sections/hero 56px, h1 32px, lead 18px, h2 30px, grids 1-col, FAQ 100%

## Walkthrough-vs-control differences (54th wholesale variant)

Walkthrough strings OUT in control (clone uses control):
- Hero intro — variant: "…for brands based in London and across the UK. We plan, build and run the channels that turn search visibility into orders — and orders into repeat revenue." → control: "…for brands based here — your own storefront first, then Amazon.co.uk, eBay and the marketplace layer around it. London is the most expensive place in the UK to buy traffic…"
- §1 "NO pill" — false; control HAS the "Market opportunity" pill (fa-globe)
- §1 intro + §1 bullets (only bullets 1 + 4 of "Where the opportunity sits" and bullet 2 of "What makes it hard" were IN) — control rewrote the rest
- §2 intro + ALL 9 card bodies + closing — control rewrote everything ("…the email that follows the order are never written by three different agencies." vs walkthrough "…the email that brings the shopper back are never working against each other.")
- §3 intro + ALL 3 card bodies
- §4 intro + BOTH group bodies + closing ("can actually do" vs "can actually deliver")
- §5 step bodies 01–06 — ALL rewritten in control
- §6 card bodies 1–2 + closing — rewritten (card 3 body IN)
- §7 intro + ALL case CHALLENGE/STRATEGY/RESULT bodies
- CTA lead — variant: "We will come back with what we would do first, and what it would cost." → control: "We will come back with an honest read on what is fixable first — and what is not worth doing at all." (no tail either way)
- Footer intro — variant: "grow with SEO, PPC, development, retention, creative and marketplace expertise" → control is the LONG version (shared Footer already carries it; unchanged)
- Header CTA — walkthrough https://calendly.com/dazzlecommerce/strategy-call is the usual false claim; control is /30min (shared Header unchanged)
- Hero image file — walkthrough /2025/11/london-skyline-hero-1024x576.webp (City/Gherkin skyline) → control /2026/10/ldn-hero-london-skyline.jpg (Shard across a park)
- Tower Bridge file — walkthrough /2025/11/london-tower-bridge-1024x576.webp → control /2026/10/ldn-market-tower-bridge.jpg (dusk deck view through the arch)
- §3 link slugs — walkthrough guessed bare /shopify/ form → control uses /shopify-agency/, /woocommerce-agency/, /bigcommerce-agency/, /adobe-commerce-agency/, /wix-agency/, /squarespace-agency/
- §2 card 09 href — control /marketplace-management-marketing/ (not bare /marketplace-management/)
- Case alts — walkthrough described team scenes (paid-media specialists / SEO team / marketplace team); the actual live photos are kitchen / retail checkout / headphones (alts kept verbatim, clone matches viewed scenes)
- Walkthrough IN (correct): hero bullet 1, §1 bullets 1 + 4 + hard-2, §5 intro, §5 UK link, §5 closing, §6 intro, §6 card 3, all 8 FAQ answers

## Gaps / notes

- Created images are matching stand-ins, not pixel-identical to live photos.
- Pill/card icons are closest Font Awesome equivalents, not live's hand-drawn SVGs.
- FAQ questions render as `<button><span>` vs live H3 (shared FaqAccordion).
- Shared-header 1024px overflow is a known pre-existing issue on all pages (flagged to Alif, fix only if he asks).
- The brief's "12 images" count is wrong for this page: 11 unique images exist on live (hero + 10 content). 11/11 generated and verified.
- No table anywhere on the page (live 0× `<table>`).
- Live has NO `og:updated_time` on this page; metadata omits `modifiedTime`.
