# Etsy Fee Calculator — extraction (control: served HTML, LiteSpeed CSS post-2260, live inline calculator script)

Source: https://dazzlecommerce.com/tools/etsy-fee-calculator/ — live HTML fetched 2026-12-08 (347,933 bytes, post-2260). Device-browser walkthrough 2026-12-08 04:08–04:12 PST (live-tested). **Variant verdict: WHOLESALE variant (87th)** — the walkthrough landed on a variant: control copy differs wholesale (hero intro +2 sentences, extra "surprises" line, rewritten Reading-it bodies, rewritten Getting-it-wrong card bodies, rewritten CTA body, different links). Verdict.py TOTAL 149 IN 94 OUT 55 (parent re-run; see verdict.py). All copy below is CONTROL.

## Meta
- Title: "Etsy Fee Calculator 2026 | Free | Dazzle Commerce"
- Meta description: "Free Etsy fee calculator. Works out listing, transaction, payment processing, regulatory and Offsite Ads fees by country, and what profit is left."
- Canonical: https://dazzlecommerce.com/tools/etsy-fee-calculator/
- datePublished/dateModified: 2026-10-10T20:08:26-05:00
- Breadcrumb (rendered): Home (/) › Resources (/resources/) › Tools (/tools/) › "Etsy fees" (plain text)
- JSON-LD breadcrumb says item 2 name "eCommerce Tools" — template artifact; rendered DOM says "Resources". Built from rendered DOM.
- Footer intro on THIS page's control is the SHORT version: "A full-service eCommerce management and marketing agency helping online brands and marketplace sellers build profitable stores." Shared Footer (LONG version) untouched per brief.

## §1 Hero (container 0654785, bg #F7F9FC, padding 40px 0 70px; 72/72 ≤1024, 56/56 ≤767)
- Hero pills (ARE pills — walkthrough's "NONE" FALSE): pill containers 820d304/b1bf1a5, bg #EFF4FD, border #E6EBF3, radius 999px, padding 6px 13px, fit-content; text DM Sans 12.5px/700/ls .4px #0A4ED4. "Calculator" → /tools/ (a LINK), "Etsy" → /etsy-shop-management/ (a LINK).
- H1 (cc9719f): "Etsy Fee Calculator", LEFT, 45px/800/1.12/-1.5px #091325 (35px ≤1024, 28px ≤767).
- Intro (79b10d7): 19px/1.7 #5D6675, max-width 800px, LEFT (18px ≤1024): "Etsy takes money in six separate ways on a single order, and most sellers only remember two of them. This works out all six from what you charge and where your bank account is, then tells you what is actually left after the materials, the label and the packaging. Rates checked against Etsy's own fee pages on 11 October 2026." (Walkthrough quoted only the first sentence — control has three.)
- Stat strip (d6cca66): white card, border #E6EBF3, radius 16px, padding 18px 22px, margin-top 8px, gap 16px 18px; items 22% wide (100% ≤1024). Labels 11.5px/800/ls 1.1px #6B7280; values 15.5px/700 #1B2437. INPUTS Seven / RUNS IN Your browser / EMAIL REQUIRED No / FORMULA Shown line by line.
- Buttons (12px-radius rectangles, NOT homepage pills): primary blue #0B5BF4, 16px/700, padding 17px 28px, shadow 0 10px 26px -6px rgb(11 91 244/.42), icon fa-calculator before text: "Go to the calculator" → #sp-calc. Secondary white, 2px #D9E1EE border, icon fa-arrow-right after text: "All tools" → /tools/.
- Hero image (c0a65e1, container edc13d9 padding-top 34px, gap 10px): mpg-ops-1024x658.jpg, alt "Two people packing and labelling parcels for marketplace fulfilment in a sunlit workspace". Scene viewed: two men at a wooden table packing parcels — left man red sweater + green apron, right man grey shirt with curly hair, cardboard mailing tube on the table, bright window behind. Radius 18px, shadow 0 16px 40px -14px rgb(9 19 37/.2). NO caption; instead a summary line BELOW the image (93a47e0): 13px/1.5 #6B7280 CENTER (15px ≤767): "On Etsy the fee that surprises people is never the listing fee. It is the 6.5% transaction fee applying to the shipping you charged as well as the item." (Walkthrough never mentioned this line.)

## §2 The calculator (section 4c43d9b, 100px 0; 72/56 steps; anchor #sp-calc)
- Eyebrow pill (f3a4631): #EFF4FD bg, 1px #DCE8FE border, radius 999px, padding 7px 18px 7px 15px, margin-bottom 6px, align-self center, fit-content; icon fa-layer-group 16px + text 14px/700 #0B5BF4. Text: "The calculator". (Walkthrough's "plain blue uppercase, NOT a pill" FALSE.)
- H2 (6e0d21c): "What Etsy takes, line by line" — CENTER 44px/800/1.15/-1px #091325 (36px ≤1024, 30px ≤767). (Walkthrough's "LEFT" FALSE.)
- Intro (619d08f, 17px/1.7 #5D6675 centered): "Seven inputs. The country field is the one that matters most — it sets both your payment processing rate and whether you pay a regulatory operating fee at all." (Walkthrough: "…it sets both your payment processing fee and the regulatory operating fee." — variant wording.)
- Tool: single HTML widget (ba6e7b4) with inline `.dzc` styles + inline script, ported 1:1 into Calculator.tsx. NO calculate/reset/copy buttons — outputs update LIVE on input/change. NO validation — empty/zero item price is silently treated as 0.
- Inputs (grid auto-fit minmax(210px,1fr), gap 16px; card white, border #E6EBF3, radius 20px, padding 30px, shadow 0 18px 44px -18px rgb(9 19 37/.16); labels 14px/700 #091325; hints 12.5px #6B7280; inputs 16px, border #D9E1EE, radius 10px, padding 12px 14px):
  1. Item price (number, default 30, step 1): "What the buyer pays for the item, in your shop currency."
  2. Shipping you charge (number, default 6, step 0.5): "Include gift wrap and personalisation charges here — Etsy's fees apply to them too."
  3. Your bank account country (select, default "United States — 3% + 0.25"): 26 options, values "ppPct|ppFlat|regPct": United States 3|0.25|0; United Kingdom 4|0.20|0.48; Canada, domestic or US orders 3|0.25|0.50; Canada, international orders 4|0.25|0.50; Australia, domestic orders 3|0.25|0; Australia, international orders 4|0.25|0; New Zealand, domestic orders 3|0.30|0; New Zealand, international orders 4|0.30|0; Ireland, Germany, Netherlands, Austria, Belgium, Portugal or Finland 4|0.30|0; France 4|0.30|1.14; Italy 4|0.30|0.80; Spain 4|0.30|0.88; Hungary 4|0.30|1.97; Poland or another eurozone country 4|0.30|0; India 5|25|0.05; Türkiye 6.5|14|1.67; Vietnam 4.5|11500|1.24; Singapore 4.4|0.35|0; Hong Kong 4.4|2|0; Switzerland 4|0.50|0; Sweden 4|3|0; Norway or Denmark 4|2.50|0; Mexico or South Africa 4.5|8|0; Israel 4.5|2|0; Japan 6|0.30|0; Elsewhere 6.5|0.30|0. Helper: "Sets your payment processing fee and any regulatory operating fee."
  4. Offsite Ads on this order (select, default "No — not an attributed order", values 0/15/12): "Only charged when a buyer reaches you through an Etsy-bought ad within 30 days."
  5. Cost to make or buy it (number, default 9, step 0.5): "Materials, blanks or wholesale cost, plus freight in."
  6. What shipping costs you (number, default 7, step 0.5): "The label you actually buy, which is often more than you charged." (Walkthrough: "…more than you charged the buyer." — control omits "the buyer".)
  7. Other cost per order (number, default 1.20, step 0.25): "Packaging, inserts, card, your own time if you cost it." (Display 1.20; the walkthrough's floating-point artefact 1.2000000476837158 is NOT reproduced.)
  8. Checkbox (unticked): "My listing currency is different from my payment account currency, so Etsy adds a 2.5% currency conversion fee." (18px box, span 13.5px #1B2437.)
- Formulas (live script, verbatim): LIST=0.20, TXN=6.5, CAP=100. base=price+ship. fList=0.20. fTxn=base*6.5%. fPP=base*ppPct%+ppFlat. fReg=base*regPct%. fFx=base*2.5% if checked. fOff=min(base*offPct%,100). total=sum. net=base-total. profit=net-cogs-shipcost-other. share=base>0?total/base*100:NaN. margin=base>0?profit/base*100:NaN. r=(6.5+ppPct+regPct+fxPct+offPct)/100. beBase=r<1?(0.20+ppFlat+cogs+shipcost+other)/(1-r):NaN. be=beBase-ship. n2(v)=toFixed(2), negative as "-"+abs; pct(v)=toFixed(1)+"%"; non-finite → "—" (em dash).
- Outputs (grid auto-fit minmax(168px,1fr), gap 1px, bg #E6EBF3, border, radius 14px, overflow hidden; cells bg #F7F9FC padding 18px; value 29px/800 #0B5BF4; key cells 35px bg #EFF4FD; warn #B45309, good #0D9668; label 13px/700 #1B2437; sub 12.5px #6B7280; NO "$" symbol anywhere in figures or table):
  - Total Etsy fees (key) "Everything Etsy takes from this order"
  - Fees as a share "Of what the buyer paid you" (warn if share>25)
  - You keep "After fees, before your own costs"
  - Profit (key) "After fees, goods, shipping and other costs" (warn if profit<=0, good if >0)
  - Margin "Profit over what the buyer paid" (warn if margin<10, good if >=25)
  - Break-even price "The item price that leaves you nothing"
- Breakdown table (real `<table>`; border #E6EBF3, radius 14px, overflow hidden; 14px; th/td padding 11px 16px, line-height 1.5, border-bottom #EEF2F8; th bg #F7F9FC, 12.5px uppercase ls .4px #1B2437; last column right-aligned tabular-nums; last row bold #091325 bg #F7F9FC). Headers: Fee / How it is worked out / Amount. **Static-initial description strings (raw-HTML artifacts — the live script overwrites them on load, so the RENDERED page shows the computed strings and the clone matches the rendered page):** the Currency conversion cell's initial text is "Only if your listing and payment currencies differ" and the Offsite Ads cell's is "Only on attributed orders, capped at 100 per order"; on load calc() replaces them with "Not applicable — same currency" / "Not an attributed order" (or the computed values when applicable). control-copy.txt (raw-HTML extraction) contains the initial strings; verify.py asserts they are ABSENT from the rendered page and the computed strings PRESENT. Exact `.dzc` metrics ported: fields gap 6px; checkbox row margin-top 4px, box 18px (flex 0 0 18px, margin-top 2px), span 13.5px/1.5 #1B2437; outputs margin-top 26px, cells gap 4px, values 29px/800 ls -1px lh 1.12 tabular-nums (key 35px), labels 13px/700 lh 1.4 #1B2437, subs 12.5px #6B7280. Rows:
  - Listing fee | "0.20 per listing, charged whether or not it sells" | amount
  - Transaction fee | "6.5% of item price plus shipping" | amount
  - Payment processing | JS: "{ppPct}% of {base.toFixed(2)} plus {ppFlat.toFixed(2)} fixed" | amount
  - Regulatory operating fee | JS: regPct>0 ? "{regPct}% of item price plus shipping" : "Not charged in your country" | amount ("0.00" when regPct=0)
  - Currency conversion | JS: fx? "2.5% of the sale amount" : "Not applicable — same currency" | amount ("0.00" when unchecked)
  - Offsite Ads | JS: offPct>0 ? "{offPct}% of the order, capped at 100" : "Not an attributed order" | amount ("0.00" when offPct=0)
  - Total | "What Etsy takes from this order" | amount
  - NOTE: walkthrough's regulatory description "Not applicable — domestic US sale" is 0× in control — live JS says "Not charged in your country". Built per control.
- Rates note (14px/1.7 #6B7280, strong #1B2437): "**Rates checked 11 October 2026** against Etsy's own fee pages. Etsy changes these, so confirm anything that matters on [Etsy's fee page](https://www.etsy.com/legal/fees/) (external, rel nofollow noopener, target _blank) before you price a product on it. All amounts are in your own shop currency, except the few countries where Etsy states the fixed part of the processing fee in USD. This does not include Etsy Ads, shipping label purchases, Etsy Plus at $10 a month, Pattern at $15 a month, or any sales tax or VAT on fees, because those sit outside a single order." (Walkthrough: link was /uk/legal/fees/ and the note ended at "in another currency" — control link is /legal/fees/ and the note is longer.)
- Test oracle (walkthrough, verified against the live JS by hand):
  - Defaults (30/6/US/No/9/7/1.20): fees 3.87; share 10.8%; keep 32.13; profit 14.93; margin 41.5%; break-even 13.50. Breakdown: listing 0.20; transaction 2.34; processing 1.33 ("3% of 36.00 plus 0.25 fixed"); regulatory 0.00; conversion 0.00; offsite 0.00; total 3.87.
  - Second case (48/8.50/UK/Offsite 15%/15/9/2): fees 15.08; share 26.7%; keep 41.42; profit 15.42; margin 27.3%; break-even 27.17. Breakdown: listing 0.20; transaction 3.67; processing 2.46 ("4% of 56.50 plus 0.20 fixed"); regulatory 0.27 ("0.48% of item price plus shipping"); conversion 0.00; offsite 8.47 ("15% of the order, capped at 100"); total 15.08.
  - Same case, currency ticked: fees 16.49; share 29.2%; keep 40.01; profit 14.01; margin 24.8%; break-even 28.41; conversion 1.41.
  - Empty item price (second case otherwise): NO validation; fees 2.61; share 30.7%; keep 5.89; profit -20.11; margin -236.6%; break-even 27.17; transaction 0.55; processing 0.54; regulatory 0.04; offsite 1.27.

## §3 Reading it (section aba9e83, 100px 0; split text 52% / image 43%, gap 48px)
- Eyebrow pill: icon fa-book-open, text "Reading it". (Walkthrough's "plain" FALSE.)
- H2: "The listing fee is not the problem" — CENTER 44px. (Walkthrough's "LEFT" FALSE.)
- Lead (17px centered): "Sellers fixate on the 20 cents and ignore the percentage that applies to the shipping they charged."
- Body para 1 (17px/1.78 #5D6675 left): "On a $30 item with $6 shipping, the listing fee is $0.20 — about half a percent of the order. The transaction fee is $2.34, because 6.5% applies to the $36 total and not just the item. Payment processing adds $1.33. So Etsy takes $3.87, and the listing fee everyone complains about is 5% of that. Raising your price by a dollar earns you more than obsessing over listing renewals ever will." (Walkthrough's version is the variant.)
- Body para 2: "The line that does bite is Offsite Ads. At 15% of the whole order it is larger than every other Etsy fee put together, and once your shop passes $10,000 in sales over 365 days you cannot opt out — the rate drops to 12% and stays there for the life of the shop. On a $36 order that is $5.40 on top of the $3.87 you were already paying. Etsy caps it at $100 per order, which only helps if you sell expensive things. Tick the Offsite Ads box above and watch the margin move; that is the number worth planning around."
- Checklist (fa-circle-check, GREEN #0D9668, 19px; text 16px/1.6 #5D6675):
  1. "Put gift wrap and personalisation charges in the shipping field — Etsy's fees apply to them"
  2. "Use what the label actually costs you, not what you charged the buyer"
  3. "Re-run it with Offsite Ads on, because past &dollar;10k you cannot turn it off" — RENDERED LITERALLY as "&dollar;10k" on live: served HTML has "&amp;dollar;10k" (double-escaped). Reproduced verbatim (JS string "&dollar;10k", React escapes the &).
- Image right (98f5616): sp-read-1024x658.jpg, alt "Laptop open on a desk where a store owner reviews plan, app and payment costs". Scene viewed: close-up of a laptop showing a light analytics dashboard ("Right now 32", "Top Active Pages"), keyboard in foreground, dark desk. (ALT mismatches the visible file, as usual — generated image matches the file.)

## §4 Getting it wrong (section afa696d, 100px 0)
- Eyebrow pill: icon fa-layer-group, text "Getting it wrong". (Walkthrough's "plain" FALSE.)
- H2: "Four ways Etsy profit gets overstated" — CENTER 44px. (Walkthrough's "LEFT" FALSE.)
- Intro (17px centered): "Each of these leaves a cost out of the per-order figure, and each is easy to do."
- 4 cards, 3-col grid (2 ≤1024, 1 ≤767), gap 22px; card white, border #E6EBF3, radius 22px, padding 26px 24px 28px, gap 12px; icon tile 46px solid blue #0B5BF4, radius 13px, 20px pale icon; H3 19px/800/1.28/-.4px #091325 left; body 15.5px/1.7 #5D6675 left. NO numbers on the cards (control has none):
  1. fa-puzzle-piece "Forgetting that fees apply to shipping" — "The 6.5% transaction fee, the payment processing percentage and any regulatory operating fee all apply to the item price plus the shipping you charged, including gift wrap and personalisation. Sellers who work out fees on the item price alone understate them every single time."
  2. fa-truck "Treating shipping as covered by the buyer" — "What you charge for postage and what the label costs are different numbers, and on heavier items the gap is where the margin went. Put both in above: what you charged in the shipping field, what it costs you in the cost field."
  3. fa-credit-card "Ignoring the listing fee on items that never sell" — "The 20 cents is charged when you list and again every four months when the listing renews, whether or not anything sold. A shop with 200 listings and a 2% sell-through is paying for 196 renewals to get four sales. The calculator above charges it once per order, which is the optimistic reading — divide your real monthly listing spend by your real monthly orders if you want the honest one."
  4. fa-chart-pie "Forgetting your own time" — "Handmade sellers routinely price materials and postage and value their labour at zero. If an item takes forty minutes to make and pack, put something in the other-cost field for it. A margin that only works because nobody is paid is not a margin."
  (Walkthrough's four card bodies are all variant rewrites.)
- Closing (15px/1.7 #6B7280 centered, margin-top 24px): "Our [eCommerce profit margin calculator](/tools/ecommerce-profit-margin-calculator/) handles the same question across a whole catalogue rather than one order, and the [average order value calculator](/tools/average-order-value-calculator/) helps if the answer is that you need bigger baskets rather than higher prices." (Walkthrough's first link was /tools/profit-margin-calculator/ — control is /tools/ecommerce-profit-margin-calculator/. Tool-18 route question RESOLVED: ecommerce-profit-margin-calculator.)

## §5 FAQ (section a1ea29b, 100px 0)
- Eyebrow pill: icon fa-circle-question, text "Questions". (Walkthrough's "plain" FALSE.)
- H2: "Etsy fee FAQs" — CENTER 44px. (Walkthrough's "LEFT" FALSE.)
- Intro (17px centered): "The questions this calculator usually raises."
- Single-open accordion, 6 Q&A from JSON-LD + accordion DOM (answers match the walkthrough; questions match except Q6's rendered entity):
  1. "How much does Etsy take per sale?" — "For a US seller with no Offsite Ads, roughly 10 to 11% of the order total: a 20 cent listing fee, 6.5% transaction fee, and 3% plus 25 cents payment processing. A UK seller pays about 11 to 12%, because processing is 4% plus 20p and there is a 0.48% regulatory operating fee on top. Add Offsite Ads and it jumps to 25% or more. The calculator above gives your own figure rather than an average."
  2. "What are all the Etsy seller fees?" — "Six on a typical order: a $0.20 listing fee per listing, a 6.5% transaction fee, payment processing that varies by country, a regulatory operating fee in nine countries, a 2.5% currency conversion fee if your listing and payment currencies differ, and Offsite Ads at 15% or 12% on attributed orders. Outside the order there is Etsy Ads if you run them, shipping labels, Etsy Plus at $10 a month, Pattern at $15 a month, and in some places tax on the fees themselves."
  3. "Does Etsy charge fees on shipping?" — "Yes, and this is the one that catches people. The 6.5% transaction fee, your payment processing percentage and any regulatory operating fee all apply to the item price plus the shipping you charged, including gift wrap and personalisation. Free shipping does not avoid it either — it just moves the same amount into the item price, where the same percentages apply."
  4. "Can I avoid the Offsite Ads fee?" — "Only while your shop is small. Shops under $10,000 USD in sales over the previous 365 days can opt out in Shop Manager. Once you cross that threshold the 15% rate drops to 12% but participation becomes mandatory, and Etsy states the 12% rate then applies for the life of the shop even if sales fall back. Etsy caps the fee at $100 on any single attributed order. Plan for it rather than hope to avoid it."
  5. "What is the regulatory operating fee?" — "A percentage Etsy charges in countries where it faces digital services taxes or similar costs, applied to the item price plus shipping. As of 11 October 2026 Etsy lists it for nine countries: Canada 0.50%, France 1.14%, Hungary 1.97%, India 0.05%, Italy 0.80%, Spain 0.88%, Türkiye 1.67%, the UK 0.48% and Vietnam 1.24%. Pick your country above and it is applied automatically. Etsy has changed these rates more than once, so check before you rely on them."
  6. "Is Etsy Plus worth &dollar;10 a month?" — rendered literally with "&dollar;" (served HTML has "&amp;dollar;10" in the accordion heading). Answer: "It depends entirely on your listing count. Etsy Plus is $10 a month and includes 15 listing credits, which Etsy values at $3, plus $5 of Etsy Ads credit. So you are paying $10 for about $8 of credits and some shop customisation. If you would have spent that on listings and ads anyway it roughly washes; if you would not, it is a $120-a-year cost for features you did not need. It sits outside this calculator because it is monthly rather than per order."

## §6 Next (section 2babf94, 100px 0)
- Eyebrow pill: icon fa-forward, text "Next". (Walkthrough's "plain" FALSE.)
- H2: "Related tools and reading" — CENTER 44px. (Walkthrough's "LEFT" FALSE.)
- NO intro paragraph.
- 3 cards, 3-col grid (2 ≤1024, 1 ≤767), gap 24px; card white, border #E6EBF3, radius 22px, padding 18px 18px 24px, gap 10px; image radius 12px (NOT linked — titles only are links); H4 12px/800/ls 1px #0B5BF4; H3 18px/800/1.35/-.4px, title link navy #091325; body 14.5px/1.6 #5D6675:
  1. COMPARISON — "Etsy SEO tools compared" → /guides/comparisons/etsy-seo-tools/ — "Six Etsy tools on what they cost and what each is good at, with prices checked and no affiliate links." Image tm-hero-1024x640.jpg, alt "Calculator beside a margin spreadsheet on a desk, working out eCommerce profit per order". Scene viewed: white calculator beside a printed spreadsheet with green header rows.
  2. GUIDE — "The Etsy SEO guide" → /guides/etsy-seo/ — "If the answer above is that your margin is fine but your volume is not, this is the other half of the problem." (Walkthrough: "the other half of the equation" — variant.) Image mpg-listing-1024x658.jpg, alt "Seller preparing and photographing products for a marketplace listing". Scene viewed: young woman in a sage-green shirt wrapping a turquoise mug in yellow tissue paper; blue mugs and a paper gift bag on the table; bookshelf and big windows behind.
  3. FREE AUDIT — "Have us run the shop" → /etsy-shop-management/ — "Listing optimisation, pricing, Etsy Ads and the weekly routine, run by the team that built this calculator." Image audit-hero-1024x640.jpg, alt "Senior strategists reviewing eCommerce performance charts during an audit session". Scene viewed: over-the-shoulder at a wooden table, hands pointing at printed bar charts, black calculator, coffee cups. (Walkthrough's /audit/ link FALSE — control is /etsy-shop-management/.)
- "All guides" outline button (12px radius, fa-arrow-right) centered below the grid (margin-top 30px) → /guides/.

## §7 Final CTA (section 4607c39, wrapper 90px 0 100px)
- GRADIENT panel (inner container 0f3970a: linear-gradient(125deg,#0B5BF4,#0A44C4), radius 28px, padding 72px 56px, gap 18px, align center). Built with the inner-container pattern (`<section class="section final-cta-blue tef-page tef-cta"><div class="container">`).
- H2 (cafff5e): "Selling well and still not making money?" — CENTER, white 44px (36px ≤1024, 30px ≤767).
- Body (656877f): 17px/1.7 #CFE0FE, max-width 640px, centered (16px ≤1024): "On Etsy that is usually pricing that never accounted for the shipping percentage, or Offsite Ads arriving at 15% once a shop starts working. The free audit reads your real numbers and says which it is." (Walkthrough's version — "arriving at the worst moment. Book a free audit and we will price five of your listings properly." — is the variant.)
- Buttons (12px radius): white solid, blue text #0B5BF4, icon fa-calendar-days before: "Request the Free Audit" → /ecommerce-audit/. Ghost transparent, 2px rgba(255,255,255,.42) border, icon fa-arrow-right after: "Book a Strategy Call" → /book-a-strategy-call/. (Walkthrough's /audit/ and /strategy-call/ FALSE.)

## Links (control, 16 total / 13 unique)
`/`, `/resources/`, `/tools/` (×6 incl. hero pill "Calculator" + "All tools"), `/etsy-shop-management/` (×2: hero pill "Etsy" + Next card 3), `#sp-calc`, `https://www.etsy.com/legal/fees/` (external), `/tools/ecommerce-profit-margin-calculator/`, `/tools/average-order-value-calculator/`, `/guides/comparisons/etsy-seo-tools/`, `/guides/etsy-seo/`, `/guides/`, `/ecommerce-audit/`, `/book-a-strategy-call/`.

## Images (5)
- tef-hero.webp NEW (mpg-ops scene) — hero
- tef-read.webp NEW (sp-read scene) — Reading it
- tef-tm.webp NEW (tm-hero scene) — Next card 1
- tef-listing.webp NEW (mpg-listing scene) — Next card 2
- tpd-audit.webp REUSED (audit-hero scene — same live file as the product-description page's Next card 3; scene matches: strategists reviewing charts at a table) — Next card 3

## Walkthrough corrections (all proven against control)
- Hero pills DO exist (2, linked); hero intro is 3 sentences, not 1; the "surprises" line under the hero image was never mentioned.
- ALL 5 eyebrows are pill chips (walkthrough: plain); ALL 5 section H2s are CENTER 44px (walkthrough: LEFT).
- Calculator intro wording differs ("payment processing rate … whether you pay a regulatory operating fee at all").
- "What shipping costs you" helper omits "the buyer".
- Regulatory description is "Not charged in your country" (walkthrough: "Not applicable — domestic US sale", 0× in control).
- Rates note is longer; Etsy's fee page link is /legal/fees/ (walkthrough: /uk/legal/fees/).
- Reading-it bodies and all four Getting-it-wrong bodies are rewritten in control.
- Closing links: /tools/ecommerce-profit-margin-calculator/ (walkthrough: /tools/profit-margin-calculator/).
- Next card links: /guides/comparisons/etsy-seo-tools/, /guides/etsy-seo/, /etsy-shop-management/ (walkthrough: /comparisons/etsy-seo-tools-compared/, /guides/the-etsy-seo-guide/, /audit/).
- CTA body rewritten; CTA buttons → /ecommerce-audit/ + /book-a-strategy-call/ (walkthrough: /audit/ + /strategy-call/).
- The two "&dollar;" renderings (checklist item 3, FAQ Q6) ARE real in control (served HTML has "&amp;dollar;") and are reproduced verbatim.
- Walkthrough's image URLs: sp-read-1024x576.jpg and mpg-listing-1024x576.jpg — control files are 1024x658 (same scenes).

## Known gaps
- The clone's FaqAccordion does not render live's aria-label / nested-accordion attributes (accessibility only, not visible copy).
- The clone's shared Footer carries the LONG footer intro; this page's control carries the SHORT version ("…build profitable stores."). Per brief, the shared Footer is untouched.
- Created images are matching stand-ins, not pixel-identical to the live photos.
