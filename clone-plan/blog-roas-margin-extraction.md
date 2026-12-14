# Why ROAS Reports Hide Margin Problems — extraction (page 177 of 177; Blogs 11 of 11; final-6 page 6, LAST page)

Route `app/blog/why-roas-reports-hide-margin-problems/page.tsx`, `.artroas-*` prefix (grep-verified free, 0 hits before build; block inserted immediately before `/* Footer */`, after `.artaud-*`; Audits strip inline-link rule dropped — this strip has no inline link).

## Control
- Plain live URL served HTTP 200, 361,197 bytes (`live-roas.html`); WP REST posts endpoint 100,819 bytes (`live-rest.json`). Walkthrough browser task 51db112d, 2026-12-14 09:00–09:03 PST (`walkthrough-report.md`, summary form).
- No `<main>`; scoped to `data-elementor-type="wp-post"` (elementor-503): **167 scoped text nodes**, 27 hrefs (18 unique), 7 image slots (14 img tags incl. lazy placeholders), 0 real `<table>`, no FAQPage JSON-LD (Place/Organization/WebSite/ImageObject/BreadcrumbList/WebPage/Person/BlogPosting), "desktop" only inside data-settings (sticky_on). Questions section is a static numbered list, not FAQ.
- Title "Why Your ROAS Report Hides a Margin Problem"; meta desc "ROAS ignores returns, carriage and platform fees. Here is how to rebuild the report around contribution margin without losing the channel view."; twitter label1 "Written by" / data1 "Dazzle Commerce" via metadata `other`, confirmed in built HTML.

## CSS proof
- 29 LiteSpeed files fetched to `css/`. Normalised rule-set comparison (post id + element ids normalised): elementor-503 **165 rules** vs Audits elementor-494 **165 rules**; only-roas 0, only-aud 0. Template identical; `.artaud-*` mirrored 1:1 renamed to `.artroas-*`.
- Sections by data-id: hero `dfb2fdf` id `roas-hero` pale #F7F9FC 40/66; body `80c15e8` id `roas-body` white 58/46; go-deeper `34a0982` id `roas-resources` #FFF 84/84; author `078dbff` id `roas-author` pale 70/70; related `1cb36f7` id `roas-related` white 100/100; CTA section `c68c876` 90/100 containing gradient panel `e8abfb7` (data-settings background gradient; LiteSpeed `linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28) — gradient proved by DOM containment of CTA H2 "Want your reporting rebuilt around margin?".
- Sticky TOC `fb578ff` data-settings: sticky top, offset 110, desktop; column 26% / article 66% (family values, identical CSS).
- Expert panel navy #091325 + pale strip (text + button, no inline link); table heads navy, row shading W/#F7F9FC alternating (table 1, 7 rows incl. head: N,W,P,W,P,W,P; table 2, 5 rows: N,W,P,W,P); td-first left, td-mid centre (both mid columns).
- No inline `<style>` blocks in scope; no image-aspect override found.
- Icons from control DOM: go-deeper pill fa-forward; service cards fa-diagram-project / fa-bullseye / fa-bullhorn; related pill fa-signs-post; related button fa-arrow-right; CTA fa-calendar-days + fa-arrow-right. (Pill icons swapped vs Audits sibling — control wins.)

## Structure built (all copy from scoped control nodes)
1. Hero pale left (stacked, solid pale not fading): breadcrumb Home › Resources › Insights › Operations › ROAS and margin; pill Operations → `/category/operations/`; H1 44 left; standfirst (control version, longer than walkthrough quote); meta row (brand mark, The Dazzle Commerce Team, eCommerce Management & Marketing, Updated 5 September 2026, Reading time 7 min read); hero image + caption inside pale hero.
2. Body white, sticky TOC (ON THIS PAGE, 6 anchors `#art-…`) / article; intro 2 paras; KEY TAKEAWAY callout.
3. H2 What ROAS leaves out: intro; div table Cost|In the ROAS figure?|Why it matters × 7 rows; closing para.
4. H2 Contribution margin, defined once: para; numbered badge list 5 (plain, no strong lead-ins); stat cards 3 (Net / Per order / Contribution); caption.
5. H2 The report to build instead: intro; div table Column|Where it comes from|What it tells you × 5 rows (row 3 "Contribution", not walkthrough "Contribution before ads"); closing para.
6. H2 Blended and channel views do different jobs: intro; bullets 3 (strong lead-ins); figure image + caption.
7. H2 Break-even ROAS is a moving number: para; numbered list 3 (plain); EXPERT VIEW navy panel, attribution "Dazzle Commerce · eCommerce Management team"; pale strip text + button "How our management works" → `/ecommerce-management/` (strip form, not inline-link para).
8. H2 Questions to ask about any report: intro; numbered list 5 (static questions); WHAT A GOOD ANSWER SOUNDS LIKE callout.
9. Go deeper white 84/84, centred header: pill "Go deeper" (fa-forward), H2 "Where this work sits in the practice" + sub; 3 service cards (fa-diagram-project eCommerce Management → `/ecommerce-management/`; fa-bullseye eCommerce PPC & Paid Media → `/ecommerce-ppc/`; fa-bullhorn eCommerce Marketing → `/ecommerce-marketing/`; title and Read more hrefs identical in control).
10. Author pale 70/70 white card: brand mark, WRITTEN BY, H2, role, bio, pill links How we work → `/ecommerce-management/`, Case studies → `/case-studies/`, Talk to us → `/contact/`.
11. Related white 100/100 centred: pill "Keep reading" (fa-signs-post), H2 + sub, 3 cards (hrefs absolute in control, kept verbatim; register slugs, growth assessment at root), Read the blog → `/blog/` centred below.
12. Final CTA gradient panel: H2, lead, buttons "Request a reporting review" → `/contact/` (fa-calendar-days), "See how we work" → `/ecommerce-management/` (fa-arrow-right).

## Corrections (control won over walkthrough/brief)
- Hero solid pale #F7F9FC stacked, not pale-fading; go-deeper and related white #FFF, not pale.
- TOC anchors `#art-…`; category `/category/operations/` confirmed in control.
- Standfirst is the longer control version (adds cost of goods + rebuild sentence), not the walkthrough's shorter quote; expert quote ends "their least profitable", not walkthrough "losing the most money"; questions wording differs ("at a different setting", "have we ever checked?").
- Table 2 row 3 is "Contribution", not "Contribution before ads".
- Expert strip is pale strip + button, not inline-link paragraph.
- Service PPC href `/ecommerce-ppc/`, not walkthrough `/ppc-paid-advertising/`; author "How we work" → `/ecommerce-management/`, not `/how-we-work/`; related growth-assessment href root slug absolute, not `/blog/ecommerce-growth-assessment/`.
- Header CTA walkthrough Calendly `/strategy-call` variant rejected; shared Header untouched.

## Variant verdict
Walkthrough paraphrased. 11 fragments ≥25 chars; raw IN 4/OUT 7; clean entity-aware IN 4/OUT 7; OUT-in-REST 0. OUTs are paraphrase artefacts; no wholesale-variant verdict drawable; counts unchanged.

## Images (1 new + 6 reuse slots)
- New `artroas-figure.webp` (557,280 bytes, generated + viewed: team of three reviewing blue financial charts on tablets in an office, no brand text — matches alt). Dead sidecar deleted. **Needs GitHub upload by parent.**
- Reuse: hero `tli-margin.webp` (calculator + spreadsheet; no hands — partial alt match), brand mark ×2 repo `logo.svg` crop, related `ecommerce-audit-hero.webp` (exact alt scene), `tli-acos.webp`, `tvd-checkout.webp`.

## Verification (all PASS, clean first run)
- `npm run build` exit 0. verify.py vs localhost:4174: copy **167/167** scoped nodes; links **27/27 exact DOM order** (18 unique); TOC 6, stat cards 3, table rows 12 (7+5), numbered 13 (5+3+5), bullets 3, service cards 3, related cards 3, callouts 2, images 7 naturalWidth > 0 after slow scroll.
- Computed: H1 44 left; hero pale 40/66; body 58/46 white; TOC sticky/top 110; block H2 30 left; body 17.5; callout label blue 12.5; table heads navy, shading N,W,P,W,P,W,P + N,W,P,W,P; badge pale/blue; expert navy; eyebrow pill; deeper 84 white / author 70 pale / related 100 white; CTA gradient + r28 + H2 white 44 centre + section 90/100; breadcrumb; overflow 0 @1440/@390; H1 29 @390; Audits post regression H1 ok, no `.artroas-*` classes; literal `\u2014`/`\u2019` in built HTML: 0.
- No build defects caught; no fixes needed.

## Known gaps
- Images matching stand-ins, not pixel-identical (hero calculator/spreadsheet without hands vs alt; figure invented chart digits).
- Brand mark logo crop; related thumbs 3/2 crop; Font Awesome icons vs live e-fas SVGs; container side padding 20 (live) vs family 24; article-block gap 16 approximated; service icon tile 46px inferred.

Not pushed. Next: parent re-verify → upload `artroas-figure.webp` → code + records push (177/177, clone complete).
