# eCommerce Launch Checklist — extraction notes

Route: `app/resources/checklists/ecommerce-launch-checklist/page.tsx` (new)
Live: https://dazzlecommerce.com/resources/checklists/ecommerce-launch-checklist/
Control: plain live URL HTTP 200, 457,491 bytes (`live-launch-checklist.html`) + WP REST 210,379 bytes. Page elementor-2052; page CSS `css/12.css`.
CSS prefix `.chklaunch-*` verified FREE (0 in globals.css, 0 in app/) before CSS work; block inserted immediately before `/* Footer */`, mirrored from the CRO Checklist `.chkcro-*` block with every value re-proven in this page's LiteSpeed CSS + inline custom CSS.

## Structure (9 sections, from control DOM)

1. Hero `#F7F9FC` 40/70 — breadcrumb Home › Resources › Checklists › Launch, 2 link pills (Checklist → `/resources/checklists/`, Go-live → `/ecommerce-development/`), H1 45px left "eCommerce Launch Checklist", intro (max-width 800), meta strip card (42 checks / A day, spread over the final fortnight / September 2026 / Founder or project lead), buttons (Go to the checklist → `#chklaunch-list` fa-list-check solid; All checklists outline), hero image max-width 860 aspect 16/9 + caption.
2. Before you start `#F7F9FC` 100/100 — centred pill eyebrow + 44px centre H2 "Run this twice" + lead; row image LEFT 43% (chk-howto, aspect 4/3, NO caption) / text RIGHT 52% (2 paras 17/1.78 + 4 green fa-circle-check items).
3. Checklist `#F7F9FC` 50/40 — sticky index 26% top 110px desktop (data-settings sticky desktop offset 110) + content 66%, gap 56; six blocks × 7 checks = 42 check cards (fa-square icons), plain SECTION 0N eyebrow + "7 checks", block H2 28px left, intro, divider hairlines (1px #E6EBF3) between blocks, NO callouts; only §03 has image (chk-cro-hero + caption) between intro and cards; only in-card link §01 check 5 → `/tools/break-even-roas-calculator/`.
4. Getting it wrong white 100/100 — centred pill + H2 "Six ways launches go wrong" + lead; 6 icon cards 3×2 (solid blue tiles); standalone centred closing line.
5. Sequencing white 100/100 — centred pill + H2 "What to do when" + lead; 4-column div table (When 34% | What 20% | Why then 20% | Cost of delay 20%), header navy radius 14, even body rows (2, 4) shaded #F7F9FC; footnote 13px centre.
6. Where to go from here `#F7F9FC` 100/100 — centred pill "What next" + H2 + lead; 4 numbered step cards → `/guides/comparisons/`, migration checklist, `/ecommerce-growth-assessment/`, `/ecommerce-audit/` (title link + "→" link each).
7. FAQ white 100/100 — centred pill "Questions" + H2 "Launch FAQs" + lead; 7 items from JSON-LD + DOM; Q7 link "migration checklist" → `/resources/checklists/ecommerce-migration-checklist/`.
8. Related reading white 100/100 — centred pill "Keep going" + H2, NO lead; 3 image cards (CHECKLIST → CRO checklist; CALCULATOR → break-even ROAS calculator; FREE AUDIT → `/ecommerce-audit/`); "All guides" outline button → `/guides/`.
9. Final CTA — section 90/100, gradient panel (element 9a04a83 directly contains CTA H2; linear-gradient 125deg #0B5BF4 → #0A44C4, radius 28, padding 72/56, 44/24 ≤767), H2 white 44 centre, lead #CFE0FE max-width 640, buttons Request the Free Audit → `/ecommerce-audit/` (fa-calendar-days, white) + Book a Strategy Call → `/book-a-strategy-call/` (ghost).

## Control facts re-verified

- Title "eCommerce Launch Checklist: 42 Checks Before Go-Live" (no "| Dazzle Commerce"); meta desc and twitter:data1 "Less than a minute" as briefed; og:image bigcommerce-agency-hero.jpg 1600×1067; modifiedTime 2026-09-12T21:40:39-05:00.
- 257 control text nodes re-extracted, byte-identical to saved `control-text.txt`.
- 29 anchors, 19 unique hrefs — exactly the brief list (empty diffs both ways in verify).
- 6 unique images in DOM order, each duplicated src/data-src in control: bigcommerce-agency-hero, chk-howto, chk-cro-hero, chk-hero, chk-cro-card, audit-hero.
- FAQ JSON-LD 7, titles match; Q7 title carries `&mdash;` entity, rendered as —.
- 0 real `<table>` tags. Breadcrumb separator is literal › (rsaquo 0× in main).
- "desktop" 2× outside data-settings, BOTH real copy (§03 check 1 body "Do this on desktop and on a phone…", §05 check 2 title "View the site on a phone, a tablet and a desktop") — reproduced; no stray.
- Inline custom CSS: FAQ `.e-n-accordion-item>.e-con p{font-size:15.5px!important;line-height:1.72!important;max-width:70ch!important}` + n-accordion 70%/880px (88% ≤1024, 100% ≤640); image rules hero/block max-width 860 aspect 16/9 (4/3 ≤767), before aspect 4/3 (16/10 ≤767), related aspect 16/10.

## Corrections to the brief

- Hero background is `#F7F9FC`, not white (element 0363593 background-color #F7F9FC, padding 40/70). Checklist section is also `#F7F9FC` 50/40 (CRO equivalent is white). Where-to-go `#F7F9FC`; wrong/sequencing/FAQ/related transparent on live → explicit #FFF in clone.
- Before paras are 17px/1.78 (CRO before-body 16.5/1.8); no note paragraph.
- Brief otherwise confirmed: 19 hrefs, FAQ 7, CTA gradient + button destinations by DOM position, pills, meta strip, 6×7=42, only §03 image, only §01 check-5 in-card link, divider hairlines, before image-left/text-right with no caption.

## Images: 6 reuses, 0 new (no upload needed)

Each candidate viewed against control alts:
bigcommerce-agency-hero → `bigcommerce-hero.webp` (store owner, parcel, laptop, packed orders);
chk-howto → `chkx-howto.webp` (hand ticking printed checklist beside laptop);
chk-cro-hero → `tcb-cro.webp` (checkout screen on laptop, plain background);
chk-hero → `tli-checklists.webp` (clipboard checklist beside laptop);
chk-cro-card → `crg-checkout.webp` (laptop checkout form, card in hand);
audit-hero → `ecommerce-audit-hero.webp` (strategists reviewing charts).

## Verification (verify.py PASS, build exit 0)

Copy 257/257, links 19/19, anchors 29, check cards 42, images 6/6 naturalWidth after full slow scroll, FAQ 7/7 opened, FAQ list 806.4px @1440 / 342px @390, H1 45 left (28 @390), section H2s 44 centre (30 @390), block H2 28 left (22 @390), eyebrow pill computed, hero 40/70 #F7F9FC, before/list/where #F7F9FC, wrong/sequence white, index sticky 110 (static @390), before image left of text, table header navy + even-row shading + cell colours/alignments, step-num pill, card link, CTA gradient 125deg radius 28 padding 72/56 white centre H2, section 90/100, dividers 5 × 1px #E6EBF3, hero img 860 16/9 cover, block img 16/9, before img 4/3, related img 16/10, desktop real-copy count 2, literal `\u2014`/`\u2019` 0 in rendered text and built HTML, overflow 0 @1440/@390, CRO Checklist regression clean (no chklaunch bleed). Screenshots eyeballed (hero, list).

## Variant verdict

Walkthrough is a paraphrased structure report — only 11 quoted fragments ≥40 chars, all narration, 0 copy quotes. No variant verdict drawable (same as CRO Checklist). Built from control throughout. Walkthrough icon guesses (truck, eye-off, megaphone, clock, puzzle, calendar-x) corroborate the wrong-card icon choices; truck-fast and calendar-xmark are proven fa classes in control, the other four are SVG on live.

## Known gaps

Reuse stand-ins with small invented on-screen text (tcb-cro checkout figures, crg-checkout form text, ecommerce-audit-hero "Q3 EXPENSES" sheet, tli-checklists handwriting); eyebrow/wrong-card/button SVG icons on live replaced with closest Font Awesome equivalents (outline/ghost button SVG icons omitted except All guides arrow, mirroring CRO clone); FAQ `<button>` vs live H3, no aria-label (shared); closing-line margin-top 24px family pattern (live widget has no margin rule).
