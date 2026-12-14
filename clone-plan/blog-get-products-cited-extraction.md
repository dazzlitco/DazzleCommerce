# Get Products Cited by AI Assistants — extraction (172/177, final-6 page 1)

Route: app/blog/get-products-cited-by-ai-assistants/page.tsx, prefix .artai-* (grep-proved free, 0 hits; block immediately before /* Footer */, after .artfeed-*).
Scope: NO <main>; scoped to data-elementor-type="wp-post" (elementor-498). scope.html 75,249 bytes; control-text.txt 149 nodes.
Control: live-ai.html plain served 347,241 bytes HTTP 200; live-rest.json (posts) 84,042 bytes. 0 real <table>. No FAQPage JSON-LD (Place/ProfessionalService/WebSite/ImageObject/BreadcrumbList/WebPage/Person/BlogPosting).
Metadata: title "Getting Products Cited by ChatGPT, Gemini and Rufus", desc per control, canonical, OG article, twitter label1 "Written by" / data1 "Dazzle Commerce" (proved in served head, reproduced via metadata other, confirmed in built HTML).

## CSS proof (LiteSpeed, 29 files fetched to css/)
- elementor-498 rules live in css/f49c5f56814c2b3f5671778c40118e1a.css.
- Normalised rule-set comparison vs feed post-500 (element ids normalised): ai 165 rules, feed 165; only-ai 0, only-feed 0. Template identical, so .artfeed-* block mirrored 1:1 renamed .artai-*.
- Sections proved by data-id: #ai-hero e835cd6 pale #F7F9FC 40/66 gap14; #ai-body b0314a5 58/46 (white, no bg rule — same as siblings); #ai-resources 481020a bg #FFF 84/84 gap40; #ai-author e2ad688 pale #F7F9FC 70/70; #ai-related 76e0dd0 white 100/100 (walkthrough pale claim rejected); CTA gradient panel 28aa9a6 (data-settings gradient, CSS linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%) r28 pad72/56, align centre gap18, contains CTA H2 — DOM containment proved, only gradient in scope); CTA section 5621ab1 90/100. Responsive steps inherited from mirrored block (same declarations).
- Sticky TOC: data-settings {"sticky":"top","sticky_on":["desktop"],"sticky_offset":110} — proved; computed sticky/top110 in verify.
- Expert panel 8204477 background-color:#091325 NAVY + pale strip; strip button "How our SEO programme works" → /ecommerce-seo/, no icon.
- Icons by DOM position: go-deeper eyebrow e-fas-forward; services fas fa-magnifying-glass / e-fas-pen-nib / e-fas-box-open; related eyebrow fa-signs-post; read-blog e-fas-arrow-right; CTA fa-calendar-days + e-fas-arrow-right. Rendered as FA equivalents.

## Structure (control nodes 149)
1. Hero #ai-hero pale 40/66, LEFT-aligned (walkthrough centre claim rejected): breadcrumb Home › Resources › Insights › AI Search › span "Getting products cited"; pill AI Search → /category/ai-search/ (walkthrough /blog/category/ai-search/ WRONG); H1 44 left; standfirst max780; meta row (brand mark 46, team/role, Updated 5 September 2026, Reading time 7 min read); hero image + caption centre13.
2. Body #ai-body white 58/46: TOC col 26% sticky top110 / article 66%; TOC "ON THIS PAGE" ol 6 #art- anchors (how-assistants-choose-what-to-cite, structured-data-is-the-entry-ticket-not-the-strategy, write-the-sentence-you-want-quoted, reviews-and-the-specificity-problem, amazon-rufus-is-a-different-game, what-to-measure-when-there-are-no-rankings — walkthrough #how-citation-works etc WRONG); intro 2 paras; callout KEY TAKEAWAY.
3. #art-how-assistants-choose-what-to-cite: H2 30 left; intro; numbered badge list 4, bold lead-in + rest.
4. #art-structured-data-is-the-entry-ticket-not-the-strategy: lead; div table Signal|Why it matters|Where it belongs, head navy, 5 body rows shading W/#F7F9FC alternating ending W; closing para.
5. #art-write-the-sentence-you-want-quoted: intro; ul pad-left22 li mb10, 4 bold lead-ins + rest; figure image (NO caption in control — walkthrough caption claim rejected); closing para.
6. #art-reviews-and-the-specificity-problem: para; stat cards 3 (One place / Same fact / First sentence) + centred footnote; closing para.
7. #art-amazon-rufus-is-a-different-game: intro; numbered 3 plain (no bold lead-ins); expert navy panel (EXPERT VIEW, curly-quoted quote, <strong>Dazzle Commerce</strong> · Organic search team); strip pale + outline button "How our SEO programme works" → /ecommerce-seo/ (no icon).
8. #art-what-to-measure-when-there-are-no-rankings: intro; ul 3 bold lead-ins; callout A SENSIBLE POSITION FOR NOW.
9. Go deeper #ai-resources WHITE 84/84: eyebrow pill forward + "Go deeper", H2 44 centre, lead; grid3 service cards (eCommerce SEO / Creative & Content → /ecommerce-creative-content/ / Amazon Account Management → /amazon-agency/ — walkthrough /creative-content/ + /marketplace-management/amazon/ WRONG), title+Read more both link (6 anchors).
10. Author #ai-author pale 70/70: white card, brand mark 96, WRITTEN BY, H2 24, role, bio, pills eCommerce SEO / Case studies / Talk to us.
11. Related #ai-related white 100/100: eyebrow signs-post "Keep reading", H2 44 centre, lead; grid3 cards (eCommerce SEO category / PPC & Paid Media feed / Conversion pdp), hrefs ABSOLUTE in control kept verbatim — register slugs category-pages-are-undervalued-in-ecommerce-seo + feed-optimisation-google-shopping + nine-product-page-elements-that-move-conversion (walkthrough slugs WRONG); outline button arrow-right "Read the blog" → /blog/ centred below.
12. Final CTA section 90/100 white: gradient panel proved (above), H2 44 white centre, lead max640, white button calendar-days "Request a catalogue check" → /contact/, ghost arrow-right "How our SEO works" → /ecommerce-seo/. Page-scoped panel (not .final-cta-blue).

## Links (scoped, DOM order): 27 anchors, 18 unique
/, /resources/, /blog/×2, /category/ai-search/×2, 6×#art-…, /ecommerce-seo/×5 (strip, service title+more, author pill, CTA ghost), /ecommerce-creative-content/×2, /amazon-agency/×2, /case-studies/, /contact/×2 (author pill, CTA primary), 3 absolute related. Verify asserts exact ordered list.

## Images: 7 slots (14 img tags incl. lazy placeholders), 0 NEW + 7 reuse, all viewed
- hero blog-ai.webp (hand holding smartphone AI assistant product cards) for ai-hero alt "Hand holding a smartphone showing an AI assistant used to research product recommendations".
- figure resx-ai.webp (smartphone AI chat resting on a hardback book) for ai-figure alt "Smartphone displaying an AI chat assistant resting on a book about artificial intelligence" (invented on-screen/book text in stand-in).
- brand mark ×2 (meta 46, author 96) alt "Dazzle Commerce brand mark": live dazzle_commerce_icon_site_1.svg → repo /images/logo.svg crop (same as siblings).
- related: artcat-hero.webp (laptop SERP) / tvv-flatlay.webp (flat lay packaging) / gdx-pdp.webp (shopper comparing product details on laptop).

## Corrections vs brief/walkthrough
- Hero left-aligned; walkthrough centre claim rejected.
- Category href /category/ai-search/; walkthrough /blog/category/ai-search/ rejected.
- TOC anchors #art- prefixed in control; walkthrough #how-citation-works etc rejected.
- Service hrefs bare slugs /ecommerce-creative-content/ + /amazon-agency/; walkthrough variants rejected.
- Related bg white, heads centred, read-blog centred below; walkthrough pale claim rejected.
- Related hrefs absolute with register slugs; walkthrough slugs rejected.
- Figure image present with no caption (walkthrough caption claim rejected).
- CTA gradient confirmed by DOM containment + LiteSpeed, not assumed; destinations /contact/ + /ecommerce-seo/ confirmed in control.
- Parent facts all confirmed (title/desc/label1/data1, H1/H2 sequence, no FAQ, 0 tables).
- Walkthrough paraphrased: verdict fragments ≥25 chars: 12 frags, raw IN 3/OUT 9, clean entity-aware IN 3/OUT 9, OUT-in-REST 0 — OUT are structure-summary paraphrase artefacts, no wholesale-variant verdict drawable; counts unchanged.
- No build defects; verify clean first run.

## Verification
npm run build exit 0. verify.py ALL PASS: copy 149/149 scoped nodes, links 27/27 exact order, TOC6/stats3/table6 rows/numbered7 (4+3)/service3/related3/callouts2/images7, naturalWidth>0 all after slow scroll, title, H1 44 left, hero pale 40/66, body 58/46 white, TOC sticky/110 computed, block H2 30 left, body 17.5, callout label blue 12.5, table head navy + shading W/P×2+W, badge colours, expert navy, eyebrow pill, deeper 84 white/author 70 pale/related 100 white, CTA gradient computed + r28 + H2 white44 centre + section 90/100, breadcrumb, overflow 0 @1440/@390, H1 29 @390, feed post regression H1 ok + no artai classes. Literal \u2014/\u2019 in built HTML: 0. label1/data1 present in built head.

## Known gaps
- Reuse images are matching stand-ins with invented on-screen text, not pixel-identical; brand mark is logo.svg icon crop, not live icon file; related thumb aspect 3/2 crop; FA icons vs live e-fas SVGs; container side padding 20 (live) vs family 24; article block internal gap 16 approximated (live gap0 + p margins, inherited); service icon tile 46px box inferred from framed style.
- NOT PUSHED. No STATUS/REGISTER/MEMORY/Header/Footer edits. Parent: code + records push (172/177); no image upload needed.
