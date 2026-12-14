# Nine Product Page Elements That Move Conversion — extraction (174/177, final-6 page 3)

Route: app/blog/nine-product-page-elements-that-move-conversion/page.tsx, prefix .artnine-* (grep-proved free, 0 hits; block immediately before /* Footer */, after .artmkt-*).
Scope: NO <main>; scoped to data-elementor-type="wp-post" (elementor-496). scope.html 80,887 bytes; control-text.txt 165 nodes.
Control: live-nine.html plain served 353,129 bytes HTTP 200; live-rest.json (posts) 90,584 bytes. 0 real <table>. No FAQPage JSON-LD (Place/ProfessionalService/WebSite/ImageObject/BreadcrumbList/WebPage/Person/BlogPosting).
Metadata: title "Nine Product Page Elements That Move Conversion", desc per control, canonical, OG article, twitter label1 "Written by" / data1 "Dazzle Commerce" (proved in served head, reproduced via metadata other, confirmed in built HTML).

## CSS proof (LiteSpeed, 29 files fetched to css/)
- elementor-496 rules live in css/1677bfdd35ec7955974338d60e603983.css.
- Normalised rule-set comparison vs Marketplace post-502 (element ids normalised): nine 672 rules, mkt 749; only-nine 30 (extra numbered badge rows 13 vs 10 + body-text rows), only-mkt 107 (second table etc). Same declarations/template, so .artmkt-* block mirrored 1:1 renamed .artnine-*.
- Sections proved by data-id: #pdp-hero ed929e0 pale #F7F9FC 40/66 gap14; #pdp-body 075804b 58/46 (white, no bg rule — same as siblings); #pdp-resources cf26747 bg #FFF 84/84 gap40; #pdp-author fda51ad pale #F7F9FC 70/70; #pdp-related 16a3f5c white 100/100; CTA gradient panel 82a74d0 (data-settings gradient, CSS linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%) r28, align centre, contains CTA H2 — DOM containment proved, only gradient in scope); CTA section 2f88e35 90/100. Responsive steps inherited from mirrored block (same declarations).
- Sticky TOC: container 549be13 data-settings {"sticky":"top","sticky_on":["desktop"],"sticky_offset":110}, width 26% — proved; computed sticky/top110 in verify.
- Expert panel f3cf966 background-color:#091325 NAVY + pale strip 99aec6d #F7F9FC; strip button "How our CRO programme works" → /conversion-rate-optimization/, no icon.
- Table rows proved by data-id bg: head f745cb7 #091325 navy; body 82d3d1b #FFF / 8dfbf9b #F7F9FC / 3c2ffd3 #FFF / 98b7fcb #F7F9FC (W/P/W/P).
- Icons by DOM position: go-deeper eyebrow e-fas-forward; services e-fas-chart-line / e-fas-camera / e-fas-code; related eyebrow fa-signs-post; read-blog e-fas-arrow-right; CTA fa-calendar-days + e-fas-arrow-right. Rendered as FA equivalents.

## Structure (control nodes 165)
1. Hero #pdp-hero pale 40/66, LEFT-aligned: breadcrumb Home › Resources › Insights › Conversion Optimization › span "Product page elements"; pill Conversion Optimization → /category/cro/; H1 44 left; standfirst; meta row (brand mark 46, team/role, Updated 5 September 2026, Reading time 8 min read); hero image + caption centre13.
2. Body #pdp-body white 58/46: TOC col 26% sticky top110 / article 66%; TOC "ON THIS PAGE" ol 6 #art- anchors (the-test-for-whether-an-element-belongs-on-the-list, the-nine-that-move-conversion, the-four-that-rarely-do, above-the-fold-is-a-budget-not-a-location, sequencing-the-work, measuring-it-honestly — walkthrough #the-test etc WRONG); intro 2 paras (no inline links); callout KEY TAKEAWAY.
3. #art-the-test…: H2 30 left; lead; ul bullets 3, bold question lead-ins + rest.
4. #art-the-nine…: lead; numbered badge list 9, bold lead-ins; stat cards 3 (Top 20 / 1 objection / Mid-range) + centred footnote.
5. #art-the-four…: numbered 4 bold lead-ins; closing para.
6. #art-above-the-fold…: 2 paras; figure image + caption.
7. #art-sequencing-the-work: div table Priority|What to change|Typical effort, head navy, 4 body rows shading W/#F7F9FC/W/#F7F9FC; footnote para; expert navy panel (EXPERT VIEW, curly-quoted quote, <strong>Dazzle Commerce</strong> · Conversion team); strip pale + outline button "How our CRO programme works" → /conversion-rate-optimization/ (no icon).
8. #art-measuring-it-honestly: lead; ul bullets 3 bold lead-ins; callout THE ONE NUMBER TO PAIR IT WITH.
9. Go deeper #pdp-resources WHITE 84/84: eyebrow pill forward + "Go deeper", H2 44 centre, lead; grid3 service cards (Conversion Rate Optimisation → /conversion-rate-optimization/ / Creative & Content → /ecommerce-creative-content/ with inline "Product photography" → /ecommerce-product-photography/ in copy (walkthrough /product-photography/ WRONG) / eCommerce Development → /ecommerce-development/), title+Read more both link.
10. Author #pdp-author pale 70/70: white card, brand mark 96, WRITTEN BY, H2 24, role, bio ("The list below…" anomaly kept verbatim), pills Conversion optimisation → /conversion-rate-optimization/ / Case studies / Talk to us.
11. Related #pdp-related white 100/100: eyebrow signs-post "Keep reading", H2 44 centre, lead; grid3 cards (Operations growth assessment / Retention abandoned cart / eCommerce SEO category pages), hrefs ABSOLUTE in control kept verbatim — register slugs ecommerce-growth-assessment (root, not /blog/ — walkthrough WRONG) + abandoned-cart-flow-structure + category-pages-are-undervalued-in-ecommerce-seo (walkthrough slug WRONG); outline button arrow-right "Read the blog" → /blog/ centred below.
12. Final CTA section 90/100 white: gradient panel proved (above), H2 44 white centre, lead max640, white button calendar-days "Request a page review" → /contact/, ghost arrow-right "How our CRO works" → /conversion-rate-optimization/. Page-scoped panel (not .final-cta-blue).

## Links (scoped, DOM order): 28 anchors, 19 unique
/, /resources/, /blog/×2, /category/cro/×2, 6×#art-…, /conversion-rate-optimization/×5 (strip, service title+more, author pill, CTA ghost), /ecommerce-creative-content/×2 (title+more), /ecommerce-product-photography/ (inline), /ecommerce-development/×2, /case-studies/, /contact/×2 (author pill, CTA primary), 3 absolute related. Verify asserts exact ordered list.

## Images: 7 slots (14 img tags incl. lazy placeholders), 1 NEW + 6 reuse, all viewed
- hero gdx-pdp.webp (shopper comparing headphone product details on laptop — exact scene, viewed) for pdp-hero alt "Shopper comparing product details on a laptop while browsing an online store".
- figure NEW artnine-figure.webp (generated + viewed: customer reviewing product page on laptop beside two delivered parcels, one open, no brand text) for pdp-figure alt "Customer reviewing a product page on a laptop next to delivered parcels". Repo candidate ind-cross-parcel.webp rejected (customs label close-up, no laptop). Dead media-generation sidecar deleted. NEEDS GitHub upload.
- brand mark ×2 (meta 46, author 96) alt "Dazzle Commerce brand mark": live dazzle_commerce_icon_site_1.svg → repo /images/logo.svg crop (same as siblings).
- related: ecommerce-audit-hero.webp / tvd-checkout.webp / artcat-hero.webp (all exact-alt scenes from sibling posts).

## Corrections vs brief/walkthrough
- TOC anchors #art- prefixed in control; walkthrough #the-test etc rejected.
- Related hrefs absolute with register slugs; walkthrough /blog/ecommerce-growth-assessment/ + /blog/category-pages-undervalued-asset-ecommerce-seo/ rejected.
- Service inline link /ecommerce-product-photography/; walkthrough /product-photography/ rejected.
- CTA gradient confirmed by DOM containment + LiteSpeed, not assumed. CTA destinations /contact/ + /conversion-rate-optimization/ confirmed in control.
- Parent facts all confirmed (title/desc/label1/data1, H1/H2 sequence, no FAQ, 0 tables).
- Walkthrough paraphrased: verdict fragments ≥25 chars: 11 frags, raw IN 3/OUT 8, clean entity-aware IN 3/OUT 8, OUT-in-REST 0 — OUT are structure-summary paraphrase artefacts, no wholesale-variant verdict drawable; counts unchanged.
- No build defects; verify clean first run.

## Verification
npm run build exit 0. verify.py ALL PASS: copy 165/165 scoped nodes, links 28/28 exact order, TOC6/stats3/table5 rows/numbered13 (9+4)/service3/related3/callouts2/images7, naturalWidth>0 all after slow scroll, title, H1 44 left, hero pale 40/66, body 58/46 white, TOC sticky/110 computed, block H2 30 left, body 17.5, callout label blue 12.5, table head navy + shading W/P/W/P, badge colours, expert navy, eyebrow pill, deeper 84 white/author 70 pale/related 100 white, CTA gradient computed + r28 + H2 white44 centre + section 90/100, breadcrumb, overflow 0 @1440/@390, H1 29 @390, Marketplace post regression H1 ok + no artnine classes. Literal \u2014/\u2019 in built HTML: 0. label1/data1 present in built head.

## Known gaps
- New/reuse images are matching stand-ins, not pixel-identical (hero carries invented on-screen brand text/digits; figure price digits invented); brand mark is logo.svg icon crop, not live icon file; related thumb aspect 3/2 crop; FA icons vs live e-fas SVGs; container side padding 20 (live) vs family 24; article block internal gap 16 approximated (live gap0 + p margins, inherited); service icon tile 46px box inferred from framed style.
- NOT PUSHED. No STATUS/REGISTER/MEMORY/Header/Footer edits. Parent: upload artnine-figure.webp, then code + records push (174/177).
