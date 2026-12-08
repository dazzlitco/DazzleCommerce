# eCommerce Revenue Calculator — extraction note

Route: `app/tools/ecommerce-revenue-calculator/` (`page.tsx` + `Calculator.tsx`)
CSS prefix: `.trv-*` in `app/globals.css` (126 rules, mirroring `.tfb-*` 1:1
except the image-aspect deviations noted below)
Live source: https://dazzlecommerce.com/tools/ecommerce-revenue-calculator/
(Elementor post 2195). Served HTML fetched fresh 2026-12-08 14:00 PST,
342,783 bytes. Control copy: `~/workspace/tool-ecommerce-revenue-calculator/control-copy.txt`.
Walkthrough: `walkthrough-report.md` (two loads ~05:37 / ~05:41 PST 2026-12-08).

## Variant verdict — Variant B is control

`verdict.py`: TOTAL 52, IN 41, OUT 11. The OUT set is exactly the expected
variant set: every Variant A string (hero intro 2nd sentence, Reading P1/P2
A, formula short + "worth buying", FAQ Q3-A) plus the FAQ Q5 walkthrough
answer, the Getting-it-wrong card bodies 2/3/4 as the walkthrough wrote
them, and the hero-caption "terms" tail. All Variant B strings are IN
control (hero intro B, Reading P1/P2 B, formula B long, FAQ Q3-B, all
1×–2× in served HTML).

**Build correction (caught before verification):** the first draft of
`page.tsx` was written from the walkthrough's wording and paraphrases
instead of `control-copy.txt`, and was wrong in the hero intro, both
Reading paragraphs, all 3 checklist items, all 4 Getting-it-wrong titles
and bodies, the closing line, all 6 FAQ questions/answers, all 3 Next
card bodies, the CTA lead, the meta description, and the "Time to read"
value. Direct greps of every string against the freshly fetched served
HTML (0× for the draft copy, 1×/2× for Variant B) caught it, and the page
was rebuilt verbatim from control before `verify.py` ran. Lesson: never
build tool-page copy from the walkthrough brief alone — grep every string
against served HTML first.

## Control-proven corrections (walkthrough wrong)

- **All H2s CENTER 44px** — every H2 widget carries `text-align:center`
  in post-2195 LiteSpeed CSS (`8b36f8b`, `bec2ac7`, `7b23ee7`, `34b9c17`,
  `113fe64`). H1 LEFT 45px (`85033aa`, `text-align:start`). The
  walkthrough's "LEFT" is false on every H2.
- **All 5 eyebrows ARE pills** — icon-list widgets (`f3f18de`
  fa-layer-group, `e5ffba5` fa-book-open, `2222460` fa-layer-group,
  `5f28ee9` fa-circle-question, `d24c3cb` fa-forward) inside parent
  containers with `#EFF4FD` background, 1px `#DCE8FE` border, radius
  999px, margin-bottom 6px. Padding proven from the CSS custom
  properties on parent `3c6dfc4`: `--padding-top:7px; --padding-bottom:7px;
  --padding-left:15px; --padding-right:18px` — i.e. shorthand
  `7px 18px 7px 15px`, exactly the `.tfb-eyebrow` value. (An earlier note
  recorded it swapped as `7px 15px 7px 18px`; the direct CSS probe proves
  the tfb form is correct.)
- **Hero pills:** "Calculator" → `/tools/`, "Growth" →
  `/ecommerce-growth-assessment/`. The walkthrough's "Calculator → the
  page itself" and "Growth → `/guides/ecommerce-growth-guide/`" are both
  false in control. Hero pill containers (`656edfb`, `08cce08`): border
  `#E6EBF3`, padding 6px 13px, radius 999 — already the `.tfb-hero-pill`
  values.
- **Hero caption (full, control):** "Sessions times conversion rate times
  order value. Every revenue plan is a claim about one of those three." —
  the walkthrough's "one of those three terms" is false.
- **Calculator intro is one paragraph**, including the last sentence the
  walkthrough omitted: "…Everything recalculates as you type and nothing
  leaves your browser."
- **CTA is the GRADIENT panel** — container `a6da9d8` carries
  `background-image:linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`. The
  walkthrough's "bright blue solid" is false. Built with the shared
  gradient inner-container pattern. H2 CENTER, white.
- **CTA primary → `/ecommerce-audit/`**, not `/free-ecommerce-audit/`
  (walkthrough false). Secondary "Book a Strategy Call" →
  `/book-a-strategy-call/`.
- **Next card 3 href is `/guides/ecommerce-growth/`**, not
  `/guides/ecommerce-growth-guide/` (walkthrough false). Cards 1–2:
  Conversion rate calculator → `/tools/conversion-rate-calculator/`; PPC
  budget calculator → `/tools/ppc-budget-calculator/`.
- **No "Next" button below the FAQ exists in control** — the single
  `>Next<` occurrence in the whole HTML is the Next section's eyebrow.
  The walkthrough's "Next button" was that eyebrow. Not built.
- **FAQ Q3 is "Why is revenue per session the important number?"** with
  the Variant B answer (2× in control: JSON-LD + DOM). The walkthrough's
  Q3-A answer is a variant (0×). FAQ Q5 control answer is "Opposite
  directions. This one starts with the traffic and conversion you have
  and tells you what revenue they produce…" — the walkthrough's Q5 answer
  is a variant (0×). All 6 FAQ answers verified identical in JSON-LD and
  accordion DOM.
- **Getting-it-wrong card bodies 2/3/4 as the walkthrough wrote them are
  variants (0×).** Control bodies: card 2 "…Run the forecast on a
  normalised month and treat peak separately, or the first quarter will
  look like a miss that never was."; card 3 "…so a forecast that holds it
  constant overstates the answer twice over."; card 4 "…is how stores get
  bigger and poorer at the same time. The contribution tile is here so the
  two numbers stay in the same view." Card 1 matches the walkthrough.
  (The walkthrough's card 2 body is a composite: control card-2 sentence
  1 + FAQ Q4 sentence 2 — the two sentences never appear adjacently.)
- **Footer intro is LONG** (matches shared Footer). Shared Footer untouched.
- **"Time to read" is "Less than a minute"** (Twitter `label1`/`data1` in
  served HTML), not an invented value.

## Calculator (port of the live inline script, 1:1)

- `money(n)` = `toLocaleString` USD, 0 fraction digits, "—" if not
  finite. `num(n,d)` = `toFixed(d ?? 2)`. `pct()` is defined in the live
  script but never called — not reproduced.
- Formulas: `orders=(ses>0&&cvr>0)?ses*cvr:NaN; month=orders*aov;
  rps=month/ses (ses>0); n=floor(mo) (mo>0); total=(gr===0)?month*n:
  month*((1+gr)^n-1)/gr; exitM=month*(1+gr)^(n-1); contrib=total*mg`.
- Tile classes from the script: only the "Revenue over the projection"
  tile (good when finite) and the "Contribution over the projection" tile
  (good when > 0, warn when ≤ 0 and finite) get toggles. The other four
  tiles never change class.
- **Orders has NO thousands separator on live**: `num(orders,0)` is
  `toFixed(0)`, so the second case renders "2100" and the sessions-only
  case "1320". The walkthrough's "2,100"/"1,320" are transcription
  commas, not live output. `func_test.py` asserts the live form.
- Conversion input displays "2.2" — the DOM artefact
  `2.200000047683716` is not reproduced.
- Defaults 45000/2.2%/82/3%/12/36% → $81,180 / 990 / $1.80 / $1,152,109 /
  $112,372 / $414,759. Second case 60000/3.5%/120/5%/6/40% → $252,000 /
  2100 / $4.20 / $1,714,082 / $321,623 / $685,633. Sessions-only 60000 →
  $108,240 / 1320 / $1.80 / $1,536,145 / $149,829 / $553,012. Empty/0
  sessions → all six "—", no error. All reproduced exactly with node
  before building; `func_test.py` passes all cases plus growth-0
  (total = month × n), margin-0 (contrib $0, tile warn), and live update.
- Formula note renders `((1 + g)<sup>n</sup> − 1)` exactly as live (no
  literal caret in the HTML). Copy audits must match the rendered form
  `((1 + g)n − 1)`, not `^n`.
- The walkthrough's "keyboard hint printed above the list" is the
  `aria-label` on the `e-n-accordion` div ("Accordion. Open links with
  Enter or Space, close with Escape, and navigate with Arrow Keys"), not
  visible text — same known gap as the Meta Description Generator (the
  clone's `FaqAccordion` does not render live's aria-label).

## Layout (from post-2195 CSS + dz-site-fixes inline CSS)

- 7 sections, ids `rv-hero`, `rv-calc`, `rv-read`, `rv-mistakes`,
  `rv-faqs`, `rv-more`. Paddings: hero 40px 0 70px; calculator / reading /
  wrong / FAQ / Next 100px 0; CTA 90px 0 100px.
- Hero: breadcrumb, 2 pills, H1 left 45px, intro 19px/1.7 max-width 800px
  left, buttons (blue primary radius 12 + white outline radius 12), stat
  strip white card (border #E6EBF3, radius 16, padding 18px 22px,
  margin-top 8px, gap 16px 18px; label 11.5px/800/1.1px #6B7280, value
  15.5px/700 #1B2437, left-aligned), hero image below buttons full-width
  (max-width 860px, radius 18, aspect 16/9 desktop / 4/3 ≤767) + caption
  13px centered.
- Calculator: `.dzc` tool card (white, radius 20, padding 30), inputs grid
  auto-fit minmax(210px,1fr), `$`/`%`/`mo` affixes, outputs grid auto-fit
  minmax(168px,1fr), tiles `.dzc-o` bg `#F7F9FC` with first tile `.key` bg
  `#EFF4FD`, values 29px blue / key 35px, `.good` green `#0D9668`, `.warn`
  amber `#B45309`, formula note `.dzc-note` 14px/1.7.
- Reading: split text 52% / image 43%, checklist with green check icons.
  Reading image aspect 4/3 desktop, 16/10 ≤767.
- Getting it wrong: grid `repeat(3, 1fr)` gap 22px, cards radius 22, 46px
  solid blue icon tiles, H3 19px left. Icons (all `elementor-view-framed`,
  solid #0B5BF4): card 1 `fa-arrow-up-right-dots`, card 2 `fa-snowflake`,
  card 3 `fa-filter-circle-dollar`, card 4 `fa-receipt` — all present in
  Font Awesome Free 7.3.1.
- FAQ: 70%/880px, 88% ≤1024, 100% ≤640, answers 15.5px/1.72, max-width
  70ch (LiteSpeed n-accordion rule).
- Next: grid `repeat(3, 1fr)` gap 24px, cards radius 22, images 16/10,
  H4 12px blue, H3 18px left.
- CTA: gradient inner-container panel, radius 28, white H2 center, lead
  `#CFE0FE` max-width 640px, white primary + ghost secondary buttons
  radius 12.

## CSS notes

- `.trv-*` mirrors the actual `.tfb-*` block 1:1 (read from
  `app/globals.css`, not approximated). Three live-proven deviations:
  hero img aspect 16/9 (tfb 16/10) + max-width 860px with auto margins
  (tfb has none) + 4/3 ≤767; reading img aspect 4/3 desktop, 16/10 ≤767
  (tfb has no aspect rule); card images stay 16/10.
- **Fix during this build:** the first `.trv-*` insertion missed the 5
  base rules that sit before `.tfb-hero {` in the tfb block (`.tfb-page
  h2`, `.tfb-head`, `.tfb-eyebrow`, `.tfb-eyebrow i`, `.tfb-lead`) —
  `verify.py` caught it (H2s rendering 36.8px left, eyebrows bare) and
  the rules were added, restoring the block to 126 rules = tfb's 126.
  Lesson: when mirroring a block, diff rule-by-rule against the source
  block; the block's first rule is not necessarily its section-head rule.

## Images (all 1920×1280 webp)

- NEW `trv-hero.webp` — tablet with candlestick chart, neon pink/blue
  desk; matches live `rv-hero-1024x640.jpg`.
- NEW `trv-read.webp` — hand holding red credit card over laptop
  keyboard; matches live `rv-read-1024x577.jpg`.
- NEW `trv-growth.webp` — laptop with dark analytics dashboards beside
  stacked cardboard boxes; matches live `grw-hero-1024x640.jpg`.
- REUSED `tli-cro.webp` — hands on laptop showing an online store;
  matches live `tn-hero-1024x640.jpg` (conversion-rate card).
- REUSED `tli-ppc.webp` — calculator + rolled banknotes + notebook +
  pen; matches live `pb-hero-1024x640.jpg` (PPC card).
- No image generation was blocked. No dead `media-generation-*.json`
  sidecars.

## Verification

- `npm run build` exit 0; route `/tools/ecommerce-revenue-calculator`
  exported.
- `verify.py`: copy 69/69, FAQ open-each 6/6, links 15 total / 12 unique
  exact, images 5/5 naturalWidth 1920, H1 45px left, all 6 H2s 44px
  center, all 5 eyebrows pill #EFF4FD/999px, CTA gradient + radius 28 +
  white H2 center, FAQ list 806.4px @1440, overflow 0 @1440/@390,
  title/meta exact, literal `\u2014`/`\u2019` 0/0. ALL CHECKS PASSED.
- `verdict.py`: TOTAL 52, IN 41, OUT 11 (OUT set = expected variant set).
- `func_test.py`: defaults, second case, sessions-only, growth-0,
  margin-0 (warn), empty/0 sessions → dashes, live update, no calculate
  button. ALL FUNCTIONAL TESTS PASSED.

## Known gaps

- Clone's `FaqAccordion` does not render live's aria-label ("Accordion.
  Open links with Enter or Space, close with Escape, and navigate with
  Arrow Keys."). Accessibility attribute only, not visible copy. Same gap
  as the Meta Description Generator.
- Created images are matching stand-ins, not pixel-identical to the live
  photos.
