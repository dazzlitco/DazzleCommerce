# PPC Specialist — extraction (run 5 page 4; 165/177 when pushed)

Route `app/careers/ppc-specialist/page.tsx`, prefix `.crppc-*` (grep-verified free; block immediately before `/* Footer */` in globals.css). Control: live-ppc.html plain served HTML (284,957 bytes, HTTP 200), live-rest.json (21,684 bytes), post-1195.css fetched directly from uploads/elementor/css (30,310 bytes). Control-text re-extraction identical to saved (36 nodes incl. `<main>` artefact → 35 copy nodes).

## Structure (3 sections)
1. Hero pale #F7F9FC 84/72: pill row gap 8 (Remote green #E6F6F0/#0D9668, Full-Time + PPC blue #EFF4FD/#0B5BF4, radius 999, pad 6/14, DM Sans 12.5/700, hug-text — rendered width 75px), H1 "PPC Specialist" Jakarta 62/800 left navy, sub "Paid Media · eCommerce" 16 #6B7280, buttons radius 12 pad 17/28 (Apply for this role solid #0B5BF4 + paper-plane → `/careers/#talent-pool`; Back to all roles white 2px #D9E1EE + arrow-left → `/careers/#open-positions`).
2. Body white #FFF 100/100, boxed 1200 column, blocks gap 44, H2 Jakarta 28/800 left, text DM Sans 17/1.72 #5D6675: About the role (1 para); What you will own 6 checks; What we are looking for 5; Nice to have 4 (fa-circle-check #0D9668 19px, li 16/1.6); What we offer para with salary sentence as `<strong>` in same `<p>` (DOM-proved, same as AM).
3. Final CTA white 90/100, gradient panel (element c60f590 data-settings gradient; post CSS `linear-gradient(125deg,#0B5BF4,#0A44C4)`, radius 28, pad 72/56 via .final-cta-blue inner container), H2 44 white centre, lead #CFE0FE max-640, Apply Now white + fa-calendar-days → `#talent-pool`, See All Open Roles ghost 2px rgba(255,255,255,.42) + arrow-right → `#open-positions`.
Responsive (post CSS): ≤1024 H1 44, body 72, H2 26, CTA 72/72, CTA H2 36; ≤767 hero 52/46, H1 36, sub 15, body 56, H2 24, text 16, CTA 56/56, panel 44/24, CTA H2 30, lead 16.
No FAQ (no FAQPage JSON-LD), no images in main, no form in main. Metadata title/desc/data1 "Less than a minute" from control head.

## Proof method
Post-1195 declaration multiset compared with AM post-1196: identical modulo formatting (#FFFFFF vs #FFF, rgba spacing, var() spacing) — every value re-proven, `.cram-*` block mirrored as `.crppc-*`. Anchor label→href mapping extracted by DOM position (4 anchors, 2 unique hrefs). Icons in control main: e-fas-paper-plane, e-fas-arrow-left, fas fa-circle-check ×15, fas fa-calendar-days, e-fas-arrow-right.

## Corrections vs walkthrough/brief
- Walkthrough stacked full-width pills rejected (post CSS row, hug-text; same as AM).
- Walkthrough extra About pod sentence + Offer decision-makers copy rejected (control 1 para each; variant).
- Parent facts all confirmed (title, desc, data1, 2 hrefs, 0 images, no FAQ, check counts 6/5/4, gradient CTA, salary strong).
- One verify-script defect fixed (regression block initially still pointed at careers index; corrected to Account Manager page + gradient check). No page defects; verify clean.

## Verification
Build exit 0. verify.py FAILS: none — copy 35/35, links 2/2 (4 anchors, mapping exact), pills 3, blocks 5, checks 6/5/4, images 0, hero/body/CTA paddings+backgrounds, pill colours/radius/size/width, H1 62, sub, both hero buttons, H2 28, text 17, check li/icon, salary strong, CTA gradient/radius/pad/H2/lead computed, overflow 0 @1440/@390, H1 36 + hero 52/46 @390, literal \u2014/\u2019 0, AM regression (no crppc classes, title + CTA gradient intact).
Variant verdict: walkthrough paraphrased, 0 quoted fragments ≥40 chars → raw IN 0/OUT 0, clean IN 0/OUT 0, OUT-in-REST 0; no wholesale verdict drawable, counts unchanged.

## Known gaps
FA icons for live inline SVGs (paper-plane/arrow-left/arrow-right; calendar-days + circle-check match live FA). Container side padding 24px vs live 20px family pattern. NOT pushed; STATUS/RECORD_REGISTER/MEMORY/Header/Footer untouched.
