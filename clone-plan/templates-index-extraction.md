# Templates index — extraction note (148/177, run 3 page 7)

Route: `app/resources/templates/page.tsx` · CSS `.tplx-*` (verified free, 0 hits before build; block immediately before `/* Footer */`)
Control: `live-templates.html` (415,221 bytes, post 1984) + `live-rest.json`; LiteSpeed post CSS extracted to `post-css.txt`, inline CSS to `inline-css.txt`.

## Structure (proved in LiteSpeed + control DOM)
1. Hero `#tpl-hero` — pale #F7F9FC 40/76, two columns (text 50% / image 44%), breadcrumb Home › Resources › Templates, ONE plain pill "Template library" (not a link), H1 45px left, intro, 3 green checks, buttons Keyword research template → keyword template + All resources → /resources/, hero image (aspect 4/3 inline) + caption.
2. Standard `#tpl-standard` — white (no live bg rule; explicit #fff), 100/100, centred pill/H2 44/lead, image 43% left (4/3) + caption / text 52% right (guides link, 5 green checks, closing).
3. Library `#tpl-library` — pale, 100/100, centred pill/H2/lead, 15 image cards 3 cols gap 24, padding 18/18/26, format badge pill (12.5px/800 #0A4ED4 on #EFF4FD), linked H3 19px, body, 3 BLUE checks, "Open the template →"; footer line Tell us which → /contact/. Card images aspect 16/10 (inline CSS, 15 ids).
4. Rules `#tpl-why` — white, 100/100, centred pill/H2/lead, 4 icon cards 4 cols gap 26, padding 30/26, solid blue tiles (#0B5BF4 bg, #EFF4FD icon, radius 13, padding 13, 20px — `elementor-view-framed`), 4 blue checks each; closing line.
5. Fit `#tpl-path` — pale, 100/100, centred pill/H2/lead, 4 step cards 4 cols gap 20, padding 24/22/26, num pill + label 11.5px ls1.1, linked H3, arrow link.
6. Services `#tpl-services` — pale, 84/84, centred pill/H2/lead, 3 service cards 3 cols gap 24, padding 32, solid blue tiles, bare slugs.
7. FAQ `#tpl-faqs` — white, 100/100, pill Questions + H2 + lead, 8 Qs from JSON-LD + DOM; only Q6 answer links (contact page → /contact/). Width 70%/880 (806.4 @1440, 342 @390), answers 15.5px/1.72 (inline !important).
8. Final CTA — white section 90/100, gradient panel (element 731633e contains CTA H2; linear-gradient 125deg #0B5BF4→#0A44C4, radius 28, pad 72/56), H2 44 white centre, lead #CFE0FE, buttons Get your free eCommerce audit → /ecommerce-audit/ + Talk to our team → /contact/ (DOM position; /contact/ 3× in main).

Ticks proved: 2 green icon-lists (hero + standard, #0D9668), all others blue (#0B5BF4).

## Counts (verify.py PASS, build exit 0)
- Copy 222/222 entity-aware (223 nodes incl. `<main>` artefact)
- Links 25/25 unique, 53/53 total anchors exact vs control `<main>`; 0 external
- Images 17/17 slots loaded (16 unique; tpl-howto slot reused twice as on live), 0 new
- FAQ 8/8 opened; library cards 15, rules 4, fit 4, services 3
- Overflow 0 @1440/@390; literal \u2014/\u2019 0 in built HTML; Conversion Rate regression clean (CTA gradient, 0 tplx classes)

## Images (all viewed reuses, alts verbatim)
tli-templates (hero), tli-stats (standard + Email card), chkx-howto (Keyword), tlm-dashboard (KPI), chkpdp-template (Product Description), ecommerce-audit-hero (Audit), gdx-shopseo (Product Page Brief), cmp-strategy (Content Calendar), ecommerce-seo-hero (PPC), ecommerce-audit-ux (CRO), tvv-warehouse (Marketplace), how-we-work-report (Competitor), international-ecommerce-expansion-hero (International), resx-feed (Google Shopping), ecommerce-marketing-hero (Marketing Plan), ecommerce-audit-seo (SEO Audit).

## Variant verdict
Walkthrough paraphrased: 7 quoted fragments ≥40 chars, 4 IN / 3 OUT entity-aware, 0 OUT in REST; OUT fragments are summary narration, no wholesale verdict drawable, counts unchanged. Direct variant evidence corrected from control: card 6 href (/ecommerce-content-calendar/ not -template), services bare slugs (not /services/*), library intro + CTA lead wording, rules cards white (not pale), library/rules ticks blue (not green).

## Corrections to brief
None to parent facts (all confirmed: title/meta/data1, FAQ 8, 25 hrefs, 16 unique images/17 slots, CTA gradient, /contact/ 3×). Total anchors 53 by DOM count.

## Known gaps
- Reuse stand-in images (Product Page Brief shows merchant at laptop/shelves, not photographing; PPC card dashboard not overhead; standard/Email charts without laptop keyboard).
- FAQ `<button>` vs live H3, no aria-label (family gap).
- FA icons approximating live custom SVGs; closing-line margin 24px family pattern; white sections explicit #fff where live has no bg rule.
