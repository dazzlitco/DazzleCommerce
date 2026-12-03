# Food & Beverage — extraction note (Batch 5 page 07)

Live: https://dazzlecommerce.com/food-beverage-ecommerce-agency/ (page id 1371)
Fetched: 2026-12-02 (live-food.html, 518,536 bytes). Walkthrough: browser task 682b86a0,
cloud Env 1, 2026-12-02 21:36–21:39 PST (walkthrough-report.md).
Route: app/food-beverage-ecommerce-agency/page.tsx. CSS: `.fdb-*` block before
`/* Footer */` in app/globals.css (mirrors the actual `.elc-*` block 1:1).
Metadata: title "Food & Beverage eCommerce Agency | DTC Growth";
modifiedTime 2026-09-04T06:00:00-05:00; twitter:data1 "Less than a minute" (live value).

## Variant: 68th WHOLESALE
verdict.py: 271 walkthrough strings → 209 IN / 62 OUT raw; 25 OUTs are artifacts
(8 alt texts — the checker strips tag attributes; 3 stat value/label joins with
"—"; 2 bracket-markup closings; 1 truncated §3 closing quote; 11 report-prose
fragments) → **true 209 IN / 37 OUT**. Clone carries control copy throughout.
FAQ answers from live JSON-LD (walkthrough FAQ answers match JSON-LD exactly —
FAQ is NOT variant).

## Control-proven corrections to the walkthrough
- Hero HAS a pill chip (icon-list widget, fa-calendar-days "Food & Beverages").
- Hero stats are the standard 2×2 grid overlapping the image bottom
  (e-grid, repeat(2,1fr), margin-top -42px), NOT a row under the buttons.
- §2 Problem cards ALL have orange 56px icon-boxes (solid #F97316, pale #FFF1E7);
  two icons are SVG (fa-percent, fa-clock) so a screenshot-only pass misses them.
- §3 service cards ALL have 46px blue icon tiles next to the titles.
- §6/§7 H2s are LEFT (text-align:start, split heads), not centre.
- §4/§9/§10/§13 cards ALL have 46px solid-blue icon tiles.
- §6 has ONE image (right, in the split head). The "second image below right"
  is the §7 image (food-conversion, image-left in §7).
- All 8 image URLs are /2026/09/ (walkthrough's /2026/01/ all wrong).
- Footer intro in the walkthrough is a variant short form; shared Footer
  (LONG intro) untouched.
- "Get the benchmarks" is NOT on this live page (footer has The Margin Memo
  only); clone keeps the shared Footer per standing decision.

## Structure (17 sections)
1. Hero — pill fa-calendar-days, H1 LEFT 53px, intro (control version), 3-check
   list, buttons → /ecommerce-audit/ + /pricing/, image right (40%), 2×2 stat
   grid (+57% fa-chart-line / +2.7x fa-arrow-trend-up / +44% fa-repeat /
   3.3x fa-magnifying-glass).
2. Problem — 8 icon-boxes, orange 56px tiles (fa-percent, fa-truck-fast,
   fa-clock, fa-repeat, fa-arrow-down-wide-short, fa-shield-halved,
   fa-boxes-stacked, fa-magnifying-glass). Intro + all 8 bodies are control
   versions (walkthrough rewrote them).
3. Services — 8 numbered cards 01–08, titles linked to settled bare slugs,
   46px blue icon tiles (fa-gears, fa-chart-line, fa-magnifying-glass,
   fa-bullhorn, fa-bullseye, fa-envelope, fa-code, fa-camera). Card 08 body
   has inline link "Food and product photography" → /ecommerce-product-photography/.
   Closing line full tail from control: "...hold the full methodology,
   deliverables and pricing."
4. Journey — 7 step labels (Discover/Try/Taste/Reorder/Subscribe/Expand/
   Advocate) + 6 detail cards (Advocate has NO card). Detail icons:
   fa-bullhorn, fa-cart-shopping, fa-mug-hot, fa-repeat, fa-calendar-days,
   fa-boxes-stacked. Intro + Discover body are control versions.
5. Merchandising — centered header (pill fa-compass) + split body (text 52%
   left, image 43% right). Para 2 + caption from control. 8-check list.
   Button "See our retention work" → /email-retention-marketing/.
6. Acquisition — split head text-left/image-right (52%/43%). 3 cards with
   46px blue icons (Organic fa-seedling, Paid fa-bullhorn, Social & creator
   fa-video), each with 5-check list. Closing links → /ecommerce-marketing/,
   /ecommerce-seo/, /ecommerce-ppc/.
7. Conversion — split head image-left/text-right. 3 cards with 46px blue icons
   (Discovery & choice fa-boxes-stacked, Product page & appetite fa-utensils,
   Cart & checkout fa-cart-shopping), each with 5-check list. Closing line.
8. Delivery (NEW vs Fashion/Beauty/Health) — centered header (pill
   fa-truck-fast) + split body image-left/text-right, caption under image,
   2nd paragraph, 8-check list, button "See our conversion work" →
   /conversion-rate-optimization/.
9. Retention — 6-step timeline (H4 labels) + 4 cards with 46px blue icons
   (Lifecycle messaging fa-envelope, Subscription retention fa-repeat,
   Range expansion fa-boxes-stacked, Measurement fa-chart-line). NO closing line.
10. Platforms — 3 groups with 46px blue icons (DTC fa-store, Marketplaces
    fa-globe, Regional marketplaces fa-earth-americas). Marketplaces group
    includes Etsy (unlike Electronics); third group is Regional (Daraz, Shopee,
    Lazada, noon, Jumia, AliExpress), not Sourcing & B2B. Closing links →
    /marketplace-management-marketing/ + /platforms/.
11. By business model — 8 div rows, 0 <table>. Header row "Your business
    model / Where we focus".
12. Framework — 6 numbered steps 01–06.
13. Why Us — 8 cards, 46px blue icons (fa-store, fa-repeat,
    fa-diagram-project, fa-gears, fa-camera, fa-percent, fa-truck-fast,
    fa-arrow-up-right-dots).
14. Results — 3 cases, labels CHALLENGE / STRATEGY / SERVICES, titles plain H3
    NOT linked, metrics green 26px. Buttons → /case-studies/ + /portfolio/.
    Extra line: "Verdano Foods" → /verdano-foods-bigcommerce-cro-australia/
    (filed-as text in <strong>), "See all six" → /case-studies/.
15. Insights — 3 cards, titles → /blog/. Excerpts are the CONTROL (shorter)
    versions. Images: card 1 = food-insight-seo, card 2 = food-insight-cro,
    card 3 = food-insight-retain (file names do not match card order on live).
16. FAQ — 8 questions, answers from JSON-LD. Q5 answer has inline link
    "Marketplace management & marketing" → /marketplace-management-marketing/.
17. CTA — gradient panel, H2 "Tell us about your range", body ends "...what we
    would fix first.", buttons → /ecommerce-audit/ + /pricing/.

## Layout facts (live LiteSpeed CSS, post-1371)
- H1 53px/800/1.1/-1.8px left; H2s 44px/800/1.15/-1px, CENTER except §6/§7
  (text-align:start). Intros 17px/1.7 #5D6675 centered (split-head intros left).
- Section backgrounds: soft #F7F9FC on §1 (hero), §3, §4, §7, §12, §14;
  white elsewhere. Section padding 72px (live vars; clone .section 100px
  family pattern — same as Electronics).
- Hero grid 55%/40% gap 52px; hero image radius 20 + shadow
  0 18px 44px -12px rgb(9 19 37/.22); stat tiles 33px solid blue, values 23px
  blue, labels 12.5px.
- §2 icon-box titles 21px/800, bodies 16px/1.65; icon-box wrapper gap 22px.
- §3 service title row: 46px tile + 18px title; body 15px/1.6; step numbers
  46px blue badges.
- §5/§8 split: text 52%, image 43%, gap 48px; captions 13px/400/#6B7280
  centered; split body 17px/1.7.
- §11 rows: model h4 30% / focus p 70%; header row uppercase 11.5px.
- Case metric values 26px green #0D9668; labels 11.5px uppercase blue.
- FAQ 70%/880px centered (family pattern).

## Images (8, all 1920×1280 webp, generated from viewed live files)
- fdb-hero — rows of coffee bags on shelves, dark green wall (live labels
  "homniom" omitted). Alt verbatim: "Bags of roasted coffee lined up on a shelf".
- fdb-subscription — overhead white gift box of pastries/cheese/figs/flowers
  on pink linen (live "VERO" ribbon omitted). Alt verbatim.
- fdb-acquisition — meal-kit flat-lay: mesh bag, salmon crate, recipe card,
  squeezer, grater, spinach (live "MARLEY SPOON" card text omitted). Alt
  verbatim "A wooden tray of prepared food styled for photography" — does NOT
  match the viewed scene; generation matches the scene.
- fdb-acquisition-2 — plain white paper coffee bag, light grey table. Alt
  verbatim: "A bag of coffee beans on a table".
- fdb-freshness — person in plaid shirt carrying a cardboard box of red/
  spring/white onions outdoors. Alt verbatim: "A courier carrying a cardboard
  box of fresh vegetables".
- fdb-insight-seo — white paper coffee bag behind loose roasted beans. Alt
  verbatim: "A bag of coffee beans beside loose roasted beans".
- fdb-insight-cro — overhead fresh vegetables on black surface. Alt verbatim:
  "A table covered with fresh vegetables".
- fdb-insight-retention — open cardboard takeaway box of rice dish on pink
  table. Alt verbatim "A table of packaged food and drink products" — does
  NOT match the viewed scene; generation matches the scene.
