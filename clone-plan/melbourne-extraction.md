# Melbourne eCommerce Agency — extraction (Batch 4 page 04)

- **Live URL:** https://dazzlecommerce.com/ecommerce-agency-melbourne/
- **Page id:** 2230 · **Live HTML:** `~/workspace/melbourne/live-mel.html` (426,320 bytes, fetched 2026-12-02) · **LiteSpeed CSS:** `~/workspace/melbourne/post-2230.css` (255,387 bytes) · **FAQ JSON-LD:** `~/workspace/melbourne/faq-jsonld.json`
- **Title:** eCommerce Website Design Melbourne | Dazzle Commerce
- **Meta description:** eCommerce website design, build and SEO for Melbourne and Victorian brands. Shopify and BigCommerce builds, same-day metro delivery, marketplace growth.
- **No `og:updated_time`** on live — metadata omits modifiedTime.
- **Variant: 56th WHOLESALE** (verdict.py raw 24 IN / 45 OUT of 69; 3 OUTs are image-URL attribute artifacts — hero/skyline/channel-store files ARE in control — so true 27 IN / 42 OUT). Clone uses control copy throughout.

## Walkthrough-vs-control differences (control built in)

- Hero intro rewritten (control: "…your own storefront first, then Amazon.com.au, eBay and the marketplace layer around it. Victoria packs more buyers into a short radius than anywhere else in the country, which makes the delivery promise easier to win and the build quality harder to hide.").
- §1 intro rewritten (control: "…and where the design and apparel talent sits. That cuts two ways: the standard for how a store looks and behaves is higher here, and the competition for the same shopper is tighter. A build that would pass in a thinner market gets found out in this one."). **§1 pill "Market opportunity" EXISTS in control** (walkthrough showed none).
- §2 intro tail "each with a specialist page behind it. Here they are framed for Melbourne; open any card for the full method."; ALL 9 card bodies rewritten (card 06 differs by one word: control "not a goal", walkthrough "not the goal"); closing "…the gaps between three suppliers" (walkthrough "between them").
- §3 intro rewritten ("Coordinated, they reinforce each other; left alone, they bid against themselves.") + all 3 card bodies rewritten.
- §4 intro rewritten (Dandenong South / west-side warehousing corridors); PROMISE body adds "A reliable four-day promise converts better than a two-day one that misses once in three."; EXPERIENCE body "…and they predict the second order better than most campaigns do."; closing "…the website never promises something the warehouse cannot deliver" (walkthrough "cannot keep").
- §5 steps 01/02/03/04/06 rewritten (step 03: "quickest margin recovery" singular; step 06 embeds the Australia/Sydney/Brisbane links INSIDE the step body); step 05 matches; closing "…no quiet handover to a junior pod in month two" (walkthrough "once the contract is signed").
- §6 card 1 body "…one person accountable for the number." (walkthrough "for the result"); card 2 body "…not as operational housekeeping." (walkthrough "afterthoughts"); card 3 matches; closing "Want to compare us properly? Read the case studies and what engagements cost." — walkthrough's "compare" wording was right, but the live CSS proves the split-left header.
- §7 case CHALLENGE/STRATEGY/RESULT bodies mostly rewritten (case 1 RESULT "…what the carrier could really do."; case 2 RESULT "…paid media stopped carrying growth on its own."; case 3 CHALLENGE "…on one core model." not "the hero model"; case 3 RESULT "…dropped inside a quarter.").
- FAQ answers: ALL 8 match control verbatim (walkthrough FAQ was accurate).
- CTA lead rewritten (control: "…You will get an honest read on what is worth fixing first — and what is not worth doing at all." — NO "whether or not you hire us" tail).
- Header CTA: walkthrough claimed calendly.com/dazzlecommerce/discovery-call — **0× in control**; control is /30min (1×). The 3× `strategy-call` hits are footer /book-a-strategy-call/ links.
- Footer intro: walkthrough's variant ("grow through strategy, creative, technology and performance marketing") **0×**; control is the LONG version (1×).
- **Image files: the walkthrough's URLs were wrong for 9 of 11.** Control files are all /2026/09/ except skyline (/2026/10/) and cases (/2026/08/): hero /2026/09/au-hero.jpg (walkthrough said /2026/10/), channel-store /2026/09/au-channel-dtc-1024x682.jpg (walkthrough said /2026/10/au-channel-storefront — 0× in control, same file as London/Brisbane), channel-market /2026/09/au-channel-marketplace-1024x731.jpg, channel-acq /2026/09/au-channel-growth-1024x682.jpg, delivery /2026/09/au-shipping-1-1024x731.jpg + /2026/09/au-shipping-2-1024x682.jpg, why-us /2026/09/au-why-team-1024x576.jpg, skyline /2026/10/melbourne-skyline-yarra-1024x683.webp (walkthrough right), cases /2026/08/cases-Kitchenary.webp, /2026/08/cases-Nutriblend.webp, /2026/08/cases-VAC-Vacuums.webp (walkthrough right).
- **0 `<table>`** on live. No form in main. Stray word "desktop" at the very bottom of live (not cloned — footer artifact, same as other pages).

## Structure (10 blocks, same Locations shape as London/Brisbane)

1. Hero — pill "Melbourne & VIC" (fa-arrow-trend-up icon-list chip), H1 "eCommerce Website Design Melbourne, Built for Growth" 53px left, lead paragraph, 4 check bullets, buttons "Book a Melbourne growth call" → /contact/ + "See pricing" → /pricing/, stats 5 Metro markets / 9 Service lines / 10 Industry practices, hero image = person packing orders at a desk.
2. Market Opportunity — pill "Market opportunity" (globe SVG), H2 "A compact metro with national reach", two H3 groups 5+5 bullets, skyline image, 4 stat cards (5 Victoria metro share — NO % / 80%+ Mobile sessions "Of national online spend" / 3-4 Channels per brand / Nov-Dec Peak trading).
3. What We Run — pill "What we run" (layers SVG), H2 "eCommerce Web Design Melbourne, SEO and Shopify Development", 9 numbered cards ALL linked to distinct bare slugs (08 → /ecommerce-creative-content/, 09 → /marketplace-management-marketing/), closing line.
4. Channels — pill "Channels" (compass SVG), H2 "Where Melbourne brands win revenue", 3 cards (storefront / marketplaces / acquisition) with images + link rows (platforms → /<platform>-agency/, Amazon /amazon-agency/, eBay /ebay-store-management/, Etsy /etsy-shop-management/, TikTok /tiktok-shop-agency/, All marketplaces /marketplace-management-marketing/).
5. Delivery Experience — pill "Delivery experience" (fa-truck-fast), H2 "Same-day across Melbourne, honest windows beyond", THE PROMISE + THE EXPERIENCE groups with images, 4 bullets each, link rows (eCommerce management /ecommerce-management/, CRO /conversion-rate-optimization/, Email & retention /email-retention-marketing/, Creative & content /ecommerce-creative-content/), closing line.
6. How We Work — pill "How we work" (fa-diagram-project), H2 "Our growth framework", 6 steps (Understand/Audit/Strategize/Execute/Optimize/Scale); step 06 embeds links "national picture sits on our Australia page" → /ecommerce-agency-australia/, "Sydney" → /ecommerce-agency-sydney/, "Brisbane" → /ecommerce-agency-brisbane/; closing "The senior people in the pitch are the senior people on the account. There is no quiet handover to a junior pod in month two."
7. Why Us — pill "Why us" (award SVG), H2 "Why Melbourne brands choose Dazzle Commerce", **split LEFT header per live CSS** (text column 52%, image right 43%, H2 text-align:start, header align-items:flex-start, gap 16px, padding-bottom 46px — same as London §6 / Brisbane §6), 3 cards (One accountable team / Delivery treated as strategy / Margin-first reporting) with SOLID icon tiles (fa-diagram-project / fa-truck-fast / fa-chart-line), closing links "the case studies" → /case-studies/ + "what engagements cost" → /pricing/.
8. Results — pill "Results" (chart SVG), H2 "What this looks like in practice", 3 cases, labels MARKET CHALLENGE / STRATEGY / SERVICES / RESULT, **ALL THREE case titles linked** (navy rule): Kitchenary /kitchenary-home-kitchen-shopify-usa/, NutriBlend /nutriblend-supplements-retention-uk/, Vac & Vacuums /vac-vacuums-amazon-marketplace-europe/; case 3 keeps live's "the brand own resellers" slip verbatim; buttons "Read the full case studies" → /case-studies/ + "See the portfolio" → /portfolio/.
9. FAQs — pill "FAQs" (fa-circle-question), H2 "Questions Melbourne brands ask us", 8 Q&A from JSON-LD; inline links: Q2 "marketplace management" → /marketplace-management-marketing/, Q4 "Amazon" → /amazon-agency/ + "eBay" → /ebay-store-management/, Q5 "platform page" → /platforms/, Q7 "pricing page" → /pricing/.
10. CTA — gradient panel, H2 "Ready to grow your Melbourne brand properly?", lead ending "…what is worth fixing first — and what is not worth doing at all.", buttons "Book a Melbourne growth call" → /contact/ + "See pricing and packages" → /pricing/.

## Live CSS facts (post-2230.css)

- H1 53px/800/1.1/-1.8px, text-align:start (steps 40/32). Section H2s 44px/800/1.15/-1px (steps 36/30); §6 H2 text-align:start; CTA H2 44px #FFF center.
- Hero image widget has NO aspect-ratio (img width:100%, radius 20, shadow 0 18px 44px -12px) — clone hero img `width:100%; height:auto;` like Brisbane.
- §1 stat values 44px/800/1em/-1.4px blue; labels 15px/700 DM Sans #1B2437.
- Channel/delivery/case images: width:100%, radius 12, NO aspect-ratio on live (clone crops 16/10 like Brisbane). Market/why-us images: radius 18, shadow 0 16px 40px -14px.
- Icon tiles: 15 framed widgets, 0 stacked in main — framed rule = solid blue #0B5BF4 bg with pale #EFF4FD icon → **SOLID tiles**. §2 card icons: 01 e-fas-store, 02 e-fas-bullhorn, 03 fa-magnifying-glass, 04 fa-rectangle-ad, 05 fa-arrow-up-right-dots, 06 e-fas-envelope-open-text, 07 e-fas-code, 08 e-fas-palette, 09 fa-shop (same as London/Brisbane). Hero stat icons: globe / store / chart-column. §6 card icons: fa-diagram-project / fa-truck-fast / fa-chart-line.
- Pill SVGs identical to London's for §1 (globe), §2 (layers), §3 (compass), §7 (chart) → same FA mappings; §4 fa-truck-fast, §5 fa-diagram-project, FAQ fa-circle-question are FA classes on live; hero fa-arrow-trend-up is an FA class on live.
- §6 split: row justify-content:space-between, align-items:center, gap 48px, margin-bottom 40px; text column --width:52%; image column --width:43%.
- CTA panel: linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%).
- FAQ accordion: title 17px, padding 22px 26px, radius 16px, border #E6EBF3, white bg; FAQ width per live dz-site-fixes-inline-css = 70%/max-880px centered (same as all Services/platform pages — verified by measurement).
- Case metric values 26px/800 green #0D9668; case labels 11.5px/800 DM Sans #0B5BF4, letter-spacing 1.1px.

## Images (11 created, 1920×1280 webp, `public/images/mel-*.webp`)

| file | live file | scene (VIEWED — alts kept verbatim) |
|---|---|---|
| mel-hero.webp | /2026/09/au-hero.jpg | Man with glasses packing boxes at desk, laptop, black high-top sneaker, shoe Sale poster. Alt: "Business owner packing online orders at a desk with a laptop" |
| mel-skyline.webp | /2026/10/melbourne-skyline-yarra-1024x683.webp | Melbourne skyline + Yarra River, bridge foreground, clear day. Alt: "Melbourne skyline and Yarra River on a clear day" |
| mel-channel-store.webp | /2026/09/au-channel-dtc-1024x682.jpg | Woman packing black high-top sneakers at desk. Alt: "Business owner packing footwear for an online order" |
| mel-channel-market.webp | /2026/09/au-channel-marketplace-1024x731.jpg | Storage shelves full of boxes by a window. Alt: "Storage shelves full of boxes ready for marketplace fulfilment" |
| mel-channel-acq.webp | /2026/09/au-channel-growth-1024x682.jpg | Tablet showing analytics dashboard with rising chart. Alt: "Tablet showing an eCommerce web analytics dashboard" |
| mel-delivery-promise.webp | /2026/09/au-shipping-1-1024x731.jpg | B&W: driver arranging parcels inside delivery van. Alt: "Driver arranging parcels inside a delivery van" |
| mel-delivery-experience.webp | /2026/09/au-shipping-2-1024x682.jpg | Cardboard box marked FRAGILE at a doorway. Alt: "Parcel left at a doorway marked fragile" |
| mel-whyus.webp | /2026/09/au-why-team-1024x576.jpg | Business team meeting in modern office. Alt: "Business team meeting in a modern office" |
| mel-case-kitchenary.webp | /2026/08/cases-Kitchenary.webp | Bright modern kitchen, red pots/pans. Alt (WRONG on live): "Dazzle Commerce paid media specialists reviewing campaign performance" — kept verbatim |
| mel-case-nutriblend.webp | /2026/08/cases-Nutriblend.webp | Retail checkout, man at counter, woman paying by phone. Alt (WRONG on live): "Dazzle Commerce SEO team working through category page structure" — kept verbatim |
| mel-case-vac.webp | /2026/08/cases-VAC-Vacuums.webp | Black headphones on yellow background. Alt (WRONG on live): "Dazzle Commerce marketplace team reviewing Amazon account performance" — kept verbatim |

No generations blocked. No sidecar files left. Created images are matching stand-ins, not pixel-identical.

## Clone files

- Route: `app/ecommerce-agency-melbourne/page.tsx`
- CSS: `.mel-*` block in `app/globals.css` before `/* Footer */` (Brisbane's `.bri-*` block renamed 1:1 — all values proven identical on live).
- Working dir: `~/workspace/melbourne/` (live-mel.html, post-2230.css, faq-jsonld.json, text-dump.txt, verdict.py, verify.py, measure.py).
