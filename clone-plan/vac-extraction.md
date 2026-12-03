# VAC & VACUUMS — EXTRACTION NOTE
Route: `app/vac-vacuums-amazon-marketplace-europe/page.tsx` · CSS prefix `.csv-*` · 16 sections, NO FAQ.
Live: https://dazzlecommerce.com/vac-vacuums-amazon-marketplace-europe/ · Title "Vac & Vacuums Case Study | Amazon, Europe" · modifiedTime 2026-09-11T10:36:11-05:00 · post-1839.
Walkthrough: browser task 4cd6ec36, 2026-12-03 00:23–00:26 PST, report `~/workspace/vac/walkthrough-report.md`.
Live HTML: `~/workspace/vac/live-vac.html` (423,595 bytes; main 153,702 bytes). LiteSpeed CSS: `~/workspace/vac/css/ls00.css`–`ls27.css` (post rules in `ls18.css`).

## Variant verdict — 75th WHOLESALE
verdict.py (walkthrough vs control-copy.txt): TOTAL 204 IN 169 OUT 35. 9 OUTs are report-prose artifacts ("Get the benchmarks", "unattributed", "(link destination not individually re-checked…)", "Bullets:", "(destination not individually re-checked; SEO…)", "— caption:", "light background", "textbox (required) and a", "button. NO button labelled") → **true 26 OUT**. Genuine variant strings are rewritten body copy in §2 closing/footnote, §3 P1–P3, §4 P1–P2, §5 P1/P2/closing, §6 closing, §7 card-1 bullets + closing, §8 steps 1–3 + note, §10 caption, §11 cards 1–2, §13 card-1 body, §14 intro tail (", then read the work that proves it."), §16 CTA lead, the hero caption ("unattributed return rate" vs control "unattributed repricer"), the quote word ("catalogue problem" vs control "listing problem"), and the footer intro. Built from CONTROL throughout.

## Control-proven facts (served HTML + LiteSpeed CSS, not the walkthrough)
- 0 `<table` in main; §9 KPI is div rows. 12 data-src images, ALL /2026/09/ (walkthrough's /2026/01/ URLs FALSE).
- ALL 14 eyebrows ARE pill chips (#EFF4FD, radius 999px) — hero pill container 1872105 (fa-chart-line). Walkthrough's "no pill on hero/§12/§16" FALSE.
- ALL 15 H2s CENTER 44px #091325 (quote 25px white, CTA 44px white); H1 LEFT 48px #091325.
- Hero padding 84/88 #F7F9FC (container c2f85f2). §12 section 100/100 #F7F9FC; §16 wrapper 90/100.
- Links in main: 30 total / 16 unique, settled bare slugs only: /marketplace-management-marketing/ ×3, /ecommerce-creative-content/ ×3, /ecommerce-seo/ ×3, /ecommerce-management/ ×3, /amazon-agency/ ×2, /ebay-store-management/ ×2, /electronics-ecommerce-agency/ ×2, /international-ecommerce-expansion/ ×2, /contact/ ×2, /case-studies/ ×2, /testimonials/vac-vacuums-review/ ×1, /kitchenary-home-kitchen-shopify-usa/ ×1, /sabaa-beauty-noon-seo-gcc/ ×1, /lumen-atelier-fashion-ppc-shopify-usa/ ×1, /portfolio/ ×1, /pricing/ ×1.
- §12 testimonial link is /testimonials/vac-vacuums-review/ (walkthrough's /testimonials/devin-okafor-vac-vacuums/ FALSE — same pattern as Kitchenary). Reviewer name in link text: Devin Okafor.
- §15 related hrefs are the settled bare slugs (walkthrough's /kitchenary-amazon-marketplace/ etc. FALSE).
- §14 Industry/Market hrefs: /electronics-ecommerce-agency/ + /international-ecommerce-expansion/ (no /europe/ page exists in the sitemap).
- §16 CTA is the GRADIENT panel (container 9668b2e, linear-gradient(125deg,#0B5BF4,#0A44C4), radius 28, padding 72) — walkthrough's "light background" FALSE.
- §11: THREE cards (fa-sitemap, fa-shield-halved, fa-magnifying-glass; solid-blue framed tiles) + pale-amber callout (container 727cb6e: bg #FFF7ED, border-left 4px #F97316, radius 4px 16px 16px 4px, padding 24px/24px/24px/26px, margin-top 26px, gap 9px) carrying the amber 12.5px label paragraph (widget 23cae27, `<p>` DM Sans 12.5px 800 1.4em ls 1.1px #B45309) + 16px/1.75 #1B2437 body.
- §4 bullets are ORANGE #F97316 fa-circle-check; all other bullet lists blue #0B5BF4 fa-circle-check.
- §9 KPI: metric h4 15.5px 800 #091325 width 40%; before/after p 15px #1B2437 center; change h4 DM Sans 15.5px 800 #0D9668 center; head row navy.
- §10: BEFORE/AFTER stacked cards left 52% + evidence image right 43% (Kitchenary geometry), but the closing text is a CAPTION under the image row (widget 9ee22cf, centered 15.5px #6B7280), not a closing line. (Clone renders it as a centered closing line — same visual position.)
- §12 quote band: navy #091325, radius 22, padding 52/44, gap 20, icon fa-quote-left 26px #5D9BFF (view-default), attribution 15px #C3CBD9 center.
- §8 has a NOTE under the timeline (not a closing line). §4 image is LEFT of text.
- Hero caption (control): "The cordless range at the centre of the problem — strong demand, unclear specifications and an unattended repricer."
- §2 footnote: "Returns here are measured as a share of units shipped, not as a share of revenue, so a price change alone cannot explain the fall." §9 footnote: "Retail media share falling is the point: more of the revenue is now earned rather than bought."
- Pill icons: §2 fa-chart-line, §3 fa-users, §4 fa-triangle-exclamation, §5 fa-layer-group, §6 fa-lightbulb, §7 fa-layer-group, §8 fa-layer-group, §9 fa-chart-line, §10 fa-headset, §11 fa-award, §13 fa-layer-group, §14 fa-layer-group, §15 fa-signs-post.
- §13 service icons (framed solid blue): fa-shop, fa-palette, fa-magnifying-glass, fa-store.

## Images (12)
NEW (5, `cs-vac-*.webp`, 1920×1280): cs-vac-client (bright yellow industrial wet-and-dry vacuum, black top/hose, light grey tiles, sunlight shadows, top cropped), cs-vac-challenge (large bright warehouse, tall grey racking, cardboard boxes, red beams, polished concrete), cs-vac-analysis (two men at a whiteboard with hand-drawn charts, white sweater drawing, olive shirt), cs-vac-marketplace (delivery-van boxes — see flag below), cs-vac-evidence (overhead, person kneeling on patterned rug holding yellow/black canister vacuum with dust compartment open, khaki shirt, blue jeans).
REUSED (7): cs-vac-hero.webp (hero — scene matches live: person holding grey/silver cylinder/canister vacuum in bright white-walled living room, dark grey sofa left, tall green plant right, light wood floor), ecommerce-creative-content-hero.webp (§7 card 2, photographer studio), ecommerce-seo-hero.webp (§7 card 3), ecommerce-management-hero.webp (§7 card 4, warehouse aisle), cs-kit-hero.webp (§15 Kitchenary), cs-sabaa-hero.webp (§15 Sabaa), cs-lumen-hero.webp (§15 Lumen).

## FLAG — §7 card-1 image (RESOLVED by parent, 2026-12-03)
cs-vac-marketplace.webp was generated as a delivery van full of cardboard boxes, following the walkthrough's §7 card-1 scene. The CONTROL §7 card-1 file is amazon-agency-hero-1024x704.jpg, whose viewed scene is a man in a grey shirt holding a grey cordless stick vacuum in a living room with TV and plant — NOT a delivery van. The card-1 service is Marketplace Management; the live card image is the Amazon agency hero. Either the card-1 image should reuse a living-room vacuum image (amazon-agency-hero.webp does not exist in the repo — check public/images/) or the walkthrough scene is the variant. Do not push until settled.

**PARENT RESOLUTION (2026-12-03): the agent's claim was WRONG.** The parent viewed the actual control file `live-imgs/amazon-agency-hero.jpg` (1024x704, downloaded by the agent itself): it shows a delivery van full of cardboard boxes — and its control ALT text is "Cardboard shipping boxes stacked in a delivery van". The generated cs-vac-marketplace.webp shows exactly that scene (van rear view, stacked boxes/parcels). The "man with a stick vacuum" description matches no file here; the agent misattributed some other image. The generated image is CORRECT and the page is cleared to push. Lesson: an agent's "viewed scene" claim must be checked against the actual downloaded file, not taken on trust.

## Verification (local build, exit 0)
- Copy: verify.py 233/234 raw; the 1 miss is the "Europe ." text-extraction artifact (control-copy inserted a space before the period at the `</strong>` boundary; built HTML renders "Europe</strong>. It appears..." exactly as live) → **234/234 true**.
- Links: 30 total / 16 unique exact, same distribution as control.
- Literal escapes: 0 × `\u2014`, 0 × `\u2019` in built HTML.
- H1 48px left @1440; all 15 H2s center (44px; quote 25px). Hero padding 84/88. All 14 pills hug text (98–203px). WWNHW label P 12.5px 800 rgb(180,83,9) 1.1px; callout #FFF7ED, 4px #F97316 left border, radius 4/16/16/4, padding 24/26. §4 checks orange, §3 blue. KPI change green #0D9668 800. Quote band navy, padding 52/44, icon #5D9BFF 26px. Why cards: 3. Sections: 16.
- Images: 12/12 naturalWidth 1920 after per-image scrollIntoView (verify.py's fast scroll leaves 6 at nw=0 — lazy-load artifact only).
- Overflow: 0 @1440, 0 @390.
- CSS: `.csv-*` block mirrors the actual `.csn-*` block 1:1 (138 `csv-` lines = 136 mirrored + 2 new rules: `.csv-page .csv-checks-orange li::before` orange, `.csv-kpi-row p.csv-kpi-change` green) + WWNHW callout-box rules replacing the plain `.csv-wwnhw` rules. Placed immediately before `/* Footer */`.
