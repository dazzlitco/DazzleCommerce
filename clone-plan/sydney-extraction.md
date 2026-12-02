# Sydney — /ecommerce-agency-sydney/ — Extraction Note (Batch 4 page 05)

## Source
- Live HTML: `~/workspace/sydney/live-syd.html` (page id 2228, fetched 2026-12-02)
- Live CSS: `~/workspace/sydney/post-2228.css`
- FAQ JSON-LD: `~/workspace/sydney/faq-jsonld.json`
- Walkthrough report: `~/workspace/sydney/walkthrough-report.md`
- Verdict script: `~/workspace/sydney/verdict.py` — greps the WALKTHROUGH's own full sentences
  (H2s + card titles first, entity-aware, punctuation-flexible) against the raw served HTML.
- Verify script: `~/workspace/sydney/verify.py` (copy audit vs text-dump.txt, FAQ vs JSON-LD,
  links vs live HTML main, Playwright measurements @390/@1440/@1024).

## Variant verdict: 57th WHOLESALE
- verdict.py raw: **52 IN / 46 OUT of 98** (1 OUT = link-split spacing artifact, S6 closing
  "cost." with a space before the period in tag-stripped text).
- All 11 walkthrough image URLs are OUT (0× in control). 40 distinct main links in control,
  0 `/services/` links. Header CTA /30min 1× in control; /strategy-call 0×.
- Walkthrough-vs-control differences (all proven against control):
  1. Hero: walkthrough said NO separate intro paragraph + 5 bullets. Control HAS a separate
     intro paragraph ("eCommerce website design Sydney brands can actually sell from, then the
     marketing that makes it pay — your own storefront first, then Amazon.com.au, eBay and the
     marketplace layer around it. Sydney holds the largest share of national online demand and
     sits closest to the warehousing corridor the rest of the country ships from.") + 4 checks.
  2. Hero image: walkthrough /2025/11/au-hero.jpg (0×). Control /2026/09/au-hero.jpg.
  3. Header CTA: walkthrough domain was `dazzle-commerce` (wrong). Control `dazzlecommerce/30min`.
  4. §1: walkthrough showed NO pill. Control HAS the "Market opportunity" pill.
  5. §1 skyline: walkthrough /2025/11/au-market.webp (0×). Control /2026/09/au-market.webp
     (Sydney Opera House from the water).
  6. §1 stat pairing "80%+ Mobile sessions / Of national online spend" is verbatim in control
     HTML — built as control says (the walkthrough's "mismatched" flag was wrong).
  7. §2: walkthrough claimed intro tail = closing line (same sentence in both places). Control:
     intro tail is "…On this page they are the Sydney view; follow any card for the full method."
     Closing line is "Every service is delivered by the same team that owns your number, so
     nothing falls between store, ads and lifecycle." (NOT "advertising and fulfilment").
  8. §2 card 07 body tail truncated in walkthrough ("theme and template bui…") — full body from
     control, including "Shopify development is the bulk of what Sydney brands come to us for."
  9. §2 card hrefs: walkthrough claimed /services/ pages. Control: bare slugs (01 /ecommerce-management/,
     02 /ecommerce-marketing/, 03 /ecommerce-seo/, 04 /ecommerce-ppc/, 05 /conversion-rate-optimization/,
     06 /email-retention-marketing/, 07 /ecommerce-development/, 08 /ecommerce-creative-content/,
     09 /marketplace-management-marketing/).
  10. §3 images: walkthrough /2025/11/au-store.webp, au-marketplace.webp, au-growth.webp (all 0×).
      Control: /2026/09/au-channel-dtc.jpg, au-channel-marketplace.jpg, au-channel-growth.jpg.
  11. §4 images: walkthrough /2025/11/au-delivery.webp (van), au-returns.webp (parcel) (both 0×).
      Control: /2026/09/au-shipping-1.jpg (B&W photo, driver loading labelled boxes into open van),
      au-shipping-2.jpg (FRAGILE-labelled box at a grey front door, brick walls).
  12. §4 closing: walkthrough "can actually deliver". Control "can actually do" (matching London).
  13. §5 closing: walkthrough "so the work is never left waiting on a handover in month two."
      Control "You get the same senior team through all six steps — no handover to a junior pod
      after the pitch." §5 step 06 embeds Australia/Melbourne/Brisbane links INSIDE its body.
  14. §6 image: walkthrough /2025/11/au-team.webp (0×). Control /2026/09/au-why-team.jpg.
      §6 header is SPLIT-LEFT per live CSS (H2 widget 0d23726 `text-align:start`, 52%/43% split).
  15. §7 case images: walkthrough /2025/11/au-kitchenary.webp, au-nutriblend.webp, au-vacuum.webp
      (all 0×). Control: /2026/08/cases-Kitchenary.webp, cases-Nutriblend.webp, cases-VAC-Vacuums.webp.
      Case 3 CHALLENGE in control is "Listings competing against the brand's own resellers"
      (possessive WITH apostrophe — Sydney does NOT have Melbourne's "the brand own resellers" slip).
      All three case titles linked (Kitchenary /kitchenary-home-kitchen-shopify-usa/, NutriBlend
      /nutriblend-supplements-retention-uk/, Vac & Vacuums /vac-vacuums-amazon-marketplace-europe/).
      Case subtitles WITHOUT countries. Case bodies differ from London/Brisbane/Melbourne.
  16. §8 FAQ: walkthrough 15/16 IN — only A1 rewritten in control ("Zone and weight-based
      thresholds rather than one national rule. Same-day inside the metro, honest transit windows
      for Perth and the regions. A flat national free-shipping offer is the most common margin leak
      we find on Sydney stores."). FAQ inline links: Q2 marketplace management →
      /marketplace-management-marketing/, Q4 Amazon → /amazon-agency/ + eBay → /ebay-store-management/,
      Q5 platform page → /platforms/, Q7 pricing page → /pricing/.
  17. CTA lead: walkthrough "…an honest read on where the growth is and what it would take to get it."
      Control "…an honest read on what is fixable first — and what is not worth doing at all."
      (NO tail.) CTA buttons → /contact/ + /pricing/ (verified).
  18. Footer intro: walkthrough variant form ("grow profitably across platforms, marketplaces, and
      global markets") 0×. Control is the LONG version (1×).
  19. §3 link "All marketplaces" → /marketplace-management-marketing/ (walkthrough trap
      /marketplace-management/ 0× in control).

## Suspect claims re-proved against control
- Header CTA: /30min 1×, /strategy-call 0× — walkthrough's `dazzle-commerce` domain WRONG.
- §1 pill EXISTS in control (walkthrough "NO pill" false — same trap as London/Melbourne).
- Hero HAS a separate intro paragraph (walkthrough "NO intro" false).
- §2 intro tail ≠ closing line (walkthrough's "same sentence" claim false).
- §4 closing "can actually do" (walkthrough "deliver" false).
- §5 closing is the "same senior team" sentence (walkthrough's "month two" version false).
- CTA lead is the "fixable first" sentence (walkthrough's "where the growth is" false).
- Footer intro is the LONG version (walkthrough variant false).
- 0 `<table>`; no `og:updated_time`.

## Page facts (control)
- Route: `app/ecommerce-agency-sydney/page.tsx` (Melbourne template, `.mel-*` → `.syd-*`).
- CSS: `.syd-*` block in `app/globals.css` (Melbourne block renamed 1:1; hero img
  `width:100%; height:auto;` — no aspect-ratio on live).
- 10 blocks: hero + Market Opportunity, What We Run, Channels, Delivery Experience,
  How We Work, Why Us, Results, FAQs, CTA.
- Hero: pill "Sydney & NSW", H1 "eCommerce Website Design Sydney, Built to Sell" 53px,
  buttons → /contact/ + /pricing/, stats 5 Metro markets / 9 Service lines / 10 Industry practices.
- §2: 9 cards, all titles linked, distinct bare slugs (08 → /ecommerce-creative-content/,
  09 → /marketplace-management-marketing/).
- §3: 3 cards; platform links Shopify /shopify-agency/, WooCommerce /woocommerce-agency/,
  BigCommerce /bigcommerce-agency/, Adobe /adobe-commerce-agency/, Wix /wix-agency/,
  Squarespace /squarespace-agency/; Amazon /amazon-agency/, eBay /ebay-store-management/,
  Etsy /etsy-shop-management/, TikTok /tiktok-shop-agency/, All marketplaces
  /marketplace-management-marketing/; acquisition SEO /ecommerce-seo/, PPC /ecommerce-ppc/,
  CRO /conversion-rate-optimization/, Email & retention /email-retention-marketing/.
- §6: split LEFT header per live CSS; image /2026/09/au-why-team.jpg.
- §7: all three case titles LINKED (navy rule); labels MARKET CHALLENGE / STRATEGY / SERVICES / RESULT.
- Icon tiles SOLID (15 framed, 0 stacked in post-2228.css).
- Metadata title "eCommerce Website Design Sydney | eCommerce Agency | Dazzle";
  meta description: "eCommerce website design and Shopify development for Sydney brands, plus SEO,
  marketplace growth and same-day metro delivery done properly."
- Live image alts kept verbatim where wrong (case alts describe team scenes; actual photos are
  kitchen / retail checkout / headphones on yellow — clone matches viewed scenes).

## Images (11, all syd-*.webp, 1920×1280, in public/images/)
- syd-hero.webp — man with glasses packing small boxes at wooden desk, laptop, black high-top
  sneaker on boxes (live /2026/09/au-hero.jpg)
- syd-skyline.webp — Sydney Opera House from the water (live /2026/09/au-market.webp)
- syd-channel-store.webp — woman packing black high-top sneakers, monitor with "Sale" sneakers
  (live /2026/09/au-channel-dtc.jpg)
- syd-channel-market.webp — warehouse storeroom, shelves packed with small labelled boxes, bright
  window (live /2026/09/au-channel-marketplace.jpg)
- syd-channel-acq.webp — tablet on wooden table showing Google Analytics dashboard (Dutch UI, line
  chart, 12.325 sessions) (live /2026/09/au-channel-growth.jpg)
- syd-delivery-promise.webp — B&W photo, driver loading labelled boxes into open van
  (live /2026/09/au-shipping-1.jpg)
- syd-delivery-experience.webp — FRAGILE-labelled box at a grey front door, brick walls
  (live /2026/09/au-shipping-2.jpg)
- syd-whyus.webp — three suited business people around a table, laptop, red pen
  (live /2026/09/au-why-team.jpg)
- syd-case-kitchenary.webp — bright white kitchen, red cookware (live /2026/08/cases-Kitchenary.webp)
- syd-case-nutriblend.webp — retail checkout, bearded man + curly-haired woman paying by phone
  (live /2026/08/cases-Nutriblend.webp)
- syd-case-vac.webp — black headphones on yellow (live /2026/08/cases-VAC-Vacuums.webp)

## Verification (verify.py, localhost:4174)
- Build: exit 0.
- Copy: 194/194 live sentences IN built main text.
- FAQ: 8/8 verbatim vs JSON-LD.
- Links: live 40 distinct, missing 0, extra-internal 0, external 0.
- Literal \u2014 / \u2019 in built HTML: 0 / 0.
- H1: 53px left @1440 (40px @1024, 32px @390). H2s: 44px @1440 (36px @1024, 30px @390);
  7 centered, §6 left.
- Pills: offset 0 except hero + §6 left by design.
- Images: 11/11 naturalWidth.
- FAQ width: 806 @1440 / 859 @1024 / 342 @390.
- Overflow: 0 @1440, 0 @390; 245px @1024 — header-only, 0 `<main>` elements overflow
  (known shared-header issue).
- Build carries 0 walkthrough-only strings (checked: "within same-day reach…", "can actually
  deliver", "where the growth is…", "2025/11/au-hero", "advertising and fulfilment", "cannot keep",
  "dazzle-commerce/30min", "grow profitably across platforms").
- Screenshots: shot-hero.png, shot-whyus.png (actually §6 How We Work — selector off by one),
  shot-cases.png (actually §7 Why Us split-left), shot-results.png (Results), shot-faq.png.
  Hero, Why Us split-left, and Results all render correctly; the sticky shared header covers
  section headings in element screenshots only (screenshot artifact, not a page defect).
