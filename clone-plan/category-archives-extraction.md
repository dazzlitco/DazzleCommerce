# Category archives (7) — extraction & build note (2026-12-14)

Authorized by Alif 2026-12-14 after QA sweep (linked from blog index/post pills/resources, outside 177 register). NOT pushed; parent pushes.

## Control
- Live plain theme archive (hello-elementor), `<main id="content" class="site-main"><div class="page-content">`, entries `<article class="post">`: H2.entry-title linked title, linked wide photo, excerpt `<p>`. No H1/hero/pill/sidebar/pagination/CTA/author/date/read-more.
- Own extraction from scoped `<main>` (noscript duplicates removed) matched control-summary.json exactly on all 7 (nodes, hrefs, alts).
- Titles "<Name> | Dazzle Commerce"; robots noindex, follow; NO meta description; OG type article; twitter label1 "Posts" data1 = post count; no canonical on live (clone sets own canonical to prevent root-layout homepage canonical leaking; description: undefined suppresses layout description — verified absent in built HTML).
- Hrefs absolute in control, kept verbatim (sibling blog related-card convention).

## CSS proof (LiteSpeed files fetched to css/)
- hello-elementor theme-style (a4cb2fa3): body:not([class*=elementor-page-]) .site-main width 100%, margin-inline auto; padding-inline 10px @max-575; max-width 500 @min-576, 600 @min-768, 800 @min-992, 1140 @min-1200. .post .entry-title a text-decoration none.
- hello-elementor base (b21137d8): body bg #fff color #333 system font stack 1rem/1.5; h1-h6 margin-block-start .5rem end 1rem; p margin-block-end .9rem; img height auto max-width 100%.
- elementor-kit-9 (6d9845a2, body class present): h2 Jakarta 44px/800 lh 1.14 ls -1.2px color #091325 (no responsive step); a color #0B5BF4, hover #0A4ED4.
- Images width attr 800 (height 500, outsource 450), sizes max 800px display — clone width 800 max-width 100%, natural aspect, no radius.
- Clone: .catx-* block in app/globals.css immediately before /* Footer */ (prefix grep-free), shared app/category/CategoryArchive.tsx, data per page.

## Per page (copy nodes / links / images)
- ai-search: 2/2, 2/2, 1 (blog-ai.webp)
- cro: 2/2, 2/2, 1 (gdx-pdp.webp)
- ecommerce-seo: 2/2, 2/2, 1 (artcat-hero.webp)
- marketplaces: 4/4, 4/4, 2 (tli-acos.webp, artmkt-hero.webp)
- operations: 6/6, 6/6, 3 (ecommerce-audit-hero.webp, careers-life-team-collaboration.webp, tli-margin.webp)
- ppc-paid-media: 2/2, 2/2, 1 (tvv-flatlay.webp)
- retention: 2/2, 2/2, 1 (tvd-checkout.webp)
Images 0 new, 10 reuse slots; alt-paired in existing blog pages, scenes spot-viewed (blog-ai, tvv-flatlay, tvd-checkout).

## Verify (verify.py, build exit 0, localhost:4174)
All 7 @1440+@390: copy exact, links exact DOM order, images naturalWidth>0 + alts exact, overflow 0. @1440: H2 44px/800 rgb(11,91,244) lh 50.16 ls -1.2 left, column 1140, noindex, title exact, no meta description. Blog index 200, all 7 category links resolve 200. FAILS: none. Screenshots Operations desktop/mobile viewed — plain archive matches walkthrough.

## Gaps
- Reuse images matching stand-ins, not pixel-identical (known family gap; invented on-screen text in some).
- Live img inline (baseline descender gap ~4px under photo); clone display block — excerpt sits ~4px higher.
- Clone canonical present where live has none (prevents wrong homepage canonical inheritance).
- Excerpt system font stack per hello base (no DM Sans rule found for archive body).
