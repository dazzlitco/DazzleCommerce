# Affiliate Disclaimer extraction — https://dazzlecommerce.com/affiliate-disclaimer/
Fetched fresh 2026-11-23 via curl (269,409 bytes, HTTP 200). Source: WordPress / Hello Elementor / Elementor Pro. Font: Plus Jakarta Sans. Brand blue in inline CSS: #0B5BF4 / #0340FB, dark navy #091325, light blue #EFF4FD / #E6EBF3.
- **REDO 2026-11-30 (page 23, last core page):** verified against the live rendered page (walkthrough 07:55–07:58 PST + fresh HTML fetch 269,490 bytes 07:48 PST + CSS probes). Walkthrough matched control almost exactly — no wholesale variant; two slips rejected ("accept" vs control "receive" in Client Engagements P2; en dash vs hyphen in "product-market fit"). The extraction's calendar-icon note on the last-updated line was wrong (served widget has no icon) — corrected, no icon added. Rebuilt with `.ad-*` CSS mirroring the other legal pages (centered 50px hero on #F7F9FC, one white body on the 1200px container with 44px H2s + plain ul/ol, gradient CTA), twitter label1/data1 "4 minutes" via metadata `other`, FTC space bug fixed (`{" "}` before the italic guide title), body-H2 stepped sizes 36px/30px added ("Recommendations" overflowed 10px at 390px at 44px). Verified: build passes, screenshots of all 3 sections, alignment exact, copy 44/44 + 0 variant, 282 links / 94 unique only expected externals, 2 logos, mobile 390px 0 overflow. No photos (live body has no images). Pushed: code `8ef5657` (remote page + globals byte-identical).
Copy below is word-for-word from the live HTML (`<main>` / `.page-content`, Elementor post id 27). Nothing invented, nothing summarised or shortened. Where the live copy has a typo or quirk, it is kept and noted.

## Meta
- Title: `Affiliate Disclaimer | Dazzle Commerce`
- Description: `Dazzle Commerce may earn commission from some links on this site. Where affiliate links appear, and the editorial rules that keep recommendations honest.`
- Canonical: https://dazzlecommerce.com/affiliate-disclaimer/
- OG type: article, og:site_name: Dazzle Commerce, og:locale: en_US, og:url: https://dazzlecommerce.com/affiliate-disclaimer/
- og:updated_time: 2026-08-26T02:01:03-05:00; article:published_time: 2026-08-15T07:14:04-05:00; article:modified_time: 2026-08-26T02:01:03-05:00
- Twitter card: summary_large_image; twitter:label1 `Time to read`, twitter:data1 `4 minutes`
- Robots: index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large
- No og:image in the live head (no `og:image` property found).
- JSON-LD: `@graph` with Place / ProfessionalService+Organization (Dazzle Commerce, 1201 Commerce Street, Suite 400, Austin, TX 78701, hello@dazzlecommerce.com, telephone +1 (555) 012-3456), WebSite, BreadcrumbList (Home → Affiliate Disclaimer), WebPage (datePublished 2026-08-15T07:14:04-05:00, dateModified 2026-08-26T02:01:03-05:00). No FAQPage schema on this page.

## Header (site header — same as homepage)
- Logo: "Dazzle Commerce" (links to /)
- Nav and CTAs identical to the homepage extraction (see clone-plan/homepage-extraction.md). Not repeated here.

## Main content — in order

### 1. Hero
- H1: `Affiliate Disclaimer`
- Copy: `Where we earn commission, what commercial relationships we hold, and the rules that keep our recommendations independent of who pays us.`
- Meta line (plain text, with a calendar-days icon in the live markup): `Last updated: 1 August 2026  ·  Effective immediately upon posting` — “Last updated:” is **bold** on live.
- No hero image on the live page (text-only hero). No eyebrow label above the H1 on the live page.

### 2. The Short Version
- H2: `The Short Version`
- P1: `Some links on this site earn us a commission. None of them cost you anything extra, none of them change what we recommend to clients, and we tell you when a link is one of them. If a tool is wrong for your business we will say so whether or not we are paid by its maker.` — the first sentence ("Some links on this site earn us a commission.") is **bold** on the live page (confirmed in the 2026-11-23 re-fetch; restored in the clone in the fix pass).
- P2: `The rest of this page explains the detail, because “we only recommend products we believe in” is what every affiliate site says and none of them define.`
- Note the curly quotation marks around “we only recommend products we believe in” — kept verbatim.

### 3. Federal Trade Commission Disclosure
- H2: `Federal Trade Commission Disclosure`
- P1: `In accordance with the United States Federal Trade Commission’s 16 CFR Part 255, Guides Concerning the Use of Endorsements and Testimonials in Advertising, we disclose that Dazzle Commerce has material connections with some of the products and services mentioned on this website.` — the guide title (*Guides Concerning the Use of Endorsements and Testimonials in Advertising*) is *italic* on the live page (confirmed in the 2026-11-23 re-fetch; restored in the clone in the fix pass).
- P2: `A material connection means a relationship that might affect the weight or credibility you give our recommendation — typically a commission, a referral fee, a partner tier benefit or free access to a product. Where such a connection exists, it is disclosed at or near the point of the recommendation as well as on this page.`
- P3: `We also comply with the UK Competition and Markets Authority guidance on hidden advertising and the Advertising Standards Authority CAP Code, and with the Australian Competition and Consumer Commission’s guidance on influencer and affiliate disclosure.`

### 4. Types of Commercial Relationship We Have
- H2: `Types of Commercial Relationship We Have`
- Bulleted list (5 items, no intro paragraph), each item with a **bold lead-in** before the em-dash (confirmed in the 2026-11-23 re-fetch; bold restored in the clone in the fix pass):
  - `Affiliate links — we earn a commission if you sign up through our link. Marked inline and listed on this page.`
  - `Platform partnerships — certified partner status with Shopify, Google, Meta, Amazon Ads and Klaviyo. Stated on our About page.`
  - `Referral agreements — a fee when we refer a client to a specialist outside our scope. Disclosed to the client before any introduction.`
  - `Review access — free or discounted product access for evaluation. Stated in the article concerned.`
  - `Sponsored content — we do not accept this. See below.`
- Quirk: the last item says “See below.” but there is no later section headed or dedicated to sponsored content on the live page — the refusal is only restated as “No paid placement, ever” under “How We Keep Recommendations Independent”. Kept verbatim.

### 5. Tools We May Earn Commission From
- H2: `Tools We May Earn Commission From`
- P1: `We frequently recommend software in articles, audits and client work. We hold affiliate or partner arrangements with providers in these categories: eCommerce platforms and hosting; email and SMS marketing platforms; analytics, attribution and conversion testing tools; marketplace and feed management software; reviews, loyalty and subscription applications; and site search, personalisation and page builder applications.`
- P2: `A current named list is available on request from hello@dazzlecommerce.com, and is provided to every client during onboarding before any tooling recommendation is made.`
  - Link: `hello@dazzlecommerce.com` → `mailto:hello@dazzlecommerce.com`
- Quirk: the live page gives categories only — no named tools or vendors are listed anywhere on the page, despite the earlier list item saying affiliate links are “listed on this page”.

### 6. How We Keep Recommendations Independent
- H2: `How We Keep Recommendations Independent`
- Numbered list (4 items, `<ol>` on live, no intro paragraph), each item with a **bold lead sentence** (corrected in the 2026-11-23 fix pass — the original extraction wrongly said bulleted; the fresh browser.open re-fetch shows `1.`–`4.` with bold lead-ins):
  - `Commission never enters the selection process. Tools are chosen on fit, cost, support quality and data portability. The commercial arrangement is checked afterwards, purely for disclosure purposes.`
  - `Client work overrides everything. If the best tool for a client pays us nothing, that is the one we recommend. This happens routinely.`
  - `We publish negative assessments of partner products. Several tools we hold affiliate arrangements with have been criticised in our own articles where the criticism was warranted.`
  - `No paid placement, ever. We do not accept payment for inclusion in a comparison, for a guest post, for a link, or for a favourable review.`

### 7. What This Costs You
- H2: `What This Costs You`
- P1: `Nothing. Affiliate commissions are paid by the vendor out of their marketing budget. You pay the same price you would pay going direct, and in some cases our partner status secures a better rate or an extended trial than the public offer. Where an affiliate arrangement gives us a discount we can pass on, we pass it on.`

### 8. Client Engagements
- H2: `Client Engagements`
- P1: `For clients under contract, our position is stricter. Before recommending any paid tool we disclose whether we hold a commercial relationship with the vendor and what it is worth. Where a client prefers, we will waive the commission or credit it against their invoice — you only have to ask.`
- P2: `We do not receive commission on media spend. Our fees are stated in the engagement agreement and we take no rebate, kickback or volume incentive from any advertising platform.`

### 9. Amazon Associates
- H2: `Amazon Associates`
- P1: `Dazzle Commerce may participate in the Amazon Services LLC Associates Program, an affiliate advertising programme designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. As an Amazon Associate we may earn from qualifying purchases. Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.`

### 10. Testimonials and Results
- H2: `Testimonials and Results`
- P1: `Testimonials on this site reflect the experience of individual clients and are not a guarantee that you will achieve comparable results. Performance figures in our case studies are measured against a pre-engagement baseline using client analytics and are specific to that client’s category, margin structure and starting position.`
- P2: `Nothing on this site should be taken as a promise, guarantee or forecast of financial results. eCommerce outcomes depend on many factors outside any agency’s control, including product-market fit, pricing, competition, supply chain and macroeconomic conditions.`

### 11. No Professional Advice
- H2: `No Professional Advice`
- P1: `Content on this website is provided for general information only and does not constitute legal, accounting, tax or financial advice. Consult a qualified professional in your jurisdiction before acting on anything you read here.`

### 12. Questions
- H2: `Questions`
- P1: `If anything on this page is unclear, or you would like the current named list of our affiliate and partner relationships, contact hello@dazzlecommerce.com. See also our Privacy Policy and Cookies Policy.`
  - Link: `hello@dazzlecommerce.com` → `mailto:hello@dazzlecommerce.com` (second mailto on the page)
  - Link: `Privacy Policy` → `/privacy-policy/`
  - Link: `Cookies Policy` → `/cookies-policy/`

### 13. Closing block — Questions about how we handle your data?
- H2: `Questions about how we handle your data?`
- P1: `Our privacy team answers within one business day. Email privacy@dazzlecommerce.com or use the contact form — no ticket queue, no chatbot.`
- Quirk: `privacy@dazzlecommerce.com` is plain text in the live HTML, NOT a mailto link. Kept as plain text in the clone (rendered as a mailto would change the live behaviour; see Clone notes).
- The closing block is the **blue gradient block** (same as the other policy pages), not a soft section.
- Buttons:
  - `Contact Us` → `/contact/` (with a calendar-days icon in the live markup)
  - `Back to Home` → `/` (with an arrow-right icon in the live markup)

## Links on the page (all, in order)
- `hello@dazzlecommerce.com` → `mailto:hello@dazzlecommerce.com` (section 5)
- `hello@dazzlecommerce.com` → `mailto:hello@dazzlecommerce.com` (section 12)
- `Privacy Policy` → `/privacy-policy/` (section 12; no privacy-policy clone page exists yet at time of writing — link kept as-is to the future clone route)
- `Cookies Policy` → `/cookies-policy/` (section 12; no cookies-policy clone page exists yet at time of writing — link kept as-is to the future clone route)
- `Contact Us` → `/contact/` (closing block)
- `Back to Home` → `/` (closing block)

## Quirks / notes
- The live page has NO images inside `<main>` at all (text-only page; the only imagery is the site header/footer). Any image in the clone is therefore an illustrative addition, not a reproduction.
- The live page has NO table of contents and NO anchor navigation. Section headings have no anchor ids in the live HTML.
- The live page has NO tables.
- The live page has NO form (no `<form>` or `<input>` elements in `<main>`).
- British spelling throughout the live copy (“programme”, “personalisation”, “favourable”, “criticised”) — kept verbatim in the clone.
- Breadcrumb in JSON-LD only (Home → Affiliate Disclaimer); no visible breadcrumb in `<main>`.
- “Last updated: 1 August 2026” in the visible copy predates the `article:modified_time` of 2026-08-26 in the head — both kept as found; the visible line is reproduced verbatim.
- No og:image; Twitter card is summary_large_image but no image URL is supplied in the head.

## Clone notes
- Clone route: /affiliate-disclaimer/ (Next.js app/affiliate-disclaimer/page.tsx).
- All 13 blocks above reproduced verbatim: H1 + intro + last-updated line, 10 H2 content sections, and the closing data-questions block with its two buttons.
- Additions (not live copy, noted here): none remain. The clone previously had a compact “On this page” anchor list under the hero and one illustrative hero image, generated locally and prefixed `affiliate-disclaimer-` (the live page has neither); both were removed in the 2026-11-23 fix pass (the image file `public/images/affiliate-disclaimer-hero.webp` remains on disk, unused).
- Re-verified 2026-11-23 16:16 UTC via browser.open — this extraction confirmed, with the corrections above (29/29 copy checks present after the fix pass).
- `privacy@dazzlecommerce.com` is kept as plain text, matching the live HTML (not a mailto link).
- Links to /privacy-policy/ and /cookies-policy/ point at the future clone routes, which do not exist yet in this repo.
- **Correction 2026-11-23 (fresh curl fetch):** “Last updated:” is bold on live (the clone had it unbolded — restored), and the closing block is the blue gradient block like the other policy pages (the clone had it as a soft section with `btn`/`btn-outline` — changed to `section-blue final-cta` with `btn-light` + transparent buttons). FTC italics already matched and were left alone.
