# Discount Profit Calculator — Extraction Note (Tools 11, Batch 7 run 2 page 1)

- Route: `app/tools/discount-profit-calculator/page.tsx` + `Calculator.tsx`
- CSS prefix: `.tdp-*` (mirrors the `.tlv-*` LTV block 1:1 except where control proves otherwise — see below)
- Live: https://dazzlecommerce.com/tools/discount-profit-calculator/
- Control: `live-fresh.html` (2026-12-09, 342,432 bytes, HTTP 200 — re-fetched after a first 504; byte-identical to the 03:27 fetch, so no A/B rotation between fetches)
- Walkthrough: `walkthrough-report.md` (2026-12-09 03:27–03:41 PST) — **wholesale variant** (see §7)

## 1. Meta / hero

- Title: "Discount & Profit Calculator: Margin Impact | Free"
- Meta description: "See what a discount does to your margin, how many extra units you need to stand still, and the deepest discount your expected uplift can support."
- Time to read: "Less than a minute"
- Breadcrumb: Home › Resources › Tools › plain "Discount & profit" (no "Calculator" in the crumb — the LTV/PPC split-crumb pattern does NOT apply here)
- Hero pills (TWO): "Calculator" → `/tools/`; "Pricing" → `/ecommerce-management/` (proven in control; the footer "Pricing" link goes to `/pricing/` — different link, both real)
- H1 (left, 45px): "Discount and Profit Calculator"
- Hero intro is CONTROL, not the walkthrough version (see §7)
- Buttons: "Go to the calculator" → `#dp-calc` (anchor id exists 1× in control); "All tools" → `/tools/`
- Stat strip: INPUTS Six / RUNS IN Your browser / EMAIL REQUIRED No / FORMULA Printed below
- Hero section container 78e4afa: padding 40px 0 70px (same as LTV/PPC)
- Hero image: `dp-hero-1024x640.jpg` — gloved hand holding red/white glitter SALE tags on olive background. **REUSED `tav-sale.webp`** (same scene: gloved hand, red/white glitter SALE tags, olive background; the live file is a tighter crop)
- **Hero caption EXISTS** (text-editor edb09a8, inside hero-img container d6ea049, after the image): "The question is never what the discount costs. It is how much more you have to sell to get it back." — the walkthrough's "no caption" is FALSE
- Hero-img container d6ea049: gap 10px, padding-top 34px, **NO max-width cap** (unlike LTV's 860px) and **no aspect forcing** on the img (radius 18px, shadow). Clone: full width, img aspect-ratio 16/10 (live file is 1024x640) + object-fit cover, to match live's displayed proportions
- Header CTA is Calendly `https://calendly.com/dazzlecommerce/30min` (1× in control). Header untouched

## 2. Calculator (#dp-calc)

Ported 1:1 from the live inline script (served HTML). `g()` returns 0 for empty/non-finite.
Inputs (id, default, affix, step, helper):
- `dp_price` 60, `$` pre, step 1 — "The price before any discount, excluding tax."
- `dp_cost` 27, `$` pre, step 1 — "Unit cost including freight and duty into your warehouse."
- `dp_var` 6, `$` pre, step 0.5 — "Payment and channel fees, pick, pack and delivery. Anything that scales per order."
- `dp_disc` 20, `%` sfx, step 1, max 100 — "The reduction off the normal price you are considering."
- `dp_units` 500, no affix, step 10 — "What this product normally sells in the period the promotion would run."
- `dp_uplift` 25, `%` sfx, step 5 — "How much more volume you honestly expect the discount to bring."

Logic: unitCost=cost+var; c0=price−unitCost; newPrice=price×(1−disc/100); c1=newPrice−unitCost; m0=price>0?c0/price×100:NaN; m1=newPrice>0?c1/newPrice×100:NaN; lost=m0−m1 (both finite); extra=(c0>0&&c1>0)?(c0/c1−1)×100:NaN; newUnits=units×(1+up/100); delta=price>0?newUnits×c1−units×c0:NaN; maxDisc=(price>0&&c0>0&&up>=0)?(1−(c0/(1+up/100)+unitCost)/price)×100:NaN. money() USD 0dp; pct 1dp+"%"; lost 1dp+" pp"; extra "+"+1dp+"%".

Outputs at defaults: 31.3% / $15 / 13.8 pp / +80.0% / −$4,125 / 9.0%.
Price-only 60→100: 58.8% / $47 / 8.3 pp / +42.6% / −$4,125 (**UNCHANGED** — verified from the script: delta = newUnits×c1 − units×c0, and newUnits does not depend on price) / 13.4%.
Second case 100/40/10/10%/1000/50%: 44.4% / $40 / 5.6 pp / +25.0% / $10,000 / 16.7% (both verdict tiles GREEN).
Price 0/empty: margin "—" (**amber**, c1=−33<0); contribution KEEPS −$33 (blue); lost/extra/profit/deepest "—" (blue).

Colour logic (from script): margin tile `key` + `warn` iff c1<0; result tile `good` iff delta≥0 else `warn` (finite only); deepest tile `good` iff maxDisc≥disc else `warn` (finite only). Other three tiles always plain blue. At defaults both verdict tiles are amber; in the second case both are green.

Formula note (one paragraph; "Extra units to stand still" and "Deepest discount your uplift supports" are `<strong>` leads): includes "removes roughly a third of the profit per unit", which contradicts the tool's own 44% — it is in CONTROL verbatim; do not "fix" it.

## 3. Reading it

- Eyebrow "Reading it" pill center (fa-book-open); H2 center "Discounts come out of contribution, not price"; intro center "That one sentence explains why almost every promotion underperforms the plan it was approved on."
- Layout SPLIT: text 52% (e23472d) / image 43% (f8901da), gap 48px, row 882584e (flex row, space-between, margin-top 8px) — same as LTV
- P1/P2 are CONTROL (see §7 — walkthrough versions are variants)
- Checklist (3 items, NO H3): "Decide what the discount is buying before deciding how deep it goes" appears exactly ONCE in control, as checklist item 1 — the walkthrough's H3 sub-heading PLUS duplicate checklist item is FALSE
- Image right: `dp-read-1024x658.jpg` (red/black sale cards "50%"/"SALE"/"10%"/"30%" on plain cream background) — NEW `tdp-read.webp` (4 cards, same labels/colours; live has 5 scattered cards). Alt: "Sale cards arranged on a plain background, representing a planned promotion calendar". Reading-img widget 62a7a2c has NO aspect forcing — clone omits it
- Closing sentence is NOT in Reading: it sits at the end of the Getting-it-wrong section (text-editor fd1d70b, after wrong card 4, before the FAQ) — built as `.tdp-closing` like LTV. Control tail: "…run that first if you are not sure what a full-price unit actually leaves behind." (walkthrough: "…if you have not measured it.")

## 4. Getting it wrong

- Eyebrow "Getting it wrong" pill center (fa-layer-group); H2 center "Four ways a promotion quietly loses money"; intro center "Each of these is invisible in the revenue line and obvious in the contribution line."
- Grid: **3 columns desktop** (e21d50a repeat(3,1fr), gap 22px), 2 cols ≤1024, 1 col ≤767 — walkthrough's "2×2" is FALSE at desktop (4 cards render 3+1)
- Cards (icon — title — body): fa-percent / fa-users / fa-layer-group / fa-rotate-left; icon tiles framed, solid #0B5BF4, 46px. All 4 bodies are CONTROL (walkthrough versions are variants — see §7)

## 5. FAQ

- Eyebrow "Questions" pill center (fa-circle-question); H2 center "Discount and profit FAQs"; intro center "The questions this calculator usually raises."
- **The "keyboard hint" is NOT printed text** — it is the n-accordion widget's `aria-label` ("Accordion. Open links with Enter or Space, close with Escape, and navigate with Arrow Keys"). The walkthrough's "printed above the list" is FALSE. FaqAccordion aria-label gap stands (same as Tools 03/07/08/09/10)
- Single-open, all collapsed initially, clicking an open question collapses it. 6 Q&A from JSON-LD + accordion DOM (both agree exactly). Q3's answer keeps the grammar slip and bolds "deepest discount your uplift supports" (a `<strong>` in the DOM)
- FAQ width: 70%/880px (88% ≤1024, 100% ≤640), answers 15.5px/1.72, max-width 70ch — the LiteSpeed n-accordion inline-CSS rule

## 6. Next / CTA / footer

- Eyebrow "Next" pill center (fa-forward); H2 center "Related tools and reading"; NO intro
- Card 1: CALCULATOR "Profit margin calculator" → `/tools/ecommerce-profit-margin-calculator/` — img `tm-hero-1024x640.jpg` (white calculator beside spreadsheet with green header rows) — NEW `tdp-margin.webp`
- Card 2: CALCULATOR "Conversion rate calculator" → `/tools/conversion-rate-calculator/` — img `tn-hero-1024x640.jpg` (hands typing on laptop showing online beauty store, desk with plant + water glass) — NEW `tdp-cro.webp`
- Card 3: FREE AUDIT "Have us price the promotion" → `/ecommerce-audit/` — img `audit-hero-1024x640.jpg` — **REUSED `tpd-audit.webp`** (same audit-session scene: strategists reviewing printed bar charts, calculator on table; framing differs — established precedent). Body is CONTROL (walkthrough tail "on a contribution basis" is variant)
- "All guides" → `/guides/`
- CTA: **GRADIENT panel** (inner container f714895, `data-settings` background_background:"gradient", radius 28px, padding 72px 56px) — the walkthrough's "SOLID bright blue, no gradient" is FALSE. H2 center "Discounting because demand is soft?"; body is CONTROL (see §7); buttons "Request the Free Audit" → `/ecommerce-audit/` (white) + "Book a Strategy Call" → `/book-a-strategy-call/` (ghost)
- Footer intro LONG in control (1×; SHORT variant 0×). Shared Footer untouched. The "desktop" stray text is only inside a prefetch JSON blob, not rendered text

## 7. Variant verdict — walkthrough vs control (94th wholesale variant)

OUT (walkthrough-only / variant): hero intro (walkthrough version), calculator intro tail ("every other number in this tool is a fact you already have"), Reading P1, Reading P2, Reading H3 claim (no H3 in control), all 4 wrong-card bodies, closing-sentence tail ("run that first if you have not measured it"), Next card 3 body tail ("on a contribution basis"), CTA body, footer SHORT intro, "no caption" claim (caption EXISTS), wrong grid "2×2" (3-col desktop), CTA "solid" claim (gradient), "keyboard hint printed" claim (aria-label only), closing-sentence placement under Reading (it is in the Wrong section).
IN (walkthrough matches control): breadcrumb, hero pills + hrefs, H1, stat strip, buttons, inputs/defaults/helpers/steps, outputs at defaults, price-only case, second case, price 0/empty behaviour, colour logic, formula note, checklist items (3), FAQ 6/6, Next cards 1–2 bodies, Next card titles/links, "All guides" → `/guides/`, CTA buttons + hrefs, header Calendly.

## 8. Alignment proofs (LiteSpeed post CSS litespeed-19.css)

- All 5 content H2s `text-align:center`; H1 `text-align:start` (left)
- All 5 eyebrow parent containers (7a276d9/f6520de/5132cea/52e6b3c/d9b19c5): border #DCE8FE, radius 999px, padding 7px 15px/18px, justify-content center, margin-bottom 6px (pill chips)
- Sections 5× `--padding-top:100px;--padding-bottom:100px`; CTA wrapper 1× 90/100
- Buttons: 12px-radius rectangles (primary #0B5BF4 + shadow; outline white + 2px #D9E1EE) — same as `.tlv-btn*`

## 9. Images

- Hero: REUSE `tav-sale.webp` (live dp-hero scene match, tighter crop on live)
- Reading: NEW `tdp-read.webp` (1920×1280)
- Card 1: NEW `tdp-margin.webp` (1920×1280)
- Card 2: NEW `tdp-cro.webp` (1920×1280)
- Card 3: REUSE `tpd-audit.webp` (established precedent)
- Known gaps: `tdp-read` has 4 cards in a neat cluster vs live's 5 scattered; `tdp-margin` calculator display reads "12480.00" and the spreadsheet header has invented gibberish words; `tdp-cro` on-screen store text is invented gibberish. `FaqAccordion` aria-label gap stands. Images are matching stand-ins, not pixel-identical.
