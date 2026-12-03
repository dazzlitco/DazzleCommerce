# Kitchenary Case Study — extraction note

Route: `/kitchenary-home-kitchen-shopify-usa/` (bare slug — case-study pages live at bare slugs, NOT `/case-studies/`-prefixed).
Live title: "Kitchenary Case Study | Shopify + Amazon, USA". og:updated_time 2026-09-11T10:35:58-05:00.
Variant verdict: **WHOLESALE VARIANT** (73rd wholesale). verdict.py: 193 walkthrough strings checked, 160 IN / 33 OUT — 32 long variant copy strings + 1 footer phrase ("across every channel that matters"). Build from control (`live-kitchenary.html` + `control-copy.txt`), NOT the walkthrough.

## Walkthrough errors found (all proven against control)
- Hero eyebrow IS a pill chip (parent container #EFF4FD, radius 999px) — walkthrough "NO pill" false, as on every industry page. All 14 eyebrows are pill chips (hero left-aligned, rest centered).
- Meta links are BARE slugs, not `/services/…/`, `/platforms/…/`, `/industries/…/`, `/locations/…/`.
- §7 card hrefs are bare slugs; card 4 image is `marketplace-management-marketing-hero`, not `marketplace-management-hero`.
- §3 image is `cs-kitchenary-client`, not `cs-kitchenary-pans`; §4 image is `usa-shipping`, not `cs-kitchenary-shipping`.
- §9 is NOT a real `<table>` (0 `<table` in control) — div rows: navy header band + 7 white rows.
- §12 testimonial link is `/testimonials/kitchenary-review/`, NOT `/testimonials/priya-raghavan/`. Quote H2 is CENTER-aligned (CSS `text-align:center`, white 25px on navy), NOT left as the walkthrough claimed.
- §15 image files are `cs-vac-hero`, `cs-lumen-hero`, `cs-nutriblend-hero` (not `cs-vac-vacuums-hero` etc.).
- Hero image is 1024x684 (walkthrough said 683). Hero intro, caption, §5 P2 ("more than two zones", not three), §11 card bodies, §12 quote (control ends "...was losing money." — no "— and then fix the reason why."), §2 footnote (control ends "...before we started.") and most long paragraphs are variant — control copy used throughout.

## Control-proven structure (16 sections)
- H1 48px (steps 38/31) LEFT — NOT the family 53px. H2s 44px (36/30) CENTER everywhere, incl. the quote (25px white, steps 22/19.5, centered on a navy band).
- Section backgrounds alternate: hero #F7F9FC, §2 white, §3 #F7F9FC, §4 white, §5 #F7F9FC, §6 white, §7 #F7F9FC, §8 white, §9 #F7F9FC, §10 white, §11 white, §12 #F7F9FC (navy band inside), §13 white, §14 #F7F9FC, §15 white, §16 white + gradient panel. NO FAQ on this page.
- Eyebrow icons: hero fa-chart-line, §2 fa-chart-line, §3 fa-users, §4 fa-triangle-exclamation, §5 fa-layer-group, §6 fa-lightbulb, §7 fa-layer-group, §8 fa-layer-group, §9 fa-chart-line, §10 fa-headset, §11 fa-award, §13 fa-layer-group, §14 fa-layer-group, §15 fa-signs-post. §12 has no eyebrow — fa-quote-left icon (#5D9BFF, 26px) instead.
- Icon tiles SOLID BLUE 46px (`elementor-view-framed`, bg #0B5BF4, pale #EFF4FD icon, 20px, padding 13px, radius 13px): §6 (fa-scale-balanced, fa-bullseye, fa-handshake-angle), §11 (fa-scale-balanced, fa-map-location-dot, fa-handshake-simple, fa-eye), §13 (fa-store, fa-rectangle-ad, fa-arrow-up-right-dots, fa-shop).
- All bullet lists are icon-lists with BLUE fa-circle-check (#0B5BF4, 19px), text #5D6675 16px — rendered as `.check-list.check-list-blue`. §10 BEFORE/AFTER bullets are plain `<p>` with `•  ` prefix (BEFORE H3 orange #F97316, AFTER H3 green #0D9668, 12px/800, ls 1.1px).
- Hero meta: 4 groups (SERVICE / PLATFORM / INDUSTRY / MARKET); label 11.5px/700 #6B7280 ls 1.1px; links are pill chips (#EFF4FD, radius 999, padding 7px 14px, 13.5px blue links). Same chip style reused in §14.
- §2 stats: white cards (border #E6EBF3, radius 22, padding 26px 18px), values 40px/800 GREEN #0D9668 (steps 34/30), labels 15px/800 navy, captions 13px #6B7280. 4-col grid, gap 22px.
- §3/§4/§5 splits: text 52% / image 43%, gap 48px; centered header above the split.
- §6: 3 plain columns (no card bg). §7: 2×2 white cards (image top, radius 12; eyebrow H4 12px/800 blue ls 1px; H3 17.5px navy link). §8: 4 white cards in a 4-col grid (WEEKS eyebrow 12px/800 blue ls 1.1px; H3 18px). §9: navy header band (radius 14 top, padding 15px 26px; H4s 13.5px/700 white ls .3px) + white rows (border 0 1px 1px; metric H4 15.5px/800 navy, 40% width; cells 15px #1B2437 centered). Revenue row: Before "baseline", After "held", Change "flat".
- §10: left col 52% (BEFORE + AFTER white cards stacked, gap 18px), right col 43% evidence image.
- §11: 4 white cards in a **3-col grid** (4th wraps — as on live), then "WHAT WOULD NOT HAVE WORKED" block (H3 19px navy left + paragraph 16px/1.75 #1B2437 left).
- §12 quote band: navy #091325, radius 22, padding 52px 44px (34px ≤1024, 24px ≤767), centered, gap 20px. Attribution 15px #C3CBD9 ("Head of eCommerce" bold + "Kitchenary"). Link paragraph 15.5px #6B7280 with the link in global blue #0B5BF4.
- §13: 4 white cards, 4-col grid (icon + H3 18px navy link + body). §14: 3 columns (H3 17.5px + desc + label + chips); filing line is PLAIN TEXT with a `<strong>` span, no links. §15: 3 white cards (image top, SHARES H4 11.5px/800 blue ls 1px, H3 18px navy link, stat `<strong>` green #0D9668); buttons "See all case studies" → /case-studies/ (primary) + "See the portfolio" → /portfolio/ (outline).
- §16 CTA: gradient panel, H2 "Is your paid media buying orders that lose money?"; buttons "Book a growth call" → /contact/ (btn-light) + "See pricing and packages" → /pricing/ (transparent .btn).
- Hero buttons: "Book a growth call" → /contact/ (primary, fa-calendar-days), "All case studies" → /case-studies/ (btn-white, fa-arrow-right). Hero caption under the image (13px #6B7280 centered). Hero grid 55% text / 40% image, gap 52.
- Section ids from live used on the sections: cs-kitchenary-hero, snapshot, client, challenge, analysis, strategy, work, execution, kpis, evidence, why, testimonial, services, taxonomy, related.

## Images (12 on the page)
- 8 NEW (1920×1280, generated, viewed, match live scenes): cs-kit-hero (pots/pans on grey worktop, dark wall, wooden shelf with glass jars, steel board right), cs-kit-client (non-stick pans on retail hooks, BLANK red/white tags), cs-kit-shipping (courier, cap, olive vest, clipboard, warehouse shelving, "FRAGILE HANDLE WITH CARE" box — generated worker is not the Black man in the live photo; scene otherwise matches), cs-kit-analysis (two men at whiteboard, striped shirt pointing, bald man with glasses + watch, red/yellow pins, candlestick chart), cs-kit-evidence (stack of brushed steel pots, dark moody), cs-vac-hero (woman, grey sweater/black jeans, white dotted canister vacuum, grey sofa, glass coffee table), cs-lumen-hero (white tee on wooden hanger, white rack, OSB wall, pattern papers/photos), cs-nutriblend-hero (clear jar, white lid, beige capsules, magenta background, 2 capsules + powder pile).
- 4 REUSED repo service heroes (match live scenes, alts identical to live): ecommerce-management-hero, ecommerce-ppc-hero, conversion-rate-optimization-hero, marketplace-management-marketing-hero.
- Alts verbatim from live data-src/alt: hero "Modern stainless steel kitchenware set styled for an online store", client "Range of non-stick frying pans on a retail display", shipping "Courier checking packages ready for nationwide shipping in a warehouse", analysis "Analysts reviewing performance trends on a whiteboard", evidence "Stack of stainless steel cooking pots ready for despatch", vac "Vacuum cleaner being used in a living room", lumen "Fashion studio with a clothing rack and styled garments", nutriblend "Supplement capsules and powder arranged for product photography", + the 4 service-hero alts as on their pages.
- The 3 related-work images (cs-vac/lumen/nutriblend-hero) are generated now so the VAC, Lumen and NutriBlend case-study pages can reuse them as heroes.

## Verification (local, Playwright)
- Build exit 0. Literal `\u2014` / `\u2019` in built HTML: 0.
- Copy audit vs control-copy.txt: 234/235 lines present; the 1 "miss" is a text-extraction artifact — control-copy has "USA ." (space before the period from the `</strong>` boundary); the built page renders "USA." exactly as live HTML does. True 235/235.
- Links: 30 total / 16 unique; service slugs 3× each (hero meta + §7 title + §13 title), platform/industry/market 2× each (hero meta + §14 chips). All bare slugs, exact.
- Images: 12/12 naturalWidth 1920 (slow full-page scroll; the first fast scroll left 6 at nw=0 — lazy-load timing artifact, re-check passed).
- Overflow: 0px @1440 and @390. H2s: 15, all center (30px @390; quote 19.5px). Page height 15,894px.
- Screenshots checked: hero (pill, meta chips, buttons, caption), §9 KPI table (navy band + 7 rows), §12 quote band (navy, centered white quote).
