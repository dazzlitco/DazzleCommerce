# Resources checklists index — extraction notes (130/177 when pushed)

Route: `app/resources/checklists/page.tsx` (new). Live:
https://dazzlecommerce.com/resources/checklists/
Control: `live-resources-checklists.html` (402,125 bytes, plain URL HTTP 200) +
`live-rest.json` (146,801) + `walkthrough-report.md` (25,642, verbatim).
Control text: 219 nodes (re-extracted and confirmed 2026-12-12). DOM tree:
`structure.txt`. LiteSpeed CSS: `css/` (29 files; page rules in
`css/5f6a3d653f148303cc8dfb31dbf90ccb.css`), `css-proof.txt` (1,062 rules),
`show.py` helper. Prefix `.chkx-*` verified FREE (0 in globals.css, 0 in tsx)
before CSS work; block inserted immediately before `/* Footer */`, mirroring
the Resources index `.resx-*` block where structure matches.

## Verification (local, not pushed)

- `npm run build` exit 0; literal `\u2014`/`\u2019` in built HTML: 0.
- verify.py PASS (Playwright, localhost:4174): copy audit **219/219** control
  nodes, links **19/19** unique hrefs exact vs control, anchors **50/50**,
  images **11/11** naturalWidth after full slow scroll, FAQ **8/8** opened,
  FAQ list width 806.4px @1440 (70%/880), overflow 0 @1440/@390, H1 45px left
  (28px @390), H2 44px centre (30px @390), eyebrow pill computed
  (#EFF4FD/999px/#0B5BF4), hero eyebrow left (x=144 container edge), hero
  padding 40/76, library 100/100 #F7F9FC, how white, services 84/84, lib card
  padding 18/18/26 radius 22, Published tag pill 12.5px #0A4ED4, card link
  #0A4ED4 14.5px/700, library checks blue #0B5BF4, hero checks green #0D9668,
  step number pill, div-table header #091325 radius 14 + body rows 2/6/8
  shaded #F7F9FC + header H4 white 14px + situation H4 navy 16px Jakarta,
  breadcrumb Home › Resources › Checklists, CTA computed gradient
  `linear-gradient(125deg, rgb(11,91,244), rgb(10,68,196))` radius 28 padding
  72/56, CTA H2 white 44px centre, CTA section padding 90/100, Resources-index
  regression OK (H2 44px, eyebrow pill, no chkx bleed).

## Variant verdict

Walkthrough quoted sentences ≥40 chars: raw TOTAL 153 IN 62 OUT 91 (59% —
mostly walkthrough narration fragments caught between quote marks). Clean
copy-like filter: TOTAL 83 IN 62 OUT 21 (25%); of the 21, 8 are table answers
split by anchor tags in control (underlying copy in control), the rest are
narration fragments/footer. Genuine copy OUT ≈ 0 — **narrow variant**;
wholesale count unchanged. Walkthrough errors were structural claims, not copy.

## Structure (9 sections, proved from control DOM + LiteSpeed CSS)

1. Hero `e784c64` #F7F9FC 40/76. Breadcrumb Home › Resources › Checklists
   (13.5px #6B7280). Text 50% / image 44%, row gap 48. Eyebrow pill
   "Checklist library" (list-check, not a link) **left**. H1 left **45px**
   (35 ≤1024, 28 ≤767). Intro 18.5/1.75. 3 green checks. Buttons: "Start
   with the SEO checklist" → /resources/checklists/ecommerce-seo-checklist/
   (scale-balanced, solid), "All resources" → /resources/ (outline, arrow).
   Hero image radius 20 + shadow; caption centred 13px.
2. How we write them `279f7ee` #FFF. Centred pill (layer-group), H2 centre.
   Image 43% radius 18 + caption / text 52%: body 16.5/1.8, 5 green checks,
   closing body.
3. Library `d82cb37` #F7F9FC. Pill "The library" (book-open). Grid 3 cols
   gap 24, 9 cards, padding 18/18/26, image, "Published" tag pill
   (#EFF4FD/#DCE8FE/999px, 12.5px/800 #0A4ED4), H3 19px linked navy, body
   15/1.65, 3 **blue**-check bullets, "Open the checklist →" 14.5/700
   #0A4ED4. Cards 4–9 "42 checks in six ordered groups"; card 1 "Five
   sections, run in order". Closing note 15px centre, "Tell us which" →
   /contact/.
4. Anatomy `a702471` #FFF. Pill (layer-group). Grid 4 cols gap 26, icon
   cards padding 30/26, solid #0B5BF4 tile radius 13, H3 19/1.28, 4
   blue-check items each. Icons: list-ol, circle-question,
   triangle-exclamation, route. Closing 15.5px centre.
5. Sequence `82656f1` #F7F9FC. Pill (calendar-days). Intro says "the next
   three steps" but FOUR step cards follow (control — reproduced verbatim).
   Grid 4 cols gap 20, cards padding 24/22/26, number pill 34px #EFF4FD
   13px/800 #0A4ED4 + STEP label 11.5px ls 1.1 #6B7280, H3 18px linked,
   body 15/1.65, blue link. H3 and link share href per card.
6. Where to start `d756dc9` #FFF. Pill (globe). Div-row table: header
   #091325 radius 14 14 0 0 padding 16/26, cells 42/56, header H4 14/700
   ls .4 white; body rows padding 18/26, **rows 2/6/8 shaded #F7F9FC**
   (irregular on live — reproduced exactly, not alternating), last radius
   0 0 14 14; situation H4 16px Jakarta 800; answer 15.5/1.6 with inline
   links (row 6 three links incl. platform comparison →
   /guides/comparisons/shopify-vs-woocommerce/, the only comparison link).
   Mobile: rows stack.
7. Services `c40738d` #F7F9FC 84/84. Pill "Once you have run one"
   (layer-group). Grid 3 cols gap 24, cards padding 26/24, icon tile + H3
   19px linked, body 15.5/1.7, "Read more →". Icons: magnifying-glass-chart,
   arrow-up-right-dots, shop.
8. FAQ `a807a5a` #FFF. Pill "Questions" (circle-question), H2 "About these
   checklists". FAQ 8 from JSON-LD + accordion DOM. List 70%/880 centred
   (88% ≤1024, 100% ≤640), answers 15.5/1.72 max-w 70ch, descendant
   selector. Q8 link "free eCommerce audit" → /ecommerce-audit/.
9. CTA `315efe7` 90/100. Panel `e3c640b` **gradient**
   `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28, padding
   72/56. H2 white 44 centre; body 17px #CFE0FE max-w 640; buttons "Get your
   free eCommerce audit" → /ecommerce-audit/ (white, calendar-days), "Talk
   to our team" → /contact/ (ghost, arrow). Standard `.final-cta-blue`
   inner-container pattern.

Shared: all section H2s 44px Jakarta 800/1.15 ls −1 centre (36 ≤1024, 30
≤767); all section eyebrows centred pill chips (#EFF4FD, 1px #DCE8FE, 999px,
7/18/7/15, icon 16px, text 14/700 #0B5BF4); header block gap 16
padding-bottom 46; lead 17/1.7 #5D6675 centre; sections 100/100 (72 ≤1024,
56 ≤767) except hero 40/76 and services 84/84; backgrounds alternate
#F7F9FC/#FFF (how/anatomy/where/faq white explicit). Buttons 12px radius
padding 17/28 16/700 (family pattern). Mobile ≤767: card paddings 26/24,
stepped type sizes per LiteSpeed.

Metadata: title "eCommerce Checklists | Dazzle Commerce"; meta desc verbatim;
canonical /resources/checklists/; OG article, modified
2026-09-11T11:16:33-05:00; Twitter label1 "Time to read", data1 "Less than a
minute". "desktop" 0× outside data-settings — no stray added. 0 real tables.

## Corrections to parent brief / walkthrough

- **CTA IS A GRADIENT** (parent correction 2026-12-12) — gradient element
  `e3c640b` directly contains the CTA H2; earlier solid-navy prep note
  matched the wrong element. Verified by computed backgroundImage.
- **Library/anatomy card checks are BLUE** (#0B5BF4), not green — walkthrough
  claimed "3 green-check bullets". Hero/how checks ARE green (#0D9668).
- **Table shading is irregular**: body rows 2/6/8 shaded, not alternating
  (walkthrough claimed alternating). Reproduced exactly.
- Step numbers are 34px pills, not circles (walkthrough claim).
- Hero H1 is 45px (not the 53px Resources-index family size); hero padding
  40/76 with breadcrumb.
- Parent facts otherwise confirmed: 19 unique hrefs, 50 anchors, 11 images,
  FAQ 8, sequence "next three steps" + four cards, all 9 "Open the
  checklist →" hrefs match card titles.

## Images (11 slots: 10 reuse, 1 new)

Reuse (repo file → live slot): tli-checklists → chk-hero (same file Resources
index used for chk-hero); tba-checklist → chk-seo-card; tcb-cro → chk-cro-card;
epp-feed → mkt-figure; gdx-shopseo → shopseo-hero; bigcommerce-hero →
bigcommerce-agency-hero; ecommerce-development-hero →
ecommerce-development-hero; ecommerce-audit-hero → audit-hero; gdx-pdp →
pdp-hero; tli-roas → uk-paid-media (uk-land-paid viewed and rejected as too
abstract). All viewed against control alts.

New (generated, viewed, in public/images/): **chkx-howto.webp** (hand ticking
a printed checklist with a pen beside a laptop) for chk-howto — no repo reuse
matched the alt.

## Defects caught/fixed during build

- None in verify (first run PASS). Specificity trap avoided: labelled `<p>`s
  (Published tag, card link, step number/label) use `.chkx-*-card p.chkx-*`
  selectors; computed styles verified (tag pill, card link #0A4ED4 14.5/700,
  step pill, table header/situation H4 colours).

## Known gaps

- Created/reuse images are matching stand-ins, not pixel-identical; small
  invented on-screen text (gdx-shopseo "LUMIÈRE" branding + order figures;
  gdx-pdp "NORTHWIND" store + prices; tcb-cro checkout form text/figures;
  ecommerce-audit-hero "Q3 EXPENSES" sheet + calculator digits; tba-checklist
  dashboard figures; chkx-howto illegible checklist lines by design).
- tba-checklist/gdx-shopseo/gdx-pdp reuses are 4:3 (1792×1344) vs live
  ~3:2 slots — natural aspect kept (no aspect-ratio in live CSS), as on
  previous pages.
- FAQ `<button>` vs live H3, no aria-label (shared FaqAccordion gap).
- Closing-paragraph margin-top 24 is the family pattern (no margin in live
  element rule).
- Pill/card icons are closest Font Awesome equivalents.
