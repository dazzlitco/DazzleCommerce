# Jewelry & Accessories — extraction note (Batch 5 page 09)

Route: `app/jewelry-ecommerce-agency/page.tsx` (1,229 lines) · CSS: `.jwl-*` block (177 lines) in `app/globals.css` immediately before `/* Footer */` · Images: 8 × `public/images/jwl-*.webp`
Metadata: title "Jewelry eCommerce Agency | Accessories Growth", canonical https://dazzlecommerce.com/jewelry-ecommerce-agency/, modifiedTime 2026-09-04T06:07:26-05:00, "Time to read" 9 minutes.
Spelling: "Jewelry" (US) in headings/titles, "jewellery" (UK) in body copy — preserved exactly.

## Variant verdict — WHOLESALE (70th)
verdict.py: 29 IN / 32 OUT of 61 walkthrough-string checks (raw). The 2 href checks in that script were tag-strip artifacts; raw-HTML href checks confirm control slugs (/email-retention-marketing/ 4×, /shopify-agency/ 4×, real blog URLs 0×). Walkthrough (browser task b32428b2) is a wholesale A/B variant: hero pill, hero stat layout, §2 icon tiles + 3 card bodies, §3 card-06 href + closing line, §4/§5/§6/§7/§8/§9/§10/§12/§13/§14 intros and paras, §15 insight hrefs + file names, FAQ Q3–Q8, CTA body tail — all differ from control. Control (live-jewelry.html, 521,338 bytes) is canonical throughout; copy in the clone is 100% control.

## Control-proven structure (17 sections)
Hero: pill chip EXISTS (fa-shield-halved, "Jewelry & Accessories") — walkthrough "no pill" FALSE. H1 LEFT 53px "A Jewelry & Accessories eCommerce Agency Built on Trust and Presentation". Sub-copy (not intro para). 3-check list. Buttons: "Book a jewellery growth audit" → /ecommerce-audit/ (NOT Calendly — only 1 calendly href in the whole served HTML, the header CTA; the walkthrough's Calendly claim is FALSE), "See pricing" → /pricing/. Standard family 2×2 stat grid overlapping image bottom (+51% / +36% / +2.2x / 3.1x) — walkthrough "left-aligned row" FALSE. Live hero stat cards contain value + label only (no icon widgets), same as Sports live; clone keeps the family 33×33 solid-blue icon tiles per the established family pattern.
§2 Problem: 8 cards, SOLID ORANGE #F97316 56px tiles (framed, pale #FFF1E7 icons) — walkthrough "no icons" FALSE. Icons: Photography fa-gem, Scale fa-ruler-combined, Trust fa-shield-halved, Gifting fa-gift, Metal fa-boxes-stacked, Long consideration fa-clock, Losing search fa-magnifying-glass, Returns fa-rotate-left. H2 CENTER.
§3 Services: 8 numbered cards (H6 01–08 + 46px icon tiles, family pattern), titles linked to settled bare slugs. Card 06 "Email & Retention" → /email-retention-marketing/ (walkthrough's /email-marketing/ is 0× in control). Card 08 body has inline link "Macro product photography" → /ecommerce-creative-content/; title also → /ecommerce-creative-content/. Closing: "…The service pages hold the full methodology, deliverables and pricing." (walkthrough "full detail" is variant).
§4 Journey: strip has SEVEN labels (Occasion/Inspiration/Consider/Trust/Personalise/Purchase/Gift) but only SIX detail cards (no Purchase card). Detail icons 46px blue: Occasion fa-calendar-days, Inspiration fa-lightbulb, Consider fa-gem, Trust fa-shield-halved, Personalise fa-wand-magic-sparkles, Gift fa-gift. Pill fa-user-group.
§5 Merchandising: CENTERED header (walkthrough "H2 LEFT" FALSE) + split body: text col 52% (para 2 + 8-check list + button "See our creative & content work" → /ecommerce-creative-content/), image col 43% (image + caption 13px centered "Materials, craftsmanship, detail, photography, trust, story — the six things that justify the price."). Pill fa-users.
§6 Acquisition: split header, text col FIRST (pill fa-magnifying-glass + H2 left + intro), image col second (ONE image only — the jewelry-conversion file belongs to §7; walkthrough's "second image in §6" FALSE). 3 cards with 46px blue tiles: Organic fa-seedling, Paid fa-bullhorn, Inspiration channels fa-image. Closing links: /ecommerce-marketing/, /ecommerce-seo/, /ecommerce-ppc/.
§7 Conversion: image col FIRST (jwl-acquisition-2), text col second. 3 cards, 46px blue tiles: Discovery & style fa-boxes-stacked, Presentation & confidence fa-gem, Trust & checkout fa-shield-halved. Closing: "Every change is measured on conversion rate, average order value and return rate together."
§8 Gifting (NEW vs Fashion/Beauty/Health/Furniture/Electronics/Food/Sports): CENTERED header (walkthrough "left" FALSE) + split body image-left/text-right: image + occasion line 13px centered "Wedding, anniversary, birthday, holiday, Valentine's, Mother's Day — each one is a campaign, not a banner.", text col (para 2 + 8-check list + link "See how we run store management" → /ecommerce-management/ verified in control). Pill fa-compass.
§9 Retention: H2 CENTER (resolves walkthrough's "center/left" ambiguity). 6-step timeline (First purchase / Delivery / Wear / Next occasion / Collection / Advocacy), 4 cards with 46px blue tiles: Lifecycle messaging fa-envelope, Collection building fa-gem, Advocacy fa-star, Measurement fa-chart-line. NO closing line. Pill fa-envelope-open-text.
§10 Platforms: 3 groups DTC / Marketplaces / Sourcing & B2B. Marketplaces order Etsy FIRST (Etsy, Amazon, eBay, Walmart, TikTok Shop). Sourcing & B2B = Alibaba.com, 1688, Made-in-China, DHgate. Group icons: DTC fa-store, Marketplaces fa-globe, Sourcing & B2B fa-industry. ALL platform links are the settled agency slugs (walkthrough's /platforms/<slug>/ claim FALSE). Closing links: /marketplace-management-marketing/ + /platforms/. Pill fa-screwdriver-wrench.
§11 By business model: 8 DIV rows, 0 `<table>`; navy #091325 header band (radius 14px 14px 0 0, padding 16px 26px, white 14px/700 H4s) — same as Sports. Pill fa-map-location-dot.
§12 Framework: 6 numbered steps (Understand/Audit/Strategize/Execute/Optimize/Scale), family 46px blue badges. Pill fa-diagram-project.
§13 Why Us: 8 cards with 46px solid-blue icon tiles: eCommerce-first expertise fa-store, Presentation as strategy fa-gem, Multi-channel growth fa-diagram-project, Management plus marketing fa-gears, Trust built deliberately fa-shield-halved, Occasion planning fa-gift, Long-window measurement fa-chart-simple, Scalable systems fa-arrow-up-right-dots. Pill fa-award.
§14 Results: case titles PLAIN H3 NOT linked (navy rule N/A). Buttons "Read the full case studies" → /case-studies/, "See the portfolio" → /portfolio/. "Lumen Atelier" → /lumen-atelier-fashion-ppc-shopify-usa/, "See all six" → /case-studies/. Case Challenge/Strategy texts are the CONTROL versions (walkthrough's were variant/truncated). Metrics: Case 1 +36% Conversion rate / -24% Return rate / +51% Revenue; Case 2 +62% Qualified enquiries / 3.1x Blended ROAS / +28% Order value; Case 3 +2.2x Occasion revenue / -19% Peak CPA / +44% Annual revenue. Intro: "…named brands are withheld under NDA." Pill fa-chart-line.
§15 Insights: titles ALL → /blog/ (walkthrough's real blog URLs are FALSE — 0× in control). "Read the blog" → /blog/. Pill fa-book-open.
§16 FAQ: 8 questions, answers from live JSON-LD ONLY (Q1/Q2 match walkthrough; Q3–Q8 differ — walkthrough FAQ is variant). Q5 answer has an inline link "Etsy shop management" → /etsy-shop-management/ (accordion DOM). Section id="faqs" (live anchor #faqs). Pill fa-circle-question.
§17 CTA: NO pill; H2 center "Tell us about your collection"; body ends "…where presentation and trust are costing you orders." (walkthrough "costing you revenue" is variant). Buttons: "Book a jewellery growth audit" → /ecommerce-audit/ + "See pricing and packages" → /pricing/.

## Pill icons (16, control-verified)
hero fa-shield-halved, §2 fa-triangle-exclamation, §3 fa-layer-group, §4 fa-user-group, §5 fa-users, §6 fa-magnifying-glass, §7 fa-arrow-trend-up, §8 fa-compass, §9 fa-envelope-open-text, §10 fa-screwdriver-wrench, §11 fa-map-location-dot, §12 fa-diagram-project, §13 fa-award, §14 fa-chart-line, §15 fa-book-open, §16 fa-circle-question.

## Images (8, all real files /2026/09/ — walkthrough's /2026/01/ URLs all wrong)
- jwl-hero.webp ← jewelry-hero.jpg — warm gold display: bracelet stands, ring rolls, framed displays. Alt: "A jewellery display case filled with rings and necklaces"
- jwl-merchandising.webp ← jewelry-craftsmanship-1024x731.jpg — blonde woman jeweller at workbench, chain necklace + statement ring, hands working. Alt: "A jeweller working on a piece at a workbench"
- jwl-acquisition.webp ← jewelry-acquisition-1024x731.jpg — diamond necklace on black mannequin bust; perfume bottle at left (brand-ish label omitted in generation). Alt: "A diamond necklace displayed on a mannequin bust"
- jwl-acquisition-2.webp ← jewelry-conversion-1024x731.jpg — large brown gemstone ring on grey cone stand, necklace below, dark moody (§7). Alt: "A necklace and ring photographed in close detail"
- jwl-gifting.webp ← jewelry-gifting-1024x684.jpg — ALT MISMATCH: alt says "A gift box lined with white tissue paper" but the viewed scene is a jewellery display case with rings on white stands and a necklace bust, cool blue/teal tones with bokeh lights. Generation matches the VIEWED scene; alt kept verbatim.
- jwl-insight-seo.webp ← jewelry-insight-seo-1024x731.jpg — assortment of rings on beige display stands. Alt: "An assortment of jewellery laid out on a table"
- jwl-insight-cro.webp ← jewelry-insight-cro-1024x731.jpg — jeweller heating metal with a torch at a workbench, flame on soldering block. Alt: "A jeweller heating metal with a torch at a workbench"
- jwl-insight-retention.webp ← jewelry-insight-retain-1024x731.jpg — gold teardrop pendant necklace on white mannequin bust, orange flowers blurred at left. Alt: "A necklace displayed on a white mannequin"
All 8 live files viewed before generation; generations are matching stand-ins, not pixel-identical.

## Verification (local, Playwright venv ~/.venvs/sbs/bin/python)
- Build: exit 0; route /jewelry-ecommerce-agency/ in output; literal \u2014 / \u2019 in built HTML = 0.
- verify.py (control-copy.txt, 283 sentences): COPY 260/283 raw — all 23 misses are the 8 collapsed FAQ answers, confirmed present in built HTML (sampled fragments 1× each) and by the open-each-FAQ check: 8/8 match JSON-LD exactly. True copy 283/283.
- LINKS: 31/31 expected hrefs present; forbidden list clean except /contact/ ×4 — all four are shared Header/Footer chrome (nav, mobile nav, footer), none from the page body.
- IMAGES: 8/8 naturalWidth > 0 on slow full-page scroll (fast scroll left 5 at nw=0 — known lazy-load artifact).
- FAQ widths: 806 / 859 / 342 @1440/1024/390 — exact.
- OVERFLOW: 0 @1440, 245 @1024, 0 @390 — the 245px @1024 is the known shared-header overflow (header-actions/phone/CTA), flagged to Alif 2026-11-30; page body clean.
- H1 53px LEFT (32px @390 step); H2s 44px CENTER except §6/§7 split heads LEFT (30px @390); pill center offsets 0 except hero (-75, left hero column) and §6/§7 (-110, split-head text column) — both by design.
- 17 sections in DOM. Screenshots: hero, §2, §11, §14 visually checked.

## CSS notes
- `.jwl-*` block mirrors the Sports `.sft-*` block 1:1 (renamed), plus `border-radius: 14px 14px 0 0` on `.jwl-model-row-head` (live §11 header row radius).
- Family pill fix extended: `.jwl-split-head-text .eyebrow` added to the existing selector (line 8897).
- §8 Gifting reuses the Sports §8 image-left/text-right split layout; §5 reuses the Sports §5 text-left/image-right split.

## Diffs vs family pattern (documented)
- Hero audit button → /ecommerce-audit/ (family standard) — the brief's Calendly claim was the walkthrough's variant; control has /ecommerce-audit/.
- §4 journey has 6 detail cards (not 7) with Purchase as a strip label only.
- §8 Gifting is new; §10 third group is Sourcing & B2B with fa-industry icon.
- Insight image file names are seo/cro/retain (not photography/craftsmanship/gifting).
- Service/framework step numbers are the family 46px blue badge; live uses small blue text (carried over from Fashion).
