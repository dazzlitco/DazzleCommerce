# Tool 08 — Average Order Value Calculator — extraction note

- Source: https://dazzlecommerce.com/tools/average-order-value-calculator/ (post 2191)
- Live HTML fetched fresh: 2026-12-08 14:54 PST, 341,946 bytes (`live-tool-average-order-value-calculator.html`)
- Walkthrough: `walkthrough-report.md` (live audit 2026-12-08 05:55–06:01 PST)
- Control copy: `control-copy.txt` in the working dir
- Route: `app/tools/average-order-value-calculator/page.tsx` + `Calculator.tsx`
- CSS prefix: `.tav-*` (146 lines, byte-identical to the `.trv-*` revenue block after prefix rename, incl. all 5 base rules)
- **91st wholesale A/B variant.** `verdict.py`: TOTAL 83, IN 67, OUT 16. The 16 OUT are exactly the expected variant set: hero intro, calculator intro (2nd sentence), both formula-note halves, all 3 Reading paragraphs, all 4 wrong-card bodies, FAQ Q1/Q2/Q5 answers, Next card 3 description ("right place"), footer SHORT intro. All 10 raw-HTML checks pass (hrefs + threshold default + footer LONG intro).
- Built from control copy, not walkthrough wording.

## Control-proven corrections to the walkthrough

- **ALL H2s CENTER 44px** (calc 999b3ca, Reading 4c48b45, mistakes 7ea56b5, FAQ d4adcaf, Next a63eea2, CTA 016828d — LiteSpeed `text-align:center`). Walkthrough's "LEFT" claims for calc/Reading/FAQ/Next are FALSE on all 4.
- **All 5 eyebrows are pills** (parents 252c1a1 / e614bad / 1c1c9c6 / 7d76ebe / 0d13b8a: `background:#EFF4FD`, border 1px #DCE8FE, radius 999px, padding 7px 18px 7px 15px, margin-bottom 6px, width fit-content, align-self center; section parents `--align-items:center`). Walkthrough's "small blue label, NOT a pill chip" is FALSE on all 5. Icons: calc fa-layer-group, reading fa-book-open, mistakes fa-layer-group, FAQ fa-circle-question, Next fa-forward.
- **Hero is a single column — the image sits BELOW the buttons, centered, max-width 860px** (widget 32e57e8, radius 18, shadow, aspect 16/9 desktop, 4/3 ≤767). Walkthrough's "image right of the H1/intro on desktop" is FALSE — same layout as the revenue page.
- **Threshold default is 75, not 95** (served input `value="75"`). At control defaults the gap is −$5 and the gap tile is amber/warn (ratio −6.25%). The walkthrough's 95 default is a variant default.
- **Formula note is ONE paragraph** (`<p class=dzc-note>` with `<strong>Threshold gap</strong>` mid-text), not two separate callouts.
- **Reading has NO intro paragraph** — the body starts directly with P1.
- Hero pills: "Calculator" → `/tools/`, "Conversion" → `/conversion-rate-optimization/` (odd destinations, confirmed in control).
- Next card 1 → `/resources/glossary/average-order-value/` (walkthrough's `/resources/guides/what-is-average-order-value/` is FALSE in control). Next card 3 → `/ecommerce-audit/` (walkthrough's `/free-ecommerce-audit/` FALSE). Card 3 description says "right level", not "right place".
- "All guides" → `/guides/` (walkthrough's `/resources/guides/` FALSE).
- CTA primary → `/ecommerce-audit/` (walkthrough's `/free-ecommerce-audit/` FALSE). CTA is the GRADIENT panel (walkthrough's "bright blue gradient" is TRUE here).
- Footer intro is LONG in served HTML ("…grow revenue across Shopify, Amazon, WooCommerce, Walmart, TikTok Shop, eBay and Etsy."). Shared Footer LONG is correct; untouched. Walkthrough's SHORT intro is a variant string.
- "Two levers" vs "three levers" contradiction is live (closing line + card 1 say "three levers", never named) — built verbatim, not "fixed".
- FAQ Q1 has an inline link "LTV calculator" → `/tools/ltv-calculator/`; Q5 has an inline link → `/tools/discount-profit-calculator/`. Both built as ReactNode answers.
- Live images are all under `/2026/09/` (walkthrough file URLs were lazy placeholders).

## Calculator (live script ported 1:1)

- Defaults: revenue 148000 / orders 1850 / items 3330 / margin 38% / threshold 75 / uplift 10% → $80 / 1.80 / $44.44 / −$5 / $88 / $5,624.
- `aov=ord>0?rev/ord:NaN; upt=ord>0?items/ord:NaN; price=items>0?rev/items:NaN; gap=(isFinite(aov)&&th>0)?th-aov:NaN; newAov=isFinite(aov)?aov*(1+up/100):NaN; extra=(isFinite(newAov)&&ord>0)?ord*(newAov-aov)*mg/100:NaN;` `money()` = USD `toLocaleString` maxFractionDigits 0 ("—" if not finite); upt/price 2 decimals.
- Gap tile class: `"good"` when ratio = gap/aov×100 is 8–25% inclusive, `"warn"` when finite but outside, plain when not finite. Extra tile: `"good"` when extra finite and > 0. Tile 1 (Average order value) is `.key`. Tile DOM order: label, value, sub.
- Orders 0/empty → five outputs "—" but **Average item price keeps its value** (revenue ÷ items). No error message. No calculate button; fully live.
- Second case (200000/2500/5000/45%/100/20%): $80 / 2.00 / $40.00 / $20 / $96 / $18,000 (gap tile "good", ratio exactly 25% — boundary inclusive).

## Images (5/5 at naturalWidth 1920)

- Hero: **REUSED `tsp-aov.webp`** — it was generated from the same live file `av-hero-1024x640.jpg` (miniature shopping trolley of beauty products on a beige background) for the Shopify page; the parent viewed it against the live file and confirmed the match. No new hero image needed.
- Reading: NEW `tav-read.webp` — clothing-store counter with round mirror, hand-sanitizer pump, card reader, jewellery tray, "Changing rooms" sign (live `av-read-1024x658.jpg`).
- Card 1 (definition): NEW `tav-def.webp` — calculator, black-rimmed glasses, dark folders with coloured tabs on a white desk (live `gls-aov-1024x683.jpg`).
- Card 2 (discount): NEW `tav-sale.webp` — gloved hand holding red and white glitter SALE tags on an olive background (live `dp-hero-1024x640.jpg`).
- Card 3 (audit): **REUSED `tpd-audit.webp`** — same scene as live `audit-hero-1024x640.jpg` (strategists reviewing printed performance charts with a calculator at a wooden table); framing differs (wider, faces visible), same as the Etsy/Shopify/FBA precedent — accepted.
- No image generation was blocked. Dead `media-generation-*.json` sidecars deleted.

## Verification (local, `npm run build` exit 0)

- `verify.py`: **ALL CHECKS PASSED** — copy 68/68, links 17 total / 11 unique exact, images 5/5 at 1920, H1 45px left, all 6 H2s 44px center, all 5 eyebrows pills (#EFF4FD / 999px / 7px 18px 7px 15px), CTA gradient + radius 28 + white H2 center, FAQ list 806.4px @1440 (70%/880px), overflow 0 @1440/@390, title/meta exact, literal `\u2014`/`\u2019` 0/0. Calculator defaults $80 / 1.80 / $44.44 / -$5 / $88 / $5,624 with gap tile warn and extra tile good.
- `func_test.py`: **ALL FUNCTIONAL TESTS PASSED** (17 checks) — defaults, second case, threshold-95 case (gap $15, good), threshold-0 (gap dashes, tile plain), orders 0 and orders empty (five dashes + item price keeps $44.44), live update on typing, uplift 0 (extra $0, tile not good).
- Known gap (same as Tools 03/07): `FaqAccordion` does not render live's aria-label ("Accordion. Open links with Enter or Space, close with Escape, and navigate with Arrow Keys."). Accessibility attribute only, not visible copy.
