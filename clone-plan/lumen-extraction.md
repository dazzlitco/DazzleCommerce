# Lumen Atelier — extraction note

Route: `app/lumen-atelier-fashion-ppc-shopify-usa/page.tsx` (888 lines), CSS prefix `.csl-*` (mirrors the actual `.csv-*` VAC block 1:1, 173 csl- occurrences). 16 sections, NO FAQ. Title "Lumen Atelier Case Study | Shopify PPC, Fashion, USA"; modifiedTime 2026-09-11T10:36:22-05:00.

## Variant verdict
verdict.py (walkthrough vs control): TOTAL 189 IN 151 OUT 38. 13 OUTs are report-prose artifacts ("Get the benchmarks", "dropdown). Phone in header (H6):", "; INDUSTRY:", "; MARKET:", 4 stat lines in walkthrough's "value / label / caption" format, the filing line "USA ." extraction artifact, "Next case study" x2, footer intro variant, footer address with "/" separator) → **true 25 OUT**. Genuine variant strings are rewritten body copy in hero intro, §1 footnote, §2 P1–P3, §3 P1–P2, §4 P1–P2, §7 card intros, §8 steps 1–3 + closing, §9 closing, §10 subs 1–3 + WWNHW, §11 quote, §13 intro tail, §15 CTA lead. Built from CONTROL throughout.

## Control-proven corrections to the walkthrough
- ALL 14 eyebrows ARE pill chips (#EFF4FD, radius 999px) — hero included. Walkthrough's "no pill" FALSE everywhere. Pill icons: hero fa-chart-line, §1 fa-chart-line, §2 fa-users, §3 fa-triangle-exclamation, §4 fa-layer-group, §5 fa-lightbulb, §6 fa-layer-group, §7 fa-layer-group, §8 fa-chart-line, §9 fa-headset, §10 fa-award, §12 fa-layer-group, §13 fa-layer-group, §14 fa-signs-post.
- ALL 15 H2s CENTER 44px (quote 25px white center on navy card); H1 48px left. Walkthrough's "LEFT everywhere except §5/§6/§14" FALSE.
- Hero buttons: /contact/ + /case-studies/ (walkthrough's Calendly FALSE). CTA buttons: /contact/ + /pricing/ (walkthrough's Calendly FALSE).
- §11 testimonial link is /testimonials/lumen-atelier-review/ (walkthrough's /testimonials/ FALSE).
- §14 related hrefs are the settled bare slugs (walkthrough's /kitchenary-ecommerce-ppc-shopify-usa/, /sabaa-beauty-creative-content/, /vac-vacuums-cro-returns-shopify-usa/ FALSE).
- §13/hero meta links: /shopify-agency/, /fashion-ecommerce-agency/ (NOT /fashion-apparel-ecommerce-agency/), /ecommerce-agency-usa/.
- §5 Strategy cards DO have icons: fa-camera, fa-calculator, fa-ruler — solid blue framed 46px tiles (walkthrough's "no visible icons" FALSE).
- §12 Services cards DO have icons: fa-rectangle-ad, fa-palette, fa-arrow-up-right-dots, fa-bullhorn — solid blue framed (walkthrough's "no icons" FALSE).
- §9 evidence image is hoodies (sage green + beige on a rack), NOT knitwear — walkthrough's scene description wrong; ALT "Minimalist knitwear photographed on hangers in a studio" kept verbatim.
- §2 bullets are BLUE fa-circle-check (not plain); §3 bullets ORANGE; §4 bullets BLUE.
- §10 Why: 3 PLAIN sub-sections (no card bg/border, no icons; H3 19px) in a 3-col grid + WWNHW amber callout (#FFF7ED, 4px #F97316 left border, radius 4/16/16/4, padding 24/26, margin-top 26px).
- §9: BEFORE/AFTER dot bullets (•), stacked cards left 52% + evidence image right 43%.
- §8 KPI: div rows, 0 `<table` in control.
- §11 quote: navy card #091325 radius 22px padding 52/44, quote icon fa-quote-left #5D9BFF 26px, section bg #F7F9FC.
- Hero caption EXISTS (walkthrough did not mention it): "Lumen Atelier's seasonal range — four collections a year, and a creative pipeline built for one." — text-editor <p> under the hero image, DM Sans 13px #6B7280 centered.
- §13 intro is the SHORT version (no ": the service, the platform, the industry and the market" tail).
- §7 card intros are the control versions (card 1 has no "nine assets a month to thirty-four" numbers sentence).
- Footer intro variant (shared Footer untouched).

## Structure
Hero (H1 LEFT 48px, pill chip, caption under image, hero image right, 55/40 grid), Results snapshot (4 stat cards, values green 40px #0D9668 + footnote), About the client (THREE paragraphs + 4 blue-check bullets, image right), The challenge (intro + 2 paragraphs + 4 ORANGE-check bullets, image LEFT), Our analysis (intro + 2 paragraphs + 4 blue-check bullets, image right, closing line), Strategy (3 icon cards, closing line), What we did (4 cards 2×2, H3 title links to settled bare service slugs), Implementation (4 steps WEEKS 1-2 / 3-5 / 6-9 / 10-12, closing line), Results KPI (7 rows — div rows), Supporting evidence (BEFORE/AFTER two stacked dot-bullet cards left 52% + evidence image right 43%, closing line), Why it worked (3 plain H3 sub-sections + WWNHW amber callout), Testimonial quote (H2 CENTER white 25px on navy card; attribution Head of Growth / Lumen Atelier; link → /testimonials/lumen-atelier-review/), Services used (4 icon cards), Classification (3 subsections + filing line "PPC + Shopify + Fashion & Apparel + USA"), Related work (3 cards — Kitchenary +38% contribution margin, Sabaa Beauty +2.4x organic revenue, Vac & Vacuums -17% return rate; buttons → /case-studies/ + /portfolio/), Final CTA gradient panel (H2 "Is your paid account underperforming, or under-supplied?"; buttons → /contact/ + /pricing/).
Section backgrounds: hero #F7F9FC; §1 white; §2 soft; §3 white; §4 soft; §5 white; §6 soft; §7 white; §8 soft; §9 white; §10 white; §11 soft; §12 white; §13 soft; §14 white; §15 gradient panel. Hero padding 84/88; sections 100px.

## Images (12)
NEW (4, 1920×1280): cs-lum-client (peach/cream dresses on a rail, bright boutique, plant left), cs-lum-challenge (overhead silver laptop on dark grey sofa, blue charts + donut, wooden floor), cs-lum-analysis (three people around a whiteboard with percentages + pie chart, navy suit + brown suit + plaid foreground), cs-lum-evidence (sage green + beige hoodies on a grey rack, pale wall). All visually checked against the downloaded live files.
REUSED (8): cs-lumen-hero.webp (hero — generated during Kitchenary; live file is a white tee on a hanger on a rack against an OSB wall with pinned patterns; the repo image matches the scene), ecommerce-creative-content-hero.webp, ecommerce-ppc-hero.webp, conversion-rate-optimization-hero.webp, ecommerce-marketing-hero.webp (§7 cards), cs-kit-hero.webp, cs-sabaa-hero.webp, cs-vac-hero.webp (§14 related).
