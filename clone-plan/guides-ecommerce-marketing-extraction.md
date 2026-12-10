# eCommerce Marketing guide — extraction note

Route: `app/guides/ecommerce-marketing/page.tsx` · CSS prefix `.mkg-*` · 13 sections, NO FAQ
Live: https://dazzlecommerce.com/guides/ecommerce-marketing/ · Control: plain served HTML
(HTTP 200, 519,873 bytes, fetched 2026-12-10) + WP REST record (473,157 bytes, page
modified 2026-09-18T05:59:26, slug `ecommerce-marketing`, no `yoast_head_json`).

## Verdict — WHOLESALE variant (builder verdict.py)

TOTAL 313 IN 243 OUT 70, OUT share 22% (threshold 15%). Quoted strings found 401;
88 dropped as truncated ("[tail not fully visible]" / ellipsis endings). Caveat: the
OUT list still contains many non-sentence walkthrough fragments (e.g. "— 4 min 02 —",
"→ /guides/ ;", label/heading fragments) rather than standalone quoted sentences,
so the parent should re-run with the sentence-level clean method before recording
the wholesale count. The substantive OUT items are the proven walkthrough errors
listed below (CTA button 2, CTA colour, hero button 2 anchor, all three related
hrefs, hero intro, summary intro, section H2 alignments, eyebrow pill status,
sticky-strip claim, "desktop" stray claim).

## Verify — PASS

`npm run build` exit 0. Local page HTTP 200 at
http://localhost:4174/guides/ecommerce-marketing/ (server restarted during the run).
- Copy: 465/465 control text nodes found (after fixing two straight-vs-curly
  apostrophes: "competitors’ remarketing" ch4 step 5, "last year’s" checklist 1
  item 4 — both were U+0027 in the first draft, U+2019 in control).
- Links: 22/22 unique control hrefs (relative; the 3 absolute related H3s
  normalised to relative).
- Images: 7/7 naturalWidth > 0 after full slow scroll.
- Overflow: 0 at 1440 and 390. Literal escapes `\u2014` / `\u2019`: 0.
- CTA: gradient `linear-gradient(125deg, rgb(11, 91, 244), rgb(10, 68, 196))`,
  radius 28px, H2 white; button 2 ghost (transparent bg, white text, border
  rgba(255,255,255,.42)).
- Eyebrows: 8 pill chips (bg #EFF4FD, radius 999px) — Contents, Before you start,
  Worked examples, Take these with you, Frameworks, In summary, Go deeper,
  Keep reading. Summary eyebrow plain.
- Paddings @1440: hero 40/70, summary 66/24, chapters 50/40, services 84/84,
  CTA 90/100, contents/audience/examples/checklists/frameworks/takeaways/related
  100/100.
- Sticky index: position sticky, top 110px. Div-table header: first cell white on
  navy #091325.
- No stray "desktop" in rendered page text.
- H sizes: H1 46px left, summary H2 27px left, contents H2 44px, chapter H2s 30px
  left; audience/examples/checklists/frameworks/takeaways/services/related H2s
  all 44px CENTRE.
- MKG-specific: meta strip padding 16px; NOT WRITTEN FOR padding 24/26/24/24;
  hero caption centre 13px #6B7280; link-wrap transparent (no grey box);
  contents ROW layout (row wrapper present, 38px number tile); hero 1792x1120;
  ch3/ch7/ch8 images with centre captions; index links dark #1B2437 with blue
  bold number; TWO Expert Views, both navy #091325 — #1 inside ch2 (Growth
  strategy team), #2 inside ch8 (Analytics team); related label 11.5px; summary
  icons blue #0B5BF4; checklist icons green #0D9668; 4 stat cards in a 3-col grid
  (H4 26px blue #0A4ED4, value 14.5px bold #1B2437); related images all render
  16:10.

## Metadata (control)

- Title: "The Complete Guide to eCommerce Marketing | Dazzle" (ends "| Dazzle").
- Meta description: "An eight-chapter eCommerce marketing guide: unit economics,
  demand mapping, what each channel is for, conversion, retention, creative and
  measurement."
- Canonical: https://dazzlecommerce.com/guides/ecommerce-marketing/
- OG image: https://dazzlecommerce.com/wp-content/uploads/2026/09/mkg-hero.jpg,
  1600x1000. Twitter data1: "Less than a minute".
- Visible breadcrumb present: Home › Resources › Guides › eCommerce Marketing
  (plain final crumb; separators `&rsaquo;`, 3x).
- Zero real `<table>` tags; all tables are div rows.
- Section ids: mkg-hero, mkg-summary, mkg-contents, mkg-audience, mkg-chapters,
  mkg-examples, mkg-checklists, mkg-frameworks, mkg-takeaways, mkg-services,
  mkg-related. Chapter anchors: #ch-constraint, #ch-economics, #ch-demand,
  #ch-channels, #ch-conversion, #ch-retention, #ch-creative, #ch-measure.
  Checklists anchor #mkg-checklists 1x; #checklists 0x.
- Counts: `/ecommerce-growth-assessment/` 4x whole doc, 1x in `<main>` (ch1
  button); `/how-we-work/` 3x whole doc, 0x in `<main>`; `/contact/` 4x whole doc,
  1x in `<main>`; `/growth-assessment/` 0x; `/tools/` 0x in `<main>`; `/blog/` 0x
  in `<main>`; `/guides/comparisons/` 0x in `<main>`; "desktop" 2x raw HTML, both
  inside data-settings, 0x after stripping data-settings.

## Control-proven corrections (walkthrough WRONG — built from control)

- CTA button 2 "How our marketing works" → /ecommerce-marketing/ (service page).
  CTA button 1 "Request a marketing review" → /contact/.
- CTA panel IS a gradient (linear-gradient(125deg,#0B5BF4,#0A44C4), radius 28px).
- Hero button 2 "Jump to the checklists" → #mkg-checklists. Hero button 1 →
  #ch-constraint.
- Hero pill 2 "eCommerce Marketing" → /ecommerce-marketing/ (service page, NOT a
  self-link). Hero pill 1 "Complete guide" → /guides/.
- Related cards (all three walkthrough hrefs wrong): 1 "eCommerce Growth Guide" →
  /guides/ecommerce-growth/; 2 "The Complete Guide to eCommerce SEO" →
  /guides/ecommerce-seo/; 3 "eCommerce PPC & Paid Advertising Guide" →
  /guides/ecommerce-ppc/. Related H3s absolute in control, normalised to relative.
- Summary list is an ICON-LIST (5 fa-circle-check, blue #0B5BF4), NOT numbered,
  NOT six items.
- Ch1 "Run the growth assessment" button → /ecommerce-growth-assessment/ (1x in
  `<main>` — this page DOES link to the assessment, unlike other guides).
- Ch4 inline links: "category layer" → /ecommerce-seo/; "conversion work" →
  /conversion-rate-optimization/; "lifecycle" → /email-retention-marketing/.
- Ch5 "Open the CRO testing template" → /resources/templates/cro-testing-template/.
- Ch7 H2 longer than Contents title: "Creative, content and eCommerce content
  marketing examples worth copying" vs "Creative and content as the real lever".
- Ch1 H2 longer than Contents title: "Build the eCommerce marketing strategy from
  the constraint, not the channel" vs "Start from the constraint, not the channel".
- Ch4 standfirst longer than Contents desc (adds ", which is why eCommerce
  marketing channels should be chosen by job rather than by fashion."). Ch7
  standfirst longer than Contents desc (adds "— the eCommerce content marketing
  examples in this chapter are chosen to show that gap rather than to look
  impressive.").
- Go deeper cards use bare slugs: /ecommerce-marketing/,
  /conversion-rate-optimization/, /email-retention-marketing/. "Read more" links
  match H3 hrefs.
- Meta strip is label/value pairs BEFORE the buttons in control DOM.
- NO pale sticky hero-button strip under the header — 0 sticky occurrences in the
  hero section; walkthrough claim is NOT in the control DOM. Not built.
- "desktop" stray FALSE — 0 after stripping data-settings. Not built.
- Hero intro (brief-vs-control conflict #1): the brief's "verified in full"
  version ("...a way to decide which channel, in which order, and what it has to
  earn to be worth keeping.") is 0x in raw HTML and 0x in REST — a rendered-page
  A/B variant. Control node 0010 built instead: "...how to work out which
  constraint is actually holding your store back, what each channel is genuinely
  for, and how to tell whether any of it worked once attribution stopped being
  reliable."
- Summary intro (brief-vs-control conflict #2): the brief claimed the intro is
  only "eCommerce marketing is not a channel problem. It is a constraint problem
  wearing a channel costume." and that this sentence is ALSO the first summary
  item. Control node 0024 is a LONGER paragraph (adds: "Stores that grow
  reliably are not the ones running the most channels; they are the ones that
  identified the single thing limiting them, fixed it, and only then spent money
  on top of a machine that converts and retains. That ordering is the whole
  eCommerce marketing strategy argument in one paragraph."), 1x in raw HTML.
  Node 0025, the first list item, is a different sentence ("There is one binding
  constraint at any moment — traffic, conversion, margin or repeat rate. Spending
  on the other three is expensive theatre."). Built with the long intro + five
  distinct items.

## Per-section CSS proof (elementor-post-2105, live-18.css; full detail in css-proof.md)

- Prefix `.mkg-*` verified FREE: 0 in app/globals.css, 0 in tsx (only a
  `#mkg-checklists` href in app/guides/page.tsx, not a class). The eCommerce
  Marketing service page does NOT own `mkg-` classes.
- Paddings: hero 40/70, summary 66/24, contents/audience/examples/checklists/
  frameworks/takeaways/related 100/100, chapters 50/40, services 84/84, CTA
  90/100 — exactly the family values.
- H2s: H1 46px left (51faec7, Plus Jakarta Sans 800, ls −1.5px, #091325);
  summary H2 27px left; Contents H2 44px centre; Audience H2 44px CENTRE
  (walkthrough said left — wrong); chapter H2s 30px left (all 8, ls −.6px);
  Examples, Checklists, Frameworks, Takeaways, Services, Related, CTA H2s all
  44px CENTRE (walkthrough said Examples/Checklists/Frameworks/Services were
  left — wrong on all four).
- Eyebrows: all 8 section eyebrows ARE pill chips (border 1px #DCE8FE, radius
  999px, padding 7/7/15/18, margin-bottom 6px) — Contents, Before you start,
  Worked examples, Take these with you, Frameworks, In summary, Go deeper, Keep
  reading. EXECUTIVE SUMMARY, CHAPTER 0N, EXPERT VIEW, FRAMEWORK ONE/TWO,
  NOT WRITTEN FOR are plain.
- Contents cards are ROW layout (PPC/CRG-style): 2-col grid, card white 1px
  #E6EBF3 radius 22px padding 20px, inner row flex-direction:row gap 8px 14px,
  number tile 38px bg #EFF4FD radius 10px padding 5px 0, number 14px/800 #0A4ED4,
  H3 17.5px/800 #091325, desc 14.5px #5D6675, time 12.5px/700 #6B7280.
- Hero: bg #F7F9FC, padding 40/70; intro 19px/400 #5D6675 lh 1.7 max-width 800px;
  breadcrumb 13.5px #6B7280; pills are text-editor widgets in pale containers
  (bg #EFF4FD, fit-content) — NO icons (like SEO); pill text 12.5px/700 #0A4ED4;
  meta strip white bg, padding 16px, gap 16px 18px; meta items columns 22% wide;
  meta label 11.5px/800 #6B7280 ls 1.1px; meta value 15px; meta strip BEFORE the
  buttons in DOM. Hero buttons: btn1 bg #0B5BF4 radius 12px padding 17px 28px
  shadow `0 10px 26px -6px rgb(11 91 244 /.42)` white text row; btn2 bg #FFF
  border 2px #D9E1EE radius 12px color #091325 row-reverse. Hero image radius
  18px, shadow `0 16px 40px -14px rgb(9 19 37/.2)`; hero caption centre 13px
  #6B7280.
- Sticky index: only ONE sticky element in `<main>` — container 6f6e949, sticky
  top, desktop only, offset 110, column layout, gap 16px, width 26% desktop /
  100% mobile, sits before the chapters. Index label 12px/800 #0A4ED4; index link
  14px/400 #1B2437 lh 1.45.
- Summary panel: bg #EFF4FD, border-left 4px #0B5BF4, radius 4px 20px 20px 4px,
  padding 34/34/34/38 desktop; icon-list icon colour/fill #0B5BF4, text 16px/1.6
  #5D6675; summary intro 17px #1B2437; summary close 14.5px #6B7280.
- Chapter eyebrow 12px/800 #0A4ED4 ls 1.1px; standfirst 18px/400 #1B2437 lh 1.7;
  chapter body 17.5px/400 #5D6675 lh 1.85; chapter H3 21px/800 #091325 ls −.3px.
- Div tables: header row bg #091325 padding 12px; header text 13.5px/700 #FFF
  ls .4px.
- KEY TAKEAWAY callout: bg #EFF4FD, border-left 4px #0B5BF4, radius 4px 16px 16px
  4px, padding 24/24/26/28, gap 9px; label 12.5px/800 #0A4ED4; text 16.5px/400
  #1B2437 lh 1.78.
- Expert Views — BOTH navy #091325 (walkthrough's "light-tinted panel with left
  accent" is WRONG): #1 container 8100039 (in/after ch2), #2 container 693e883
  (in/after ch8); radius 18px, padding 28/26/30/30, gap 12px; label 12.5px/800
  #93B4FF; quote 18px/500 #FFF lh 1.7; attr 14.5px #AEBBD2 (strong white).
  #1 sits after the ch2 "four numbers" paragraph (node 0164); #2 sits after the
  ch8 "reporting set" list (node 0396), at the end of ch8.
- Stat cards (ch2): grid repeat(3, 1fr) desktop, 2-col tablet, 1-col mobile,
  gap 16px (4 cards, 3+1 wrap); card white border 1px #E6EBF3 radius 16px
  padding 20px gap 5px; label H4 26px/800 #0A4ED4 (the label is the big blue
  text); value 14.5px/700 #1B2437; sub-label 13.5px/400 #6B7280. Stat caption
  centre 13px #6B7280 ("A worked example on a typical 33% contribution product.
  The second number is the one that decides whether a channel is affordable.").
- Step numbers: tile bg #EFF4FD radius 9px width 30px padding 3px; number text
  14px/800 #0A4ED4 centred.
- Section lead (Contents intro): centre 17px/400 #5D6675 lh 1.7.
- NOT WRITTEN FOR label: 12.5px/800 #B45309 (amber) ls 1.1px.
- Audience card: white border 1px #E6EBF3 radius 22px padding 26/26/24/24 gap
  12px; icon tile elementor-view-framed → solid bg #0B5BF4, font-size 20px,
  padding 13px, radius 13px.
- Example card: white border 1px #E6EBF3 radius 22px padding 24/26/22/22 gap
  12px; label 11.5px/800 #0A4ED4.
- Checklist card: white border 1px #E6EBF3 radius 22px padding 26/28/24/24 gap
  12px; item icons #0D9668 green, text #5D6675.
- Framework card: white border 1px #E6EBF3 radius 22px padding 30/32/30/30 gap
  12px; framework label 11.5px/800 #0A4ED4.
- Service card: white border 1px #E6EBF3 radius 22px padding 32px gap 12px.
- Related card: white border 1px #E6EBF3 radius 22px padding 18/24/18/18 gap
  10px.
- Chapter image captions: centre 13px #6B7280.
- CTA buttons: btn1 white bg #FFF blue text #0B5BF4 radius 12px padding 17px
  28px icon before text (row) gap 10px; btn2 transparent bg white text 2px
  border rgba(255,255,255,.42) radius 12px row-reverse. "All guides" button:
  white bg navy text #091325 2px border #D9E1EE radius 12px row-reverse. Ch1
  button and ch5 button: white bg navy text 2px border #D9E1EE radius 12px,
  NO icon.
- Icons — exact FA 5.15.4 path matches, confirmed by live `e-fas-*` SVG class
  names: hero btn1 fa-book-open, btn2 fa-arrow-right; Contents eyebrow
  fa-camera; Before-you-start eyebrow fa-flag-checkered; audience cards
  fa-user-tie, fa-chart-line (NOT fa-sitemap), fa-handshake; Worked examples /
  Take these with you / Frameworks / In summary eyebrows fa-layer-group;
  checklist card icons fa-compass, fa-list-check (FA6 class), fa-triangle-
  exclamation (FA6 class); Go deeper eyebrow fa-forward; service cards
  fa-bullseye, fa-flask, fa-envelope-open-text; Keep reading eyebrow fa-forward;
  All guides fa-arrow-right; CTA btn1 fa-calendar-days, btn2 fa-arrow-right.
  Summary icon-list `fas fa-circle-check` (blue #0B5BF4); checklist items
  `fas fa-circle-check` (green #0D9668).

## CSS block

`.mkg-*` block in app/globals.css immediately before `/* Footer */` (lines
17490–17757 approx, 268 lines, 292 `mkg-` occurrences). Mirrors the `.ecs-*`
block 1:1 with exactly these proven differences:
1. `.mkg-meta` padding 16px (ECS uses 18px 22px RET values).
2. Contents cards ROW layout (PPC structure: `.mkg-contents-row` flex row +
   `.mkg-contents-text` column, 38px number tile) instead of ECS COLUMN layout.
3. New `.mkg-stat-*` rules mirroring the unused `.ecs-stack-*` rules (grid
   repeat(3,1fr) gap 16px; card border 1px #E6EBF3 radius 16px padding 20px;
   h4 26px/800 #0A4ED4; value 14.5px/700 #1B2437; note 13.5px #6B7280).
4. `.mkg-related-img` adds `aspect-ratio: 16 / 10; object-fit: cover;` — a
   deliberate MKG-specific deviation from the ECS related-img rule (width 100%,
   height auto): the three related images are mixed-aspect reuses (gdx-grw 4:3,
   ecs-hero 16:10, epp-hero 16:9) while live shows all related images at 16:10
   (1024x640). Parent to judge.
5. Header comment notes TWO Expert Views (ch2, ch8), both navy.
No stale `ecs-`/`epp-` selectors in the block (grep-verified). Global `.section`
rule and shared Header/Footer untouched.

## Images

7 images, 4 new + 3 reuses. All new images viewed by the builder after
generation/crop; parent must view them too before the push.
- `mkg-hero.webp` 1792x1120 (16:10) — centre-crop of `gdx-mkg.webp` (1792x1344
  4:3), crop box (0, 112, 1792, 1232), PIL quality 90. Scene matches alt
  "eCommerce marketing team reviewing channel performance charts in a planning
  meeting" (performance report + blurred team in background preserved). Follows
  the PPC/SEO hero-crop pattern. Hash `9b5e4cd4ce2befed17c1bb518f9b6046b45a0ed5`.
  Known gap (inherited from gdx-mkg): invented on-screen text ("Performance
  Overview", "$10.3M", "+22% YoY", etc.).
- `mkg-channels.webp` 1536x1024 (new) — laptop showing a homeware online
  storefront + smartphone showing a fashion storefront side by side; matches
  alt. Small invented/garbled on-screen storefront text. Hash
  `07a25ee78f3645e14ece8de7640965e9ba1e8149`.
- `mkg-creative.webp` 1536x1024 (new) — woman filming a candle product on a
  smartphone gimbal; exact match. Hash
  `e84d2f0658db1c7a07b92189555bd8542e835b25`.
- `mkg-measure.webp` 1536x1024 (new) — laptop showing "Marketing Performance"
  graphs beside a printed "Channel Report"; matches alt; small invented digits.
  Hash `dc6fa36196a4e445b14e12d67ade86ca73f0fd14`.
- Reuse `gdx-grw.webp` 1792x1344 — laptop showing performance graphs beside
  stacked cardboard boxes in a small eCommerce office; exact match.
- Reuse `ecs-hero.webp` 1792x1120 — shopper browsing an online store category
  page on a laptop; exact match; inherits invented "aurelle" store name/prices.
- Reuse `epp-hero.webp` 1792x1008 — marketer reviewing a "Paid Advertising
  Performance" dashboard on a laptop; exact match; inherits invented digits +
  Google/TikTok/Meta whiteboard text.
- Related-card aspect: live shows all related images at 16:10 (1024x640); the
  clone forces 16:10 via CSS (see §CSS block, difference 4). Next.js Image
  dimensions passed: gdx-grw 1792x1344, ecs-hero 1792x1120, epp-hero 1792x1008.
- Dead `media-generation-*.json` sidecars in public/images/ deleted (including
  old ones from the SEO build — local-only).

## Files

- `app/guides/ecommerce-marketing/page.tsx` — 1,614 lines, 67,468 bytes.
  Hash `66534a2761a58962703283fa1449a2b149b8a552`.
- `app/globals.css` — `.mkg-*` block added before `/* Footer */`.
  Hash `61836da651fc4a12aaf34a4d697042d6bc74d980`.
- `~/workspace/guide-ecommerce-marketing/verify.py` — verify PASS.
- `~/workspace/guide-ecommerce-marketing/verdict.py` — TOTAL 313 IN 243 OUT 70
  (22%), WHOLESALE by threshold; see caveat above.
- `~/workspace/guide-ecommerce-marketing/extraction.md` — this note.
- `~/workspace/guide-ecommerce-marketing/control-text.txt` — 548 text nodes
  (34,658 bytes); the build was written ONLY from this extraction.
- `~/workspace/guide-ecommerce-marketing/css-proof.md` — per-widget LiteSpeed
  CSS proof (161+ lines).

## Structure notes for the parent

- 13 sections, no FAQ, no FaqAccordion, no FAQ CSS.
- Bullet lists are `<ul style="padding-left:22px;margin:0">` with `<strong>` leads
  and `margin-bottom:10px` items in control; the clone's `Bullets` component
  renders `<strong>{lead}</strong>{rest}` with NO added space — rests carry
  their exact leading separators (ch2 item 1 joins with a comma ", by product
  group…"; a space would render "percentage,"). `Steps` uses the ECS pattern
  with a space after `</strong>`.
- Numbered step lists (ch1 steps, ch4 order, framework two, takeaways) are
  container-based rows in control, NOT `<ol>`/`<ul>`; the clone renders them
  with the ECS `Steps` component (ordered `<ol>` with `.mkg-step-num` tiles),
  as on prior guides.
- Takeaway items are plain text, no `<strong>`.
- The ch2 stat grid wraps 3+1 (4 cards in a 3-col grid).
- The `Bullets` rest for ch4 order step 5 and the checklist-1 item 4 needed
  curly apostrophes (U+2019) — fixed after the first verify run (463/465 →
  465/465).
- NOTHING pushed. No edits to STATUS.md / RECORD_REGISTER.md / MEMORY.md /
  Header / Footer. Parent to do: view new images, upload images, push code,
  append records, push records + extraction, add sync entries, update MEMORY.md.

## Known gaps

- Created images are stand-ins with small invented on-screen text/digits (see
  per-image notes above); hero inherits gdx-mkg's invented figures.
- Framework/example/checklist/service/related card paddings are family-mirrored
  from ECS (every MKG card/container padding measured equals the ECS value, so
  this is proven, not assumed — see css-proof.md).
- The `.mkg-related-img` aspect-ratio rule is a deliberate deviation from the
  ECS related-img rule (see §CSS block, difference 4).
