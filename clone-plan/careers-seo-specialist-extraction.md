# SEO Specialist (Careers) — extraction note

Run 5 page 5; will be 166/177 when pushed. Built 2026-12-14, NOT pushed by builder.

## Route / files
- `app/careers/seo-specialist/page.tsx` (new), prefix `.crseo-*` (grep-verified free: 0 hits in globals.css and app/ before build), block immediately before `/* Footer */` in `app/globals.css`.
- Control: `~/workspace/careers-seo-specialist/` — live-seo.html (plain served, 284,975 bytes), live-rest.json (21,854 bytes), control-text.txt (36 nodes; independent re-extraction identical), post-1194.css (fetched directly, 30,310 bytes), walkthrough-report.md, verify.py, verdict.py.

## Control facts (all parent facts confirmed)
- Title "SEO Specialist - Remote eCommerce Job | Dazzle"; meta desc as briefed; data1 "Less than a minute"; og:type article.
- 0 tables, rsaquo 0, "desktop" 0 outside data-settings, forms 2 (header/footer; 0 in main), images 0 in main.
- JSON-LD: Place, ProfessionalService/Organization, WebSite, BreadcrumbList, WebPage, Person, Article. No FAQPage — no FAQ built.
- Anchors in main by DOM position (4 total, 2 unique): "Apply for this role" → `/careers/#talent-pool`; "Back to all roles" → `/careers/#open-positions`; "Apply Now" → `/careers/#talent-pool`; "See All Open Roles" → `/careers/#open-positions`.
- Hero pills are H6 in live DOM (Remote / Full-Time / SEO); cloned as h6.
- Salary line DOM-proved: offer paragraph contains `<strong>The salary band for this role is shared at the first conversation</strong> — before you invest time in a process.` in the same `<p>`.
- FA in main: fa-calendar-days, fa-circle-check; 3 inline SVGs (paper-plane, arrow-left, arrow-right buttons).
- Inline style blocks: global n-accordion CSS only (no FAQ on page — irrelevant); no page-specific overrides.

## CSS proof
- post-1194.css declaration multiset identical to PPC post-1195.css (585/585); rule bodies identical modulo `.elementor-1194` vs `.elementor-1195` selector scope. `.crppc-*` block mirrored 1:1 as `.crseo-*`.
- Proven values: hero #F7F9FC pad 84/72; pill row flex gap 8 wrap; pills radius 999 pad 6/14, DM Sans 12.5px/700/ls .2px, Remote #E6F6F0/#0D9668, Full-Time+SEO #EFF4FD/#0B5BF4, hug-text (rendered 75px); H1 Jakarta 62/800/lh 1.15/ls -1 #091325 left; sub DM Sans 16/lh 1.7 #6B7280; hero buttons radius 12 pad 17/28 (primary #0B5BF4 + shadow, white 2px #D9E1EE); body white pad 100/100, blocks gap 44, H2 Jakarta 28/800/lh 1.25/ls -.7 #091325 left, text DM Sans 17/lh 1.72 #5D6675; check lists icon #0D9668 19px, text 16/lh 1.6 #5D6675, item spacing 13px (6/5/4); CTA section pad 90/100, panel gradient linear-gradient(125deg, #0B5BF4 0%, #0A44C4 100%) (gradient element data-id 8cf9b1c), radius 28, pad 72/56, H2 Jakarta 44 white centre, lead #CFE0FE max-640 centre, buttons radius 12 pad 17/28 (white + ghost 2px rgba(255,255,255,.42)).
- Responsive proven in post CSS: ≤1024 H1 44, body pad 72/72, H2 26, CTA pad 72/72, CTA H2 36; ≤767 hero 52/46, H1 36, sub 15, body 56/56, H2 24, text 16, CTA 56/56, panel 44/24, CTA H2 30, lead 16.

## Corrections vs walkthrough
- Stacked full-width pill bars rejected: post CSS proves flex row of hug-text pills (same as AM/PPC).
- Extra About pod/judged copy and Offer meetups copy rejected as variant; control has 1 paragraph each.
- Walkthrough href mapping matched control (Apply → #talent-pool, Back/See → #open-positions).
- Buttons are live 12px rectangles, not homepage pills.

## Verification (build exit 0, verify.py FAILS: none, clean first run)
- Copy 35/35 (36 nodes minus `<main>` artefact), links 2/2 unique, anchors 4/4 with label→href mapping exact, pills 3, blocks 5, checks 6/5/4 (15 total), images 0.
- Computed: hero/body/CTA paddings+backgrounds, pill colours/radius/size/width, H1 62, sub, both hero buttons, H2 28, text 17, check li/icon, salary strong, CTA gradient/radius/pad/H2/lead; overflow 0 @1440/@390; H1 36 + hero 52/46 @390; literal \u2014/\u2019 0; PPC regression clean (no crseo classes, title + CTA gradient intact).
- Variant verdict: walkthrough paraphrased; 0 quoted fragments ≥40 chars → raw IN 0/OUT 0, clean IN 0/OUT 0, OUT-in-REST 0 — no wholesale verdict drawable, counts unchanged.

## Known gaps
- Font Awesome icons for live inline SVGs (paper-plane/arrows; calendar-days + circle-check match live FA).
- Container side padding 24px vs live 20px family pattern.
- No images (0 in control main) — none generated, no upload needed; sync entries code + records only.
- STATUS.md / RECORD_REGISTER.md / MEMORY / Header / Footer untouched.
