# Why eCommerce Audits Find the Wrong Problem — extraction (page 176 of 177; Blogs 10 of 11; final-6 page 5)

Route `app/blog/why-ecommerce-audits-find-the-wrong-problem/page.tsx`, `.artaud-*` prefix (grep-verified free, 0 hits before build; block inserted immediately before `/* Footer */`, after `.artout-*`; one added rule `.artaud-strip-text a` for the strip inline link, sibling strip had none).

## Control
- Plain live URL served HTTP 200, 362,523 bytes (`live-aud.html`); WP REST posts endpoint 101,824 bytes (`live-rest.json`). Walkthrough browser task bfbeae6b, 2026-12-14 08:38–08:41 PST (`walkthrough-report.md`, summary form).
- No `<main>`; scoped to `data-elementor-type="wp-post"` (elementor-494): **175 scoped text nodes**, 28 hrefs (20 unique), 7 image slots (14 img tags incl. lazy placeholders), 0 real `<table>`, no FAQPage JSON-LD (Place/Organization/WebSite/ImageObject/BreadcrumbList/WebPage/Person/BlogPosting), "desktop" only inside data-settings (sticky_on).
- Title "Why Most eCommerce Audits Find the Wrong Problem"; meta desc "Most audits return forty findings and no answer. The case for diagnosing in a fixed order, and why a finding at point nine means nothing if point one is broken."; twitter label1 "Written by" / data1 "Dazzle Commerce" via metadata `other`, confirmed in built HTML.

## CSS proof
- 29 LiteSpeed files fetched to `css/`. Normalised rule-set comparison (post id + element ids normalised): elementor-494 **165 rules** vs Outsource elementor-501 **165 rules**; only-aud 0, only-out 0. Template identical; `.artout-*` mirrored 1:1 renamed to `.artaud-*`.
- Sections by data-id: hero `b77368d` id `audit-hero` pale #F7F9FC 40/66; body `e1596d0` id `audit-body` white 58/46; go-deeper `08c1ac8` id `audit-resources` #FFF 84/84; author `a540396` id `audit-author` pale 70/70; related `3599e3d` id `audit-related` white 100/100; CTA section `a225def` 90/100 containing gradient panel `54ce244` (data-settings background gradient; LiteSpeed `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28) — gradient proved by DOM containment of CTA H2 "Want this run properly on your account?".
- Sticky TOC `4920605` data-settings: sticky top, offset 110, desktop, parent yes; column 26% / article 66% (family values, identical CSS).
- Expert panel navy #091325 + pale strip (inline link + button); table head navy, row shading W/#F7F9FC alternating (13 rows incl. head: N,W,P,W,P,W,P,W,P,W,P,W,P); td-first left, td-mid centre (both mid columns).
- No inline `<style>` blocks in scope; no image-aspect override found.
- Icons from control DOM: go-deeper pill fa-signs-post; service cards fa-diagram-project / fa-chart-line / fa-store; related pill fa-forward; related button fa-arrow-right; CTA fa-calendar-days + fa-arrow-right. (Pill icons swapped vs Outsource sibling — control wins.)

## Structure built (all copy from scoped control nodes)
1. Hero pale left (stacked, not two-col): breadcrumb Home › Resources › Insights › Operations › Why audits find the wrong problem; pill Operations → `/category/operations/`; H1 44 left; standfirst; meta row (brand mark, The Dazzle Commerce Team, eCommerce Management & Marketing, Updated 5 September 2026, Reading time 7 min read); hero image + caption inside pale hero.
2. Body white, sticky TOC (ON THIS PAGE, 6 anchors `#art-…`) / article; intro 2 paras (strong mid-sentence "what is the binding constraint…?"); KEY TAKEAWAY callout.
3. H2 Why the sequence matters more than the checklist: 3 paras.
4. H2 The order we work in, and why it is fixed: intro; div table Audit point|Layer|What clears it × 13 rows; threshold note para.
5. H2 The four layers underneath the order: intro; numbered badge list 4 (strong lead-ins Foundations/Demand/Conversion/Retention); figure image + caption.
6. H2 What the audit usually finds: intro; stat cards 3 (~70% / 3 / 18 months); disclaimer caption; 2 paras; EXPERT VIEW navy panel, attribution "Dazzle Commerce · eCommerce Management team"; pale strip with inline link "eCommerce Growth Assessment" → `/ecommerce-growth-assessment/` + button "How our management works" → `/ecommerce-management/`.
7. H2 Running a diagnosis yourself: intro; numbered steps 6 (plain, no strong lead-ins); closing para.
8. H2 Turning findings into a plan: intro; bullets 3 (strong lead-ins); BEFORE YOU COMMISSION ANOTHER AUDIT callout.
9. Go deeper white 84/84, centred header: pill "Go deeper" (fa-signs-post), H2 "Where a diagnosis usually points next" + sub; 3 service cards (fa-diagram-project eCommerce Management → `/ecommerce-management/`; fa-chart-line Conversion Rate Optimisation → `/conversion-rate-optimization/`; fa-store Marketplace Management → `/marketplace-management-marketing/`; title and Read more hrefs identical in control).
10. Author pale 70/70 white card: brand mark, WRITTEN BY, H2, role, bio, pill links How we work → `/ecommerce-management/`, Case studies → `/case-studies/`, Talk to us → `/contact/`.
11. Related white 100/100 centred: pill "Keep reading" (fa-forward), H2 + sub, 3 cards (hrefs absolute in control, kept verbatim; register slugs), Read the blog → `/blog/` centred below.
12. Final CTA gradient panel: H2, lead, buttons "Book a growth audit" → `/ecommerce-audit/` (fa-calendar-days), "See how we work" → `/ecommerce-management/` (fa-arrow-right).

## Corrections (control won over walkthrough/brief)
- Category pill/breadcrumb `/category/operations/`, not `/blog/category/operations/`.
- TOC anchors `#art-…`, not `#sequence-over-checklist` etc.
- Hero stacked with image inside pale hero, not two-col right image; go-deeper white #FFF, not pale.
- CTA bare slugs `/ecommerce-audit/` + `/ecommerce-management/`, not Calendly `/growth-audit` + `/how-we-work/`. Header CTA walkthrough Calendly `/strategy-call` variant rejected; shared Header untouched.
- Related slug register slug absolute (`/blog/why-roas-reports-hide-margin-problems/`), not walkthrough `/blog/agency-roas-report-margin-problem/`.
- Author "How we work" → `/ecommerce-management/` confirmed in control (walkthrough correct here).

## Variant verdict
Walkthrough paraphrased. 11 fragments ≥25 chars; raw IN 7/OUT 4; clean entity-aware IN 7/OUT 4; OUT-in-REST 0. OUTs are paraphrase artefacts; no wholesale-variant verdict drawable; counts unchanged.

## Images (0 new + 7 reuse slots, all viewed/known scenes)
- Hero `ecommerce-audit-hero.webp` (exact alt scene); figure `how-we-work-audit-figure.webp` (hands pointing at printed charts, team working through findings — viewed, matches alt; heavy invented on-screen text); brand mark ×2 repo `logo.svg` crop; related `tli-margin.webp` (calculator + spreadsheet; no hands — partial alt match), `careers-life-team-collaboration.webp` (team around table with laptops), `gdx-pdp.webp` (shopper comparing product details, exact alt scene).
- No new image generated; no GitHub image upload needed.

## Verification (all PASS, clean first run)
- `npm run build` exit 0. verify.py vs localhost:4174: copy **175/175** scoped nodes; links **28/28 exact DOM order** (20 unique); TOC 6, stat cards 3, table rows 13, numbered 10 (4+6), bullets 3, service cards 3, related cards 3, callouts 2, images 7 naturalWidth > 0 after slow scroll.
- Computed: H1 44 left; hero pale 40/66; body 58/46 white; TOC sticky/top 110; block H2 30 left; body 17.5; callout label blue 12.5; table head navy, shading N,W,P,W,P,W,P,W,P,W,P,W,P; badge pale/blue; expert navy; eyebrow pill; deeper 84 white / author 70 pale / related 100 white; CTA gradient + r28 + H2 white 44 centre + section 90/100; breadcrumb; overflow 0 @1440/@390; H1 29 @390; Outsource post regression H1 ok, no `.artaud-*` classes; literal `\u2014`/`\u2019` in built HTML: 0.
- No build defects caught; no fixes needed.

## Known gaps
- Images matching stand-ins, not pixel-identical (figure heavy invented audit text/digits; related margin image calculator/spreadsheet without hands vs alt; related team-collaboration scene vs live meeting table).
- Brand mark logo crop; related thumbs 3/2 crop; Font Awesome icons vs live e-fas SVGs; container side padding 20 (live) vs family 24; article-block gap 16 approximated; service icon tile 46px inferred.

Not pushed. Next: parent re-verify → code + records push (176/177); no image upload needed.
