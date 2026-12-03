# Sabaa Beauty testimonial review — extraction note

Route: `app/testimonials/sabaa-beauty-review/page.tsx` (13 sections, NO FAQ, NO stars).
CSS prefix `.tsb-*` (123 lines, mirrors the actual `.tlm-*` block 1:1 minus the unused
`.tlm-outcome-quote` rule). Live page id 2024. Title "Sabaa Beauty on Working With
Dazzle Commerce"; H1 "Sabaa Beauty on Working with Dazzle Commerce" (lowercase "with").
Meta description: "Shams Al-Gharbi, Managing Director at Sabaa Beauty, on the link between
a half-translated Arabic site and a cash-on-delivery refusal rate."
article:modified_time 2026-09-12T21:47:05-05:00. "Time to read" 10 minutes (family
convention, unverified from control).

## Variant verdict: 83rd WHOLESALE
verdict.py TOTAL 141 IN 116 OUT 25, 20 genuine OUT (5 non-genuine: footer button +
footer intro variant + 2 walkthrough truncation fragments + the walkthrough's truncated
expert-note line). Control copy used throughout; the walkthrough is a wholesale variant.

## Control-proven corrections to the walkthrough (all verified in served HTML + LiteSpeed CSS)
- 13 sections, not 12. Expert view is a SEPARATE navy-card §2 (not inside the hero).
- H1 lowercase "with" (walkthrough's capital "Working" FALSE).
- ALL 11 H2s CENTER 44px (walkthrough's "More client stories LEFT" FALSE; widget ids
  da836a3, a8e7f69, 43a6934, afa6699, 23bee26, e0ca26e, 263d3b5, 3a1a920, 0498596,
  1af2878, 3484e76 — all text-align:center).
- Hero tags ARE pills (#EFF4FD bg, #E6EBF3 border, radius 999, padding 6/13, text
  12.5px/700 #0A4ED4): "Client review" → /testimonials/, "Search & marketplace" →
  /ecommerce-seo/.
- Avatar is a LIGHT #EFF4FD circle, 46px, initials "SA" #0A4ED4 (walkthrough's "dark
  circle" FALSE).
- Eyebrow pills on every section (parent containers 7e5f940, ae2e904, 8000f0d probed):
  #EFF4FD bg, 1px #DCE8FE border, radius 999, padding 7/18/7/15, margin-bottom 6px —
  built into `.tsb-eyebrow` from the start.
- Eyebrow icons: §3 fa-headset "Before the call", §4 fa-layer-group "First",
  §5 fa-flag-checkered "Onboarding", §6 fa-route "The finding", §7 fa-chart-line
  "Outcome", §8/§9/§10 fa-layer-group "Their advice"/"The criticism"/"In summary",
  §11 fa-quote-left "The work behind this review", §12 fa-users "More client stories".
- Expert quote 18px/500/1.7 #FFF left; attr 14.5px #AEBBD2; label 12.5px/800/1.1px
  #93B4FF; note outside the navy card, link "Sabaa Beauty case study" →
  /sabaa-beauty-noon-seo-gcc/.
- §7 stats: 2.4x Organic revenue / +38pt Prepaid share / -26% COD refusal rate /
  12 wks To payback; values BLUE 40px #0B5BF4; "See how these were measured" →
  /sabaa-beauty-noon-seo-gcc/. NO outcome quote after the stats (VAC pattern).
- §11 work cards: ALL links bare slugs — case study → /sabaa-beauty-noon-seo-gcc/,
  SEO → /ecommerce-seo/, Development → /ecommerce-development/, Marketplace →
  /marketplace-management-marketing/, Creative → /ecommerce-creative-content/,
  Gulf & MENA → /ecommerce-agency-dubai/. Icons ASYMMETRIC: cards 1–2 have NO icon;
  cards 3–6 have solid-blue 46px tiles (fa-code, fa-store, fa-pen-nib, fa-globe).
  Walkthrough's "/case-studies/sabaa-beauty/" + "/services/…" + "no icons" all FALSE.
- §12 "More client stories": H2 CENTER; intro is the "fuller account" version;
  cards VAC review → /testimonials/vac-vacuums-review/, Kitchenary review →
  /testimonials/kitchenary-review/, All reviews → /testimonials/; "All guides" →
  /guides/ is an OUTLINE BUTTON (white bg, 2px #D9E1EE border, radius 12, padding
  17/28), centered below the grid in a flex container with margin-top 30px —
  walkthrough's "plain text link" FALSE.
- §13 CTA is the GRADIENT PANEL (inner container c249cd8 has
  linear-gradient(125deg,#0B5BF4,#0A44C4)), H2 "Selling into a market you do not
  search in?", primary "Book Your Free Strategy Call" → /book-a-strategy-call/
  (walkthrough's CALENDLY FALSE), secondary "See Pricing & Packages" → /pricing/.
  CTA uses the inner-container pattern + `.tsb-page.final-cta-blue .container`
  override at ≤1024. Lead #CFE0FE max-width 640px, centered.
- §9 intro is the Lumen version ("dress them up as though they were") — walkthrough's
  "pretend that a row of stars would make them so" tail is NOT in control.
- Splits: §3 text-LEFT / image-RIGHT; §5 image-LEFT / text-RIGHT; §6 text-LEFT /
  image-RIGHT; columns 52% / 43%, gap 44px. Section backgrounds alternate
  S3/S5/S7/S9/S11 soft #F7F9FC, S2/S4/S6/S8/S10/S12 white.
- RATED HIGHEST green #047857 / RATED LOWEST amber #B45309.
- Hero padding 40/70, bg #F7F9FC; H1 45px left; expert section padding 56px.
- Footer intro in the walkthrough is a VARIANT ("…across the US, UK, Europe and the
  Gulf") — shared Footer untouched.

## Copy (control, NOT walkthrough) — the walkthrough rewrote these
Hero intro ("losing money at the door on cash-on-delivery refusals… discovering those
were the same problem"); expert quote ("…people started paying up front without being
asked to."); §3 bodies + caption ("shoppers had little reason to trust it."); §4 quote
("…a small distinction and is not.") + bodies; §5 quote ("…Arabic-language sessions,
first-time customers.") + bodies + caption ("…the half-translated site served worst.");
§8 body ("…permanently competing with the work we had actually hired them for.");
§9 RATED HIGHEST (+ "They also connected two numbers that our own org chart had kept
apart."); RATED LOWEST ("…its own budget, not a line inside a search engagement.");
§12 intro ("…the case study is the fuller account."); CTA body ("…whether we are the
right team to go after it."). Full control text in control-copy.txt (114 lines).

## Images (7)
- NEW (5): tsb-hero.webp (white shelves, blue/white skincare, no brand text),
  tsb-arabic.webp (woman in floral hijab + light blue shirt writing notes at a desk,
  laptop edge, coffee cup, cork wall), tsb-laptop.webp (woman in orange/white hijab,
  mustard shirt, white vest typing on a laptop at a dark desk, notebook/glasses/phone),
  tsb-cod.webp (courier in blue hoodie/black vest/cap/mask holding cash + clipboard at
  a glass doorway, customer in mask), tsb-packing.webp (woman in grey top taping a
  shipping box with a barcode label, laptop at left edge, tape roll, clipboard).
  All 1920×1280, viewed against the live files (beauty-hero, mena-arabic, gcc-arabic,
  mena-cod, acos-figure — all /2026/09/).
- REUSED (2): trk-hero.webp (§12 card 2, same live file dzph-d9qnd33cbjs),
  trk-team.webp (§12 card 3, same live file res-cases).
- NOT reused: trk-packing.webp — overhead flat-lay of a laptop + open box; the live
  acos-figure is a close-up of a woman taping a labelled box, a different composition.
- Live files downloaded to ~/workspace/testimonial-sabaa-beauty/live-imgs/ and VIEWED
  before generating. ALT texts kept verbatim from control.

## Links (all bare slugs, proven in control)
Hero: /testimonials/ (tag + "All client reviews"), /ecommerce-seo/ (tag),
/sabaa-beauty-noon-seo-gcc/ (case study ×3: hero button, expert note, §7 measure).
§11: as listed above. §12: /testimonials/vac-vacuums-review/,
/testimonials/kitchenary-review/, /testimonials/, /guides/. CTA:
/book-a-strategy-call/, /pricing/. Breadcrumb: / + /testimonials/.
No Calendly anywhere on the page except the shared header CTA.

## Verification (verify.py, 2026-12-03, build exit 0)
- copy: 116/116 lines present vs control-copy.txt (114 lines + breadcrumb split
  into 3). Links: 26 total, 13 unique — all bare slugs, exact (case-study href
  5x, /testimonials/ 4x, /ecommerce-seo/ 3x, each §11 card href 2x, /pricing/ 1x).
- images: 7/7, all naturalWidth 1920 after full slow scroll. Literal \u2014 /
  \u2019 in built HTML: 0. Overflow 1440: 0px; 390: 0px.
- H1 45px left. 11 H2s all CENTER 44px. CTA computed: inner .container
  backgroundImage linear-gradient(125deg, rgb(11,91,244), rgb(10,68,196)),
  radius 28px, H2 rgb(255,255,255). Eyebrow pill computed: bg rgb(239,244,253),
  border rgb(220,232,254), radius 999px, padding 7px 18px 7px 15px.
