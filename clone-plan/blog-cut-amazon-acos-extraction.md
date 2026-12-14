# Cut Amazon ACoS Campaign Architecture — extraction (170/177, run 5 page 9)

Route: app/blog/cut-amazon-acos-campaign-architecture/page.tsx, prefix .artacos-* (grep-proved free, 0 hits; block immediately before /* Footer */, after .artcat-*).
Scope: NO <main>; scoped to data-elementor-type="wp-post" (elementor-495). scope.html 82,848 bytes; control-text.txt 159 nodes.
Control: live-acos.html plain served 354,986 bytes HTTP 200; live-rest.json (posts) 92,916 bytes. 0 real <table>. No FAQPage JSON-LD (Place/ProfessionalService/WebSite/ImageObject/BreadcrumbList/WebPage/Person/BlogPosting).
Metadata: title "How to Cut Amazon ACoS Without Losing Volume", desc per control, canonical, OG article, twitter label1 "Written by" / data1 "Dazzle Commerce" (proved in served head, reproduced via metadata other, confirmed in built HTML).

## CSS proof (LiteSpeed, 29 files fetched to css/)
- elementor-495 rules live in css/4fc3ce4203fe9fabab6ec5c353c70525.css (139,659 bytes).
- Declaration-multiset comparison vs cat post-497.css (ids normalised): acos 705 rules, cat 752; only-acos 5 (extra numbered row: 9 vs 8), only-cat 52 (cat's larger tables/lists). Template identical, so .artcat-* block mirrored 1:1 renamed .artacos-*.
- Sections proved by data-id: #acos-hero 549e05a pale #F7F9FC 40/66 gap14 content1200; #acos-body 70ede24 58/46 (white, no bg rule — same as siblings); #acos-resources 164c368 bg #FFF 84/84 gap40; #acos-author f7e2c9f pale #F7F9FC 70/70; #acos-related 4c252a7 white 100/100; CTA gradient panel 7fa7066 (data-settings gradient, CSS linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%) r28, align centre gap18, contains CTA H2 — DOM containment proved, only gradient in scope); CTA section 90/100 inherited. Responsive steps inherited from mirrored block (same declarations).
- Sticky TOC: data-settings {"sticky":"top","sticky_on":["desktop"],"sticky_offset":110} — proved; computed sticky/top110 in verify.
- Expert panel 38965fd background-color:#091325 NAVY (walkthrough pale-callout claim WRONG — same navy panel + pale strip as cart/cat; strip button "How we run Amazon accounts" → /amazon-agency/, no icon).
- Icons by DOM position: go-deeper eyebrow e-fas-forward; services e-fas-box-open / e-fas-bullseye / e-fas-store; related eyebrow fa-signs-post; read-blog e-fas-arrow-right; CTA fa-calendar-days + e-fas-arrow-right. Rendered as FA equivalents.

## Structure (control nodes 159)
1. Hero #acos-hero pale 40/66: breadcrumb Home › Resources › Insights › Marketplaces › span "Cutting Amazon ACoS"; pill Marketplaces → /category/marketplaces/; H1 44 left; standfirst max780; meta row (brand mark 46, team/role, Updated 5 September 2026, Reading time 8 min read); hero image + caption centre13.
2. Body #acos-body white 58/46: TOC col 26% sticky top110 / article 66%; TOC "ON THIS PAGE" ol 6 #art- anchors (what-acos-measures-and-what-it-hides, the-number-you-should-actually-manage-to, a-campaign-architecture-that-separates-the-jobs, segmentation-rules-that-do-the-work, bidding-and-budget-rules, sequencing-the-first-thirty-days — walkthrough #what-acos-hides WRONG); intro 2 paras; callout KEY TAKEAWAY.
3. #art-what-acos-measures-and-what-it-hides: H2 30 left; 2 paras; div table Metric|What it tells you|What it leaves out, head navy, 3 body rows shading W/#F7F9FC/W; closing para.
4. #art-the-number-you-should-actually-manage-to: intro; stat cards 3 (Margin % / Below / Above, no footnote); 2 paras.
5. #art-a-campaign-architecture-that-separates-the-jobs: intro; numbered badge list 5, bold lead-in + " — " rest; figure image + caption.
6. #art-segmentation-rules-that-do-the-work: ul pad-left22 li mb10, 5 bold lead-ins (no intro para).
7. #art-bidding-and-budget-rules: numbered 4 plain (no bold lead-ins); expert navy panel (EXPERT VIEW, curly-quoted quote, <strong>Dazzle Commerce</strong> · Marketplace team); strip pale + outline button "How we run Amazon accounts" → /amazon-agency/ (no icon).
8. #art-sequencing-the-first-thirty-days: intro; div table Week|What you do|What you should see, 4 body rows shading W/#F7F9FC/W/#F7F9FC; para; callout ONE RULE FOR THE RESTRUCTURE.
9. Go deeper #acos-resources WHITE 84/84: eyebrow pill forward + "Go deeper", H2 44 centre (walkthrough left claim rejected — same centred head as siblings), lead; grid3 service cards (Amazon Account Management / eCommerce PPC & Paid Media / Marketplace Management), title+Read more both link (6 anchors).
10. Author #acos-author pale 70/70: white card, brand mark 96, WRITTEN BY, H2 24, role, bio, pills Amazon accounts / Case studies / Talk to us.
11. Related #acos-related white 100/100: eyebrow signs-post "Keep reading", H2 44 centre, lead; grid3 cards (Marketplaces mkt / PPC & Paid Media feed / Operations roas), hrefs ABSOLUTE in control kept verbatim — register slugs marketplace-expansion-checklist + why-roas-reports-hide-margin-problems (walkthrough launching-on-walmart-ebay-etsy-checklist / agency-roas-report-margin-problem WRONG); outline button arrow-right "Read the blog" → /blog/ centred below (walkthrough heading-row/button-right claim rejected).
12. Final CTA section 90/100 white: gradient panel proved (above), H2 44 white centre, lead max640, white button calendar-days "Request an account review" → /contact/, ghost arrow-right "How we run Amazon" → /amazon-agency/. Page-scoped panel (not .final-cta-blue).

## Links (scoped, DOM order): 27 anchors, 18 unique
/, /resources/, /blog/×2, /category/marketplaces/×2, 6×#art-…, /amazon-agency/×6 (strip, service title+more, author pill, CTA ghost), /ecommerce-ppc/×2, /marketplace-management-marketing/×2, /case-studies/, /contact/×2, 3 absolute related. Verify asserts exact ordered list.

## Images: 7 slots (14 img tags incl. lazy placeholders), 0 NEW + 7 reuse, all viewed
- hero tli-acos.webp (laptop advertising analytics dashboard, dark) for acos-hero alt "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS".
- figure trk-packing.webp (overhead seller packing boxes beside laptop) for acos-figure alt "Seller packing marketplace orders beside a laptop showing account performance" (screen dark in stand-in).
- brand mark ×2 (meta 46, author 96) alt "Dazzle Commerce brand mark": live dazzle_commerce_icon_site_1.svg → repo /images/logo.svg crop (same as cart/cat).
- related: tvv-warehouse.webp (warehouse worker with parcels) / tvv-flatlay.webp (flat lay products + packaging) / tbr-roas.webp (hand, calculator, margin charts).

## Corrections vs brief/walkthrough
- TOC anchors #art- prefixed in control; walkthrough #what-acos-hides rejected.
- Expert VIEW is navy panel + strip, not pale callout.
- Go-deeper/related heads centred, read-blog button centred below; walkthrough left/button-right claims rejected.
- Related hrefs absolute with register slugs; walkthrough slugs rejected.
- CTA gradient confirmed by DOM containment + LiteSpeed, not assumed.
- Parent facts all confirmed (title/desc/label1/data1, H1/H2 sequence, no FAQ, 0 tables).
- Walkthrough paraphrased: verdict fragments ≥25 chars: 13 frags, raw IN 2/OUT 11, clean entity-aware IN 2/OUT 11, OUT-in-REST 0 — OUT are structure-summary paraphrase artefacts, no wholesale-variant verdict drawable; counts unchanged.
- No build defects; verify clean first run.

## Verification
npm run build exit 0. verify.py ALL PASS: copy 159/159 scoped nodes, links 27/27 exact order, TOC6/stats3/tables9 rows (4+5)/numbered9 (5+4)/service3/related3/callouts2/images7, naturalWidth>0 all after slow scroll, title, H1 44 left, hero pale 40/66, body 58/46 white, TOC sticky/110 computed, block H2 30 left, body 17.5, callout label blue 12.5, table heads navy + shading W/P/W + W/P/W/P, badge colours, expert navy, eyebrow pill, deeper 84 white/author 70 pale/related 100 white, CTA gradient computed + r28 + H2 white44 centre + section 90/100, breadcrumb, overflow 0 @1440/@390, H1 29 @390, category post regression H1 ok + no artacos classes. Literal \u2014/\u2019 in built HTML: 0. label1/data1 present in built head.

## Known gaps
- Reuse images are matching stand-ins with invented on-screen text/digits, not pixel-identical (figure laptop screen dark vs alt; warehouse single worker vs "team"); brand mark is logo.svg icon crop, not live icon file; related thumb aspect 3/2 crop; FA icons vs live e-fas SVGs; container side padding 20 (live) vs family 24; article block internal gap 16 approximated (live gap0 + p margins, inherited); service icon tile 46px box inferred from framed style.
- NOT PUSHED. No STATUS/REGISTER/MEMORY/Header/Footer edits. Parent: code + records push (170/177); no image upload needed.
