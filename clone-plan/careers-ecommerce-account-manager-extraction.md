# eCommerce Account Manager (Careers) — extraction note

Route `app/careers/ecommerce-account-manager/page.tsx`, prefix `.cram-*` (grep-verified free in globals.css + app tsx; block immediately before `/* Footer */`). Run 5 page 3; will be 164/177 when pushed. NOT pushed by builder.

## Control
- Plain live URL served 200, 285,021 bytes (`live-am.html`); REST 21,803 bytes. Re-extracted nodes identical to `control-text.txt` (36 nodes incl. `<main>` artefact; 35 real).
- LiteSpeed post CSS fetched directly: elementor-post-1196 → `99b67c9c….css` (29,882 bytes) saved as `post-1196.css`. All values proven there + control DOM data-ids. Inline `dz-site-fixes` has no careers/post-1196 rules.
- Title "eCommerce Account Manager - Remote Job | Dazzle"; desc + data1 "Less than a minute" confirmed in control head.

## Structure (3 sections, live element ids in parens)
1. Hero (351bf5b) pale #F7F9FC, pad 84/72 (52/46 ≤767), boxed 1200: pill row gap 8 — Remote (377d83e, bg #E6F6F0, text #0D9668), Full-Time + Operations (bg #EFF4FD, text #0B5BF4); pills radius 999, pad 6/14, DM Sans 12.5px/700 ls .2px, flex-grow/shrink 0 = hug text in a row. H1 (a389b5e) Jakarta 62px/800 lh 1.15 ls -1 navy left (44 ≤1024, 36 ≤767). Sub (c42a1f1) "Management · Client Success" DM Sans 16/1.7 #6B7280 (15 ≤767). Button row (975167f) gap 14 pad-top 10: "Apply for this role" (40f4b25) solid #0B5BF4, radius 12, pad 17/28, shadow, paper-plane icon → `/careers/#talent-pool`; "Back to all roles" (15f7518) white, 2px #D9E1EE border, navy, arrow-left icon → `/careers/#open-positions`.
2. Body (c538087) white (no live bg rule; explicit #fff), pad 100/100 (72 ≤1024, 56 ≤767), boxed 1200 full-width column (no 800px cap in post CSS), inner gap 44, blocks gap 16. H2 Jakarta 28/800 lh 1.25 ls -.7 navy left (26 ≤1024, 24 ≤767). Text DM Sans 17/1.72 #5D6675 (16 ≤767). Icon lists fa-circle-check, icon #0D9668 19px, text 16/1.6 #5D6675, item spacing 13px (6.5 pad + 6.5 margin). Blocks: About (1 para), What you will own (6), What we are looking for (5), Nice to have (4), What we offer (1 para; salary sentence is `<strong>` inside same `<p>` + " — before you invest time in a process.").
3. Final CTA (840a9ac) pad 90/100 (72/72 ≤1024, 56/56 ≤767); gradient panel (0741437, DOM-containment: gradient element contains CTA H2) 125deg #0B5BF4→#0A44C4, radius 28, pad 72/56 (44/24 ≤767), gap 18, centred. H2 Jakarta 44 white centre (36/30). Lead DM Sans 17/1.7 #CFE0FE max-640 centre. Buttons gap 16 margin-top 16: "Apply Now" white/blue fa-calendar-days → `/careers/#talent-pool`; "See All Open Roles" ghost 2px rgba(255,255,255,.42), arrow-right after text → `/careers/#open-positions`. Standard `.final-cta-blue` inner-container pattern.

No FAQ, no images, no form in main. Anchors 4 total, 2 unique hrefs, 0 external — mapping proved by DOM position.

## Corrections vs walkthrough/brief
- Walkthrough full-width stacked pills REJECTED: post CSS proves row of hug-text pills (flex-grow/shrink 0); rendered pill width 75px @1440.
- Walkthrough apply hrefs (`/careers/apply/?role=…`, `/careers/`) and header `/free-strategy-call/` variant; control hrefs used. Extra About/Offer paragraphs variant; control copy only.
- Walkthrough ~800px body column not in control CSS (boxed 1200, inner 100%); built full-width.
- Buttons are 12px-radius rectangles (live), not homepage pills — proven per widget, same exception family as checklist heroes.
- Parent facts all confirmed (title/desc/data1, 2 hrefs, 0 images, no FAQ, gradient CTA, salary two nodes = one `<p>` with `<strong>`).

## Verification
Build exit 0. verify.py FAILS: none — copy 35/35, links 2/2 (4 anchors, mapping exact), pills 3, blocks 5, checks 6/5/4=15, images 0, hero/body/CTA paddings+backgrounds, pill colours/radius/size, H1 62, sub, both hero buttons, H2 28, text 17, check li/icon, salary strong, CTA gradient/radius/pad/H2/lead computed, overflow 0 @1440/@390, H1 36 + hero 52/46 @390, literal escapes 0, careers index regression (no cram classes; index title is homepage title — known no-metadata state, asserted as-is).
Verdict: walkthrough paraphrased; 2 quoted fragments ≥40 chars, 2 IN / 0 OUT raw and clean entity-aware, OUT-in-REST 0 — no wholesale verdict drawable, counts unchanged.

## Gaps
- FA icons for live inline SVGs (paper-plane/arrow-left/arrow-right; calendar-days is FA on live). Check icon fa-circle-check matches live class.
- Hero/body side padding: live 20px (18 ≤767) vs clone container 24px — family pattern, not page-scoped.
- No images to generate/reuse. STATUS/REGISTER/MEMORY/Header/Footer untouched. Ready for parent re-verify → code push → records.
