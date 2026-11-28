# Privacy Policy — full extraction

> **REDO 2026-11-28 (one page at a time, vs the live rendered page):** walkthrough landed on an A/B experiment variant — the nineteenth occurrence (Contact Us as a bullet list with a plain-text phone; CTA as a pale flat band with a solid blue button; CTA email as a mailto link; bold lead-ins in How Long We Keep Data). Served HTML (270,585 bytes, fetched 2026-11-28 05:39 PST) proves all four claims wrong: Contact Us is ONE paragraph with `<br>` breaks and the phone IS a `tel:` link; the CTA panel is the blue gradient (white calendar button + ghost button); the CTA email is plain text; How Long We Keep Data has no bold lead-ins. Copy audit 65/65 control strings present, 0 variant strings. Rebuilt: centered 50px hero on #F7F9FC, last-updated line at the top of the body column, white 1200px legal body (17px/1.78, H2 44px, H3 24px), Contact Us as one paragraph with line breaks, gradient CTA panel. Code pushed `38ee866` (remote page + globals byte-identical to local).

Source: https://dazzlecommerce.com/privacy-policy/ — re-fetched fresh 2026-11-23 (browser.open crawl 2026-11-23 15:00 UTC; raw HTML via curl, 270,504 bytes)
Fix pass 2026-11-23: a fresh re-fetch attempt (browser.open, 16:16 UTC) failed with a network error, so verification used this same-day curl extraction; no copy differences were found — the clone already matched word-for-word (36/36 copy checks present). Only change: the clone's hero eyebrow repeating the H1 was removed (no such label on the live page).
Title: Privacy Policy | Dazzle Commerce
Description: How Dazzle Commerce collects, uses, shares and protects personal data, and the privacy rights available to visitors, clients and subscribers.
Canonical: https://dazzlecommerce.com/privacy-policy/ | og:type: article | og:locale: en_US | og:site_name: Dazzle Commerce | og:title: Privacy Policy | Dazzle Commerce | og:description: (same as meta description) | og:url: https://dazzlecommerce.com/privacy-policy/ | og:updated_time: 2026-08-26T01:56:44-05:00 | twitter:card: summary_large_image | twitter:title: Privacy Policy | Dazzle Commerce | article:published_time: 2026-07-01T05:50:31-05:00 | article:modified_time: 2026-08-26T01:56:44-05:00
No og:image / twitter:image on the live page. No images anywhere in the page main content (`<main id="content">` contains zero `<img>` tags). No table of contents / anchor navigation in the page body. No tables in the page body.

## Sections in order (from the live page body, header/footer excluded)
1. Hero — H1 "Privacy Policy", intro line, no hero image
2. Last-updated line — "Last updated: 1 August 2026 · Effective immediately upon posting"
3. Who We Are
4. Information We Collect — H3 "Information you give us", H3 "Information we collect automatically"
5. How and Why We Use Your Data
6. Who We Share Data With
7. International Transfers
8. How Long We Keep Data
9. Your Rights
10. How We Protect Your Data
11. Cookies, Links and Changes
12. Contact Us
13. Final CTA — H2 "Questions about how we handle your data?", buttons "Contact Us" -> /contact/, "Back to Home" -> /

## Full text, in live order

- H1: Privacy Policy
- P: How we collect, use, store and protect personal data — and the rights you have over it. Written to be read rather than skimmed past.
- P: **Last updated:** 1 August 2026 · Effective immediately upon posting
- H2: Who We Are
- P: Dazzle Commerce (“we”, “us”, “our”) is an eCommerce management and marketing agency with its head office at 1201 Commerce Street, Suite 480, Austin, TX 78701, United States. This policy explains what we do with personal data collected through dazzlecommerce.com and in the course of providing our services.
- P: For the purposes of the UK and EU General Data Protection Regulation, Dazzle Commerce is the **data controller** for personal data collected via this website and in our direct dealings with you. When we process data inside a client’s advertising, analytics or store platforms on their instructions, we act as a **data processor** under a separate data processing agreement.
- P: Data protection enquiries: privacy@dazzlecommerce.com.
- H2: Information We Collect
- H3: Information you give us
- LI: **Contact and enquiry data** — name, work email, phone number, company name and store URL submitted through our forms.
- LI: **Commercial context** — platform, revenue range, budget range and the services you express interest in.
- LI: **Free-text content** — whatever you choose to tell us in a message field, on a call or by email.
- LI: **Newsletter subscription** — email address and engagement history if you subscribe.
- H3: Information we collect automatically
- LI: **Technical data** — IP address, browser type and version, device type and operating system.
- LI: **Usage data** — pages viewed, time on page, referring URL, scroll depth and outbound link clicks.
- LI: **Cookie data** — as described in our [Cookies Policy](/cookies-policy/). Non-essential cookies are only set after you consent.
- P: We do not knowingly collect special category data, and we ask that you do not include it in free-text fields. We do not collect data from anyone under 16.
- H2: How and Why We Use Your Data
- P: We use personal data only where we have a lawful basis to do so.
- LI: **Responding to enquiries and preparing your free audit** — steps prior to entering a contract.
- LI: **Delivering contracted services** — performance of a contract.
- LI: **Sending the newsletter** — consent.
- LI: **Improving the website and understanding demand** — legitimate interests, or consent where cookies are involved.
- LI: **Measuring advertising performance** — consent.
- LI: **Meeting accounting, tax and legal obligations** — legal obligation.
- LI: **Establishing or defending legal claims** — legitimate interests.
- P: **We do not sell personal data**, and we do not share it with third parties for their own marketing purposes.
- H2: Who We Share Data With
- P: We share personal data only with service providers who process it on our behalf under contract, and only to the extent necessary: cloud hosting and website infrastructure, customer relationship management and email delivery, analytics and advertising measurement, scheduling and video conferencing, accounting and payment processing, and professional advisers where required.
- P: We may also disclose data where required by law, court order or a regulator, or in connection with a merger, acquisition or sale of assets — in which case you will be notified before your data becomes subject to a different privacy policy.
- H2: International Transfers
- P: We operate across the United States, United Kingdom, Canada, Australia and the UAE, so personal data may be transferred outside your country of residence. Where data leaves the UK or EEA, we rely on an adequacy decision where one exists, or on Standard Contractual Clauses together with a transfer risk assessment and supplementary technical measures such as encryption in transit and at rest.
- H2: How Long We Keep Data
- LI: Enquiries that do not become clients — 24 months from last contact.
- LI: Client records and deliverables — 7 years after the engagement ends.
- LI: Contracts and billing records — 7 years, for tax and accounting purposes.
- LI: Newsletter subscribers — until you unsubscribe, then 12 months of suppression data.
- LI: Website analytics — 14 months. Cookie consent records — 12 months.
- P: When a retention period ends, data is deleted or irreversibly anonymised.
- H2: Your Rights
- P: Depending on where you live, you may have the right to **access** the personal data we hold, **rectify** inaccurate data, request **erasure**, **restrict** processing, **port** your data, **object** to processing based on legitimate interests and to direct marketing at any time, and **withdraw consent** without affecting prior lawful processing. We do not carry out solely automated decision-making with legal or similarly significant effects.
- P: California residents additionally have the right to know what personal information is collected, to request deletion, to correct inaccurate information and not to be discriminated against for exercising those rights. We do not sell or share personal information as those terms are defined under the CCPA/CPRA.
- P: To exercise any right, email privacy@dazzlecommerce.com. We respond within 30 days and will not charge a fee unless a request is manifestly unfounded or excessive. See also our [GDPR Compliance page](/gdpr-compliance/).
- H2: How We Protect Your Data
- LI: TLS encryption in transit and encryption at rest for stored records.
- LI: Role-based access control with least-privilege defaults, reviewed quarterly.
- LI: Mandatory multi-factor authentication on every internal system and client platform.
- LI: Vetted subprocessors bound by written data processing agreements.
- LI: Annual security training and a documented incident response plan.
- LI: Client credentials held in an audited password manager, never in email or spreadsheets.
- P: No system is perfectly secure. If a breach affects your rights and freedoms we will notify the relevant supervisory authority within 72 hours and inform you without undue delay where the risk is high.
- H2: Cookies, Links and Changes
- P: Essential cookies are always active; analytics and advertising cookies are set only after you consent. Full detail is in our [Cookies Policy](/cookies-policy/). This site links to third-party websites and may contain affiliate links, disclosed in our [Affiliate Disclaimer](/affiliate-disclaimer/). We review this policy at least annually; where changes are significant we will notify you before they take effect.
- H2: Contact Us
- P: Privacy enquiries and rights requests: privacy@dazzlecommerce.com
- P: General enquiries: hello@dazzlecommerce.com
- P: Post: Dazzle Commerce, 1201 Commerce Street, Suite 480, Austin, TX 78701, United States
- P: Phone: +1 (555) 010-2400 — wrapped in a `tel:+15550102400` link on live.
- H2: Questions about how we handle your data?
- P: Our privacy team answers within one business day. Email privacy@dazzlecommerce.com or use the contact form — no ticket queue, no chatbot.
- A: Contact Us -> /contact/
- A: Back to Home -> /

## In-content links (all, verbatim from the live HTML)
- Cookies Policy -> /cookies-policy/ (appears twice: under "Information we collect automatically" and under "Cookies, Links and Changes")
- GDPR Compliance page -> /gdpr-compliance/ (under "Your Rights")
- Affiliate Disclaimer -> /affiliate-disclaimer/ (under "Cookies, Links and Changes")
- Contact Us button -> /contact/ ; Back to Home button -> /
- Mailto links present in the page HTML: mailto:privacy@dazzlecommerce.com, mailto:hello@dazzlecommerce.com

## Quirks / discrepancies — kept verbatim, not reconciled
- The visible "Last updated:" line says **1 August 2026**, but the page schema / meta says dateModified **2026-08-26T01:56:44-05:00** and datePublished **2026-07-01T05:50:31-05:00**. Both are recorded as found.
- Body text gives the head office as **Suite 480**, 1201 Commerce Street, Austin, TX 78701; the page's JSON-LD schema gives the organisation/place address as **Suite 400** at the same street address. Body wording is used in the clone.
- Body "Contact Us" phone is **+1 (555) 010-2400**; the JSON-LD schema telephone is **+1 (555) 012-3456**. Body wording is used in the clone.
- JSON-LD opening hours are "Mo,Tu,We,Th,Fr,Sa,Su 09:00-17:00". The crawler's "Additional Details" block (Description / Published / Updated / address / phone / email / "Mon–Fri, 9:00–18:00 CT") is structured-data-derived, not visible page copy — the strings "Additional Details" and "Mon–Fri, 9:00–18:00 CT" do not appear in the live HTML, so that block is NOT reproduced as page content; only the description sentence (which matches the meta description) and the published/updated dates are recorded here.
- ~~Emails in the body copy are plain text (privacy@dazzlecommerce.com, hello@dazzlecommerce.com); the mailto: links exist in the page HTML (header/footer) and are used for the email links in the clone.~~ **Correction 2026-11-23 (fresh curl fetch): this line was wrong — the body emails ARE mailto: links on live** (`privacy@dazzlecommerce.com` → mailto:privacy@dazzlecommerce.com in the “Who We Are”, “Your Rights” and “Contact Us” sections; `hello@dazzlecommerce.com` → mailto:hello@dazzlecommerce.com under “Contact Us”). The clone already rendered them as mailto links, so no page change was needed for the emails.
- **Correction 2026-11-23 (fresh curl fetch):** the “Contact Us” phone `+1 (555) 010-2400` is a `tel:+15550102400` link on live; the clone had it as plain text. Wrapped in the tel link the same day.
- No FAQ section, no form, no images, no tables, no table of contents on the live page.
