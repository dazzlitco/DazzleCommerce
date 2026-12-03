# Beauty & Cosmetics — /beauty-ecommerce-agency/ — extraction note

Live source: https://dazzlecommerce.com/beauty-ecommerce-agency/ (page id 1327,
fetched 2026-12-02). Served HTML: `~/workspace/beauty/live-beauty.html`
(523,289 bytes). LiteSpeed CSS: `~/workspace/beauty/css/` (post CSS
`0857f4a2348dd2daaee4142f0973b2e6.css`, 457 KB). Walkthrough report:
`~/workspace/beauty/walkthrough-report.md` (browser task c7617fe7, cloud Env 1,
2026-12-02 20:22–20:24 PST). Verdict script: `~/workspace/beauty/verdict.py`.
Verification script: `~/workspace/beauty/verify.py`, `measure.py`.

## Variant verdict — 64th WHOLESALE

verdict.py (walkthrough's own quoted strings + explicit link claims, entity-aware,
punctuation-flexible): raw **186 IN / 66 OUT of 252**. 21 OUTs are artifacts:
9 dash-separator artifacts (stat value + label joined by "—" in the walkthrough,
separate elements in control: hero stats +64%/+52%/+2.6x/3.8x, case metrics
+52%/+31%/+2.1x/+44%/-29%/+64%/+127%/+58%/3.8x), 1 duplicate span, 11 report-prose
fragments ("Get the benchmarks" is a NEGATIVE claim, footer-email line, "(centred).
H2 (centred):", "(left-aligned). H2 (left-aligned):", "→ /pricing/ - Hero stats…",
", 3 stat blocks: A. Clinical skincare, DTC - intro:", "s hands holding an open
compact…"). True from script: **186 IN / 45 OUT**. Plus 3 separately-proven wrong
claims: hero audit button → calendly (control /ecommerce-audit/, calendly 1× total
= header CTA only), CTA audit button → calendly (same), footer short intro (0×;
control is the LONG intro). **True: 186 IN / 48 OUT.** Clone carries control copy.

## Control-proven facts (walkthrough wrong unless noted)

- Hero is the STANDARD family hero: copy left 55%, image right 40%, 2×2 stat grid
  overlapping the image bottom (live CSS `.elementor-element-0b2b05f`:
  `repeat(2, 1fr)`, `margin-top:-42px`, padding 0 10px). Walkthrough's "4 blocks
  below the copy, on white, NOT overlapping" is FALSE.
- Hero intro (control): "…run by one team, because in this category the second
  bottle is where the business actually is." (walkthrough: "…and reported as one
  blended number.")
- Hero + CTA audit buttons → /ecommerce-audit/ (NOT direct Calendly).
  calendly.com/dazzlecommerce/30min = 1× in control (header CTA only).
- Hero stats: +64% Beauty revenue growth (fa-chart-line), +52% Repeat purchase
  rate (fa-repeat), +2.6x Subscriber growth (fa-arrow-trend-up), 3.8x Blended
  ROAS (fa-magnifying-glass). Stat cells: white, border #E6EBF3, radius 14,
  shadow, padding 14; icon tiles 33px solid blue #0B5BF4, pale #EFF4FD icons.
- Hero image live file: /2026/09/beauty-hero.jpg (walkthrough's /2025/11/ WRONG).
- H1 53px/800/1.1/-1.8px; hero padding 86/90 (72/72 ≤1024, 56/56 ≤767).
- H2 text-align (live CSS): CENTER everywhere except §6 Acquisition and §7
  Conversion (text-align:start). Walkthrough's "split LEFT header" for §5, §8,
  §9 is WRONG — those headers are centered.
- §2 Problem: 8 cards, ORANGE square icon tiles (framed widgets, solid #F97316,
  pale #FFF1E7 icons, 26px, padding 15px, radius 15px, 56px tiles): palette,
  flask, layer-group, repeat, star, bullhorn, magnifying-glass, boxes-stacked.
  All other card icon tiles on the page are solid blue #0B5BF4, pale #EFF4FD
  icons, 20px, padding 13px, radius 13px (46px tiles) — §3, §4, §6, §7, §9,
  §10, §13. §2 card 2 body ends "…within a compliance boundary." (no "Most
  stores do neither well."); card 4: "…weeks after the customer already bought
  elsewhere." (not "has already bought").
- §3 Services: 8 numbered cards 01–08, titles linked (bare slugs); card 06 →
  /email-retention-marketing/, card 07 → /ecommerce-development/; card 08 body
  link "Product photography" → /ecommerce-product-photography/; closing line
  "…hold the full methodology, deliverables and pricing."
- §4 Journey: step row 7 stages Discover/Learn/Match/Purchase/Use/Reorder/
  Advocate; detail cards only 6 (Advocate has NO detail card). Card icons:
  bullhorn, book-open, palette, cart-shopping, clock, repeat. Discover body:
  "…at the moment a concern becomes conscious." (not "becomes urgent").
- §5 Merchandising: CENTERED header; split body text 52% left / image 43%
  right (gap 48px, margin-top 8px); link → /ecommerce-management/; image
  /2026/09/beauty-routine-1024x731.jpg; caption "A routine is the unit of
  purchase in beauty — the catalog should be built to sell one."
- §6 Acquisition: split-head text 52% LEFT / image 43% RIGHT (gap 48px,
  margin-bottom 40px); image /2026/09/beauty-acquisition-1024x731.jpg; 3 cards
  Organic (seedling) / Paid (bullhorn) / Social commerce (video) with 5
  blue-check bullets each; closing line with 3 inline links →
  /ecommerce-marketing/, /ecommerce-seo/, /ecommerce-ppc/.
- §7 Conversion: split-head image 43% LEFT / text 52% RIGHT (gap 48px,
  margin-bottom 40px). The "three skincare products" image
  (/2026/09/beauty-conversion-1024x731.jpg) belongs to §7, NOT §6 as the
  walkthrough claimed. Intro is the LONG paragraph ending "See how we shoot
  it." (link "how we shoot it" → /ecommerce-product-photography/). 3 cards:
  Matching & discovery (palette), Product page & proof (flask), Cart &
  checkout (cart-shopping), 5 blue-check bullets each.
- §8 Social Proof (NEW vs Fashion): CENTERED header; split body image 43%
  LEFT / text 52% RIGHT (walkthrough's "image right" is WRONG); image
  /2026/09/beauty-social-proof-1024x731.jpg; caption "Filtered, specific
  social proof converts. A five-star average on its own does not."; 7-check
  list; link → /ecommerce-creative-content/. ALT IS WRONG ON LIVE: alt says
  "Customer showing her skin after a skincare routine" but the photo is makeup
  being applied to a woman in a pink shirt (viewed through a ring light).
  Generated image matches the VIEWED scene; alt kept verbatim.
- §9 Retention: CENTERED header; 6-step lifecycle timeline (First purchase →
  Onboarding → Results window → Replenishment → Routine expansion → VIP) with
  arrow icons between steps; 4 cards (Lifecycle messaging/envelope,
  Replenishment & subscription/repeat, Routine expansion/wand-magic-sparkles,
  Measurement/chart-line), 4 blue-check bullets each; closing link →
  /email-retention-marketing/.
- §10 Platforms: 3 groups DTC commerce (store) / Marketplaces (globe) /
  Regional marketplaces (earth-americas); links are the standard agency /
  marketplace slugs (Shopify /shopify-agency/ … Amazon /amazon-agency/,
  Walmart /walmart-marketplace-management/, eBay /ebay-store-management/,
  Etsy /etsy-shop-management/, TikTok /tiktok-shop-agency/, Daraz/Shopee/
  Lazada/noon/Jumia/AliExpress *-seller-management/); closing links →
  /marketplace-management-marketing/ + /platforms/.
- §11 By business model: div rows (0 <table>); header row "Your business
  model" / "Where we focus"; 8 rows. Focus sentences from control
  (multi-brand: "…merchandising that survives thousands of variants.";
  emerging: "…stays affordable at scale.").
- §12 Framework: 6 numbered steps Understand/Audit/Strategize/Execute/
  Optimize/Scale.
- §13 Why Us: 8 cards WITH 46px blue icon tiles (store, flask,
  diagram-project, gears, camera, repeat, shield-halved, arrow-up-right-dots).
  Walkthrough's "no icons visible" is WRONG.
- §14 Results: case titles plain H3 (NOT linked); labels CHALLENGE / STRATEGY
  / SERVICES; metric values 26px/800/1.1/-0.8px green #0D9668 (steps 24/23);
  case H3 21px/-0.5px. Buttons → /case-studies/ + /portfolio/. Extra line:
  "Closest matching case study — Sabaa Beauty" → /sabaa-beauty-noon-seo-gcc/
  (NOT /case-studies/sabaa-beauty/); "See all six" → /case-studies/ (NOT
  /case-studies/?industry=beauty-cosmetics).
- §15 Insights: 3 article cards, titles ALL link to /blog/ (NOT the real blog
  URLs the walkthrough "verified"); excerpts from control (SEO: "…no page that
  meets them there."; Conversion ends "…from one shade to another." with a
  PERIOD, not "?"; Retention: "…the right one per product.").
- §16 FAQ: 8 Q&A from JSON-LD (Q1, Q3–Q8 answers all differ from the
  walkthrough; Q2 matches). Q5 answer carries the inline link "Marketplace
  management & marketing" → /marketplace-management-marketing/.
- §17 CTA: gradient panel; H2 "Tell us about your range"; lead "…where the
  repeat purchase is leaking…" (not "revenue"); buttons → /ecommerce-audit/ +
  /pricing/.
- Section backgrounds (live CSS): soft #F7F9FC on hero, §3, §4, §7, §9, §12;
  white on §2, §5, §6, §8, §10, §11, §13, §14, §15, §16. Content sections
  100px (72/56).
- Footer intro LONG (shared Footer already correct; walkthrough's short form
  0× in control). Header CTA /30min 1×.
- Metadata: title "Beauty eCommerce Agency | Cosmetics Brand Growth";
  description from live meta; modifiedTime 2026-09-04T05:44:31-05:00
  (live og:updated_time).

## Images (8, all bty-*.webp, 1920×1280, generated to match VIEWED scenes)

- bty-hero ← /2026/09/beauty-hero.jpg — two white shelves, blue tubes top-left,
  white bottles/jars, blue dropper bottles, pale grey wall.
- bty-merchandising ← /2026/09/beauty-routine-1024x731.jpg — flat-lay on white
  fabric with teal stripes: white cleanser tube, green jade roller, clear glass
  perfume bottle, orange cream jar, small green tubes, red-brown eye cream jar.
- bty-acquisition ← /2026/09/beauty-acquisition-1024x731.jpg — hands holding
  an open black compact mirror reflecting a woman's eye and curly dark hair,
  warm golden light.
- bty-conversion ← /2026/09/beauty-conversion-1024x731.jpg — flat-lay on white:
  large white styling-cream tube, round tub with light-blue cloud label, pale
  pink serum bottle, clear dropper bottle, green jade roller.
- bty-socialproof ← /2026/09/beauty-social-proof-1024x731.jpg — woman in pink
  shirt having makeup applied by a hand with a beaded bracelet, viewed through
  a black ring light, dark foreground. (Alt wrong on live — kept verbatim.)
- bty-insight-seo ← /2026/09/beauty-insight-seo-1024x682.jpg — white and blue
  skincare bottles on two round brass/glass side tables, pale grey wall.
- bty-insight-conversion ← /2026/09/beauty-insight-cro-1024x731.jpg — dark
  brown wooden shelves, amber bottles and white tubes with striped labels.
- bty-insight-retention ← /2026/09/beauty-insight-retain-1024x731.jpg — beauty
  products beside an open box on a white wooden surface: mint gift box with red
  lips print, open box of sample sachets, three white haircare sachets,
  ice-cream cone prop, lipstick, star anise.
- Brand text omitted in all generations (hero CIRCADIA/bioelements,
  merchandising ORIGINS/diptyque, conversion OLAPLEX/Glossier, insight-seo
  Pharmaceris, insight-conversion striped labels, insight-retention sachets/box).
  Live alts kept verbatim. No generation was blocked.

## Verification (local, parent re-verified)

- Build exit 0. Literal `\u2014` / `\u2019` in built HTML: 0 / 0.
- Copy audit (verify.py): 295/303 raw; 8 "missing" all proven artifacts —
  7 link-split strings (card 08 body, §6 closing, §7 intro, §9 closing,
  §10 closing, §14 extra line, FAQ Q5 answer) + 1 case artifact ("Challenge"
  renders "CHALLENGE" — live CSS uppercases it, same as Fashion). True 303/303.
- FAQ questions 8/8 vs JSON-LD; answers 8/8 (Q5 non-contiguous only due to
  inline link).
- Links main 48/48 exact, 0 missing, 0 extra, 0 external.
- H1 53px left; 16 H2s 44px (14 center offset 0; §6 left pill offset −276 and
  §7 left pill offset +276 are by design — pills sit in the 52% text column).
- Images 8/8 naturalWidth 1920.
- FAQ widths 806 / 859 / 342 @1440/1024/390.
- Overflow 0 @1440 and @390.
- Screenshots checked: hero (stat grid overlaps image), §2 Problem (orange tiles).

## Files

- Route: app/beauty-ecommerce-agency/page.tsx
- CSS: new `.bty-*` block in app/globals.css immediately before `/* Footer */`
  (mirrors Fashion's `.fsh-*` block; differences: `.bty-tile-orange` for §2,
  why-us cards use 46px sm tiles, case metric values 26px, section-soft
  pattern hero/§3/§4/§7/§9/§12).
- Images: public/images/bty-{hero,merchandising,acquisition,conversion,
  socialproof,insight-seo,insight-conversion,insight-retention}.webp
