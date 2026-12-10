# eCommerce Growth guide — extraction note (Guides 02)

- Live URL: https://dazzlecommerce.com/guides/ecommerce-growth/
- Clone route: `app/guides/ecommerce-growth/page.tsx`
- Control: `~/workspace/guide-ecommerce-growth/live-guide-ecommerce-growth.html` (509,680 bytes, fetched 2026-12-10 03:42 PST)
- Walkthrough: `~/workspace/guide-ecommerce-growth/walkthrough-report.md` (saved verbatim)
- DOM dump: `dom-dump.txt` (2028 lines); verbatim text extraction: `copy-extract.txt` (535 TEXT nodes)
- LiteSpeed CSS: `css/` (28 files, `css-rules-full.json`, `css-proof.txt`)

## Verdict

**WHOLESALE VARIANT — 106th.** `verdict.py`: **TOTAL 148 IN 80 OUT 68.**
The walkthrough is an A/B variant: it agrees with control on structure, all 8 chapter
titles, all section H2s, the tables, the checklists, the frameworks and most card
content — but differs on the hero intro, the executive-summary statements (it reports
six, with rewritten wording), the ch1/ch2/ch3/ch4/ch5/ch6/ch7/ch8 paragraphs, takeaways,
expert quote, worked-example outcomes, framework intros/closings, all four image
filenames, all chapter anchors, the CTA destination/style, and five link slugs.
Built from control DOM only; the walkthrough was used for structure/scene descriptions.

## Verification (`verify.py`, all PASS, 35 checks)

- Copy audit: **535/535** control TEXT nodes found in rendered innerText.
- Links: **41/41** exact vs control `<main>` (multiset of hrefs, absolute normalised).
- Images: **7/7**, all naturalWidth > 0 after full slow scroll.
- Overflow: 0 at 1440 and 390.
- CTA: gradient `linear-gradient(125deg, rgb(11, 91, 244), rgb(10, 68, 196))`, radius 28px, H2 white.
- Eyebrows: pill bg #EFF4FD, radius 999px, text #0B5BF4; plain eyebrow #0A4ED4, 12.5px, no bg.
- Desktop padding at 1440: hero 40/70, summary 66/24, contents/audience/examples/checklists/frameworks/takeaways/related 100/100, chapters 50/40, services 84/84, CTA 90/100.
- Headings at 1440: H1 46px, section H2 44px centre, chapter H2 30px left, summary H2 27px left.
- Sticky index: `position: sticky`, `top: 110px` at 1440.
- Breadcrumb: 4 items (Home / Resources / Guides / eCommerce Growth, last plain).
- Literal `\u2014` / `\u2019` escapes in built HTML: 0.
- `npm run build` exit 0 (117/117 pages). Screenshots viewed: hero, summary, contents,
  audience, ch1–ch4, examples, checklists, frameworks, takeaways, services, related,
  CTA at 1440; full page at 390 (no overflow, buttons/meta stack cleanly).
- One defect caught by screenshots and fixed before final verification: the div-table
  header first cell ("Stage"/"Term"/etc.) rendered dark-on-navy because
  `.grw-trow p:first-child` (0,2,1) beat `.grw-thead p` (0,1,1). Fixed with
  `.grw-trow.grw-thead p:first-child { color: #fff; }`; re-verified white.

## Brief corrections CONTRADICTED by my own greps (all with counts)

1. **"NO visible breadcrumb" — FALSE.** A visible breadcrumb widget is the first widget
   in the hero container in control (and the walkthrough reports it too). Built it:
   Home → `/`, Resources → `/resources/`, Guides → `/guides/`, "eCommerce Growth" plain.
2. **"Executive summary: six statements follow" — FALSE.** Control has an intro paragraph
   + exactly **5** list items (`copy-extract.txt`, widget `0d525b0` ×5). Built 5.
   (The fifth term is **margin**, not retention: "traffic multiplied by conversion,
   order value, purchase frequency and margin".)
3. **"Twitter 'Time to read' 37 min per family convention" — NOT the family convention.**
   Live `twitter:data1` is "Less than a minute", and the pushed family pages (Guides 01,
   Tools 21) both use "Less than a minute". Built with "Less than a minute"; the visible
   hero meta strip still reads "37 min read".
4. **"Eyebrows mostly PLAIN small-caps, only the two hero pills are pill chips" — FALSE
   in part.** The eight section eyebrows (Contents, Before you start, Worked examples,
   Take these with you, Frameworks, In summary, Go deeper, Keep reading) ARE pill chips
   (#EFF4FD / 1px #DCE8FE / 999px / blue, proven in LiteSpeed CSS). Only the Executive
   Summary eyebrow, the chapter "CHAPTER 0N" eyebrows, and the EXPERT VIEW / FRAMEWORK
   ONE / FRAMEWORK TWO labels are plain small-caps. Built accordingly.
5. **Walkthrough "CTA solid bright-blue panel" — FALSE.** LiteSpeed CSS proves the
   gradient `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`. Built gradient via the
   inner-container `.final-cta-blue .container` pattern. CTA button 1 → `/contact/`
   (proven in DOM; `/strategy-call` 0×, `/book-a-strategy-call/` 0×); button 2 →
   `/ecommerce-growth-assessment/`.
6. **"CTA buttons have icons" (summary CSS proof) — FALSE.** The DOM proves NO icon
   elements in either CTA button. Built text-only. (Hero buttons DO have icons:
   Start reading `fa-book-open` before text; Jump `fa-arrow-right` after text.
   Ch1 assessment button and "See how we work" have NO icon — proven.)
7. **"Chapter-2 image has a caption" (CSS-proof summary) — FALSE.** In the DOM the
   ch2 image is followed directly by the next paragraph; only ch4 and ch6 have caption
   widgets. Built ch2 with no caption.
8. **Expert View placement:** it is the LAST CHILD of the chapter-8 container
   (dump indent 18, same level as ch8's other widgets), not a sibling after the
   chapters column. Built inside the ch8 `<article>` (inset by the article's 30px
   padding). Navy card, padding 28px 30px 26px, gap 12, radius 18.
9. **Service card icons sit ABOVE the H3** (stacked column), not in a row with it.
   Built stacked. Icon tiles solid blue #0B5BF4 / pale #EFF4FD icon, 20px, 13px padding,
   radius 13 (framed → solid, family rule).
10. **Takeaways closing paragraph is LEFT-aligned** (`text-align:start`, 14.5px/1.65
    #6B7280), not centered. Built left. (Examples disclaimer and checklists closing
    ARE centered, 15px/1.7.)
11. **Ch7 "See how we work" is NOT in a link-row box** — plain 15.5px/1.65 #1B2437
    paragraph + standard outline button, no #F7F9FC background. Built plain.
    (The ch1 link row IS the #F7F9FC box: bg #F7F9FC, border #E6EBF3, radius 16,
    padding 22/26, button "Run the growth assessment" → `/ecommerce-growth-assessment/`.)

## Proven control facts used

- Hero pills: "Complete guide" → `/guides/`; "Growth" → `/ecommerce-growth-assessment/`.
- Hero buttons: "Start reading" → `#ch-equation`; "Jump to the checklists" → `#grw-checklists`.
- Chapter anchors: `#ch-equation`, `#ch-stage`, `#ch-aov`, `#ch-cash`, `#ch-forecast`,
  `#ch-cadence`, `#ch-team`, `#ch-limits`. Checklists anchor `#grw-checklists`.
- All assessment links `/ecommerce-growth-assessment/` (8×); `/growth-assessment/` 0×.
- Related guides: card 1 → `/guides/ecommerce-marketing/`, card 2 → `/guides/ecommerce-cro/`,
  card 3 → `/guides/customer-retention/`. Intro tool links: revenue →
  `/tools/ecommerce-revenue-calculator/`, acquisition cost →
  `/tools/customer-acquisition-cost-calculator/`, lifetime value →
  `/tools/customer-lifetime-value-calculator/`.
- "See how we work" → `/how-we-work/`. "All guides" → `/guides/`. Site Map → `/site-map/`
  (footer, shared). Footer is the shared LONG footer.
- "desktop" 2× in control, both inside JSON-blob sticky settings — NOT reproduced.
- ZERO real `<table>` tags in control. All tables are div rows.
- NO FAQ section on this page. No FaqAccordion, no FAQ CSS.
- Meta: title "eCommerce Growth Guide: Levers and Stages | Dazzle"; description is the
  short RankMath/og one; og:image grw-hero.jpg 1600×1000; modified 2026-09-19T23:39:34-05:00;
  twitter:data1 "Less than a minute" (see contradiction 3).
- Chapter titles (H2s): "The growth equation, and which term you can move" /
  "What actually matters at each stage" / "Order value and pricing" /
  "Cash, inventory and the growth that kills" / "Forecasting and planning" /
  "The operating cadence" / "Team, agencies and what to keep in-house" /
  "When growth is the wrong goal". Reading times 5, 5, 5, 6, 5, 4, 4, 3 = 37 min.

## Per-section CSS proof (LiteSpeed, base = desktop)

- Hero (`50af4d6`): bg #F7F9FC, padding 40/70 (72/72 ≤1024, 56/56 ≤767), container gap 14.
  Breadcrumb 13.5px DM Sans #6B7280, links #0B5BF4. Pills row gap 8, padding-top 14;
  pill bg #EFF4FD, 1px #E6EBF3, radius 999px, padding 6/13; text 12.5px/700/1.3,
  letter-spacing .4px, #0A4ED4. H1 46px/800/1.12/−1.5px #091325 left (36/29).
  Intro 19px/1.7 #5D6675, max-width 800, left. Buttons row gap 14, margin-top 14;
  primary 12px radius bg #0B5BF4 white 16px/700 padding 17/28 shadow; outline white bg
  2px #D9E1EE navy. Meta card white, 1px #E6EBF3, radius 16, padding 16, gap 16/18;
  label 11.5px/800/1.4/1.1px #6B7280; value 15.5px/700 #1B2437. Hero image wrap
  padding-top 34, gap 10; image radius 18, shadow `0 16px 40px -14px rgb(9 19 37 /.2)`;
  caption centred 13px #6B7280.
- Summary (`1c49343`): padding 66/24, white. Eyebrow plain 12.5px/800/1.4/1.1px #0A4ED4
  left. H2 27px/800/1.3/−.7px #091325 left. Intro 17px/1.8 #1B2437. Icon-list blue
  #0B5BF4 circle-check 19px, text 16px/1.6 #5D6675, item gap 13px. Closing 14.5px/1.65
  #6B7280.
- Contents (`50dfd58`): 100/100, bg #F7F9FC. Head align center, gap 16, padding-bottom 46.
  Eyebrow pill (all sections): border 1px #DCE8FE, bg #EFF4FD, radius 999px,
  padding 7px 18px 7px 15px, margin-bottom 6, fit-content; icon-list text 14px/700
  #0B5BF4, icon 16px. H2 centre 44px/800/1.15/−1px #091325 (36/30). Intro centre
  17px/1.7 #5D6675. Grid 2-col gap 20. Cards white, 1px #E6EBF3, radius 22,
  padding 26/24. Number cell bg #EFF4FD, radius 10, padding 5/0, width 38px; number
  14px/800 #0A4ED4 centred. H3 17.5px/800/1.35/−.3px #091325 left. Desc 14.5px/1.6
  #5D6675. Time 12.5px/700 #6B7280.
- Audience (`5f78e2e`): 100/100, white. Grid 3-col gap 24. Cards white, 1px #E6EBF3,
  radius 22, padding 26/24, gap 12. Icon + H3 in a row (gap 13, align center); icon
  tiles solid #0B5BF4 / pale #EFF4FD, 20px, 13px padding, radius 13. H3 18px/800/1.28/
  −.4px #091325 left. Body 15px/1.65 #5D6675. NOT WRITTEN FOR box bg #FFF7ED, left
  border 4px #F97316, label 12.5px/800/1.1px #B45309, para 16px/1.75 #1B2437.
- Chapters (`93f1905`): 50/40, white. Row flex, gap 56, align flex-start. Sticky index
  (`cb72920`): width 26% (100% ≤1024), gap 16, sticky top 110 desktop-only. Label
  "CHAPTERS" 12px/800/1.1px #0A4ED4. Index ul 14px/1.45 #1B2437, no marker rules
  (clean list, number bold). Chapter wraps padding 30/30, gap 18; ch2+ border-top
  1px #E6EBF3. Chapter eyebrow row "CHAPTER 0N" 12px/800/1.1px #0A4ED4 + time
  12px/700 #6B7280. Chapter H2 30px/800/1.28/−.6px #091325 left (27/24). Standfirst
  18px/1.7 #1B2437. Body 17.5px/1.85 #5D6675. H3 21px/800/1.4/−.3px #091325 left
  (20/19). Five-term/cycle grids 3-col gap 16; cards 1px #E6EBF3, radius 16,
  padding 20, gap 5; H4 26px/800/1.15/−.8px #0A4ED4 (24/23); label 14.5px/700 #1B2437;
  note 13.5px/1.55 #6B7280. KEY TAKEAWAY bg #EFF4FD, left border 4px #0B5BF4,
  radius 4px 16px 16px 4px, padding 24/28/26, gap 9; label 12.5px/800/1.1px #0A4ED4;
  text 16.5px/1.78 #1B2437. Step rows: number tile 30px, bg #EFF4FD, radius 9,
  padding 3/0, number 14px/800 #0A4ED4; text 17.5px/1.85 #5D6675; row gap 8/14;
  list gap 13, padding 2/4. Ch1 link row bg #F7F9FC, 1px #E6EBF3, radius 16,
  padding 22/26, flex row space-between, gap 16/22; button outline 17/28, no icon.
  After-para lines (ch1/ch2/ch3/ch4/ch6/ch8, framework one) CENTRED 13px/1.5 #6B7280.
- Div tables: wrapper column gap 11, padding 12/8. Header row bg #091325, radius
  14px 14px 0 0, padding 14/20; header text 13.5px/700/1.4/.4px white (col1 left,
  col2/col3 centred). Body rows border 0/1/1/1 #E6EBF3, padding 15/20, gap 8/10,
  alternating #FFF / #F7F9FC (rows 2 and 4); columns 34% / 30% / 30% (100% each
  ≤1024, rows wrap). Last row radius 0 0 14px 14px. Body col1 15px/700 #1B2437 left;
  col2/col3 15px/400/1.55 #5D6675 centred. Rows are SEPARATED by the 11px wrapper
  gap (unlike the Guides-index connected table).
- Chapter images (ch2/ch4/ch6): wrap padding 12/8, gap 11; image radius 16, shadow
  `0 16px 40px -14px rgb(9 19 37 /.2)`; caption centred 13px #6B7280 (ch4, ch6 only —
  ch2 has NO caption, see contradiction 7).
- Expert View: navy #091325 card, radius 18, padding 28px 30px 26px, gap 12; label
  "EXPERT VIEW" 12.5px/800/1.1px #93B4FF; quote 18px/500/1.7 #FFF; attribution
  14.5px #AEBBD2 (strong "Dazzle Commerce" white + "· Growth strategy team").
- Examples (`755ed46`): 100/100, bg #F7F9FC. Grid 3-col gap 22. Cards white, 1px
  #E6EBF3, radius 22, padding 24/26/22, gap 12. Eyebrow 11.5px/800/1.1px #0A4ED4.
  H3 18px/800/1.35/−.3px #091325. Before/After box bg #F7F9FC, radius 12, padding 16,
  gap 10; Before 14.5px/1.6 #5D6675; After 14.5px/1.6 #1B2437. Outcome 14.5px/1.65
  #5D6675. Disclaimer centred 15px/1.7 #6B7280.
- Checklists (`44caf6c`): 100/100, white. Grid 3-col gap 22. Cards white, 1px #E6EBF3,
  radius 22, padding 26/28/24, gap 12. H3 18px/800/1.28/−.4px #091325. Subtitle
  14.5px/1.6 #6B7280. Icon-list green #0D9668 circle-check 19px, text 16px/1.6
  #5D6675, item gap 13px. Closing centred 15px/1.7 #6B7280.
- Frameworks (`83174bf`): 100/100, bg #F7F9FC. Framework labels plain 11.5px/800/1.1px
  #0A4ED4. Framework H3 22px/800/1.32/−.4px #091325 left (21/20). Framework intro
  16px/1.75 #5D6675. Framework one wrap gap 24. Framework two bordered card white,
  1px #E6EBF3, radius 22, padding 30/32/30, gap 12. Framework closing lines
  14px/1.6 #6B7280.
- Takeaways (`ab83c97`): 100/100, white. List card white, 1px #E6EBF3, radius 22,
  padding 32/34/30/32, gap 16. Rows use the step number-tile pattern (tile 30px
  #EFF4FD radius 9, number 14px/800 #0A4ED4; text 17.5px/1.85 #5D6675). Closing
  14.5px/1.65 #6B7280 LEFT-aligned.
- Services (`0b94ac2`): 84/84, bg #F7F9FC, container gap 40. Grid 3-col gap 24. Cards
  white, 1px #E6EBF3, radius 22, padding 32, gap 12. Icon tile above H3 (solid blue,
  20px, 13px, radius 13). H3 19px/800/1.28/−.4px #091325 (linked). Body 15.5px/1.7
  #5D6675. "Read more →" 14.5px/700 #0A4ED4.
- Related (`c94eed4`): 100/100, white. Grid 3-col gap 24. Cards white, 1px #E6EBF3,
  radius 22, padding 18/24/18, gap 10. Image radius 12. Label H4 12px/800/1.3/1px
  #0B5BF4. H3 18px/800/1.35/−.4px #091325 (linked). Body 14.5px/1.6 #5D6675.
  "All guides" wrap centred, margin-top 30; button outline 17/28, icon after text.
- CTA (`b5f6ad2`): section padding 90/100 (72/72 ≤1024, 56/56 ≤767). Inner panel
  (`0761824`): GRADIENT `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28,
  padding 72/56 (44/24 ≤767), align center, gap 18. H2 centre white 44px (36/30).
  Body centre 17px/1.7 #CFE0FE, max-width 640. Buttons row centred, gap 16,
  margin-top 16. Btn1 white bg, #0B5BF4 text, 12px radius, NO icon. Btn2 transparent,
  white text, 2px border `rgb(255 255 255 /.42)`, 12px radius, NO icon.
- Responsive steps: H2 44→36→30; hero H1 46→36→29; chapter H2 30→27→24;
  H3 21→20→19; body 17.5→17→16.5; section padding 100→72→56 (per-section values
  above). Grids 3-col → 2-col ≤1024 → 1-col ≤767; contents grid 2-col → 1-col ≤767;
  five-term/cycle grids 3→2→1; table cells 100% ≤1024 (rows wrap).

## Icons (from control DOM)

- Audience cards: Founders `fa-user-tie`, Heads `fa-chart-pie`, Finance `fa-sack-dollar`
  (solid blue tiles, 20px).
- Service cards: Growth Assessment `fa-chart-line`, Management `fa-boxes-packing`,
  Marketing `fa-bullseye` (solid blue tiles, 20px, ABOVE the H3).
- Buttons: "Start reading" `fa-book-open` (before text); "Jump to the checklists",
  "All guides" `fa-arrow-right` (after text); CTA buttons NO icon; ch1 assessment
  button and "See how we work" NO icon.
- Icon-lists: summary + checklist items `fa-circle-check` (summary blue #0B5BF4,
  checklists green #0D9668, 19px). Section eyebrow icons: Contents `fa-camera`,
  Before you start `fa-flag-checkered`, Worked examples / Take these with you /
  Frameworks / In summary `fa-layer-group`, Go deeper / Keep reading `fa-forward`
  (16px, #0B5BF4).

## Images

| Clone file | Live file | ALT | Display |
|---|---|---|---|
| `grw-hero.webp` (NEW, 1920×1280) | `grw-hero.jpg` 1600×1000 | Laptop showing performance graphs beside stacked cardboard boxes in a small eCommerce office | 800×500 |
| `grw-stage.webp` (NEW, 1920×1280) | `grw-stage.jpg` | Two founders working together on an online store surrounded by boxes and a laptop | 800×514 |
| `grw-cash.webp` (NEW, 1920×1280) | `grw-cash.jpg` | Warehouse worker checking stock levels on a tablet beside stacked inventory | 800×514 |
| `grw-cadence.webp` (NEW, 1920×1280) | `grw-cadence.jpg` | Team reviewing financial charts on a whiteboard during a monthly business review | 800×514 |
| `gdx-mkg.webp` (REUSE, Guides 01) | `mkg-hero.jpg` | eCommerce marketing team reviewing channel performance charts in a planning meeting | 800×500 |
| `gdx-crg.webp` (REUSE, Guides 01) | `crg-hero.jpg` | Shopper entering card details at an online store checkout, the step where most eCommerce conversion is lost | 800×451 |
| `gdx-ret.webp` (REUSE, Guides 01) | `ret-hero.jpg` | Store owner packing repeat customer orders beside a laptop in a small eCommerce workspace | 800×500 |

All 4 new images viewed after generation; each matches the live scene (hero: laptop
with green/purple charts, boxes left, notepad right; stage: two founders at a table
with laptop and boxes; cash: warehouse worker with tablet beside shelving; cadence:
team at a whiteboard with charts).

## Files created / edited

- `app/guides/ecommerce-growth/page.tsx` (NEW, ~1200 lines)
- `app/globals.css` (`.grw-*` block added immediately before `/* Footer */`)
- `public/images/grw-hero.webp`, `grw-stage.webp`, `grw-cash.webp`, `grw-cadence.webp` (NEW)
- Work dir: `verify.py`, `verdict.py`, `copy-extract.txt`, `extraction.md` (this file),
  `dom-dump.txt`, `css/`, `walkthrough-report.md`, `show.py`
- NOT touched: STATUS.md, RECORD_REGISTER.md, MEMORY.md, Header, Footer. NOT pushed.

## Known gaps / approximations

- New images are matching stand-ins, not pixel-identical; small invented on-screen
  text/digits (hero laptop chart labels; related `gdx-mkg` "Performance Overview"
  chart text inherited from Guides 01).
- Summary container gap: live container gap is 0; the clone uses a 16px flex gap
  because Elementor theme widget margins (which space the live widgets) are removed
  by the clone's CSS reset. Family-consistent approximation.
- Services head-to-grid spacing uses `.grw-head` padding-bottom 46 only; live's
  services container also carries gap 40 (the 46px head padding was proven only on
  the contents head, so the live total is uncertain — clone may be ~40px tighter).
- Summary H2 (27px) responsive steps not proven in LiteSpeed CSS; kept 27px at all widths.
- Chapter `<ul>` bullets use the clone's family disc-list styling (padding-left 22px,
  10px item gap, strong lead-ins inheriting #5D6675); no LiteSpeed `li` rules exist
  on this page — theme defaults. Sticky-index `<ul>` likewise has no marker rules;
  built as a clean list, number bold.
- Sticky index is desktop-only (static, full-width ≤1024) per the CSS proof.
- FaqAccordion aria-label gap does not apply (no FAQ on this page).
- The "desktop" JSON-blob artefact was NOT reproduced.
