# Extraction — Guides 05: Customer Retention guide

- Live URL: https://dazzlecommerce.com/guides/customer-retention/
- Route: `app/guides/customer-retention/page.tsx`
- CSS prefix: `.ret-*` (confirmed free: 0× in `globals.css`, no `.tsx` uses it, before writing)
- Control: rendered `?amp=1` HTML (`live-amp.html`, 520,290 bytes, HTTP 200, page ID 2129) + WP REST record (`live-rest.json`, 264,068 bytes) + Elementor per-post CSS (`live-post-2129.css`, 400,322 bytes). The plain live URL hangs (curl 000, browser 504), same as the IEX guide.
- Walkthrough: `walkthrough-report.md`, walked 2026-12-10 07:03–07:30 PST. It is a **variant rendering** — see verdict below. Built from control only.

## Verdict

**WHOLESALE variant.** `verdict.py`: TOTAL 314, IN 216, OUT 98, OUT share 31%.
The walkthrough's own strings were grepped against control `<main>` text. The OUT list is dominated by variant copy — whole sentences reworded vs the served HTML (different endings, different intros), not just meta strings. Examples: "Five segments, each with a different job. Adding a sixth should require naming what would be sent to it that is not already sent to the other five." (control: "…that is not sent to any of these."); "Our article on abandoned cart flow structure covers the sequence, the timing and the objection order in full." (control: "in detail"); "If you want a single first action: export your orders and calculate the median gap between first and second purchase. Almost every decision in this guide follows from that number." (control: "Most flows are timed wrongly because nobody has."). The copy audit below is authoritative for the clone; the parent re-runs `verdict.py` for the recorded numbers.

## Verification

- `npm run build`: exit 0.
- `verify.py`: **57/57 checks passed**.
  - Copy audit: **419/419** control `<main>` blocks present in the built page (block-level, entity-aware; nested-block duplicates and `<br>` joins handled in the parser).
  - Links: **39/39** exact vs control `<main>` (control's 3 absolute related-card H3 URLs normalised to relative; the clone uses relative hrefs).
  - Images: **7/7** naturalWidth > 0 after full slow scroll.
  - Overflow 0 at 1440 and 390.
  - Literal `\u2014` / `\u2019` escapes in built HTML: 0.
  - CTA: gradient background, radius 28px, H2 white.
  - Eyebrows: section eyebrows are pills (#EFF4FD, 999px); summary eyebrow plain.
  - Desktop padding at 1440: hero 40/70, summary 66/24, chapters 50/40, services 84/84, rest 100/100, CTA 90/100.
  - H1 46px left; section H2s 44px centre; chapter H2s 30px left; summary H2 27px left.
  - Sticky index: position sticky, top 110px.
  - Contents grid 2 columns; contents card is a column (number bar above text); number bar #EFF4FD centre 14px.
  - Expert View navy #091325, radius 18px, padding-top 28px, inside chapter 06.
  - Div-table header: white text on navy (first cell included).
  - Checklist icons green #0D9668; summary icons blue #0B5BF4.
  - Meta strip padding 18/22 white, appears before hero buttons in DOM.
  - Breadcrumb Home › Resources › Guides › Customer Retention.
  - 4 captions (hero + ch2 + ch4 + ch7); ch4 caption contains "not for a desktop preview".
  - Takeaways close left 14.5px #6B7280.

## Walkthrough corrections proven against control (all built as control)

- CTA button 2 "How our retention work works" → `/email-retention-marketing/`; `/how-we-work/` 0× in `<main>`. Button 1 → `/contact/`.
- CTA panel IS a gradient (Elementor `background_background: gradient`, 125deg #0B5BF4→#0A44C4, radius 28px, padding 72/56). Walkthrough "SOLID bright blue" wrong.
- Ch4 link is a BUTTON "Read the article" → `/blog/abandoned-cart-flow-structure/`; walkthrough's `/resources/insights/abandoned-cart-email-flow/` 0× in `<main>`. Ch4 paragraph ends "in detail", not "in full".
- Ch5 link "Open the content calendar" → `/resources/templates/ecommerce-content-calendar/` (button, in a grey link-row box).
- Related-intro "cohort LTV" → `/tools/ltv-calculator/`; `/tools/cohort-ltv-calculator/` 0×. "customer lifetime value" → `/tools/customer-lifetime-value-calculator/`.
- Related guide 3 → `/guides/ecommerce-cro/`; `/guides/conversion-rate-optimization/` 0× in `<main>` (service slug).
- Header CTA is shared Calendly /30min (1× whole doc, 0× in `<main>`). Header untouched.
- Assessment links 0× in `<main>`; none built.
- "desktop" stray: false. The only "desktop" in `<main>` after stripping data-settings is the real ch4 caption sentence, built verbatim.
- Title: "eCommerce Customer Retention &amp; Email Guide | Dazzle" (AMP `<title>` verbatim; REST title is different and NOT used). Meta description, canonical, OG modifiedTime 2026-09-19T02:06:39-05:00, Twitter data1 "Less than a minute".
- Zero real `<table>` tags; all tables are div rows.
- NO FAQ section.
- Visible breadcrumb present (3× `&rsaquo;`).

## Walkthrough strings caught as variant/invented by the copy audit (fixed to control)

The walkthrough paraphrased or invented the section intros in the second half of the page; the copy audit caught all of them (control text now built verbatim):

- Examples intro: "The three arguments that come up on almost every retention programme we take over."
- Checklists intro: "Written to be worked through rather than read. Nothing here needs a tool you do not already have."
- Frameworks intro: "The two decisions that get reargued every quarter, written down so they stop being reargued."
- Framework One intro: "Tolerable frequency is set by how often somebody could plausibly buy from you, not by what a benchmark deck says. Find your median repeat gap in chapter two, then read across."
- Framework One note: "Flows sit outside this table. They are triggered by behaviour and are not part of the frequency budget."
- Framework One close: "If a send cannot justify itself as new, useful, ending or segment-specific, the cadence is not the problem."
- Framework Two intro: "When a retention programme needs everything doing, the order matters more than the list. Each step assumes the one above it has cleared."
- Framework Two close: "Programmes that start at step seven produce a loyalty scheme on a store that delivers late."
- Takeaways intro: "Eight sentences you could hand to somebody who is not going to read the guide."
- Services intro: "Three services that pick up the chapters above."
- Related intro: "The rest of the guide library, all published in full — plus the customer lifetime value and cohort LTV calculators, which do this guide's arithmetic two different ways." (inline links kept on both tool phrases)
- Takeaways close: "If you want a single first action: export your orders and calculate the median gap between first and second purchase. Most flows are timed wrongly because nobody has."

## Per-section CSS proof (from `live-post-2129.css`, widget ids in brackets)

- Hero [b0da6fc]: 40/70, bg #F7F9FC. H1 46px left. Pills: DM Sans 12.5px/700, ls 0.4px, #0A4ED4. Meta strip [2af5138]: white, padding 18/22, gap 16/18, in DOM before the buttons.
- Summary [6bae7d0]: 66/24. Card [34d7fa4]: #EFF4FD, 4px blue left border, radius 4px 20px 20px 4px, padding 34/34/34/38, gap 14. Eyebrow plain small-caps (NOT a pill); H2 27px left; items icon-list `fa-circle-check` blue #0B5BF4, text #5D6675 16px.
- Contents [b052c58]: 100/100. Grid [a560284]: repeat(2, 1fr), gap 20px. Card [4a08648]: **column** layout (number above text), border #E6EBF3, radius 18px, padding 22px, gap 12px. Number bar [6f33669]: #EFF4FD, radius 10px, padding 5px 0, centred, 14px/800/#0A4ED4. Text [9ce3b00]: gap 6px; desc 14.5px/1.6 #5D6675 left; time 12.5px/700 #6B7280 left. Eyebrow pill; H2 44px centre; intro 17px/1.7 #5D6675 centre.
- Before you start [201a6d0]: 100/100. Eyebrow pill ("Before you start" IS present). H2 44px **centre** (walkthrough said left — wrong). Audience cards: solid blue icon tiles left of H3. "NOT WRITTEN FOR" pale-orange box #FFF7ED, 4px orange left border.
- Chapters [955c776]: 50/40. Sticky index [83aeeb4]: sticky top, desktop only, offset 110, sticky_parent yes. Chapter H2s 30px left. Stat cards [1021c63]: white, border #E6EBF3, radius 16px, padding 20px, gap 5px; H4 label 26px/800/#0A4ED4; value 14.5px/700/#1B2437; caption 13.5px/#6B7280. Grid repeat(3, 1fr), gap 16px, 4 children (3+1 wrap). Div tables: header-row `--width:34%` (34/30/30 columns). Captions centre 13px #6B7280. Checklist items green `fa-circle-check` #0D9668.
- Expert View: **chapter 06**, after the "Why open rate stopped being a metric" bullets. Container [1f668d7]: **navy #091325** (walkthrough "pale panel" wrong), radius 18px, padding 28/30/26, gap 12px. Label 12.5px/800, ls 1.1px, #93B4FF. Quote 18px/500 white left. Attribution "Dazzle Commerce · Retention team" (#AEBBD2, strong white).
- Examples: H2 44px centre (walkthrough said left — wrong). Cards white, border #E6EBF3, radius 22px, padding 24/26/22/22. Before/after box [c9d9b52]: #F7F9FC, radius 12px, padding 16px, gap 10px; Before para #5D6675, After para #1B2437, both 14.5px/1.6. Outcome 14.5px/1.65 #5D6675. Footnote [2ffa079] centre 15px/1.7 #6B7280.
- Checklists: H2 44px centre. Cards as MPG. Closing line [aae43d7] centre 15px/1.7 #6B7280.
- Frameworks: H2 44px centre. Both frameworks white cards, radius 22px, padding 30/32. Framework Two steps gap 12px.
- Takeaways: H2 44px centre. Card white, radius 22px, padding 32/32/34/30; steps gap 13px. Closing line [22a65b9] is a **separate widget below the card** (not inside it, unlike MPG): left 14.5px/1.65 #6B7280.
- Go deeper [fb46f99]: 84/84. H2 44px centre. Icon LEFT of H3 (solid blue tile).
- Related [ff9fd09]: 100/100. Eyebrow pill; H2 44px centre; intro centre with inline tool links. Cards: image NOT a link in control (plain `<img>`); H3 links are absolute URLs in control, relative in the clone.
- CTA wrapper [a890ceb]: 90/100. Gradient container [303cd88]: linear-gradient(125deg, #0B5BF4 0%, #0A44C4 100%), radius 28px, padding 72/56, gap 18px.

## Structure

13 sections, no FAQ: hero (#ret-hero, breadcrumb, 2 pills, H1 left, intro, 4-item meta strip, 2 buttons, hero image + caption), executive summary (#ret-summary), contents (#ret-contents, 2-col, 8 cards), before-you-start (#ret-audience), sticky chapter index + chapters 01–08 (#ret-chapters), worked examples (#ret-examples), three checklists (#ret-checklists), frameworks (#ret-frameworks), key takeaways (#ret-takeaways), go deeper (#ret-services), related guides (#ret-related), final CTA (#ret-cta, gradient). Chapter images with captions in ch2 (ret-report), ch4 (ret-email), ch7 (ret-unbox). Ch1: 4 stat cards + 5-row div table. Ch2: 4 numbered steps + 4 bullets. Ch3: 5-row div table + 4 bullets. Ch4: 5-row div table + 5 bullets + "Read the article" button. Ch5: 4 bullets + 4 numbered steps + "Open the content calendar" button. Ch6: 5 bullets + 3 bullets + Expert View. Ch7: 4 bullets + SMS paragraph + 3 bullets. Ch8: 4 bullets + 4-row div table + 2 closing paragraphs. Framework One: cadence table (4-row div table) + note + close. Framework Two: 7-step priority order + close.

## Image mapping

| Control file (2026/09) | Clone file | Scene (verified by viewing) |
|---|---|---|
| ret-hero.jpg | ret-hero.webp (422,120 B, new) | Woman packing orders beside a laptop in a small eCommerce workspace |
| ret-report.jpg | ret-report.webp (248,024 B, new) | Laptop showing a "Cohort Retention" dashboard |
| ret-email.jpg | ret-email.webp (243,418 B, new) | Close-up smartphone showing an email inbox |
| ret-unbox.jpg | ret-unbox.webp (370,470 B, new) | Hands holding an open plain kraft delivery box with tissue paper |
| grw-hero.jpg | gdx-grw.webp (reuse) | Same live file as Guides index card 1; scene matches this page's alt |
| mkg-hero.jpg | gdx-mkg.webp (reuse) | Same live file as Guides index card 2; scene matches this page's alt |
| crg-hero.jpg | gdx-crg.webp (reuse) | Same live file as Guides index card 3; scene matches this page's alt |

All 4 new images were viewed and confirmed to match the live alt/scene. The 3 reuses were viewed on the Guides index build and re-confirmed against this page's related-card alts (identical live files). No third-party brand text/livery reproduced.

## Files created / edited

- Created: `app/guides/customer-retention/page.tsx` (~1,500 lines)
- Edited: `app/globals.css` — new `.ret-*` block immediately before `/* Footer */` (~170 rules)
- Created: `~/workspace/guide-customer-retention/verify.py`, `verdict.py`, `extraction.md` (this file)
- Images: `public/images/ret-hero.webp`, `ret-report.webp`, `ret-email.webp`, `ret-unbox.webp` (new); `gdx-grw.webp`, `gdx-mkg.webp`, `gdx-crg.webp` (reuse, already in repo)

## Known gaps

- New images are matching stand-ins with small invented on-screen text/digits (e.g. dashboard figures), not pixel-identical to the live photos.
- Contents-card H3 size (17.5px) and several list/card gaps are family values from MPG, not separately probed per widget on this page.
- The takeaways-close top margin (24px) is the family footnote value; control's section gap is 0px with no widget margin found — the 24px keeps it visually consistent with the other two footnotes on the page.
- Meta-strip padding: an early probe read 16px all-around, but the direct desktop rule in `live-post-2129.css` is 18px/22px (same as MPG); built as 18/22 and verified.
- The copy audit counts blocks, not individual inline-link split strings; link hrefs were verified separately (39/39).
- `verdict.py` counts walkthrough meta strings (footer, header CTA, layout notes) in its TOTAL; the wholesale verdict rests on the variant copy in the OUT list, and the parent re-runs it for the recorded numbers.

## What was NOT done (parent's job)

- No push (no STATUS.md / RECORD_REGISTER.md / MEMORY.md edits, no Header/Footer changes).
- Images not yet uploaded to GitHub; code not yet pushed. Parent uploads, blob-verifies, pushes, and updates records.
