# Industries index — extraction note (`/industries/`, Batch 5 page 01 of 11)

- Live page: https://dazzlecommerce.com/industries/ (post-19). Served HTML saved at
  `~/workspace/industries/live-ind.html` (445,484 bytes); page CSS `post-19.css`
  (LiteSpeed, `d5aa00884c50f7d32d69b5206949dc49.css`); walkthrough report at
  `~/workspace/industries/walkthrough-report.md` (browser task d08f2e4d, 2026-12-02
  19:55–19:58 PST); FAQ JSON-LD saved at `~/workspace/industries/faq-jsonld.json`.
- Metadata: title "Industries We Serve | eCommerce Agency by Category"; description
  "eCommerce agency work by industry: fashion, beauty, wellness, home, electronics,
  food, sports, jewelry, automotive and B2B. Ten categories, ten playbooks.";
  canonical https://dazzlecommerce.com/industries/; og:updated_time
  2026-09-04T06:21:23-05:00 → modifiedTime in metadata.
- Structure: 9 top-level sections in served HTML (hero + stats strip + 7):
  1. Hero TEXT-ONLY (no hero photo), bg #F7F9FC, centred. H1 "Category Strategy, Not
     a Recycled Playbook" — live 60px/800/1.15/-1px centred (steps 40px @1024, 33px
     @767), padding 0 250px desktop. Intro 19px/1.6 #5D6675, max-width 800px, centred.
     Buttons: "Get Free Strategy Call" → /book-a-strategy-call/ (primary, homepage
     .btn pill, fa-calendar-days) + "Talk to a Specialist" → /contact/ (btn-outline,
     fa-arrow-right). NO pill.
  1b. Stats strip — SEPARATE white section in live (e-parent c045ec1, padding 72px).
     4 white cards, 4-col grid, gap 24px; value 44px/800/1.0/-1.4px blue #0B5BF4
     (steps 38/34), label 15px/700 DM Sans #1B2437, sub 13px/1.5 #6B7280, all centred;
     card padding 26px 24px, border #E6EBF3, radius 22px. Values: 10 Core industries /
     Where our experience runs deepest; 100+ Brands served / Across D2C and B2B;
     12 Marketplaces / Managed across categories; $48M+ GMV managed / Annualized
     across all verticals.
  2. Industries grid — bg #F7F9FC; pill "Industries We Serve", H2 "Ten categories we
     know properly", intro "Each with its own constraints, benchmarks and list of
     things to fix first." 3-col grid, gap 28px (live). Cards: white, border #E6EBF3,
     radius 22px, padding 26px 24px; icon-box (framed) tile 70px (50px icon, padding
     10px, radius 15px) + H3 21px/800/1.3/-.4px navy (LINKED, colour #091325) with
     22px gap + body 16px/1.65 #5D6675 (11px under H3) + green-check bullets 16px/1.6
     #5D6675 + "See our … work" link 14.5px blue #0B5BF4. Icon + H3 + "See our" link
     ALL go to the same destination. Tile colours (live framed rule, per widget):
     blue #EFF4FD/#0B5BF4, purple #F1ECFE/#8B5CF6, green #E6F6F0/#0D9668, orange
     #FEF0E7/#F97316 — cycle blue, purple, green, orange, blue, purple, green,
     orange, blue, blue. Card bodies are CONTROL copy (walkthrough bodies are
     variant — see verdict). Slugs: /fashion-ecommerce-agency/,
     /beauty-ecommerce-agency/, /health-wellness-ecommerce-agency/,
     /electronics-ecommerce-agency/, /home-furniture-ecommerce-agency/,
     /jewelry-ecommerce-agency/, /sports-fitness-ecommerce-agency/,
     /food-beverage-ecommerce-agency/, /b2b-wholesale-ecommerce-agency/,
     /automotive-ecommerce-agency/. B2B slug is /b2b-wholesale-ecommerce-agency/
     (6× in control; walkthrough's /b2b-ecommerce-agency/ is 0×). Bullets: 4 each
     except Automotive (3).
  3. Challenges — white; pill "Industry-Specific eCommerce Challenges", H2 "Why
     generic strategies underperform", intro "Six structural differences that make a
     one-size playbook expensive." 3-col grid, gap 28px. Cards same shell; tile 56px
     (26px icon, padding 15px, radius 15px); colours blue, purple, orange, green,
     blue, purple. Bodies are CONTROL copy (walkthrough tails are variant).
  4. How We Adapt — bg #F7F9FC; pill "How We Adapt Our Strategy", H2 "The same
     system, tuned to your category", intro "Four adjustments we make before any
     channel work begins." 4-col grid, gap 26px. Step cards: 46px blue badge
     (radius 13, white 17px/800 number "01"–"04") + H3 21px + body 16px/1.65.
     Bodies are CONTROL copy (walkthrough bodies are variant).
  5. Platforms & Channels — white; pill "Platforms & Channels We Work With", H2
     "Wherever your category’s demand actually lives", intro "Some categories are
     marketplace-dominated, others are brand-led. The channel mix should follow the
     demand, not the agency’s preference." 6-col grid, gap 18px; tiles centred, NO
     LINKS in control (verified: 0 <a> inside any tile widget). Tile: 70px pastel
     box (40px logo, padding 15px, radius 15px); H3 16px/800 navy; sub 12px/1.65
     #6B7280. Pastel bgs (live): Shopify #F4F8EC, Amazon #FFF5E5, WooCommerce
     #F2EEF7, Walmart #E5F1FB, eBay #FCEAEB, Etsy #FEEEE5. Logos via shared
     components/PlatformLogo.tsx (real logos supplied by Alif).
  6. Success Stories — bg #F7F9FC; SPLIT-LEFT header (52% text col + image right,
     family split): pill "Industry Success Stories" LEFT, H2 "Category constraints,
     solved" LEFT, intro "Three examples of what industry-specific work looks like
     in practice." LEFT; 3 green-check lines 16px/1.6 #5D6675; buttons "Read the full
     case studies" → /case-studies/ (primary, fa-arrow-right) + "Talk about your
     category" → /contact/ (btn-outline, fa-arrow-right). ONE photo right:
     indx-stories.webp, alt "Retail products merchandised across multiple
     eCommerce categories" (live alt verbatim — generic, does not match the specific
     scene). Live file /2026/08/industries-success-stories.webp (900×601, viewed):
     apparel retail store interior — shirt racks (blue, pink, grey, red) left/right,
     wooden shelving centre holding shoes, bags, boxes, central display table with
     folded clothes, blue triangular wall decoration, pendant lights, concrete floor.
     Live photo carries brand text ("U.S. NAVY", "BAGGAGE" sign, maple-leaf shirt)
     — OMITTED in the generation per family rule.
  7. FAQ — white; pill "Industries FAQs", H2 "Category questions we get asked most";
     TEN questions (not 8), answers from JSON-LD in served HTML. FaqAccordion with
     rotateIcon, 70%/max-width 880px centred (plt FAQ rules).
  8. CTA — gradient panel (final-cta-blue), NO pill; H2 "Tell us about your
     category"; body CONTROL: "Book a free strategy call and we will benchmark you
     against your vertical — conversion rate, AOV, return rate, repeat interval and
     CAC — then tell you which numbers are genuinely a problem." Buttons: "Book Your
     Free Strategy Call" → /book-a-strategy-call/ (btn-light, fa-calendar-days) +
     "Explore Our Services" → /services/ (transparent .btn, white border,
     fa-arrow-right). 3 reassurance lines, pale checks #CFE0FC, text #CFE0FE:
     "Free 30-minute call" / "No long-term contracts" / "Actionable audit you keep".

## Variant verdict
- verdict.py (in ~/workspace/industries/) greps the WALKTHROUGH's own full sentences
  against live-ind.html, entity-aware: **84 IN / 32 OUT of 116** (raw; no link-split
  artifacts in the OUT list — all OUTs are genuine variant rewrites).
- OUT: all 10 §2 card bodies; B2B slug /b2b-ecommerce-agency/; all 6 §3 bodies; all
  4 §4 step bodies; §5 intro tail; FAQ answers A3, A4, A6, A7, A8, A9, A10; CTA
  body tail; walkthrough footer intro (short form); "GET THE BENCHMARKS" (walkthrough
  says it does NOT exist on this page — confirmed absent in control; the clone keeps
  the shared Footer's benchmarks button per the standing decision).
- IN: hero H1/intro/buttons, all 4 stats, §2 H2/intro, all bullets, all "See our"
  links, §3/§4 pills+H2+intros, §5 pill+H2+tiles, §6 whole section, FAQ Q1–Q10 +
  answers A1, A2, A5, CTA H2/buttons/reassurance lines, header CTA /30min.
- Clone uses CONTROL copy throughout. This is a WHOLESALE variant (variant rewrote
  card bodies, challenge/step bodies, 7 of 10 FAQ answers and the CTA tail).
- Footer: shared Footer already carries the current LONG live intro (verified present
  in control) — Footer NOT changed.

## CSS notes (live post-19.css, element ids in probe2/3/4/5 outputs)
- All icon-box widgets are elementor-view-FRAMED → pale tile + coloured icon (the
  stacked rule's solid colours do NOT apply here). §2/§3 tile colours above are the
  framed-rule values. Live §2/§3/§5 icons are hand-drawn/brand SVGs (the §2 icons
  are EMPTY 24×24 SVGs in served HTML) — clone uses closest Font Awesome icons in
  the live tile colours. Pill icons are closest FA equivalents (live pill icons are
  inline SVGs not legible as FA names): Industries fa-layer-group, Challenges
  fa-triangle-exclamation, Adapt fa-sliders, Platforms fa-diagram-project, Stories
  fa-award, FAQs fa-circle-question.
- Live section padding is 72px; clone follows the family (.plt-*) pattern: content
  sections 100px (72/56 steps), hero 86/90, stats strip 72px (live value — stat
  band, not a content section). Live H1 is 60px (steps 40/33) — used as live.
  Live grids: §2/§3 3-col gap 28px, §4 4-col gap 26px, §5 6-col gap 18px (→3 @1024,
  →2 @767), stats 4-col gap 24px. §6 split uses the family 52%/43% grid.
- FAQ accordion live values (17px titles, 22px 26px padding, border #E6EBF3,
  radius 16px, hover/open #B7CEFB) match the .plt-* FAQ rules mirrored here.

## Images
- 1 generated photo: public/images/indx-stories.webp (1920×1280, 485,904 bytes) —
  apparel retail store interior matching the VIEWED live scene; no brand text.
  Live source file /2026/08/industries-success-stories.webp was viewed, never
  hotlinked or copied.
- 6 platform logos reused from shared components/PlatformLogo.tsx (real logos
  supplied by Alif): platform-shopify/amazon/woocommerce/walmart/ebay/etsy.webp.
- No other images on the page.

## Verification (local, parent re-ran build exit 0)
- Build exit 0. verify.py: copy audit 158/158 vs control; FAQ questions 10/10;
  links main 14/14 exact, 0 external; literal \u2014 / \u2019 = 0/0; 0 hotlinks.
- measure.py (Playwright, slow scroll + settle): H1 60px centred offset 0 @1440
  (40px @1024, 33px @390); 7 H2s 44px (36/30 steps), 6 centred offset 0, §6 left
  by design; 6 pills offset 0 except §6 left by design; FAQ widths 806/859/342;
  overflow 0 @1440/@390, 245 @1024 (known header-only overflow, all pages);
  images 7/7 naturalWidth (6 logos + indx-stories 1920×1280); 9 sections.
- Screenshots: shot-hero.png, shot-grid.png, shot-stories.png, shot-stories2.png,
  shot-plat.png, shot-faq.png, shot-cta2.png — all sections visually checked.

## Known gaps
- §2/§3/§5 icons are closest Font Awesome equivalents, not live's hand-drawn/brand
  SVGs (live §2 icons are empty SVGs in served HTML; §5 uses real brand marks —
  clone uses the real supplied logos there).
- Pill icons are closest FA equivalents (live pill icons not identifiable from HTML).
- Stats strip padding is 72px (live) rather than the family 100px — deliberate,
  documented above.
- FAQ questions render as <button><span> vs live H3 (family pattern).
- Shared Footer shows only phone +1 (555) 010-2400; live page shows no second number
  (walkthrough confirms).
