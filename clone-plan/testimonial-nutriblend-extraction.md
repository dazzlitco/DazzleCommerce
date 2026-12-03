# NutriBlend testimonial review — extraction note

Route: `app/testimonials/nutriblend-review/page.tsx` · CSS prefix `.tnr-*`
Live: https://dazzlecommerce.com/testimonials/nutriblend-review/
Title (control): "NutriBlend on Working With Dazzle Commerce"
H1 (control): "NutriBlend on Working with Dazzle Commerce" (lower-case w)
Meta description (control og:description / name=description): "Marisa Chen, VP Growth at NutriBlend, on why a UK supplements brand planning to cut acquisition spend finished the quarter raising it instead."
modifiedTime: 2026-09-12T00:10:39-05:00 (article:published_time + JSON-LD dateModified/datePublished, all identical)
"Time to read" metadata: 10 minutes (family convention, unverified from control)

## Shape
13 sections, NO FAQ, NO stars. Mirror of the Kitchenary review (`.trk-*`), adjusted only where
this page's control proves a difference:
- §1 Hero (40/70, #F7F9FC, H1 LEFT 45px, tags, reviewer MC, 4-col facts strip, buttons,
  full-width hero image + caption)
- §2 Expert view — SEPARATE section (56px), navy card #091325 (28/30/26), label #93B4FF,
  quote white 18px LEFT, attr #AEBBD2 "Founder · NutriBlend" (NO personal name), note centered
  below with link on "NutriBlend case study"
- §3 Before the call (soft) — split text LEFT 52% / image RIGHT 43%, gap 44px
- §4 First (white) — narrow
- §5 Onboarding (soft) — split text LEFT 52% / image RIGHT 43% — OPPOSITE of Kitchenary §5
  (image left there); text col has quote + 2 bodies
- §6 The finding (white) — split image LEFT 43% / text RIGHT 52%; image col holds the image
  + a CAPTION (13px #6B7280 center: "The cancellation curve and the delivery calendar
  overlapped almost exactly, once anyone thought to lay one over the other."); text col holds
  the quote + 2 bodies
- §7 Outcome (soft) — 4 stat cards (values BLUE #0B5BF4 40px), quote, "See how these were
  measured" button
- §8 Their advice (white) — narrow, quote + 2 bodies
- §9 The criticism (soft) — narrow, quote + 1 body
- §10 In summary (white) — rated highest (green #047857 on #ECFDF5) / lowest (amber #B45309
  on #FFF7ED)
- §11 Work behind this review (soft, 84px) — 6 cards, solid-blue 46px icon tiles
- §12 More client stories (white) — 3 cards + "All guides" button
- §13 CTA — GRADIENT panel (linear-gradient 125deg #0B5BF4 → #0A44C4), H2 white 44px center,
  buttons → /book-a-strategy-call/ + /pricing/

All H2s CENTER 44px #091325 (probe6: every H2 widget text-align center). H1 start/45px.
Section paddings 100px (72/56), work §11 84px, expert 56px, hero 40/70, CTA 90/100.
Split images radius 18px, shadow 0 16px 40px -14px rgb(9 19 37/.2).

## Control-proven corrections to the walkthrough (all vs served HTML + LiteSpeed CSS)
- Walkthrough copy is a WHOLESALE variant — build control copy (control-copy.txt, 115 lines).
- ALL links are settled BARE slugs — walkthrough's /case-studies/…/, /services/…/,
  /platforms/…/ patterns ALL FALSE: hero "Read the case study" / §2 note / §7 button /
  §11 card 1 → /nutriblend-supplements-retention-uk/; §11 cards → /email-retention-marketing/,
  /conversion-rate-optimization/, /ecommerce-creative-content/, /ecommerce-marketing/,
  /woocommerce-agency/; hero tag "Retention & subscription" → /email-retention-marketing/;
  §12 cards → /testimonials/kitchenary-review/, /testimonials/vac-vacuums-review/,
  /testimonials/; "All guides" → /guides/; CTA → /book-a-strategy-call/ + /pricing/;
  §5 inline link → /how-we-work/.
- Expert view is NOT a separate centered section with large serif text — it is the same navy
  card as Kitchenary (white 18px LEFT quote, #93B4FF label, #AEBBD2 attribution).
- CTA is NOT a dark navy panel — it is the gradient panel (bc23dc0 background-image
  linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)).
- §12 H2 "Other engagements, told end to end" TRUE; intro says "the case study is the
  FULLER account" (walkthrough: "full account").
- §11 icons DO exist (walkthrough right in substance): fa-file-lines, fa-envelope-open-text,
  fa-chart-line, fa-pen-nib, fa-bullhorn, fa-wordpress (first is an `<i>`, rest SVGs).
- §7 stat values BLUE #0B5BF4 40px TRUE.
- §5 body 2 full sentence (control): "Everything after that moved quickly, and the order it
  moved in was not negotiable. They would not raise acquisition spend until the retention work
  had landed, and they said so in week one rather than week six. You can read how they run
  the first thirty days and it is, for what it is worth, what actually happened."
- §7 intro "the case study" is PLAIN text (no link).
- Reviewer name NOT bold (15px/400 #1B2437); role 13.5px #6B7280; avatar 46px #EFF4FD "MC".
- Footer intro in walkthrough is a VARIANT form — shared Footer untouched.
- Hero HAS a caption (walkthrough never mentioned one).

## Images (7; live files are /2026/09/*.jpg — walkthrough's /2025/11/*.webp ALL wrong)
Viewed each actual live file in ~/workspace/testimonial-nutriblend/live-imgs/:
- hero out-figure-1024x658.jpg — two colleagues at a shared desk (woman, dark ponytail +
  glasses, brown blazer; bearded man in white shirt pointing at laptop) → tnr-hero.webp (NEW)
- §3 audit-problem-1024x658.jpg — WOMAN (walkthrough said "a man" — WRONG) with
  shoulder-length brown hair at a desk with boxes + clothing rack → tnr-store.webp (NEW)
- §5 roas-figure-1024x658.jpg — overhead desk, hands pointing at line chart on clipboard,
  laptop, tablet, phone, yellow folders → tnr-charts.webp (NEW)
- §6 gcc-channel-dtc-1024x731.jpg — BLONDE woman in beige/olive shirt holding a PLAIN brown
  box, clothing rack behind (walkthrough: "dark hair, light-blue shirt" — WRONG) → tnr-box.webp
  (NEW). ALT "Online store owner holding a packaged customer order" does NOT match the scene
  (no supplement packaging visible) — kept verbatim.
- §12 card 1 cs-kitchenary-hero-1024x684.jpg — stainless pots/pans on grey stone countertop,
  dark grey wall, shelf with glass jars (NOT "modern kitchen interior with white
  cabinets/marble" — walkthrough wrong) → tnr-kitchenary.webp (NEW). trk-hero.webp is a
  different cookware scene (floating shelves) — NOT reused.
- §12 card 2 acos-figure-1024x658.jpg — woman packing a box at a desk, laptop, clipboard,
  tape → REUSED trk-packing.webp (same live file, verified visually).
- §12 card 3 res-cases-1024x683.jpg — team around a whiteboard with charts, skylights →
  REUSED trk-team.webp (same live file, verified visually).
All 5 new images 1920×1280 webp, viewed and scene-matched. ALTs kept verbatim from control.

## Copy artifacts to watch in verdict
- control-copy.txt line "This line also appears on the NutriBlend case study ." has a space
  before the period — extraction artifact at the </a> boundary; raw HTML has
  `...NutriBlend case study</a>.` (no space). Built HTML renders it correctly; verdict.py
  norm() collapses " ." → ".".
- "Time to read" 10 minutes is the family convention, unverified from control.
