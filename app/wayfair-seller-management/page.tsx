import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Wayfair Seller Management Agency | Furniture & Home",
  description:
    "Wayfair supplier and seller management: product data and imagery, CastleGate and dropship operations, sponsored products, Way Day planning and home category growth.",
  alternates: { canonical: "https://dazzlecommerce.com/wayfair-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/wayfair-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Wayfair Seller Management Agency | Furniture & Home",
    description:
      "Wayfair supplier and seller management: product data and imagery, CastleGate and dropship operations, sponsored products, Way Day planning and home category growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wayfair Seller Management Agency | Furniture & Home",
    description:
      "Wayfair supplier and seller management: product data and imagery, CastleGate and dropship operations, sponsored products, Way Day planning and home category growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How does selling on Wayfair differ from a general marketplace?",
    a: "Wayfair is a curated home retailer with a supplier model rather than an open bazaar. You typically sell at wholesale terms while Wayfair sets the retail presentation, so margin is made on wholesale pricing, freight efficiency and low damage and return rates — not on winning a buy box.",
  },
  {
    q: "Which markets does Wayfair cover?",
    a: "Wayfair's core markets are the United States and Canada, with operations in the United Kingdom and Ireland. Each market has its own catalogue, currency, freight network and compliance requirements, so we plan per market rather than treating it as one store.",
  },
  {
    q: "What is CastleGate, and should we use it?",
    a: "CastleGate is Wayfair's fulfilment network: stock is positioned in Wayfair warehouses closer to customers, which generally improves delivery speed and visibility. Whether it wins depends on your product size, velocity, storage profile and damage rate, so we model it against dropshipping from your own warehouse.",
  },
  {
    q: "How do Wayfair costs and margins work?",
    a: "Rather than a simple commission, economics combine wholesale pricing, freight and fulfilment costs, advertising and the cost of damage and returns. We build a per-product contribution model so pricing decisions rest on landed margin, not headline wholesale price.",
  },
  {
    q: "Why are our products not getting visibility?",
    a: "Usually a combination of incomplete product data, imagery that does not meet Wayfair's standards, uncompetitive lead times, or stock positioned far from demand. We diagnose which of those is binding before spending on sponsored products.",
  },
  {
    q: "How important are imagery and product data?",
    a: "Decisive in home categories. Shoppers cannot sit on the sofa, so dimensions, materials, assembly information, room-scene imagery and accurate colour representation do the selling — and prevent the returns that come from surprises.",
  },
  {
    q: "What is Way Day, and how do we prepare?",
    a: "Way Day is Wayfair's flagship sale event, alongside Black Friday and seasonal home moments. Participation needs pricing, stock positioning and advertising planned well ahead, because freight and warehouse capacity cannot be improvised at the deadline.",
  },
  {
    q: "Who owns the Wayfair supplier account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — product data, creative, campaigns and documentation — stays with you.",
  },
];

const heroStats = [
  {
    icon: "fa-solid fa-couch",
    value: "+34%",
    label: "Way Day revenue",
  },
  {
    icon: "fa-solid fa-truck-fast",
    value: "CastleGate",
    label: "Fulfilment modelled",
  },
  {
    icon: "fa-solid fa-chart-line",
    value: "3.4x",
    label: "Sponsored ROAS",
  },
  {
    icon: "fa-solid fa-star",
    value: "-19%",
    label: "Damage & returns",
  },
];

const heroChecks = [
  "Product data and room-scene imagery built to Wayfair's home-category standards",
  "CastleGate versus dropship fulfilment modelled on freight, speed and damage",
  "Way Day and Black Friday planned well ahead, with stock positioned for demand",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete product data",
    body: "Dimensions, materials, weight capacity and assembly fields left blank, so products miss filtered browsing and disappoint on arrival.",
  },
  {
    icon: "fa-solid fa-couch",
    title: "Imagery that does not sell the room",
    body: "Single white-background shots with no room scene, scale reference or material detail for considered home purchases.",
  },
  {
    icon: "fa-solid fa-truck",
    title: "Fulfilment chosen on instinct",
    body: "CastleGate adopted or avoided without modelling freight, storage, delivery speed and damage rates by product.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Wholesale pricing without a landed model",
    body: "Prices set without freight, fulfilment, advertising and damage costs in the maths, so volume grows and margin does not.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Stock far from demand",
    body: "Inventory concentrated in one warehouse while orders, and slow delivery promises, happen across the country.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Damage and returns as bad luck",
    body: "Packaging and carrier issues never analysed, so the same breakage and expectation problems repeat.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Way Day missed",
    body: "Offers prepared too late to secure placement, stock positioning or advertising budget for the flagship event.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Sponsored spend on weak listings",
    body: "Paid visibility driving traffic to products with poor imagery and long lead times, converting badly.",
  },
  {
    icon: "fa-solid fa-ruler-combined",
    title: "Scale surprises",
    body: "No dimension graphics or room-fit guidance, so furniture arrives bigger, smaller or different than expected.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "Lead times that lose the sale",
    body: "Slow dispatch and vague delivery estimates against competitors promising fast, dated delivery.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Freight, fulfilment, advertising and damage costs living outside the reporting, product by product.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person handling the supplier account alongside another job, so data issues and deadlines get noticed too late.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Wayfair Account Management",
    href: "/ecommerce-management/",
    body: "Supplier operations, account settings, fulfilment configuration and the weekly rhythm that keeps the range healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-couch",
    title: "Catalogue & Product Data Management",
    body: "Product creation, attributes, dimensions, materials and catalogue hygiene to Wayfair standards.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Wayfair Search & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and attribute research for how home shoppers browse, filter and compare.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Wayfair Sponsored Products",
    href: "/ecommerce-ppc/",
    body: "Sponsored campaign structure, targeting and budgets paced around the home retail calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Promotion Management",
    body: "Way Day, Black Friday and seasonal event planning, pricing and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Room-scene imagery, dimension graphics, material detail and campaign assets.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Imagery, delivery promise, price presentation and review-driven trust.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Per-market performance analysis, contribution modelling and range expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Keyword and filter research per home category",
      "Competitor range and price-position analysis",
      "Category and attribute requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around style, material and room terms",
      "Dimensions, materials and assembly completed in full",
      "Care, warranty and specification information",
      "Copy written for considered home purchases",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Product creation and data-quality management",
      "Category placement and filter matching",
      "Variation structure for size, colour and finish",
      "Image compliance with Wayfair guidelines",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Visibility and conversion by product",
      "Damage and return rate by product and route",
      "Lead-time and delivery-promise tracking",
      "Continuous updates on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Supplier account management — users, settings and notifications",
    "Product publication, data-quality monitoring and issue resolution",
    "Wholesale pricing, promotion and competitor position monitoring",
  ],
  [
    "Brand presentation and storefront content where supported",
    "Operational monitoring — suppressed, out-of-stock and flagged products",
    "Inventory coordination including peak-event stock positioning",
  ],
  [
    "Fulfilment management across CastleGate and dropship routes",
    "Performance reporting on sales, ad spend, delivery and damage",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from how shoppers search by room, style and material",
    "Title optimization within character limits and for mobile truncation",
    "Attribute completeness, which feeds relevance and filtered browsing",
  ],
  [
    "Category placement and collection alignment",
    "Content quality — room scenes, dimensions and material detail",
    "Review volume and rating as ranking inputs",
  ],
  [
    "Price position and delivery-promise effects on placement",
    "Stock position and lead time as visibility factors",
    "Competitor visibility tracking by category and market",
  ],
];

const paidLists: string[][] = [
  [
    "Sponsored Products structure by product, margin and intent",
    "Keyword and category targeting per market",
    "Budget management by placement and competitive position",
  ],
  [
    "Budget pacing built around Way Day and Black Friday",
    "Search-term and placement analysis reviewed weekly",
    "Campaign-window scaling rather than flat annual spend",
  ],
  [
    "Promotion and discount interaction modelled together",
    "Market-level budget split across Wayfair markets",
    "Advertising measured against contribution after freight and damage",
  ],
];

const healthLists: string[][] = [
  [
    "Supplier performance and scorecard monitoring",
    "Product status — suppressed, flagged and data-incomplete items",
    "Dispatch time and carrier handover performance",
  ],
  [
    "Cancellation, damage and return tracking with cause analysis",
    "Inventory and availability monitoring, including CastleGate cover",
    "Pricing and promotion monitoring across competing suppliers",
  ],
  [
    "Product compliance, safety and labelling maintenance",
    "Market-level tax and regulatory awareness",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/fur-merchandising.webp",
    alt: "A styled living room with a white sofa and armchairs",
    title: "Room-scene imagery",
  },
  {
    img: "/images/fur-acquisition-2.webp",
    alt: "A table covered with fabric and material samples",
    title: "Material & finish detail",
  },
  {
    img: "/images/jumia-tile-lifestyle.webp",
    alt: "An armchair beside a styled shelf unit",
    title: "Lifestyle images",
  },
  {
    img: "/images/aliexpress-tile-lifestyle.webp",
    alt: "A living room styled for a lifestyle shot",
    title: "Styled collection shots",
  },
  {
    img: "/images/fur-insight-seo.webp",
    alt: "A grey chaise couch beside a window",
    title: "Scale & room fit",
  },
  {
    img: "/images/fur-insight-conversion.webp",
    alt: "Striped upholstery fabric on a wooden table",
    title: "Fabric close-ups",
  },
  {
    img: "/images/fur-delivery.webp",
    alt: "A delivery driver unloading furniture from the back of a truck",
    title: "Delivery & assembly",
  },
  {
    img: "/images/etsy-tile-hero.webp",
    alt: "Hands shaping the rim of a ceramic bowl",
    title: "Craft & detail shots",
  },
];

const creativeLists: string[][] = [
  [
    "Room-scene imagery meeting Wayfair size and quality guidelines",
    "Dimension graphics that answer the questions causing returns",
    "Material, finish and construction close-ups",
    "Scale references with people, doors and familiar objects",
  ],
  [
    "Assembly and care information presented visually",
    "Way Day and Black Friday creative produced ahead of deadlines",
    "Brand storefront creative maintained across peak windows",
    "Short product video where the category supports it",
  ],
];

const journeyLabels = [
  "Visibility",
  "Product page",
  "Order placed",
  "Delivered undamaged",
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price competitiveness against comparable pieces",
      "Titles and attributes aligned to room and style intent",
      "Variation and collection presentation",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Room-scene imagery and thumbnail legibility",
      "Dimension and material clarity",
      "Delivery promise and fulfilment presentation",
    ],
  },
  {
    title: "Trust",
    items: [
      "Reviews, ratings and photo reviews",
      "Brand presentation and warranty information",
      "Assembly and care assurances",
    ],
  },
  {
    title: "Delivery",
    items: [
      "Dispatch speed and lead-time reliability",
      "CastleGate placement for faster promised delivery",
      "Damage and return cause reduction",
    ],
  },
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Peak event",
  "Post-campaign",
];

const campaignCards: OpsCard[] = [
  {
    icon: "fa-solid fa-calendar-days",
    title: "Home Calendar",
    items: [
      "Way Day, Black Friday and seasonal event planning per market",
      "Category and room-refresh event participation",
      "Stock and cash-flow planning against forecast peak volume",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Event participation with modelled wholesale pricing",
      "Seller-funded discounts and bundle construction",
      "Price-competitiveness monitoring during events",
    ],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Sponsored budget scaling for peak windows",
      "Campaign and category placement where available",
      "Storefront and campaign asset refresh",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution after discount, freight, fulfilment and damage",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next event cycle",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Account health, product data, imagery, search visibility, advertising, campaign history and fulfilment economics, per market. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword and filter research, competitor and price-position analysis, plus a contribution model with freight, fulfilment and damage in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan per market built around Way Day and the home calendar, with named owners, target metrics and stock positioning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Fix product data, rebuild imagery and packaging, and protect supplier performance before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Sponsored Products structured and paced to the calendar, scaled hard into peak events and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Delivery, damage and contribution monitored weekly, then scaling — more products, CastleGate placement, or additional markets.",
  },
];

const fitRows = [
  {
    goal: "Launch on Wayfair",
    fit: "Supplier setup, catalogue creation, fulfilment configuration and a per-market launch plan.",
  },
  {
    goal: "Fix invisible products",
    fit: "Catalogue management — data completion, imagery rebuilds and quality work.",
  },
  {
    goal: "Improve product visibility",
    fit: "Wayfair search optimization — keyword, attribute and content quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus sponsored products plus event participation, in that order.",
  },
  {
    goal: "Win Way Day",
    fit: "Campaign management — Way Day planning, pricing, stock positioning and assets.",
  },
  {
    goal: "Cut damage and returns",
    fit: "Operations work — packaging, carrier and expectation-setting improvements.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Sponsored restructure — targeting, budgets and calendar-aware pacing.",
  },
  {
    goal: "Expand across markets",
    fit: "Multi-market strategy across North America and Europe on one catalogue plan.",
  },
];

const whyUs: OpsCard[] = [
  {
    icon: "fa-solid fa-store",
    title: "Marketplace-Focused Expertise",
    items: [
    ],
  },
  {
    icon: "fa-solid fa-couch",
    title: "Home-Category Native",
    items: [
    ],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Fulfilment Modelled, Not Assumed",
    items: [
    ],
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "We Protect Supplier Performance",
    items: [
    ],
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Home Calendar Discipline",
    items: [
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Data-Driven Optimization",
    items: [
    ],
  },
  {
    icon: "fa-solid fa-file-invoice",
    title: "Transparent Reporting",
    items: [
    ],
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Multi-Marketplace Capability",
    items: [
    ],
  },
];

const whyUsBodies = [
  "Wayfair behaves differently from general marketplaces, and we work to how it actually ranks and sells home products.",
  "Dimensions, materials, room imagery and assembly information treated as selling assets, not admin.",
  "CastleGate versus dropship decided on freight, speed and damage maths, product by product.",
  "Scorecard, lead times and damage rates monitored and defended weekly.",
  "Way Day and Black Friday planned well ahead rather than reactively.",
  "Search terms, product data quality and product-level conversion drive decisions.",
  "Contribution after freight, fulfilment, advertising and damage, per market — less flattering, more useful.",
  "Wayfair alongside Amazon, your own store and other home channels, on one catalogue strategy.",
];

type CaseStudy = {
  name: string;
  href?: string;
  sub: string;
  img: string;
  alt: string;
  gallery: string;
  challenge: string;
  services: string;
  strategy: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    name: "Hartwell Living",
    sub: "Wayfair US — upholstered furniture",
    img: "/images/fur-insight-retention.webp",
    alt: "A furnished living room with a television",
    gallery: "Hartwell room-scene imagery",
    challenge: "Products listed with incomplete dimensions and white-background imagery only, sitting low in search despite competitive wholesale pricing.",
    services: "Catalogue management, account management and content.",
    strategy: "Complete product data, shoot room scenes and dimension graphics, then position best sellers in CastleGate.",
    result: "Visibility and conversion up across the core range, with campaign revenue up strongly at the next Way Day.",
    metrics: [
      { value: "+34%", label: "Way Day revenue" },
      { value: "+21%", label: "Conversion" },
      { value: "-19%", label: "Damage rate" },
    ],
  },
  {
    name: "Lumen & Oak",
    sub: "Wayfair Canada — lighting",
    img: "/images/noon-case-aurelia.webp",
    alt: "A cluster of lit lanterns",
    gallery: "Lumen & Oak specification graphics",
    challenge: "Damage claims rising because packaging and scale information had not kept up with the range.",
    services: "Conversion optimization, catalogue management and operations.",
    strategy: "Rebuild specification graphics, upgrade packaging for fragile lines, and tighten dispatch and claim handling.",
    result: "Damage rate down, supplier performance recovered, and margin per order improved on the same range.",
    metrics: [
      { value: "-24%", label: "Damage claims" },
      { value: "+15%", label: "Margin/order" },
      { value: "Faster", label: "Lead times" },
    ],
  },
  {
    name: "Kitchenary Home",
    sub: "Wayfair UK — kitchen & dining",
    img: "/images/ebay-case-kitchenary.webp",
    alt: "Steel cooking pots on a serving tray",
    gallery: "Kitchenary campaign creative",
    challenge: "Sponsored spend running a flat budget all year, so Way Day was under-funded and quiet weeks over-funded.",
    services: "Sponsored Products, campaign management and analytics.",
    strategy: "Make the budget breathe with the home calendar and restructure campaigns by margin band.",
    result: "Advertising return up on similar annual spend, with most of it now deployed inside peak windows.",
    metrics: [
      { value: "3.4x", label: "Sponsored ROAS" },
      { value: "62%", label: "Spend in peaks" },
      { value: "+28%", label: "Ad revenue" },
    ],
  },
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list check-list-blue">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function CardHead({ icon, title, href }: { icon: string; title: string; href?: string }) {
  return (
    <div className="way-card-head">
      <span className="way-tile way-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="way-list-card">
      <div className="way-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function WayfairSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero way-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Wayfair Seller Management</Pill>
              <h1>Wayfair Seller Management for Furniture & Home Brands</h1>
              <p className="lead">Supplier operations, product data and imagery, CastleGate and dropship strategy, sponsored products and Way Day planning — managed as one channel across Wayfair's home markets.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row way-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Wayfair audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="way-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A modern living room furnished around a large window"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="way-hero-stats">
                {heroStats.map((s) => (
                  <div className="way-hero-stat" key={s.label}>
                    <span className="way-hero-stat-icon">
                      <i className={s.icon} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>{s.value}</strong>
                      <span>{s.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Problem */}
      <section className="section way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Wayfair seller challenges we solve</h2>
            <p className="lead">Wayfair rewards complete product data, strong room imagery and reliable delivery of bulky goods. Most struggling suppliers are stuck on one of those three before advertising is even relevant.</p>
          </div>
          <div className="way-prob-grid">
            {problems.map((p) => (
              <article className="way-prob-card" key={p.title}>
                <span className="way-tile way-tile-orange way-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Wayfair services</h2>
            <p className="lead">Eight services covering the whole supplier account. On Wayfair, product data and delivery performance gate everything else, so that is where the work starts.</p>
          </div>
          <div className="way-services-grid">
            {services.map((s) => (
              <article className="way-service-card" key={s.num}>
                <p className="way-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="way-closing">Selling home products on Amazon too? Many of our clients do. See <Link href="/amazon-agency/">Amazon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Supplier account &amp; store management</h2>
            <p className="lead">The weekly operational work, per market. Product data quality and fulfilment performance are the two things that most often hold a supplier back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="way-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Wayfair.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because nothing ranks or converts until dimensions, materials and imagery are complete and accurate.</p>
          </div>
          <div className="way-ops-grid">
            {catalogCards.map((c) => (
              <article className="way-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="way-closing">On the last few home accounts we took on, a large share of products had incomplete dimensions and materials. Completing them is usually free visibility — and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Wayfair search &amp; organic visibility</h2>
            <p className="lead">Wayfair search weighs relevance, product data quality, imagery, price position, delivery promise and supplier performance. Keywords alone address one of six.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="way-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Wayfair advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with the home calendar. A flat annual budget under-funds Way Day and Black Friday and over-funds the weeks that do not matter.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="way-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Room-led by default, and campaign-heavy around Way Day. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="way-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="way-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="way-bullets-card">
            <div className="way-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="way-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section way-page way-navy">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Wayfair the room imagery, dimensions and delivery promise do most of the selling.</p>
          </div>
          <div className="way-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="way-journey-item">
                <h4 className="way-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right way-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="way-conv-grid">
            {conversionCards.map((c) => (
              <article className="way-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list way-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="way-closing way-closing-navy">A weak delivery promise quietly caps conversion no matter how good the imagery is. Fixing fulfilment and packaging is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Supplier operations &amp; performance</h2>
            <p className="lead">The monitoring layer. Supplier performance, lead times and damage rates affect placement and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; home peaks</h2>
            <p className="lead">The home retail calendar is concentrated around Way Day, Black Friday and seasonal moving and refresh moments. Planning starts months before each one, because stock positioning cannot be rushed.</p>
          </div>
          <div className="way-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="way-timeline-item">
                <h4 className="way-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right way-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="way-ops-grid">
            {campaignCards.map((c) => (
              <article className="way-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="way-closing">Peak events in home retail are won on stock positioning and packaging preparation, not on last-minute discounts. Planning them as normal sale weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Wayfair growth process</h2>
            <p className="lead">Six steps. Product data and delivery performance sit at the front, because nothing else can start until the products are complete, well pictured and reliably deliverable.</p>
          </div>
          <div className="way-steps-grid">
            {steps.map((s) => (
              <article className="way-step-card" key={s.num}>
                <p className="way-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="way-closing">Advertising products with incomplete dimensions and slow lead times is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Wayfair services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most suppliers need two of these, not eight.</p>
          </div>
          <div className="way-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`way-compare-row${i % 2 === 1 ? " way-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Wayfair</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="way-why-grid">
            {whyUs.map((w, i) => (
              <article className="way-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Wayfair results &amp; case studies</h2>
            <p className="lead">Three suppliers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="way-case-grid">
            {cases.map((c) => (
              <article className="way-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="way-case-sub">{c.sub}</p>
                <Image
                  className="way-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="way-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="way-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="way-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="way-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="way-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="way-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="way-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row way-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section way-page">
        <div className="container">
          <div className="way-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Wayfair FAQs</h2>
            <p className="lead">Eight questions that come up in most Wayfair conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section way-page final-cta-blue way-cta">
        <div className="container">
          <h2>Find out what your Wayfair range is actually capable of</h2>
          <p className="lead">Book a Wayfair audit. We will review account health, product data, imagery, advertising, campaign history and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row way-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Wayfair audit
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
