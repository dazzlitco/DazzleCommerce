# Sports & Fitness — extraction note (Batch 5 page 08)

Live: https://dazzlecommerce.com/sports-fitness-ecommerce-agency/ (page id 1382)
Fetched: 2026-12-02 (live-sports.html, 522,506 bytes). Walkthrough: browser task b5ea35ae,
cloud Env 1, 2026-12-02 21:40–21:43 PST (walkthrough-report.md).
Route: app/sports-fitness-ecommerce-agency/page.tsx. CSS: `.sft-*` block before
`/* Footer */` in app/globals.css (mirrors the actual `.fdb-*` block, with the
control-proven differences listed under Layout facts). Family pill-fix selector
extended with `.sft-split-head-text .eyebrow` (line 8897).
Metadata: title "Sports eCommerce Agency | Fitness Brand Growth";
modifiedTime 2026-09-04T06:03:39-05:00; twitter:data1 "9 minutes" (family value).

## Variant: 69th WHOLESALE
verdict.py: 317 walkthrough strings → 261 IN / 56 OUT raw; 50 OUTs are artifacts
(12 stat value/label joins — values and labels are separate widgets in control;
26 truncated quotes — full text taken from control; 10 report-prose fragments;
1 link-split "Closest matching case study — NutriBlend…"; 1 footer-intro variant)
→ **true 261 IN / 6 OUT**. The 6 genuine variant strings: hero intro tail,
§2 Problem intro tail, §2 card 5 body, §2 card 8 body, FAQ Q3 answer, FAQ Q6
answer. Clone carries control copy throughout.
FAQ answers from live JSON-LD = accordion DOM (both agree). FAQ Q3 + Q6 are
variant; Q1, Q2, Q4, Q5, Q7, Q8 match the walkthrough verbatim.
NOTE: the compacted session summary carried a WRONG set of FAQ questions/answers
("Why do fitness brands need a specialist eCommerce agency?" etc.) — those do not
appear anywhere on the live page. The build initially used them; caught by the
open-each-FAQ check (1/8 matching JSON-LD) and fixed to the control questions
before verification. Always take FAQ from JSON-LD + accordion DOM, never from a
summary.

## Control-proven corrections to the walkthrough
- Hero HAS a pill chip (icon-list widget da16f9a, fa-bullseye "Sports & Fitness",
  container background #EFF4FD, width fit-content).
- Hero stats are the standard 2×2 grid overlapping the image bottom
  (container 715add9, repeat(2,1fr), margin-top -42px), NOT a row under the hero
  image. Stats: +55% / +43% / +29% / 3.4x.
- §2 Problem cards ALL have orange 56px icon-boxes (solid #F97316, pale #FFF1E7);
  walkthrough's "no visible icons" is false.
- §5 H2 is CENTER (4c8ef92), not LEFT. §§8/9/10/11/12/13 H2s are CENTER, not
  left. Only §6/§7 split heads are left.
- §6 has ONE image (runner, right, in the split head). The shoes image belongs
  to §7 (image-left).
- §8 Community is NEW vs Fashion/Beauty/Health/Furniture/Electronics/Food:
  image-left/text-right split, quote line under the image, 8-check list,
  button → /ecommerce-creative-content/.
- §11 is 8 div rows, 0 `<table>`; the header row is a NAVY #091325 band with
  white 14px/700 DM Sans H4s ("Your business model" / "Where we focus") —
  unlike Food's white header row with 2px navy border.
- §13 Why Us cards DO have 46px solid-blue icon tiles.
- All 8 image URLs are /2026/09/ (walkthrough's /2026/01/ all wrong).
- Hero + CTA audit buttons → /ecommerce-audit/ (not /contact/).
- Footer intro in the walkthrough is a variant short form; shared Footer
  (LONG intro) untouched.
- "Get the benchmarks" is NOT on this live page (footer has The Margin Memo
  only); clone keeps the shared Footer per standing decision.
- §14 case titles are PLAIN H3, NOT linked. "See the portfolio" →
  /portfolio/; NutriBlend → /nutriblend-supplements-retention-uk/;
  "See all six" → /case-studies/.
- FAQ Q6 answer carries an inline link: "health and wellness" →
  /health-wellness-ecommerce-agency/ (from accordion DOM; JSON-LD is plain text).

## Structure (17 sections)
1. Hero — pill fa-bullseye, H1 LEFT 53px, intro (control version), 3-check
   list, buttons → /ecommerce-audit/ + /pricing/, image right (40%), 2×2 stat
   grid (+55% fa-chart-line / +43% fa-repeat / +29% fa-box / 3.4x
   fa-magnifying-glass).
2. Problem — 8 icon-boxes, orange 56px tiles (fa-bullseye, fa-ruler-combined,
   fa-users, fa-calendar-days, fa-boxes-stacked, fa-repeat, fa-magnifying-glass,
   fa-scale-balanced). Intro + cards 1/4/5/6/7/8 bodies are control versions
   (walkthrough rewrote them).
3. Services — 8 numbered cards 01–08, titles linked to settled bare slugs
   (/ecommerce-management/, /ecommerce-marketing/, /ecommerce-seo/,
   /ecommerce-ppc/, /conversion-rate-optimization/, /email-retention-marketing/,
   /ecommerce-development/, /ecommerce-creative-content/), 46px blue icon
   tiles (fa-gears, fa-chart-line, fa-magnifying-glass, fa-bullhorn,
   fa-bullseye, fa-envelope, fa-code, fa-camera). Closing line full tail from
   control: "...hold the full methodology, deliverables and pricing."
4. Journey — strip 7 headings (Goal / Research / Kit up / Purchase / Train /
   Progress / Reorder) + 6 detail cards; Progress has NO detail card.
   Strip arrow icons (fa-arrow-right, 13px) color #D9E1EE.
5. Merchandising — centered header; split text-left (52%) / image-right (43%),
   para 1 + para 2 from control, 8-check list, image + caption
   "Goal → level → kit: three questions that decide what somebody should
   actually buy.", button → /ecommerce-management/.
6. Acquisition — split-head text-left / image-right; 3 cards (Organic fa-seedling
   / Paid fa-bullhorn / Creator & community fa-video), Paid intro from control,
   closing line with 3 inline links → /ecommerce-marketing/, /ecommerce-seo/,
   /ecommerce-ppc/.
7. Conversion — split-head image-left / text-right; intro from control; 3 cards
   (Goal matching fa-bullseye / Fit, spec & confidence fa-ruler-combined /
   Cart & checkout fa-cart-shopping); closing line, no links.
8. Community — centered header; split image-left / text-right; image + quote
   "People who keep training keep buying. Community is a retention channel with
   a content budget."; para 2 from control; 8-check list; button →
   /ecommerce-creative-content/.
9. Retention — centered header; timeline strip 6 labels (First kit / First weeks
   / Habit / Progression / Consumables / Advocacy), arrows 15px #0B5BF4;
   4 cards (Lifecycle messaging fa-envelope / Progression fa-arrow-trend-up /
   Community & loyalty fa-users / Measurement fa-chart-line); NO closing line.
10. Platforms & Marketplaces — 3 groups: DTC commerce (Shopify, WooCommerce,
    BigCommerce, Adobe Commerce, Wix, Squarespace), Marketplaces (Amazon,
    Walmart, eBay, Etsy, TikTok Shop), Regional marketplaces (Daraz, Shopee,
    Lazada, noon, Jumia, AliExpress); all links settled slugs; closing line
    links → /marketplace-management-marketing/ + /platforms/.
11. By business model — 8 div rows (header navy band + 8 rows), 0 `<table>`.
    Row 2 focus from control: "Specification comparison, space and dimension
    clarity, freight-aware merchandising and delivery communication."
12. Framework — 6 numbered steps; intro + step 06 body from control
    ("Push the winning goals, sports, channels and markets, and stop funding
    what only looks good on a dashboard.").
13. Why Us — 8 cards, 46px blue icon tiles (fa-store, fa-bullseye,
    fa-diagram-project, fa-gears, fa-users, fa-camera, fa-calendar-days,
    fa-arrow-up-right-dots). Intro from control.
14. Results — 3 cases, labels CHALLENGE / STRATEGY / SERVICES, titles PLAIN H3
    NOT linked; metric values 26px GREEN #0D9668; buttons → /case-studies/ +
    /portfolio/; extra line "Closest matching case study — NutriBlend, filed as
    Retention + WooCommerce + Wellness + UK. See all six." (NutriBlend →
    /nutriblend-supplements-retention-uk/, "See all six" → /case-studies/,
    filed-as part bold).
15. Insights — 3 cards, titles → /blog/, categories SEO / Conversion /
    Retention (12px/800, letter-spacing 1px, #0B5BF4, title case as written);
    card 1 excerpt from control; button "Read the blog" → /blog/.
16. FAQ — 8 questions from JSON-LD/accordion DOM; answers from JSON-LD
    (Q3 + Q6 are the control versions, walkthrough's are variant); Q6 answer
    has the inline link to /health-wellness-ecommerce-agency/.
17. CTA — gradient panel, H2 "Tell us about your range", body from control
    ("Send us your store, your catalog and the number you want to move. We will
    come back with where the goal-led journey breaks down and what we would fix
    first."), buttons → /ecommerce-audit/ + /pricing/.

## Layout facts (live LiteSpeed CSS, post-1382)
- H1 53px/800/1.1/-1.8px left; H2s 44px/800/1.15/-1px, CENTER except §6/§7
  (text-align:start). Intros 17px/1.7 #5D6675 centered (split-head intros left).
- Section backgrounds: soft #F7F9FC on §1 (hero), §3, §4, §7, §12, §14;
  white elsewhere. Hero section padding 72px (live vars; clone .section 100px
  family pattern — same as Food).
- Hero grid 55%/40% gap 52px; hero image radius 20 + shadow
  0 18px 44px -12px rgb(9 19 37/.22); stat tiles 33px solid blue, values 23px
  blue, labels 12.5px.
- §2 icon-box titles 21px/800, bodies 16px/1.65; icon-box wrapper gap 22px.
- §3 service title row: 46px tile + 18px title; body 15px/1.6; step numbers
  46px blue badges.
- §4 journey card h3 17px/800; strip headings DM Sans 14.5px/700 centered;
  strip arrows 13px #D9E1EE.
- §5/§8 split: text 52%, image 43%, gap 48px; captions/quote 13px/400/#6B7280
  centered; split body 16.5px/1.7.
- §6/§7 acq card h3 18px/800, intro/body 14.5px/1.6; bullets 16px.
- §9 loop labels DM Sans 15px/700; loop arrows 15px #0B5BF4; retention card
  h3 18px/800.
- §10 platform h3 19px/800, body 15px/1.6; platform links 15.5px/700 #0B5BF4.
- §11 rows: model h4 16px/800 (30%), focus p 15.5px/1.6 #5D6675 (70%);
  header row navy #091325 band, H4s DM Sans 14px/700, letter-spacing .4px,
  color #FFF.
- §12 step h3 19px/800, body 15px/1.62. §13 whyus h3 18px/800, body 15px/1.6.
- §14 case h3 21px/800, sub 14.5px #6B7280, labels 11.5px/800 ls 1.1px #0B5BF4
  uppercase; metric values 26px green #0D9668.
- §15 insight h4 12px/800 ls 1px #0B5BF4 (title case, no uppercase transform);
  insight h3 18px/800; excerpt 14.5px/1.6.
- FAQ 70%/880px centered (family pattern).

## Images (8, all 1920×1280 webp, generated from viewed live files)
- sft-hero — group fitness class in a dark gym, blonde woman in grey tank seen
  from behind holding green resistance bands overhead, bright white screen on
  left wall, red/purple accent light. Generated 2352×1008, center-cropped to
  3:2 (screen mostly out of frame) and resized to 1920×1280. Alt verbatim:
  "A group training together in a gym".
- sft-merchandising — two black dumbbells + black resistance-band handles with
  orange-red band, top-down flat lay on weathered wooden planks. Alt verbatim:
  "Dumbbells and a resistance band laid out on a wooden surface".
- sft-acquisition — runner's lower leg mid-stride on asphalt, grey shoe with
  coral/pink accents, yellow road line. Live shoe carries an "asics" tongue
  logo — omitted in generation. Alt verbatim: "A runner mid-stride in training
  shoes".
- sft-acquisition-2 — pair of grey/blue running shoes, bright blue laces,
  orange soles, plain white background, studio shot. Live shoes carry a wave
  logo — omitted in generation. Alt verbatim: "A pair of running shoes on a
  plain background".
- sft-community — five women in a bright brick-walled gym studio doing a
  dumbbell class, pink dumbbells raised overhead, colourful sports bras, black
  leggings. Alt verbatim: "A group class training with dumbbells together".
- sft-insight-seo — man running on a city pavement beside a brown granite
  building, grey sleeveless top, white shoes with red soles, sunglasses. Alt
  verbatim: "A runner training on a pavement in a city".
- sft-insight-conversion — two black hexagonal dumbbells + black weight plates
  on a red rubber gym floor, jump-rope cable in foreground. Alt verbatim:
  "A pair of black dumbbells" (plates + rope also visible).
- sft-insight-retention — group running together indoors on a wooden gym
  floor, motion blur, woman in pink tank top centre, teal/blue tops. Generated
  2736×912, center-cropped to 3:2 and resized to 1920×1280. Alt verbatim:
  "A group running together on a wooden gym floor".
- No ALT mismatches on this page: all 8 live alts match their viewed scenes.
