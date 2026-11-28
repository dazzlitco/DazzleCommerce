# Cookies Policy extraction — https://dazzlecommerce.com/cookies-policy/

> **REDO 2026-11-28 (one page at a time, vs the live rendered page):** walkthrough landed on an A/B experiment variant — the twentieth occurrence, the most wholesale yet (nearly the whole page's copy rewritten: hero intro, What Cookies Are, Your Choices, H2 "Which Cookies We Use", all four H3s with taglines, all cookie lists with different cookies/durations, categories note, Third-Party Providers, Managing Cookies with "→" paths + a fifth item, Do Not Track, Changes H2 and text, old footer intro). Served HTML (268,484 bytes, fetched 2026-11-28 07:18 PST) proves it: 0 variant strings present, 68/68 control strings present. Rebuilt: centered 50px hero on #F7F9FC, last-updated line at the top of the body column, ONE continuous white 1200px legal body (17px/1.78, H2 44px, H3 24px), categories as H3 + intro + list in sequence, gradient CTA panel; twitter label1/data1 added via metadata `other` (Next 15's Twitter type has no fields for them). Code pushed `11127e2` (remote page + globals byte-identical to local).
Fetched fresh 2026-11-23 via curl (268,403 bytes, HTTP 200). Source: WordPress / Hello Elementor / Elementor Pro (data-elementor-type="wp-page", post ID 25). Font: Plus Jakarta Sans. Brand blue in inline CSS: #0B5BF4 / #0340FB, dark navy #091325, light blue #EFF4FD / #E6EBF3.
Copy below is word-for-word from the live HTML. Nothing invented. Where the live copy has a typo or quirk, it is kept and noted.

## Meta
- Title: `Cookies Policy | Dazzle Commerce`
- Description: `Which cookies Dazzle Commerce uses, why we use them, how long they last and how to change your cookie preferences at any time.`
- Canonical: https://dazzlecommerce.com/cookies-policy/
- OG type: article, og:site_name: Dazzle Commerce, og:locale: en_US, og:url: https://dazzlecommerce.com/cookies-policy/
- og:updated_time / article:modified_time: 2026-08-26T01:58:38-05:00; article:published_time: 2026-08-15T07:14:04-05:00
- Twitter card: summary_large_image; twitter:label1 `Time to read`, twitter:data1 `3 minutes`
- Robots: index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large
- No og:image in the live head (no `og:image` property found).
- JSON-LD (Rank Math): BreadcrumbList Home → Cookies Policy; WebPage + Article, headline `Cookies Policy | Dazzle Commerce`, keywords `cookies policy`, datePublished 2026-08-15T07:14:04-05:00, dateModified 2026-08-26T01:58:38-05:00, inLanguage en-US. Quirk: the Article author is a Person whose slug is `shaheensagar2000yahoo-com`.

## Header (site header — same as homepage)
- Logo: "Dazzle Commerce" (links to /)
- Phone: +1 (555) 010-2400 → tel:+15550102400
- CTA: "Get Free Strategy Call" → https://calendly.com/dazzlecommerce/30min (target _blank)
- Nav (top level): Services, Platforms, Industries, Locations, Resources, Contact — mega-menus identical to the homepage extraction (see clone-plan/homepage-extraction.md). Not repeated here.

## Main content — in order

### 1. Hero
- H1: `Cookies Policy`
- Copy: `Exactly which cookies this site sets, what each one does, how long it lasts and how to turn the optional ones off.`
- No eyebrow, no breadcrumb, no hero image, no CTA buttons on the live page (text-only hero).
- Dateline (separate text block directly under the hero): `Last updated: 1 August 2026 · Effective immediately upon posting` — "Last updated:" is bold on the live page; the separator is a middot with non-breaking spaces around it.

### 2. What Cookies Are (H2)
- P: `Cookies are small text files placed on your device when you visit a website. They let a site remember your actions and preferences over time. We also use similar technologies — local storage, pixels and software development kits — and refer to all of them as “cookies” throughout this policy.`
- P: `Cookies set by dazzlecommerce.com are first-party. Cookies set by services we embed, such as analytics or video, are third-party. Session cookies expire when you close your browser; persistent cookies survive until they expire or you delete them.` — "first-party" and "third-party" are bold on the live page.

### 3. Your Choices (H2)
- P: `Essential cookies are always on because the site cannot function without them. Everything else — analytics, advertising and preference cookies — is off until you opt in through the consent banner, and you can change your mind at any time.` — "Essential cookies are always on" is bold on the live page.
- P: `To update your preferences, open the cookie settings link in the site footer, or clear cookies for this domain in your browser to be asked again on your next visit. Withdrawing consent does not affect processing that already took place lawfully. We honour Global Privacy Control (GPC) browser signals as a valid opt-out where applicable law recognises them.`

### 4. Categories of Cookies We Use (H2)
- No intro paragraph under this H2 on the live page — it goes straight to the first H3.

#### 4a. 1. Strictly necessary (H3)
- P: `Required for the site to work. These cannot be switched off because disabling them would break security, load balancing and remembering your consent choice.`
- List (cookie name bold, then em-dash, then purpose and duration in parentheses):
  - `dz_consent` — stores your cookie preferences (12 months, first-party).
  - `dz_session` — maintains session state across pages (session, first-party).
  - `dz_csrf` — protects forms against cross-site request forgery (session, first-party).
  - `__cf_bm` — bot management and abuse prevention (30 minutes, third-party).

#### 4b. 2. Analytics and performance (H3)
- P: `Help us understand which pages are useful and where people get stuck. Data is aggregated and IP addresses are truncated before storage.`
- List:
  - `_ga` — distinguishes unique visitors, Google Analytics 4 (13 months, third-party).
  - `_ga_<id>` — persists session state for GA4 (13 months, third-party).

#### 4c. 3. Advertising and measurement (H3)
- P: `Used to measure campaign performance. Set only with your consent, and we operate Google Consent Mode v2 so no advertising identifiers are transmitted before you opt in.`
- List:
  - `_gcl_au` — attributes conversions to Google Ads campaigns (90 days, third-party).
  - `_fbp` — measures and attributes Meta advertising (90 days, third-party).
  - `li_sugr / bcookie` — LinkedIn campaign measurement (up to 12 months, third-party).

#### 4d. 4. Functional and preference (H3)
- No intro paragraph under this H3 on the live page — it goes straight to the list.
- List:
  - `dz_prefs` — remembers display preferences such as region (6 months, first-party).
  - `YSC / VISITOR_INFO1_LIVE` — embedded YouTube video playback (session / 6 months, third-party).
- Note paragraph after the last list: `Cookie names and durations are set by the providers and can change without notice. We review this list quarterly.`

### 5. Third-Party Providers (H2)
- P: `The third-party services that may set cookies on this site, and their own policies: Google (Analytics, Ads, Tag Manager), Meta Platforms, LinkedIn, Cloudflare and YouTube. We do not control these cookies. Blocking them in your browser will not affect the core functionality of this site.`
- Links (all target _blank, rel noopener noreferrer):
  - `Google` → https://policies.google.com/privacy
  - `Meta Platforms` → https://www.facebook.com/privacy/policy
  - `LinkedIn` → https://www.linkedin.com/legal/privacy-policy
  - `Cloudflare` → https://www.cloudflare.com/privacypolicy/
  - Quirk: `YouTube` is plain text — the only provider name in this sentence with no link.

### 6. Managing Cookies in Your Browser (H2)
- P: `Every major browser lets you view, block and delete cookies. Blocking all cookies will break parts of most websites, including this one.`
- List (browser name bold, then em-dash, then the menu path with › separators):
  - `Chrome` — Settings › Privacy and security › Third-party cookies.
  - `Safari` — Settings › Privacy › Manage Website Data.
  - `Firefox` — Settings › Privacy & Security › Cookies and Site Data.
  - `Edge` — Settings › Cookies and site permissions.
- P: `You can also opt out of Google Analytics across all sites using the official browser add-on.` — "official browser add-on" links to https://tools.google.com/dlpage/gaoptout (target _blank, rel noopener noreferrer).

### 7. Do Not Track (H2)
- P: `There is still no agreed industry standard for responding to Do Not Track browser signals, so we do not currently respond to them. We do honour Global Privacy Control signals, which are legally recognised in several jurisdictions.`

### 8. Changes and Contact (H2)
- P: `We update this policy whenever our cookie use changes materially and review it at least quarterly. Questions about cookies or tracking: privacy@dazzlecommerce.com. See also our Privacy Policy and GDPR Compliance pages.`
- Links:
  - `privacy@dazzlecommerce.com` → mailto:privacy@dazzlecommerce.com
  - `Privacy Policy` → /privacy-policy/
  - `GDPR Compliance` → /gdpr-compliance/ (link text on the live page is "GDPR Compliance", with no trailing "pages" inside the link)

### 9. Final CTA
- H2: `Questions about how we handle your data?`
- P: `Our privacy team answers within one business day. Email privacy@dazzlecommerce.com or use the contact form — no ticket queue, no chatbot.`
- Buttons: `Contact Us` → /contact/ ; `Back to Home` → /

## Footer (site footer — same as homepage)
- Footer legal links include `Privacy Policy` → /privacy-policy/ and `Cookies Policy` → /cookies-policy/ (shared Footer component in the clone). No other footer content is specific to this page.

## Quirks / gaps noted
- No cookie table exists on the live page: despite the subject, every cookie is given as a bullet list item (name — purpose, duration, party), not a `<table>`. Zero `<table>` elements in the fetched HTML.
- No table of contents / anchor navigation on the live page, and no visible cookie-preference widget or consent-banner markup in the fetched HTML. The copy in "Your Choices" refers to "the consent banner" and to "the cookie settings link in the site footer", but no distinct cookie-settings control was found in the fetched footer HTML — only the Cookies Policy link itself. (A consent banner may be injected by a script at runtime; it was not present in the fetched static HTML.) Fix pass 2026-11-23: the clone's "On this page" TOC, hero breadcrumb, "Manage Cookie Preferences" button and working cookie-preferences panel were all removed; the page now presents the policy text only, as live.
- Re-verified 2026-11-23 16:16 UTC via browser.open — this extraction confirmed verbatim (38/38 copy checks present after the fix pass).
- No images on the live page (no featured image, no og:image, no `<img>` in the main content).
- The "Effective immediately upon posting" dateline gives no separate effective date.
- Spelling is British throughout ("honour", "recognises", "organised" style) — kept verbatim.
- `__cf_bm` (Cloudflare) is listed under "Strictly necessary" but marked third-party — kept as live.
- The live page has no FAQ section and no JSON-LD FAQPage.
- **Correction 2026-11-23 (fresh curl fetch):** the live categories render as H3 + intro paragraph + `<ul>` in sequence (category 4 has no intro — straight to the list), with no card or grid markup. The clone had rendered each category as a card in a 2-column grid; flattened to live's sequence the same day. This was fetch-inferred from raw HTML, not render-proven.
