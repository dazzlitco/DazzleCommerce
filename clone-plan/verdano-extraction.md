# Verdano Foods — extraction note (Batch 6 page 06)

Route: `app/verdano-foods-bigcommerce-cro-australia/page.tsx` — 16 sections, NO FAQ.
CSS: `.csvd-*` block before `/* Footer */` in `app/globals.css` (mirrors the actual `.csb-*` block 1:1, minus `.csb-facts` — Verdano §3 facts are blue checks, not plain lines; WWNHW callout padding is Verdano's control value 24px 26px 24px 24px, not Sabaa's 20/18).
Title: "Verdano Foods Case Study | BigCommerce CRO, Australia". modifiedTime 2026-09-11T10:36:28-05:00.
Walkthrough: cloud browser 2026-12-03 01:10–01:14 PST (task 078426cb), report at `~/workspace/verdano/walkthrough-report.md`.
Control: `~/workspace/verdano/live-verdano.html` (425,217 bytes, post id 1845) + 28 LiteSpeed CSS files in `~/workspace/verdano/css/`.

## Variant verdict: 78th WHOLESALE
verdict.py TOTAL 216 IN 186 OUT 30; 4 OUTs are artifacts → **true 26 OUT** (all rewritten body copy: hero intro, §3 P1–P3, §4 P1–P2, §5 P2–P3 + closing, §7 card bodies, §8 steps 1–3 + closing, §9 closing, §10 closing, §11 subs + WWNHW, §12 quote, §14 intro tail, §16 CTA lead). Artifacts: "Get the benchmarks" (report prose), "what would not have worked" (lowercase report-prose fragment), the §14 filing line ("Australia . It appears" — the tag-stripped control text inserts a space at the `</strong>` boundary; raw control HTML and the built page both render "Australia." exactly), footer intro (variant form; shared Footer untouched). Clone uses control copy throughout.
verdict.py uses a quote-pairing tokenizer (split each line on `"` and take odd-indexed segments) instead of the old `"([^"\n]{8,})"` regex — robust to the Sabaa mis-pair bug where a short quoted word like "CONTENT" swallowed the following sentence.

## Control-proven corrections to the walkthrough
- Hero/CTA buttons go to /contact/ (walkthrough's Calendly FALSE both times — only ONE calendly href exists in the entire served HTML, the header CTA).
- All 14 eyebrows ARE pill chips #EFF4FD radius 999px (walkthrough's "no pill" on hero and §11 FALSE); §2 pill is NOT dark — widget e4cbe64 has identical classes/CSS to every other eyebrow (blue icon/text).
- All 15 H2s CENTER, 44px (quote 25px white on navy).
- Meta links are settled bare slugs: /conversion-rate-optimization/, /ecommerce-management/, /ecommerce-development/, /email-retention-marketing/ (walkthrough's /email-retention/ FALSE), /bigcommerce-agency/ (walkthrough's /platforms/bigcommerce/ FALSE), /food-beverage-ecommerce-agency/ (walkthrough's /industries/food-beverages/ FALSE), /ecommerce-agency-australia/ (walkthrough's /locations/australia/ FALSE).
- §7 card 4 and §13 card 4 links are /email-retention-marketing/ (walkthrough's /email-retention/ FALSE).
- §12 testimonial link is /testimonials/verdano-foods-review/ (walkthrough's /testimonials/ FALSE).
- §15 related hrefs are settled bare slugs (walkthrough's /kitchenary-shopify-cro-australia/, /nutriblend-shopify-cro-us/, /lumen-atelier-shopify-cro-us/ FALSE).
- §14 intro is the SHORT version (walkthrough's "...This engagement sits on all four of the following" tail FALSE).
- §6 Strategy cards DO have solid-blue framed icon tiles — fa-location-dot, fa-eye, fa-comments (walkthrough's "no icon visible" FALSE).
- §13 Services cards DO have solid-blue framed icon tiles — fa-arrow-up-right-dots, fa-code, fa-store, fa-envelope-open-text (walkthrough's "no icons" FALSE).
- §4 image ALT mismatch note was WRONG: the downloaded live file au-delivery-experience-1024x577.jpg DOES show parcels — cardboard boxes and yellow padded envelopes stacked on the doorstep of a dark green door with a wreath. ALT matches the visible scene. Generated cs-vd-challenge.webp matches the viewed file.
- §3 P1 is a centered head lead (its widget c36a72b sits in the header container 8724311), as on Sabaa.
- §5 closing line is a CAPTION under the analysis image (its widget 1b92e86 shares parent container eb54067 with the image widget dd01d2e), 13px #6B7280 centered — as on Sabaa.
- §2 closing line is 15.5px #6B7280 centered (a closing line, not a footnote).

## Structure (control-proven)
- §1 Hero: H1 LEFT 48px, pill chip (fa-chart-line), intro, meta groups, buttons /contact/ + /case-studies/, hero image right (cs-verdano-hero.webp reused) + caption. Padding 84/88.
- §2 Results snapshot: 4 stat cards (+41% / -23% / +19% / 8 wks, values H3 40px green #0D9668) + closing line.
- §3 About the client: head lead P1 + split text P2–P3 + 4 facts as BLUE fa-circle-check icon-list (db426dc, #0B5BF4), image right (cs-vd-client.webp).
- §4 The challenge: intro + 2 paragraphs + 4 ORANGE-check bullets (#F97316), image LEFT (cs-vd-challenge.webp).
- §5 Our analysis: intro + 2 paragraphs + 4 blue-check bullets, image right (cs-vd-analysis.webp) + caption under the image.
- §6 Strategy: 3 cards with solid-blue icon tiles, closing line.
- §7 What we did: 4 cards 2×2, H3 title links to settled bare service slugs, service hero images reused.
- §8 Implementation: 4 steps WEEKS 1-2 / 3-5 / 6-8 / 9-10 (TEN weeks) + closing paragraph.
- §9 Results KPI: 7 div rows (0 `<table`), change values green #0D9668 800 — including "longer" for the quoted-window row; closing paragraph.
- §10 Supporting evidence: BEFORE/AFTER stacked cards left 52% + evidence image right 43% (cs-vd-evidence.webp); BEFORE h3 orange #F97316, AFTER h3 green #0D9668; cards 1px #E6EBF3, radius 22px, padding 24/22; closing line.
- §11 Why it worked: 3 plain H3 sub-sections (no cards/icons) + WWNHW callout #FFF7ED, 4px #F97316 left border, radius 4/16/16/4, padding 24px 26px 24px 24px, amber 12.5px label paragraph.
- §12 Testimonial: quote H2 CENTER white 25px on navy band #091325 radius 22px; attribution Operations Director / Verdano Foods; link → /testimonials/verdano-foods-review/.
- §13 Services used: 4 cards with solid-blue icon tiles, titles linked to bare service slugs.
- §14 Classification: 3 subsections + filing line "CRO + BigCommerce + Food & Beverage + Australia. It appears on each of those four pages."; SHORT intro.
- §15 Related work: 3 cards (Kitchenary +38% contribution margin, NutriBlend +29% subscriber lifetime value, Lumen Atelier -31% cost per acquisition); buttons → /case-studies/ + /portfolio/.
- §16 Final CTA: gradient panel, H2 "Does your checkout promise something your warehouse cannot keep?"; buttons → /contact/ + /pricing/.
- Section backgrounds: white / #F7F9FC alternating exactly as Sabaa (§3/§5/§7/§9/§12/§14 soft).

## Images (12)
NEW (4, 1920×1280, all viewed against the downloaded live files): cs-vd-client.webp (bright supermarket aisle, colourful packaged snacks/cakes, price tags), cs-vd-challenge.webp (cardboard boxes + yellow padded envelopes on a dark-green-door doorstep), cs-vd-analysis.webp (woman drawing a rising conversion chart on a whiteboard, man pointing, grey/gold geometric wallpaper), cs-vd-evidence.webp (supermarket aisle of red/orange tins, red price rails).
REUSED (8): cs-verdano-hero.webp (hero — wooden shelving with glass jars of nuts, blank-label jars + green/red pouches + dark bottle; scene matches the live file's wooden shelving/glass jars/warm tones), conversion-rate-optimization-hero.webp, ecommerce-development-hero.webp, ecommerce-management-hero.webp, email-retention-marketing-hero.webp (§7 cards), cs-kit-hero.webp, cs-nutriblend-hero.webp, cs-lumen-hero.webp (§15).

## Verification (parent to re-run)
Build exit 0. verify.py: COPY 234/234, images 12/12 naturalWidth 1920, links 28 total / 15 unique exact, literal escapes 0, overflow 0 @1440/@390, H1 48px left @1440, 15 H2s all center (44px; quote 25px), 14 pills hug text (98–240px) all bg rgb(239,244,253), hero padding 84/88, WWNHW label 12.5px 800 #B45309 1.1px, callout #FFF7ED + 4px #F97316.
