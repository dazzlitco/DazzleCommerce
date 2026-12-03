# Kitchenary testimonial review — extraction note

Live: https://dazzlecommerce.com/testimonials/kitchenary-review/
Route: `app/testimonials/kitchenary-review/page.tsx` (server component, metadata exported)
CSS: new `.trk-*` block in `app/globals.css` (before `/* Footer */`)
Title: "Kitchenary on Working With Dazzle Commerce" (capital W) / H1: "Kitchenary on Working
with Dazzle Commerce" (lower-case w). modifiedTime 2026-09-12T00:26:32-05:00.
Walkthrough: browser task e3f75987, cloud Env 1, 2026-12-03 01:55–01:57 PST.
Working dir: `~/workspace/testimonial-kitchenary/` (live HTML 358,028 bytes, control-items.json,
walkthrough-report.md, css/ 28 LiteSpeed files, live-imgs/ 7 files, verify.py, verdict.py).

## Variant verdict: 79th WHOLESALE
verdict.py TOTAL 127 IN 101 OUT 26. Of the 26 OUTs, 3 are report-prose artifacts (header logo
"Dazzle COMMERCE", footer address, "GET THE BENCHMARKS" heading in the report) and 1 is the
link-split artifact ("You can read how they run the first thirty days. It is…" — control splits
the sentence at the `</a>` boundary, "days . It is", so the walkthrough's joined string misses).
22 genuine variant strings: hero caption, expert-view quote, §3 bodies, §4 quote + body, §5
quote + both bodies + caption, §6 intro tail, §7 body, §8 body, §9 intro + lowest, §10 card-2
body ("mattered here" vs walkthrough "mattered most"), §11 intro ("fuller" vs "full") + card-1
body ("raising it" vs "reporting something else entirely") + card-2 body ("shared a cause" vs
"shared a single cause"), CTA lead. Built from CONTROL throughout.

## Structure (13 sections, 11 H2s — the walkthrough's "12 sections" count was wrong)
1. Hero (0c581fa): bg #F7F9FC, padding 40/70 (72/72 ≤1024, 56/56 ≤767), gap 14px. Breadcrumb
   "Home › Testimonials › Kitchenary" IS page content (Home → /, Testimonials → /testimonials/).
   Two pill TAGS above H1 — plain blue text LINKS in pill chips (bg #EFF4FD, 1px #E6EBF3 border,
   radius 999px, padding 6px 13px, 12.5px/700/1.3/ls .4px #0A4ED4): "Client review" →
   /testimonials/ (verified in control), "eCommerce management" → /ecommerce-management/
   (verified). H1 LEFT 45px/800/1.12/-1.5px #091325 (steps 35/28). Intro 19px/1.7 #5D6675
   max-width 800 left. Reviewer: 46px initials circle "PR" (bg #EFF4FD, 1px #D9E1EE border,
   radius 99px, 15px/800/1.1 #0A4ED4) + "Reviewed by Priya Raghavan" 15px/400 #1B2437 (NOT bold
   — walkthrough wrong) + "eCommerce Director, Kitchenary" 13.5px #6B7280. Facts strip: white
   card radius 16, 1px #E6EBF3 border, padding 16px, 4 items width 22%, labels 11.5px/800/1.4/
   ls 1.1px #6B7280, values 15.5px/700/1.4 #1B2437. Buttons: "Read the case study" PRIMARY blue
   #0B5BF4 white text radius 12px (walkthrough's "btn-outline" FALSE) → /kitchenary-home-
   kitchen-shopify-usa/ (fa-file-lines before); "All client reviews" white bg, #091325 text,
   2px #D9E1EE border, radius 12px → /testimonials/ (fa-arrow-right after). Hero image below
   buttons, radius 18 + shadow 0 16px 40px -14px rgb(9 19 37/.2); caption below CENTER 13px/1.5
   #6B7280.
2. Expert view (6bf50a1): 56/56 white (72/72 ≤1024, 56/56 ≤767). Navy #091325 card radius 18,
   padding 28/26/30/30 (tablet 22/22/20/20), gap 12px: label "EXPERT VIEW" 12.5px/800/1.4/
   ls 1.1px #93B4FF + quote 18px/500/1.7 #FFF + attribution 14.5px #AEBBD2. Note line below
   CENTER 14px/1.7 #6B7280, inline "case study" link → /kitchenary-home-kitchen-shopify-usa/.
3. Before the call (a456c55, #F7F9FC, 100/100): text 52% LEFT + image 43% RIGHT, gap 44px.
4. First (8a1a6ed, white, 100/100): NO image. Header + quote + body.
5. Onboarding (03aa66c, #F7F9FC, 100/100): image 43% LEFT + text 52% RIGHT, gap 44px. Closing
   line with inline link "how they run the first thirty days" → /how-we-work/.
6. The finding (6b2532f, white, 100/100): text 52% LEFT + image 43% RIGHT, gap 44px.
7. Outcome (82e6c18, #F7F9FC, 100/100): stat grid 4-col gap 22 (2-col ≤1024, 1-col ≤767);
   stat cards white, 1px #E6EBF3 border, radius 22, padding 26/28, gap 8px; values BLUE
   #0B5BF4 40px/800/1.1/-1.4px (walkthrough's "large DARK number" FALSE; steps 35/32),
   labels 16px/800/1.45/-.2px #091325, captions 14px/1.6 #6B7280, all text-align:start.
   Quote below CENTER 15px/1.7 #6B7280 + white-outline button "See how these were measured"
   → /kitchenary-home-kitchen-shopify-usa/ (margin-top 26px, centered).
8. Their advice (a166cae, white, 100/100): header + quote + body.
9. The criticism (396f067, #F7F9FC, 100/100): header + quote + 2 bodies.
10. In summary (6950b6c, white, 100/100): two-col grid gap 22; RATED HIGHEST card bg #ECFDF5,
    4px #0D9668 left border, label green #047857 12.5px/800/1.4/ls 1.1px; RATED LOWEST card
    bg #FFF7ED, 4px #F97316 left border, label amber #B45309; texts 16px/1.75 #1B2437;
    radius 4px 16px 16px 4px, padding 24/26/24/26.
11. The work behind this review (f254400, #F7F9FC, 84/84, gap 40px): 6 cards, 3-col grid
    gap 24 (2-col ≤1024, 1-col ≤767); cards white, 1px #E6EBF3 border, radius 22, padding 32
    (tablet 26/24), gap 12px; header row = 46px SOLID-BLUE icon tile (20px icon, padding 13px,
    radius 13px, bg #0B5BF4, icon #EFF4FD — walkthrough's "no icons visible" FALSE) + H3
    19px/800/1.28/-.4px #091325 (steps 18/17); body 15.5px/1.7 #5D6675; "Read more →"
    14.5px/700 #0A4ED4, same href as the H3 link. Card icons: fa-file-lines, fa-gears,
    fa-bullseye, fa-chart-line, fa-store, fa-brands fa-shopify. Links (control-proven,
    walkthrough's /services/…/ and /platforms/shopify-amazon/ FALSE): /kitchenary-home-kitchen-
    shopify-usa/, /ecommerce-management/, /ecommerce-ppc/, /conversion-rate-optimization/,
    /marketplace-management-marketing/, /shopify-agency/.
12. More client stories (b10f0a1, white, 100/100): 3 cards, 3-col grid gap 24; cards white,
    1px #E6EBF3 border, radius 22, padding 18 top / 24 bottom (tablet 26/24), gap 10px; card
    images radius 12; H4 eyebrow 12px/800/1.3/ls 1px #0B5BF4 ("CLIENT REVIEW" / "ALL REVIEWS");
    H3 18px/800/1.35/-.4px #091325 (steps 18/17); body 14.5px/1.6 #5D6675. Card 1 NutriBlend →
    /testimonials/nutriblend-review/; card 2 "Vac & Vacuums on working with Dazzle Commerce" →
    /testimonials/vac-vacuums-review/ (walkthrough's /testimonials/vac-and-vacuums-review/
    FALSE — matches the VAC case-study §12 control link); card 3 H3 is "What it is actually
    like to work with us" → /testimonials/ (walkthrough's "All client reviews" H3 FALSE).
    "All guides" button → /guides/ IS in control after the cards (white bg, #091325 text,
    2px #D9E1EE border, radius 12px, fa-arrow-right after, margin-top 30px, centered).
13. Final CTA (54c35d7, white, 90/100): STANDARD gradient panel (radius 28, padding 72/56,
    tablet 44/24) — walkthrough's "plain light section" FALSE. H2 CENTER white 44px; lead
    CENTER 17px/1.7 #CFE0FE max-width 640; buttons "Book Your Free Strategy Call" →
    /book-a-strategy-call/ (white bg, BLUE #0B5BF4 text, radius 12px, fa-calendar-days before)
    + "See Pricing & Packages" → /pricing/ (transparent bg, white text, 2px rgb(255 255 255/.42)
    border, radius 12px, fa-arrow-right after). NOT Calendly.

## Headers (all 11 H2s CENTER 44px/800/1.15/-1px #091325, steps 36/30 — walkthrough's
## "LEFT everywhere" FALSE, proven per-widget in LiteSpeed CSS)
Section headers are centered blocks (column, align-items:center, gap 16px, padding-bottom
46px) holding an icon-list eyebrow + H2 + lead (CENTER 17px/400/1.7 #5D6675). Eyebrows are
icon-list widgets (elementor-align-center): 16px icon + 14px/700/1.3 #0B5BF4 text, gap 8px.
Icons: Before the call fa-headset, First fa-layer-group, Onboarding fa-flag-checkered,
The finding fa-route, Outcome fa-chart-line, Their advice fa-layer-group, The criticism
fa-layer-group, In summary fa-layer-group, The work behind this review fa-quote-left,
More client stories fa-users. Quotes LEFT 18.5px/500/1.8 #1B2437; body LEFT 16.5px/400/1.8
#5D6675; captions CENTER 13px/1.5 #6B7280. No FAQ, no star rating anywhere (intro says
"No stars" verbatim).

## Buttons (this family uses the testimonials index's 12px-radius rectangle buttons,
## shared .tm-btn* classes — NOT the homepage pill .btn)
- .tm-btn-blue (bg #0B5BF4, white text): hero primary.
- .trk-btn-outline (new, white bg, #091325 text, 2px #D9E1EE border, radius 12px,
  padding 17px 28px, gap 10px): hero secondary, "See how these were measured", "All guides".
- .tm-btn-white (white bg, BLUE #0B5BF4 text): CTA primary.
- .tm-btn-ghost (transparent, rgb(255 255 255/.42) border, white text): CTA secondary.

## Images (7 total: 6 new + 1 reused)
NEW (1920×1280, generated against the VIEWED live files):
- trk-hero.webp — three wooden floating shelves with black brackets, cookware (black frying
  pan, stainless saucepan, dark stockpot, blue pot/pan), bowls, cacti, plates, oil bottles,
  salt/pepper mills; red casserole, blue canisters, black faucet, fern below. (Walkthrough
  said "two shelves" — the live file has THREE.)
- trk-report.webp — hand holding a printed report with colourful charts next to a laptop on
  a stand, calculator and notebook on the desk.
- trk-desk.webp — top-down: silver calculator, black-framed glasses, stacked black folders
  with coloured tabs on a white desk.
- trk-truck.webp — white semi-truck front view on a highway under a teal-blue sky.
- trk-packing.webp — woman packing a cardboard shipping box at a wooden desk, laptop,
  clipboard, packing tape. (Live ALT mentions a laptop "showing account performance"; the
  viewed file shows a plain laptop screen — ALT kept verbatim.)
- trk-team.webp — team of four in a bright office with skylights, man presenting at a
  whiteboard with charts, woman with tablet, man in white shirt, woman seated at a laptop.
REUSED:
- cs-nut-evidence.webp (§12 card 1, 1600px) — clear jar of orange gummy bears, blank white
  label, black cap, orange background; scene matches the live cs-nutriblend-evidence file.
  (cs-sab-analysis.webp was checked for §12 card 3 and rejected — it is a close-up of hands
  drawing on a whiteboard, not a team presenting.)
ALTs are verbatim from control data-src. No brand text in generations.

## Control checks settled (brief a–m)
(a) §11 links are settled bare slugs (see §11 above). (b) §12 card 2 →
/testimonials/vac-vacuums-review/ in control. (c) "All guides" → /guides/ IS in control
after the cards. (d) Hero tags verified: "Client review" → /testimonials/,
"eCommerce management" → /ecommerce-management/. (e) Breadcrumb IS page content.
(f) CTA is the gradient panel; buttons → /book-a-strategy-call/ + /pricing/.
(g) All 11 H2s CENTER (per-widget text-align:center in LiteSpeed CSS). (h) Eyebrows are
icon-list widgets (16px icon + 14px/700 #0B5BF4), NOT pills, NOT plain text.
(i) Avatar is a CSS initials circle "PR". (j) §7 stat values BLUE #0B5BF4 40px.
(k) §10 intro "No stars…" verbatim; RATED HIGHEST green #047857, RATED LOWEST amber #B45309.
(l) Header CTA is the shared calendly.com/dazzlecommerce/30min; footer untouched.
(m) Title capital-W / H1 lower-case-w kept exactly; modifiedTime 2026-09-12T00:26:32-05:00.

## Known gaps
- "Time to read" metadata value "10 minutes" is the family convention, not verified from
  control (live <meta> not extracted for this page).
- Created images are matching stand-ins, not pixel-identical (except the reused
  cs-nut-evidence.webp, which was generated for NutriBlend).
- The §5 truck ALT says "under a dramatic sky"; the generated image has a teal-blue sky
  with a few clouds, matching the viewed live file.
