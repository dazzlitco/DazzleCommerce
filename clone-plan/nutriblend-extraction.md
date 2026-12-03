# NutriBlend — clone-plan extraction note

Route: `app/nutriblend-supplements-retention-uk/page.tsx` (bare slug, 16 sections, NO FAQ)
CSS: `.csn-*` block in `app/globals.css` (mirrors the actual `.csk-*` block 1:1, 136 csn- occurrences)
Live: https://dazzlecommerce.com/nutriblend-supplements-retention-uk/
Title: "NutriBlend Case Study | WooCommerce Retention, UK"
modifiedTime: 2026-09-11T10:36:04-05:00 (live og:updated_time)
Description (live meta): "How a UK supplements brand lifted subscriber lifetime value 29% by fixing replenishment timing instead of buying more traffic. WooCommerce retention case study."
twitter:data1: "Less than a minute" (live meta — used as-is)

## Variant verdict — 74th WHOLESALE
verdict.py (patched: strips surrounding quotes from bullet lines, normalizes "•" spacing):
TOTAL 205 IN 169 OUT 36. 7 OUTs are artifacts ("Get the benchmarks", "numbered/sectioned points",
"and company", "SHARES: …", ") + button", ". There is NO", footer-intro variant) → true 169 IN / 29 OUT.
All 29 genuine OUTs are rewritten body copy; built from CONTROL (control-copy.txt + main-content.html),
never from the walkthrough.

## Control-proven facts (served HTML + LiteSpeed CSS, 2026-12-03)
- 16 sections, NO FAQ, 0 `<table` in control (§9 KPI is div rows).
- All 15 H2s CENTER 44px/800/1.15/-1px (steps 36/30); H1 LEFT 48px/800/1.1/-1.8px (steps 38/31);
  quote H2 CENTER white 25px/800/1.45/-0.6px (steps 22/19.5). Walkthrough's claim that body H2s are
  LEFT except §2/§3/quote/§13/§14/§15/CTA is FALSE — per-widget LiteSpeed CSS proves ALL 15 center.
- All 14 eyebrows ARE pill chips (e-con wrapper bg #EFF4FD, 1px #DCE8FE border, radius 999px,
  padding 7px 15px/18px, `--align-self:flex-start`); walkthrough's "no pill" claim FALSE.
  Eyebrow icons (control): hero fa-chart-line, §2 fa-chart-line, §3 fa-users,
  §4 fa-triangle-exclamation, §5 fa-layer-group, §6 fa-lightbulb, §7 fa-layer-group,
  §8 fa-layer-group, §9 fa-chart-line, §10 fa-headset, §11 fa-award, §13 fa-layer-group,
  §14 fa-layer-group, §15 fa-signs-post (identical set to Kitchenary).
- Stat values 40px/800 GREEN #0D9668 (steps 34/30). Section backgrounds: soft #F7F9FC on
  §1, §3, §5, §7, §9, §12, §14; white on §2, §4, §6, §8, §10, §11, §13, §15; all sections
  100px padding (72/56 steps); hero #F7F9FC padding **84px 0 88px** (72/72 ≤1024, 56/56 ≤767)
  — Kitchenary's clone used 86/90, a 2px deviation from its own control; this page uses 84/88.
- Main-content links (control): /email-retention-marketing/ 3×, /conversion-rate-optimization/ 3×,
  /ecommerce-creative-content/ 3×, /ecommerce-marketing/ 3×, /woocommerce-agency/ 2×,
  /health-wellness-ecommerce-agency/ 2×, /ecommerce-agency-uk/ 2×, /contact/ 2×, /case-studies/ 2×,
  /testimonials/nutriblend-review/ 1×, /verdano-foods-bigcommerce-cro-australia/ 1×,
  /sabaa-beauty-noon-seo-gcc/ 1×, /kitchenary-home-kitchen-shopify-usa/ 1×, /portfolio/ 1×, /pricing/ 1×.
  All meta links are BARE slugs — walkthrough's /platforms/woocommerce/, /industries/health-wellness/,
  /locations/united-kingdom/ patterns are FALSE. §15 related hrefs are the settled bare slugs —
  walkthrough's /verdano-foods-conversion-uk/, /sabaa-beauty-retention-uae/, /kitchenary-margin-australia/
  are FALSE. "See the portfolio" → /portfolio/ (control).
- §12 quote section has a plain fa-quote-left icon widget (view-DEFAULT, 26px, #5D9BFF, widget 3827f5a).
- §16 CTA inner container has `background_background:"gradient"` — gradient panel, not a navy band
  (walkthrough's "dark navy band" claim FALSE).
- §11 cards DO have framed icon tiles (solid blue #0B5BF4 bg, pale #EFF4FD icon) — walkthrough's
  "numbered/sectioned points" with no icons is FALSE. Icons: §6 Strategy fa-calendar-check /
  fa-envelope-open-text / fa-chart-line; §11 Why fa-calendar-check / fa-clock / fa-circle-pause /
  fa-book-open; §13 Services fa-envelope-open-text / fa-arrow-up-right-dots / fa-palette / fa-bullhorn.
- §10 BEFORE h3 orange #F97316, AFTER h3 green #0D9668 (12px/800 ls 1.1px).
  Bullets are fa-circle-check (blue check-list). §3 has THREE paragraphs (lead + 2 split paragraphs).
- WWNHW sub-block: label is a plain `<p>` text-editor widget, 12.5px/800 DM Sans ls 1.1px color
  #B45309 (dark amber), text-align start — NOT an h3. Built control-faithful here
  (`.csn-wwnhw p.csn-wwnhw-label`, scoped above `.csn-wwnhw p` so specificity holds).
  Kitchenary's clone rendered it as a 19px navy h3 — a deviation from ITS control, flagged to parent.
- §7 card images are the SERVICE hero files in control (NOT new per-card files) — the walkthrough's
  cs-nutriblend-retention/conversion/creative/marketing.jpg claim is FALSE. Same for §15: the related
  images are the HERO files (cs-verdano-hero / cs-sabaa-hero / cs-kit-hero), not -thumb files.

## Images (12 total: 5 new + 7 reused)
NEW (generated, no brand text):
- cs-nut-client.webp — flat lay on green surface: white ceramic bowls/ramekins, beige/cream capsules,
  yellow softgels, white tablets, glass vial. Alt: "Flat lay of supplement products and packaging".
- cs-nut-analysis.webp — three men around a whiteboard/flipchart with bar/donut/line charts, coloured
  pins (live carries "FINANCE REVIEW" text — generation has no readable text). Alt: "Team reviewing
  subscription cohort charts in a meeting". Walkthrough's "table with laptop" description was wrong.
- cs-nut-evidence.webp — clear jar, black ribbed lid, blank white label, orange gummy bears, warm
  peach/orange background (generated square 1600×1600, center-cropped to 1600×1066 3:2). Alt:
  "Supplement gummies photographed on a bright background".
- cs-verdano-hero.webp — retail shelf: jars of nuts with blank yellow labels, chip/snack packets, dark
  bottle (live carries legible brand text e.g. Lay's — generation omits it). Alt: "Packaged food
  products displayed on a retail shelf". ALSO the Verdano case-study page hero — its agent should REUSE.
- cs-sabaa-hero.webp — luxury skincare in beige/rose-gold packaging on white fluffy surface, hand
  holding a scrub jar (live carries "MONAT" brand text — generation omits it). Alt: "Luxury skincare
  products arranged for a beauty campaign". ALSO the Sabaa case-study page hero — its agent should REUSE.
REUSED repo images (all verified present in public/images/):
- cs-nutriblend-hero.webp (Kitchenary agent's generation matches the viewed live hero: clear jar, white
  lid, beige capsules, vivid magenta background, powder pile + two capsules beside it)
- usa-insight-retention.webp (USA page uses it with the identical alt "Customer unpacking a repeat
  online order at home")
- email-retention-marketing-hero.webp, conversion-rate-optimization-hero.webp,
  ecommerce-creative-content-hero.webp, ecommerce-marketing-hero.webp (§7 card images; their repo alts
  match the §7 card alts exactly)
- cs-kit-hero.webp (§15 Kitchenary related card)

## Verification (local, 2026-12-03)
- Build exit 0. verify.py: copy 233/234 raw — the 1 miss is the control-copy "UK ." spacing artifact
  (from the `</strong>` boundary); built HTML renders "UK." exactly as live → true 234/234.
- Links: 28 total / 15 unique in main, exactly the control set; literal \u2014/\u2019: 0; `<table`: 0.
- Images: 12/12 naturalWidth > 0 after full slow scroll (verify.py's fast scroll left 6 at nw=0 —
  lazy-load artifact only; evidence nw=1600, rest 1920).
- Overflow 0 @1440/@390. H1 48px left @1440 (31px @390 step). 15 H2s all center 44px @1440
  (quote 25px; 30px/19.5px @390 steps). Hero padding 84/88. Stat values 40px #0D9668.
  WWNHW label 12.5px #B45309 800. All 14 pills hug text (98–246px vs 1152px parent), centered
  except hero pill left at offset 0 in its 634px column.

## Known carried gaps
- Created images are matching stand-ins, not pixel-identical (except user-supplied files).
- Pill/card icons are closest Font Awesome equivalents, not live's hand-drawn SVGs.
- FAQ questions render as `<button><span>` vs live H3 (shared component; N/A here — no FAQ).
- Live forces hero 16/9; clone shows full 3:2 frames (family-wide).
