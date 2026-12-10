# Guides 04 — Marketplace Selling guide — extraction note

Route: `app/guides/marketplace-selling/` · live URL
`https://dazzlecommerce.com/guides/marketplace-selling/` · WP REST page ID **2135**
· control: `live-guide-marketplace-selling.html` (512,567 bytes, plain live URL
returned 200 — PRIMARY control) + `live-rest.json` (277,154 bytes) +
`walkthrough-report.md` (live walkthrough 2026-12-10 06:26–06:30 PST, desktop
1366×641 — structure only; build from served HTML).

**Status: built + locally verified, NOT pushed.** Build exit 0. verify.py
**33/33**. verdict.py **TOTAL 102 IN 72 OUT 30, OUT share 29% → WHOLESALE
variant** (would be the 107th wholesale variant if the parent confirms).

## Verification numbers

- Copy audit: **526/526** control `<main>` text nodes present in the built
  page (entity-aware normalisation; breadcrumb `›` separators skipped).
- Links: **41/41 exact** vs control `<main>` DOM, in order (relative
  normalisation applied to the 3 absolute related-guide hrefs in control).
- Images: **7/7** naturalWidth > 0 after full slow scroll
  (mpg-hero 1536×1024, mpg-listing 1536×1024, mpg-ops 1536×1024,
  mpg-measure 1536×1024, gdx-iex 2288×1088, gdx-epp 1792×1344,
  gdx-mkg 1792×1344).
- Overflow 0 at 1440 and 390. Literal `\u2014` / `\u2019` escapes: 0.
- CTA: gradient `linear-gradient(125deg, rgb(11, 91, 244), rgb(10, 68, 196))`,
  radius 28px, H2 white 44px centre.
- Eyebrows: contents pill `#EFF4FD` / 999px / blue; summary plain small-caps
  12.5px `#0A4ED4`, transparent background.
- Sticky index: `position: sticky; top: 110px`, white card radius 18px,
  links blue `#0B5BF4`.
- Section padding at 1440: hero 40/70, summary 66/24, contents 100/100,
  audience 100/100, chapters 50/40, examples 100/100, checklists 100/100,
  frameworks 100/100, takeaways 100/100, services 84/84, related 100/100,
  CTA 90/100 — all match LiteSpeed CSS.
- H1 46px left; chapter H2s 30px left; summary H2 27px left; all 8 section
  H2s 44px centre.
- Anchor ids: all 20 present (mpg-hero/summary/contents/audience/chapters/
  examples/checklists/frameworks/takeaways/services/related + 8 chapter ids).
- Hero lead paragraph: centre 13px/1.5 `#6B7280`, NOT italic.
- Takeaway box: `#EFF4FD`, border-left 4px `#0B5BF4`. Expert View: navy
  `#091325`, radius 18px. Meta strip: padding 18/22, margin-top 8px.
- Summary card: `#EFF4FD`, border-left 4px `#0B5BF4`, radius 4/20/20/4,
  padding 34/38/34/34.
- Framework One: white card, radius 22px, padding 30/32 (both frameworks
  are cards on this page, unlike IEX where only fw2 was).
- Div-table head cells: white 13.5px; body first cell 15px/700 `#1B2437`.
- Checklist item icons: green `#0D9668` (`fa-circle-check`, 18× in the
  checklists section). Audience/service icon tiles: solid `#0B5BF4` bg,
  `#EFF4FD` icon, radius 13px.
- Chapter image captions: centre 13px `#6B7280`.
- Breadcrumb rendered: Home › Resources › Guides › Marketplace Selling.
- Hero button 1 carries `fa-book-open` at left.

## Verdict detail — walkthrough vs control

The walkthrough is a **variant rendering**: 12 of its "verbatim" copy strings
and 14 of its link/anchor claims are absent from the served HTML. The page
was built from control (`main-text.txt`, extracted from `<main>`), so the
clone carries the CONTROL versions below, not the walkthrough's.

Walkthrough variant copy (OUT) → control version used in the clone:

1. Hero lead tail: walkthrough "…whether this channel should exist **for
   your business** at all." → control "…whether this channel should exist
   **for you** at all."
2. Summary intro tail: walkthrough "…which is why **the first chapters of
   this guide are about whether the channel fits at all, rather than how
   to run it**." → control "…which is why **so many launches stall in
   month four. They are a different business with a different margin, a
   different customer relationship and a different operational shape,
   running alongside the one you already have**."
3. Summary item 1 tail: walkthrough "…can **lose money on a
   marketplace**." → control "…can be **loss-making on a marketplace at
   the same price**."
4. Summary item 2 tail: walkthrough "…**Plan cash and staffing for the
   gap, not for the launch week**." → control "…if the catalogue and the
   ranking work **were done properly**."
5. Summary item 4 tail: walkthrough "…launch periods justify **targeted
   spend and steady state does not**." → control "…launch periods justify
   **targets you would never accept as a steady state**."
6. Summary item 5 tail: walkthrough "…and **treat marketplace buyers as
   rented demand**." → control "…and **treat anything you do get as
   upside**."
7. Summary close tail: walkthrough "…in the order we work through them
   **with clients**." → control "…in the order we work through them
   **when a store asks us about a new channel**."
8. Contents card 3 desc tail: walkthrough "…and what **the channel asks
   of operations**." → control "…and what **each option asks of
   operations**."
9. Contents card 6 desc tail: walkthrough "…cannot sensibly be judged
   **apart**." → control "…cannot sensibly be judged **apart on a
   marketplace**."
10. Ch1 body: walkthrough "…at the **price you can charge, with the
    operations you actually have**." → control "…at the **margin you
    sell it on, with the operation you currently have. Several genuinely
    good businesses should not open one, and finding that out in a
    spreadsheet is considerably cheaper than finding it out in month
    six**."
11. Ex2 outcome tail: walkthrough "…buys expensive **proof of that**."
    → control "…buys expensive **proof that it is a bad listing**."
12. Ex3 outcome tail: walkthrough "…After fees it was **barely breaking
    even**." → control "…After fees it was **the least profitable, and
    the budget moved accordingly**."

Walkthrough/brief link & anchor claims proven WRONG (all 0× in control
`<main>`; control versions used instead):

- Hero pill 2 → `/guides/?cat=marketplaces` → control
  `/marketplace-management-marketing/` (7× whole-doc).
- Hero button 2 → `#checklists` → control `#mpg-checklists` (1×).
- Ch3 anchor `#ch-choosing` → control `#ch-choose` (2×).
- Ch6 anchor `#ch-retail-media` → control `#ch-ads` (2×).
- Go deeper cards → `/services/marketplace-management/`,
  `/services/ecommerce-management/`, `/services/international-expansion/`
  → control bare slugs `/marketplace-management-marketing/`,
  `/ecommerce-management/`, `/international-ecommerce-expansion/`.
- Ch3 "Read the comparison" → `/comparisons/amazon-vs-walmart/` → control
  `/guides/comparisons/amazon-vs-walmart-marketplace/` (1×).
- Ch4 "Open the listing template" → `/templates/marketplace-listing/` →
  control `/resources/templates/marketplace-listing-template/`.
- Ch6 "Read the article" → `/insights/amazon-acos/` → control
  `/blog/cut-amazon-acos-campaign-architecture/` (no `/insights/` hrefs in
  control at all).
- Ch7 "Read the launch checklist" → `/checklists/marketplace-launch/` →
  control `/blog/marketplace-expansion-checklist/`.
- Related guide 2 → `/guides/ecommerce-ppc-paid-advertising/` → control
  `/guides/ecommerce-ppc/` (1×; absolute URL in source).
- **CTA button 2 is NOT `/how-we-work/`** (brief's claim, 0× in `<main>`;
  the 3× whole-doc count is header/footer nav). CTA container DOM proves
  "How our marketplace work works" → `/marketplace-management-marketing/`
  (with `fa-arrow-right` icon at right). CTA hrefs are exactly
  `['/contact/', '/marketplace-management-marketing/']`.
- **Related-intro "FBA profit" is NOT `/tools/fba-profit-calculator/`**
  (brief's claim, 0× in `<main>`). Control has exactly 1×
  `/tools/amazon-fba-profit-calculator/` and 1×
  `/tools/amazon-tacos-calculator/`.
- `/growth-assessment/` 0× anywhere. `/ecommerce-growth-assessment/` 3×
  whole-doc (header/footer only), 0× in `<main>` — the brief's "3×" was
  whole-document, not page-level; the clone correctly has none in `<main>`.
- `/sitemap_index.xml` 0×; Site Map `/site-map/` 4× whole-doc (footer).
- Header CTA is the shared Calendly `/30min` (1× in control); the
  walkthrough's `/contact/` claim is wrong. Header untouched.

Structural claims proven WRONG:

- CTA panel is a **gradient** (`data-settings`:
  `background_background: gradient`; LiteSpeed:
  `linear-gradient(125deg, #0B5BF4 0%, #0A44C4 100%)`), not solid navy.
- "desktop" appears 2× in control, BOTH inside JSON-blob sticky settings;
  0× after stripping `data-settings`; 1× in `<main>` raw, inside a
  `data-settings` attribute. No visible stray "desktop" text — NOT
  reproduced.
- ZERO real `<table>` tags in control. All "tables" are div rows.
- NO FAQ section. No FaqAccordion.
- Visible breadcrumb IS present (Home › Resources › Guides › Marketplace
  Selling; separators `&nbsp;&rsaquo;&nbsp;`, 3× `rsaquo`).
- Contents section HAS an eyebrow ("Contents" icon-list widget) inside a
  pill-chip wrapper — proven pill in LiteSpeed CSS.
- Chapter images DO have caption-styled paragraphs below them (0
  `<figcaption>`/`<figure>` tags, but centred 13px `#6B7280` paragraphs —
  the IEX chapter-img + caption pattern). Ch4/ch7/ch8 captions built as
  paragraphs.
- EXPERT VIEW is a navy card **inside** the ch8 container (proven by DOM
  ancestry), not a separate plain panel after ch8.
- Contents H2 "Eight chapters" is **CENTRE** 44px, not left.

## Page structure (13 sections, all verified vs control DOM / LiteSpeed CSS)

1. Hero `#mpg-hero` (container `acac3a1`, 40/70, `#F7F9FC`): breadcrumb,
   2 pills, H1 left 46px, intro 19px/1.7, 2 buttons (btn1 solid `#0B5BF4`
   with `fa-book-open` left; btn2 white outline with `fa-arrow-right`
   right), 4-item meta strip (8 chapters / 38 min read / 19 September 2026
   / Intermediate), hero image, lead paragraph (centre 13px, not italic).
   DOM order: meta strip → buttons → image → lead paragraph (same as IEX).
2. Executive summary `#mpg-summary` (container `c5ae29d`, 66/24, white):
   **pale-blue card** (inner `a62b46a`: `#EFF4FD`, border-left 4px
   `#0B5BF4`, radius 4/20/20/4, padding 34/38/34/34, gap 14; ≤767 padding
   26/22). Plain small-caps eyebrow "EXECUTIVE SUMMARY" 12.5px/800/1.1px
   `#0A4ED4` (NOT a pill). H2 left 27px "What this guide argues, in five
   points". Intro 17px/1.8. 5 numbered statements (icon-list, gap 13,
   `fa-circle-check` blue `#0B5BF4`, 16px/1.6 `#5D6675`). Closing 14.5px.
3. Contents `#mpg-contents` (container `7599ebd`, 100/100, `#F7F9FC`):
   pill eyebrow "Contents" (icon `e-fas-camera`), H2 centre 44px "Eight
   chapters", intro centre, 8 cards in a **2-column** grid (gap 20; 2-col
   ≤1024, 1-col ≤767). Card: white, 1px `#E6EBF3`, radius 22, padding 20.
   Number pill 38px wide, `#EFF4FD`, 14px/800 `#0A4ED4`. H3 17.5px left.
   Reading times 5,5,4,6,5,4,5,4 = 38.
4. Before you start `#mpg-audience` (container `7a31753`, 100/100, white):
   pill eyebrow "Before you start" (icon `e-fas-flag-checkered`), H2 centre
   44px "Who this guide is for", intro centre, 3 audience blocks in a
   3-col grid (gap 24; 2-col ≤1024, 1-col ≤767). Each card head is a flex
   row with a framed solid-blue icon tile LEFT of the H3 (icons
   `e-fas-user-tie`, `e-fas-store`, `fa-truck-fast`). "NOT WRITTEN FOR"
   box: `#FFF7ED`, border-left 4px `#F97316`, radius 4/16/16/4; label
   12.5px/800 `#B45309`; paragraph 16px/1.75. Ends "…If the base business
   is not stable, this is not the fix."
5. Sticky chapter index: sticky left-rail white card (label "CHAPTERS",
   8 links 01–08), `data-settings` sticky top / desktop / offset 110 /
   parent yes. Wrap flex row, gap 56; index 26% ≥768, 100% at 768–1024;
   chapters column 66%. Card: white, 1px `#E6EBF3`, radius 18, padding 22,
   gap 12. Label 12px/800/1.1px `#0A4ED4`. Links blue `#0B5BF4` (no
   link-colour rule in LiteSpeed files — IEX family treatment kept).
6. Chapters 01–08 (wrapper `#mpg-chapters`, container `d52c493`, 50/40,
   white): plain "CHAPTER 0N" eyebrow 12px/800/1.1px `#0A4ED4` + reading
   time 12px/700 `#6B7280`; H2 left 30px; lead 18px/1.7 `#1B2437`; H3
   21px/800; div-row tables (head navy `#091325`, radius 14 14 0 0, padding
   14/20; body rows alternate white/`#F7F9FC`, border 0/1/1 `#E6EBF3`,
   padding 15/20; **cell widths 34% / 30% / 30% ≥768**, 100% at 768–1024);
   after-table paragraphs centre 13px/1.5 `#6B7280`; link-rows (border 1px
   `#E6EBF3`, radius 16, padding 22/26, bg `#F7F9FC`, button white/2px
   `#D9E1EE`/radius 12, no icon); KEY TAKEAWAY boxes (`#EFF4FD`,
   border-left 4px `#0B5BF4`, radius 4/16/16/4, padding 24/28/24/26).
   Ch2 has a 6-item H4 cost stack (cards radius 16, padding 20; H4 26px
   blue; grid 3-col, gap 16). Ch3 has a 4-item numbered list + fulfilment
   div-table. Ch5 has a 5-item numbered launch list. Ch6 has H3 "The
   number that matters". Images in ch4/ch7/ch8 with caption paragraphs
   (img radius 16, shadow `0 16px 40px -14px rgb(9 19 37 /.2)`). EXPERT
   VIEW navy card inside ch8 (radius 18, padding 28/30/26; quote 18px/500
   white; label 12.5px `#93B4FF`; attr 14.5px `#AEBBD2`).
7. Worked examples `#mpg-examples` (container `7fa9f40`, 100/100,
   `#F7F9FC`): pill eyebrow "Worked examples" (icon `e-fas-layer-group`),
   H2 centre 44px "Three decisions, before and after", intro centre, 3
   cards (tag 11.5px/800/1.1px `#0A4ED4`; H3; Before/After box `#F7F9FC`
   radius 12 padding 16; outcome), footnote centre 15px/1.7. No images,
   no links. Grid 3-col, gap 22.
8. Three checklists `#mpg-checklists` (container `6817ea1`, 100/100,
   white): pill eyebrow "Take these with you" (icon `e-fas-layer-group`),
   H2 centre 44px, intro centre, 3 H3 cards each with subtitle + 6 items
   (green `fa-circle-check`, 18×). Card icon heads: solid-blue tile left
   of H3 (icons `e-fas-calculator`, `fa-rectangle-list`,
   `fa-heart-pulse`). Closing line centre 15px/1.7. Grid 3-col, gap 22.
9. Frameworks `#mpg-frameworks` (container `222fac1`, 100/100, `#F7F9FC`):
   pill eyebrow "Frameworks" (icon `e-fas-layer-group`), H2 centre 44px
   "Two frameworks worth keeping", intro centre. **Both frameworks are
   white cards** (radius 22, padding 30/32, gap 12). Fw1 H3 "The
   should-this-product-be-listed test" + 4-row div table + 2 paragraphs;
   fw2 H3 "The marketplace priority order" + 7 numbered steps + closing.
   Framework label 11.5px/800/1.1px `#0A4ED4`; H3 22px/800.
10. Key takeaways `#mpg-takeaways` (container `e60350f`, 100/100, white):
    pill eyebrow "In summary" (icon `e-fas-layer-group`), H2 centre 44px,
    intro centre, 8 numbered items in a white card (radius 22, padding
    32/34/30, gap 16), closing "single first action" paragraph inside the
    card (14.5px/1.65 `#6B7280`).
11. Go deeper `#mpg-services` (container `b596a3f`, 84/84, `#F7F9FC`,
    gap 40): pill eyebrow "Go deeper" (icon `e-fas-forward`), H2 centre
    44px "Where this work sits in the practice", intro centre, 3 service
    cards (white, radius 22, padding 32, gap 12). Icon **LEFT of the H3**
    in a flex row (gap 13; icons `e-fas-store`, `fa-boxes-packing`,
    `e-fas-globe`). H3 linked + "Read more →" link. Grid 3-col, gap 24.
12. Related guides `#mpg-related` (container `9cc05bd`, 100/100, white):
    pill eyebrow "Keep reading" (icon `e-fas-forward`), H2 centre 44px,
    intro centre WITH inline tool links (FBA profit →
    `/tools/amazon-fba-profit-calculator/`, Amazon TACoS →
    `/tools/amazon-tacos-calculator/`), 3 cards (image, H4 "Complete guide
    · NN min", H3 linked, body): International eCommerce Expansion Guide
    → `/guides/international-expansion/` (38 min), eCommerce PPC & Paid
    Advertising Guide → `/guides/ecommerce-ppc/` (38 min), The Complete
    Guide to eCommerce Marketing → `/guides/ecommerce-marketing/`
    (37 min). "All guides" → `/guides/` (white button, 2px `#D9E1EE`,
    radius 12). Grid 3-col, gap 24.
13. Final CTA (outer container `2cf0ec9`, 90/100; inner panel `2326eac`,
    radius 28, padding 72/56, gap 18, align center): **GRADIENT**
    `linear-gradient(125deg, #0B5BF4 0%, #0A44C4 100%)`. H2 white 44px
    centre "Want this run on your account rather than read about it?".
    Lead `#CFE0FE` 17px/1.7, max-width 640. Buttons: "Request a
    marketplace review" (white solid, `fa-calendar-days` left) →
    `/contact/`; "How our marketplace work works" (`fa-arrow-right`
    right) → `/marketplace-management-marketing/`.

## Meta (from control head)

- Title: "Marketplace Selling & Growth Guide | Dazzle Commerce" (note:
  "Dazzle Commerce", not "Dazzle").
- `description` (first tag, short): "An eight-chapter marketplace selling
  guide: channel fit, fees and margin, choosing a channel, listing quality,
  ranking, retail media, operations and reporting."
- `description` (second tag, evergreen): "An eight-chapter, evergreen guide
  to selling and growing on marketplaces: whether a channel fits your
  business at all, what the fees do to your margin, how listings rank, how
  retail media works, and the operational load nobody quotes for."
- og/twitter description = the short one; og:title/twitter:title = page
  title; og:url = https://dazzlecommerce.com/guides/marketplace-selling/;
  og:image = https://dazzlecommerce.com/wp-content/uploads/2026/09/mpg-hero.jpg
  (1600×1000); article:modified_time = 2026-09-19T02:10:59-05:00.
- Twitter `data1` = "Less than a minute" (proven in control head).
- Metadata follows the IEX pattern: evergreen text as `description`, short
  text as og/twitter description.

## Images

Control files (2026/09 jpgs) → clone files:

| Control | Clone | Status |
|---|---|---|
| mpg-hero.jpg — "Team packing marketplace orders together in a small eCommerce fulfilment workspace" | `mpg-hero.webp` (387,372 bytes, 1536×1024) | NEW, generated; scene viewed and confirmed (team packing orders at a bench in a small fulfilment workspace) |
| mpg-listing.jpg — "Seller preparing and photographing products for a marketplace listing" | `mpg-listing.webp` (245,264 bytes, 1536×1024) | NEW, generated; scene viewed and confirmed (seller photographing a product on white, camera on tripod, softboxes) |
| mpg-ops.jpg — "Two people packing and labelling parcels for marketplace fulfilment in a sunlit workspace" | `mpg-ops.webp` (377,564 bytes, 1536×1024) | NEW, generated; scene viewed and confirmed (two people packing and labelling parcels in a sunlit workspace) |
| mpg-measure.jpg — "Laptop showing marketplace performance analytics on a white desk" | `mpg-measure.webp` (242,074 bytes, 1536×1024) | NEW, generated; scene viewed and confirmed (laptop showing a marketplace performance analytics dashboard on a white desk) |
| iex-hero.jpg — "Container ship docked under port cranes, the physical reality behind cross-border eCommerce" | `gdx-iex.webp` (690,010 bytes, 2288×1088) | REUSE from Guides index (same live file, proven on Guides 03) |
| epp-hero.jpg — "Marketer reviewing an eCommerce paid advertising performance dashboard on a laptop" | `gdx-epp.webp` (532,682 bytes, 1792×1344) | REUSE from Guides index — **verified by viewing the actual file**: it DOES depict a marketer reviewing a Paid Advertising Performance dashboard on a laptop, so reuse is correct (the Google/TikTok/Meta whiteboard is only background detail). No new image generated for related card 2. |
| mkg-hero.jpg — "eCommerce marketing team reviewing channel performance charts in a planning meeting" | `gdx-mkg.webp` (364,956 bytes, 1792×1344) | REUSE from Guides index (same live file, proven on Guides 03) |

No `<figcaption>`/`<figure>` on any image (0× each in `<main>`).

## Files created / edited (NOT pushed)

- `app/guides/marketplace-selling/page.tsx` — NEW, 1,552 lines. Metadata +
  helpers + contents/summary/index/audience data; chapter data arrays; JSX
  hero/summary/contents/audience/chapters 01–04; chapters 05–08 with expert
  view; examples/checklists/frameworks/takeaways/services/related/CTA.
  Uses `mpg-*` classes throughout; SectionHead lead typed as ReactNode so
  the related intro carries inline links; hero button 1 has `fa-book-open`
  at left; CTA button 2 → `/marketplace-management-marketing/`; related
  intro FBA link → `/tools/amazon-fba-profit-calculator/`; summary wrapped
  in `.mpg-summary-card`; fw1 rendered as a white card
  (`.mpg-framework-one`); audience/checklist cards have icon-head rows;
  chapter images rendered with caption paragraphs inside
  `.mpg-chapter-img`.
- `app/globals.css` — NEW `.mpg-*` block (169 `.mpg-` rules) inserted
  immediately before `/* Footer */` (starts line 16178), mirroring the
  `.iex-*` block 1:1 with the MPG differences: `.mpg-meta` adds
  `margin-top: 8px`; `.mpg-summary-card` (pale-blue card) replaces the IEX
  plain-column summary rule; `.mpg-audience-head`/`.mpg-audience-icon` and
  `.mpg-checklist-head`/`.mpg-checklist-icon` icon-head rules;
  `.mpg-framework-one` card rule alongside `.mpg-framework-two`;
  `.mpg-lead a` link colour `#0B5BF4` for the related-intro links;
  framework H3 selector covers both framework cards.
- `public/images/mpg-hero.webp`, `mpg-listing.webp`, `mpg-ops.webp`,
  `mpg-measure.webp` — NEW (see table above).
- `~/workspace/guide-marketplace-selling/verify.py` — NEW (33 checks).
- `~/workspace/guide-marketplace-selling/verdict.py` — NEW (102 tests).
- `~/workspace/guide-marketplace-selling/extraction.md` — this file.

## CSS proof sources

- LiteSpeed CSS: `css/` (28 files fetched from the control HTML); the
  `elementor-2135` file (`css/9bef8ecdd1702099459c76838ba945c3.css`,
  423,265 bytes, 2,208 rules) carries the page rules; `css-proof.txt`
  holds the per-widget probes.
- PREFIX CHECK: `mpg-` was 0× in `app/globals.css` and 0× in
  `app/**/*.tsx` before writing — prefix is free, no collision.
- All 8 section eyebrows are pill chips — proven via the wrapper
  containers (`774d1d4`, `1f6121a`, `df4783a`, `abd772d`, `7838930`,
  `b4e9347`, `5fedb20`, `0942507`): bg `#EFF4FD`, border 1px `#DCE8FE`,
  radius 999px, padding 7/18/7/15, fit-content, row, centre. The icon-list
  widgets themselves carry only icon colour `#0B5BF4` and text 14px
  (13px ≤767).
- All 8 section H2s CENTRE 44px (36/30 responsive); summary H2 left 27px
  (25/22); chapter H2s left 30px (27/24); H1 left 46px (36/29). All section
  intros centre 17px/1.7 `#5D6675` (16px ≤767). Section heads: flex column,
  align center, gap 16, padding-bottom 46.
- Desktop section padding (72/72 ≤1024, 56/56 ≤767): hero 40/70, summary
  66/24, contents 100/100, audience 100/100, chapters 50/40, examples
  100/100, checklists 100/100, frameworks 100/100, takeaways 100/100,
  services 84/84, related 100/100, CTA 90/100.
- Hero: pills 12.5px/700/0.4px `#0A4ED4`; button 1 solid `#0B5BF4` white
  radius 12 padding 17/28 shadow, icon `e-fas-book-open` LEFT; button 2
  white 2px `#D9E1EE` border `#091325` text radius 12 padding 17/28 icon
  `e-fas-arrow-right` at right (`flex-direction:row-reverse`); hero image
  radius 18 shadow `0 16px 40px -14px rgb(9 19 37 /.2)`; hero intro 19px/1.7
  `#5D6675` max-width 800 left; breadcrumb 13.5px/1.6 `#6B7280` left; meta
  strip flex row gap 16/18 border 1px `#E6EBF3` radius 16 padding 18/22
  white **margin-top 8**; meta label 11.5px/800/1.1px `#6B7280`; meta value
  15.5px/700 `#1B2437`.
- Div-table: table-block container gap 11 padding 12/8; head row navy
  `#091325` radius 14 14 0 0 padding 14/20; body rows alternate white /
  `#F7F9FC`, border 0/1/1 `#E6EBF3`, padding 15/20, gap 8/10; cell widths
  **34% / 30% / 30% ≥768**, 100% at 768–1024; head cells 13.5px/700/0.4px
  white (first left, others centre); body first cell 15px/700 `#1B2437`
  left, others 15px/1.55 `#5D6675` centre. After-table paragraphs centre
  13px/1.5 `#6B7280`. Link-row container: row space-between center gap
  16/22 border 1px `#E6EBF3` radius 16 padding 22/26 bg `#F7F9FC`
  (≤767 padding 20); link-row para 15.5px/1.65 `#1B2437`; link-row button
  white `#091325` text 2px `#D9E1EE` border radius 12 padding 17/28 no icon.
- Takeaway box: bg `#EFF4FD`, border-left 4px `#0B5BF4`, radius 4/16/16/4,
  padding 24/28/24/26, gap 9; label 12.5px/800 `#0A4ED4`; text 16.5px/1.78
  `#1B2437`.
- Stack cards: radius 16, padding 20, gap 5, white; H4 26px/800/1.15/-0.8px
  `#0A4ED4` (24/23 responsive); label 14.5px/700 `#1B2437`; note 13.5px/1.55
  `#6B7280`. Stack grid `repeat(3, 1fr)`, gap 16 (2-col ≤1024, 1-col ≤767).
- Steps: number tile 30px `#EFF4FD` radius 9; step text 17.5px/1.85
  `#5D6675` (16.5px ≤767); steps gap 18 (12px in fw2, 13px in takeaways
  card); ch3/ch5/fw2 steps have lead + rest in ONE `<p>` with `<strong>`
  lead (proven in DOM).
- Bullets: disc list, gap 10, 17.5px/1.85 `#5D6675` (16.5px ≤767).
- All 9 icon tiles (audience ×3, checklist ×3, services ×3) identical:
  framed solid `#0B5BF4` bg, `#EFF4FD` icon, 20px, padding 13, radius 13
  (same as IEX `.iex-service-icon`).

## Known gaps

- New images are stand-ins with small invented on-screen text/digits
  (e.g. dashboard figures in mpg-measure); mpg-ops and mpg-hero show a
  similar-looking couple in different scenes/angles.
- Summary list gap (13px), checklist list gap (13px), bullets gap (10px),
  contents-text gap (6px) are family values, not separately probed.
- Sticky-index link colour had no rule in the LiteSpeed files, so the IEX
  blue-link treatment was kept.
- The related-intro link colour (`#0B5BF4`, underline on hover) is a
  family-standard choice, not separately probed.
- The walkthrough's "[tail flagged]" sentences were recovered exactly from
  control, not from the walkthrough's guesses — see the 12 control
  versions above (notably ex3 outcome: control ends "…the least
  profitable, and the budget moved accordingly.", not "barely breaking
  even.").
