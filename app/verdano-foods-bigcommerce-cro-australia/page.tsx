import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Verdano Foods Case Study | BigCommerce CRO, Australia",
  description:
    "How Verdano Foods stopped losing conversions at the last step by quoting honest delivery windows — an accurate promise, shown earlier, beat a faster one.",
  alternates: {
    canonical: "https://dazzlecommerce.com/verdano-foods-bigcommerce-cro-australia/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Verdano Foods Case Study | BigCommerce CRO, Australia",
    description:
      "How Verdano Foods stopped losing conversions at the last step by quoting honest delivery windows — an accurate promise, shown earlier, beat a faster one.",
    url: "https://dazzlecommerce.com/verdano-foods-bigcommerce-cro-australia/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-11T10:36:35-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "10 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Verdano Foods Case Study | BigCommerce CRO, Australia",
    description: "How Verdano Foods stopped losing conversions at the last step by quoting honest delivery windows — an accurate promise, shown earlier, beat a faster one.",
  },
};

const heroMeta: { label: string; links: { text: string; href: string }[] }[] = [
  {
    label: "SERVICE",
    links: [
      { text: "CRO", href: "/conversion-rate-optimization/" },
      { text: "eCommerce Management", href: "/ecommerce-management/" },
      { text: "eCommerce Development", href: "/ecommerce-development/" },
      { text: "Email & Retention", href: "/email-retention-marketing/" },
    ],
  },
  {
    label: "PLATFORM",
    links: [{ text: "BigCommerce", href: "/bigcommerce-agency/" }],
  },
  {
    label: "INDUSTRY",
    links: [{ text: "Food & Beverage", href: "/food-beverage-ecommerce-agency/" }],
  },
  {
    label: "MARKET",
    links: [{ text: "Australia", href: "/ecommerce-agency-australia/" }],
  },
];

const snapshotStats = [
  { value: "+41%", label: "Conversion rate", caption: "Sessions to completed orders" },
  { value: "-23%", label: "Delivery complaints", caption: "Contacts per hundred orders" },
  { value: "+19%", label: "Average order value", caption: "Driven by threshold redesign" },
  { value: "8 wks", label: "To payback", caption: "On the engagement fee" },
];

const clientFacts = [
  "BigCommerce storefront, direct to consumer, national coverage",
  "Chilled and ambient ranges with different carrier requirements",
  "One delivery promise applied to both and to every postcode",
  "A support inbox absorbing the consequences",
];

const challengeBullets = [
  "One national two-day promise applied to every postcode and both ranges",
  "Shipping cost first shown at the final checkout step",
  "Abandonment concentrated on that step for chilled orders",
  "Delivery complaints running at roughly nine per hundred orders",
];

const analysisBullets = [
  "Chilled orders outside metro corridors abandoning at twice the rate",
  "Abandonment concentrated on the step where cost and timing appear",
  "Complaints originating almost entirely from postcodes the promise never fitted",
  "Actual transit times already known internally, never surfaced to customers",
];

const strategyCards = [
  {
    icon: "fa-solid fa-location-dot",
    title: "Quote by postcode, not nationally",
    bullets: [
      "Real transit times per postcode band and product type",
      "Chilled and ambient quoted separately",
      "Estimates drawn from carrier performance, not marketing copy",
    ],
  },
  {
    icon: "fa-solid fa-eye",
    title: "Show cost and timing before the checkout",
    bullets: [
      "Delivery estimate surfaced on the product page",
      "Shipping cost visible in the basket, not at the final step",
      "Threshold progress shown while there is still time to act",
    ],
  },
  {
    icon: "fa-solid fa-comments",
    title: "Keep the promise after the order",
    bullets: [
      "Proactive dispatch and transit updates",
      "Chilled orders flagged with handling guidance",
      "Support armed with the same estimate the customer saw",
    ],
  },
];

const workCards = [
  {
    img: "/images/conversion-rate-optimization-hero.webp",
    alt: "Online checkout screen showing payment details and cart",
    eyebrow: "CONVERSION",
    title: "Moved cost and timing forward in the journey",
    href: "/conversion-rate-optimization/",
    body: "The delivery estimate and shipping cost moved from the final checkout step to the product page and basket, where a customer can still do something about them.",
    bullets: [
      "Postcode-aware delivery estimate on the product page",
      "Shipping cost surfaced in the basket",
      "Free-delivery threshold progress made visible",
    ],
  },
  {
    img: "/images/ecommerce-development-hero.webp",
    alt: "Developer editing code on a laptop screen",
    eyebrow: "DEVELOPMENT",
    title: "Built the estimate engine behind it",
    href: "/ecommerce-development/",
    body: "Carrier performance data wired into the storefront so quoted windows reflect what actually happens on that lane, for that product type, rather than a fixed promise.",
    bullets: [
      "Carrier transit data integrated into the storefront",
      "Chilled and ambient handled as separate shipping profiles",
      "Estimates recalculated as performance changes",
    ],
  },
  {
    img: "/images/ecommerce-management-hero.webp",
    alt: "Warehouse aisle stacked with boxes and pallets",
    eyebrow: "MANAGEMENT",
    title: "Rebuilt thresholds and carrier mix",
    href: "/ecommerce-management/",
    body: "Free-delivery thresholds set per zone and product type, and the carrier mix re-tendered against the real parcel profile rather than the one the business had at launch.",
    bullets: [
      "Thresholds set by zone and product type",
      "Carrier mix re-tendered on current volumes",
      "Regional lanes priced to carry their own cost",
    ],
  },
  {
    img: "/images/email-retention-marketing-hero.webp",
    alt: "Phone showing unread email notifications",
    eyebrow: "RETENTION",
    title: "Made post-purchase do some work",
    href: "/email-retention-marketing/",
    body: "Dispatch and transit updates replaced a bare carrier link, and the window after delivery became a replenishment prompt rather than a review request.",
    bullets: [
      "Proactive dispatch and transit communication",
      "Handling guidance attached to chilled orders",
      "Replenishment prompts timed to product consumption",
    ],
  },
];

const implSteps = [
  {
    weeks: "WEEKS 1-2",
    title: "Get the real numbers",
    body: "Twelve months of carrier performance analysed by lane and product type, producing the transit times the business could actually stand behind.",
  },
  {
    weeks: "WEEKS 3-5",
    title: "Build the estimate",
    body: "Shipping profiles separated for chilled and ambient, and the estimate engine wired into the storefront and tested against live orders.",
  },
  {
    weeks: "WEEKS 6-8",
    title: "Move it forward",
    body: "Delivery estimate and shipping cost surfaced on the product page and in the basket, with threshold progress made visible.",
  },
  {
    weeks: "WEEKS 9-10",
    title: "Protect the promise",
    body: "Proactive dispatch communication and support tooling aligned to the same estimate the customer was shown.",
  },
];

const kpiRows = [
  { metric: "Conversion rate (sessions to orders)", before: "1.7%", after: "2.4%", change: "+41%" },
  { metric: "Checkout abandonment", before: "58%", after: "39%", change: "-19pt" },
  { metric: "Delivery complaints per 100 orders", before: "9.1", after: "7.0", change: "-23%" },
  { metric: "Average order value", before: "A$62", after: "A$74", change: "+19%" },
  { metric: "Average quoted delivery window", before: "2 days", after: "3.4 days", change: "longer" },
  { metric: "On-time delivery against quote", before: "61%", after: "94%", change: "+33pt" },
  { metric: "Support contacts per 100 orders", before: "14.2", after: "9.6", change: "-32%" },
];

const beforeBullets = [
  "One two-day national promise covering both ranges and every postcode",
  "Shipping cost first revealed at the final checkout step",
  "Free-delivery threshold with no visible progress indicator",
  "Carrier transit data known internally and never surfaced",
  "Post-purchase communication limited to a bare tracking link",
];

const afterBullets = [
  "Postcode and product-aware estimates drawn from carrier performance",
  "Shipping cost visible on the product page and in the basket",
  "Threshold progress shown while the customer can still act on it",
  "Estimates recalculated as lane performance changes",
  "Proactive dispatch and transit updates, with handling guidance on chilled orders",
];

const whySubs = [
  {
    title: "Quotes were made per lane, not per country",
    body: "A national two-day promise was accurate in the metropolitan corridors and fiction everywhere else. Wiring carrier performance data into the storefront meant the window quoted reflected what actually happens on that lane, for that product type.",
  },
  {
    title: "Cost and timing moved to where the customer can still act",
    body: "Shipping cost had been appearing at the final checkout step, which is the point at which a customer can only accept it or leave. Surfacing cost and timing on the product page and basket turned a surprise into a decision.",
  },
  {
    title: "The promise was one the operation could keep",
    body: "On-time delivery against the quoted window rose from 61% to 94% while the average quoted window lengthened from two days to 3.4. Customers were never upset that delivery took four days; they were upset that they had been told two.",
  },
];

const servicesUsed = [
  {
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    body: "Moving cost and delivery timing forward in the journey — the change that mattered most here.",
  },
  {
    icon: "fa-solid fa-code",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    body: "The estimate engine wiring carrier performance data into the storefront.",
  },
  {
    icon: "fa-solid fa-store",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Threshold design, carrier mix and shipping profiles for two very different product types.",
  },
  {
    icon: "fa-solid fa-envelope-open-text",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    body: "Post-purchase communication and replenishment timing built on the same estimate.",
  },
];

const taxonomyGroups = [
  {
    title: "Platforms & marketplaces",
    desc: "Where the store and the listings actually live.",
    label: "PLATFORM",
    links: [{ text: "BigCommerce", href: "/bigcommerce-agency/" }],
  },
  {
    title: "Industry",
    desc: "The category practice whose economics apply here.",
    label: "INDUSTRY",
    links: [{ text: "Food & Beverage", href: "/food-beverage-ecommerce-agency/" }],
  },
  {
    title: "Market",
    desc: "The geography this engagement was run for.",
    label: "MARKET",
    links: [{ text: "Australia", href: "/ecommerce-agency-australia/" }],
  },
];

const relatedCards = [
  {
    img: "/images/cs-kit-hero.webp",
    alt: "Modern stainless steel kitchenware set styled for an online store",
    shares: "SHARES: SHIPPING ECONOMICS",
    title: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    stat: "+38%",
    statLabel: "contribution margin",
  },
  {
    img: "/images/cs-nutriblend-hero.webp",
    alt: "Supplement capsules and powder arranged for product photography",
    shares: "SHARES: CRO + RETENTION",
    title: "NutriBlend",
    href: "/nutriblend-supplements-retention-uk/",
    stat: "+29%",
    statLabel: "subscriber lifetime value",
  },
  {
    img: "/images/cs-lumen-hero.webp",
    alt: "Fashion studio with a clothing rack and styled garments",
    shares: "SHARES: CRO",
    title: "Lumen Atelier",
    href: "/lumen-atelier-fashion-ppc-shopify-usa/",
    stat: "-31%",
    statLabel: "cost per acquisition",
  },
];

export default function VerdanoFoodsCaseStudyPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="section hero csvd-page" id="cs-ver-hero">
        <div className="container">
          <div className="csvd-hero-grid">
            <div className="csvd-hero-text">
              <Pill icon="fa-solid fa-chart-line">Case study · Food &amp; Beverage</Pill>
              <h1>Verdano Foods: an honest delivery promise beat a fast one</h1>
              <p className="csvd-hero-lead">
                An Australian food brand losing conversions at the last step and complaints after it.
                The fix was not a faster courier — it was telling people the truth about when their
                order would arrive.
              </p>
              <div className="csvd-hero-meta">
                {heroMeta.map((group) => (
                  <div className="csvd-meta-group" key={group.label}>
                    <p className="csvd-meta-label">
                      <strong>{group.label}</strong>
                    </p>
                    <div className="csvd-meta-chips">
                      {group.links.map((link) => (
                        <span className="csvd-meta-chip" key={link.href}>
                          <Link href={link.href}>{link.text}</Link>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="csvd-hero-btns">
                <Link href="/contact/" className="btn">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a growth call
                </Link>
                <Link href="/case-studies/" className="btn btn-white">
                  All case studies <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="csvd-hero-imgcol">
              <Image
                src="/images/cs-verdano-hero.webp"
                alt="Packaged food products displayed on a retail shelf"
                width={1920}
                height={1280}
                className="csvd-hero-img"
                priority
              />
              <p className="csvd-hero-caption">
                Verdano&rsquo;s chilled and ambient ranges — two very different delivery problems
                sharing one checkout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Results snapshot */}
      <section className="section csvd-page" id="cs-ver-snapshot">
        <div className="container">
          <div className="csvd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results snapshot
            </Pill>
            <h2>What changed in two quarters</h2>
            <p className="csvd-lead">
              Quoting longer, accurate delivery windows raised conversion. That is not the result
              anyone expected.
            </p>
          </div>
          <div className="csvd-stat-grid">
            {snapshotStats.map((s) => (
              <div className="csvd-stat-card" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.caption}</p>
              </div>
            ))}
          </div>
          <p className="csvd-close">
            The average quoted delivery window got longer during this engagement, not shorter.
            Conversion still rose.
          </p>
        </div>
      </section>

      {/* §3 About the client */}
      <section className="section section-soft csvd-page" id="cs-ver-client">
        <div className="container">
          <div className="csvd-head">
            <Pill icon="fa-solid fa-users" center>
              About the client
            </Pill>
            <h2>An Australian food brand shipping nationally</h2>
            <p className="csvd-lead">
              Verdano Foods sells chilled and ambient food products direct to consumers across
              Australia on BigCommerce.
            </p>
          </div>
          <div className="csvd-split">
            <div className="csvd-split-text">
              <p className="csvd-split-body">
                Verdano started as a chilled-only brand serving two metropolitan areas, where
                next-day delivery was straightforward and the promise was easy to keep. Growth
                brought an ambient range and national coverage, and the checkout was never revisited.
              </p>
              <p className="csvd-split-body">
                By the time we were engaged, one delivery promise covered two product types with
                completely different logistics, shipping to postcodes ranging from inner-city Sydney
                to regional Western Australia.
              </p>
              <ul className="check-list check-list-blue csvd-split-checks">
                {clientFacts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="csvd-split-img">
              <Image
                src="/images/cs-vd-client.webp"
                alt="Packaged snacks and food items on a store shelf"
                width={1920}
                height={1280}
                className="csvd-split-img-el"
              />
            </div>
          </div>
        </div>
      </section>

      {/* §4 The challenge */}
      <section className="section csvd-page" id="cs-ver-challenge">
        <div className="container">
          <div className="csvd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The challenge
            </Pill>
            <h2>Abandonment at the last step, complaints after it</h2>
            <p className="csvd-lead">
              The checkout was losing people, and the orders it did take were generating support load.
            </p>
          </div>
          <div className="csvd-split">
            <div className="csvd-split-img">
              <Image
                src="/images/cs-vd-challenge.webp"
                alt="Parcels stacked at a residential front door"
                width={1920}
                height={1280}
                className="csvd-split-img-el"
              />
            </div>
            <div className="csvd-split-text">
              <p className="csvd-split-body">
                The store advertised a two-day national delivery window. It hit that window reliably
                in the metropolitan corridors and missed it routinely everywhere else. Customers
                outside those corridors were being promised something the operation could not deliver,
                and told so only after they had paid.
              </p>
              <p className="csvd-split-body">
                At the same time the checkout revealed shipping cost late. For chilled orders that
                cost was substantial, and a significant share of sessions abandoned at exactly the
                step where it first appeared.
              </p>
              <ul className="check-list csvd-checks-orange csvd-split-checks">
                {challengeBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* §5 Our analysis */}
      <section className="section section-soft csvd-page" id="cs-ver-analysis">
        <div className="container">
          <div className="csvd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Our analysis
            </Pill>
            <h2>Certainty converts better than speed</h2>
            <p className="csvd-lead">
              The abandonment data and the complaint data told the same story from two ends.
            </p>
          </div>
          <div className="csvd-split">
            <div className="csvd-split-text">
              <p className="csvd-split-body">
                Splitting checkout abandonment by postcode band and product type isolated the problem
                precisely. Metropolitan ambient orders converted well. Chilled orders outside the
                metro corridors abandoned at more than twice that rate, and the drop-off sat exactly
                on the step where shipping cost and timing first appeared.
              </p>
              <p className="csvd-split-body">
                The complaint log matched. Almost every delivery complaint came from a postcode where
                the two-day promise was never realistic. Customers were not upset that delivery took
                four days; they were upset that they had been told two.
              </p>
              <ul className="check-list check-list-blue csvd-split-checks">
                {analysisBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="csvd-split-img">
              <Image
                src="/images/cs-vd-analysis.webp"
                alt="Two specialists reviewing a conversion chart on a whiteboard"
                width={1920}
                height={1280}
                className="csvd-split-img-el"
              />
              <p className="csvd-split-caption">
                The data needed to quote accurately already existed in the carrier reports. It had
                simply never reached the product page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §6 Strategy */}
      <section className="section csvd-page" id="cs-ver-strategy">
        <div className="container">
          <div className="csvd-head">
            <Pill icon="fa-solid fa-lightbulb" center>
              Strategy
            </Pill>
            <h2>Tell the truth earlier</h2>
            <p className="csvd-lead">Three commitments, in the order they had to happen.</p>
          </div>
          <div className="csvd-strategy-grid">
            {strategyCards.map((card) => (
              <div className="csvd-strategy-col" key={card.title}>
                <span className="csvd-icon-tile-sm csvd-tile-blue">
                  <i className={card.icon} aria-hidden="true" />
                </span>
                <h3>{card.title}</h3>
                <ul className="check-list check-list-blue csvd-card-checks">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="csvd-close">
            Everyone involved expected quoting longer windows to cost conversion. It was the single
            largest gain in the engagement.
          </p>
        </div>
      </section>

      {/* §7 What we did */}
      <section className="section section-soft csvd-page" id="cs-ver-work">
        <div className="container">
          <div className="csvd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we did
            </Pill>
            <h2>The work, service by service</h2>
            <p className="csvd-lead">Four service lines, one team, one shared plan.</p>
          </div>
          <div className="csvd-work-grid">
            {workCards.map((card) => (
              <div className="csvd-work-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="csvd-work-img"
                />
                <h4>{card.eyebrow}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.body}</p>
                <ul className="check-list check-list-blue csvd-card-checks">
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
      <section className="section csvd-page" id="cs-ver-execution">
        <div className="container">
          <div className="csvd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Implementation
            </Pill>
            <h2>How it was sequenced</h2>
            <p className="csvd-lead">
              Ten weeks, ordered so the accurate estimate existed before anything advertised it.
            </p>
          </div>
          <div className="csvd-impl-grid">
            {implSteps.map((step) => (
              <div className="csvd-impl-card" key={step.title}>
                <p className="csvd-weeks">{step.weeks}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
          <p className="csvd-close">
            The two-week analysis phase produced the single most valuable artefact of the engagement:
            a delivery estimate the business could defend.
          </p>
        </div>
      </section>

      {/* §9 Results */}
      <section className="section section-soft csvd-page" id="cs-ver-kpis">
        <div className="container">
          <div className="csvd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>The KPI breakdown</h2>
            <p className="csvd-lead">Measured over 90 days, against the same period a year earlier.</p>
          </div>
          <div className="csvd-kpi-table">
            <div className="csvd-kpi-row csvd-kpi-head">
              <h4>Metric</h4>
              <h4>Before</h4>
              <h4>After</h4>
              <h4>Change</h4>
            </div>
            {kpiRows.map((row) => (
              <div className="csvd-kpi-row" key={row.metric}>
                <h4>{row.metric}</h4>
                <p>{row.before}</p>
                <p>{row.after}</p>
                <p className="csvd-kpi-change">{row.change}</p>
              </div>
            ))}
          </div>
          <p className="csvd-close">
            The quoted window got longer and on-time performance against it rose. That combination is
            what moved conversion and support load together.
          </p>
        </div>
      </section>

      {/* §10 Supporting evidence */}
      <section className="section csvd-page" id="cs-ver-evidence">
        <div className="container">
          <div className="csvd-head">
            <Pill icon="fa-solid fa-headset" center>
              Supporting evidence
            </Pill>
            <h2>Before and after, side by side</h2>
            <p className="csvd-lead">The operating changes behind the numbers above.</p>
          </div>
          <div className="csvd-evidence-row">
            <div className="csvd-evidence-cols">
              <div className="csvd-evidence-card">
                <h3 className="csvd-before">BEFORE</h3>
                {beforeBullets.map((b) => (
                  <p className="csvd-dot-bullet" key={b}>
                    &bull;&nbsp;&nbsp;{b}
                  </p>
                ))}
              </div>
              <div className="csvd-evidence-card">
                <h3 className="csvd-after">AFTER</h3>
                {afterBullets.map((b) => (
                  <p className="csvd-dot-bullet" key={b}>
                    &bull;&nbsp;&nbsp;{b}
                  </p>
                ))}
              </div>
            </div>
            <div className="csvd-evidence-imgcol">
              <Image
                src="/images/cs-vd-evidence.webp"
                alt="Colourful packaged goods displayed on supermarket shelving"
                width={1920}
                height={1280}
                className="csvd-evidence-img"
              />
            </div>
          </div>
          <p className="csvd-close">
            The counter-intuitive result is the useful one: customers abandoned because they did not
            believe the promise, not because the delivery was slow.
          </p>
        </div>
      </section>

      {/* §11 Why it worked */}
      <section className="section csvd-page" id="cs-ver-why">
        <div className="container">
          <div className="csvd-head">
            <Pill icon="fa-solid fa-award" center>
              Why it worked
            </Pill>
            <h2>Why a longer delivery promise converted better than a short one</h2>
            <p className="csvd-lead">
              Everyone involved expected quoting longer windows to cost conversion. It produced the
              largest single gain in the engagement.
            </p>
          </div>
          <div className="csvd-why-grid">
            {whySubs.map((sub) => (
              <div className="csvd-why-sub" key={sub.title}>
                <h3>{sub.title}</h3>
                <p>{sub.body}</p>
              </div>
            ))}
          </div>
          <div className="csvd-wwnhw-callout">
            <p className="csvd-wwnhw-label">WHAT WOULD NOT HAVE WORKED</p>
            <p>
              Buying speed. The obvious reading of the complaint log was that delivery was too slow,
              which points at a premium carrier and a thinner margin on every chilled order. The data
              said otherwise: the problem was certainty, not speed, and the fix cost nothing per
              order. Discounting shipping would have had the same shape — paying to solve a problem
              the customer was not actually complaining about.
            </p>
          </div>
        </div>
      </section>

      {/* §12 Testimonial */}
      <section className="section section-soft csvd-page" id="cs-ver-testimonial">
        <div className="container">
          <div className="csvd-quote-band">
            <span className="csvd-quote-icon">
              <i className="fa-solid fa-quote-left" aria-hidden="true" />
            </span>
            <h2>
              We spent two years trying to get faster. We should have spent two weeks getting
              accurate. Quoting three days and hitting it beat quoting two and missing.
            </h2>
            <p className="csvd-quote-attr">
              <strong>Operations Director</strong>
              <br />
              Verdano Foods
            </p>
            <p className="csvd-quote-link">
              <Link href="/testimonials/verdano-foods-review/">
                Read William Josh&rsquo;s full review of this engagement
              </Link>{" "}
              — why they went looking for an agency, what they had already tried, and what they would
              change.
            </p>
          </div>
        </div>
      </section>

      {/* §13 Services used */}
      <section className="section csvd-page" id="cs-ver-services">
        <div className="container">
          <div className="csvd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Services used
            </Pill>
            <h2>The service lines behind this engagement</h2>
            <p className="csvd-lead">
              Four of our nine service lines worked on this account, under a single plan and a single
              owner.
            </p>
          </div>
          <div className="csvd-svc-grid">
            {servicesUsed.map((svc) => (
              <div className="csvd-svc-card" key={svc.title}>
                <span className="csvd-icon-tile-sm csvd-tile-blue">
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
      <section className="section section-soft csvd-page" id="cs-ver-taxonomy">
        <div className="container">
          <div className="csvd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Classification
            </Pill>
            <h2>Platform, industry and market</h2>
            <p className="csvd-lead">
              Every case study on this site is classified on four axes so you can find the one that
              matches your situation.
            </p>
          </div>
          <div className="csvd-tax-grid">
            {taxonomyGroups.map((group) => (
              <div className="csvd-tax-col" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.desc}</p>
                <p className="csvd-meta-label">
                  <strong>{group.label}</strong>
                </p>
                <div className="csvd-meta-chips">
                  {group.links.map((link) => (
                    <span className="csvd-meta-chip" key={link.href}>
                      <Link href={link.href}>{link.text}</Link>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="csvd-close">
            This engagement is filed as{" "}
            <strong>CRO + BigCommerce + Food &amp; Beverage + Australia</strong>. It appears on each
            of those four pages.
          </p>
        </div>
      </section>

      {/* §15 Related work */}
      <section className="section csvd-page" id="cs-ver-related">
        <div className="container">
          <div className="csvd-head">
            <Pill icon="fa-solid fa-signs-post" center>
              Related work
            </Pill>
            <h2>Other case studies worth reading</h2>
            <p className="csvd-lead">Matched on shared services, platform or market.</p>
          </div>
          <div className="csvd-related-grid">
            {relatedCards.map((card) => (
              <div className="csvd-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="csvd-related-img"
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
          <div className="csvd-related-btns">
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
      <section className="section final-cta-blue csvd-page csvd-cta">
        <div className="container">
          <div className="csvd-head">
            <h2>Does your checkout promise something your warehouse cannot keep?</h2>
            <p className="csvd-lead">
              If delivery complaints and checkout abandonment are both rising, they are usually the same
              problem. Tell us what you ship and where, and we will show you what your promise should
              actually say.
            </p>
          </div>
          <div className="csvd-cta-btns">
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
