# When to Outsource eCommerce Management — extraction (page 175 of 177; Blogs 9 of 11; final-6 page 4)

Route `app/blog/when-to-outsource-ecommerce-management/page.tsx`, `.artout-*` prefix (grep-verified free, 0 hits before build; block inserted immediately before `/* Footer */`, after `.artnine-*`).

## Control
- Plain live URL served HTTP 200, 353,612 bytes (`live-out.html`); WP REST posts endpoint 91,379 bytes (`live-rest.json`). Walkthrough browser task e6361f7d, 2026-12-14 08:22–08:25 PST (`walkthrough-report.md`, summary form).
- No `<main>`; scoped to `data-elementor-type="wp-post"` (elementor-501): **163 scoped text nodes**, 27 hrefs (17 unique), 7 image slots (14 img tags incl. lazy placeholders), 0 real `<table>`, no FAQPage JSON-LD (Place/Organization/WebSite/ImageObject/BreadcrumbList/WebPage/Person/BlogPosting), "desktop" only inside data-settings (sticky_on).
- Title "When to Outsource eCommerce Management (and Not To)"; meta desc "An honest read on when an in-house team is the right answer, when an agency is, and the three situations where neither will fix the problem."; twitter label1 "Written by" / data1 "Dazzle Commerce" via metadata `other`, confirmed in built HTML.

## CSS proof
- 29 LiteSpeed files fetched to `css/`. Normalised rule-set comparison (post id + element ids normalised): elementor-501 **165 rules** vs Nine elementor-496 **165 rules**; only-out 0, only-nine 0. Template identical; `.artnine-*` mirrored 1:1 renamed to `.artout-*`.
- Sections by data-id: hero `6beee07` id `out-hero` pale 40/66; body `ae40016` id `out-body` white 58/46; go-deeper `e5bea71` id `out-resources` #FFF 84/84; author `aaecef3` id `out-author` pale 70/70; related `f051483` id `out-related` white 100/100; CTA section `cb336fa` 90/100 containing gradient panel `a9e23b9` (data-settings background gradient; LiteSpeed `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28, padding 72/56, H2 white 44 centre) — gradient proved by DOM containment of CTA H2 "Not sure which side of this you are on?".
- Sticky TOC `72ce6b9` data-settings: sticky top, offset 110, desktop, parent yes; column 26% / article 66% (family values, identical CSS).
- Expert panel navy #091325 + pale strip; table head navy, row shading W/#F7F9FC alternating (8 rows incl. head: N,W,P,W,P,W,P,W); td-first left, td-mid centre (both mid columns).
- No inline `<style>` blocks in scope; no image-aspect override found.

## Structure built (all copy from scoped control nodes)
1. Hero pale left: breadcrumb Home › Resources › Insights › Operations › Outsourcing eCommerce management; pill Operations → `/category/operations/`; H1 44 left; standfirst; meta row (brand mark, The Dazzle Commerce Team, eCommerce Management & Marketing, Updated 5 September 2026, Reading time 8 min read); hero image + caption **inside** pale hero (DOM position before `out-body`).
2. Body white, sticky TOC (ON THIS PAGE, 6 anchors `#art-…`) / article; intro 2 paras; KEY TAKEAWAY callout.
3. H2 Three questions that decide it: numbered badge list 3 (strong lead-ins).
4. H2 When in-house is the right answer: bullets 4 (strong lead-ins).
5. H2 When an agency is the right answer: bullets 4; figure image + caption.
6. H2 When neither will fix it: intro; numbered 3; stat cards 3 (3 months / 4 specialisms / 3rd failure); footnote caption.
7. H2 The hybrid that actually works: intro; div table Function|Usually belongs|Why × 8 rows; footnote para; EXPERT VIEW navy panel, attribution "Dazzle Commerce · Client services"; pale strip + button "How our management works" → `/ecommerce-management/`.
8. H2 How to brief it so it works: intro; numbered 5 (**no strong lead-ins in control** — plain paragraphs, kept verbatim); BEFORE YOU DO EITHER callout.
9. Go deeper white 84/84, centred header: pill "Go deeper" (fa-forward), H2 "If you want to see the other side of this" + sub; 3 service cards (fa-diagram-project eCommerce Management → `/ecommerce-management/`; fa-tags Pricing → `/pricing/`; fa-users About Dazzle Commerce → `/about-us/`; title and Read more hrefs identical in control).
10. Author pale 70/70 white card: brand mark, WRITTEN BY, H2, role, bio ("…most of the judgements below come from" anomaly kept verbatim), pill links How we work → `/ecommerce-management/`, Pricing → `/pricing/`, Talk to us → `/contact/`.
11. Related white 100/100 centred: pill "Keep reading" (fa-signs-post), H2 + sub, 3 cards (hrefs absolute in control, kept verbatim; register slugs), Read the blog → `/blog/` centred below.
12. Final CTA gradient panel: H2, lead, buttons "Have a conversation" → `/contact/` (fa-calendar-days), "See how we work" → `/ecommerce-management/` (fa-arrow-right).

## Corrections (control won over walkthrough/brief)
- Category pill/breadcrumb `/category/operations/`, not `/blog/category/operations/`.
- TOC anchors `#art-…`, not `#three-questions`.
- Hero image inside pale hero section, not a separate white section.
- Strip/service/author/CTA hrefs bare slugs (`/ecommerce-management/`, `/pricing/`, `/about-us/`, `/contact/`), not `/services/…`, `/about/`, `/about-us/how-we-work/`, `/contact-us/`, Calendly `/strategy-call`. Go-deeper title vs Read more hrefs do **not** differ in control.
- Related slugs register slugs absolute (`/ecommerce-growth-assessment/`, `/blog/why-roas-reports-hide-margin-problems/`, `/blog/marketplace-expansion-checklist/`), not walkthrough `/blog/ecommerce-growth-assessment/`, `/blog/agency-roas-report-margin-problem/`, `/blog/marketplace-launch-checklist/`.
- Header CTA walkthrough Calendly `/strategy-call` variant rejected; shared Header untouched.
- Brief-it numbered items have no bold lead-ins in control.

## Variant verdict
Walkthrough paraphrased. 10 fragments ≥25 chars; raw IN 3/OUT 7; clean entity-aware IN 3/OUT 7; OUT-in-REST 0. OUTs are paraphrase artefacts; no wholesale-variant verdict drawable; counts unchanged.

## Images (1 new + 6 reuse slots, all viewed)
- New `public/images/artout-figure.webp` (427,900 bytes; generated + viewed: two colleagues at shared desk reviewing blue charts on laptop, no brand text) — needs GitHub upload. Dead sidecar deleted.
- Reuse: hero `careers-life-team-collaboration.webp` (team around table with laptops; `trk-team.webp` rejected, whiteboard-led); brand mark ×2 repo `logo.svg` crop; related `ecommerce-audit-hero.webp`, `tli-margin.webp` (calculator + spreadsheet; no hands — partial alt match), `artmkt-hero.webp` (warehouse team, exact alt scene).

## Verification (all PASS, clean first run)
- `npm run build` exit 0. verify.py vs localhost:4174: copy **163/163** scoped nodes; links **27/27 exact DOM order** (17 unique); TOC 6, stat cards 3, table rows 8, numbered 11 (3+3+5), bullets 8 (4+4), service cards 3, related cards 3, callouts 2, images 7 naturalWidth > 0 after slow scroll.
- Computed: H1 44 left; hero pale 40/66; body 58/46 white; TOC sticky/top 110; block H2 30 left; body 17.5; callout label blue 12.5; table head navy, shading N/W/P/W/P/W/P/W; badge pale/blue; expert navy; eyebrow pill; deeper 84 white / author 70 pale / related 100 white; CTA gradient + r28 + H2 white 44 centre + section 90/100; breadcrumb; overflow 0 @1440/@390; H1 29 @390; Nine post regression H1 ok, no `.artout-*` classes; literal `\u2014`/`\u2019` in built HTML: 0.
- No build defects caught; no fixes needed.

## Known gaps
- Images matching stand-ins, not pixel-identical (related margin image calculator/spreadsheet without hands vs alt; hero team-collaboration scene vs live meeting table); invented on-screen text/digits possible.
- Brand mark logo crop; related thumbs 3/2 crop; Font Awesome icons vs live e-fas SVGs; container side padding 20 (live) vs family 24; article-block gap 16 approximated; service icon tile 46px inferred.

Not pushed. Next: parent re-verify → upload `artout-figure.webp` → code + records push (175/177).
