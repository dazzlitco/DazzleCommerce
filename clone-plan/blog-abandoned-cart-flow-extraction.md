# Abandoned Cart Flow Structure — extraction (168/177, run 5 page 7, first blog post)

Route: app/blog/abandoned-cart-flow-structure/page.tsx, prefix .artcart-* (grep-proved free; block immediately before /* Footer */, after .blogx-*).
Scope: NO <main>, NO wp-page; scoped to data-elementor-type="wp-post" (elementor-499). scope.html 75,115 bytes; control-text.txt 146 nodes.
Control: live-cart.html plain served 347,152 bytes HTTP 200; live-rest.json 83,795 bytes. 0 real <table>. No FAQPage JSON-LD (Place/ProfessionalService/WebSite/ImageObject/BreadcrumbList/WebPage/Person/BlogPosting).
Metadata: title "The Abandoned Cart Flow That Recovers 12-18%", desc per control, canonical, OG article, twitter label1 "Written by" / data1 "Dazzle Commerce" (proved in served head, reproduced via metadata other).

## Structure (LiteSpeed post-499.css proved; 29 LiteSpeed files in css/)
1. Hero #cart-hero pale #F7F9FC 40/66, gap14, content 1200: breadcrumb 13.5 #6B7280 (Home › Resources › Insights › Retention › span "Abandoned cart flows", &rsaquo;+&nbsp;), pill-wrap pad-top14, pill #EFF4FD border #E6EBF3 r999 pad6/13 12.5/700 ls.4 #0A4ED4 → /category/retention/; H1 44 Jakarta800 lh1.14 ls-1.4 left; standfirst max780 19/1.7 #5D6675 (control wording, differs from walkthrough); meta row gap34 mt6 (brand mark 46 r999, team/role, Updated 5 September 2026, Reading time 7 min read; text 14/1.5); hero img wrap pad-top30, img r18 shadow, caption centre 13 #6B7280.
2. Body #cart-body white 58/46: row gap56 align-start; TOC col 26% STICKY (data-settings sticky top, offset 110, desktop only — proved; CSS sticky top110 ≥1025), article 66% gap20. TOC card white border r18 pad24 gap12; "ON THIS PAGE" 12.5/800 ls1.1 #0A4ED4; ol pad-left20, li mb11, a 15 #1B2437, 6 #art- anchors. Intro 2 paras 17.5/1.85 #5D6675; callout KEY TAKEAWAY #EFF4FD border-left4 #0B5BF4 r4/16/16/4 pad24/26/28, label 12.5/800 #0A4ED4, text 16.5/1.78 #1B2437.
3. #art-what-the-recovery-number-actually-means block pad-top18, H2 30 Jakarta800 lh1.28 ls-.6 left; 2 paras; stats wrap pad12/8 gap11, grid3 gap16, card white border r16 pad20 gap5, fig H4 26 #0A4ED4, label 14.5/700, note 13.5 #6B7280; footnote centre13.
4. #art-the-sequence: intro; div table wrap pad10/6 gap11; head #091325 r14-top pad14/20 gap10 cols34/30/30 text13.5/700 ls.4 white (first left, mid centre); rows pad15/20 border 0/1/1/1 #E6EBF3 shading W/#F7F9FC/W/#F7F9FC, last r14-bottom; first cell 15/700 #1B2437 left, others 15 #5D6675 centre; footnote.
5. #art-why-the-first-message-should-not-contain-a-discount: intro; numbered 3 (container gap13 pad2/4; row gap14; badge 30px #EFF4FD r9 pad3/0 14/800 #0A4ED4 centre; text 17.5/1.85). Badge numbers are separate control text nodes.
6. #art-browse-and-checkout-abandonment-are-different-flows: intro; ul pad-left22, li mb10, 3 bold lead-ins; figure pad12/8 gap11 img r16 shadow + caption centre13.
7. #art-the-five-things-that-flatten-results: numbered 5 bold lead-ins; expert panel #091325 r18 pad28/30/26 gap12, "EXPERT VIEW" 12.5/800 #93B4FF, quote 18/500/1.7 white curly-quoted, attribution 14.5 #AEBBD2 (<strong>Dazzle Commerce</strong> · Retention team); strip #F7F9FC border r16 pad22/26 row space-between gap16/22, text 62% 15.5/1.65 #1B2437, button white border2 #D9E1EE r12 pad17/28 16/700 #091325 → /email-retention-marketing/ (no icon).
8. #art-measuring-recovery-without-double-counting: intro; ul 3 bold lead-ins; callout THE TEST THAT SETTLES IT.
9. Go deeper #cart-resources white 84/84 gap40: head centre gap16 pad-bottom46; eyebrow pill #EFF4FD border #DCE8FE r999 pad7/15/18 mb6 icon e-fas-forward + "Go deeper" 14/700 #0B5BF4; H2 44 centre; lead 17 centre; grid3 gap24; card white border r22 pad32 gap12; icon row gap13, tile solid #0B5BF4 pale icon 20px r13 (46px box), icons envelope-open-text/chart-line/bullhorn by DOM; H3 19 linked navy; copy 15.5/1.7; "Read more →" 14.5/700 #0A4ED4. Title+read-more both link (6 anchors).
10. Author #cart-author pale 70/70: card white border r22 pad34/36 row gap22/30 align-start wrap; brand 96 r999; text gap10; "WRITTEN BY" 12.5/800 #0A4ED4; H2 24; role 15/700 #1B2437; bio 16/1.8 (verbatim "...The structure below is the one we start every cart programme from."); pills row gap10 mt6, pill white border r999 pad6/13 12.5/700 #0A4ED4 ×3.
11. Related #cart-related white 100/100: head centre, eyebrow fa-signs-post "Keep reading"; H2 44; grid3 gap24; card white border r22 pad18/18/24 gap10; img r12 shadow; cat H4 12/800 ls1 uppercase #0B5BF4; H3 18 linked navy; excerpt 14.5/1.6; button row mt30 centre, outline button + fa-arrow-right "Read the blog" → /blog/. Related hrefs ABSOLUTE in control (https://dazzlecommerce.com/...) — reproduced verbatim.
12. Final CTA section 90/100 white: panel GRADIENT PROVED by DOM containment + LiteSpeed (fb6a4cc linear-gradient(125deg,#0B5BF4,#0A44C4), r28, pad72/56, align centre gap18; only gradient data-settings in scope). H2 44 white centre; lead max640 17 #CFE0FE; btns row gap16 mt16: white bg #0B5BF4 text r12 pad17/28 + fa-calendar-days "Request a flow review" → /contact/; ghost transparent border2 rgb(255 255 255/.42) white + fa-arrow-right "How retention works" → /email-retention-marketing/. Page-scoped panel (not .final-cta-blue) to match exact paddings.
Responsive: ≤1024 paddings 72, H1 35, block H2 27, body 17, head H2 36, author H2 22, TOC/article 100% stacked, grids 2col. ≤767 paddings 56, H1 29, standfirst 18, block H2 24, body 16.5, grids 1col, callout pad20, table row pad12, expert pad22/20 quote17, strip pad20 text100%, service card pad26, author card pad26/22, CTA panel pad44/24 H2 30. Exact stepped px, no clamps. Inline custom CSS: no image-aspect/FAQ overrides found for this page.

## Links (scoped, DOM order): 27 anchors, 19 unique
/ , /resources/, /blog/×2, /category/retention/×2, 6×#art-…, /email-retention-marketing/×5, /conversion-rate-optimization/×2, /ecommerce-marketing/×2, /case-studies/, /contact/×2, 3 absolute related. Verify asserts exact ordered list.

## Images: 7 slots (14 img tags incl. noscript dupes), 0 new, all reuse viewed
- brand mark ×2 (meta 46, author 96) alt "Dazzle Commerce brand mark": live dazzle_commerce_icon_site_1.svg → repo /images/logo.svg cropped object-fit cover left (icon square).
- hero cart-hero alt "Laptop with glasses and payment cards…": /images/tvd-checkout.webp (viewed: glasses + green/yellow cards + keyboard on marble — exact scene).
- figure cart-figure alt "Shopper pausing mid-purchase…": /images/resx-cart.webp (viewed: woman on sofa holding card, laptop checkout — exact scene; note blog index used this file for the hero alt, here it matches figure).
- related pdp/roas/audit: gdx-pdp.webp / tbr-roas.webp / ecommerce-audit-hero.webp (blog-index mapping).

## Corrections vs brief/walkthrough
- Scope is wp-post not wp-page (brief warned); no <main> confirmed.
- Standfirst control wording differs from walkthrough; built from control.
- TOC is ol with inline styles (not numbered-badge rows); discount/flatten ARE badge rows with number text nodes.
- CTA gradient confirmed (unlike blog index navy) — proved, not assumed.
- Related hrefs absolute, kept verbatim (verify exact-order, no root-relative forcing).
- Author bio "structure below" anomaly kept verbatim.
- Walkthrough paraphrased: verdict fragments ≥25 chars: 13 frags, raw IN 1/OUT 12, clean entity-aware IN 1/OUT 12 — OUT are paraphrase artefacts (structure summary lines), no wholesale-variant verdict drawable; counts unchanged.

## Verification
npm run build exit 0. verify.py ALL PASS: copy 146/146 scoped nodes, links 27/27 exact order, TOC6/stats3/table5/numbered8/service3/related3/callouts2/images7, naturalWidth>0 all (after slower lazy scroll), title, H1 44 left, hero pale 40/66, body 58/46 white, TOC sticky/110 computed, block H2 30 left, body 17.5, callout label, table head navy + shading W/P/W/P, badge colours, expert navy, eyebrow pill, deeper 84/author 70 pale/related 100, CTA gradient computed + r28 + H2 white44 centre + section 90/100, breadcrumb, overflow 0 @1440/@390, H1 29 @390, blog index regression H1 ok. Literal \u2014/\u2019 in built HTML: 0. label1/data1 present in built head.

## Known gaps
- Reuse stand-ins not pixel-identical; brand mark is logo.svg icon crop, not live icon file; related thumb aspect 3/2 crop; FA icons vs live e-fas SVGs; container side padding 20 (live) vs family 24; article block internal gap 16 approximated (live gap0 + p margins); service icon tile 46px box inferred from framed style.
- NOT PUSHED. No STATUS/REGISTER/MEMORY/Header/Footer edits.
