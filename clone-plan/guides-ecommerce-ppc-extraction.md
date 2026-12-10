# eCommerce PPC guide — extraction note (Guides 07)

Route: `app/guides/ecommerce-ppc/page.tsx` · CSS prefix `.ppg-*` (section HTML ids stay `epp-*`)
Live: https://dazzlecommerce.com/guides/ecommerce-ppc/ · WP REST page ID 2117, modified 2026-09-18T06:10:13
Control: plain live URL works (HTTP 200, 497,041 bytes) + WP REST record (444,642 bytes).
13 sections, NO FAQ. Build exit 0.

## Verdict

**WHOLESALE variant** — my `verdict.py` (walkthrough quoted strings vs control):
TOTAL 338, IN 102, OUT 236, OUT share 70%.
Caveat: the script counts many short quoted fragments (table cells, UI labels) and
bullet-prefixed list items that cannot match control text, so the OUT share is inflated
relative to a full-sentence count; the direction is unambiguous — the walkthrough was
wrong about the summary, most chapter copy, several links, the CTA, the contents layout
and the eyebrows. Parent to re-run and use parent numbers.

## Verification (verify.py — PASS)

- Copy: **411/411** control `<main>` text nodes found in the clone's rendered innerText.
- Links: **24/24** unique hrefs (39 occurrences in control `<main>`) found.
- Images: **7/7** loaded (naturalWidth > 0) after full slow scroll.
- Overflow: 0px at 1440 and 390.
- CTA: `linear-gradient(125deg, rgb(11, 91, 244), rgb(10, 68, 196))`, radius 28px,
  H2 white; button 2 ghost (transparent bg, white text, border rgba(255,255,255,0.42)).
- Eyebrows: 8 pill chips (bg #EFF4FD, radius 999px); summary eyebrow plain.
- Padding @1440: hero 40/70, summary 66/24, chapters 50/40, services 84/84,
  contents/audience/examples/checklists/frameworks/takeaways/related 100/100, CTA 90/100.
- Literal escapes in built HTML: 0. H1 46px left, summary H2 27px left,
  section H2s 44px centre, chapter H2s 30px left.
- Sticky index: position sticky, top 110px. Div-table header: white text on #091325.
- PPC-specific: meta strip padding 16px; NOT WRITTEN FOR padding 24px 26px 24px 24px;
  pull-line centre 13px #6B7280; chapter link buttons plain (link-wrap transparent, no grey
  box); contents cards ROW layout (38px number tile); hero image 1792×1008 (16:9);
  chapter images have no captions.

## Control-proven facts used (all from served HTML / LiteSpeed CSS, not the walkthrough)

- Title: "eCommerce PPC & Paid Advertising Guide | Dazzle". Meta description:
  "An eight-chapter eCommerce PPC guide: profit maths, account structure, Shopping feeds,
  paid search, paid social, retail media, budget pacing and measurement."
  Canonical: https://dazzlecommerce.com/guides/ecommerce-ppc/. Twitter data1: "Less than a minute".
- Visible breadcrumb: Home › Resources › Guides › eCommerce PPC (final crumb plain).
  Breadcrumb rendered as `<nav>` with `›` separator spans (CRG structure).
- Meta strip is label/value pairs (CRG structure): CHAPTERS / 8 chapters,
  READING TIME / 38 min read, LAST UPDATED / 18 September 2026, LEVEL / Intermediate.
  Meta strip comes BEFORE the hero buttons in the DOM.
- Hero pills have NO icons. Hero buttons: "Start reading" → #ch-profit (fa-book-open),
  "Jump to the checklists" → #epp-checklists (fa-arrow-right).
- Hero pull-line is a standalone text widget directly after the hero image, NOT a caption:
  "The most expensive decisions in a paid account are made before anyone opens the ads manager."
  Centre, 13px desktop / 15px mobile, #6B7280.
- Summary: plain "EXECUTIVE SUMMARY" eyebrow (NOT a pill), H2 27px left, intro + 5 items
  + closing paragraph, inside the pale panel (border-left 4px #0B5BF4, radius 4px 20px 20px 4px,
  bg #EFF4FD, padding 34/34/34/38). Summary icons blue #0B5BF4.
- Contents: 2-col grid, ROW cards (38px number tile left + text column) — proved from the DOM
  (container 227f0b7 flex-direction:row, number container 6ba9f09 --width:38px, bg #EFF4FD).
  Times 4,5,6,4,5,4,5,5 = 38. Intro: "Read it in order the first time. After that, the chapter
  index is the useful part of this eCommerce PPC guide."
- Audience intro: "Written for the people who sign off the media budget, whether or not they build
  the campaigns." NOT WRITTEN FOR text: "People looking for a bidding trick. There is not one.
  Once bidding is automated, the remaining levers are the profit target, the product data, the
  structure and the creative — and all four are slower and duller than a trick."
  Audience icons: fa-user-tie, fa-rectangle-ad, fa-handshake (solid blue tile left of H3).
- Chapter eyebrow times are "4 min" / "5 min" / "6 min" (no "read"). Chapter 02 H2 is longer
  than its Contents card title ("Account architecture and eCommerce PPC strategy that survive
  automation" vs "Account architecture that survives automation") — both built verbatim.
- Chapter images (ch3/ch5/ch8) have NO captions; the following paragraph is a centre 13px
  "after-para" (Shopping performance… / Once targeting is automated… / Reconcile paid media…).
  All post-table paragraphs are also 13px centre after-paras, except Framework One's
  "On marketplaces, subtract referral…" (14px left, framework-close).
- Div-table heads: ch2 "Separate when / Why / Example"; ch3 "Field / What it decides /
  Common failure"; ch5 "Concept / What it argues / Works best when";
  ch8 "Layer / Question it answers / Cadence"; framework one "Contribution margin /
  Break-even ROAS / Target at 10% profit".
- Chapter link buttons are plain left-aligned outline buttons in a transparent wrapper —
  NO grey #F7F9FC box (the plain flex-column containers a462f7f/99a82bd/137a9aa/a8bcd67 have
  gap 0, padding 0, no background rule). Buttons: "Open the calculator" →
  /tools/break-even-roas-calculator/; "Open the Shopping template" →
  /resources/templates/google-shopping-campaign-template/; "Read the article" →
  /blog/cut-amazon-acos-campaign-architecture/; "Open the budget template" →
  /resources/templates/ppc-budget-template/.
- Ch4 landing paragraph verbatim (inline "eCommerce SEO guide" → /guides/ecommerce-seo/);
  ch4 also has H3 "Search terms, still" + paragraph (no link). Ch6 has NO takeaway;
  link paragraph: "Our article on cutting Amazon ACoS without losing volume covers the campaign
  architecture behind this chapter."
- Expert View after ch8 (navy #091325, radius 18px, padding 28/26/30/30; quote 18px/500 white;
  label 12.5px/800 #93B4FF; attribution 14.5px #AEBBD2): "We ask two questions of every paid
  media report. Does the sum of the channels equal the money in the bank, and does the report
  say what we should stop doing. Most reports fail both." — "Dazzle Commerce · Paid media team".
- Worked examples intro: "The three arguments that come up on almost every paid account we take
  over. Each one surfaced in an eCommerce PPC audit before it became a budget decision."
  Footnote AFTER the grid: "Anonymised from accounts we manage. The shapes recur; the numbers
  will not match yours exactly." Before/After are `<p><strong>Before</strong><br/>…</p>` pairs.
- Checklists intro: "Written to be worked through rather than read. Nothing here needs a tool you
  do not already have." Icons fa-calculator / fa-boxes-stacked / fa-chart-column (solid blue tile
  left of H3); items green #0D9668 fa-circle-check. Close: "Copy these into your own tracker.
  There is no download form and no email wall."
- Frameworks are white cards with "FRAMEWORK ONE" / "FRAMEWORK TWO" plain labels. Framework One
  intro: "One target across a mixed-margin catalogue is the most expensive simplification in
  eCommerce paid media. …" Framework Two intro: "When an account needs everything doing, the
  order matters more than the list. …" Framework Two close: "New platforms sit outside this
  order. Settle these seven on the channel you already run before opening another."
- Takeaways lead: "Eight sentences you could hand to somebody who is not going to read the guide."
  Close: "If you want a single first action: calculate contribution margin on your top product
  group and compare the break-even ROAS to the target currently set in the account."
- Go deeper lead: "Three services that pick up the chapters above." Icons fa-bullhorn / fa-store /
  fa-flask (solid blue tile left of H3). Slugs: /ecommerce-ppc/,
  /marketplace-management-marketing/, /conversion-rate-optimization/.
- Related intro: "The rest of the guide library, all published in full — and the [PPC budget
  calculator → /tools/ppc-budget-calculator/] if you want the spend in this guide sized against
  a target." Related H4s 37/38/38 min; images mkg/ecs/mpg in that order; "All guides" →
  /guides/ (fa-arrow-right icon). Related H3 links were absolute in control, normalised to
  relative (as on RET/CRG).
- CTA: H2 "Want this run on your account rather than read about it?", body "Our paid media
  engagements open by setting break-even ROAS from your contribution margin, then rebuilding
  structure and feed around it.", buttons "Request a paid media review" → /contact/
  (fa-solid fa-calendar-days, white bg blue text) and "How our PPC works" → /ecommerce-ppc/
  (fa-arrow-right, GHOST: transparent bg, white text, 2px border rgba(255,255,255,.42)).
  CTA IS a gradient (125deg #0B5BF4 → #0A44C4), radius 28px.
- "desktop": 0 real occurrences (2× inside data-settings JSON only). Assessment links 0× in
  `<main>`. Zero real `<table>` tags. No FAQ.

## Prefix decision

`.epp-*` is owned by the Batch 2 eCommerce Product Photography service page (140 rules in
globals.css, incl. `.epp-page.section h2 { 44px centre }`) — NOT used. `.ppg-*` was verified
free (0 in globals.css, 0 in any tsx) and is used for every page-scoped class. Section HTML
ids stay `epp-*` as control has them. The `.ppg-*` CSS block (264 lines) sits immediately
before `/* Footer */`, mirroring the CRG block 1:1 except the PPC deltas listed in its header
comment. No regression risk to the Product Photography page (no shared selectors).

## Image mapping

| Clone file | Source | Scene (viewed) |
|---|---|---|
| `epp-hero.webp` 1792×1008 | `gdx-epp.webp` centre-cropped (top offset 90px, window 90..1098) | Marketer reviewing a "Paid Advertising Performance" dashboard on a laptop; head and full dashboard kept |
| `epp-feed.webp` 1536×1024 | NEW (generated) | Team organising plain inventory boxes and checking stock in a fulfilment workspace |
| `epp-creative.webp` 1536×1024 | NEW (generated) | Creator recording a product video on a smartphone gimbal with ring light |
| `epp-measure.webp` 1536×1024 | NEW (generated) | Overhead view of a laptop showing paid media performance charts |
| `gdx-mkg.webp` 1792×1344 | REUSE (verified) | Team reviewing channel performance charts in a planning meeting |
| `gdx-ecs.webp` 1792×1344 | REUSE (verified) | Shopper browsing an online store category page on a laptop |
| `mpg-hero.webp` 1536×1024 | REUSE (verified) | Team packing marketplace orders in a fulfilment workspace |

All 4 new/crop images were viewed and confirmed to match their live alts. All 3 reuses were
viewed and confirmed against this page's alts (same live files as the Guides index / MPG pages).

## Known gaps

- Created images are matching stand-ins, not pixel-identical. `epp-hero.webp` (from `gdx-epp`)
  carries small invented on-screen text/digits and background brand text (Google/TikTok/Meta on
  the whiteboard, "ROAS 5x by June!" sticky note). The 3 new images carry small invented
  on-screen digits (dashboard figures on epp-measure, notebook text).
- `gdx-ecs.webp` shows an invented "aurelle" store name (pre-existing, from the Guides index).
- Framework cards, example cards, checklist cards, service cards and related cards use the CRG
  family's card paddings/radii (30/32/30/30 framework, 22px radius) — the prep CSS proof did
  not carry per-widget card padding for this page, so these are family-mirrored, not per-widget
  proved. Same for the Expert View 30px margins and the chapter-image wrapper padding (12px 0 8px).
- FAQ aria-label gap does not apply (no FAQ on this page).
- The `modifiedTime` in metadata uses the WP REST `modified` value with a -05:00 offset
  (site timezone assumption, as on CRG).

## Files created/edited (NOT pushed)

- `app/guides/ecommerce-ppc/page.tsx` (new)
- `app/globals.css` — new `.ppg-*` block immediately before `/* Footer */`
- `public/images/epp-hero.webp`, `epp-feed.webp`, `epp-creative.webp`, `epp-measure.webp` (new)
- `~/workspace/guide-ecommerce-ppc/verify.py`, `verdict.py`, `extraction.md` (this file)

## Corrections caught during this build (brief vs control)

The first draft was written from the brief/walkthrough summaries and contained invented
copy; every item below was caught by reading `control-text.txt` (484 nodes, served HTML) and
rewritten verbatim before verification:
- Ch1: standfirst, body paragraphs, H3 "Break-even ROAS in one line", after-para, takeaway,
  H3 "Three targets, not one", closing paragraph — all rewritten; invented "repeat purchase"
  paragraph removed.
- Ch2: standfirst, body, H3 titles ("Separate by margin, intent and priority",
  "Branded search, honestly", "Feeding automation properly"), table head, after-para,
  takeaway — rewritten; invented closing paragraph removed.
- Ch3: body, table head, after-para, takeaway, H3 "Segmenting the catalogue", link paragraph
  — rewritten.
- Ch4: lead (second clause restored), body, H3 titles, takeaway, H3 "Landing pages are part
  of the media buy", H3 "Search terms, still" + paragraph — rewritten/added.
- Ch5: body, H3 "Concepts, not variations", table head, after-para, takeaway, H3
  "Retargeting, in proportion" + body — rewritten.
- Ch6: body, H3 "What changes on a marketplace" added, link paragraph rewritten, invented
  takeaway and economics paragraph removed.
- Ch7: body, H3 "Pacing, plainly" added, takeaway, H3 "Scaling without breaking learning" +
  paragraph, link paragraph — rewritten/added.
- Ch8: body, H3 "Three layers, three jobs", table head, after-para, takeaway, H3 "Running an
  incrementality test without a data science team" — rewritten; invented intro and closing
  paragraphs removed.
- Section intros rewritten verbatim: Contents, Audience (+ NOT WRITTEN FOR), Examples (+ footnote
  moved after the grid), Checklists, Frameworks (both intros + both labels + Framework Two close),
  Takeaways lead, Services lead, Related intro.
- Structure fixes vs the first draft: meta strip is label/value pairs BEFORE the buttons (not
  icon+text after); summary is a pale panel card with a custom icon list (not shared check-list);
  contents cards are ROW layout (not column); audience/checklist/service icons sit in a solid
  blue tile LEFT of the H3; examples use Before/After `<p><strong>…</strong><br/>` pairs inside a
  pale box; frameworks are white cards with labels; chapter times are "4 min" (not "4 min read");
  breadcrumb is `<nav>` with `›` spans; CTA button 2 is GHOST (not outline) and button 1's icon
  is `fa-solid fa-calendar-days`; "All guides" has an fa-arrow-right icon; Expert View is a
  `<div>` (not `<aside>`) with `<strong>` attribution; sections carry `ppg-page section` classes
  and the page returns `<main>` (CRG structure).
- The brief's claim that contents cards are a COLUMN layout (RET-style) was WRONG — the second
  prep builder proved ROW layout from the DOM; the brief's own summary already recorded this
  correction and the build follows the DOM proof.
