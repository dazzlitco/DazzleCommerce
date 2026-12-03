# Lumen Atelier testimonial review — extraction note

Route: `app/testimonials/lumen-atelier-review/page.tsx` (13 sections, NO FAQ, NO stars)
CSS: new `.tlm-*` block in `app/globals.css` before `/* Footer */` (mirrors the actual `.tvv-*` block 1:1 + new `.tlm-outcome-quote` rule)
Live: https://dazzlecommerce.com/testimonials/lumen-atelier-review/ — walkthrough 2026-12-03 02:49–02:52 PST (browser task 4fed8658) + fresh HTML fetch + LiteSpeed CSS audit + direct viewing of all 7 live images.
Control: `~/workspace/testimonial-lumen-atelier/live-testimonial-lumen-atelier.html` (356,578 bytes), CSS in `css/`, copy in `control-copy.txt` (115 lines), verdict in `verdict.py`, verify in `verify.py`.

## Variant verdict — 82nd WHOLESALE
verdict.py TOTAL 140 IN 106 OUT 34 (parent re-run). Genuine OUTs are ~24 variant body-copy passages (hero intro, expert quote + note, §3 p1/p2, §4 quote/para, §5 quote tail/p1/p2, §6 p1/p2, §7 intro, §8 para, §9 para, §10 intro/highest/lowest, §12 card-2 body, CTA body) + artifacts (caps section headers, "Get the benchmarks" footer, lazy-placeholder data URI, variant footer intro, "One email a fortnight: a benchmark…"). Clone uses control copy throughout.

## Control-proven corrections to the walkthrough
- 13 sections, not 14.
- ALL 11 H2s CENTER 44px/800/#091325 (walkthrough's "LEFT everywhere" FALSE — probed every H2 widget in LiteSpeed CSS: 2121826, 11ac214, 0f73fae, 4ad29cd, bf8dd27, a25462d, 9ac4357, b39bb23, aa42c42, 17763f3; CTA H2 2f0bc16 white #FFF, also center).
- H1 is "Lumen Atelier on Working with Dazzle Commerce" (lowercase "with"; walkthrough's capital "Working" FALSE). Title is "Lumen Atelier on Working With Dazzle Commerce".
- Hero tags ARE pills (#EFF4FD bg, 1px #E6EBF3 border, radius 999, padding 6/13 — wrapper 713b3a9). Walkthrough's "small text links, not pills" FALSE.
- ALL links are bare slugs: case-study links → /lumen-atelier-fashion-ppc-shopify-usa/ ×5; §11 cards → /ecommerce-creative-content/, /ecommerce-ppc/, /conversion-rate-optimization/, /ecommerce-marketing/, /fashion-ecommerce-agency/ (NOT /fashion-apparel-ecommerce-agency/); "All guides" → /guides/ (NOT /resources/guides/); CTA → /book-a-strategy-call/ + /pricing/. Walkthrough's /case-studies/…/, /services/…/, /industries/fashion-apparel/ all FALSE.
- CTA is the GRADIENT PANEL (inner container 148319e: linear-gradient(125deg,#0B5BF4,#0A44C4), radius 28, padding 72/56). Walkthrough's "dark navy band" FALSE.
- Expert view is the NAVY CARD (inner container 43f6ad5: #091325 bg, radius 18, padding 28/30/26; quote 18px/500 white LEFT, attr 14.5px #AEBBD2, label 12.5px/800 #93B4FF, note 14px #6B7280 CENTER outside the card).
- Eyebrow pill confirmed on this page too (wrapper b4c1390: #EFF4FD bg, 1px #DCE8FE border, radius 999, padding 7/18/7/15, margin-bottom 6px) — built into `.tlm-eyebrow` from the start.
- Hero image file is fashion-hero-1024x682.jpg (walkthrough's lumen-atelier-boutique-fashion-1600x900.jpg is 0× in control); §3 is uk-paid-media-1024x678.jpg (walkthrough's lumen-atelier-media-dashboard 0×); §5 gcc-insight-strategy-1024x731.jpg; §6 dzph-ykuloqnd6cm-1024x683.jpg.
- §5 split is image-LEFT (opposite to VAC §5); §3/§6 are text-left.
- §7 HAS an outcome quote after the stats ("The account structure barely moved. What changed was how much creative reached it." — 15px/400 #6B7280 CENTER, widget bda2692) + the "See how these were measured" button. VAC §7 had no quote.
- §7 stats BLUE 40px/800/-1.4px (#0B5BF4): -31% / +24% / -9pt / 6 wks.
- §11 card icons (per-widget in control): fa-quote-left, fa-pen-nib, fa-bullseye, fa-chart-line, fa-bullhorn, fa-shirt — solid-blue 46px tiles (framed rule: bg #0B5BF4, icon #EFF4FD, 20px, 13px padding, radius 13).
- §12 card images are the same live files as the other reviews: dzph-d9qnd33cbjs (cookware), cs-nutriblend-evidence (gummies), res-cases (team at whiteboard).
- Eyebrow icons match VAC exactly: fa-headset, fa-layer-group, fa-flag-checkered, fa-route, fa-chart-line, fa-layer-group, fa-layer-group, fa-layer-group, fa-quote-left, fa-users.

## Metadata (from control)
- title "Lumen Atelier on Working With Dazzle Commerce"; description = og:description "Violet Hina, Head of Growth at Lumen Atelier, on why three agencies restructured an ad account that was never the constraint holding the brand back."; modifiedTime 2026-09-12T21:47:05-05:00; "Time to read" 10 minutes (family convention, unverified from control).

## Images (7 total)
- NEW (4, all 1920×1280, viewed and scene-matched): tlm-hero (boutique rails, orange/red/purple/teal garments, sketches on wall, mezzanine staircase), tlm-dashboard (laptop with analytics dashboards, grey sofa behind), tlm-charts (tablet with candlestick chart, laptop behind), tlm-studio (photo studio set: green backdrop, decorated trees, gift boxes with red bows, studio lights, stool, fairy lights, dolly track).
- REUSED (3, verified visually against the same live files): trk-hero.webp (§12 card 1, same live file dzph-d9qnd33cbjs), cs-nut-evidence.webp (§12 card 2, same live file cs-nutriblend-evidence; ALT "Supplement gummies photographed on a bright background" — same ALT as Kitchenary's usage), trk-team.webp (§12 card 3, same whiteboard-presentation scene as res-cases).
- ALTs all kept verbatim from control. §6 live file is a festive/holiday studio set (Christmas trees + gifts) — generated image matches that scene; ALT "A photo studio set dressed for a product shoot" kept verbatim.

## CTA structure fix (applies to this page only in this build)
- The `.final-cta-blue .container` gradient rule is a DESCENDANT selector: it only fires when a `.container` sits INSIDE `.final-cta-blue`. The testimonial pages put `container` ON the section itself, so the gradient never rendered — the CTA showed white with an invisible white H2 and near-invisible #CFE0FE lead (proven by screenshot + computed style: backgroundImage 'none').
- This page is built with the working Services pattern instead: `<section class="section final-cta-blue tlm-page tlm-cta"><div class="container">…` — inner container gets the gradient (verified: linear-gradient(125deg, rgb(11,91,244), rgb(10,68,196)), radius 28px, padding 72/56, H2 white, lead #CFE0FE). The 1024 media rule was updated to `.tlm-page.final-cta-blue .container { padding: 44px 24px; }`.
- FLAG FOR PARENT: the same broken section-as-container CTA pattern exists on 13 other built pages (grep of out/: testimonials/kitchenary-review, testimonials/nutriblend-review, testimonials/vac-vacuums-review, kitchenary-home-kitchen-shopify-usa, nutriblend-supplements-retention-uk, vac-vacuums-amazon-marketplace-europe, sabaa-beauty-noon-seo-gcc, verdano-foods-bigcommerce-cro-australia, lumen-atelier-fashion-ppc-shopify-usa, automotive-ecommerce-agency, b2b-wholesale-ecommerce-agency, jewelry-ecommerce-agency, sports-fitness-ecommerce-agency). Their CTAs render white with invisible white H2s — verified by screenshot on the Kitchenary case-study page. The other 68 final-cta-blue pages use the inner-container pattern and render correctly. This needs a family-wide fix pass; it is NOT fixed by this build (only the Lumen review page is fixed here).

## Verification (parent re-run numbers)
- Build exit 0. verify.py: copy 117/117, images 7/7 naturalWidth (4 new at 1920, trk-hero 1920, cs-nut-evidence 1600, trk-team 1920), links 26 total / 13 unique exact, overflow 0 @1440/@390, H1 45px left, 11 H2s all center 44px.
- Literal `\u2014`/`\u2019` in built HTML: 0. Calendly 2× in built HTML (shared Header desktop + mobile nav only).
- The 3 `/case-studies/` hrefs in built HTML are all the shared Header/Footer index link `href="/case-studies/"` (same as VAC/Kitchenary) — no page links use it.
- Computed-style checks: eyebrow pill #EFF4FD/#DCE8FE/999px/7-18-7-15/6px; stat values #0B5BF4 40px; outcome quote center 15px #6B7280; expert card #091325, quote white 18px left; hero tags #EFF4FD/#E6EBF3/999px; CTA inner gradient + radius 28 + 72/56 (screenshot-confirmed).
