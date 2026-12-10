# eCommerce CRO guide — extraction note

Route: `app/guides/ecommerce-cro/page.tsx` · CSS prefix `.crg-*` (verified free: 0× in
`globals.css`, no `.tsx` use) · Live: https://dazzlecommerce.com/guides/ecommerce-cro/
Control: served HTML `live-guide-ecommerce-cro.html` (501,866 bytes, HTTP 200, WP page
ID 2123) + `live-rest.json`. Plain live URL works for this guide (unlike IEX/RET).

## Verdict: WHOLESALE variant (109th wholesale variant if parent confirms)

- `verdict.py` (all quoted walkthrough strings ≥12 chars): TOTAL 415 IN 274 OUT 141,
  OUT share 34%.
- Copy-only subset (sentence-like quoted strings, layout fragments excluded):
  TOTAL 215 IN 137 OUT 78, OUT share 36%.
- The walkthrough diverges from control across most sections: hero intro and caption,
  summary intro/points/closing, contents intro and card descriptions, before-you-start
  bodies, ch1–ch8 bodies/key takeaways/closings, worked-example bodies, framework
  intros/closings, takeaway items 1–5 and 7, takeaways close, go-deeper card 2 copy,
  CTA body. Built entirely from control copy.

## Verification (verify.py — PASS)

- Copy 439/439 control text nodes found in rendered clone innerText.
- Links 25/25 unique hrefs (41 occurrences in control `<main>`) exact.
- Images 7/7 loaded (naturalWidth > 0 after full slow scroll).
- Overflow 0px at 1440 and 390.
- CTA: computed `linear-gradient(125deg, rgb(11, 91, 244), rgb(10, 68, 196))`,
  radius 28px, H2 white.
- Eyebrows: 8/8 pill chips (bg #EFF4FD, radius 999px); summary eyebrow plain.
- Desktop padding @1440: hero 40/70, summary 66/24, chapters 50/40, services 84/84,
  CTA 90/100, all other sections 100/100.
- Literal escapes in built HTML: 0.
- Sticky index: position sticky, top 110px. Div-table header: white text on #091325.
- H sizes: H1 46px left, summary H2 27px left, section H2s 44px centre, chapter H2s
  30px left. Audience + Worked examples H2s centre (walkthrough's "all centred" claim
  proven correct in CSS for this page).
- `npm run build` exit 0.

## Walkthrough corrections proved in control (brief's corrections all confirmed)

- CTA button 2 "How our CRO works" → `/conversion-rate-optimization/`; `/how-we-work/`
  0× in `<main>`. Button 1 → `/contact/`. CTA IS a gradient
  (`linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28px, padding 72/56).
- "desktop" stray FALSE: 4 real occurrences inside `<main>` only (ch1/ch2 sentences +
  one checklist item); 0 after `</main>`. All four included verbatim.
- Metadata: title "eCommerce Conversion Rate Optimization Guide | Dazzle"; description
  "An eight-chapter eCommerce CRO guide: what a point of conversion is worth, where
  funnels leak, category, product, cart and checkout, testing and cadence.";
  canonical https://dazzlecommerce.com/guides/ecommerce-cro/; og image crg-hero.jpg
  1600×901; modified 2026-09-19T02:02:29-05:00; Twitter data1 "Less than a minute".
- Assessment links 0× in `<main>`. Zero real `<table>` tags — all div rows.
- Hero caption (control): "…It is leaving at a step nobody has measured." — the brief's
  "measured properly" was the walkthrough's variant; control wins.
- CTA body (control): "…then sizing the tests that your traffic can actually settle." —
  the brief's longer "actually resolve… If the arithmetic says…" version was the
  walkthrough's variant; control wins (single sentence, ends at "settle.").
- Ch4 product-photography paragraph (control): "Roughly in order of impact across the
  stores we have worked on. Your category may reorder the middle; imagery is first
  almost everywhere, which is why product photography is usually the cheapest
  conversion work available." — walkthrough's "Good product photography is usually the
  cheapest…" version is a variant. Rendered as a 13px grey centred after-para per its
  widget CSS (not body copy).
- Go deeper card 2 desc (control): "…that need engineering rather than an experiment."
  (walkthrough: "rather than merchandising" — variant).
- Takeaways close (control): "If you want a single first action: open your top category
  page on a mid-range phone and try to buy something." (walkthrough adds a second
  sentence "Whatever stops you is the work." — variant, not built).
- Related-card H3 links are absolute in control (3×); normalised to relative, as on RET.

## Per-section CSS proof (live-post-2123.css, 395,259 bytes)

- 12 top-level sections; paddings exactly the family pattern (see verify).
- Eyebrows: ALL EIGHT icon-list eyebrows are PILL chips — each sits in a parent
  container with border 1px #DCE8FE, radius 999px, bg #EFF4FD, margin-bottom 6px.
  The walkthrough's "Contents plain" and "Keep reading plain" claims are WRONG.
  Icons: Contents fa-camera, Before you start fa-flag-checkered, Worked examples /
  Take these / Frameworks / In summary fa-layer-group, Go deeper / Keep reading
  fa-forward. Summary eyebrow is plain small-caps (no pill container); summary card is
  the pale-blue panel with 4px blue left border, radius 4/20/20/4, padding 34px.
- H2s: H1 46px left; summary H2 27px left; contents/audience/examples/checklists/
  frameworks/takeaways/services/related H2s 44px centre; chapter H2s 30px left;
  CTA H2 44px centre white. Section-head wrapper padding-bottom 46px.
- Contents: 2-col grid (5aebda9, gap 20px). CRO DIFFERENCE vs RET: cards are a ROW —
  38px pale number tile (#EFF4FD, radius 10, padding 5/0, 14px/800/#0A4ED4) left of a
  text column (H3 17.5px, desc 14.5px, time 12.5px); card white, border #E6EBF3,
  radius 22px, padding 20px (RET: column layout, radius 18, padding 22).
- Audience: 3-col grid (gap 24px); icons fa-user-tie / fa-flask / fa-cart-shopping,
  all `elementor-view-framed` solid blue tiles left of H3. NOT WRITTEN FOR: #FFF7ED,
  orange 4px left border, radius 4/16/16/4, padding 24/26, label 12.5px #B45309.
- Sticky index: rail 5416f7f width 26%, sticky top 110px, desktop only; white card,
  border #E6EBF3, radius 18, padding 22; label CHAPTERS; links blue #0B5BF4.
- Chapters: standfirst 18px #1B2437/1.7; body 17.5px #5D6675/1.85; chapter H3 21px;
  eyebrow 12px #0A4ED4 + time 12px #6B7280; chapter padding 30px 0.
- Stat cards (ch1): 3-col grid (74cdbfb, gap 16px), 4 children = 3+1 wrap (same as RET);
  white, border, radius 16, padding 20, gap 5; H4 label 26px/800/#0A4ED4, value
  14.5px/700/#1B2437, note 13.5px #6B7280 (the H4 really is the big blue text on live).
- Div tables: header row bg #091325, radius 14 14 0 0, padding 14/20; body rows
  15/20, borders #E6EBF3, alternate #F7F9FC (rows 3, 5); columns 34/30/30.
  Table-block wrapper gap 11, padding 12/8. After-paras 13px centre #6B7280.
- Link-rows (ch2/ch4/ch7): row, space-between, centre, bg #F7F9FC, border #E6EBF3,
  radius 16, padding 20px (RET: 22/26). Para 15.5px #1B2437 + outline button.
- Chapter images (ch3/ch5/ch7): container gap 11, padding 12/8; img radius 16,
  shadow; captions centre 13px #6B7280.
- Expert View: navy #091325, radius 18, padding 28/26/30; sits AFTER ch8 inside the
  chapter column (container 2313abc padding 30/0 → reproduced as 30px top/bottom
  margins on `.crg-expert`).
- Worked examples: 3-col grid gap 22; cards white/border/radius 22/padding 24/26/22;
  label 11.5px #0A4ED4; Before/After box #F7F9FC radius 12 padding 16; footnote
  15px centre #6B7280.
- Checklists: 3-col grid gap 22; cards white/border/radius 22/padding 26/28/24/24;
  icons fa-magnifying-glass-chart / fa-bolt / fa-mobile-screen in solid blue tiles
  left of H3; items green fa-circle-check #0D9668 (walkthrough's "blue markers" WRONG),
  text 16px #5D6675.
- Frameworks: two white cards, border, radius 22, padding 30/32/30/30 (top 30,
  right 30, bottom 32, left 30 — RET was 30/32); label 11.5px #0A4ED4; H3 22px;
  intro 16px #5D6675; note 13px centre #6B7280; close 14px left #6B7280.
- Takeaways: white card, border, radius 22, padding 32/34/30/32; numbered tiles
  30px #EFF4FD radius 9; close 14.5px left #6B7280 below the card.
- Go deeper: 3-col grid gap 24; cards white/border/radius 22/padding 32; icon LEFT
  of H3 in a row (framed solid tile); icons identified by exact FA5.15.4 SVG path
  match: fa-flask (Conversion Optimization), fa-code (Development & Technology),
  fa-clipboard-check (Free eCommerce Audit).
- Related: 3-col grid gap 24; cards padding 18/18/24; time 12px/800/#0B5BF4;
  H3 18px; intro inside the head with inline tool link.
- Hero: bg #F7F9FC, 40/70; meta strip white, border, radius 16, padding 18/22;
  labels 11.5px #6B7280, values 15.5px #1B2437; buttons: Start reading fa-book-open
  (solid), Jump to the checklists fa-arrow-right (outline); hero image 16:9,
  radius 18, shadow; caption centre 13px #6B7280.
- No FAQ section. No FaqAccordion.

## Images

- NEW (generated, viewed, match live scenes/alts): `crg-hero.webp` (1600×900, 16:9 —
  hands holding a payment card + typing on a laptop at checkout, warm tones),
  `crg-browse.webp` (1536×1024 — laptop on a lap showing a category page with product
  tiles, hands visible, warm indoor light), `crg-checkout.webp` (1536×1024 — hands
  holding a payment card over a laptop keyboard on a checkout page),
  `crg-test.webp` (1536×1024 — person at a desk reviewing charts on a laptop,
  notebook and pen beside it).
- REUSED (same live file + scene proven vs this page's alts): `gdx-mkg.webp`
  (mkg-hero.jpg, marketing team reviewing charts), `ret-hero.webp` (ret-hero.jpg,
  store owner packing orders — same file as the RET hero), `gdx-ecs.webp`
  (ecs-hero.jpg, shopper browsing a category page on a laptop).
- Note: `gdx-crg.webp` already exists for the same live file crg-hero.jpg (Guides
  index card 3), but the brief required 4 new images and the hero here is 16:9
  while gdx-crg.webp is 3:2, so a new 16:9 hero was generated.

## Files

- `app/guides/ecommerce-cro/page.tsx` (new)
- `app/globals.css` — new `.crg-*` block immediately before `/* Footer */`
- `public/images/crg-hero.webp`, `crg-browse.webp`, `crg-checkout.webp`,
  `crg-test.webp` (new)
- `~/workspace/guide-ecommerce-cro/verify.py`, `verdict.py`, `extraction.md` (this file)

## Known gaps

- New images are stand-ins with small invented on-screen text/digits (e.g. faint
  card digits on crg-hero); no third-party brand text/livery reproduced.
- crg-browse shows product tiles but no visible "% badges" from the walkthrough scene.
- Hero/checkout/test images share the same model/setting (hands, knit sweater, coffee)
  — generated stand-ins, not the live photos.
- FAQ aria-label gap does not apply (no FAQ on this page).
