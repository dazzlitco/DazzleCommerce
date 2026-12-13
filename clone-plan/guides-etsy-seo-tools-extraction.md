# Etsy SEO Tools comparison — extraction note

Route: `app/guides/comparisons/etsy-seo-tools/page.tsx` (125 of 177 when pushed).
Live: https://dazzlecommerce.com/guides/comparisons/etsy-seo-tools/
Built 2026-12-12 from served control (`live-guide-etsy-seo-tools.html`, 492,794 bytes;
control-text.txt 380 nodes 0000–0379). CSS prefix `.cmpet-*` verified free (0 occurrences)
before use; block immediately before `/* Footer */`, mirroring `.cmpseo-*` 1:1 with
page-scoped id selectors (`.cmpet-page#cmpseo-verdict h2`) because live section ids reuse
cmpseo-* names and the bare id selector would also match the Best SEO page.

## Structure (13 sections)
Hero (breadcrumb Home › Resources › Guides › Comparisons › plain "Etsy SEO Tools";
pills "Comparison" singular → /guides/comparisons/, "Etsy" → /etsy-shop-management/;
H1 left; meta strip before buttons; buttons → #cmpseo-verdict / #cmpseo-matrix; hero
image + caption line) → Short answer #cmpseo-verdict (plain eyebrow, H2 27px left, two
cards with chips, 6 icon-list items each — the "verdict" line is the 6th list item in
control DOM, not a separate paragraph) → Comparison matrix #cmpseo-matrix (pill eyebrow
centred, H2 44 centre, 10-row div table, even body rows shaded) → sticky TOC
"IN THIS COMPARISON" + 8 articles (#etsy-erank, #etsy-marmalead, #etsy-alura,
#etsy-salesamurai, #etsy-everbee, #etsy-others, #etsy-choosing, #etsy-limits; eyebrow
TOOL 0N / HOW TO CHOOSE / THE LIMITS + time; H2 29px left; intro; fig+caption; two H3
columns blue/purple with Worth knowing/Watch out/How to check callouts; green edge box)
→ Decision table #cmpseo-score (8-row div table + 3 icon H3 cards) → Next steps
#cmpseo-path (4 cards; card 3 extra link "· Creative & content →") → FAQ #cmpseo-faqs
(8, JSON-LD + DOM; Q8 link text is "free audit", "Our" is plain text) → Related services
#cmpseo-services (3 cards) → Keep reading #cmpseo-related (3 image cards GUIDE/GUIDE/
INSIGHT + All guides) → Final CTA gradient panel (inner-container pattern).

Extra boxes all pale green #F0FAF6 (proved): Sale Samurai "WHO IT IS NOT FOR" after its
edge box; choosing "AND THE MISTAKE ALMOST EVERYONE MAKES"; limits "SPEND THE FIRST HOUR
FREE" with inline links "Etsy SEO guide" → /guides/etsy-seo/ and "creative team" →
/ecommerce-creative-content/. eRank carries a 6-row pricing div table (Plan/Price/What
the tier buys) between cols and edge. eHunt section has standalone para + link "How we
manage Etsy shops" (no arrow) before its edge box.

## Proved from LiteSpeed CSS (all.css, elementor-page-2258)
Hero 40/70 #F7F9FC; verdict 66/30; matrix 100/100 #F7F9FC; platforms 50/40; score
100/100 #F7F9FC; path/faqs/related 100/100; services 84/84 #F7F9FC; CTA outer 90/100,
panel gradient 125deg #0B5BF4→#0A44C4 radius 28 padding 72/56. H1 45 left (35/28
responsive — differs from Best SEO block's 36/29, adjusted). SA H2 27 left; tool H2s 29
left; matrix/score/path/faq/services/related/CTA H2s 44 centre. Eyebrows pill chips
#EFF4FD bg / #DCE8FE border / 999 radius / centred, except plain THE SHORT ANSWER
(12.5px/800 #0A4ED4 left). Tables: navy head, white first body row alternating #F7F9FC
(even body rows shaded, all three tables). Hero img max-860 aspect 16/9 radius 18; fig +
related img aspect 16/10. Sticky TOC top 110 (data-settings sticky_offset 110). FAQ
70%/880 descendant selector.

## Corrections vs brief/walkthrough (built from control)
- Hero pill 1 is "Comparison" (singular); breadcrumb crumb is plural "Comparisons".
  Brief said plural pill — wrong.
- SA cards have 6 items each (brief 6/5); verdict line is 6th icon-list item.
- Related services "Marketplace management" → /marketplace-management-marketing/.
- Keep reading card 2 → /guides/comparisons/amazon-vs-walmart-marketplace/; card 3 →
  /blog/why-ecommerce-audits-find-the-wrong-problem/.
- #etsy-choosing (not #etsy-choose). Hero buttons → #cmpseo-verdict/#cmpseo-matrix.
- Walkthrough alignment claims (all H2 left, plain eyebrows) false: matrix/score/path/
  faq/services/related H2s centred with pill eyebrows.
- "desktop" stray false (0× outside data-settings); none added.
- Unique hrefs in control <main>: 23 (brief said 22); built matches exactly, empty diffs.
- Served HTML carries literal &dollar; / A&sol;B entities; clone writes $ / A/B; copy
  audit normalizes entities.

## Images (12, all reuses, 0 new)
Control DOM order → repo file: ecs-measure→ecs-measure.webp (hero); res-tools→
cmp-strategy.webp (sticky-notes whiteboard, viewed); ecs-technical→ecs-technical.webp;
ecs-hero→ecs-hero.webp; feed-hero→gdx-feed.webp (catalogue flat lay, viewed);
grw-stage→grw-stage.webp; mpg-measure→mpg-measure.webp; cat-hero→cmpseo-decides.webp
(SERP laptop, viewed); dzph-9pwlezargc→gdx-all.webp (printed report vs laptop, viewed);
chk-seo-card→cmpseo-related-seo.webp (analytics sheets, viewed); mpg-listing→
mpg-listing.webp; audit-hero→ecommerce-audit-hero.webp (viewed). Alts verbatim from
control. No image generation needed; nothing blocked.

## Verification (2026-12-12)
npm run build exit 0. verify.py (Playwright, localhost:4174): copy 414/414 nodes ≥12
chars (entity-aware); links 23/23 exact both ways; FAQ 8/8 Q+A present and 8/8 opened;
images 12/12 naturalWidth>0 after full slow scroll; overflow 0 @1440/@390; CTA computed
linear-gradient(125deg, rgb(11,91,244), rgb(10,68,196)), radius 28px, H2 44px centre
white; eyebrow pill bg rgb(239,244,253) radius 999 colour rgb(11,91,244); plain eyebrow
12.5px rgb(10,78,212) transparent bg; paddings hero 40/70, SA 66/30, matrix 100/100,
platforms 50/40, score 100/100, next 100/100, FAQ 100/100, services 84/84, related
100/100, CTA 90/100; table head navy/white 13.5px, body row1 white row2 #F7F9FC, label
700 #1B2437, value #5D6675 centred; edge label 12px #0A7A55 on #F0FAF6 (specificity
trap avoided); TOC sticky top 110px; FAQ list width 806.4px @1440, 342px @390; literal
\u2014/\u2019 count 0; stray "desktop" 0; breadcrumb exact. Tool H2s 29px left
(manually re-checked; verify.py textAlign probe quirk). Best SEO page regression check:
SA H2 27px left, H1 45px, overflow 0 — no cross-page CSS bleed.

Variant verdict: verdict.py raw TOTAL 219 IN 140 OUT 79 (36%, truncation artefacts +
entities); clean entity-aware TOTAL 219 IN 208 OUT 11 (5%) — narrow variant. Real
variant copy in walkthrough: hero intro sentence 2, SA intro, SA close, matrix intro and
note. Clone built from control throughout.

## Known gaps
- Reuse images are stand-ins with small invented on-screen text/digits (cmp-strategy
  gibberish whiteboard headings; cmpseo-decides Google branding + real product names;
  gdx-feed invented "NORDLYS" branding; cmpseo-related-seo invented "NORTHWIND").
- Eyebrow/service/framework icons are closest Font Awesome equivalents (live uses custom
  SVGs for Comparison table/Next steps/Keep reading eyebrows, service cards, framework
  cards); Decision table fa-scale-balanced, Questions fa-circle-question, Related
  services fa-signs-post are live's own.
- FAQ <button> vs live H3, no aria-label (shared gap).
- Metadata modifiedTime from JSON-LD dateModified 2026-10-10T14:15:15-05:00 (no
  article:modified_time meta in served HTML).
