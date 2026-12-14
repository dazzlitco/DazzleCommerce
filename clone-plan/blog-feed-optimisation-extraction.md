# Feed Optimisation for Google Shopping — extraction (171/177, run 5 page 10 LAST)

Route: app/blog/feed-optimisation-google-shopping/page.tsx, prefix .artfeed-* (grep-proved free, 0 hits; block immediately before /* Footer */, after .artacos-*).
Scope: NO <main>; scoped to data-elementor-type="wp-post" (elementor-500). scope.html 78,538 bytes; control-text.txt 159 nodes.
Control: live-feed.html plain served 350,807 bytes HTTP 200; live-rest.json (posts) 88,030 bytes. 0 real <table>. No FAQPage JSON-LD (Place/ProfessionalService/WebSite/ImageObject/BreadcrumbList/WebPage/Person/BlogPosting).
Metadata: title "Feed Optimisation: Google Shopping Biggest Lever", desc per control, canonical, OG article, twitter label1 "Written by" / data1 "Dazzle Commerce" (proved in served head, reproduced via metadata other, confirmed in built HTML).

## CSS proof (LiteSpeed, 29 files fetched to css/)
- elementor-500 rules live in css/c8a3ba792c6ffde7c1dd5f665e238e28.css.
- Declaration-multiset comparison vs acos post-495.css (ids normalised): feed 676 rules, acos 705; only-feed 1 (extra table row), only-acos 30 (acos second table/lists). Template identical, so .artacos-* block mirrored 1:1 renamed .artfeed-*.
- Sections proved by data-id: #feed-hero 9cbdb76 pale #F7F9FC 40/66 gap14; #feed-body 65a1ab4 58/46 (white, no bg rule — same as siblings); #feed-resources dc0a568 bg #FFF 84/84 gap40; #feed-author 5baf3dd pale #F7F9FC 70/70; #feed-related f649616 white 100/100; CTA gradient panel 51391ad (data-settings gradient, CSS linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%) r28, align centre gap18, contains CTA H2 — DOM containment proved, only gradient in scope); CTA section 18f3533 90/100 content1200. Responsive steps inherited from mirrored block (same declarations).
- Sticky TOC: data-settings {"sticky":"top","sticky_on":["desktop"],"sticky_offset":110} — proved; computed sticky/top110 in verify.
- Expert panel 34c4548 background-color:#091325 NAVY + pale strip; strip button "How our PPC programme works" → /ecommerce-ppc/, no icon.
- Icons by DOM position: go-deeper eyebrow e-fas-forward; services e-fas-bullseye / fas fa-diagram-project / e-fas-code; related eyebrow fa-signs-post; read-blog e-fas-arrow-right; CTA fa-calendar-days + e-fas-arrow-right. Rendered as FA equivalents.

## Structure (control nodes 159)
1. Hero #feed-hero pale 40/66: breadcrumb Home › Resources › Insights › PPC & Paid Media › span "Feed optimisation"; pill PPC & Paid Media → /category/ppc-paid-media/; H1 44 left; standfirst max780; meta row (brand mark 46, team/role, Updated 5 September 2026, Reading time 7 min read); hero image + caption centre13.
2. Body #feed-body white 58/46: TOC col 26% sticky top110 / article 66%; TOC "ON THIS PAGE" ol 6 #art- anchors (why-the-feed-outranks-the-bid, the-order-to-fix-things-in, titles-are-the-highest-leverage-field, the-attributes-people-skip, supplemental-feeds-and-where-they-help, measuring-feed-work — walkthrough #feed-over-bid etc WRONG); intro 2 paras; callout KEY TAKEAWAY.
3. #art-why-the-feed-outranks-the-bid: H2 30 left; 2 paras.
4. #art-the-order-to-fix-things-in: intro; div table Priority|Field or issue|What good looks like, head navy, 7 body rows shading W/#F7F9FC alternating ending W; closing para.
5. #art-titles-are-the-highest-leverage-field: intro; numbered badge list 5, bold lead-in + rest; figure image (NO caption in control); closing para.
6. #art-the-attributes-people-skip: ul pad-left22 li mb10, 5 bold lead-ins + " — " rest (no intro para); stat cards 3 (70 chars / Under 2% / Custom labels) + centred footnote.
7. #art-supplemental-feeds-and-where-they-help: intro; numbered 3 plain (no bold lead-ins); expert navy panel (EXPERT VIEW, curly-quoted quote, <strong>Dazzle Commerce</strong> · Paid media team); strip pale + outline button "How our PPC programme works" → /ecommerce-ppc/ (no icon).
8. #art-measuring-feed-work: intro; ul 3 bold lead-ins; callout THE NUMBER TO CHECK FIRST.
9. Go deeper #feed-resources WHITE 84/84: eyebrow pill forward + "Go deeper", H2 44 centre, lead; grid3 service cards (eCommerce PPC & Paid Media / eCommerce Management / eCommerce Development), title+Read more both link (6 anchors).
10. Author #feed-author pale 70/70: white card, brand mark 96, WRITTEN BY, H2 24, role, bio, pills eCommerce PPC / Case studies / Talk to us.
11. Related #feed-related white 100/100: eyebrow signs-post "Keep reading", H2 44 centre, lead; grid3 cards (Marketplaces acos / AI Search ai / Conversion pdp), hrefs ABSOLUTE in control kept verbatim — register slugs cut-amazon-acos-campaign-architecture + get-products-cited-by-ai-assistants + nine-product-page-elements-that-move-conversion (walkthrough slugs WRONG); outline button arrow-right "Read the blog" → /blog/ centred below (walkthrough heading-row/button-right claim rejected).
12. Final CTA section 90/100 white: gradient panel proved (above), H2 44 white centre, lead max640, white button calendar-days "Request a feed audit" → /ecommerce-audit/ (proved in control, not /contact/), ghost arrow-right "How our PPC works" → /ecommerce-ppc/. Page-scoped panel (not .final-cta-blue).

## Links (scoped, DOM order): 27 anchors, 19 unique
/, /resources/, /blog/×2, /category/ppc-paid-media/×2, 6×#art-…, /ecommerce-ppc/×5 (strip, service title+more, author pill, CTA ghost), /ecommerce-management/×2, /ecommerce-development/×2, /case-studies/, /contact/, 3 absolute related, /ecommerce-audit/. Verify asserts exact ordered list.

## Images: 7 slots (14 img tags incl. lazy placeholders), 0 NEW + 7 reuse, all viewed
- hero tvv-flatlay.webp (flat lay laptop/phone/earbuds/tablet packaging on white) for feed-hero alt "Flat lay of consumer products and packaging representing an eCommerce product catalogue".
- figure gdx-feed.webp (workspace: laptop, camera, catalogue sheets, product bottles) for feed-figure alt "Workspace with a laptop, camera and product materials used to prepare catalogue data" (invented brand text in stand-in).
- brand mark ×2 (meta 46, author 96) alt "Dazzle Commerce brand mark": live dazzle_commerce_icon_site_1.svg → repo /images/logo.svg crop (same as siblings).
- related: tli-acos.webp / blog-ai.webp (hand holding smartphone AI assistant product cards) / gdx-pdp.webp (shopper comparing product details on laptop).

## Corrections vs brief/walkthrough
- TOC anchors #art- prefixed in control; walkthrough #feed-over-bid etc rejected.
- Related heads centred, read-blog button centred below; walkthrough left/button-right claims rejected.
- Related hrefs absolute with register slugs; walkthrough slugs rejected.
- CTA primary → /ecommerce-audit/ confirmed in control (walkthrough correct here); gradient confirmed by DOM containment + LiteSpeed, not assumed.
- Figure image present in titles block with no caption (not in brief structure; control wins).
- Parent facts all confirmed (title/desc/label1/data1, H1/H2 sequence, no FAQ, 0 tables).
- Walkthrough paraphrased: verdict fragments ≥25 chars: 13 frags, raw IN 6/OUT 7, clean entity-aware IN 6/OUT 7, OUT-in-REST 0 — OUT are structure-summary paraphrase artefacts, no wholesale-variant verdict drawable; counts unchanged.
- One verify-script defect caught/fixed (route replace hit expected-hrefs list); no page build defects.

## Verification
npm run build exit 0. verify.py ALL PASS: copy 159/159 scoped nodes, links 27/27 exact order, TOC6/stats3/table8 rows/numbered8 (5+3)/service3/related3/callouts2/images7, naturalWidth>0 all after slow scroll, title, H1 44 left, hero pale 40/66, body 58/46 white, TOC sticky/110 computed, block H2 30 left, body 17.5, callout label blue 12.5, table head navy + shading W/P×3+W, badge colours, expert navy, eyebrow pill, deeper 84 white/author 70 pale/related 100 white, CTA gradient computed + r28 + H2 white44 centre + section 90/100, breadcrumb, overflow 0 @1440/@390, H1 29 @390, ACoS post regression H1 ok + no artfeed classes. Literal \u2014/\u2019 in built HTML: 0. label1/data1 present in built head.

## Known gaps
- Reuse images are matching stand-ins with invented on-screen text/digits, not pixel-identical (figure stand-in carries invented brand text); brand mark is logo.svg icon crop, not live icon file; related thumb aspect 3/2 crop; FA icons vs live e-fas SVGs; container side padding 20 (live) vs family 24; article block internal gap 16 approximated (live gap0 + p margins, inherited); service icon tile 46px box inferred from framed style.
- NOT PUSHED. No STATUS/REGISTER/MEMORY/Header/Footer edits. Parent: code + records push (171/177, run 5 complete); no image upload needed.
