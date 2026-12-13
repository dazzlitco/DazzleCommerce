# Resources index — extraction notes (129/177 when pushed)

Route: `app/resources/page.tsx` (new). Live: https://dazzlecommerce.com/resources/
Control: `live-resources-index.html` (447,493 bytes, plain URL HTTP 200) + `live-rest.json`
(175,786) + `walkthrough-report.md` (34,039, verbatim). Control text: 236 nodes
(re-extracted and confirmed 2026-12-12). DOM tree: `structure.txt`. LiteSpeed CSS:
`css/` (29 files; page rules in `css/75e428d2ea5ac1716306dcea7fe0af2b.css`),
`css-proof.txt` (1,268 rules), `show.py` helper. Prefix `.resx-*` verified FREE
(0 in globals.css, 0 in tsx) before CSS work; block inserted immediately before
`/* Footer */`, mirroring the Guides index `.gdx-*` block where structure matches.

## Verification (local, not pushed)

- `npm run build` exit 0; literal `\u2014`/`\u2019` in built HTML: 0.
- verify.py PASS (Playwright, localhost:4174): copy audit **236/236** control nodes,
  links **46/46** unique hrefs exact vs control (3 absolute blog URLs normalised to
  relative), anchors **70/70**, images **33/33** naturalWidth after full slow scroll,
  FAQ **6/6** opened, FAQ list width 806.4px @1440 (70%/880), overflow 0 @1440/@390,
  H1 53px left (32px @390), H2 44px centre (30px @390), eyebrow pill computed
  (#EFF4FD/999px/#0B5BF4), hero eyebrow left (x=144 container edge), hero padding
  86/90, section padding 100/100, lib card padding 16/22 radius 22, browse link
  #1B2437 13.5px, comp tag pill, Read-the-blog outline button, div-table header
  #091325 radius 14 + even body rows shaded #F7F9FC + header H4 white 14px +
  situation H4 navy 16px Jakarta, CTA computed gradient
  `linear-gradient(125deg, rgb(11,91,244), rgb(10,68,196))` radius 28 padding 72/56,
  CTA H2 white 44px centre, CTA section padding 90/100, Guides-index regression OK
  (H2 44px, eyebrow pill, no resx bleed).

## Variant verdict

Walkthrough quoted sentences ≥40 chars: raw TOTAL 169 IN 61 OUT 108 (64% — mostly
walkthrough narration fragments caught between quote marks). Clean copy-like filter:
TOTAL 67 IN 56 OUT 11 (16%); of the 11, 7 are the walkthrough's [link-text] bracket
notation (underlying copy in control), 1 is straight-vs-curly apostrophe
("people's" vs control "people’s"), 2 are FAQ answers split by anchor tags in
control, 1 is the footer variant. Genuine copy OUT ≈ 0 — **narrow variant**;
wholesale count stays 116. Walkthrough errors were structural/link/filename claims,
not copy.

## Structure (12 sections, proved from control DOM + LiteSpeed CSS)

1. Hero `20a5253` #F7F9FC 86/90. Text 55% / image 40%, row gap 52. Eyebrow pill
   "Resources" (book-open, not a link) **left** (align-self flex-start). H1 left 53px.
   Intro 19/1.68 max-w 660. 3 green checks. Buttons: "Talk to our team" → /contact/
   (solid), "See pricing" → /pricing/ (outline). Hero image radius 20 + shadow.
   Stat strip 2-col grid, margin-top −42: 10 insight articles / 12 guides published /
   6 case studies (icons chart-column / gauge-high / arrow-up-right-dots).
2. Library `7679b5f` #FFF. Centred pill "The library" (layer-group), H2 "Eight
   branches, one library". Grid 4 cols gap 24, 9 cards (4+4+1), padding 16/22/16,
   H4 status 12px blue ls 1, H3 17.5px, body 14.5px, "Browse X" 13.5px #1B2437.
   Tools card: title link only, no browse link, 3 blue-check items. Reports card:
   no links, 3 check items — **and it DOES have an image** (`res-tools`, see
   corrections). Closing paragraph 15.5/1.7 #6B7280 centre.
3. Latest insights `8daba01` #F7F9FC. Pill "Newest first" (clock). Grid 3 cols,
   card padding 18/24/18, H3 18px. 3 absolute blog hrefs in control normalised to
   relative. "Read the blog" → /blog/ is an **outline** button (proved `fc774ff`),
   centred, margin-top 30.
4. Featured guides `efa67ca` #FFF. Pill "Run these yourself" (hand-pointer).
   Grid 4 cols, padding 16/22/16. Closing paragraph with 9 inline links
   (growth/SEO/PPC/conversion/retention/marketplaces/international/Shopify SEO/
   Guides index), punctuation reproduced exactly from control nodes.
5. Comparisons `d48e207` no bg rule (transparent → rendered #FFF). Pill
   "Comparisons" (layer-group). Grid 3 cols, padding 18/26/18, tag pill
   (#EFF4FD/#DCE8FE/999px, 12.5px/800 #0A4ED4), H3 19px, body 15/1.65,
   "Read the comparison →" 14.5/700 #0A4ED4.
6. Case studies `2624c96` #F7F9FC. Pill "Evidence" (chart-line). Grid 3 cols
   gap 18, padding 12/16/12, H3 15.5px navy linked, taxonomy 13.5px. Closing
   paragraph link → /case-studies/.
7. Browse by topic `0cb3622` #FFF. Pill "By discipline" (sitemap). Grid 4 cols
   gap 18, 7 cards, same compact style. Topic 3 → /category/cro/.
8. Which should I read `4d2818b` #F7F9FC. Pill "Fastest route in" (route).
   Div-row table: header #091325 radius 14 14 0 0 padding 16/26, cells 42/56,
   header H4 14/700 ls .4 white; body rows padding 18/26, even rows #F7F9FC,
   last radius 0 0 14 14; situation H4 16px Jakarta 800; answer 15.5/1.6 with
   inline links (row 6 two links). Mobile: rows stack.
9. Editorial standards `6214677` #FFF. Pill "Editorial standards" (lightbulb).
   Grid 4 cols, icon cards padding 26/24, solid #0B5BF4 tile radius 13,
   H3 18/1.28. Icons: user-check, chart-simple, scissors, arrows-rotate.
   Curly apostrophe in "other people’s posts" preserved.
10. In production `8aedee0` #F7F9FC. Pill "Next" (forward). Same icon cards:
    calculator, scale-balanced, receipt, clipboard-list. No links.
11. FAQ `8960b70` no bg rule (transparent → #FFF). Pill "Questions"
    (circle-question), H2 "About this library". FAQ 6 from JSON-LD + accordion
    DOM. List 70%/880 centred (88% ≤1024, 100% ≤640), answers 15.5/1.72 max-w 70ch,
    descendant selector. Q1 link /blog/; **Q4 five links** (/services/, /platforms/,
    /industries/, /locations-we-serve/, /case-studies/); Q6 "ask us" → /contact/.
12. CTA `b4e1d64` 90/100. Panel `3f655a0` **gradient**
    `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28, padding 72/56.
    H2 "Read first, then talk to us" white 44 centre; body 17px #CFE0FE max-w 640;
    buttons "Book a conversation" → /contact/ (white), "Start with the guides" →
    /guides/ (ghost). Standard `.final-cta-blue` inner-container pattern.

Shared: all section H2s 44px Jakarta 800/1.15 ls −1 centre (36 ≤1024, 30 ≤767);
all section eyebrows centred pill chips (#EFF4FD, 1px #DCE8FE, 999px, 7/18/7/15,
icon 16px, text 14/700 #0B5BF4); header block gap 16 padding-bottom 46; lead
17/1.7 #5D6675 centre; sections 100/100 (72 ≤1024, 56 ≤767); backgrounds alternate
#F7F9FC/#FFF with Comparisons + FAQ transparent on live (rendered #FFF explicitly).
Buttons 12px radius padding 17/28 16/700 (family pattern). Mobile ≤767: card
paddings 26/24, stepped type sizes per LiteSpeed.

Metadata: title "eCommerce Resources, Guides & Insights | Dazzle Commerce"; meta
desc verbatim ("…three runnable guides…" despite page saying 12 — reproduced);
canonical /resources/; OG article, modified 2026-09-05T13:04:17-05:00; Twitter
label1 "Time to read", data1 "Less than a minute". No breadcrumb (rsaquo 0).
"desktop" 0× outside data-settings — no stray added. 0 real tables.

## Corrections to parent brief / walkthrough

- **Reports card HAS an image** (`res-tools-1024x683.jpg`, card `1b53fee`, alt
  "Sticky notes on a whiteboard mapping tools and reports still in production").
  Brief's "NO image in served HTML" was wrong; all 9 library cards have images.
  (Walkthrough's invented filename `res-reports` is still 0×.)
- **FAQ Q4 has FIVE links**, not four (adds "index" → /case-studies/).
- **Unique hrefs = 46** normalised (brief said 48; the 2 extra were the absolute
  duplicates of why-roas/when-to-outsource counted separately). Anchors 70.
- Hero eyebrow is **left**, not centred (walkthrough claim wrong).
- **All** section eyebrows are centred pill chips; walkthrough "most eyebrows
  plain left" is false.
- "Read the blog" is an outline button, not solid.
- Walkthrough wrong on: all 3 comparison hrefs (control /guides/comparisons/…),
  all 6 case-study hrefs (bare slugs), featured cards 3/4
  (/blog/marketplace-expansion-checklist/, /blog/nine-product-page-elements-that-move-conversion/),
  topic 3 (/category/cro/), 4 library image filenames (chk-hero, tpl-hero, gls-hero,
  res-tools), "desktop" stray (false).
- CTA gradient confirmed (parent correction 2026-12-12) by DOM containment +
  computed backgroundImage.

## Images (33 slots: 25 reuse, 8 new)

Reuse (repo file → live slot): trk-team → res-cases; tli-checklists → chk-hero;
tli-templates → tpl-hero; tli-stats → sts-hero ×2 (Statistics + Tools, mirroring
live duplicate); cmp-strategy → res-tools (Reports); tbr-roas → roas-hero;
how-we-work-hero → out-hero; mkg-hero → mkg-hero; ecommerce-audit-hero → audit-hero;
gdx-mkt → mkt-hero; gdx-pdp → pdp-hero; gdx-shopify → dzph-rqmwnkrlvuw;
gdx-amazon → dzph-vnmbc9szse; trk-report → dzph-9pwlezargc; case-kitchenary,
cs-lumen-hero, cs-vac-hero, cs-nutriblend-hero, cs-sabaa-hero, cs-verdano-hero;
how-we-work-audit-figure → audit-figure; trk-packing → acos-figure;
tpd-reading → pdp-figure; gdx-feed → feed-figure. All viewed against control alts.

New (generated, viewed, in public/images/): **resx-hero.webp** (team around
whiteboard), **resx-insights.webp** (writer's notes), **resx-guides.webp**
(checklist + sticky notes), **resx-glossary.webp** (reference book pages),
**resx-feed.webp** (flat lay products/packaging), **resx-category.webp** (search
results page with filters/related searches), **resx-ai.webp** (smartphone AI chat
on a book), **resx-cart.webp** (shopper pausing with payment card + laptop).

## Defects caught/fixed during build

- "Read the blog" initially solid; LiteSpeed `fc774ff` proves outline — fixed
  before verify.
- Verify check artefact: computed `alignSelf` serialises as `flow-start`;
  hero eyebrow confirmed left by x position. Check updated, re-run PASS.
- Specificity trap avoided: labelled `<p>`s (browse, comp tag/link) use
  `.resx-*-card p.resx-*` selectors; computed styles verified (browse #1B2437
  13.5px, tag pill, table header/situation H4 colours).

## Known gaps

- Created/reuse images are matching stand-ins, not pixel-identical; small invented
  on-screen text (resx-category "shopwell" store name + prices; resx-ai book title
  "The Quiet Hours" + chat text; resx-hero sticky-note handwriting). gdx-mkt reuse
  carries pre-existing amazon/Flipkart branding (flagged on earlier pages).
- gdx-mkt/gdx-pdp/gdx-shopify/gdx-amazon reuses are 4:3 (1792×1344) vs live
  16:10/3:2 slots — natural aspect kept (no aspect-ratio in live CSS), as on
  previous pages.
- FAQ `<button>` vs live H3, no aria-label (shared FaqAccordion gap).
- Closing-paragraph margin-top 24 is the family pattern (no margin in live
  element rule).
- Comparisons/FAQ sections transparent on live; rendered explicit #FFF.
- Pill/card icons are closest Font Awesome equivalents.
