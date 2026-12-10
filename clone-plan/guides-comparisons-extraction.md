# Guides Comparisons index — extraction note

Live: https://dazzlecommerce.com/guides/comparisons/
Route: `app/guides/comparisons/page.tsx` — CSS prefix `.cmp-*` (verified FREE: 0 in `app/globals.css`, 0 in TSX, before any CSS work)
Control: plain live URL HTTP 200, 406,041 bytes, fetched 2026-12-10 (`live-guide-comparisons.html`) + WP REST (`live-rest.json`, page modified 2026-09-05T21:16:38)
Walkthrough: `walkthrough-report.md` (2026-12-10 11:34–11:41 PST) — structure only; wrong on 12/13 image filenames, 3 links, CTA colour, "desktop" stray, header CTA, all H2 alignments, all eyebrow pill statuses, hero button styles, How-section layout.

## Verdict: WHOLESALE variant (113th)

- `verdict.py` (walkthrough quoted strings ≥40 chars vs control, data-settings stripped): **TOTAL 160 IN 68 OUT 92, OUT 58%**
- Sentence-level cross-check: TOTAL 174 IN 79 OUT 95, OUT 55%
- Both methods agree: wholesale. Variant copy on most sections (intros, card descriptions, method/pathway bodies, table cells, FAQ wording vs JSON-LD in places). Built ONLY from control text nodes (`control-text.txt`, 208 nodes).

## Verification (verify.py, Playwright, localhost:4174)

- `npm run build` exit 0 (125/125 static pages)
- **Copy 208/208** nodes ≥12 chars present in built HTML
- **Links 17/17** unique hrefs exact vs control `<main>` (0 missing, 0 extra — after fixing Step 1)
- **Images 13/13** in `<main>`, all naturalWidth > 0 after full slow scroll
- **FAQ 8/8** Q+A from JSON-LD present; all 8 accordion items open on click
- FAQ list width **806.4px @1440** (70% / max 880px), 342px @390
- Overflow **0 @1440, 0 @390** (after mobile table-header fix)
- Literal `\u2014` / `\u2019` escape count **0**; stray "desktop" **0** in built `<main>`
- CTA computed: `linear-gradient(125deg, #0B5BF4, #0A44C4)`, radius 28px, H2 white 44px centre
- Eyebrow computed: bg #EFF4FD, radius 999px, text #0B5BF4
- H1 45px left #091325; section H2s 44px centre
- Hero padding 40/76; sections 100/100; services 84/84 (proved — see below); CTA 90/100
- Published pill #EFF4FD / #0A4ED4 15px; Planned pill #F1EBFE / #6D3FD4 12.5px
- Table head navy #091325, radius 14px 14px 0 0, white H4s; step number pill 34px #EFF4FD
- Hero buttons solid blue #0B5BF4, radius 12px

## Corrections to the brief (my own greps contradicted the brief once)

1. **Step 1 "Start comparing →" link**: the brief's structure section said → `/guides/comparisons/`, but that href is **0× in control `<main>`** (it is also absent from the brief's own 17-href list). Wrapping-anchor grep proves it → **`/guides/comparisons/shopify-vs-woocommerce/`** (same as the Step 1 H3). Built with the control href. First verify run caught this (built had 18 unique hrefs vs control 17); fixed and re-verified to 17/17.
2. **Services section padding is 84/84, not 100/100** — proved in post-1922 CSS (`ad7a3a8` padding 84px) and used in the page; verify confirms 84px at desktop. (The brief did not state a services padding; family default was 100/100.)

All other brief corrections confirmed by my own greps (no contradictions): CTA gradient, "desktop" 0× outside data-settings, 3 wrong walkthrough links, 12/13 wrong image filenames, FAQ Q8 "contact page" plain text, §2 footnote "contact page" plain text, hero pills, header CTA Calendly (shared Header untouched).

## Per-section CSS proof (LiteSpeed post-1922 CSS, elementor-1922)

- **Hero** (`d20e1e9`, 40/76, bg #F7F9FC): flex row, gap 48px, align-items center; text col 50% (`5a7f8c3`), image col 44% (`4c04a0d`); H1 45px/800/1.13 left #091325 (35px ≤1024, 28px ≤767); intro 18.5px/1.75 #5D6675 left (17.5px ≤1024); checklist green #0D9668 icons, 16px/1.6 #5D6675, gap 13px; buttons solid blue #0B5BF4, radius 12px, 17px 28px, 16px/700, shadow `0 10px 26px -6px rgb(11 91 244 /.42)`, hover #0A4ED4; hero image radius 20px + shadow `0 18px 44px -12px rgb(9 19 37 /.22)`; caption centre 15px #6B7280 1.5. NO meta strip, NO stat strip.
- **Eyebrows**: ALL 9 are pill chips (walkthrough wrong on 8): parent container bg #EFF4FD, border 1px #DCE8FE, radius 999px, padding 7px 15px 7px 18px, fit-content; text #0B5BF4 14px/700, letter-spacing 0; icons 16px where present (hero fa-scale-balanced, §2 fa-screwdriver-wrench, §4 fa-diagram-project, FAQ fa-circle-question; §1/§3/§5/§6/§7 no icon). Section H2s ALL 44px CENTRE #091325/800/1.15 (walkthrough wrong on all 8); card H3s 19px left/800/1.35; method/service H3s 19px/800/1.28; pathway H3s 18px/800/1.35. H2 36px ≤1024, 30px ≤767; card H3 18.5px ≤1024, 18px ≤767.
- **Section paddings (desktop)**: hero 40/76; how 100/100; platforms 100/100; markets 100/100 #F7F9FC; method 100/100; path 100/100 #F7F9FC; situations 100/100; services **84/84** #F7F9FC; faqs 100/100; CTA 90/100. Tablet ≤1024: 72/72; mobile ≤767: 56/56. Section header block (`.cmp-head`, mirrored from `.gdx-head`): column, centre, gap 16px, padding-bottom 46px. Section intros centre 17px #5D6675 1.7.
- **How** (`76d963d` image 43% FIRST in DOM, `a016aa3` text 52% second; row, no reverse — live renders image LEFT, text RIGHT; walkthrough's "text left, image right" wrong): caption centre 13px #6B7280 1.5; body 16.5px/1.8 #5D6675 (15.5px ≤1024); bullets green #0D9668 icons.
- **Comparison cards**: grid `repeat(3,1fr)`, gap 24px; card bg #FFF, border 1px #E6EBF3, radius 22px, padding 18px 18px 26px, gap 10px; image radius 12px; status row padding-top 6px, gap 8px; Published pill bg #EFF4FD, radius 999px, padding 6px 13px, text #0A4ED4 15px/800/1.3; Planned pill bg #F1EBFE, border 1px #DFD2FB, radius 999px, padding 6px 13px, text #6D3FD4 12.5px/800/1.3; card desc 15px/1.65 #5D6675; card bullets 16px/1.6 #5D6675, blue #0B5BF4 icons; "Read the comparison →" #0A4ED4 15px/700; planned note 14.5px/700 #6B7280 ("In production — not yet published", em-dash).
- **Method cards**: grid `repeat(4,1fr)`, gap 26px; card bg #FFF, border 1px #E6EBF3, radius 22px, padding 30px 26px, gap 14px; H3 19px/800/1.28; closing line centre 15.5px #6B7280 1.7.
- **Pathway steps**: grid `repeat(4,1fr)`, gap 20px; step bg #FFF, border 1px #E6EBF3, radius 22px, padding 24px 22px 26px, gap 11px; step-top flex row, gap 8px 12px; number pill 34px circle bg #EFF4FD, text #0A4ED4 15px/800/1.5; "STEP ONE" label #6B7280 15px/800, letter-spacing 1.1px; step body 15px/1.65 #5D6675; step link 14.5px/700 #0A4ED4.
- **Where-to-start div-table** (0 real `<table>` tags): header navy #091325, radius 14px 14px 0 0, padding 16px 26px, gap 0 20px; header H4s white/700 ("Your situation" 13px, "Where to start" 14px, letter-spacing .4px); rows flex row, gap 10px 20px, padding 18px 26px, border 0 1px 1px 1px #E6EBF3, bg #FFF, last row radius 0 0 14px 14px; situation H4 Plus Jakarta Sans 16px/800/1.4 #091325, 34% wide; row text 15.5px/1.6 #5D6675, links #0B5BF4. Mobile fix: header wraps and stacks at ≤767 (first verify run found 15px overflow @390 from the non-wrapping header; fixed, re-verified 0).
- **Service cards**: grid `repeat(3,1fr)`, gap 24px; card bg #FFF, border 1px #E6EBF3, radius 22px, padding 32px, gap 12px; H3 19px/800/1.28; desc 15.5px/1.7 #5D6675; "Read more →" 14.5px/700 #0A4ED4.
- **FAQ**: 8 Q&As from live JSON-LD + accordion DOM only. Width proved in the page's own inline `<style>` in served HTML head: `.elementor-widget-n-accordion,.elementor-widget-nested-accordion{width:70%!important;max-width:880px!important}` (88% ≤1024, 100% ≤640); answers 15.5px/1.72, max-width 70ch. Accordion widget 465427f: title 17px/700/1.45, item gap 14px, radius 16px, item bg #FFF, border 1px #E6EBF3, padding 22px 26px. Shared `FaqAccordion` with `rotateIcon`; descendant selector `.cmp-page.cmp-faq.faq-list`. Q4 answer keeps "vendors public" (no apostrophe) verbatim. Q8 "contact page" plain text (no link in accordion DOM or JSON-LD).
- **Final CTA**: gradient proved in data-settings (`background_background=gradient`); H2 44px centre white; body centre 17px/1.7 #CFE0FE, max-width 640px; buttons: white filled #FFF/blue #0B5BF4 (hover #F2F6FF/#0A4ED4) + transparent ghost (white text, 2px white outline), both radius 12px, 17px 28px, 16px/700. Inner-container pattern (section does NOT carry `container`).

## Image mapping (control `<main>` DOM order → clone file)

All reuses VIEWED against their alt/scene before use; only 1 new image generated.

| # | Control file | Alt / scene | Clone file |
|---|---|---|---|
| 1 | `dzph-9pwlezargc-1024x683.jpg` | Comparing a printed report against a laptop | reuse `gdx-all.webp` (1792×1344; hands holding printed Q3 report beside laptop — exact match) |
| 2 | `life-strategy-sessions.webp` (2026/08) | Planning board covered in notes during a strategy session | **NEW `cmp-strategy.webp`** (1600×1067; whiteboard with coloured sticky notes in columns + arrows, hand-drawn funnel/bar chart, printed charts pinned beside it, laptop/notebook/coffee in foreground; small invented illegible scribbles on notes) |
| 3 | `shopify-agency-hero-1024x704.jpg` | Person shopping online with laptop and payment card | reuse `shopify-hero.webp` (1920×1280 — exact match) |
| 4 | `bigcommerce-agency-hero-1024x683.jpg` | Online store owner checking a parcel beside laptop and packed orders | reuse `bigcommerce-hero.webp` (1920×1280 — exact match) |
| 5 | `bigcommerce-agency-hero-1024x683.jpg` (same file again) | Same alt as #4 | reuse `bigcommerce-hero.webp` (live reuses the file; clone does the same) |
| 6 | `adobe-commerce-agency-hero-1024x683.jpg` | Interior of a large modern department store | reuse `adobe-commerce-hero.webp` (1920×1280 — exact match) |
| 7 | `ecommerce-development-hero-1024x704.jpg` | Developer editing code on a laptop screen | reuse `ecommerce-development-hero.webp` (1920×1280 — exact match; small invented code text) |
| 8 | `squarespace-agency-hero-1024x704.jpg` | Two monitors on a wooden desk in a design studio | reuse `squarespace-hero.webp` (1920×1280 — exact match) |
| 9 | `walmart-marketplace-management-hero-1024x704.jpg` | Retail store aisle with fully stocked shelves | reuse `walmart-hero.webp` (1920×1280 — exact match) |
| 10 | `shopee-seller-management-hero-1024x704.jpg` | Busy Southeast Asian night market lined with stalls | reuse `shopee-hero.webp` (1920×1280 — exact match) |
| 11 | `noon-seller-management-hero-1024x704.jpg` | Dubai skyline with Burj Khalifa and modern towers | reuse `noon-hero.webp` (1920×1280 — exact match) |
| 12 | `fashion-hero-1024x682.jpg` | Rails of colourful garments in a fashion boutique | reuse `fsh-hero.webp` (1920×1280 — exact match) |
| 13 | `marketplace-management-marketing-hero-1024x704.jpg` | Aerial view of colourful shipping containers at a busy port | reuse `marketplace-management-marketing-hero.webp` (1920×1280 — exact match) |

Candidate rejected: `careers-life-strategy-sessions.webp` was viewed and does NOT match the How-section scene (team meeting around a table, no planning board) — hence the new `cmp-strategy.webp`.

## Links (17 unique hrefs in control `<main>`, all present in build)

`/`, `/contact/`, `/ecommerce-audit/`, `/ecommerce-development/`, `/ecommerce-management/`, `/guides/`, `/guides/comparisons/amazon-vs-walmart-marketplace/`, `/guides/comparisons/best-ecommerce-platform-for-seo/`, `/guides/comparisons/etsy-seo-tools/`, `/guides/comparisons/shopify-vs-woocommerce/`, `/international-ecommerce-expansion/`, `/locations-we-serve/`, `/marketplace-management-marketing/`, `/partners/`, `/platforms/`, `/resources/`, `/services/`. `/how-we-work/`, `/ecommerce-growth-assessment/`, `/book-a-strategy-call/`, `/free-ecommerce-audit/` all 0× in `<main>`.

## Known gaps

- Created images are matching stand-ins, not pixel-identical (except reuses of previously created files). New `cmp-strategy.webp` carries small invented illegible scribbles on the sticky notes.
- `ecommerce-development-hero.webp` reuse carries small invented code text (pre-existing).
- FAQ questions render as `<button><span>` vs live H3; no aria-label (shared component gap).
- Breadcrumb separators render as `›` characters (live uses `&rsaquo;` — same glyph).
- No pixel-level side-by-side against live was done.

## Files

- Created: `~/workspace/DazzleCommerce/app/guides/comparisons/page.tsx` (29,613 bytes → updated after link fix)
- Edited: `~/workspace/DazzleCommerce/app/globals.css` (`.cmp-*` block before `/* Footer */`)
- Created: `~/workspace/DazzleCommerce/public/images/cmp-strategy.webp`
- Created: `~/workspace/guide-comparisons/control-text.txt` (208 nodes), `verify.py`, `verdict.py`, `extraction.md` (this file)
- NOT pushed; records / MEMORY / Header / Footer untouched.
