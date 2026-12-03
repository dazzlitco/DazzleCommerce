# VAC testimonial review — extraction note (control-proven)

Route: `app/testimonials/vac-vacuums-review/page.tsx` · CSS prefix `.tvv-*` (mirrors the actual `.tnr-*` block 1:1, with the corrections below) · 13 sections, NO FAQ, NO stars.

Source: cloud-browser walkthrough 2026-12-03 02:15–02:25 PST (browser task 507d571c) + served HTML `live-testimonial-vac.html` (356,603 bytes, post-2018) + 29 LiteSpeed CSS files in `css/`. CONTROL IS CANONICAL.

## Identity
- Title: "Vac and Vacuums on Working With Dazzle Commerce" ("and" in title); H1: "Vac & Vacuums on Working with Dazzle Commerce" ("&" in H1, lower-case w). H1 45px/800/1.12/-1.5px #091325 LEFT.
- modifiedTime: 2026-09-12T00:24:32-05:00 (article:modified_time / og:updated_time).
- og:description: "Devin Okafor, founder of Vac and Vacuums, on discovering that a European price war and a climbing return rate were the same listing problem."
- Hero padding 40/70, bg #F7F9FC. Reviewer: Devin Okafor, Founder, avatar "DO" (46px #EFF4FD circle, #0A4ED4 initials). Facts: Electronics / Amazon & eBay / Europe / 12 weeks, ongoing.
- Hero tags are pill chips (#EFF4FD bg, #E6EBF3 border, radius 999, 12.5px/700 #0A4ED4): "Client review" → /testimonials/, "Marketplace management" → /marketplace-management-marketing/.

## Control-proven corrections to the walkthrough (ALL verified in served HTML + LiteSpeed CSS)
1. **13 sections, not 14.** Same 13-section family shape as Kitchenary/NutriBlend.
2. **ALL links are bare slugs** — walkthrough's /case-studies/…/ and /services/…/ patterns FALSE everywhere: case-study links → /vac-vacuums-amazon-marketplace-europe/ (×5), §11 cards → /marketplace-management-marketing/, /ecommerce-creative-content/, /ecommerce-seo/, /ecommerce-management/, /amazon-agency/; §12 card 2 → /kitchenary-home-kitchen-shopify-usa/.
3. **§11 header is SWAPPED vs walkthrough**: eyebrow "The work behind this review", H2 "What actually ran on this account" (walkthrough had them the other way round). Same swap on **§12**: eyebrow "More client stories", H2 "Other engagements, in their own words".
4. **§12 intro is the "fuller account" version** (as NutriBlend): "Reviews are being published one at a time. Where a review is not live yet, the case study is the fuller account."
5. **CTA is the GRADIENT PANEL** (linear-gradient 125deg #0B5BF4 → #0A44C4, radius 28, padding 72/56), NOT dark navy. H2 "Selling on a marketplace you do not control?", buttons → /book-a-strategy-call/ + /pricing/.
6. **Expert view is the NAVY CARD** (#091325, radius 18, padding 28/26/30/30): label #93B4FF 12.5px, quote white 18px/500 LEFT, attribution #AEBBD2 14.5px. Note sits OUTSIDE the card, centered grey 14px: "Published with the client's approval following the engagement review. The case study sets out how each figure below was measured." ("case study" links → bare slug).
7. **Hero image file is NOT the walkthrough's**: control is sea-insight-strategy-1024x682.jpg (ALT "Team discussing marketplace strategy in an office") — the walkthrough's vac-and-vacuums-case-study-1024x640.jpg appears 0× in control. The VIEWED scene is the same meeting-room group photo the walkthrough described (red shoji screens, grey-haired man in suit + purple tie, bald Black man with grey beard, woman with dark curly hair + glasses). ALT kept verbatim.
8. **§6 + §7 do NOT share one file**: control §6 image is feed-hero-1024x640.jpg with ALT "Flat lay of consumer products and packaging representing an eCommerce product catalogue" (viewed: Apple product boxes flat lay — NOT the walkthrough's "green bottle, orange cup, red sneakers" alt). **§7 has NO image in control** (the walkthrough's "smiling customer in an orange apron" image does not exist on this page).
9. **§12 card images are the case-study heroes, not the walkthrough's files**: card 1 cs-nutriblend-hero (supplement capsules on magenta), card 2 cs-kitchenary-hero (stainless cookware on grey countertop), card 3 res-cases (team presenting at whiteboard). Walkthrough's nutriblend-/kitchenary-/creative-services-1024x640.jpg files appear 0× in control.
10. **All 11 H2s CENTER 44px/800/1.15/-1px #091325** (steps 36/30) — walkthrough's CENTER claim proven per-widget.
11. **Section eyebrows ARE pill chips** — #EFF4FD bg, #DCE8FE 1px border, radius 999, padding 7px 18px 7px 15px, margin-bottom 6px, align-self center, width fit-content; icon 16px + text 14px/700 #0B5BF4. **FLAG — family-wide defect found while proving this: the NutriBlend control has the IDENTICAL pill wrapper (5fd9a2b, post-11.css), and Kitchenary's control has the same wrapper structure, but the pushed Kitchenary (.trk-eyebrow) and NutriBlend (.tnr-eyebrow) clones render eyebrows WITHOUT the pill background. The parent should fix .trk-eyebrow/.tnr-eyebrow (add the pill) on those two pushed pages. VAC builds the pill correctly.**
12. Eyebrow icons (icon-list widgets): §3 fa-headset, §4 fa-layer-group, §5 fa-flag-checkered, §6 fa-route, §7 fa-chart-line, §8 fa-layer-group, §9 fa-layer-group, §10 fa-layer-group, §11 fa-quote-left, §12 fa-users.
13. §11 cards DO have solid-blue 46px icon tiles (20px icon, radius 13): fa-file-lines, fa-store, fa-pen-nib, fa-magnifying-glass, fa-gears, fa-brands fa-amazon.
14. §7 stats: values BLUE #0B5BF4 40px/800 (text-align start inside cards), labels 16px/800 #091325, captions 14px #6B7280. Stat cards are white bordered cards (radius 22, padding 26/22/28/22). "See how these were measured" is an outline button (white, 2px #D9E1EE, radius 12, padding 17/28), centered, margin-top 26px. NO outcome quote in §7 (unlike NutriBlend).
15. §3/§5/§6 are SPLITS (row, gap 44px, align center; text col 52%, img col 43% + caption 13px #6B7280 centered under image): §3 text LEFT / image RIGHT (eu-pricing; caption "Six months of buy-box history…"), §5 image LEFT / text RIGHT (mkt-figure; caption "Every listing checked against the real product specification…"), §6 text LEFT / image RIGHT (feed-hero; caption "Three models, one parent listing…"). **§5's split is opposite to NutriBlend's §5 (text-left there).**
16. RATED HIGHEST #047857 green / RATED LOWEST #B45309 amber, 12.5px/800/1.1px; cards #ECFDF5 / #FFF7ED with 4px left border.
17. Section backgrounds alternate exactly as NutriBlend: §3/§5/§7/§9/§11 soft #F7F9FC (§11 padding 84, gap 40), §4/§6/§8/§10/§12 white, all 100px. §2 expert padding 56px.
18. Facts card padding is 18px 22px desktop (16px ≤1024) — NOT the tnr 16px flat. Hero imgcol gap is 10px (tnr 12px). Stat card padding 26px 22px 28px (tnr 26px 28px 28px).

## Images (7 total)
- NEW (4, all 1920×1280, viewed + scene-matched): tvv-hero (meeting room, shoji screens), tvv-pricing (hand pointing at candlestick chart monitor), tvv-warehouse (woman in white tee + cap, clipboard, packed cartons), tvv-flatlay (Apple product boxes flat lay — first generation was blank white boxes only, regenerated once with visible products).
- REUSED (3, scenes verified visually against the same live files): cs-nutriblend-hero.webp (§12 card 1), tnr-kitchenary.webp (§12 card 2 — generated by the NutriBlend agent against this exact live file), trk-team.webp (§12 card 3).

## Verification
- Build exit 0. Copy 117/117 vs control-copy.txt. Links 26 total / 13 unique, exact match to control. Literal \u2014/\u2019: 0. /case-studies/ hrefs in built HTML: 3 (shared Header/Footer index links only). calendly: 2 (shared Header desktop + mobile nav only).
- H1 45px left; 11 H2s all center 44px. Images 7/7 naturalWidth 1920. Overflow 0 @1440/@390.
- Verdict: TOTAL 145 IN 117 OUT 28 → 81st WHOLESALE variant. ~9 genuine OUTs (walkthrough hero/§6/§7/§12 image files + ALTs, §11/§12 header swap, CTA claim); rest are artifacts (caps, "Get the benchmarks" shared-footer, logo text, footer address line-split, walkthrough prose fragments, "Read Devin Okafor's full review" cross-page text).
- "Time to read" 10 minutes is the family convention, unverified from control.
