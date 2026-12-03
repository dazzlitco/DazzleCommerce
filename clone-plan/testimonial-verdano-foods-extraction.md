# Verdano Foods testimonial review — extraction note

Route: `app/testimonials/verdano-foods-review/page.tsx` · CSS prefix `.tvd-*` · 13 sections, NO FAQ, NO stars.
Live: https://dazzlecommerce.com/testimonials/verdano-foods-review/ · Page id 2026 (`elementor-page-2026`).
Title: "Verdano Foods on Working With Dazzle Commerce" · H1: "Verdano Foods on Working with Dazzle Commerce" (lowercase "with").
Meta description (og:description): "William Josh, Operations Director at Verdano Foods, on being told to quote a longer delivery window, and why conversion rose when they did."
Modified: 2026-09-12T21:47:06-05:00 (published 2026-09-12T00:31:19-05:00). "Time to read" 10 minutes (family convention, unverified).

## Control-proven corrections vs walkthrough (walkthrough 2026-12-03, browser task 4492ccdc)
- **CTA is the GRADIENT PANEL, not solid blue.** Inner container 54f5e1e: `background-image: linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28px. Buttons → /book-a-strategy-call/ + /pricing/ (NOT Calendly). Built with the inner-container pattern + `.tvd-page.final-cta-blue .container` ≤1024 override.
- **Hero layout is the family layout** — image BELOW the buttons, full-width (container 58f99ff, padding-top 34px). Walkthrough's "image right of text" FALSE.
- **ALL 11 H2s CENTER 44px** (widget rules center on all 11). Walkthrough's "LEFT except §11 + CTA" FALSE.
- **Eyebrows are icon-list widgets in pill wrappers** (#EFF4FD bg, 1px #DCE8FE border, radius 999px, padding 7px 18px 7px 15px, margin-bottom 6px — identical to the other five pages). Walkthrough's "small blue uppercase text, NO pill" FALSE. Icons in order: headset, layer-group, flag-checkered, route, chart-line, layer-group, layer-group, layer-group, quote-left, users (identical to Sabaa).
- **Expert view is a SEPARATE section** (b526388, padding 56px), navy card #091325, white 18px LEFT quote. Walkthrough's "inside the hero" FALSE.
- **Avatar WJ is LIGHT** (#EFF4FD circle). Walkthrough's "dark circle" FALSE.
- **Hero tags ARE pills** (#EFF4FD, fit-content).
- **ALL links are bare slugs.** "Conversion optimisation" tag → /conversion-rate-optimization/ (NOT /testimonials/?_topic=conversion-optimisation). Case-study links → /verdano-foods-bigcommerce-cro-australia/ (hero "Read the case study", expert note "Verdano Foods case study", §7 "See how these were measured" — NO #measurement anchor, walkthrough FALSE). §11 cards → /conversion-rate-optimization/, /ecommerce-development/, /ecommerce-management/, /email-retention-marketing/ (NOT /services/email-retention/), /bigcommerce-agency/ (NOT /platforms/bigcommerce/). §12 cards → /testimonials/kitchenary-review/, /testimonials/nutriblend-review/, /testimonials/. "All guides" → /guides/ (a BUTTON, white bg, 2px border — same as Sabaa). Hero secondary button is "All client reviews" → /testimonials/ (walkthrough's "Talk to us" FALSE).
- **Walkthrough copy differs from control in two places** (control wins): hero intro ends "…fielding complaints about the ones it took. William Josh on the recommendation that sounded like a mistake." (walkthrough: "…about the delivery promise that followed. Two years of faster couriers and faster services had not fixed either problem."); expert quote third sentence is "Quoting three days and hitting it beat quoting two and missing." (walkthrough: "Quoting the wrong delivery date quickly is still quoting the wrong delivery date."); expert note ends "This line also appears on the Verdano Foods case study." (walkthrough: "…on the case study.").
- **Walkthrough image URLs are ALL 0× in control** (it cited /2025/11/ paths). Real files live at /wp-content/uploads/2026/09/: hero food-retention-1024x731.jpg, §3 cart-hero-1024x640.jpg, §5 uk-channel-growth-1024x684.jpg, §6 au-geography-1024x682.jpg, §12 dzph-d9qnd33cbjs-1024x683.jpg, cs-nutriblend-evidence-1024x731.jpg, res-cases-1024x683.jpg. (Direct curl of the 2025/11 paths returned the site's 404 page.)
- **§11 work-card icons are ASYMMETRIC**: card 1 (case study) none, card 2 chart-line, card 3 code, card 4 none, card 5 envelope-open-text, card 6 none. (Sabaa's asymmetry was cards 1–2 none, 3–6 tiles.)
- **§7 HAS an outcome quote** ("The quoted delivery window got longer during this engagement, not shorter. Conversion still rose.") — rendered as `.tvd-outcome-quote` (Lumen's pattern).
- **Stats are BLUE #0B5BF4 40px** (Plus Jakarta Sans 800, -1.4px): +41% / -23% / +19% / 8 wks.
- **Splits**: §3 TEXT-left/IMG-right (cart-hero), §5 IMG-left/TEXT-right (uk-channel-growth), §6 TEXT-left/IMG-right (au-geography). §4 First has NO image (narrow).
- **§12 lead** is "Six reviews and six case studies, each pair covering the same engagement from opposite sides of the table." (not Sabaa's "Reviews are being published one at a time…").
- Footer intro in the walkthrough is the LONG version — shared Footer untouched.

## Images (viewed live files)
- Hero live file food-retention-1024x731.jpg: close-up cardboard grocery box on a wooden table — leafy greens, large portobello mushrooms, green beans in a bag, bread/crackers, red apple, radishes. The repo's cs-verdano-hero.webp is a DIFFERENT scene (grocery-store shelves) and does NOT match — generated NEW tvd-hero.webp.
- §3 cart-hero: laptop keyboard, eyeglasses on green + gold payment cards, white marble desk → NEW tvd-checkout.webp.
- §5 uk-channel-growth: tablet on wooden desk showing pie + line charts, coffee cup + phone blurred behind, stylus in foreground → NEW tvd-charts.webp.
- §6 au-geography: white semi-trailer on a highway across dry open land, flat-topped mesa, dramatic cloudy sky → NEW tvd-truck.webp.
- §12 reuses (verified visually against the live files): trk-hero.webp (cookware shelves = dzph file), cs-nut-evidence.webp (gummy jar on orange = cs-nutriblend-evidence file), trk-team.webp (team at table = res-cases file).
- ALTs kept verbatim from control: hero "A box of groceries packed on a wooden table"; §3 "Laptop with glasses and payment cards representing an abandoned online checkout"; §5 "Tablet showing eCommerce performance charts on a desk"; §6 "Freight truck crossing a vast landscape under a dramatic sky"; §12 "A cookware set arranged on floating shelves" / "Supplement gummies photographed on a bright background" / "Team reviewing performance charts while presenting client results".

## Structure
Mirror of Sabaa (`.tsb-*` → `.tvd-*` 1:1) + `.tvd-outcome-quote` from Lumen. Sections: §1 Hero (padding 40/70, bg #F7F9FC), §2 Expert (56px, navy card), §3 Before (soft, split R), §4 First (narrow, no image), §5 Onboarding (soft, split L), §6 Finding (split R), §7 Outcome (soft, 4 stat cards + quote + measured button), §8 Advice (narrow), §9 Criticism (soft, narrow), §10 In summary (rated high/low), §11 Work (soft, 84px, 6 cards), §12 Stories (3 cards + All guides outline button), §13 CTA (inner-container gradient panel, 90/100).

## Verification (2026-12-03, local build)
- Build: `npm run build` exit 0; route /testimonials/verdano-foods-review/ listed.
- **Variant: 84th WHOLESALE** — verdict.py TOTAL 149 IN 110 OUT 39 (21 genuine OUT, 18 artifacts: 10 all-caps H2s, 2 header/footer strings, 4 fact-strip " — " lines, 2 walkthrough instruction lines). Genuine walkthrough-vs-control diffs: hero intro + caption tail, expert quote sentence 3 + note, §3 quote/bodies, §4 quote tail/body, §5 quote/bodies, §6 body/caption, §7 lead tail, §8 body, §9 quote/body, §10 lead + both rated texts. Built page uses control copy throughout.
- Copy: verify.py 117/117 lines present vs control-copy.txt.
- Links: 26 total, 13 unique — all bare slugs, exact.
- Literal escapes: 0 `\u2014` / `\u2019` in built HTML.
- H1: 45px LEFT. H2s: 11, all CENTER 44px. Sections: 13.
- Hero layout: image BELOW buttons, full-width (family layout — walkthrough's "image right" FALSE).
- Images: 7/7, all naturalWidth > 0 after full slow scroll (tvd-hero/checkout/charts/truck 1920, trk-hero 1920, cs-nut-evidence 1600, trk-team 1920).
- Overflow: 0px @1440 and @390.
- CTA computed style: inner .container backgroundImage linear-gradient(125deg, rgb(11,91,244), rgb(10,68,196)), radius 28px, H2 white — GRADIENT, not solid blue.
- Eyebrow pill computed style: bg rgb(239,244,253), border rgb(220,232,254), radius 999px, padding 7px 18px 7px 15px — PILL confirmed.
- Blobs (local git hash-object): page `0131022653d5e8ca534dce3c7cf15eea8df1c3d1`, globals.css `1291b4deef21d76ee66ebc0e691d75b9fbb8e30d`, extraction `0704f3be1183fa3f2e90ae3f40b1a69b2379bf80`.
- New images: tvd-hero `b225eae1`, tvd-checkout `8262dd66`, tvd-charts `b92de916`, tvd-truck `470213db`. Reused: trk-hero, cs-nut-evidence, trk-team (all already in repo).
- Nothing pushed. Parent to push.
