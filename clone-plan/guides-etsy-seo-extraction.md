# Etsy SEO guide — extraction note

Route: `app/guides/etsy-seo/page.tsx` · Live: https://dazzlecommerce.com/guides/etsy-seo/
Control: `~/workspace/guide-etsy-seo/` (live HTML 508,558 bytes plain URL HTTP 200; REST 273,131 bytes; walkthrough 47,109 bytes verbatim)
Built 2026-12-12. NOT pushed. Page 6 of the authorized next-10 run; 127/177 when pushed.

## Result
- Build exit 0. Verify PASS (`verify.py`, Playwright venv, localhost:4174).
- Copy audit **494/494** control-text nodes present in clone `<main>`.
- Links **20/20** unique hrefs exact vs control `<main>` (no missing, no extra).
- Images **7/7** slots, naturalWidth > 0 after full slow scroll; **0 new images** (6 unique reuses).
- Overflow 0 @1440 and @390. Literal `\u2014`/`\u2019` count 0 in built HTML.
- Sibling regression: eCommerce Marketing guide renders, overflow 0, CTA gradient intact.

## Variant verdict
Walkthrough quoted sentences ≥40 chars: TOTAL 255.
- Raw: IN 90 / OUT 165 (65% out).
- Clean entity-aware: IN 89 / OUT 166 (65% out).
Genuine wholesale variant: summary bullets, chapter standfirsts and body copy in the walkthrough are rewritten sentences not in served HTML (e.g. summary point 1 "Etsy ranks listings, not shops. There is no shop-level authority to build…" vs control). Some OUT entries are artifacts (pipe-formatted table rows, image alts, URLs). Layout also variant: walkthrough claims all headings left, eyebrows plain small-caps, CTA solid navy — all three false in served HTML/LiteSpeed. Built entirely from control. This is the 115th wholesale variant (parent to confirm count).

## CRITICAL CORRECTION — CTA is GRADIENT, not solid
Parent brief claimed CTA section element `e2b2ee6` has `background_background: "classic"` and the lone gradient element `4efae6f` was "a different container". Proven from control DOM: **`e2b2ee6` is the HERO** (`id="etsyseo-hero"`, classic, bg #F7F9FC); **`4efae6f` directly contains the CTA H2** "Want this run on your shop rather than read about it?" and has `background_background: "gradient"`. LiteSpeed: `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28px, padding 72px/56px, align-items center, gap 18px; outer section padding 90/100. Standard `.final-cta-blue` inner-container pattern used. CTA H2 44px centre white (walkthrough "left" false); body 17px/1.7 #CFE0FE max-width 640 centre; button 1 white bg / #0B5BF4 text, fa-calendar-days; button 2 ghost (2px border rgb(255 255 255/.42)), fa-arrow-right after text. Verified by computed backgroundImage/radius/H2 colour.

**Flag for parent:** the Shopify SEO guide prep recorded the identical claim about the same element id `e2b2ee6` — almost certainly the same hero/CTA mix-up. Re-prove CTA background by DOM containment of the CTA H2 + LiteSpeed for Shopify SEO guide, Resources index (`20a5253`), checklists index (`e784c64`), Amazon Listing Checklist (`64a5dfb`) before building any of them.

## Other corrections vs brief/walkthrough
- Section H2s (contents, audience, examples, checklists, frameworks, takeaways, services, related) are **44px CENTRE** ls -1 lh 1.15 (36 @≤1024, 30 @≤767) — walkthrough "all left" false. H1 46px left (36/29); summary H2 27px left; chapter H2s 30px left; chapter H3s 21px.
- Section eyebrows are **pill chips, centred** (bg #EFF4FD, border #DCE8FE, radius 999, padding 7px 18px 7px 15px, text 14px/700 #0B5BF4, icon 16px) — walkthrough "plain small-caps" false. Summary eyebrow is plain (12.5px/800 ls 1.1 #0A4ED4 left). Header container centred column gap 16 padding-bottom 46; lead 17px/1.7 #5D6675 centre.
- 12 sections; backgrounds: hero/contents/examples/frameworks/services #F7F9FC, audience/chapters/checklists/takeaways/related #FFF, summary transparent. Paddings: hero 40/70, summary 66/24, contents/audience/examples/checklists/frameworks/takeaways/related 100/100, chapters 50/40, services 84/84, CTA outer 90/100. ≤1024 all 72/72; ≤767 56/56; CTA panel ≤767 padding 44/24. Content width 1200px.
- Sticky chapter rail exists (element `1a57514`, sticky top offset 110, width 26%, content col 66%). ≤1024 rail width 100% static (not hidden) — clone matches.
- Meta strip before buttons: white card, border #E6EBF3, radius 16, padding 18px 22px; label 11.5px/800 #6B7280, value 15.5px/700 #1B2437.
- Div tables (ch1 6 rows, ch3 5, ch5 4, ch6 5, framework 1 5): header navy #091325 white text, **even body rows shaded #F7F9FC**, first col 34% bold left, others centre. 0 real `<table>` tags. Computed colours verified (no dark-on-navy).
- Summary/checklist icon-lists: summary fa-circle-check blue #0B5BF4; checklists green #0D9668. 5 summary items, 6 items per checklist.
- Chapter 3 has a CTA card (border radius 16, text max-width 62%, outline button "How we run Etsy shops" → `/etsy-shop-management/`, no icon) — new `.etsg-chapter-cta` rules.
- Related labels by DOM position: Complete guide · 38 min / Complete guide · 34 min / Short guide · 8 min; label 12px/800 #0B5BF4.
- No FAQ (no FAQPage JSON-LD) — none added. "desktop" 0× outside data-settings — no stray added. `/contact/` 1× in main (CTA button 1). Title ends "for 2026". Twitter data1 "Less than a minute". OG image feed-figure.jpg 1400×900. REST modified 2026-10-08T21:41:21.
- Icons (standard FA solid, identified from rendered SVGs): contents fa-camera; before-you-start fa-flag-checkered; examples/checklists/frameworks/takeaways fa-layer-group; services/related fa-forward; audience fa-user-tie, fa-store, fa-magnifying-glass; checklists fa-flag-checkered, fa-layer-group, fa-gauge-high; services fa-magnifying-glass, fa-bag-shopping, fa-code.

## CSS
Prefix `.etsg-` verified free (0 in globals.css, 0 in tsx) before work. Block generated by transforming the `.mkg-*` block with deltas (breadcrumb lh 1.6; meta padding 18/22; table shading nth-child(3,5,7); steps gap 13; related label 12px; chapter eyebrow align center; pale section backgrounds contents/examples/frameworks/services; new chapter-cta rules; header comment documents the gradient-CTA correction), inserted immediately before `/* Footer */`. Section ids stay live `etsyseo-*`. Label computed styles verified (no descendant-`p` specificity clobber).

## Images — all reuses, 0 new
Live files downloaded and viewed; repo candidates viewed; alts match scenes.
- Hero + ch3 `feed-figure` → `/images/gdx-feed.webp` (1408×938; invented "NORDLYS" text).
- Ch2 `feed-hero` → `/images/tvv-flatlay.webp` (1920×1280).
- Ch4 `mkt-figure` → `/images/epp-feed.webp` (1536×1024).
- Related 1 `ecs-hero` → `/images/ecs-hero.webp`; related 2 `mkt-hero` → `/images/gdx-mkt.webp` (contains amazon/Flipkart branding — pre-existing repo gap); related 3 `pdp-hero` → `/images/gdx-pdp.webp`. Related images forced aspect-ratio 16/10 object-cover.

## Defects caught/fixed during verify
- White sections (audience/chapters/checklists/takeaways/related) rendered transparent; live has explicit #FFF — added explicit `background:#fff` rule, rebuilt, re-verified.
- Verify-script selector errors (table class names, rail-hidden expectation, transparent-row expectation) corrected script-side; page was correct in each case (rail static width-100% ≤1024 matches live; first body row explicit white, even rows shaded).

## Known gaps
- Reuse images are stand-ins with small invented on-screen text/digits; `gdx-mkt.webp` carries third-party branding (pre-existing).
- Related-card images forced 16/10 (live mixed aspect shown 16:10 — deliberate, consistent with sibling guides).
- Examples/checklists footnote margin-top 24 is a clone value (live widget has no margin in page CSS).
- Sticky rail min-width 220 in clone (live 26% only).
- mkg-family note: the mkg clone's contents/examples/frameworks/services sections render white (its block sets no background) while this page's live equivalents are #F7F9FC and the etsg block sets it — check other guide clones only if Alif asks.
