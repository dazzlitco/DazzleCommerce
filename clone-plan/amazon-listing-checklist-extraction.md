# Amazon Listing Checklist — extraction note

Route: `app/resources/checklists/amazon-listing-checklist/page.tsx` (new)
Live: https://dazzlecommerce.com/resources/checklists/amazon-listing-checklist/
Control: plain live URL HTML (462,355 bytes) + WP REST (211,921 bytes), fetched 2026-12-10.
Built 2026-12-12. Page 10 of the authorized next-10 run; 131 of 177 when pushed. NOT pushed by builder.

## Method

- Copy built ONLY from extracted control text nodes (control-text.txt, 264 nodes,
  re-extracted and confirmed byte-identical before building).
- Layout proven from LiteSpeed CSS (css/20.css, the file containing the page
  element ids) + control DOM (tree.txt, structure.txt, cssproof.py).
- CSS prefix `.chkamz-*` verified FREE (0 in globals.css, 0 in tsx) before CSS
  work. New block inserted immediately before `/* Footer */`, mirroring the
  checklists index `.chkx-*` block where structure matches.
- FAQ copy from JSON-LD + accordion DOM (8 questions).

## Structure (9 sections)

1. Hero `#chkamz-hero` — #F7F9FC, padding 40/70. Breadcrumb Home › Resources ›
   Checklists › Amazon Listing Checklist (13.5px #6B7280). Two link pills
   (Checklist → /resources/checklists/, Marketplaces → /amazon-agency/; bg
   #EFF4FD, border #E6EBF3, radius 999, 12.5px 700 ls .4 #0A4ED4). H1 45px left
   (35/28 steps). Intro 19/1.7 #5D6675 max-width 800. Meta strip white card
   (border #E6EBF3, radius 16, padding 18/22, cells 22%, label 11.5px 800 ls 1.1
   #6B7280, value 15.5px 700 #1B2437). Buttons radius 12 padding 17/28 (primary
   #0B5BF4 no icon → #amz-data; outline + arrow → #chkamz-priority). Hero image
   radius 18 + centred caption 13px.
2. Before you start `#chkamz-before` — #F7F9FC 100/100. Centred pill eyebrow
   (fa-flag-checkered) + H2 44px centre + lead 17px centre. Row gap 48: left 52%
   (para 16.5/1.8, 5 green fa-circle-check items 16/1.6, note 15.5/1.75 #6B7280,
   NO heading above the list in served DOM — reproduced as-is), right 43% image
   radius 18 + caption (live gap 0).
3. The checklist `#chkamz-list` — white, padding 50/40. Row gap 56: sticky index
   col 26% (data-settings sticky top, offset 110, desktop only; white card border
   #E6EBF3 radius 18 padding 22; label 12px 800 ls 1.1 #0A4ED4; links 14/1.45
   #1B2437 with strong number #0A4ED4, li margin-bottom 11) + content col 66%
   with five blocks (padding 30/30, gap 16): eyebrow row (SECTION 0N 12px 800
   #0A4ED4 + "N checks" 12px 700 #6B7280), H2 28px left (25/22), intro 17/1.7
   #1B2437, image block (padding 12/8, gap 11, img radius 16, caption centred),
   check cards (white, border #E6EBF3, radius 12, padding 15/18, far fa-square
   icon 17px #0B5BF4 in 22px col, H3 16.5px 800 navy, body 14.5/1.6 #6B7280),
   callout (bg #EFF4FD, border-left 4px #0B5BF4, radius 4/16/16/4, padding
   24/28/24/26, label 12.5px 800 #0A4ED4, body 16.5/1.78 #1B2437).
   38 checks total (8+8+7+8+7). §01 callout STOP HERE IF; §02–05 WORTH KNOWING;
   §05 callout link → /blog/cut-amazon-acos-campaign-architecture/.
4. Common mistakes `#chkamz-mistakes` — white 100/100. Centred head
   (fa-triangle-exclamation), grid 3 gap 22, icon cards (padding 26/24/28,
   radius 22, solid #0B5BF4 tile radius 13 padding 13 pale icon 20px, H3 19px,
   body 15.5/1.7). Icons: fa-fire, fa-copy, fa-hand-sparkles. Closing line
   centred 15px #6B7280 (margin-top 24 family pattern; live widget has no
   margin rule in LiteSpeed CSS).
5. What to fix first `#chkamz-priority` — #F7F9FC 100/100. Centred head
   (fa-layer-group). Div-row table (wrapper padding 12/8 gap 11): header navy
   #091325 radius 14/14/0/0 padding 14/20, header cells 13.5px 700 ls .3 white
   (Finding left, Revenue impact/Effort centre), col widths 34/30/30, body rows
   padding 15/20 border #E6EBF3, finding 15px 700 #1B2437, impact/effort 15px
   centre #5D6675, body rows 2/4/6/8 shaded #F7F9FC, last row radius 0/0/14/14.
   Footnote centred 13px #6B7280.
6. Next steps `#chkamz-path` — white 100/100. Centred head (fa-forward), grid 4
   gap 20, step cards (padding 24/22/26, number pill 34px #EFF4FD 13px 800
   #0A4ED4, label 11.5px 800 ls 1.1 #6B7280, H3 18px linked, body 15/1.65,
   link 14.5px 700 #0A4ED4).
7. FAQ `#chkamz-faqs` — white 100/100. Centred head (fa-circle-question).
   FaqAccordion rotateIcon; list 70%/880px (806.4px @1440), 88% ≤1024, 100%
   ≤640; answers 16px/1.72 #5D6675 max-width 70ch (control widgets — brief's
   generic 15.5 corrected). Q7 link Marketplace management →
   /marketplace-management-marketing/; Q8 free eCommerce audit → /ecommerce-audit/.
8. Related resources `#chkamz-related` — white 100/100. Centred head
   (fa-forward), grid 3 gap 24, cards padding 18/18/24 radius 22, img radius 12,
   H4 label 12px 800 ls 1 #0B5BF4, H3 18px linked, body 14.5/1.6. "All guides"
   outline button + arrow → /guides/, centred, margin-top 30.
9. Final CTA — section padding 90/100, GRADIENT panel (element c41411c contains
   the CTA H2; linear-gradient(125deg,#0B5BF4,#0A44C4), radius 28, padding
   72/56) via standard .final-cta-blue inner-container pattern. H2 44px centre
   white, lead 17px #CFE0FE max-width 640, buttons gap 16 (white →
   /ecommerce-audit/ no icon; ghost + arrow → /amazon-agency/).

## Corrections (walkthrough / brief vs control)

- Walkthrough "all headings left-aligned, eyebrows plain small-caps" FALSE:
  Before/Mistakes/Priority/Next/FAQ/Related eyebrows are centred pill chips
  with icons; their H2s are 44px centre. Only hero H1 and checklist block H2s
  (28px) are left. Block eyebrows (SECTION 0N) are plain small-caps.
- Walkthrough "index is a section, not a sticky sidebar" FALSE: index col is
  sticky (data-settings sticky top, offset 110, desktop only), 26% + 66% row.
- Walkthrough "no visible checkboxes" FALSE: every check card has a far
  fa-square outline icon (38 in control).
- Walkthrough image filenames wrong on 5 (alts right): §01 mkt-figure (not
  catalogue-hero), §02 feed-hero (not product-hero), related dzph-vnmbc9szse /
  chk-seo-card / chk-cro-card (not *-og-default); intro acos-hero-1024x640
  (not 1024x668). Built from control DOM order.
- Both Amazon vs Walmart links → /guides/comparisons/amazon-vs-walmart-marketplace/
  (bare /comparisons/... 0×). "All guides" → /guides/ (not /resources/guides/).
- "desktop" stray FALSE: 0 outside data-settings; none added.
- CTA is a GRADIENT (parent correction 2026-12-12 re-proved by DOM containment:
  gradient element c41411c directly contains the CTA H2; earlier solid claim
  matched hero container 64a5dfb). Verified by computed backgroundImage.
- Brief generic FAQ answer size 15.5px corrected: control answer widgets are
  16px/1.72 on this page.
- Parent facts re-verified: title, meta desc, data1 "Less than a minute",
  0 real tables, rsaquo 3×, 17 unique hrefs, 10 images, FAQ 8, hero pills,
  meta strip, "You will need" heading 0× — all confirmed.

## Variant verdict

Walkthrough quoted sentences ≥40 chars vs control (entity-aware):
raw TOTAL 189, IN 112, OUT 77 (41%). OUT is dominated by walkthrough narration
fragments; copy-like OUT 28, of which ~24 are genuine variant copy (before lead/
para/note, §01–05 intros, several check bodies, §02/§04 callouts, all three
mistakes bodies, FAQ Q2 tail, CTA body) — wholesale-variant pattern, built from
control throughout. OUT but in REST: 0.

## Images (10, all reuses, 0 new — no upload needed)

Viewed each candidate against control alts before reusing:
1. mkt-hero → gdx-mkt.webp (warehouse team packing; has amazon/Flipkart
   branding — pre-existing known gap)
2. acos-hero → tpm-acos.webp (laptop analytics dashboard; invented figures)
3. mkt-figure → epp-feed.webp (workers checking/packing with clipboard)
4. feed-hero → resx-feed.webp (flat lay of products/packaging)
5. feed-figure → gdx-feed.webp (workspace laptop/camera/catalogue; invented
   "NORDLYS" branding — pre-existing)
6. acos-figure → trk-packing.webp (seller packing beside laptop)
7. amazon-agency-hero → amazon-hero.webp (boxes in delivery van)
8. dzph-vnmbc9szse → gdx-amazon.webp (warehouse boxes/pallets)
9. chk-seo-card → tba-checklist.webp (analytics sheets + laptop)
10. chk-cro-card → tcb-cro.webp (laptop checkout form; invented order text)

## Verification (verify.py, ~/.venvs/sbs/bin/python, localhost:4174)

Build exit 0. Copy 264/264, links 17/17 (empty diffs both ways), anchors 29,
check cards 38, images 10/10 naturalWidth after full scroll, FAQ 8/8 opened,
FAQ list 806.4px @1440 / 342px @390, H1 45px left (28 @390), section H2s 44px
centre (30 @390), block H2 28px left (22 @390), eyebrow pill bg/radius/colour,
hero 40/70 #F7F9FC, before/priority 100 #F7F9FC, list 50/40 white, mistakes/
path/faq/related white, index sticky top 110 (static @390), check card/callout/
table header+shading+cells/step num/card link/related label computed styles,
CTA gradient + radius 28 + padding 72/56 + white H2, CTA section 90/100,
overflow 0 @1440/@390, literal \u2014/\u2019 in built HTML 0, stray "desktop" 0,
checklists-index regression clean (H2 44, eyebrow pill, no chkamz classes).
No defects caught on first verify run; no fixes needed.

## Known gaps

- Reuse images are stand-ins with small invented on-screen text/digits/branding
  (gdx-mkt amazon/Flipkart, gdx-feed NORDLYS, dashboard figures, checkout text).
- FAQ questions render as <button><span> vs live H3; no aria-label (shared gap).
- Mistakes closing line margin-top 24px (family pattern); live widget carries
  no margin rule in LiteSpeed CSS.
- Before image caption sits directly under the image (live gap 0) — reproduced.
