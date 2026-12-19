import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Vac & Vacuums Case Study | Amazon, Europe",
  description:
    "How Vac & Vacuums recovered buy-box share and cut returns by fixing the catalogue first: buy-box share up 44%, return rate down 17%, in two quarters.",
  alternates: {
    canonical: "https://dazzlecommerce.com/vac-vacuums-amazon-marketplace-europe/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Vac & Vacuums Case Study | Amazon, Europe",
    description:
      "How Vac & Vacuums recovered buy-box share and cut returns by fixing the catalogue first: buy-box share up 44%, return rate down 17%, in two quarters.",
    url: "https://dazzlecommerce.com/vac-vacuums-amazon-marketplace-europe/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-11T10:36:11-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "10 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vac & Vacuums Case Study | Amazon, Europe",
    description: "How Vac & Vacuums recovered buy-box share and cut returns by fixing the catalogue first: buy-box share up 44%, return rate down 17%, in two quarters.",
  },
};

const heroMeta: { label: string; links: { text: string; href: string }[] }[] = [
  {
    label: "SERVICE",
    links: [
      { text: "Marketplace Management", href: "/marketplace-management-marketing/" },
      { text: "Creative & Content", href: "/ecommerce-creative-content/" },
      { text: "eCommerce SEO", href: "/ecommerce-seo/" },
      { text: "eCommerce Management", href: "/ecommerce-management/" },
    ],
  },
  {
    label: "PLATFORM",
    links: [
      { text: "Amazon", href: "/amazon-agency/" },
      { text: "eBay", href: "/ebay-store-management/" },
    ],
  },
  {
    label: "INDUSTRY",
    links: [{ text: "Electronics", href: "/electronics-ecommerce-agency/" }],
  },
  {
    label: "MARKET",
    links: [{ text: "Europe", href: "/international-ecommerce-expansion/" }],
  },
];

const snapshotStats = [
  { value: "+44%", label: "Buy-box share", caption: "On the core cordless range" },
  { value: "-17%", label: "Return rate", caption: "On the model driving most returns" },
  { value: "+26%", label: "Marketplace revenue", caption: "Across Amazon and eBay in Europe" },
  { value: "7 wks", label: "To payback", caption: "On the engagement fee" },
];

const clientBullets = [
  "Amazon and eBay across four European markets",
  "Cordless, cylinder and accessory ranges",
  "A reseller network selling the same catalogue",
  "No single owner for listing content or pricing policy",
];

const challengeBullets = [
  "Brand and resellers undercutting each other on shared listings",
  "A repricer running unattended with no floor policy",
  "Variation structure merged and split repeatedly over several years",
  "Returns concentrated on one model, driven by specification confusion",
];

const analysisBullets = [
  "Three distinct models sharing one parent listing and one review pool",
  "Return reasons clustering on runtime and attachment expectations",
  "Six months of buy-box history showing a mechanical downward ratchet",
  "No pricing floor and no policy governing the reseller network",
];

const strategyCards = [
  {
    icon: "fa-solid fa-sitemap",
    title: "Make the catalogue tell the truth",
    bullets: [
      "One listing per genuinely distinct product",
      "Specifications written to answer the questions driving returns",
      "Review pools separated so feedback matches the product",
    ],
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Set a floor and enforce it",
    bullets: [
      "A written pricing policy covering brand and resellers",
      "Repricer given a floor rather than free rein",
      "Buy-box share monitored weekly, not quarterly",
    ],
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Earn rank rather than buy it",
    bullets: [
      "Listing content rebuilt around real search behaviour",
      "Attributes completed so filters actually surface the range",
      "Retail media pointed at listings that convert",
    ],
  },
];

const workCards = [
  {
    img: "/images/cs-vac-marketplace.webp",
    alt: "Cardboard shipping boxes stacked in a delivery van",
    eyebrow: "MARKETPLACE",
    title: "Rebuilt the catalogue and the pricing policy",
    href: "/marketplace-management-marketing/",
    body: "Variation structure separated by real product difference, a written pricing floor applied across brand and resellers, and buy-box health monitored weekly.",
    bullets: [
      "Parent-child structure rebuilt around genuine variants",
      "Pricing policy written and applied to the reseller network",
      "Repricer floors set and monitored",
    ],
  },
  {
    img: "/images/ecommerce-creative-content-hero.webp",
    alt: "Photographer setting up studio lighting for product photography",
    eyebrow: "CONTENT",
    title: "Wrote listings that answer the return reasons",
    href: "/ecommerce-creative-content/",
    body: "Every return reason was turned into a content requirement: runtime, attachments, weight and floor-type suitability stated plainly in images as well as text.",
    bullets: [
      "Return reasons mapped directly into listing content",
      "Specification comparison built into the image stack",
      "A+ content rewritten per model rather than per range",
    ],
  },
  {
    img: "/images/ecommerce-seo-hero.webp",
    alt: "Search analytics charts on a laptop screen",
    eyebrow: "SEARCH",
    title: "Recovered organic marketplace rank",
    href: "/ecommerce-seo/",
    body: "Separating the listings reset their ranking history, so titles, attributes and back-end terms were rebuilt around how shoppers actually search this category.",
    bullets: [
      "Titles and attributes rebuilt per model",
      "Category filters completed so the range surfaces properly",
      "Back-end search terms researched rather than inherited",
    ],
  },
  {
    img: "/images/ecommerce-management-hero.webp",
    alt: "Warehouse aisle stacked with boxes and pallets",
    eyebrow: "MANAGEMENT",
    title: "Gave the channel a single owner",
    href: "/ecommerce-management/",
    body: "One team responsible for listing content, pricing and reseller relations, with a weekly rhythm replacing the ad-hoc firefighting the account had been running on.",
    bullets: [
      "Single ownership of listings and pricing",
      "Weekly buy-box and returns review",
      "Reseller onboarding process with the policy attached",
    ],
  },
];

const implSteps = [
  {
    weeks: "WEEKS 1-2",
    title: "Map the damage",
    body: "Every listing audited against the real specification, and six months of buy-box and returns history reconstructed.",
  },
  {
    weeks: "WEEKS 3-6",
    title: "Separate the catalogue",
    body: "Variations split by genuine product difference. Ranking history resets when you do this, so it was done first and deliberately.",
  },
  {
    weeks: "WEEKS 7-9",
    title: "Content and search",
    body: "Listing content, images and attributes rebuilt per model, with return reasons treated as the content brief.",
  },
  {
    weeks: "WEEKS 10-12",
    title: "Price and defend",
    body: "Pricing policy issued to the reseller network, repricer floors set, and the weekly monitoring rhythm handed over.",
  },
];

const kpiRows = [
  { metric: "Buy-box share (cordless range)", before: "48%", after: "69%", change: "+44%" },
  { metric: "Return rate (mid-tier model)", before: "12.4%", after: "10.3%", change: "-17%" },
  { metric: "Marketplace revenue", before: "baseline", after: "+26%", change: "+26%" },
  { metric: "Average selling price", before: "€189", after: "€214", change: "+13%" },
  { metric: "Organic marketplace rank (core term)", before: "page 2", after: "top 5", change: "recovered" },
  { metric: "Listings with complete attributes", before: "34%", after: "96%", change: "+62pt" },
  { metric: "Retail media share of sales", before: "31%", after: "19%", change: "-12pt" },
];

const beforeBullets = [
  "Three distinct models sharing one parent listing and one review pool",
  "Repricer running unattended with no floor",
  "No written pricing policy for the reseller network",
  "Return reasons logged but never fed back into listing content",
  "Attributes incomplete on two thirds of listings",
];

const afterBullets = [
  "One listing per genuinely distinct product, with its own reviews",
  "Repricer operating inside a defined floor",
  "A written policy issued to every reseller, with onboarding attached",
  "Every return reason answered in the listing content and images",
  "Attributes complete on almost the whole catalogue",
];

const whyCards = [
  {
    icon: "fa-solid fa-sitemap",
    title: "The catalogue was made to tell the truth",
    body: "Three genuinely different models had been sharing one parent listing, so buyers of the mid-tier product received something other than what the page described. Separating the variations by real product difference fixed the return rate and the review signal in the same move.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "A written floor turned an argument into a policy",
    body: "The price war was mechanical: a reseller undercut, the repricer matched, the floor stepped down, and nobody had decided any of it. A written pricing policy applied to brand and resellers alike made it a commercial conversation held once rather than a negotiation held weekly.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Rank was earned back rather than bought",
    body: "Separating the listings reset their ranking history, so titles, attributes and back-end terms were rebuilt around how shoppers actually search. Retail media share of sales fell from 31% to 19% because more of the revenue was coming from organic position.",
  },
];

const servicesUsed = [
  {
    icon: "fa-solid fa-shop",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    body: "Catalogue structure, pricing policy and buy-box health — the service that owned the change that mattered most here.",
  },
  {
    icon: "fa-solid fa-palette",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Listing copy, image stacks and A+ content built to answer the questions driving returns.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    body: "Marketplace search visibility rebuilt after the catalogue was separated.",
  },
  {
    icon: "fa-solid fa-store",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Single ownership of the channel, with a weekly rhythm replacing ad-hoc firefighting.",
  },
];

const taxonomyGroups = [
  {
    title: "Platforms & marketplaces",
    desc: "Where the store and the listings actually live.",
    label: "PLATFORM",
    links: [
      { text: "Amazon", href: "/amazon-agency/" },
      { text: "eBay", href: "/ebay-store-management/" },
    ],
  },
  {
    title: "Industry",
    desc: "The category practice whose economics apply here.",
    label: "INDUSTRY",
    links: [{ text: "Electronics", href: "/electronics-ecommerce-agency/" }],
  },
  {
    title: "Market",
    desc: "The geography this engagement was run for.",
    label: "MARKET",
    links: [{ text: "Europe", href: "/international-ecommerce-expansion/" }],
  },
];

const relatedCards = [
  {
    img: "/images/cs-kit-hero.webp",
    alt: "Modern stainless steel kitchenware set styled for an online store",
    shares: "SHARES: MARKETPLACE MANAGEMENT",
    title: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    stat: "+38%",
    statLabel: "contribution margin",
  },
  {
    img: "/images/cs-sabaa-hero.webp",
    alt: "Luxury skincare products arranged for a beauty campaign",
    shares: "SHARES: ECOMMERCE SEO",
    title: "Sabaa Beauty",
    href: "/sabaa-beauty-noon-seo-gcc/",
    stat: "+2.4x",
    statLabel: "organic revenue",
  },
  {
    img: "/images/cs-lumen-hero.webp",
    alt: "Fashion studio with a clothing rack and styled garments",
    shares: "SHARES: CREATIVE & CONTENT",
    title: "Lumen Atelier",
    href: "/lumen-atelier-fashion-ppc-shopify-usa/",
    stat: "-31%",
    statLabel: "cost per acquisition",
  },
];

export default function VacVacuumsCaseStudyPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="section hero csv-page" id="cs-vac-hero">
        <div className="container">
          <div className="csv-hero-grid">
            <div className="csv-hero-text">
              <Pill icon="fa-solid fa-chart-line">Case study · Electronics</Pill>
              <h1>Vac &amp; Vacuums: winning back a buy box the brand was losing to itself</h1>
              <p className="csv-hero-lead">
                An appliance brand competing against its own resellers across European marketplaces, with
                buy-box share falling and returns climbing on one core model. Both problems traced back to
                the same catalogue.
              </p>
              <div className="csv-hero-meta">
                {heroMeta.map((group) => (
                  <div className="csv-meta-group" key={group.label}>
                    <p className="csv-meta-label">
                      <strong>{group.label}</strong>
                    </p>
                    <div className="csv-meta-chips">
                      {group.links.map((link) => (
                        <span className="csv-meta-chip" key={link.href}>
                          <Link href={link.href}>{link.text}</Link>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="csv-hero-btns">
                <Link href="/contact/" className="btn">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a growth call
                </Link>
                <Link href="/case-studies/" className="btn btn-white">
                  All case studies <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="csv-hero-imgcol">
              <Image
                src="/images/cs-vac-hero.webp"
                alt="Vacuum cleaner being used in a living room"
                width={1920}
                height={1280}
                className="csv-hero-img"
                priority
              />
              <figcaption>
                The cordless range at the centre of the problem — strong demand, unclear specifications
                and an unattended repricer.
              </figcaption>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Results snapshot */}
      <section className="section csv-page" id="cs-vac-snapshot">
        <div className="container">
          <div className="csv-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results snapshot
            </Pill>
            <h2>What changed in two quarters</h2>
            <p className="csv-lead">
              Buy-box share and organic marketplace rank both recovered, and the return rate on the problem
              model fell.
            </p>
          </div>
          <div className="csv-stat-grid">
            {snapshotStats.map((s) => (
              <div className="csv-stat-card" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.caption}</p>
              </div>
            ))}
          </div>
          <p className="csv-close">
            Returns here are measured as a share of units shipped, not as a share of revenue, so a price
            change cannot flatter the number.
          </p>
        </div>
      </section>

      {/* §3 About the client */}
      <section className="section section-soft csv-page" id="cs-vac-client">
        <div className="container">
          <div className="csv-head">
            <Pill icon="fa-solid fa-users" center>
              About the client
            </Pill>
            <h2>An appliance brand selling through marketplaces</h2>
          </div>
          <div className="csv-split">
            <div className="csv-split-text">
              <p className="csv-split-body">
                Vac &amp; Vacuums sells cordless and cylinder vacuum cleaners across several European
                markets, primarily through Amazon and eBay.
              </p>
              <p className="csv-split-body">
                The brand grew through distribution rather than direct sales. Resellers carried the
                products into several European marketplaces, which built volume quickly and, for a while,
                worked well for everyone.
              </p>
              <p className="csv-split-body">
                As the brand began selling directly on the same marketplaces, that arrangement turned into
                a problem. Nobody owned the listings, several parties were editing them, and the brand was
                competing on price against partners it had supplied.
              </p>
              <ul className="check-list check-list-blue csv-split-checks">
                {clientBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="csv-split-img">
              <Image
                src="/images/cs-vac-client.webp"
                alt="Industrial vacuum cleaner on a tiled floor"
                width={1920}
                height={1280}
                className="csv-split-img-el"
              />
            </div>
          </div>
        </div>
      </section>

      {/* §4 The challenge */}
      <section className="section csv-page" id="cs-vac-challenge">
        <div className="container">
          <div className="csv-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The challenge
            </Pill>
            <h2>Losing the buy box, and gaining returns</h2>
            <p className="csv-lead">
              Two symptoms that looked unrelated turned out to share a cause.
            </p>
          </div>
          <div className="csv-split">
            <div className="csv-split-img">
              <Image
                src="/images/cs-vac-challenge.webp"
                alt="Interior of a large European fulfilment warehouse"
                width={1920}
                height={1280}
                className="csv-split-img-el"
              />
            </div>
            <div className="csv-split-text">
              <p className="csv-split-body">
                Buy-box share was falling because the brand and its resellers were bidding each other down
                on listings none of them controlled. An unattended repricer made this worse: it responded
                to every undercut automatically, and margin drained without anyone deciding it should.
              </p>
              <p className="csv-split-body">
                The returns problem sat on the same listings. Variations had been merged and split
                repeatedly over the years, so a customer buying the mid-tier model frequently received
                something with different runtime or attachments to what they believed they had ordered.
              </p>
              <ul className="check-list csv-checks-orange csv-split-checks">
                {challengeBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* §5 Our analysis */}
      <section className="section section-soft csv-page" id="cs-vac-analysis">
        <div className="container">
          <div className="csv-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Our analysis
            </Pill>
            <h2>One catalogue causing both problems</h2>
            <p className="csv-lead">
              The returns and the buy box turned out to be the same story told twice.
            </p>
          </div>
          <div className="csv-split">
            <div className="csv-split-text">
              <p className="csv-split-body">
                Mapping every listing against the actual product specification showed how far the catalogue
                had drifted. Three genuinely different models were sharing a parent listing, and the
                reviews attached to it were a blend of experiences with all three. The mid-tier model
                inherited complaints about a product nobody buying it had received.
              </p>
              <p className="csv-split-body">
                On price, we reconstructed six months of buy-box history. The pattern was mechanical: a
                reseller undercut, the repricer matched within the hour, and the floor moved down a step.
                Nobody had set a floor, so the process simply repeated.
              </p>
              <ul className="check-list check-list-blue csv-split-checks">
                {analysisBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="csv-split-img">
              <Image
                src="/images/cs-vac-analysis.webp"
                alt="Colleagues analysing marketplace data on a whiteboard"
                width={1920}
                height={1280}
                className="csv-split-img-el"
              />
            </div>
          </div>
          <p className="csv-close">
            Fixing the price war without fixing the catalogue would have protected margin on listings that
            were still generating returns.
          </p>
        </div>
      </section>

      {/* §6 Strategy */}
      <section className="section csv-page" id="cs-vac-strategy">
        <div className="container">
          <div className="csv-head">
            <Pill icon="fa-solid fa-lightbulb" center>
              Strategy
            </Pill>
            <h2>Own the listing, then own the price</h2>
            <p className="csv-lead">Three commitments, in the order they had to happen.</p>
          </div>
          <div className="csv-strategy-grid">
            {strategyCards.map((card) => (
              <div className="csv-strategy-col" key={card.title}>
                <span className="csv-icon-tile-sm csv-tile-blue">
                  <i className={card.icon} aria-hidden="true" />
                </span>
                <h3>{card.title}</h3>
                <ul className="check-list check-list-blue csv-card-checks">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="csv-close">
            The reseller conversation was the hard part. A written policy made it a commercial discussion
            rather than a weekly argument.
          </p>
        </div>
      </section>

      {/* §7 What we did */}
      <section className="section section-soft csv-page" id="cs-vac-work">
        <div className="container">
          <div className="csv-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we did
            </Pill>
            <h2>The work, service by service</h2>
            <p className="csv-lead">Four service lines, one team, one shared plan.</p>
          </div>
          <div className="csv-work-grid">
            {workCards.map((card) => (
              <div className="csv-work-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="csv-work-img"
                />
                <h4>{card.eyebrow}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.body}</p>
                <ul className="check-list check-list-blue csv-card-checks">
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
      <section className="section csv-page" id="cs-vac-execution">
        <div className="container">
          <div className="csv-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Implementation
            </Pill>
            <h2>How it was sequenced</h2>
            <p className="csv-lead">
              Twelve weeks, ordered so the catalogue was correct before any attempt was made to rank or
              defend it.
            </p>
          </div>
          <div className="csv-impl-grid">
            {implSteps.map((step) => (
              <div className="csv-impl-card" key={step.title}>
                <p className="csv-weeks">{step.weeks}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
          <p className="csv-close">
            Splitting the listings cost rank in the short term. Doing it before the content and pricing
            work meant the recovery landed on listings that deserved it.
          </p>
        </div>
      </section>

      {/* §9 Results */}
      <section className="section section-soft csv-page" id="cs-vac-kpis">
        <div className="container">
          <div className="csv-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>The KPI breakdown</h2>
            <p className="csv-lead">Measured over 90 days, against the same period a year earlier.</p>
          </div>
          <div className="csv-kpi-table">
            <div className="csv-kpi-row csv-kpi-head">
              <h4>Metric</h4>
              <h4>Before</h4>
              <h4>After</h4>
              <h4>Change</h4>
            </div>
            {kpiRows.map((row) => (
              <div className="csv-kpi-row" key={row.metric}>
                <h4>{row.metric}</h4>
                <p>{row.before}</p>
                <p>{row.after}</p>
                <p className="csv-kpi-change">{row.change}</p>
              </div>
            ))}
          </div>
          <p className="csv-close">
            Retail media share falling is the point: more of the revenue is now earned rather than bought.
          </p>
        </div>
      </section>

      {/* §10 Supporting evidence */}
      <section className="section csv-page" id="cs-vac-evidence">
        <div className="container">
          <div className="csv-head">
            <Pill icon="fa-solid fa-headset" center>
              Supporting evidence
            </Pill>
            <h2>Before and after, side by side</h2>
            <p className="csv-lead">The operating changes behind the numbers above.</p>
          </div>
          <div className="csv-evidence-row">
            <div className="csv-evidence-cols">
              <div className="csv-evidence-card">
                <h3 className="csv-before">BEFORE</h3>
                {beforeBullets.map((b) => (
                  <p className="csv-dot-bullet" key={b}>
                    &bull;&nbsp;&nbsp;{b}
                  </p>
                ))}
              </div>
              <div className="csv-evidence-card">
                <h3 className="csv-after">AFTER</h3>
                {afterBullets.map((b) => (
                  <p className="csv-dot-bullet" key={b}>
                    &bull;&nbsp;&nbsp;{b}
                  </p>
                ))}
              </div>
            </div>
            <div className="csv-evidence-imgcol">
              <Image
                src="/images/cs-vac-evidence.webp"
                alt="Customer holding a cordless vacuum cleaner at home"
                width={1920}
                height={1280}
                className="csv-evidence-img"
              />
            </div>
          </div>
          <p className="csv-close">
            The return rate fell without a single change to the product. Customers were returning a
            mismatch between expectation and delivery, not a fault.
          </p>
        </div>
      </section>

      {/* §11 Why it worked */}
      <section className="section csv-page" id="cs-vac-why">
        <div className="container">
          <div className="csv-head">
            <Pill icon="fa-solid fa-award" center>
              Why it worked
            </Pill>
            <h2>Why the catalogue had to be fixed before the price</h2>
            <p className="csv-lead">
              Two symptoms, one cause. Treating them in the right order is the whole of this engagement.
            </p>
          </div>
          <div className="csv-why-grid">
            {whyCards.map((card) => (
              <div className="csv-why-card" key={card.title}>
                <span className="csv-icon-tile-sm csv-tile-blue">
                  <i className={card.icon} aria-hidden="true" />
                </span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <div className="csv-wwnhw-callout">
            <p className="csv-wwnhw-label">WHAT WOULD NOT HAVE WORKED</p>
            <p>
              Fixing the price war on its own. With the catalogue still merged, the mid-tier listing would
              have kept carrying reviews written about a different product, and returns would have kept
              suppressing both conversion and rank. Holding a price floor on a listing that converts badly
              buys you margin per unit and loses you the units.
            </p>
          </div>
        </div>
      </section>

      {/* §12 Testimonial */}
      <section className="section section-soft csv-page" id="cs-vac-testimonial">
        <div className="container">
          <div className="csv-quote-band">
            <span className="csv-quote-icon">
              <i className="fa-solid fa-quote-left" aria-hidden="true" />
            </span>
            <h2>
              We assumed the returns were a quality issue and the price war was a market issue. They were
              both the same listing problem, and neither of us had spotted it.
            </h2>
            <p className="csv-quote-attr">
              <strong>Commercial Director</strong>
              <br />
              Vac &amp; Vacuums
            </p>
            <p className="csv-quote-link">
              <Link href="/testimonials/vac-vacuums-review/">
                Read Devin Okafor&rsquo;s full review of this engagement
              </Link>{" "}
              — why they went looking for an agency, what they had already tried, and what they would
              change.
            </p>
          </div>
        </div>
      </section>

      {/* §13 Services used */}
      <section className="section csv-page" id="cs-vac-services">
        <div className="container">
          <div className="csv-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Services used
            </Pill>
            <h2>The service lines behind this engagement</h2>
            <p className="csv-lead">
              Four of our nine service lines worked on this account, under a single plan and a single owner.
            </p>
          </div>
          <div className="csv-svc-grid">
            {servicesUsed.map((svc) => (
              <div className="csv-svc-card" key={svc.title}>
                <span className="csv-icon-tile-sm csv-tile-blue">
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
      <section className="section section-soft csv-page" id="cs-vac-taxonomy">
        <div className="container">
          <div className="csv-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Classification
            </Pill>
            <h2>Platform, industry and market</h2>
            <p className="csv-lead">
              Every case study on this site is classified on four axes so you can find the one that matches
              your situation.
            </p>
          </div>
          <div className="csv-tax-grid">
            {taxonomyGroups.map((group) => (
              <div className="csv-tax-col" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.desc}</p>
                <p className="csv-meta-label">
                  <strong>{group.label}</strong>
                </p>
                <div className="csv-meta-chips">
                  {group.links.map((link) => (
                    <span className="csv-meta-chip" key={link.href}>
                      <Link href={link.href}>{link.text}</Link>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="csv-close">
            This engagement is filed as{" "}
            <strong>Marketplace Management + Amazon + Electronics + Europe</strong>. It appears on each of
            those four pages.
          </p>
        </div>
      </section>

      {/* §15 Related work */}
      <section className="section csv-page" id="cs-vac-related">
        <div className="container">
          <div className="csv-head">
            <Pill icon="fa-solid fa-signs-post" center>
              Related work
            </Pill>
            <h2>Other case studies worth reading</h2>
            <p className="csv-lead">Matched on shared services, platform or market.</p>
          </div>
          <div className="csv-related-grid">
            {relatedCards.map((card) => (
              <div className="csv-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="csv-related-img"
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
          <div className="csv-related-btns">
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
      <section className="section final-cta-blue csv-page csv-cta">
        <div className="container">
          <div className="csv-head">
            <h2>Are you competing against your own resellers?</h2>
            <p className="csv-lead">
              If your buy-box share is falling and nobody owns the pricing policy, the answer is usually yes.
              Tell us which marketplaces you sell on and we will show you where the margin is going.
            </p>
          </div>
          <div className="csv-cta-btns">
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
