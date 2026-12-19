import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kitchenary Case Study | Shopify + Amazon, USA",
  description:
    "How Kitchenary recovered the margin a free-shipping promise was quietly eating: contribution margin up 38%, blended acquisition cost down 21%, in two quarters.",
  alternates: {
    canonical: "https://dazzlecommerce.com/kitchenary-home-kitchen-shopify-usa/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Kitchenary Case Study | Shopify + Amazon, USA",
    description:
      "How Kitchenary recovered the margin a free-shipping promise was quietly eating: contribution margin up 38%, blended acquisition cost down 21%, in two quarters.",
    url: "https://dazzlecommerce.com/kitchenary-home-kitchen-shopify-usa/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-11T10:35:58-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "10 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kitchenary Case Study | Shopify + Amazon, USA",
    description: "How Kitchenary recovered the margin a free-shipping promise was quietly eating: contribution margin up 38%, blended acquisition cost down 21%, in two quarters.",
  },
};

const heroMeta: { label: string; links: { text: string; href: string }[] }[] = [
  {
    label: "SERVICE",
    links: [
      { text: "eCommerce Management", href: "/ecommerce-management/" },
      { text: "eCommerce PPC", href: "/ecommerce-ppc/" },
      { text: "CRO", href: "/conversion-rate-optimization/" },
      { text: "Marketplace Management", href: "/marketplace-management-marketing/" },
    ],
  },
  {
    label: "PLATFORM",
    links: [
      { text: "Shopify", href: "/shopify-agency/" },
      { text: "Amazon", href: "/amazon-agency/" },
    ],
  },
  {
    label: "INDUSTRY",
    links: [{ text: "Home & Furniture", href: "/home-furniture-ecommerce-agency/" }],
  },
  {
    label: "MARKET",
    links: [{ text: "United States", href: "/ecommerce-agency-usa/" }],
  },
];

const snapshotStats = [
  { value: "+38%", label: "Contribution margin", caption: "Blended, net of carriage and returns" },
  { value: "-21%", label: "Blended acquisition cost", caption: "Across paid search, shopping and social" },
  { value: "+12%", label: "Repeat purchase rate", caption: "Measured on a 90-day window" },
  { value: "9 wks", label: "To payback", caption: "On the engagement fee" },
];

const clientBullets = [
  "Direct-to-consumer storefront on Shopify, plus an Amazon US channel",
  "Several hundred SKUs spanning light tools and heavy cookware",
  "National shipping with a single free-delivery threshold",
  "In-house marketing team of three, no dedicated analyst",
];

const challengeBullets = [
  "One national free-shipping threshold applied to every weight and every zone",
  "Paid budget concentrated on the heaviest, least profitable SKUs",
  "Amazon pricing set independently, undercutting the owned store",
  "Reporting on revenue and ROAS, with carriage sitting outside the numbers",
];

const analysisBullets = [
  "Contribution margin rebuilt per order, per SKU and per zone",
  "Two profitable ranges found with almost no media support behind them",
  "Roughly a third of orders travelling far enough to triple carriage cost",
  "Amazon and owned-store pricing compared line by line for the first time",
];

const strategyCards = [
  {
    icon: "fa-solid fa-scale-balanced",
    title: "Make every order carry its own cost",
    bullets: [
      "Shipping thresholds set by zone and product weight",
      "Carriage and returns moved inside the reporting",
      "Loss-making SKU and zone combinations priced or dropped",
    ],
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "Point the media at what actually pays",
    bullets: [
      "Budget re-weighted toward the two under-supported ranges",
      "Geo-modified bidding aligned to delivery economics",
      "Targets set on contribution margin rather than ROAS",
    ],
  },
  {
    icon: "fa-solid fa-handshake-angle",
    title: "Stop the channels competing",
    bullets: [
      "One pricing policy governing Shopify and Amazon together",
      "Range split so each channel leads on what it is best at",
      "Buy-box health managed rather than left to the repricer",
    ],
  },
];

const workCards = [
  {
    img: "/images/ecommerce-management-hero.webp",
    alt: "Warehouse aisle stacked with boxes and pallets",
    eyebrow: "MANAGEMENT",
    title: "Rebuilt the shipping and pricing model",
    href: "/ecommerce-management/",
    body: "Zone and weight-based thresholds replaced the flat national rule, carrier mix was matched to the real order profile, and every SKU was re-checked against its landed cost.",
    bullets: [
      "Five shipping zones with weight bands, replacing one flat rule",
      "Carrier mix re-tendered against the actual parcel profile",
      "Catalogue-wide landed cost review",
    ],
  },
  {
    img: "/images/ecommerce-ppc-hero.webp",
    alt: "Advertising performance dashboard on a laptop",
    eyebrow: "PAID MEDIA",
    title: "Re-weighted spend to margin, not revenue",
    href: "/ecommerce-ppc/",
    body: "Campaign structure rebuilt around contribution margin, with geo-modifiers reflecting what delivery actually costs in each region.",
    bullets: [
      "Campaigns restructured by margin tier rather than by category",
      "Geo bid modifiers aligned to shipping zones",
      "Two under-promoted ranges given their own budget",
    ],
  },
  {
    img: "/images/conversion-rate-optimization-hero.webp",
    alt: "Online checkout screen showing payment details and cart",
    eyebrow: "CONVERSION",
    title: "Made the new delivery terms convert",
    href: "/conversion-rate-optimization/",
    body: "Raising a shipping threshold usually costs conversion. Presenting it properly — early, specifically and with the reason visible — meant it did not.",
    bullets: [
      "Delivery estimate surfaced on the product page, not the cart",
      "Threshold progress shown in the basket",
      "Returns terms rewritten in plain language",
    ],
  },
  {
    img: "/images/marketplace-management-marketing-hero.webp",
    alt: "Aerial view of colourful shipping containers at a busy port",
    eyebrow: "MARKETPLACE",
    title: "Stopped Amazon undercutting the store",
    href: "/marketplace-management-marketing/",
    body: "One pricing policy across both channels, a cleaned-up catalogue and active buy-box management instead of an unattended repricer.",
    bullets: [
      "Single pricing policy governing both channels",
      "Variation and parent-child structure rebuilt",
      "Buy-box share monitored and defended weekly",
    ],
  },
];

const implSteps = [
  {
    weeks: "WEEKS 1-3",
    title: "Instrument first",
    body: "Rebuilt reporting so carriage, returns and marketplace fees sat inside contribution margin. Nothing was changed on the site until the baseline was trustworthy.",
  },
  {
    weeks: "WEEKS 4-7",
    title: "Shipping and pricing",
    body: "Zone and weight thresholds went live alongside the product-page delivery messaging, so the commercial change and the conversion work landed together.",
  },
  {
    weeks: "WEEKS 8-12",
    title: "Media re-weighting",
    body: "Campaign restructure rolled out range by range, holding the previous structure alongside it long enough to compare like for like.",
  },
  {
    weeks: "WEEKS 13-16",
    title: "Marketplace alignment",
    body: "Pricing policy applied across both channels, catalogue structure rebuilt, and buy-box monitoring handed to a weekly rhythm.",
  },
];

const kpiRows = [
  { metric: "Contribution margin (blended)", before: "18.4%", after: "25.4%", change: "+38%" },
  { metric: "Blended acquisition cost", before: "$41.20", after: "$32.55", change: "-21%" },
  { metric: "Repeat purchase rate (90-day)", before: "14.8%", after: "16.6%", change: "+12%" },
  { metric: "Average order value", before: "$86", after: "$94", change: "+9%" },
  { metric: "Shipping cost per order", before: "$11.90", after: "$8.40", change: "-29%" },
  { metric: "Amazon buy-box share", before: "61%", after: "78%", change: "+17pt" },
  { metric: "Revenue", before: "baseline", after: "held", change: "flat" },
];

const beforeBullets = [
  "One free-shipping threshold applied to every postcode and every weight",
  "Reporting on revenue and ROAS, with carriage outside the numbers",
  "Paid budget concentrated on the heaviest, lowest-margin ranges",
  "Amazon repricer running unattended against the owned store",
  "Delivery estimate first shown at the checkout step",
];

const afterBullets = [
  "Five shipping zones with weight bands, each carrying its own cost",
  "Contribution margin reported per order, per SKU and per zone",
  "Budget re-weighted to the two ranges that actually pay",
  "One pricing policy governing Shopify and Amazon together",
  "Delivery estimate surfaced on the product page, before the basket",
];

const whyCards = [
  {
    icon: "fa-solid fa-scale-balanced",
    title: "We changed the number everyone optimised to",
    body: "Carriage went inside the margin calculation before anything else was touched. Once contribution margin was reported per order, per SKU and per zone, every decision that followed — which ranges to push, where to set thresholds, what to bid — was made against the real economics rather than against revenue.",
  },
  {
    icon: "fa-solid fa-map-location-dot",
    title: "The fix sat where the cost was created",
    body: "The loss was manufactured in carriage, by weight and by distance, not in the ad account. Five zones with weight bands addressed the cause directly, which is why the gain held instead of eroding the following quarter.",
  },
  {
    icon: "fa-solid fa-handshake-simple",
    title: "Both channels were governed by one policy",
    body: "The store and the marketplace had been undercutting each other through an unattended repricer. One pricing policy across Shopify and Amazon stopped the brand competing with itself, which recovered price without surrendering the buy box.",
  },
  {
    icon: "fa-solid fa-eye",
    title: "The customer learned the terms early",
    body: "Moving the delivery estimate to the product page meant a higher free-shipping threshold was understood before the basket. The threshold rose and conversion held, because nobody met the cost for the first time at checkout.",
  },
];

const servicesUsed = [
  {
    icon: "fa-solid fa-store",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Catalogue, pricing, the shipping model and channel health — the service that owned the change that mattered most here.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    body: "Paid search, shopping and social, restructured to buy contribution margin rather than revenue.",
  },
  {
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    body: "Product page, basket and checkout work that let a higher shipping threshold land without costing conversion.",
  },
  {
    icon: "fa-solid fa-shop",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    body: "Listing quality, one pricing policy across both channels, and buy-box health managed weekly.",
  },
];

const taxonomyGroups = [
  {
    title: "Platforms & marketplaces",
    desc: "Where the store and the listings actually live.",
    label: "PLATFORM",
    links: [
      { text: "Shopify", href: "/shopify-agency/" },
      { text: "Amazon", href: "/amazon-agency/" },
    ],
  },
  {
    title: "Industry",
    desc: "The category practice whose economics apply here.",
    label: "INDUSTRY",
    links: [{ text: "Home & Furniture", href: "/home-furniture-ecommerce-agency/" }],
  },
  {
    title: "Market",
    desc: "The geography this engagement was run for.",
    label: "MARKET",
    links: [{ text: "United States", href: "/ecommerce-agency-usa/" }],
  },
];

const relatedCards = [
  {
    img: "/images/cs-vac-hero.webp",
    alt: "Vacuum cleaner being used in a living room",
    shares: "SHARES: MARKETPLACE MANAGEMENT",
    title: "Vac & Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    stat: "+44%",
    statLabel: "buy-box share",
  },
  {
    img: "/images/cs-lumen-hero.webp",
    alt: "Fashion studio with a clothing rack and styled garments",
    shares: "SHARES: SHOPIFY + USA",
    title: "Lumen Atelier",
    href: "/lumen-atelier-fashion-ppc-shopify-usa/",
    stat: "-31%",
    statLabel: "cost per acquisition",
  },
  {
    img: "/images/cs-nutriblend-hero.webp",
    alt: "Supplement capsules and powder arranged for product photography",
    shares: "SHARES: CRO",
    title: "NutriBlend",
    href: "/nutriblend-supplements-retention-uk/",
    stat: "+29%",
    statLabel: "subscriber lifetime value",
  },
];

export default function KitchenaryCaseStudyPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="section hero csk-page" id="cs-kitchenary-hero">
        <div className="container">
          <div className="csk-hero-grid">
            <div className="csk-hero-text">
              <Pill icon="fa-solid fa-chart-line">Case study · Home &amp; Kitchen</Pill>
              <h1>Kitchenary: recovering margin a free-shipping promise was quietly eating</h1>
              <p className="csk-hero-lead">
                A US home and kitchen brand with strong national demand and flat profit. The growth problem
                turned out to be a logistics problem wearing a marketing costume — and fixing it lifted
                contribution margin 38% without losing volume.
              </p>
              <div className="csk-hero-meta">
                {heroMeta.map((group) => (
                  <div className="csk-meta-group" key={group.label}>
                    <p className="csk-meta-label">
                      <strong>{group.label}</strong>
                    </p>
                    <div className="csk-meta-chips">
                      {group.links.map((link) => (
                        <span className="csk-meta-chip" key={link.href}>
                          <Link href={link.href}>{link.text}</Link>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="csk-hero-btns">
                <Link href="/contact/" className="btn">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a growth call
                </Link>
                <Link href="/case-studies/" className="btn btn-white">
                  All case studies <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="csk-hero-imgcol">
              <Image
                src="/images/cs-kit-hero.webp"
                alt="Modern stainless steel kitchenware set styled for an online store"
                width={1920}
                height={1280}
                className="csk-hero-img"
                priority
              />
              <figcaption>
                Kitchenary&rsquo;s core cookware range — the products the ads pushed hardest, and the ones
                losing the most margin in transit.
              </figcaption>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Results snapshot */}
      <section className="section csk-page" id="cs-kitchenary-snapshot">
        <div className="container">
          <div className="csk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results snapshot
            </Pill>
            <h2>What changed in two quarters</h2>
            <p className="csk-lead">
              Volume held. The money that had been leaking into carriage came back to the bottom line.
            </p>
          </div>
          <div className="csk-stat-grid">
            {snapshotStats.map((s) => (
              <div className="csk-stat-card" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.caption}</p>
              </div>
            ))}
          </div>
          <p className="csk-close">
            Every figure below is measured against the same 90-day period a year earlier, not against the
            month before we started.
          </p>
        </div>
      </section>

      {/* §3 About the client */}
      <section className="section section-soft csk-page" id="cs-kitchenary-client">
        <div className="container">
          <div className="csk-head">
            <Pill icon="fa-solid fa-users" center>
              About the client
            </Pill>
            <h2>A cookware brand that had outgrown its own setup</h2>
            <p className="csk-lead">
              Kitchenary sells cookware and kitchen tools direct to consumers across the United States, with
              a second channel on Amazon.
            </p>
          </div>
          <div className="csk-split">
            <div className="csk-split-text">
              <p className="csk-split-body">
                Founded as a single-category cookware brand, Kitchenary had grown into a full kitchen range
                with several hundred SKUs and a healthy top line. Demand was not the problem — the brand
                ranked well, the ads worked, and the Amazon listings sold.
              </p>
              <p className="csk-split-body">
                What had not kept up was the operating model underneath. The pricing, shipping and channel
                decisions had all been made when the range was small and light. By the time we were brought
                in, the catalogue included bulky cast iron and multi-piece sets moving on rules written for
                saucepans.
              </p>
              <ul className="check-list check-list-blue csk-split-checks">
                {clientBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="csk-split-img">
              <Image
                src="/images/cs-kit-client.webp"
                alt="Range of non-stick frying pans on a retail display"
                width={1920}
                height={1280}
                className="csk-split-img-el"
              />
            </div>
          </div>
        </div>
      </section>

      {/* §4 The challenge */}
      <section className="section csk-page" id="cs-kitchenary-challenge">
        <div className="container">
          <div className="csk-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The challenge
            </Pill>
            <h2>Revenue was growing and profit was not</h2>
            <p className="csk-lead">
              The brief we were given was &ldquo;scale paid media&rdquo;. The numbers said the opposite was
              needed first.
            </p>
          </div>
          <div className="csk-split">
            <div className="csk-split-text">
              <p className="csk-split-body">
                Kitchenary offered free delivery nationwide above a single order value, set years earlier.
                That threshold made sense for a saucepan and no sense at all for a twelve-piece set going to
                a far zone. The heaviest products were also the ones the ads promoted hardest, because they
                had the highest order values — so paid spend was actively buying the least profitable orders.
              </p>
              <p className="csk-split-body">
                On top of that, the Amazon listings were priced independently of the owned store. In several
                categories the brand was undercutting its own margin channel and paying a marketplace fee for
                the privilege.
              </p>
              <ul className="check-list check-list-blue csk-split-checks">
                {challengeBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="csk-split-img">
              <Image
                src="/images/cs-kit-shipping.webp"
                alt="Courier checking packages ready for nationwide shipping in a warehouse"
                width={1920}
                height={1280}
                className="csk-split-img-el"
              />
            </div>
          </div>
        </div>
      </section>

      {/* §5 Our analysis */}
      <section className="section section-soft csk-page" id="cs-kitchenary-analysis">
        <div className="container">
          <div className="csk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Our analysis
            </Pill>
            <h2>Where the money was actually going</h2>
            <p className="csk-lead">
              Two weeks of work on the data before a single recommendation was written.
            </p>
          </div>
          <div className="csk-split">
            <div className="csk-split-text">
              <p className="csk-split-body">
                We rebuilt the P&amp;L per order rather than per channel. Once carriage, packaging, returns
                and marketplace fees were pulled into the same view, the picture inverted: the campaigns with
                the best reported ROAS were the ones losing money, and two mid-value ranges nobody was
                promoting were carrying the business.
              </p>
              <p className="csk-split-body">
                Splitting the same data by shipping zone made the second problem obvious. Orders travelling
                more than two zones cost roughly three times as much to deliver, and represented almost a
                third of volume.
              </p>
              <ul className="check-list check-list-blue csk-split-checks">
                {analysisBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="csk-split-img">
              <Image
                src="/images/cs-kit-analysis.webp"
                alt="Analysts reviewing performance trends on a whiteboard"
                width={1920}
                height={1280}
                className="csk-split-img-el"
              />
            </div>
          </div>
          <p className="csk-close">
            The analysis changed the brief. Scaling media came later; it would have amplified the leak.
          </p>
        </div>
      </section>

      {/* §6 Strategy */}
      <section className="section csk-page" id="cs-kitchenary-strategy">
        <div className="container">
          <div className="csk-head">
            <Pill icon="fa-solid fa-lightbulb" center>
              Strategy
            </Pill>
            <h2>Fix the economics, then buy growth</h2>
            <p className="csk-lead">
              Three commitments, agreed before any work started, in the order they had to happen.
            </p>
          </div>
          <div className="csk-strategy-grid">
            {strategyCards.map((card) => (
              <div className="csk-strategy-col" key={card.title}>
                <span className="csk-icon-tile-sm csk-tile-blue">
                  <i className={card.icon} aria-hidden="true" />
                </span>
                <h3>{card.title}</h3>
                <ul className="check-list check-list-blue csk-card-checks">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="csk-close">
            Nothing here required new tooling. It required the numbers to be assembled in one place and then
            acted on.
          </p>
        </div>
      </section>

      {/* §7 What we did */}
      <section className="section section-soft csk-page" id="cs-kitchenary-work">
        <div className="container">
          <div className="csk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we did
            </Pill>
            <h2>The work, service by service</h2>
            <p className="csk-lead">
              Four service lines, one team, one shared plan. Each links through to how we run that service
              generally.
            </p>
          </div>
          <div className="csk-work-grid">
            {workCards.map((card) => (
              <div className="csk-work-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="csk-work-img"
                />
                <h4>{card.eyebrow}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.body}</p>
                <ul className="check-list check-list-blue csk-card-checks">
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
      <section className="section csk-page" id="cs-kitchenary-execution">
        <div className="container">
          <div className="csk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Implementation
            </Pill>
            <h2>How it was sequenced</h2>
            <p className="csk-lead">
              Sixteen weeks, ordered so the fastest margin recovery landed first and nothing shipped before
              the reporting could see it.
            </p>
          </div>
          <div className="csk-impl-grid">
            {implSteps.map((step) => (
              <div className="csk-impl-card" key={step.title}>
                <p className="csk-weeks">{step.weeks}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
          <p className="csk-close">
            The shipping change was the one everyone was nervous about. Sequencing it with the conversion
            work is why it did not cost volume.
          </p>
        </div>
      </section>

      {/* §9 Results */}
      <section className="section section-soft csk-page" id="cs-kitchenary-kpis">
        <div className="container">
          <div className="csk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>The KPI breakdown</h2>
            <p className="csk-lead">Measured over 90 days, against the same period a year earlier.</p>
          </div>
          <div className="csk-kpi-table">
            <div className="csk-kpi-row csk-kpi-head">
              <h4>Metric</h4>
              <h4>Before</h4>
              <h4>After</h4>
              <h4>Change</h4>
            </div>
            {kpiRows.map((row) => (
              <div className="csk-kpi-row" key={row.metric}>
                <h4>{row.metric}</h4>
                <p>{row.before}</p>
                <p>{row.after}</p>
                <p>{row.change}</p>
              </div>
            ))}
          </div>
          <p className="csk-close">
            Revenue deliberately held flat during the transition. The goal was to keep volume while the
            economics were repaired, not to trade one for the other.
          </p>
        </div>
      </section>

      {/* §10 Supporting evidence */}
      <section className="section csk-page" id="cs-kitchenary-evidence">
        <div className="container">
          <div className="csk-head">
            <Pill icon="fa-solid fa-headset" center>
              Supporting evidence
            </Pill>
            <h2>Before and after, side by side</h2>
            <p className="csk-lead">The operating changes that produced the numbers above.</p>
          </div>
          <div className="csk-evidence-row">
            <div className="csk-evidence-cols">
              <div className="csk-evidence-card">
                <h3 className="csk-before">BEFORE</h3>
                {beforeBullets.map((b) => (
                  <p className="csk-dot-bullet" key={b}>
                    &bull;&nbsp;&nbsp;{b}
                  </p>
                ))}
              </div>
              <div className="csk-evidence-card">
                <h3 className="csk-after">AFTER</h3>
                {afterBullets.map((b) => (
                  <p className="csk-dot-bullet" key={b}>
                    &bull;&nbsp;&nbsp;{b}
                  </p>
                ))}
              </div>
            </div>
            <div className="csk-evidence-imgcol">
              <Image
                src="/images/cs-kit-evidence.webp"
                alt="Stack of stainless steel cooking pots ready for despatch"
                width={1920}
                height={1280}
                className="csk-evidence-img"
              />
            </div>
          </div>
          <p className="csk-close">
            The single highest-value change was the least glamorous one: putting carriage inside the margin
            number so the rest of the decisions could be made honestly.
          </p>
        </div>
      </section>

      {/* §11 Why it worked */}
      <section className="section csk-page" id="cs-kitchenary-why">
        <div className="container">
          <div className="csk-head">
            <Pill icon="fa-solid fa-award" center>
              Why it worked
            </Pill>
            <h2>Why this strategy worked and a cheaper one would not</h2>
            <p className="csk-lead">
              Four mechanisms did the work here. None of them was a new channel, and none of them needed
              more budget.
            </p>
          </div>
          <div className="csk-why-grid">
            {whyCards.map((card) => (
              <div className="csk-why-card" key={card.title}>
                <span className="csk-icon-tile-sm csk-tile-blue">
                  <i className={card.icon} aria-hidden="true" />
                </span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <div className="csk-wwnhw">
            <p className="csk-wwnhw-label">WHAT WOULD NOT HAVE WORKED</p>
            <p>
              The original brief was to lower cost per acquisition, and doing that would have made the
              reporting look better while the business got worse: a cheaper click on an order that loses
              money in transit still loses money. Equally, raising the free-shipping threshold on its own —
              the obvious move — would have cost volume, because at that point nothing in the journey
              prepared the customer for it.
            </p>
          </div>
        </div>
      </section>

      {/* §12 Testimonial */}
      <section className="section section-soft csk-page" id="cs-kitchenary-testimonial">
        <div className="container">
          <div className="csk-quote-band">
            <span className="csk-quote-icon">
              <i className="fa-solid fa-quote-left" aria-hidden="true" />
            </span>
            <h2>
              We came in asking for more traffic. What we needed was someone willing to tell us the traffic
              we already had was losing money.
            </h2>
            <p className="csk-quote-attr">
              <strong>Head of eCommerce</strong>
              <br />
              Kitchenary
            </p>
            <p className="csk-quote-link">
              <Link href="/testimonials/kitchenary-review/">
                Read Priya Raghavan&rsquo;s full review of this engagement
              </Link>{" "}
              — why they went looking for an agency, what they had already tried, and what they would
              change.
            </p>
          </div>
        </div>
      </section>

      {/* §13 Services used */}
      <section className="section csk-page" id="cs-kitchenary-services">
        <div className="container">
          <div className="csk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Services used
            </Pill>
            <h2>The service lines behind this engagement</h2>
            <p className="csk-lead">
              Four of our nine service lines worked on this account, under a single plan and a single owner.
              Each links to how that service is run generally.
            </p>
          </div>
          <div className="csk-svc-grid">
            {servicesUsed.map((svc) => (
              <div className="csk-svc-card" key={svc.title}>
                <span className="csk-icon-tile-sm csk-tile-blue">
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
      <section className="section section-soft csk-page" id="cs-kitchenary-taxonomy">
        <div className="container">
          <div className="csk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Classification
            </Pill>
            <h2>Platform, industry and market</h2>
            <p className="csk-lead">
              Every case study on this site is classified on four axes so you can find the one that matches
              your situation rather than the one we happened to feature.
            </p>
          </div>
          <div className="csk-tax-grid">
            {taxonomyGroups.map((group) => (
              <div className="csk-tax-col" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.desc}</p>
                <p className="csk-meta-label">
                  <strong>{group.label}</strong>
                </p>
                <div className="csk-meta-chips">
                  {group.links.map((link) => (
                    <span className="csk-meta-chip" key={link.href}>
                      <Link href={link.href}>{link.text}</Link>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="csk-close">
            This engagement is filed as{" "}
            <strong>eCommerce Management + Shopify + Home &amp; Furniture + USA</strong>. It appears on
            each of those four pages.
          </p>
        </div>
      </section>

      {/* §15 Related work */}
      <section className="section csk-page" id="cs-kitchenary-related">
        <div className="container">
          <div className="csk-head">
            <Pill icon="fa-solid fa-signs-post" center>
              Related work
            </Pill>
            <h2>Other case studies worth reading</h2>
            <p className="csk-lead">Matched on shared services, platform or market.</p>
          </div>
          <div className="csk-related-grid">
            {relatedCards.map((card) => (
              <div className="csk-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="csk-related-img"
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
          <div className="csk-related-btns">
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
      <section className="section final-cta-blue csk-page csk-cta">
        <div className="container">
          <div className="csk-head">
            <h2>Is your paid media buying orders that lose money?</h2>
            <p className="csk-lead">
              Most brands cannot answer that, because carriage and returns sit outside the reporting. Tell us
              what you sell and how you ship it, and we will tell you what your real contribution margin
              looks like.
            </p>
          </div>
          <div className="csk-cta-btns">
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
