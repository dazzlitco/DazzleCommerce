# Blog index — extraction (167/177, run 5 page 6)

Route `app/blog/page.tsx` (+ `app/blog/NewsletterForm.tsx`), prefix `.blogx-*`
(verified free; only `.iex-blog-btn`/`.resx-read-blog` contain "blog").
Live https://dazzlecommerce.com/blog/ — plain served HTML 377,420 bytes,
REST 111,752 bytes. **No `<main>` tag**: scope = `data-elementor-type="wp-page"`
container (elementor-22) to footer; scoped 106,424 bytes, **159 text nodes**,
**25 unique internal hrefs / 52 anchors / 0 external**, **30 img tags =
15 unique files / 10 scenes**, 1 scoped form (newsletter).
Title "eCommerce Insights: SEO, PPC, CRO & Marketplaces", data1 "3 minutes".
No FAQPage JSON-LD (FAQ 5 from accordion DOM only, no answer links, all
closed initially — aria-expanded=false, no elementor-active). No gradient
anywhere. 0 tables. rsaquo breadcrumb Home › Resources › Insights.

## Structure (LiteSpeed post-22 proved; breakpoints 1024/767)
8 parent sections, content width 1240 (elsewhere inner 1200), side pad
20/24/18 live (clone container 24 — known family gap):
1. Hero pale #F7F9FC 64/72 (48/54, 37/41), inner 76% left gap 18: breadcrumb
   13.5 #6B7280, pill newspaper "Resources · Insights", H1 Jakarta 50/800
   lh1.08 ls-1.6 left (39/30), intro 18.5/1.65 #5D6675, checks inline gap 24
   icon 13 blue text 14/500.
2. Featured white 96/96, centred header 72% (H2 42 centre), card white border
   #E6EBF3 radius 20 pad 30 gap 40: image 46% radius 20 (not linked), text
   50% gap 14, label 11.5 title-case "Editor's Choice / 12 August 2026"
   (nbsp around slash), H3 24/700, excerpt 17/1.7, byline 13.5, blue button
   radius 12 pad 17/30 shadow → audits post. Title not linked.
3. Latest pale 96/96, centred header, Elementor posts widget: grid 3/2/1,
   row gap 35 col gap 30; card white radius 3 shadow 0 0 10px rgba(0,0,0,.15);
   thumb ratio 66%→clone 3/2 cover; badge absolute top/right 20 bg accent
   #0A4ED4 radius 999 12px uppercase; text pad 0/30 margin-top 20; title
   21px Jakarta 800 ls-1 margin-bottom 25; excerpt 17/1.7 color #777 (widget
   base unoverridden — cascade-faithful); read-more 16/700 #0A4ED4 uppercase
   "Read the article" aria-label "Read more about [title]"; meta border-top
   #eaeaea pad 15/30 color #adadad Jakarta 21/700 (kit secondary cascade —
   genuinely large on live, reproduced), "Dazzle Commerce • August 12, 2026".
   10 posts audits→roas, categories/dates per scoped nodes 0022–0081.
4. Categories white 96/96, centred header, row wrap gap 16 space-between;
   card 13.2%/30%/46% border radius 20 pad 22/16, **no icons** (0 svg in
   chunk), H3 16/800 centre, count 12.5, Browse outline button only link.
   Counts AI 1, CRO 1, SEO 1, Marketplaces 2, Operations 3, PPC 1, Retention 1.
5. Popular pale 96/96, header 34% left (H2 38 "Editor's Choice") / cards 60%
   2×2 gap 16; card 48.7% pad 18 gap 14, thumb 24% radius 12, text 70%,
   title 15/700, date 12.5 short format, Read outline button only link.
   acos/pdp/category/ai.
6. Newsletter navy #091325 96/96, inner 72% centred, H2 42 white, copy 18
   white/62, form email 70% white radius 12 placeholder you@yourbrand.com
   label "Email address" screen-only + submit 30% blue "Subscribe" —
   works client-side (validation + success, standing invented copy,
   localStorage dazzle-newsletter), privacy 13 white/42 + /privacy-policy/.
7. FAQ+Elsewhere white 96/96: FAQ header 36% left (H2 38 "About This Blog",
   Ask us directly outline 16/700 → /contact/) / accordion 60%; item border
   #E6EBF3 radius 0, title pad 20/24 Jakarta 17/700 active blue, plus/times
   icon right blue, content 15/1.7 #5D6675 pad 0/24/22. NOT 70%/880 pattern.
   Elsewhere nested pad 100/100 (72/56) content 1200: centred header H2 44
   "The rest of the library" (lowercase reproduced), grid 4/2/1 gap 24,
   card radius 22 pad 26/24, solid blue tile pale icon (layer-group/map/
   chart-line/briefcase), icon+H3 single link, copy 15/1.6.
8. CTA navy #091325 section 96/96 (full navy, not gradient panel), inner 76%
   centred, pill seedling white-variant, H2 46 white centre, copy 18
   white/62, Book a Free Strategy Call blue → /book-a-strategy-call/ +
   See Our Case Studies ghost white/28 → /case-studies/. No reassurance line.
Pills all sections: #EFF4FD border #DCE8FE radius 999 pad 7/15/7/18, icon
16 blue pad-inline-end 8, text DM 14/700 blue; navy sections white/8 bg,
white/18 border, white icon+text. Icons: newspaper/star/clock/layer-group/
fire/envelope/circle-question/signs-post/seedling.

## Walkthrough corrections (control wins)
Featured label title-case not uppercase; read link "Read the article"
(uppercase via CSS only); NO CTA reassurance line (variant); category cards
have NO icons; FAQ first item NOT open by default; elsewhere sub exact
"Insights is one of four branches…". Walkthrough paraphrased — verdict.py
13 fragments, 7 IN / 6 OUT raw and clean, OUT are paraphrase artefacts,
0 OUT in REST as copy; no wholesale verdict, counts unchanged.

## Images (15 rendered: featured + 10 latest + 4 popular; 10 scenes)
Reuse 9 (viewed): audit=ecommerce-audit-hero, acos=tli-acos, pdp=gdx-pdp,
cat=ecommerce-seo-hero (analytics dashboard vs live SERP — stand-in),
cart=resx-cart, feed=resx-feed, out=uk-insight-strategy, mkt=tvv-warehouse,
roas=tbr-roas. **New 1: blog-ai.webp** (generated, viewed: hand holding
smartphone, AI assistant product cards). Live featured/popular full-size,
latest -300x188 thumbs — clone one file per scene.

## Verification
Build exit 0. verify.py PASS all: copy 159/159 scoped nodes, links 25 unique
/52 anchors exact 0 external, featured 1 latest 10 categories 7 popular 4
elsewhere 4 FAQ 5/5 opened, images 15/15 naturalWidth after slow scroll,
overflow 0 @1440/@390, CTA computed navy bg + backgroundImage none + H2 46
white, eyebrow pill computed, paddings hero 64/72 sections 96, literal
\u2014/\u2019 0 in built HTML, breadcrumb, form invalid→validation +
valid→success + placeholder verbatim, SEO Specialist regression H1 62.

## Known gaps
Reuse stand-ins not pixel-identical (cat scene analytics vs SERP); FAQ
`<button>` vs live accordion title link, toggle +/× text vs live plus/times
SVG; container side padding 24 vs live 20; thumb aspect 3/2 vs live 66%
padding ratio; popular thumb square crop; FA icons for live SVGs; invented
form success/validation copy (standing decision).
