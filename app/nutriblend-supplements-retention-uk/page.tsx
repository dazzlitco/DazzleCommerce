import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "NutriBlend Case Study | WooCommerce Retention, UK",
  description:
    "How a UK supplements brand lifted subscriber lifetime value 29% by fixing replenishment timing instead of buying more traffic. WooCommerce retention case study.",
  alternates: {
    canonical: "https://dazzlecommerce.com/nutriblend-supplements-retention-uk/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "NutriBlend Case Study | WooCommerce Retention, UK",
    description:
      "How a UK supplements brand lifted subscriber lifetime value 29% by fixing replenishment timing instead of buying more traffic. WooCommerce retention case study.",
    url: "https://dazzlecommerce.com/nutriblend-supplements-retention-uk/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-11T10:36:04-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
  twitter: {
    card: "summary_large_image",
    title: "NutriBlend Case Study | WooCommerce Retention, UK",
    description: "How a UK supplements brand lifted subscriber lifetime value 29% by fixing replenishment timing instead of buying more traffic. WooCommerce retention case study.",
  },
};

const heroMeta: { label: string; links: { text: string; href: string }[] }[] = [
  {
    label: "SERVICE",
    links: [
      { text: "Email & Retention Marketing", href: "/email-retention-marketing/" },
      { text: "CRO", href: "/conversion-rate-optimization/" },
      { text: "Creative & Content", href: "/ecommerce-creative-content/" },
      { text: "eCommerce Marketing", href: "/ecommerce-marketing/" },
    ],
  },
  {
    label: "PLATFORM",
    links: [{ text: "WooCommerce", href: "/woocommerce-agency/" }],
  },
  {
    label: "INDUSTRY",
    links: [{ text: "Health & Wellness", href: "/health-wellness-ecommerce-agency/" }],
  },
  {
    label: "MARKET",
    links: [{ text: "United Kingdom", href: "/ecommerce-agency-uk/" }],
  },
];

const snapshotStats = [
  { value: "+29%", label: "Subscriber lifetime value", caption: "Measured on 12-month cohorts" },
  { value: "-34%", label: "Month-three churn", caption: "The window where cancellations clustered" },
  { value: "+18%", label: "Revenue per email", caption: "Across the lifecycle programme" },
  { value: "11 wks", label: "To payback", caption: "On the engagement fee" },
];

const clientBullets = [
  "WooCommerce storefront with a subscriptions extension",
  "Around forty SKUs across powders, capsules and gummies",
  "Roughly three quarters of revenue on subscription",
  "Lifecycle email running on a template set never revisited since launch",
];

const challengeBullets = [
  "One fixed 30-day cycle applied to every product regardless of size",
  "Churn concentrated in months two and three, not spread evenly",
  "Onboarding email sequence ending after day seven",
  "Win-back campaigns firing 90 days after the decision was already made",
];

const analysisBullets = [
  "Cancellation curve mapped against the delivery calendar per SKU",
  "Pack size outlasting the cycle on roughly half the range",
  "The real decision window found two weeks before delivery three",
  "Payment failures quietly counted as churn, inflating the problem",
];

const strategyCards = [
  {
    icon: "fa-solid fa-calendar-check",
    title: "Ship on real consumption intervals",
    bullets: [
      "Cycle length set per SKU, not once for the catalogue",
      "Customers given easy control over timing before they cancel",
      "Surplus treated as a signal to skip, not a reason to churn",
    ],
  },
  {
    icon: "fa-solid fa-envelope-open-text",
    title: "Reach people inside the decision window",
    bullets: [
      "Onboarding extended across the first three deliveries",
      "Pre-delivery prompts before the fortnight that matters",
      "Win-back rebuilt around the real churn window",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Report on value that survives",
    bullets: [
      "Lifetime value measured net of refunds and failed payments",
      "Payment failures separated from genuine cancellations",
      "Acquisition budget set against cohort value, not signup count",
    ],
  },
];

const workCards = [
  {
    img: "/images/email-retention-marketing-hero.webp",
    alt: "Phone showing unread email notifications",
    eyebrow: "RETENTION",
    title: "Rebuilt the lifecycle around three deliveries",
    href: "/email-retention-marketing/",
    body: "Onboarding stretched from seven days to cover the first three deliveries, with pre-delivery prompts landing inside the window where subscribers actually decide.",
    bullets: [
      "Onboarding extended across deliveries one to three",
      "Pre-delivery skip and adjust prompts added",
      "Win-back moved from day 90 to the real decision window",
    ],
  },
  {
    img: "/images/conversion-rate-optimization-hero.webp",
    alt: "Online checkout screen showing payment details and cart",
    eyebrow: "CONVERSION",
    title: "Made skipping easier than cancelling",
    href: "/conversion-rate-optimization/",
    body: "The account area offered one obvious action: cancel. Adding skip, delay and swap as equally visible options converted a large share of would-be cancellations into pauses.",
    bullets: [
      "Skip, delay and swap surfaced alongside cancel",
      "Cancellation flow rebuilt to offer the right alternative first",
      "Failed-payment recovery flow added",
    ],
  },
  {
    img: "/images/ecommerce-creative-content-hero.webp",
    alt: "Photographer setting up studio lighting for product photography",
    eyebrow: "CREATIVE",
    title: "Gave the lifecycle something worth opening",
    href: "/ecommerce-creative-content/",
    body: "Usage guidance, dosing explanations and routine content replaced discount-led emails, which had been training subscribers to wait for offers.",
    bullets: [
      "Usage and routine content replacing discount emails",
      "Product education mapped to each delivery",
      "Creative refreshed on a monthly cadence",
    ],
  },
  {
    img: "/images/ecommerce-marketing-hero.webp",
    alt: "Marketing team reviewing strategy at a whiteboard",
    eyebrow: "MARKETING",
    title: "Reset the acquisition budget to cohort value",
    href: "/ecommerce-marketing/",
    body: "Once subscriber life extended, the affordable acquisition cost rose. Budget went up rather than down — on the segments whose cohorts actually justified it.",
    bullets: [
      "Target acquisition cost rebuilt from cohort value",
      "Spend concentrated on the longest-lived segments",
      "Discount depth at signup reduced",
    ],
  },
];

const implSteps = [
  {
    weeks: "WEEKS 1-2",
    title: "Separate the signals",
    body: "Failed payments split out from genuine cancellations, and lifetime value rebuilt net of refunds. The churn number turned out to be smaller and more fixable than reported.",
  },
  {
    weeks: "WEEKS 3-6",
    title: "Fix the schedule",
    body: "Cycle lengths set per SKU and existing subscribers migrated with a clear explanation rather than a silent change.",
  },
  {
    weeks: "WEEKS 7-10",
    title: "Rebuild the lifecycle",
    body: "Onboarding, pre-delivery prompts and the new cancellation flow launched together, since each depends on the others to work.",
  },
  {
    weeks: "WEEKS 11-14",
    title: "Re-open acquisition",
    body: "With cohorts holding, target acquisition cost was raised and budget increased on the segments the data supported.",
  },
];

const kpiRows = [
  { metric: "Subscriber lifetime value", before: "£118", after: "£152", change: "+29%" },
  { metric: "Month-three churn", before: "19.2%", after: "12.7%", change: "-34%" },
  { metric: "Revenue per email sent", before: "£0.44", after: "£0.52", change: "+18%" },
  { metric: "Average subscription length", before: "4.1 mo", after: "5.6 mo", change: "+37%" },
  { metric: "Skip rate (in place of cancel)", before: "2%", after: "14%", change: "+12pt" },
  { metric: "Failed-payment recovery", before: "31%", after: "68%", change: "+37pt" },
  { metric: "Signup discount depth", before: "25%", after: "15%", change: "-10pt" },
];

const beforeBullets = [
  "One 30-day cycle applied to every product regardless of pack size",
  "Onboarding stopping at day seven",
  "Cancel as the only visible option in the account area",
  "Win-back firing at day 90, long after the decision",
  "Failed payments counted as churn, inflating the problem",
];

const afterBullets = [
  "Cycle length set per SKU against real consumption rates",
  "Onboarding covering the first three deliveries",
  "Skip, delay and swap offered alongside cancel",
  "Prompts landing in the fortnight before delivery three",
  "Payment failures separated out and actively recovered",
];

const whyCards = [
  {
    icon: "fa-solid fa-calendar-check",
    title: "The schedule was made to match consumption",
    body: "Shipping on real consumption intervals removed the surplus that triggered the cancellation. Subscribers stopped accumulating unopened product, so the moment where they looked at a full cupboard and questioned the subscription never arrived.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "We reached people inside the decision window",
    body: "The win-back programme had been firing at ninety days, well after the decision was made. Moving contact into the fortnight before the third delivery put the message where the choice was actually happening.",
  },
  {
    icon: "fa-solid fa-circle-pause",
    title: "Cancelling stopped being the only visible option",
    body: "The account area offered one obvious action. Making skip, delay and swap equally visible converted a large share of intended cancellations into pauses, and a paused subscriber is worth far more than a lapsed one.",
  },
  {
    icon: "fa-solid fa-book-open",
    title: "The lifecycle stopped training people to wait",
    body: "Discount-led email had taught subscribers that patience was rewarded. Replacing it with usage and dosing guidance meant the programme added value between deliveries rather than teaching customers to hold out.",
  },
];

const servicesUsed = [
  {
    icon: "fa-solid fa-envelope-open-text",
    title: "Email & Retention Marketing",
    href: "/email-retention-marketing/",
    body: "Lifecycle, onboarding, pre-delivery prompts and win-back — the service that owned the change that mattered most here.",
  },
  {
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    body: "Account area and cancellation flow, where a pause became easier to choose than a cancel.",
  },
  {
    icon: "fa-solid fa-palette",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Usage and routine content that gave the lifecycle programme a reason to be opened.",
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    body: "Acquisition budget reset against cohort value once subscriber life extended.",
  },
];

const taxonomyGroups = [
  {
    title: "Platforms & marketplaces",
    desc: "Where the store and the listings actually live.",
    label: "PLATFORM",
    links: [{ text: "WooCommerce", href: "/woocommerce-agency/" }],
  },
  {
    title: "Industry",
    desc: "The category practice whose economics apply here.",
    label: "INDUSTRY",
    links: [{ text: "Health & Wellness", href: "/health-wellness-ecommerce-agency/" }],
  },
  {
    title: "Market",
    desc: "The geography this engagement was run for.",
    label: "MARKET",
    links: [{ text: "United Kingdom", href: "/ecommerce-agency-uk/" }],
  },
];

const relatedCards = [
  {
    img: "/images/cs-verdano-hero.webp",
    alt: "Packaged food products displayed on a retail shelf",
    shares: "SHARES: CRO + CONSUMABLES",
    title: "Verdano Foods",
    href: "/verdano-foods-bigcommerce-cro-australia/",
    stat: "+41%",
    statLabel: "conversion rate",
  },
  {
    img: "/images/cs-sabaa-hero.webp",
    alt: "Luxury skincare products arranged for a beauty campaign",
    shares: "SHARES: RETENTION + CREATIVE",
    title: "Sabaa Beauty",
    href: "/sabaa-beauty-noon-seo-gcc/",
    stat: "+2.4x",
    statLabel: "organic revenue",
  },
  {
    img: "/images/cs-kit-hero.webp",
    alt: "Modern stainless steel kitchenware set styled for an online store",
    shares: "SHARES: CRO",
    title: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    stat: "+38%",
    statLabel: "contribution margin",
  },
];

export default function NutriBlendCaseStudyPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="section hero csn-page" id="cs-nutriblend-hero">
        <div className="container">
          <div className="csn-hero-grid">
            <div className="csn-hero-text">
              <Pill icon="fa-solid fa-chart-line">Case study · Health &amp; Wellness</Pill>
              <h1>NutriBlend: fixing the churn window instead of buying more subscribers</h1>
              <p className="csn-hero-lead">
                A UK supplements brand watching acquisition cost climb past lifetime value. The churn was not
                random — it clustered in months two and three, for a reason the data made obvious once
                anyone looked.
              </p>
              <div className="csn-hero-meta">
                {heroMeta.map((group) => (
                  <div className="csn-meta-group" key={group.label}>
                    <p className="csn-meta-label">
                      <strong>{group.label}</strong>
                    </p>
                    <div className="csn-meta-chips">
                      {group.links.map((link) => (
                        <span className="csn-meta-chip" key={link.href}>
                          <Link href={link.href}>{link.text}</Link>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="csn-hero-btns">
                <Link href="/contact/" className="btn">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a growth call
                </Link>
                <Link href="/case-studies/" className="btn btn-white">
                  All case studies <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="csn-hero-imgcol">
              <Image
                src="/images/cs-nutriblend-hero.webp"
                alt="Supplement capsules and powder arranged for product photography"
                width={1920}
                height={1280}
                className="csn-hero-img"
                priority
              />
              <figcaption>
                NutriBlend&rsquo;s core subscription range — where the replenishment interval and the actual
                consumption rate had drifted apart.
              </figcaption>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Results snapshot */}
      <section className="section csn-page" id="cs-nutriblend-snapshot">
        <div className="container">
          <div className="csn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results snapshot
            </Pill>
            <h2>What changed in two quarters</h2>
            <p className="csn-lead">
              Longer subscriber life meant acquisition budget could be raised rather than cut.
            </p>
          </div>
          <div className="csn-stat-grid">
            {snapshotStats.map((s) => (
              <div className="csn-stat-card" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.caption}</p>
              </div>
            ))}
          </div>
          <p className="csn-close">
            Lifetime value here is net of refunds and payment failures, not gross subscription value at
            signup.
          </p>
        </div>
      </section>

      {/* §3 About the client */}
      <section className="section section-soft csn-page" id="cs-nutriblend-client">
        <div className="container">
          <div className="csn-head">
            <Pill icon="fa-solid fa-users" center>
              About the client
            </Pill>
            <h2>A subscription-led supplements brand</h2>
            <p className="csn-lead">
              NutriBlend sells powders, capsules and gummies on a subscription model, direct to consumers
              in the United Kingdom.
            </p>
          </div>
          <div className="csn-split">
            <div className="csn-split-text">
              <p className="csn-split-body">
                NutriBlend built its business on subscription from the start. The acquisition side worked
                well: the creative was strong, the offer converted, and new subscribers came in at a cost
                the founders were happy with in year one.
              </p>
              <p className="csn-split-body">
                By the time we were introduced, that had stopped being true. Media costs had risen, the
                offer had been discounted to compensate, and the lifetime value assumption underpinning the
                whole model had never been re-tested against what subscribers actually did.
              </p>
              <ul className="check-list check-list-blue csn-split-checks">
                {clientBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="csn-split-img">
              <Image
                src="/images/cs-nut-client.webp"
                alt="Flat lay of supplement products and packaging"
                width={1920}
                height={1280}
                className="csn-split-img-el"
              />
            </div>
          </div>
        </div>
      </section>

      {/* §4 The challenge */}
      <section className="section csn-page" id="cs-nutriblend-challenge">
        <div className="container">
          <div className="csn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The challenge
            </Pill>
            <h2>Acquisition cost had overtaken lifetime value</h2>
            <p className="csn-lead">
              The brief was to lower cost per acquisition. The actual problem was at the other end of the
              funnel.
            </p>
          </div>
          <div className="csn-split">
            <div className="csn-split-text">
              <p className="csn-split-body">
                Cancellations were not spread evenly across the subscriber base. They clustered sharply in
                months two and three — and the shape of that curve pointed at the delivery schedule rather
                than at the product.
              </p>
              <p className="csn-split-body">
                Every subscription shipped on a fixed 30-day cycle regardless of what was in it. For the
                powders, a tub lasted closer to 40 days. Subscribers were accumulating unopened product,
                noticing around the third delivery, and cancelling.
              </p>
              <ul className="check-list check-list-blue csn-split-checks">
                {challengeBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="csn-split-img">
              <Image
                src="/images/usa-insight-retention.webp"
                alt="Customer unpacking a repeat online order at home"
                width={1920}
                height={1280}
                className="csn-split-img-el"
              />
            </div>
          </div>
        </div>
      </section>

      {/* §5 Our analysis */}
      <section className="section section-soft csn-page" id="cs-nutriblend-analysis">
        <div className="container">
          <div className="csn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Our analysis
            </Pill>
            <h2>The interval, not the product</h2>
            <p className="csn-lead">
              Consumption data existed. Nobody had compared it to the shipping schedule.
            </p>
          </div>
          <div className="csn-split">
            <div className="csn-split-text">
              <p className="csn-split-body">
                We rebuilt the cohort view by product and by month, then laid the cancellation curve over
                the delivery calendar. The overlap was almost exact: for every SKU where the pack size
                outlasted the cycle, churn spiked one delivery after the surplus became visible in a
                customer&rsquo;s cupboard.
              </p>
              <p className="csn-split-body">
                The second finding was cheaper still to fix. The win-back programme fired at 90 days, long
                after the customer had mentally moved on. The real decision window was the fortnight before
                the third delivery, and nothing was reaching them in it.
              </p>
              <ul className="check-list check-list-blue csn-split-checks">
                {analysisBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="csn-split-img">
              <Image
                src="/images/cs-nut-analysis.webp"
                alt="Team reviewing subscription cohort charts in a meeting"
                width={1920}
                height={1280}
                className="csn-split-img-el"
              />
            </div>
          </div>
          <p className="csn-close">
            Lowering acquisition cost would have bought more subscribers into the same leaking bucket.
          </p>
        </div>
      </section>

      {/* §6 Strategy */}
      <section className="section csn-page" id="cs-nutriblend-strategy">
        <div className="container">
          <div className="csn-head">
            <Pill icon="fa-solid fa-lightbulb" center>
              Strategy
            </Pill>
            <h2>Make the schedule match the customer</h2>
            <p className="csn-lead">Three commitments, in the order they had to happen.</p>
          </div>
          <div className="csn-strategy-grid">
            {strategyCards.map((card) => (
              <div className="csn-strategy-col" key={card.title}>
                <span className="csn-icon-tile-sm csn-tile-blue">
                  <i className={card.icon} aria-hidden="true" />
                </span>
                <h3>{card.title}</h3>
                <ul className="check-list check-list-blue csn-card-checks">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="csn-close">
            None of this required a new subscriptions platform. It required the schedule to reflect how the
            products are actually used.
          </p>
        </div>
      </section>

      {/* §7 What we did */}
      <section className="section section-soft csn-page" id="cs-nutriblend-work">
        <div className="container">
          <div className="csn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we did
            </Pill>
            <h2>The work, service by service</h2>
            <p className="csn-lead">Four service lines, one team, one shared plan.</p>
          </div>
          <div className="csn-work-grid">
            {workCards.map((card) => (
              <div className="csn-work-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="csn-work-img"
                />
                <h4>{card.eyebrow}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.body}</p>
                <ul className="check-list check-list-blue csn-card-checks">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §8 Implementation */}
      <section className="section csn-page" id="cs-nutriblend-execution">
        <div className="container">
          <div className="csn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Implementation
            </Pill>
            <h2>How it was sequenced</h2>
            <p className="csn-lead">
              Fourteen weeks, ordered so the retention fixes landed before any acquisition spend increased.
            </p>
          </div>
          <div className="csn-impl-grid">
            {implSteps.map((step) => (
              <div className="csn-impl-card" key={step.title}>
                <p className="csn-weeks">{step.weeks}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
          <p className="csn-close">
            Migrating existing subscribers to a new cycle was the risky step. Explaining it plainly, rather
            than changing it quietly, is why it did not trigger cancellations.
          </p>
        </div>
      </section>

      {/* §9 Results */}
      <section className="section section-soft csn-page" id="cs-nutriblend-kpis">
        <div className="container">
          <div className="csn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>The KPI breakdown</h2>
            <p className="csn-lead">
              Twelve-month cohorts, compared against the equivalent cohorts a year earlier.
            </p>
          </div>
          <div className="csn-kpi-table">
            <div className="csn-kpi-row csn-kpi-head">
              <h4>Metric</h4>
              <h4>Before</h4>
              <h4>After</h4>
              <h4>Change</h4>
            </div>
            {kpiRows.map((row) => (
              <div className="csn-kpi-row" key={row.metric}>
                <h4>{row.metric}</h4>
                <p>{row.before}</p>
                <p>{row.after}</p>
                <p>{row.change}</p>
              </div>
            ))}
          </div>
          <p className="csn-close">
            Skip rate rising is a good outcome here: a paused subscriber is worth far more than a cancelled
            one.
          </p>
        </div>
      </section>

      {/* §10 Supporting evidence */}
      <section className="section csn-page" id="cs-nutriblend-evidence">
        <div className="container">
          <div className="csn-head">
            <Pill icon="fa-solid fa-headset" center>
              Supporting evidence
            </Pill>
            <h2>Before and after, side by side</h2>
            <p className="csn-lead">The operating changes behind the numbers above.</p>
          </div>
          <div className="csn-evidence-row">
            <div className="csn-evidence-cols">
              <div className="csn-evidence-card">
                <h3 className="csn-before">BEFORE</h3>
                {beforeBullets.map((b) => (
                  <p className="csn-dot-bullet" key={b}>
                    &bull;&nbsp;&nbsp;{b}
                  </p>
                ))}
              </div>
              <div className="csn-evidence-card">
                <h3 className="csn-after">AFTER</h3>
                {afterBullets.map((b) => (
                  <p className="csn-dot-bullet" key={b}>
                    &bull;&nbsp;&nbsp;{b}
                  </p>
                ))}
              </div>
            </div>
            <div className="csn-evidence-imgcol">
              <Image
                src="/images/cs-nut-evidence.webp"
                alt="Supplement gummies photographed on a bright background"
                width={1600}
                height={1066}
                className="csn-evidence-img"
              />
            </div>
          </div>
          <p className="csn-close">
            The cheapest single change was separating failed payments from cancellations. It cost nothing
            and immediately made the rest of the numbers honest.
          </p>
        </div>
      </section>

      {/* §11 Why it worked */}
      <section className="section csn-page" id="cs-nutriblend-why">
        <div className="container">
          <div className="csn-head">
            <Pill icon="fa-solid fa-award" center>
              Why it worked
            </Pill>
            <h2>Why fixing the schedule beat fixing the funnel</h2>
            <p className="csn-lead">
              The brief pointed at acquisition. The work that moved the numbers happened four months after
              the subscriber signed up.
            </p>
          </div>
          <div className="csn-why-grid">
            {whyCards.map((card) => (
              <div className="csn-why-card" key={card.title}>
                <span className="csn-icon-tile-sm csn-tile-blue">
                  <i className={card.icon} aria-hidden="true" />
                </span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <div className="csn-wwnhw">
            <p className="csn-wwnhw-label">WHAT WOULD NOT HAVE WORKED</p>
            <p>
              Lowering acquisition cost, which is what we were asked to do. It would have bought more
              subscribers into an unchanged churn curve: cost per acquisition would have improved on the
              report while lifetime value stayed flat, and the business would have been paying to refill a
              leaking base. Deeper signup discounting would have made that worse, not better.
            </p>
          </div>
        </div>
      </section>

      {/* §12 Testimonial */}
      <section className="section section-soft csn-page" id="cs-nutriblend-testimonial">
        <div className="container">
          <div className="csn-quote-band">
            <span className="csn-quote-icon">
              <i className="fa-solid fa-quote-left" aria-hidden="true" />
            </span>
            <h2>
              We were about to cut acquisition spend. It turned out we could afford to raise it — we just
              had to stop shipping people a tub they had not finished.
            </h2>
            <p className="csn-quote-attr">
              <strong>Founder</strong>
              <br />
              NutriBlend
            </p>
            <p className="csn-quote-link">
              <Link href="/testimonials/nutriblend-review/">
                Read Marisa Chen&rsquo;s full review of this engagement
              </Link>{" "}
              — why they went looking for an agency, what they had already tried, and what they would
              change.
            </p>
          </div>
        </div>
      </section>

      {/* §13 Services used */}
      <section className="section csn-page" id="cs-nutriblend-services">
        <div className="container">
          <div className="csn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Services used
            </Pill>
            <h2>The service lines behind this engagement</h2>
            <p className="csn-lead">
              Four of our nine service lines worked on this account, under a single plan and a single
              owner.
            </p>
          </div>
          <div className="csn-svc-grid">
            {servicesUsed.map((svc) => (
              <div className="csn-svc-card" key={svc.title}>
                <span className="csn-icon-tile-sm csn-tile-blue">
                  <i className={svc.icon} aria-hidden="true" />
                </span>
                <h3>
                  <Link href={svc.href}>{svc.title}</Link>
                </h3>
                <p>{svc.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §14 Classification */}
      <section className="section section-soft csn-page" id="cs-nutriblend-taxonomy">
        <div className="container">
          <div className="csn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Classification
            </Pill>
            <h2>Platform, industry and market</h2>
            <p className="csn-lead">
              Every case study on this site is classified on four axes so you can find the one that matches
              your situation.
            </p>
          </div>
          <div className="csn-tax-grid">
            {taxonomyGroups.map((group) => (
              <div className="csn-tax-col" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.desc}</p>
                <p className="csn-meta-label">
                  <strong>{group.label}</strong>
                </p>
                <div className="csn-meta-chips">
                  {group.links.map((link) => (
                    <span className="csn-meta-chip" key={link.href}>
                      <Link href={link.href}>{link.text}</Link>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="csn-close">
            This engagement is filed as{" "}
            <strong>Email &amp; Retention + WooCommerce + Health &amp; Wellness + UK</strong>. It appears
            on each of those four pages.
          </p>
        </div>
      </section>

      {/* §15 Related work */}
      <section className="section csn-page" id="cs-nutriblend-related">
        <div className="container">
          <div className="csn-head">
            <Pill icon="fa-solid fa-signs-post" center>
              Related work
            </Pill>
            <h2>Other case studies worth reading</h2>
            <p className="csn-lead">Matched on shared services, platform or market.</p>
          </div>
          <div className="csn-related-grid">
            {relatedCards.map((card) => (
              <div className="csn-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="csn-related-img"
                />
                <h4>{card.shares}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>
                  <strong>{card.stat}</strong>&nbsp;{card.statLabel}
                </p>
              </div>
            ))}
          </div>
          <div className="csn-related-btns">
            <Link href="/case-studies/" className="btn">
              See all case studies <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link href="/portfolio/" className="btn btn-outline">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §16 Final CTA */}
      <section className="section final-cta-blue csn-page csn-cta">
        <div className="container">
          <div className="csn-head">
            <h2>Is your churn a product problem or a schedule problem?</h2>
            <p className="csn-lead">
              For most subscription brands it is the second, and it is far cheaper to fix. Tell us what you
              sell and how often you ship it, and we will show you where your cancellations actually
              cluster.
            </p>
          </div>
          <div className="csn-cta-btns">
            <Link href="/contact/" className="btn btn-light">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a growth call
            </Link>
            <Link href="/pricing/" className="btn">
              See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
