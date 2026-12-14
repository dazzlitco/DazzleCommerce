# Marketplace Expansion Checklist — extraction (173/177, final-6 page 2)

Route: app/blog/marketplace-expansion-checklist/page.tsx, prefix .artmkt-* (grep-proved free, 0 hits; block immediately before /* Footer */, after .artai-*).
Scope: NO <main>; scoped to data-elementor-type="wp-post" (elementor-502). scope.html 84,693 bytes; control-text.txt 168 nodes.
Control: live-mkt.html plain served 356,660 bytes HTTP 200; live-rest.json (posts) 95,434 bytes. 0 real <table>. No FAQPage JSON-LD (Place/ProfessionalService/WebSite/ImageObject/BreadcrumbList/WebPage/Person/BlogPosting).
Metadata: title "A Realistic Walmart, eBay and Etsy Launch Checklist", desc per control, canonical, OG article, twitter label1 "Written by" / data1 "Dazzle Commerce" (proved in served head, reproduced via metadata other, confirmed in built HTML).

## CSS proof (LiteSpeed, 29 files fetched to css/)
- elementor-502 rules live in css/f5b2142f5962c2549a87f68a8690cd55.css.
- Normalised rule-set comparison vs AI post-498 (element ids normalised): mkt 165 rules, ai 165; only-mkt 0, only-ai 0. Template identical, so .artai-* block mirrored 1:1 renamed .artmkt-*.
- Sections proved by data-id: #mkt-hero a82eeae pale #F7F9FC 40/66 gap14; #mkt-body 157cefc 58/46 (white, no bg rule — same as siblings); #mkt-resources 76fa1a1 bg #FFF 84/84 gap40; #mkt-author 35399a3 pale #F7F9FC 70/70; #mkt-related cc57cea white 100/100; CTA gradient panel 258ba86 (data-settings gradient, CSS linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%) r28, align centre, contains CTA H2 — DOM containment proved, only gradient in scope); CTA section 945e4db 90/100. Responsive steps inherited from mirrored block (same declarations).
- Sticky TOC: data-settings {"sticky":"top","sticky_on":["desktop"],"sticky_offset":110} — proved; computed sticky/top110 in verify.
- Expert panel 2a98828 background-color:#091325 NAVY + pale strip; strip button "How we run marketplace launches" → /marketplace-management-marketing/, no icon.
- Icons by DOM position: go-deeper eyebrow e-fas-forward; services e-fas-store / fas fa-cart-shopping / fas fa-shop; related eyebrow fa-signs-post; read-blog e-fas-arrow-right; CTA fa-calendar-days + e-fas-arrow-right. Rendered as FA equivalents (fa-store/fa-cart-shopping/fa-shop).

## Structure (control nodes 168)
1. Hero #mkt-hero pale 40/66, LEFT-aligned: breadcrumb Home › Resources › Insights › Marketplaces › span "Marketplace expansion"; pill Marketplaces → /category/marketplaces/ (walkthrough /blog/category/marketplaces/ WRONG); H1 44 left; standfirst; meta row (brand mark 46, team/role, Updated 5 September 2026, Reading time 8 min read); hero image + caption centre13.
2. Body #mkt-body white 58/46: TOC col 26% sticky top110 / article 66%; TOC "ON THIS PAGE" ol 6 #art- anchors (the-question-to-answer-before-the-platform-question, the-five-readiness-gates, catalogue-readiness-is-the-one-that-bites, fulfilment-and-the-promise-you-are-making, pricing-policy-across-channels, a-realistic-first-ninety-days — walkthrough #the-first-question etc WRONG); intro 2 paras with inline links Walmart Marketplace → /walmart-marketplace-management/, eBay → /ebay-store-management/, Etsy → /etsy-shop-management/ (walkthrough /platforms/... WRONG); callout KEY TAKEAWAY.
3. #art-the-question-to-answer-before-the-platform-question: H2 30 left; lead; numbered badge list 3, bold lead-in + rest.
4. #art-the-five-readiness-gates: lead; div table Gate|What clears it|Who owns it, head navy, 5 body rows shading W/#F7F9FC alternating ending W; closing para.
5. #art-catalogue-readiness-is-the-one-that-bites: lead; numbered 4 plain (no bold lead-ins in control); figure image + caption.
6. #art-fulfilment-and-the-promise-you-are-making: lead; ul pad-left22 li mb10, 4 bold lead-ins + rest; stat cards 3 (Top 50 / 5 gates / 90 days) + centred footnote.
7. #art-pricing-policy-across-channels: lead; numbered 3 plain; expert navy panel (EXPERT VIEW, curly-quoted quote, <strong>Dazzle Commerce</strong> · Marketplace team); strip pale + outline button "How we run marketplace launches" → /marketplace-management-marketing/ (no icon).
8. #art-a-realistic-first-ninety-days: div table Phase|Weeks|What done looks like, head navy, 4 body rows shading W/#F7F9FC/W/#F7F9FC; note para; callout THE GUT CHECK.
9. Go deeper #mkt-resources WHITE 84/84: eyebrow pill forward + "Go deeper", H2 44 centre, lead; grid3 service cards (Marketplace Management → /marketplace-management-marketing/ / Walmart Marketplace Management → /walmart-marketplace-management/ / Etsy Shop Management → /etsy-shop-management/ — walkthrough /services/... WRONG), title+Read more both link (6 anchors).
10. Author #mkt-author pale 70/70: white card, brand mark 96, WRITTEN BY, H2 24, role, bio, pills Marketplace management → /marketplace-management-marketing/ / Case studies / Talk to us.
11. Related #mkt-related white 100/100: eyebrow signs-post "Keep reading", H2 44 centre, lead; grid3 cards (Marketplaces ACoS / PPC & Paid Media feed / Operations outsource), hrefs ABSOLUTE in control kept verbatim — register slugs cut-amazon-acos-campaign-architecture + feed-optimisation-google-shopping + when-to-outsource-ecommerce-management (walkthrough slugs WRONG); outline button arrow-right "Read the blog" → /blog/ centred below.
12. Final CTA section 90/100 white: gradient panel proved (above), H2 44 white centre, lead max640, white button calendar-days "Request a readiness check" → /contact/ (walkthrough /free-audit/ WRONG), ghost arrow-right "How we run marketplaces" → /marketplace-management-marketing/. Page-scoped panel (not .final-cta-blue).

## Links (scoped, DOM order): 30 anchors, 19 unique
/, /resources/, /blog/×2, /category/marketplaces/×2, 6×#art-…, /walmart-marketplace-management/×3 (intro, service title+more), /ebay-store-management/, /etsy-shop-management/×3 (intro, service title+more), /marketplace-management-marketing/×5 (strip, service title+more, author pill, CTA ghost), /case-studies/, /contact/×2 (author pill, CTA primary), 3 absolute related. Verify asserts exact ordered list.

## Images: 7 slots (14 img tags incl. lazy placeholders), 1 NEW + 6 reuse, all viewed
- hero NEW artmkt-hero.webp (generated + viewed: warehouse team of three preparing orders at packing bench, dispatch cage, scanner, plain packaging, no brand text) for mkt-hero alt "Warehouse team preparing marketplace orders for dispatch". Repo candidates rejected: gdx-mkt.webp (team packing but heavy third-party brand text), tvv-warehouse.webp (single worker — matches figure alt instead). Dead media-generation sidecars deleted. NEEDS GitHub upload.
- figure tvv-warehouse.webp (worker with clipboard beside packed cartons/shelving) for mkt-figure alt "Operations worker checking catalogue details against a clipboard beside packed cartons".
- brand mark ×2 (meta 46, author 96) alt "Dazzle Commerce brand mark": live dazzle_commerce_icon_site_1.svg → repo /images/logo.svg crop (same as siblings).
- related: tli-acos.webp (laptop advertising dashboard) / tvv-flatlay.webp (flat lay packaging) / trk-team.webp (team around meeting table/whiteboard).

## Corrections vs brief/walkthrough
- Category href /category/marketplaces/; walkthrough /blog/category/marketplaces/ rejected.
- TOC anchors #art- prefixed in control; walkthrough #the-first-question etc rejected.
- Intro inline links bare slugs /walmart-marketplace-management/ + /ebay-store-management/ + /etsy-shop-management/; walkthrough /platforms/... rejected.
- Service/author/strip/CTA hrefs bare slugs; walkthrough /services/... rejected.
- Related hrefs absolute with register slugs; walkthrough slugs rejected.
- CTA primary → /contact/; walkthrough /free-audit/ rejected. Header CTA walkthrough /book-strategy-call/ variant; shared Header untouched.
- CTA gradient confirmed by DOM containment + LiteSpeed, not assumed.
- Parent facts all confirmed (title/desc/label1/data1, H1/H2 sequence, no FAQ, 0 tables).
- Walkthrough paraphrased: verdict fragments ≥25 chars: 12 frags, raw IN 3/OUT 9, clean entity-aware IN 3/OUT 9, OUT-in-REST 0 — OUT are structure-summary paraphrase artefacts, no wholesale-variant verdict drawable; counts unchanged.
- No build defects; verify clean first run.

## Verification
npm run build exit 0. verify.py ALL PASS: copy 168/168 scoped nodes, links 30/30 exact order, TOC6/stats3/table11 rows (6+5)/numbered10 (3+4+3)/service3/related3/callouts2/images7, naturalWidth>0 all after slow scroll, title, H1 44 left, hero pale 40/66, body 58/46 white, TOC sticky/110 computed, block H2 30 left, body 17.5, callout label blue 12.5, table heads navy + shading x2, badge colours, expert navy, eyebrow pill, deeper 84 white/author 70 pale/related 100 white, CTA gradient computed + r28 + H2 white44 centre + section 90/100, breadcrumb, overflow 0 @1440/@390, H1 29 @390, AI Cited post regression H1 ok + no artmkt classes. Literal \u2014/\u2019 in built HTML: 0. label1/data1 present in built head.

## Known gaps
- New/reuse images are matching stand-ins, not pixel-identical (related meeting image is whiteboard-led vs alt "around a meeting table"); brand mark is logo.svg icon crop, not live icon file; related thumb aspect 3/2 crop; FA icons vs live e-fas SVGs; container side padding 20 (live) vs family 24; article block internal gap 16 approximated (live gap0 + p margins, inherited); service icon tile 46px box inferred from framed style.
- NOT PUSHED. No STATUS/REGISTER/MEMORY/Header/Footer edits. Parent: upload artmkt-hero.webp, then code + records push (173/177).
