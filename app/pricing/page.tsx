import type { Metadata } from "next";
import { Pill } from "@/components/Pill";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Management Pricing & Packages | Dazzle Commerce",
  description:
    "Transparent eCommerce management pricing. Three packages from $3,500/month covering store management, SEO, PPC, CRO and reporting. Free scoping audit.",
  alternates: { canonical: "https://dazzlecommerce.com/pricing/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/pricing/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Management Pricing & Packages | Dazzle Commerce",
    description:
      "Transparent eCommerce management pricing. Three packages from $3,500/month covering store management, SEO, PPC, CRO and reporting. Free scoping audit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Management Pricing & Packages | Dazzle Commerce",
    description:
      "Transparent eCommerce management pricing. Three packages from $3,500/month covering store management, SEO, PPC, CRO and reporting. Free scoping audit.",
  },
};

const faqs: Faq[] = [
  {
    q: "How much does eCommerce management cost?",
    a: "Most engagements sit between $3,500 and $18,000 per month. Where you land depends on channel count, catalog size and ad spend under management rather than on a headcount formula. Our Starter package begins at $3,500 a month for a single platform, Growth at $7,500 for multi-channel work, and Scale is scoped individually and typically starts around $15,000. The free audit produces the actual number before you commit to anything.",
  },
  {
    q: "What does a full service eCommerce agency actually include?",
    a: "In our case: store and marketplace management, eCommerce SEO, paid media, conversion optimisation, email and SMS retention, development and creative — delivered by one team against one strategy. The distinction that matters is not the list of eCommerce services on offer but whether one accountable person owns the outcome across all of them. Ours does, and they are named in your contract.",
  },
  {
    q: "Do I have to sign a long contract?",
    a: "There is an initial 90-day term, because nothing meaningful can be judged in less than one quarter. After that every package is month-to-month. We do not use auto-renewing annual lock-ins, and everything we build for you — tracking, templates, documentation, creative — remains yours if you leave.",
  },
  {
    q: "Can I start with one service instead of a full package?",
    a: "Yes, and roughly half of new clients do. A single discipline — usually eCommerce SEO, Amazon management or paid media — is a sensible way to start if cash flow is tight or you want to test how we work. Our standalone eCommerce SEO packages are scoped to the size of the catalogue rather than the size of the company, so a 200-SKU store is not paying for enterprise process it will never use. The audit will tell you which single service has the highest expected return for your situation, even when that is not the largest engagement we could sell you.",
  },
  {
    q: "Is advertising spend included in the monthly fee?",
    a: "No. Management fees and media spend are always separate and always billed separately. Your ad budget goes directly to the platforms on your own payment methods, so you keep ownership of the accounts and full visibility of every dollar. We will never mark up media or take a hidden percentage of spend.",
  },
  {
    q: "Are these packages suitable for a small business or a startup?",
    a: "Starter is built for exactly that — an eCommerce agency engagement for small business and early-stage brands, typically $25K to $100K a month in revenue, where the priority is fixing the operational floor before scaling spend. It is also the tier where affordable eCommerce SEO is realistic: a narrow scope on a small catalogue costs a fraction of a full-channel retainer, and we would rather do that one thing properly than sell you a tier you cannot yet use. Below roughly $25K a month we will usually tell you that outsourcing eCommerce management is premature and point you at what to do in-house first.",
  },
  {
    q: "What happens if we need to change package mid-engagement?",
    a: "You move up or down at the start of any month with no penalty and no re-onboarding. Growth is the tier most brands settle on, but moving from Growth to Starter after a strong quarter is a normal conversation rather than an awkward one. Add-ons can be attached to or removed from any tier independently.",
  },
  {
    q: "Why is the Scale tier priced as custom rather than published?",
    a: "Because publishing a number for that tier would be dishonest. At $500K a month and above the variables — market count, platform mix, engineering load, creative volume — swing the figure so widely that any single price would be wrong for most brands who read it. We publish the range it typically falls into, and the audit produces the specific number.",
  },
];

const tiers = [
  {
    name: "Starter",
    badge: null as string | null,
    tagline: "For single-storefront brands doing $25K–$100K a month.",
    description:
      "The operational floor fixed properly, by people who have done it before — so growth spend is not pouring into a leaking store.",
    price: "From $3,500",
    term: "per month · 3-month initial term",
    listHeading: "WHAT YOU GET",
    features: [
      "Store or marketplace management on one platform",
      "Product listing and catalog optimisation",
      "eCommerce SEO foundations and technical fixes",
      "One paid channel managed end to end",
      "Monthly report with contribution margin, not just ROAS",
      "A named senior strategist and a monthly call",
    ],
    cta: "Start with a free audit",
    ctaHref: "/ecommerce-audit/",
    featured: false,
  },
  {
    name: "Growth",
    badge: "BEST FOR SCALING BRANDS",
    tagline: "For multi-channel brands doing $100K–$500K a month.",
    description:
      "The full growth stack under one accountable team, replanned every quarter instead of set once and forgotten.",
    price: "From $7,500",
    term: "per month · month-to-month after 90 days",
    listHeading: "EVERYTHING IN STARTER, PLUS",
    features: [
      "Storefront and marketplace managed together, two platforms",
      "Full eCommerce SEO programme including content",
      "Google, Meta and marketplace ads on margin-tiered structures",
      "Conversion optimisation with a documented test roadmap",
      "Email and SMS lifecycle programme",
      "Fortnightly calls and a rolling 90-day roadmap",
      "Shared Slack channel with the whole pod",
    ],
    cta: "Book your free strategy call",
    ctaHref: "/book-a-strategy-call/",
    featured: true,
  },
  {
    name: "Scale",
    badge: null as string | null,
    tagline: "For $500K a month and up, or multi-market operations.",
    description:
      "A dedicated pod with engineering capacity and reporting your board will actually accept.",
    price: "Custom",
    term: "typically $15,000+ per month",
    listHeading: "EVERYTHING IN GROWTH, PLUS",
    features: [
      "All platforms and all markets under one strategy",
      "A dedicated pod with named specialists per discipline",
      "In-house development and replatforming capacity",
      "International expansion and multi-currency architecture",
      "Creative and content production included",
      "Weekly calls plus a monthly business review",
      "Custom dashboards and board-ready reporting",
    ],
    cta: "Request a custom scope",
    ctaHref: "/contact/",
    featured: false,
  },
];

const comparisonRows: { label: string; values: [string, string, string] }[] = [
  {
    label: "Best for",
    values: ["$25K–$100K / month", "$100K–$500K / month", "$500K+ / month or multi-market"],
  },
  {
    label: "Store Management",
    values: ["One platform", "Storefront + marketplace, two platforms", "All platforms and all markets"],
  },
  {
    label: "eCommerce SEO",
    values: [
      "Foundations and technical fixes",
      "Full programme including content",
      "Full programme plus international and hreflang",
    ],
  },
  {
    label: "PPC & Paid Media",
    values: [
      "One channel managed",
      "Google, Meta and marketplace ads",
      "All channels plus continuous creative testing",
    ],
  },
  {
    label: "CRO",
    values: [
      "Quarterly conversion review",
      "Documented test roadmap",
      "Continuous programme with dev resource",
    ],
  },
  {
    label: "Reporting",
    values: [
      "Monthly, with contribution margin",
      "Fortnightly, with channel-level margin",
      "Weekly plus a board-ready monthly pack",
    ],
  },
  {
    label: "Strategy",
    values: [
      "Monthly strategy call",
      "Rolling 90-day roadmap, replanned quarterly",
      "Quarterly business review with the leadership team",
    ],
  },
  {
    label: "Support",
    values: [
      "Email, one business day",
      "Email plus a shared Slack channel",
      "Dedicated pod, Slack, named specialists",
    ],
  },
];

const addOns = [
  {
    title: "Additional PPC Management",
    body: "Extra paid channels beyond your package — TikTok, Pinterest, Microsoft Ads or a second marketplace ad account, each with its own margin target.",
    icon: "fa-solid fa-bullseye",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "Marketplace Management",
    body: "Adding Walmart, eBay, Etsy or Noon to an existing engagement, including listing build, fee modelling and channel-level pricing.",
    icon: "fa-solid fa-store",
    tint: { background: "#ede9fe", color: "#7c3aed" },
  },
  {
    title: "Shopify Development",
    body: "Theme work, Online Store 2.0 sections, app integration, headless builds and full replatforms with tested redirect maps.",
    icon: "fa-solid fa-store",
    tint: { background: "#dcfce7", color: "#16a34a" },
  },
  {
    title: "Amazon Management",
    body: "Seller or Vendor Central management: catalog rebuilds, Buy Box defence, A+ Content, Brand Store and account-health remediation.",
    icon: "fa-solid fa-box-open",
    tint: { background: "#ffedd5", color: "#ea580c" },
  },
  {
    title: "Product Photography",
    body: "Studio and lifestyle shoots built for conversion, sized and cropped per channel including Amazon main-image compliance.",
    icon: "fa-solid fa-camera",
    tint: { background: "#ccfbf1", color: "#0d9488" },
  },
  {
    title: "Creative Production",
    body: "Static and video ad creative produced on a testing cadence, plus UGC and creator briefs written for your category.",
    icon: "fa-solid fa-palette",
    tint: { background: "#fce7f3", color: "#db2777" },
  },
  {
    title: "Email Automation",
    body: "Klaviyo or Braze build-out: welcome, abandonment, post-purchase, replenishment and winback flows with revenue attribution.",
    icon: "fa-solid fa-envelope",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "Conversion Rate Optimisation",
    body: "A dedicated CRO programme — research, prioritised hypotheses, build and analysis, with every test documented win or lose.",
    icon: "fa-solid fa-envelope",
    tint: { background: "#dcfce7", color: "#16a34a" },
  },
  {
    title: "Additional Markets",
    body: "A new country added to an existing engagement: viability model first, then hreflang, currency, localisation and local channel setup.",
    icon: "fa-solid fa-globe",
    tint: { background: "#ffedd5", color: "#ea580c" },
  },
];

const included = [
  {
    title: "Dedicated Account Setup",
    body: "A structured onboarding: access audit, tracking verification, baseline capture and a documented account map before any work starts.",
    icon: "fa-solid fa-lightbulb",
  },
  {
    title: "Performance Reporting",
    body: "Reporting that leads with contribution margin next to ROAS, so you can see what a channel earns rather than only what it spends.",
    icon: "fa-solid fa-lightbulb",
  },
  {
    title: "Strategy & Recommendations",
    body: "A named senior strategist who owns the account, plus a standing recommendation each period about what to stop doing.",
    icon: "fa-solid fa-lightbulb",
  },
  {
    title: "Regular Optimization",
    body: "Two-week working cycles. Nothing ships without tracking attached, and every test is written up whether it wins or loses.",
    icon: "fa-solid fa-lightbulb",
  },
  {
    title: "Transparent Communication",
    body: "Scheduled calls in your business hours, notes circulated after every one, and problems raised by us before you notice them.",
    icon: "fa-solid fa-comments",
  },
  {
    title: "Performance Tracking",
    body: "Analytics, server-side and platform tracking validated at onboarding and re-checked quarterly, because bad data makes every decision worse.",
    icon: "fa-solid fa-comments",
  },
];

const pricingSteps = [
  {
    num: "01",
    title: "Business size",
    body: "Revenue band, order volume and catalog size. A 200-SKU brand and a 4,200-SKU seller need different operational capacity, and that is the biggest single cost driver.",
    icon: "fa-solid fa-compass",
  },
  {
    num: "02",
    title: "Platforms & channels",
    body: "How many storefronts and marketplaces, and how many paid channels. Each additional channel adds management, reporting and creative load.",
    icon: "fa-solid fa-building",
  },
  {
    num: "03",
    title: "Scope of work",
    body: "Which disciplines you actually need. Most brands do not need all of them on day one, and we would rather sequence than sell everything at once.",
    icon: "fa-solid fa-building",
  },
  {
    num: "04",
    title: "Growth goals",
    body: "What you are trying to reach and by when. An aggressive target needs more testing velocity, which needs more hours.",
    icon: "fa-solid fa-bullseye",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero">
        <div className="container center">
          <Pill icon="fa-solid fa-tags" center>Pricing &amp; Packages</Pill>
          <h1>eCommerce Management Pricing That Matches Your Stage</h1>
          <p className="lead center">
            Three packages built around what actually drives cost — channel count, catalog
            size and ad spend under management. Most engagements sit between $3,500 and
            $18,000 per month, and we scope after a free audit so the number reflects real
            work rather than a guess.
          </p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link className="btn" href="/contact/">
              Get Your Free Scoping Call
            </Link>
            <Link className="btn btn-outline" href="#packages">
              Compare Packages
            </Link>
          </div>
          <p style={{ marginTop: "1.25rem", color: "var(--muted)" }}>
            <strong>No setup fees. No long lock-in.</strong> Month-to-month after the first
            90 days.
          </p>
        </div>
      </section>

      {/* 2. Choose Your Growth Package */}
      <section className="section">
        <div className="container">
          <Pill icon="fa-solid fa-scale-balanced" center>Choose Your Growth Package</Pill>
          <h2 className="center">Three packages, priced on what actually drives cost</h2>
          <p className="lead center">
            Pick the tier that matches your stage. Every package can be extended with add-ons,
            and you can move between tiers at the start of any month.
          </p>
          <div className="card-grid">
            {tiers.map((t) => (
              <article
                className="card"
                key={t.name}
                style={
                  t.featured
                    ? {
                        position: "relative",
                        background: "var(--bg-soft)",
                        borderColor: "var(--blue)",
                        borderWidth: "2px",
                        boxShadow: "var(--shadow)",
                        paddingTop: "36px",
                      }
                    : undefined
                }
              >
                {t.badge ? (
                  <p
                    style={{
                      position: "absolute",
                      top: "-14px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "var(--blue)",
                      color: "#fff",
                      fontSize: "0.78rem",
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      padding: "6px 12px",
                      borderRadius: "999px",
                      margin: 0,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {t.badge}
                  </p>
                ) : null}
                <h3 style={{ fontSize: "1.5rem" }}>{t.name}</h3>
                <p style={{ fontWeight: 700, color: "var(--navy)" }}>{t.tagline}</p>
                <p>{t.description}</p>
                <p style={{ margin: "1.25rem 0 0" }}>
                  <strong style={{ fontSize: "2rem", color: "var(--navy)" }}>{t.price}</strong>
                </p>
                <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>{t.term}</p>
                <p
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    color: "var(--blue)",
                    marginTop: "1.25rem",
                  }}
                >
                  {t.listHeading}
                </p>
                <ul className="check-list">
                  {t.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div style={{ marginTop: "1.5rem" }}>
                  <Link className={t.featured ? "btn" : "btn btn-outline"} href={t.ctaHref}>
                    {t.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Package comparison table */}
      <section className="section section-soft" id="packages">
        <div className="container">
          <div style={{ overflowX: "auto", marginTop: "32px" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                background: "#fff",
                border: "1px solid var(--line)",
                borderRadius: "16px",
                overflow: "hidden",
                minWidth: "720px",
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "16px 20px",
                      width: "28%",
                    }}
                  >
                    &nbsp;
                  </th>
                  {tiers.map((t) => (
                    <th
                      key={t.name}
                      style={{
                        textAlign: "left",
                        padding: "16px 20px",
                        color: t.featured ? "var(--blue)" : "var(--navy)",
                        fontSize: "0.95rem",
                        fontWeight: 800,
                        background: t.featured ? "var(--bg-soft)" : undefined,
                      }}
                    >
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "18px 20px",
                        color: "var(--navy)",
                        borderTop: "1px solid var(--line)",
                        fontWeight: 700,
                      }}
                    >
                      {row.label}
                    </th>
                    {row.values.map((v, vi) => (
                      <td
                        key={v}
                        style={{
                          padding: "18px 20px",
                          color: "var(--muted)",
                          borderTop: "1px solid var(--line)",
                          verticalAlign: "top",
                          background: vi === 1 ? "var(--bg-soft)" : undefined,
                        }}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Services & Add-Ons */}
      <section className="section">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>Services &amp; Add-Ons</Pill>
          <h2 className="center">Need something beyond your package?</h2>
          <p className="lead center">
            Every package can be extended. Add-ons are scoped and priced individually so you
            are never paying for a tier you do not need in order to unlock one thing you do.
          </p>
          <div className="card-grid">
            {addOns.map((a) => (
              <article className="card" key={a.title}>
                <span className="card-icon" style={{ background: a.tint.background, color: a.tint.color }}>
                  <i className={a.icon} aria-hidden="true" />
                </span>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Included as Standard */}
      <section className="section section-soft">
        <div className="container">
          <Pill icon="fa-solid fa-lightbulb" center>Included as Standard</Pill>
          <h2 className="center">What&rsquo;s included in every package</h2>
          <p className="lead center">
            Whichever tier you choose, these are not upsells. They are the baseline we
            consider necessary to do the job honestly.
          </p>
          <div className="card-grid">
            {included.map((item) => (
              <article className="card" key={item.title}>
                <span className="card-icon" style={{ background: "#dbeafe", color: "#0B5BF4" }}>
                  <i className={item.icon} aria-hidden="true" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. How Our Pricing Works */}
      <section className="section">
        <div className="container">
          <Pill icon="fa-solid fa-compass" center>How Our Pricing Works</Pill>
          <h2 className="center">No two eCommerce brands cost the same to run</h2>
          <p className="lead center">
            Business size + platforms and channels + scope of work + growth goals → your
            investment. Four inputs, one number, and we show you the arithmetic rather than
            asking you to trust a bracket.
          </p>
          <div className="card-grid card-grid-4">
            {pricingSteps.map((s) => (
              <article className="card" key={s.num}>
                <p className="step-num">{s.num}</p>
                <p style={{ margin: "0 0 14px" }}>
                  <i
                    className={s.icon}
                    aria-hidden="true"
                    style={{ color: "var(--blue)", fontSize: "1.25rem" }}
                  />
                </p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <div
            className="card"
            style={{
              marginTop: "40px",
              background: "var(--bg-soft)",
              textAlign: "center",
              padding: "36px",
            }}
          >
            <p style={{ margin: "0 0 12px" }}>
              <i
                className="fa-solid fa-arrow-down"
                aria-hidden="true"
                style={{ color: "var(--blue)", fontSize: "1.25rem" }}
              />
            </p>
            <h3 style={{ textAlign: "center" }}>Your customised investment</h3>
            <p style={{ maxWidth: "640px", margin: "0 auto" }}>
              One monthly figure, scoped after the free audit, with the working shown. You see
              which disciplines are in, how many hours sit behind each, and what we expect
              them to return — before you commit to anything.
            </p>
            <div className="btn-row" style={{ justifyContent: "center" }}>
              <Link className="btn" href="/contact/">
                Get Your Free Scoping Call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Pricing FAQs */}
      <section className="section section-soft">
        <div className="container center">
          <Pill icon="fa-solid fa-circle-question" center>Pricing FAQs</Pill>
          <h2>Straight answers before you enquire</h2>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="section section-blue final-cta">
        <div className="container">
          <h2>Want the actual number for your business?</h2>
          <p className="lead">
            The free audit takes three to five days, produces a scoped monthly figure with
            the reasoning attached, and is yours to keep whether or not you hire us.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              Book Your Free Scoping Call
            </Link>
            <Link
              className="btn"
              href="/services/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See What We Deliver
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
