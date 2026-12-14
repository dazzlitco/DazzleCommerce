# Category Pages Are Undervalued in eCommerce SEO — extraction (169/177, run 5 page 8)

Route: app/blog/category-pages-are-undervalued-in-ecommerce-seo/page.tsx, prefix .artcat-* (grep-proved free, 0 hits; block immediately before /* Footer */, after .artcart-*).
Scope: NO <main>; scoped to data-elementor-type="wp-post" (elementor-497). scope.html 85,434 bytes; control-text.txt 170 nodes.
Control: live-cat.html plain served 357,789 bytes HTTP 200; live-rest.json (posts) 96,195 bytes. 0 real <table>. No FAQPage JSON-LD (Place/ProfessionalService/WebSite/ImageObject/BreadcrumbList/WebPage/Person/BlogPosting).
Metadata: title "Category Pages: eCommerce SEO Most Undervalued Asset", desc per control, canonical, OG article, twitter label1 "Written by" / data1 "Dazzle Commerce" (proved in served head, reproduced via metadata other, confirmed in built HTML).

## CSS proof (LiteSpeed, 29 files fetched to css/)
- elementor-497 rules live in css/7c7a45f03ee7c49747402b3f8abecd95.css (147,958 bytes).
- Declaration-multiset comparison vs cart post-499.css (ids normalised): cat 752 rules, cart 622; only-cart 0 — cart rule set is a strict subset; extra 130 cat rules are the second div table + extra list rows (same declarations repeated). Template identical, so .artcart-* block mirrored 1:1 renamed .artcat-*.
- Sections proved by data-id: #cat-hero d548c59 pale #F7F9FC 40/66 gap14 content1200; #cat-body 8aedbf0 white 58/46; #cat-resources b3e2a8b bg #FFF 84/84 gap40 (walkthrough "pale" WRONG — white, same as cart); #cat-author bf38b78 pale #F7F9FC 70/70; #cat-related faa931c white 100/100; CTA outer 9a5cc73 90/100, panel c5d9dba data-settings gradient, CSS linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%) r28 pad72/56 align centre gap18, contains CTA H2 (DOM containment proved; only gradient in scope). Responsive steps 72/56 inherited from mirrored block (same declarations in cat CSS).
- Sticky TOC: data-settings e2dbfb8 {"sticky":"top","sticky_on":["desktop"],"sticky_offset":110} — proved; computed sticky/top110 in verify.
- Icons by DOM position: go-deeper eyebrow e-fas-forward; services fa-magnifying-glass / e-fas-pen-nib / e-fas-code; related eyebrow fa-signs-post; read-blog e-fas-arrow-right; CTA fa-calendar-days + e-fas-arrow-right. Rendered as FA equivalents (fa-forward, fa-magnifying-glass, fa-pen-nib, fa-code, fa-signs-post, fa-arrow-right, fa-calendar-days).

## Structure (control nodes 170)
1. Hero #cat-hero pale 40/66: breadcrumb Home › Resources › Insights › eCommerce SEO › span "Category page SEO"; pill eCommerce SEO → /category/ecommerce-seo/; H1 44 left; standfirst max780 (control wording incl. curly “women’s waterproof running shoes”); meta row (brand mark 46, team/role, Updated 5 September 2026, Reading time 7 min read); hero image + caption centre13.
2. Body #cat-body white 58/46: TOC col 26% sticky top110 / article 66%; TOC "ON THIS PAGE" ol 6 #art- anchors (why-category-pages-carry-the-demand, what-is-missing-from-most-category-pages, faceted-navigation-which-combinations-deserve-a-page, writing-category-copy-people-actually-read, internal-linking-is-the-half-nobody-does, measuring-the-work-honestly); intro 2 paras; callout KEY TAKEAWAY.
3. #art-why-category-pages-carry-the-demand: H2 30 left; intro; div table Query type|Example|The page that should rank, head navy, 5 body rows shading W/#F7F9FC/W/#F7F9FC/W; closing para.
4. #art-what-is-missing-from-most-category-pages: intro; numbered badge list 5 bold lead-ins (badge numbers are separate control nodes); figure image + caption.
5. #art-faceted-navigation-which-combinations-deserve-a-page: para; div table Combination|Index it?|Why, 5 body rows same shading; closing para.
6. #art-writing-category-copy-people-actually-read: para; ul pad-left22 li mb10, 4 bold lead-ins.
7. #art-internal-linking-is-the-half-nobody-does: para; numbered 3; stat cards 3 (1 level up / 3 tests / Sideways) + footnote centre13; expert navy panel (EXPERT VIEW, curly-quoted quote, <strong>Dazzle Commerce</strong> · Organic search team); strip pale + outline button "How our SEO programme works" → /ecommerce-seo/ (no icon).
8. #art-measuring-the-work-honestly: intro; ul 3 bold lead-ins; callout A FIVE-MINUTE VERSION OF THIS ARTICLE.
9. Go deeper #cat-resources WHITE 84/84: eyebrow pill forward + "Go deeper", H2 44 centre, lead; grid3 service cards (eCommerce SEO / Creative & Content / eCommerce Development), title+Read more both link (6 anchors).
10. Author #cat-author pale 70/70: white card, brand mark 96, WRITTEN BY, H2 24, role, bio, pills eCommerce SEO / Case studies / Talk to us.
11. Related #cat-related white 100/100: eyebrow signs-post "Keep reading", H2 44, lead; grid3 cards (Conversion pdp / AI Search ai / Operations audit), hrefs ABSOLUTE in control kept verbatim; outline button arrow-right "Read the blog" → /blog/.
12. Final CTA section 90/100 white: gradient panel proved (above), H2 44 white centre, lead max640, white button calendar-days "Request an SEO review" → /contact/, ghost arrow-right "How our SEO works" → /ecommerce-seo/. Page-scoped panel (not .final-cta-blue).

## Links (scoped, DOM order): 27 anchors, 18 unique
/, /resources/, /blog/×2, /category/ecommerce-seo/×2, 6×#art-…, /ecommerce-seo/×6 (strip, service title+more, author pill, CTA ghost), /ecommerce-creative-content/×2, /ecommerce-development/×2, /case-studies/, /contact/×2, 3 absolute related. Verify asserts exact ordered list.

## Images: 7 slots (14 img tags incl. lazy placeholders), 2 NEW + 5 reuse, all viewed
- NEW artcat-hero.webp (generated 1920×1200, viewed: laptop SERP for running-shoes category query with product cards, no brands) for cat-hero alt "Laptop showing a search engine results page used to research category page demand". Repo candidates viewed and rejected: ecommerce-seo-hero (analytics dashboard), resx-category/ecs-category (category grids, not SERP), gdx-shopseo (orders admin).
- NEW artcat-figure.webp (generated 1920×1280, viewed: close-up SERP related-searches two-column list) for cat-figure alt "Close-up of a search results page showing related searches and refinement terms".
- brand mark ×2 (meta 46, author 96) alt "Dazzle Commerce brand mark": live dazzle_commerce_icon_site_1.svg → repo /images/logo.svg crop (same as cart).
- related: gdx-pdp.webp / blog-ai.webp (blog-index new image, matches ai-hero alt) / ecommerce-audit-hero.webp.
- Dead media-generation JSON sidecars deleted. New files need GitHub upload by parent.

## Corrections vs brief/walkthrough
- Go-deeper background WHITE in control CSS (#cat-resources #FFF 84/84); walkthrough pale claim rejected (same as cart).
- CTA gradient confirmed by DOM containment + LiteSpeed, not assumed.
- Related hrefs absolute, kept verbatim.
- Parent facts all confirmed (title/desc/label1/data1, H1/H2 sequence, no FAQ, 0 tables).
- Walkthrough paraphrased: verdict fragments ≥25 chars: 12 frags, raw IN 3/OUT 9, clean entity-aware IN 3/OUT 9, OUT-in-REST 0 — OUT are structure-summary paraphrase artefacts, no wholesale-variant verdict drawable; counts unchanged.
- No build defects; verify clean first run.

## Verification
npm run build exit 0. verify.py ALL PASS: copy 170/170 scoped nodes, links 27/27 exact order, TOC6/stats3/tables12 rows/numbered8 (5+3)/service3/related3/callouts2/images7, naturalWidth>0 all after slow scroll, title, H1 44 left, hero pale 40/66, body 58/46 white, TOC sticky/110 computed, block H2 30 left, body 17.5, callout label blue 12.5, table heads navy + shading x2 W/P/W/P/W, badge colours, expert navy, eyebrow pill, deeper 84 white/author 70 pale/related 100 white, CTA gradient computed + r28 + H2 white44 centre + section 90/100, breadcrumb, overflow 0 @1440/@390, H1 29 @390, cart post regression H1 ok + no artcat classes. Literal \u2014/\u2019 in built HTML: 0. label1/data1 present in built head.

## Known gaps
- New images are matching stand-ins with invented on-screen text/prices, not pixel-identical; reuse stand-ins likewise; brand mark is logo.svg icon crop, not live icon file; related thumb aspect 3/2 crop; FA icons vs live e-fas SVGs; container side padding 20 (live) vs family 24; article block internal gap 16 approximated (live gap0 + p margins, inherited from cart); service icon tile 46px box inferred from framed style.
- NOT PUSHED. No STATUS/REGISTER/MEMORY/Header/Footer edits. Parent: upload public/images/artcat-hero.webp + artcat-figure.webp, then code + records push (169/177).
