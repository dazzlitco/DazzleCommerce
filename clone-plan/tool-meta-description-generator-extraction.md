# Meta Description Generator — extraction note

Live page: https://dazzlecommerce.com/tools/meta-description-generator/
Control elementor page id: 2262. Live HTML fetched 2026-12-08 (347,107 bytes, `live-fresh.html`).
Walkthrough (live rendered, device browser, 2026-12-08 03:48–03:56 PST, task bfe367ba):
`~/workspace/tool-meta-description-generator/walkthrough-report.md`.
Control copy: `control-copy.txt` (114 lines; 4 runtime-only strings — "Copied",
"Add a primary keyword to generate options.", "Generate options above to preview
one here.", pre-JS title "Merino Wool Socks | Your Brand" — are verified by
`func_test.py`, not the copy audit).

Route: `app/tools/meta-description-generator/page.tsx` + `Generator.tsx`
(client component porting the live inline script 1:1). CSS prefix `.tmd-*`
in `app/globals.css`, immediately before `/* Footer */`, mirrored on the real
`.tpd-*` block (lines ~12207–12331).

## Control-proven corrections vs the walkthrough

- ALL 6 H2s CENTER 44px/800/1.15/-1px (walkthrough "LEFT" FALSE on every section).
- ALL 5 section eyebrows are pale pill chips #EFF4FD/#DCE8FE/999px/7-18-7-15
  with icons (generator fa-layer-group, reading fa-book-open, getting-it-wrong
  fa-layer-group, FAQ fa-circle-question, next fa-forward) — walkthrough's
  "plain small caps, left-aligned" FALSE.
- Hero pills BOTH pale #EFF4FD/#E6EBF3/999px/6-13 with blue #0A4ED4 text
  (walkthrough's "dark navy/black pill + blue pill" FALSE).
- Hero DOM order is stat strip → buttons (walkthrough's "stat strip directly
  under the buttons" FALSE — same as the product page).
- Getting-it-wrong cards are NOT numbered 01–04 (the "01" hit was inside an
  SVG path) — they carry FA icon tiles (fa-puzzle-piece, fa-truck,
  fa-credit-card, fa-chart-pie), all `elementor-view-framed` = SOLID BLUE
  #0B5BF4 bg with pale #EFF4FD icon, 46px (20px icon, 13px padding, radius 13px).
- Getting-it-wrong grid is `repeat(3, 1fr)` desktop (2 tablet, 1 mobile) —
  walkthrough's "two-column grid" FALSE (tablet layout).
- CTA IS the bright blue gradient panel (walkthrough right here):
  `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28px, padding 72/56.
- FAQ 6/6 from JSON-LD matches the walkthrough exactly.
- Footer intro on this page is the LONG version (matches the shared Footer).

## Page shape (7 sections)

1. **Hero** (0654785; breadcrumb Home › Resources › Tools › Meta description
   generator; pills "Generator" + "SEO"; H1 45px/800/1.12/-1.5px LEFT; lead
   19px/1.7 #5D6675 max-width 800 left; stat strip INPUTS Six / RUNS IN Your
   browser / EMAIL REQUIRED No / DRAFTS PER RUN Five — white card radius 16
   padding 18/22 margin-top 8, items 22% wide, label 11.5px/800/ls 1.1px
   #6B7280, value 15.5px/700 #1B2437; buttons "Go to the generator" → #md-gen
   (fa-calculator) + "All tools" → /tools/ (fa-arrow-right); hero image below
   full-width radius 18 + shadow `0 16px 40px -14px rgb(9 19 37 /.2)` +
   centered caption 13px #6B7280; hero padding 40/70 bg #F7F9FC, gap 14px;
   image wrap padding-top 34px gap 10px; buttons row gap 14 margin-top 14).
2. **Generator** (4c43d9b, id #md-gen; H2 "Five drafts, measured against what
   Google will actually display"; intro CENTER 17px/1.7; 6 inputs in
   `.dzg-grid` `repeat(auto-fit,minmax(210px,1fr))` gap 16 inside the white
   `.dzg` box (border 1px #E6EBF3, radius 20, padding 30, shadow
   `0 18px 44px -18px rgb(9 19 37 /.16)`); labels 14px/700 #091325; hints
   12.5px #6B7280; inputs 16px #091325, border 1px #D9E1EE, radius 10,
   padding 12/14; buttons "Generate five options" (blue) + "Clear"
   (white/blue alt), 15px/700 radius 10 padding 13/20; 5 draft cards (border
   1px #E6EBF3, radius 14; top row bg #F7F9FC padding 10/16, "Option N"
   12.5px/700 uppercase ls.4px #1B2437, meter 12.5px #6B7280 tabular-nums,
   b.ok #0D9668 / b.no #B45309; body 15.5px/1.65 #091325 padding 16; actions
   row padding 0 16/14, buttons 13px/700 radius 8 padding 8/12 border 1px
   #D9E1EE; warn span 12.5px #B45309); Google preview box below (margin-top
   22, border 1px #E6EBF3, radius 14, padding 18, bg #F7F9FC; label "How the
   best one looks in Google" 12.5px/700 uppercase ls.4px #1B2437 — CSS-
   uppercased, HTML text is sentence case; URL 13px #0D6B2F; title 19px
   #1A0DAB; desc 14px #4D5156 lh 1.58); "Why 155 characters." note
   (margin-top 18, 14px/1.7 #6B7280, strong #1B2437).
3. **Reading it** (aba9e83; H2 "The character count is a display limit, not a
   rule"; para 1 INSIDE the centered header block, CENTER 17px/1.7; paras 2–3
   LEFT 17px/1.78 in the 52% text column + 3-item checklist with GREEN
   #0D9668 fa-circle-check icons 19px, text #5D6675; image 43% right radius
   18 + shadow; split row space-between align center gap 48 margin-top 8).
4. **Getting it wrong** (afa696d; H2 "Four ways a meta description wastes its
   space"; intro CENTER 17px/1.7; 4 cards white/1px #E6EBF3/radius 22/padding
   26/24/28, column gap 12, icon+H3 row gap 13, H3 19px/800/1.28/-.4px LEFT,
   body 15.5px/1.7 LEFT; closing line CENTER 15px/1.7 #6B7280 with links →
   /guides/ecommerce-seo/ + /resources/templates/product-description-template/).
5. **FAQ** (a1ea29b; H2 "Meta description FAQs"; intro "The questions this
   tool usually raises."; 6 Q&A single-open `<details>/<summary>` accordion
   with h3 titles and plus/minus icons, aria-label "Accordion. Open links
   with Enter or Space, close with Escape, and navigate with Arrow Keys";
   title 17px, item radius 16, padding 22/26, item title bg #FFF border 1px
   #E6EBF3; **FAQ container has NO width rule in control — full container
   width**, same as the product page per the tpd CSS comment).
6. **Next** (2babf94; H2 "Related tools and reading"; 3 cards white/1px
   #E6EBF3/radius 22/padding 18/24/18/24, column gap 10, image radius 12, H4
   12px/800/ls 1px #0B5BF4, H3 18px/800/1.35/-.4px with link #091325, body
   14.5px/1.6; grid 3-col gap 24; "All guides" → /guides/ outline rectangle
   button centered below, margin-top 30, fa-arrow-right).
7. **Final CTA** (4607c39; padding 90/100; inner container 0f3970a gradient
   panel; H2 "Ranking, but nobody is clicking?" CENTER 44px white; body
   CENTER 17px/1.7 #CFE0FE max-width 640; buttons "Request the Free Audit" →
   /ecommerce-audit/ (white bg, blue #0B5BF4 text, fa-calendar-days) + "Book
   a Strategy Call" → /book-a-strategy-call/ (transparent, white text, 2px
   rgba(255,255,255,.42) border, fa-arrow-right)).

All content sections 100/100 (72/72 ≤1024, 56/56 ≤767), all white bg (only
the hero is #F7F9FC). Header blocks: column, align center, gap 16,
padding-bottom 46.

## Tool behaviour (live 7,565-byte inline script, reverse-engineered + Node-verified)

- `cap()` capitalises first letter unless 2nd char uppercase; `tidy()`
  collapses whitespace, strips space before punctuation, collapses repeated
  `.`/`;`/`:` (NO comma in the collapse set).
- `px()` width model: narrow chars (i,l,j,t,f,r,.,,,,',!,:,;,|,space) = 4.2;
  A–Z = 9.1; m,w = 10.5; else 7.6; Math.round.
- `PAT` = 6 page types × 5 draft patterns (product, category, service, home,
  blog, location) with `{Kc}/{k}/{Hc}/{h}/{FROM}/{BOR}/{P}/{C}` placeholders.
- `build()`: if len<138, append proof (cap+period) then CTA if absent; if
  len>155, remove CTA, then proof, then cut at last ". "/"? " before 154 (if
  >90), else last ", " before 152, else last " " before 152 with
  function-word strip.
- Card meter: `ok` iff 120≤n≤155 AND w≤920; warns: n<120 → "short, {120-n}
  characters of unused space"; n>155 → "long, likely truncated"; w>920 &&
  n≤155 → "wide, pixel width may truncate".
- Preview "best" = score rule `200-|140-n|` for 120–155 else `-|140-n|` —
  NOT "longest" (coincides in both worked examples).
- CTA option VALUES carry trailing periods ("Shop now.", "Browse the range.",
  "Free delivery over 50.", "See prices.", "Book a call.", "Read the guide.",
  "" for None) — this is why the walkthrough's char/px counts match the
  script exactly.
- Validation: empty keyword → output card "Add a primary keyword to generate
  options.", preview keeps its previous description, `last` NOT cleared.
- `clr()`: outputs emptied, `last=[]`, preview desc → "Generate options above
  to preview one here." — inputs untouched, preview title/slug RETAINED.
- Inputs wire DOM **"change" events** (blur for text fields, selection for
  dropdowns); Generate button click → gen; gen() runs on load.
- Default differentiator fallback if empty: "made properly and described
  honestly". Maxlengths: keyword 70, brand 40, differentiator 80, proof 40.

### Worked examples (script-verified exact)

Defaults (Product page / "merino wool socks" / brand blank / "ethically
sourced, 5-year guarantee" / proof blank / "Shop now."): Opt 1 65/426px,
Opt 2 96/618px, Opt 3 130/830px, Opt 4 128/820px, Opt 5 140/895px; preview =
Option 5, title "Merino wool socks", slug "merino-wool-socks".

Mug test (Product page / "handmade ceramic mugs" / "Kiln & Co" /
"hand-glazed in small batches" / "4.9 stars from 2,400 reviews" / "Shop
now."): Opt 1 107/708px (short, 13 unused); Opt 2 123/804px; Opt 3 147/946px
(wide warn); Opt 4 130/845px; Opt 5 127/825px; preview = Option 3, title
"Handmade ceramic mugs | Kiln & Co", slug "handmade-ceramic-mugs". Option 3
ends differently between runs because len 130 <138 appends the CTA while len
147 ≥138 does not — derived from the script, not guessed.

## Links (13 total, 9 unique — control)

- Breadcrumb: / /resources/ /tools/
- Hero: #md-gen, /tools/
- Closing: /guides/ecommerce-seo/ /resources/templates/product-description-template/
- Next: /guides/ecommerce-seo/ /resources/templates/product-description-template/ /ecommerce-audit/
- All guides: /guides/
- CTA: /ecommerce-audit/ /book-a-strategy-call/

## Images

- Hero: REUSED `tli-meta.webp` (blob `aa38ecec`) — viewed the actual repo file:
  same scene as live md-hero.jpg (hands, pen over open notebook, laptop behind).
- Reading: NEW `tmd-read.webp` (blob `14d39bd6`, 1920×1280) — hands typing on
  a laptop keyboard at a tidy desk, dark moody, mug at right, window light left.
- Next card 1 (ecommerce SEO guide): NEW `tmd-seo.webp` (blob `5346df0e`,
  1920×1280) — laptop screen showing a sweatshirt category grid, hand pointing.
- Next card 2 (product description template): REUSED `tpd-template.webp`
  (blob `e22dc2ba`) — viewed the repo file: same flat lay as live tpl-desc.jpg.
- Next card 3 (ecommerce audit): REUSED `tpd-audit.webp` (blob `f985ee82`) —
  viewed the repo file: same table-with-charts scene as live audit-hero.jpg.

## Known gaps

- The clone's FaqAccordion does not render live's aria-label "Accordion. Open
  links with Enter or Space, close with Escape, and navigate with Arrow Keys"
  (accessibility attribute only, not visible copy). The note text above the
  FAQ list is NOT rendered by the clone either — live has it as an
  aria-label only (not visible text); the clone's accordion carries no such
  label.
- Created images are matching stand-ins, not pixel-identical (except reused
  repo files, which are themselves stand-ins from earlier pages).
