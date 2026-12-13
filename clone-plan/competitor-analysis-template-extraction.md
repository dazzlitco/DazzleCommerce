# Competitor Analysis Template — extraction and build note

Date: 2026-12-13  
Route: `app/resources/templates/competitor-analysis-template/page.tsx`  
Live URL: https://dazzlecommerce.com/resources/templates/competitor-analysis-template/  
Control: `live-competitor.html` (387,398 bytes), `live-rest.json` (132,503 bytes), `control-text.txt` (180 nodes including the `<main>` artefact; copy-audit target 179/179), LiteSpeed post CSS for post 2096, inline CSS, and `walkthrough-report.md` for structure only.

## Metadata and control facts

- Title: “Competitor Analysis Template for eCommerce (XLSX)”.
- Meta description: “A free eCommerce competitor analysis template: ten competitors across fourteen dimensions, then gap scoring that tells you which gaps are worth closing.”
- Twitter `data1`: “Less than a minute”.
- REST post id 2096, slug `competitor-analysis-template`, modified `2026-09-15T22:11:15`.
- No real `<table>` element; the dimensions comparison is a div table.
- Breadcrumb uses three `›` separators: Home › Resources › Templates › Competitor Analysis Template.
- “desktop” does not occur as body copy outside data settings.
- `/free-ecommerce-audit/`, `/contact/`, `/ecommerce-growth-assessment/`, and `/how-we-work/` do not occur in control `<main>`; `/book-a-strategy-call/` occurs once, in the final CTA.
- Download buttons keep the live href verbatim: `/wp-content/uploads/2026/09/dazzle-competitor-analysis-template.xlsx`. No substitute spreadsheet was generated.

## Structure built

1. **Hero** (`#tplcm-hero`): stacked single column on `#F7F9FC`, padding 40/70; breadcrumb; two plain link pills (Template → `/resources/templates/`, Strategy → `/ecommerce-marketing/`); H1 “Competitor Analysis Template” at 45px left; intro max-width 800px; four-cell white meta bar; download and `#tplcm-contents` anchor buttons at 12px radius; hero image max-width 860px, aspect 16/9 (4/3 at ≤767px), centred caption.
2. **Why** (`#tplcm-why`): `#F7F9FC`, 100/100; centred eyebrow pill, H2 and lead; image 43% left with caption, text 52% right; green checks; closing line. Why image aspect 4/3 (16/10 at ≤767px).
3. **Dimensions** (`#tplcm-dimensions`): white, 100/100; centred pill/H2/lead; div table with navy head row and eight body rows; columns 34%/30%/30%; body shading alternates white / `#F7F9FC`, starting white and ending pale; centred footnote.
4. **Four tabs** (`#tplcm-contents`): white, 100/100; centred pill/H2/lead; four icon cards in a 3-column grid (fourth card alone on the second row, left); solid blue icon tiles with pale icons; blue checks; centred footer line.
5. **How to use it** (`#tplcm-howto`): `#F7F9FC`, 100/100; centred pill/H2/lead; six numbered step cards in a 3-column grid; 46px blue number tiles; centred closing line.
6. **Getting it wrong** (`#tplcm-mistakes`): white, 100/100; centred pill/H2/lead; six icon cards in a 3-column grid; centred footer line.
7. **Download** (`#tplcm-download`): white section, 100/100; `#EFF4FD` panel with 4px `#0B5BF4` left border, radius 4/20/20/4, padding 34/36/36/34; plain DOWNLOAD eyebrow (not a pill); H2 “Competitor Analysis — XLSX” at 26px left; body copy; four-cell meta row; download button using the verbatim XLSX href; note.
8. **FAQ** (`#tplcm-faqs`): white, 100/100; centred Questions pill/H2/lead; eight questions from live JSON-LD and accordion DOM. Only Q7’s answer links, “comparison guides” → `/guides/comparisons/`. FAQ list uses the descendant selector `.tplcm-page.tplcm-faq .faq-list`, width 70%/max-width 880px centred, 88% at ≤1024px, 100% at ≤640px; answers 15.5px/1.72, max-width 70ch.
9. **Related** (`#tplcm-related`): white, 100/100; centred Keep going pill and H2, no lead; three image cards (16/10 images, plain 12px labels, padding 18/18/24); “All guides” outline button → `/guides/` centred below.
10. **Final CTA**: white section padding 90/100 containing the standard `.final-cta-blue` inner-container gradient panel. Gradient containment of the CTA H2 was proved in the control DOM. Computed clone panel: `linear-gradient(125deg, rgb(11, 91, 244), rgb(10, 68, 196))`, radius 28px, padding 72/56; H2 white, 44px, centred. Buttons by DOM position: “Request the Free Audit” → `/ecommerce-audit/`; “Book a Strategy Call” → `/book-a-strategy-call/`.

Section H2s are 44px centred except the download H2 (26px left) and CTA H2 (44px white centred). Responsive family steps are implemented: sections 72px at ≤1024px and 56px at ≤767px; H2 36/30px; H1 35/28px; grids 2 columns at ≤1024px and 1 column at ≤767px; CTA container padding 44/24 at ≤1024px.

## Links

Control `<main>` has 15 anchors and 12 unique hrefs; the clone matches exactly, with no missing or extra hrefs:

- `/`
- `/resources/`
- `/resources/templates/` ×2
- `/ecommerce-marketing/`
- `/wp-content/uploads/2026/09/dazzle-competitor-analysis-template.xlsx` ×2
- `#tplcm-contents`
- `/guides/comparisons/` ×2
- `/resources/templates/ecommerce-audit-template/`
- `/resources/templates/ecommerce-kpi-dashboard-template/`
- `/guides/`
- `/ecommerce-audit/`
- `/book-a-strategy-call/`

There are no external hrefs in control `<main>`.

## Images

All five image slots reuse existing repo images; no new images were generated or uploaded.

| Slot | Live file / alt | Clone image | Note |
| --- | --- | --- | --- |
| Hero | `dzph-9pwlezargc-1024x683.jpg` — “Comparing a printed report against a laptop” | `/images/how-we-work-report.webp` (1920×1280) | Viewed reuse; man comparing printed charts with a laptop. |
| Why | `out-figure-1024x658.jpg` — “Two colleagues reviewing performance data on a laptop at a shared desk” | `/images/tnr-hero.webp` (1920×1280) | Viewed reuse matching the alt scene. |
| Related guides | `cat-hero-1024x640.jpg` — “Laptop showing a search engine results page used to research category page demand” | `/images/resx-category.webp` (1536×1024) | Stand-in: laptop category/search page rather than a literal SERP. |
| Related audit template | `audit-figure-1024x658.jpg` — “Hands pointing at printed data charts while a team works through audit findings” | `/images/how-we-work-audit-figure.webp` (1920×1280) | Viewed reuse matching the alt scene. |
| Related KPI template | `tpl-kpi-1024x731.jpg` — “Laptop showing an eCommerce performance dashboard on a clean desk” | `/images/tlm-dashboard.webp` (1920×1280) | Viewed reuse; laptop dashboard with sofa background as stand-in. |

Alt text is reproduced verbatim from control.

## Corrections proved against control / LiteSpeed

- The walkthrough was paraphrased and was not used for copy. Copy was built from the 179 control text nodes (node 0000 is the `<main>` artefact).
- The download panel is `#EFF4FD`, not merely “pale grey”; it has a 4px blue left border and asymmetric radius 4/20/20/4.
- The final CTA is a gradient panel, proved by DOM containment of the CTA H2, not a solid panel.
- Related section has no lead paragraph.
- Dimensions table shading starts white, alternates pale, and the eighth body row is pale.
- Hero pills have no icons; section eyebrow pills do. The download eyebrow is plain text, not a pill.
- Why-section ticks are green; tab-card ticks are blue.
- FAQ Q7 is the only FAQ answer with a link.
- White sections have no live background rule and are rendered with explicit `#fff` in the clone.

## Defects caught and fixed during verification

- The first `verify.py` run reported one failure in the table-shading assertion: the script expected the last body row to be white. Recounting the eight body rows against LiteSpeed showed the page was correct (white, pale, white, pale, white, pale, white, pale); the assertion was corrected to expect `rgb(247, 249, 252)` for row 8 and the full verify was rerun clean.
- Labelled paragraph specificity was guarded with element-qualified selectors (`p.tplcm-meta-label`, `p.tplcm-step-num`, `p.tplcm-related-label`, `p.tplcm-download-eyebrow`) so descendant paragraph rules do not clobber labels, step numbers, related labels, or the download eyebrow.
- FAQ width uses a descendant selector (`.tplcm-page.tplcm-faq .faq-list`) because `FaqAccordion` renders `.faq-list` inside the section; a compound selector would not match.
- The CTA section does not carry `container`; the gradient is applied to the inner `.container`, matching the shared descendant rule.

## Verification

- `npm run build` exited 0.
- Literal `\u2014` / `\u2019` count in built HTML: 0.
- `verify.py` against `http://localhost:4174/resources/templates/competitor-analysis-template/`: **FAILS: none**.
  - Copy audit: 179/179.
  - Links: 12/12 unique hrefs, 15/15 total anchors, no missing/extra.
  - Cards/rows: tab cards 4, step cards 6, mistake cards 6, table rows 9, related cards 3.
  - FAQ: 8/8 items opened with visible answers; width 806.39px at 1440px viewport and 342px at 390px; answer font-size 15.5px.
  - CTA: gradient, radius 28px, padding 72/56, H2 white/44px/centred.
  - Eyebrow pill, hero pill, meta label, solid icon tile, green/blue ticks, navy table head with alternating shading, download panel, download H2, and step-number tile all passed computed-style checks.
  - Section paddings/backgrounds passed for hero, why, dimensions, contents, how-to, mistakes, download, FAQ, related, and CTA.
  - H1 45px left; section H2 44px centred; hero image width 860px at desktop.
  - Images: 5/5 loaded with non-zero `naturalWidth` after full slow scroll.
  - Horizontal overflow: 0 at 1440px and 0 at 390px.
  - Templates index regression: CTA gradient still present and no `tplcm-` classes on `/resources/templates/`.
- Variant verdict (`verdict.py`): quoted fragments ≥40 chars total 9; raw IN 1 / OUT 8 (89%), OUT-in-REST 0; clean entity-aware IN 1 / OUT 8 (89%), OUT-in-REST 0. The OUT fragments are structural paraphrases from the walkthrough summary, not verbatim page sentences, so no wholesale-variant verdict is drawable and variant counts should not be incremented.

## Known gaps

- Reused images are matching stand-ins, not pixel-identical to live. The related-guides image shows a category/search page rather than a literal search-engine results page; the KPI dashboard image has a sofa background rather than only a clean desk. Hero/why/audit reuses may contain small invented on-screen text or figures.
- Some icons are closest Font Awesome equivalents rather than the live hand-drawn/custom SVGs. Proved live icons were used where identified; tab-card, mistake-card, and Questions icons include approximations.
- FAQ questions render through the shared `FaqAccordion` as buttons rather than live H3s, with no aria-label; this is the established clone gap.
- Footer-line and table-note spacing use the established family pattern where live container gaps do not map one-to-one to clone margins.
- The XLSX download is served from the live WordPress uploads URL verbatim, as instructed for same-to-same behaviour.

## Push status

Not pushed. `STATUS.md`, `RECORD_REGISTER.md`, `MEMORY.md`, Header, and Footer were not edited by this build task.
