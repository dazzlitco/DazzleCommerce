# India — eCommerce Agency India — extraction note

Route: `app/ecommerce-agency-india/page.tsx` (new, ~1,150 lines). Live page id 2249.
Title: "eCommerce Marketing Agency India | Dazzle Commerce". Canonical
https://dazzlecommerce.com/ecommerce-agency-india/. dateModified 2026-10-10
(JSON-LD); no og:updated_time, so metadata omits modifiedTime (same as London).
0 `<table>` in control. Header CTA /30min (1x in control); footer intro LONG
version (1x raw HTML). Shared Header/Footer unchanged.

## Structure — 17 blocks (hero + 15 sections + CTA)
1. Hero: pill "India" (fa-arrow-trend-up), H1 "eCommerce Marketing Agency
   India for D2C Brands and Marketplace Sellers" 53px, control intro, 4 hero
   bullets, buttons → /contact/ + /pricing/, stats 2 Markets in reach /
   9 Service lines / 10 Industry practices, hero = Mumbai skyline panorama
   (live file in-market-mumbai-skyline.jpg, 1024x434, ~2.36:1 — clone hero
   cropped to 1920x814, rendered at natural ratio, NO aspect-ratio).
2. Market Opportunity: pill, H2 "A vast market where the margin leak is
   returns, not traffic", control intro, 2 H3 groups (5+5 bullets), Mumbai
   cityscape image, 4 stat cards 39.2% / 58% / 66% / 21% with sub-labels.
3. What We Run: 9 numbered cards, ALL titles linked, DISTINCT bare slugs
   (01 /ecommerce-management/, 02 /ecommerce-marketing/, 03 /ecommerce-seo/,
   04 /ecommerce-ppc/, 05 /conversion-rate-optimization/,
   06 /email-retention-marketing/, 07 /ecommerce-development/,
   08 /ecommerce-creative-content/, 09 /marketplace-management-marketing/).
   4-col grid (2-col ≤1024, 1-col ≤767). Numbers are small 13px DM Sans.
4. Buying Journey: 7 H4 flow chips (Discover → Repeat) + 3 sub-cards
   [IMG, H4 eyebrow, H3, P]: DISCOVER / RESEARCH & COMPARE / DELIVERY & REPEAT.
5. Channels: 3 cards [IMG, H3, P, link rows]. Storefront: 6 platform links
   /shopify-agency/ etc. Marketplaces: Amazon.in → /amazon-agency/;
   Flipkart, Meesho, Myntra, Nykaa, All marketplaces → ALL
   /marketplace-management-marketing/. Acquisition: SEO /ecommerce-seo/,
   PPC /ecommerce-ppc/, CRO /conversion-rate-optimization/,
   Email & retention /email-retention-marketing/.
6. Cross-Border Commerce: 4 cards [IMG, H4, H3, P, bullets?, links?],
   2-col grid. INDIA INTO EXPORT MARKETS (4 bullets; links Dubai
   /ecommerce-agency-dubai/ + International expansion
   /international-ecommerce-expansion/). GLOBAL INTO INDIA (4 bullets; links
   eCommerce management /ecommerce-management/ + Amazon /amazon-agency/).
   LOGISTICS (no bullets/links). RETURNS ECONOMICS (no bullets/links).
   Closing GST sentence after the grid.
7. Language: 2 cards [IMG, H4, H3, P, bullets, links?], 2-col grid.
   WHEN IT MATTERS (3 bullets, no links). HOW WE BUILD IT (4 bullets; links
   Development /ecommerce-development/ + SEO /ecommerce-seo/). Closing line
   "If a second language is not commercially justified…".
8. Acquisition: flow chips Demand/Traffic/Customer/Revenue + 3 cards
   [IMG, H3(link), P]: Earned demand → /ecommerce-seo/, Paid demand →
   /ecommerce-ppc/, Creative that carries the message →
   /ecommerce-creative-content/.
9. Conversion and Retention: flow chips Acquire/Convert/Retain/Grow + 3 cards
   [IMG, H3(link), P]: Conversion → /conversion-rate-optimization/,
   Retention → /email-retention-marketing/, Lifetime value →
   /ecommerce-management/.
10. Industries: 10 cards [IMG, H3(link), one-line body], 5-col grid
    (3-col ≤1024, 2-col ≤767), titles linked to /<industry>-ecommerce-agency/
    slugs. Closing "Not listed? … see all" + link → /industries/.
11. Market Expansion: 2 cards [IMG, H4, H3, P, bullets, links], 2-col grid.
    INBOUND (3 bullets; links Marketplace management
    /marketplace-management-marketing/ + eCommerce management
    /ecommerce-management/). OUTBOUND (3 bullets; 5 links: Dubai
    /ecommerce-agency-dubai/, UK /ecommerce-agency-uk/, USA
    /ecommerce-agency-usa/, Expansion /international-ecommerce-expansion/,
    All markets we serve /locations-we-serve/).
12. How We Work: 6 steps 01 Understand / 02 Audit / 03 Strategize /
    04 Execute / 05 Optimize / 06 Scale (3-col grid) + closing
    "You get the same senior team…".
13. Why Us: split header LEFT-aligned per live CSS (52% text + 43% image);
    3 cards (One accountable team / Margin-first reporting /
    Returns and export depth, each 3 bullets) + closing with TWO links
    (case studies /case-studies/ + pricing /pricing/).
14. Results: intro says none of the three cases is an Indian brand; 3 cases
    WITH images, ALL THREE titles linked (navy rule), labels
    MARKET CHALLENGE / STRATEGY / SERVICES / RESULT; stats Kitchenary
    +38%/-21%/+12%, NutriBlend +29%/-34%/+18%, Vac +44%/-17%/+26%;
    links "Read the full case studies" → /case-studies/ + "See the
    portfolio" → /portfolio/.
15. Market Insights: 3 cards [IMG, H4 eyebrow, H3(link), P] — ALL THREE
    card titles link to /blog/ (not individual post slugs);
    link "Read the blog" → /blog/.
16. FAQs: 8 Q+A from JSON-LD (~/workspace/india/faq-jsonld.json).
    In-text links: Q4 eCommerce management /ecommerce-management/ +
    marketplace management /marketplace-management-marketing/;
    Q5 "platform page" → /platforms/; Q7 "pricing page" → /pricing/.
17. CTA: H2 "Ready to grow properly in India?" (no pill), lead "Tell us what
    you sell, which channels you run and what your RTO rate looks like. We
    will come back with an honest read on what is fixable first — and what
    is not worth doing at all." — NO tail; gradient panel; buttons
    "Book an India growth call" → /contact/ + "See pricing and packages"
    → /pricing/.

## Verification (local, Playwright + verify.py)
- Build: exit 0. No literal \u2014 / \u2019 in built HTML.
- Copy audit: 332/332 live main strings in built (verify.py).
- Links main: live 74 vs built 74, exact; 0 external in main.
- FAQ: 8/8 verbatim vs JSON-LD.
- H1 53px left; 16 H2s 44px — 15 center offset 0, §12 Why Us left
  (offset -276, live CSS text-align:start on H2 id 0ffc348).
- Pills: 14 centered offset 0 (hero "India" + §12 "Why us" left, as live).
- Images: 39/39 naturalWidth>0. FAQ width 806 @1440 / 859 @1024 / 342 @390.
- Overflow 0 @1440 and 0 @390. Sections: 17.

## CSS (.ind-* block in app/globals.css, before /* Footer */)
Mirrors London's .lon-* rules exactly (same Locations family): section
100px (72/56), H2 44px (36/30), hero 86/90 #F7F9FC, H1 53px (40/32),
hero-img natural ratio (no aspect-ratio), hero stats = 2-col GRID
(1fr 1fr) with bordered cards + min-width: 0 (a flex-row version caused
52px overflow @390 — the grid + min-width: 0 fix, same as London),
service grid 4-col (2/1), market split 52/43 + 4 stat cards, channel/
journey/cross/lang/acq/conv/exp/insight cards padding 26px 24px gap 9px,
industry grid 5-col (3-col ≤1024, 2-col ≤767) with 15.5px navy titles,
case cards 18px 18px 28px with navy linked titles, FAQ 70%/880px with
rotateIcon, CTA gradient panel with white H2 + #CFE0FE lead.
Icon tiles SOLID blue #0B5BF4 / pale #EFF4FD (15 elementor-view-framed
widgets in post-2249.css, 0 stacked). Flow rows: centered flex,
column-gap 30px, row-gap 16px, padding 0 24px; chips = white pills
(DM Sans 15px/700 #091325) with blue fa-arrow-right separators.
Journey/cross/acq/conv H3 = 17.5px/800 navy (CSS-proven); industry H3 =
15.5px/800 navy, link color navy. Link rows = DM Sans 13.5px #1B2437
(15px ≤1024), hover blue.

## Variant (agent verdict.py: 52/65 IN, 13 OUT after correction)
NARROW variant (same shape as Shopify 38/47): the variant rewrote the
INTRO paragraph of 11 sections (hero, §1, §2, §3, §5, §6, §7, §8, §9,
§10, §13) while bodies, bullets, stats, FAQ, CTA and links match control.
Parent to classify/number. Walkthrough-vs-control OUT strings (all
variant intros, NOT built): hero intro (variant: "We are an eCommerce
digital marketing agency in India running management and marketing for
Indian brands — D2C stores, marketplace sellers and global brands
entering India. We plan for COD and RTO, festive peaks, Tier 2 and Tier 3
demand and a shopper who expects UPI and delivery they can trust.");
§1 intro (variant: "Indian online retail reached roughly US$80 billion in
FY26, up 21% year on year, and D2C order volumes passed 1 billion…");
§2 intro (variant: "Nine service lines, each with a specialist page behind
it. On this page they are the Indian view; follow the link for the full
service."); §3 intro (variant: "Indian shoppers choose a payment method
almost as carefully as they choose the product…"); §5 intro (variant:
"Export is the clearest growth lever available to an established Indian
D2C brand, and India is one of the most attractive markets a global brand
can enter…"); §6 intro (variant: "Not every Indian business needs a
multilingual storefront. Whether you do depends on your category, where
your orders come from…"); §7 intro (variant: "India has no shortage of
traffic. What it has is a shopper trained by a decade of festive
discounting to wait for a sale…"); §8 intro (variant: "Repeat rate is
where Indian D2C economics are decided. A brand still under 20% repeat
purchase at nine months is buying every order twice…"); §9 intro
(variant: "Category economics differ more than channel tactics do, and
India’s growth is uneven: health and pharma grew 48% year on year and
beauty 41%…"); §10 intro (variant: "Once the Indian base is working, the
next market should be chosen on landed cost and channel fit — not on how
familiar it feels…"); §13 intro (variant: "Three engagements from our
wider book. None of them is an Indian brand, so read them for the
constraints they solved — shipping thresholds, subscription churn and
marketplace price control…"). Footer intro variant ("grow profitably —
across the store, marketplaces, paid media, email and retention") 0x in
raw control; LONG version 1x. All other walkthrough claims verified IN
(except the §2/§5/§6/§7/§8/§10/§12/§14 link hrefs the walkthrough never
verified — all taken from control, listed above).

## Images (39, all generated, public/images/ind-*.webp)
Hero: ind-hero.webp (Mumbai skyline panorama, cropped 1920x814).
Market: ind-market-mumbai.webp (night skyline, full moon).
Journey: ind-journey-discover.webp (woman with braids, laptop),
ind-journey-research.webp (comparing on laptop),
ind-journey-deliver.webp (courier at door).
Channels: ind-channel-store.webp (owner packing beside laptop),
ind-channel-market.webp (warehouse shelves), ind-channel-acq.webp
(analyst, tablet charts).
Cross-border: ind-cross-ship.webp (container ship under cranes),
ind-cross-van.webp (van loaded with boxes), ind-cross-hub.webp (aerial
container yard), ind-cross-parcel.webp (hands, export parcel + customs
declaration).
Language: ind-lang-street.webp (Mumbai street-art mural),
ind-lang-grid.webp (shopper, collection grid on laptop).
Acquisition: ind-acq-search.webp (search analytics, laptop),
ind-acq-paid.webp (ad dashboard, laptop), ind-acq-photo.webp
(photographer, studio lighting).
Conversion: ind-conv-checkout.webp (checkout screen),
ind-conv-email.webp (mail-app icon close-up, red badge),
ind-conv-ltv.webp (warehouse aisle).
Industries: ind-ind-fashion.webp (garment rails),
ind-ind-beauty.webp (skincare shelves), ind-ind-health.webp
(supplement bottles), ind-ind-home.webp (living room, large window),
ind-ind-electronics.webp (headphones display), ind-ind-food.webp
(coffee bags), ind-ind-sports.webp (group gym training),
ind-ind-jewelry.webp (jewellery case), ind-ind-auto.webp (mechanic,
car engine), ind-ind-b2b.webp (forklift, warehouse).
Expansion: ind-exp-inbound.webp (hands, branded delivery box),
ind-exp-outbound.webp (container ship, harbour).
Why Us: ind-whyus.webp (colleagues, growth plan).
Cases: ind-case-kitchenary.webp (bright kitchen, red cookware),
ind-case-nutriblend.webp (retail checkout, bearded man + woman paying
by phone), ind-case-vac.webp (black headphones, yellow background).
Insights: ind-insight-prepaid.webp (shopper, payment card),
ind-insight-pincode.webp (customer collecting boxes at doorway),
ind-insight-festive.webp (colleagues, office performance data).
Live files reused across pages (ca-*, iex-*, service heroes, cases-*)
were matched by viewed scene, not by file name.

## Gaps / known deviations
- Created images are matching stand-ins, not pixel-identical (as on all
  pages). Brand text omitted where live photos carry it: iex-logistics van
  ("GLOBAL24" / "Send it. Return it. Sell Globally."), food-hero coffee
  bags ("homniom"), health-hero bottles (NOW / Life Extension),
  beauty-hero shelves ("CIRCADIA").
- Live alts kept verbatim where wrong: ca-journey-discover alt claims a
  payment card in hand (photo: woman with braids at laptop, no card);
  in-shoppers-mumbai alt claims a daytime cityscape (photo: night skyline
  under full moon); email-retention-marketing-hero alt claims a phone
  showing notifications (photo: mail-app icon close-up with red badge).
- Case alts wrong on live (team-meeting alts on kitchen/checkout/headphones
  photos) — clone matches viewed scenes, alts kept verbatim (same as London).
- Pill/card icons are closest Font Awesome equivalents, not live's
  hand-drawn SVGs. §5 Cross-Border pill icon is fa-calendar-days on live
  (kept). FAQ questions render as <button><span> vs live H3.
- §3/§7/§8 flow chips: live chips are white boxes on #F7F9FC; clone renders
  them as bordered pills (border not proven in live CSS).
- Hero lead / §1 intro / §2 intro / §3 intro / §5 intro / §6 intro /
  §7 intro / §8 intro / §9 intro / §10 intro / §13 intro and several
  card/step bodies were TRUNCATED in the walkthrough ("…") — all taken
  in full from control HTML; verify.py confirms 332/332 live strings.
