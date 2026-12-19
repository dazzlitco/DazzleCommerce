import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Temu Seller Management Agency | US, Europe & Global",
  description:
    "Temu seller management for fully-managed, semi-managed and local-to-local selling: product selection, pricing, listings, fulfilment operations, promotions and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/temu-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/temu-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Temu Seller Management Agency | US, Europe & Global",
    description:
      "Temu seller management for fully-managed, semi-managed and local-to-local selling: product selection, pricing, listings, fulfilment operations, promotions and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Temu Seller Management Agency | US, Europe & Global",
    description:
      "Temu seller management for fully-managed, semi-managed and local-to-local selling: product selection, pricing, listings, fulfilment operations, promotions and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "What is the difference between fully-managed and semi-managed on Temu?",
    a: "Under the fully-managed model you supply products and Temu handles pricing presentation, marketing, logistics and customer service, which suits manufacturers and high-volume ranges. Under semi-managed, you hold stock in the destination market, set your prices and fulfil orders locally. Which fits depends on your margins, stock position and how much control you need, so we model both before recommending.",
  },
  {
    q: "What does local-to-local selling mean?",
    a: "It means stock is held in the buyer's own market and dispatched domestically, rather than shipped cross-border per order. Delivery is faster, returns are simpler and the offer usually converts better — but it requires local inventory, warehousing and compliance to be set up properly.",
  },
  {
    q: "Who sets the price on Temu?",
    a: "It depends on the model. In fully-managed selling, Temu has a strong hand in the consumer price and sellers compete on supply price. In semi-managed and local selling, you set prices and compete on the shelf like other marketplaces. Either way, pricing has to be built from a contribution model, not copied from another channel.",
  },
  {
    q: "How do Temu fees and costs work?",
    a: "Costs vary by model, category and market, and can include commissions, fulfilment or shipping charges and promotional contributions. Rather than quote a headline figure, we build a per-product contribution model so you know which SKUs actually make money before scaling them.",
  },
  {
    q: "Why are our products not getting traffic?",
    a: "Usually product-market fit on price, weak main images, incomplete attributes, poor early ratings, or stock and dispatch performance limiting exposure. Temu is heavily merchandising- and algorithm-driven, so we diagnose which lever is binding before adding more products.",
  },
  {
    q: "Do we need local stock to sell on Temu?",
    a: "Not under the fully-managed model, where products are supplied into Temu's operation. For semi-managed and local-to-local selling, yes — local inventory is the point of the model, and it is what earns the faster delivery promise.",
  },
  {
    q: "Can you manage Temu alongside Amazon and our own store?",
    a: "Yes. Assortment and pricing need planning together so channels do not undercut each other, with each platform's model respected. See our Amazon and platforms pages for the wider picture.",
  },
  {
    q: "Who owns the Temu seller account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you.",
  },
];

const heroStats = [
  {
    icon: "fa-solid fa-sack-dollar",
    value: "+44%",
    label: "Promotional revenue",
  },
  {
    icon: "fa-solid fa-warehouse",
    value: "Local",
    label: "Stock positioned",
  },
  {
    icon: "fa-solid fa-chart-line",
    value: "2.9x",
    label: "Promo return",
  },
  {
    icon: "fa-solid fa-star",
    value: "4.7",
    label: "Product rating",
  },
];

const heroChecks = [
  "Fully-managed, semi-managed and local-to-local models compared on real contribution",
  "Assortment and pricing built for Temu's value-driven shopper, not copied from other channels",
  "Local stock, dispatch and returns run to the service levels the algorithm rewards",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-scale-balanced",
    title: "Wrong selling model chosen",
    body: "Fully-managed adopted by a brand that needed price control, or semi-managed attempted without local stock to support it.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing copied from other channels",
    body: "Prices lifted from Amazon or a web store into a value-led marketplace where they simply do not convert.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No contribution model",
    body: "Supply price, commissions, shipping, promotions and returns never combined, so volume grows while margin shrinks.",
  },
  {
    icon: "fa-solid fa-image",
    title: "Main images that do not stop the scroll",
    body: "Plain packshots in a feed where the first image decides whether a product is ever seen.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete attributes",
    body: "Sizes, materials and specifications left vague, driving returns and suppressing search matching.",
  },
  {
    icon: "fa-solid fa-warehouse",
    title: "Stock in the wrong place",
    body: "Cross-border dispatch times competing against local-to-local offers with far faster delivery promises.",
  },
  {
    icon: "fa-solid fa-truck",
    title: "Dispatch performance slipping",
    body: "Slow handover and cancellations pulling down exposure and programme eligibility.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "Early ratings unmanaged",
    body: "A handful of poor early reviews, often from expectation gaps, capping a product before it starts.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Promotions entered blindly",
    body: "Discount events joined without modelling the funded price, so peak volume arrives at a loss.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Assortment too broad, too shallow",
    body: "Hundreds of listings with no depth, testing or winners, instead of a focused range that can scale.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Returns treated as a cost of entry",
    body: "Return reasons never analysed, so sizing and quality issues repeat across every restock.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person handling Temu alongside another job, so price, stock and service issues get noticed too late.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Temu Account Management",
    href: "/ecommerce-management/",
    body: "Seller centre operations, model configuration and the weekly rhythm that keeps the store healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Assortment & Listing Management",
    body: "Product selection, listing creation, attributes, variations and catalog hygiene.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Temu Search & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword, attribute and merchandising research for how Temu surfaces products.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Temu Advertising & Promotion",
    href: "/ecommerce-ppc/",
    body: "Promotional mechanics, campaign participation and paid visibility where available.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Event Management",
    body: "Sale event planning, pricing, stock cover and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Scroll-stopping main images, specification graphics, lifestyle imagery and video.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Price presentation, ratings, delivery promise and listing quality.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Per-product contribution analysis, model selection and market expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Category and price-band research for Temu shoppers",
      "Competitor listing and offer analysis",
      "Assortment selection against margin and demand",
],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around shopper search terms",
      "Specifications and sizing completed in full",
      "Attributes completed to category requirement",
      "Descriptions that set accurate expectations",
],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Listing creation and quality management",
      "Category placement and variation structure",
      "Compliance and documentation checks",
      "Image compliance with platform guidelines",
],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Exposure and click-through tracking by product",
      "Conversion rate by product and traffic source",
      "Rating and review monitoring",
      "Continuous testing on a documented cycle",
],
  },
];

const operationsLists: string[][] = [
  [
    "Seller centre account management — users, settings and notifications",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing, offers and competitor position monitoring",
],
  [
    "Assortment management — testing, winners and range pruning",
    "Operational monitoring — out-of-stock, paused and restricted listings",
    "Inventory coordination across local and cross-border stock",
],
  [
    "Fulfilment management for semi-managed and local-to-local orders",
    "Performance reporting on sales, promotions, service levels and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
],
];

const organicLists: string[][] = [
  [
    "Keyword research from shopper search behaviour on Temu",
    "Title optimization for relevance and mobile truncation",
    "Attribute completeness, which feeds search matching and filtering",
],
  [
    "Category placement and variation structure",
    "Content quality — main image, specifications and description depth",
    "Price-band positioning within the category",
],
  [
    "Rating, sales history and service levels as visibility factors",
    "Delivery promise effects on placement, especially local stock",
    "Competitor visibility tracking by keyword and category",
],
];

const paidLists: string[][] = [
  [
    "Promotional mechanics planned against contribution, not headline discount",
    "Campaign and sale-event participation with modelled pricing",
    "Paid visibility structure where the market and model support it",
],
  [
    "Budget and discount pacing built around major sale events",
    "Product-level promotion testing with clear stop rules",
    "Offer funding split understood before committing volume",
],
  [
    "Promotion interaction with organic placement modelled together",
    "Market-level budget split across countries",
    "Performance measured against contribution after all costs",
],
];

const healthLists: string[][] = [
  [
    "Service-level and performance metric monitoring against thresholds",
    "Listing status — paused, restricted and compliance-flagged items",
    "Dispatch time and carrier handover performance",
],
  [
    "Cancellation, return and refund tracking with cause analysis",
    "Inventory and availability monitoring, including local stock cover",
    "Pricing and offer monitoring across competing sellers",
],
  [
    "Product compliance, safety and documentation maintenance",
    "Local tax, customs and regulatory awareness per market",
    "Operational reporting with an exception list rather than a data dump",
],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/shopee-tile-main.webp",
    alt: "A product styling set with studio lighting",
    title: "Main product image",
  },
  {
    img: "/images/shopee-tile-spec.webp",
    alt: "A designer working with a drawing tablet and colour swatches",
    title: "Specification graphics",
  },
  {
    img: "/images/shopee-tile-campaign.webp",
    alt: "An artist working on a digital tablet in a studio",
    title: "Campaign creative",
  },
  {
    img: "/images/shopee-tile-lifestyle.webp",
    alt: "Skincare products arranged on a wooden table",
    title: "Lifestyle images",
  },
  {
    img: "/images/shopee-tile-variation.webp",
    alt: "A circle of colour samples arranged on a table",
    title: "Variation & colour",
  },
  {
    img: "/images/shopee-tile-promo.webp",
    alt: "Working on a laptop beside a cup of coffee",
    title: "Promotion graphics",
  },
  {
    img: "/images/shopee-tile-decoration.webp",
    alt: "Design books open beside a tablet and stylus",
    title: "Store decoration",
  },
  {
    img: "/images/shopee-tile-live.webp",
    alt: "A group presenting in front of a camera",
    title: "Video & live content",
  },
];

const creativeLists: string[][] = [
  [
    "Main images built to stop the scroll in a value-led feed",
    "Specification and sizing graphics that reduce returns",
    "Lifestyle imagery establishing context, scale and use case",
    "Variation imagery that makes options obvious at a glance",
],
  [
    "Promotion and sale-event creative produced ahead of deadlines",
    "Store decoration maintained across campaign windows",
    "Short product video demonstrating function quickly",
    "Creative tested by click-through, not by opinion",
],
];

const journeyLabels = [
  "Feed exposure",
  "Listing",
  "Order placed",
  "Delivered fast",
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price-band competitiveness within the category",
      "Titles and attributes aligned to buying intent",
      "Variation and bundle presentation",
],
  },
  {
    title: "Presentation",
    items: [
      "Main image impact and thumbnail legibility",
      "Specification clarity and expectation setting",
      "Delivery promise presentation, especially local stock",
],
  },
  {
    title: "Trust",
    items: [
      "Product ratings and review quality",
      "Seller service levels and dispatch reliability",
      "Compliance and safety presentation where relevant",
],
  },
  {
    title: "Value",
    items: [
      "Offer and promotion framing",
      "Bundle and multi-buy construction",
      "Price anchoring that stays honest and compliant",
],
  },
];

const campaignTimeline = [
  "Select",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Sale event",
  "Post-campaign",
];

const campaignCards: OpsCard[] = [
  {
    icon: "fa-solid fa-calendar-days",
    title: "Event Calendar",
    items: [
      "Major sale event planning per market",
      "Category and seasonal promotion participation",
      "Stock and cash-flow planning against forecast peak volume",
],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Discount and coupon participation with modelled pricing",
      "Funded-price and contribution checks before committing",
      "Price-competitiveness monitoring during events",
],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Promotional visibility scaling for peak windows",
      "Category and campaign placement where available",
      "Storefront and campaign asset refresh",
],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution analysis after discount, fees, shipping and returns",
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
    body: "Model fit, assortment, pricing, listing quality, service levels, promotions and return economics. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Category and price-band research, competitor analysis, plus a contribution model per product and per selling model.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan covering model choice, assortment, local stock and the event calendar, with named owners and target metrics.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Fix listings, imagery and attributes, and position stock before pushing for volume.",
  },
  {
    num: "05",
    title: "Promote & Grow",
    body: "Promotions and campaigns structured around contribution, scaled into sale events and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Service levels, ratings and contribution monitored weekly, then scaling — winning SKUs, local stock, or additional markets.",
  },
];

const fitRows = [
  {
    goal: "Launch on Temu",
    fit: "Model selection, account setup, assortment planning and a launch plan per market.",
  },
  {
    goal: "Choose the right model",
    fit: "Fully-managed versus semi-managed versus local-to-local, modelled on contribution and control.",
  },
  {
    goal: "Improve product visibility",
    fit: "Search and merchandising work — titles, attributes, imagery and price-band positioning.",
  },
  {
    goal: "Increase sales",
    fit: "Assortment focus plus listing optimization plus promotions, in that order.",
  },
  {
    goal: "Win the sale events",
    fit: "Campaign management — event selection, pricing, stock and assets.",
  },
  {
    goal: "Move to local stock",
    fit: "Local-to-local transition — warehousing, dispatch, returns and service levels.",
  },
  {
    goal: "Improve promotion efficiency",
    fit: "Promotion restructure — funded pricing, testing and contribution-based stop rules.",
  },
  {
    goal: "Expand across markets",
    fit: "Multi-market strategy on one assortment, pricing and stock plan.",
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
    icon: "fa-solid fa-scale-balanced",
    title: "Model Choice Modelled First",
    items: [
],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing Built for Temu",
    items: [
],
  },
  {
    icon: "fa-solid fa-warehouse",
    title: "Local Stock Done Properly",
    items: [
],
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Event Calendar Discipline",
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
  "Temu behaves differently from traditional marketplaces, and we work to how it actually merchandises and sells.",
  "Fully-managed, semi-managed and local-to-local compared on margin and control before you commit stock.",
  "Assortment and price bands built for a value-driven shopper rather than copied from other channels.",
  "Local inventory, dispatch and returns run to the service levels that earn exposure.",
  "Sale events planned with stock and funded pricing agreed in advance, not joined blindly.",
  "Click-through, conversion and product-level contribution drive decisions rather than volume alone.",
  "Contribution after fees, shipping, promotions and returns, per product — less flattering, more useful.",
  "Temu alongside Amazon, your own store and other marketplaces, on one assortment strategy.",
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
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "Temu US — kitchenware, semi-managed",
    img: "/images/shopee-case-kitchenary.webp",
    alt: "A frying pan on a hob",
    gallery: "Kitchenary listing imagery",
    challenge: "A broad range shipped cross-border, losing on delivery promise and price against local offers.",
    services: "Model transition, account management and content.",
    strategy: "Focus the assortment on proven lines, move stock local, and rebuild main images and specifications.",
    result: "Conversion and ratings up on the focused range, with promotional revenue growing at sale events.",
    metrics: [
      { value: "+44%", label: "Promo revenue" },
      { value: "+26%", label: "Conversion" },
      { value: "4.7", label: "Product rating" },
    ],
  },
  {
    name: "Nutriblend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Temu Europe — supplements, local-to-local",
    img: "/images/shopee-case-nutriblend.webp",
    alt: "A supplement container photographed with water splashes",
    gallery: "Nutriblend listing graphics",
    challenge: "Returns driven by vague sizing and usage information, with early ratings capping exposure.",
    services: "Conversion optimization, listing management and operations.",
    strategy: "Rebuild specifications and imagery to set accurate expectations, then manage reviews and dispatch tightly.",
    result: "Return rate down, ratings recovered, and margin per order improved on the same products.",
    metrics: [
      { value: "-19%", label: "Return rate" },
      { value: "+14%", label: "Margin/order" },
      { value: "4.6", label: "Product rating" },
    ],
  },
  {
    name: "Aurelia Studio",
    sub: "Temu US & Europe — apparel",
    img: "/images/shopee-case-aurelia.webp",
    alt: "A model photographed in a dress",
    gallery: "Aurelia campaign creative",
    challenge: "Every sale event joined at whatever discount was offered, so peak volume arrived at a loss.",
    services: "Promotion management, campaign planning and analytics.",
    strategy: "Model funded pricing per product, set contribution-based stop rules, and concentrate on winning lines.",
    result: "Promotional return up on lower discount depth, with most volume now inside profitable events.",
    metrics: [
      { value: "2.9x", label: "Promo return" },
      { value: "58%", label: "Spend in events" },
      { value: "+31%", label: "Promo revenue" },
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
    <div className="tmu-card-head">
      <span className="tmu-tile tmu-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tmu-list-card">
      <div className="tmu-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TemuSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tmu-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Temu Seller Management</Pill>
              <h1>Temu Seller Management for Local and Cross-Border Selling</h1>
              <p className="lead">Fully-managed, semi-managed and local-to-local selling, assortment and pricing, listing quality, promotions and fulfilment operations — managed as one channel.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tmu-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Temu audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tmu-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/marketplace-management-marketing-hero.webp"
                  alt="Aerial view of colourful shipping containers at a busy port"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tmu-hero-stats">
                {heroStats.map((s) => (
                  <div className="tmu-hero-stat" key={s.label}>
                    <span className="tmu-hero-stat-icon">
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
      <section className="section tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Temu seller challenges we solve</h2>
            <p className="lead">Temu rewards sharp pricing, strong main images and fast, reliable delivery. Most struggling sellers are stuck on one of those three before promotions are even relevant.</p>
          </div>
          <div className="tmu-prob-grid">
            {problems.map((p) => (
              <article className="tmu-prob-card" key={p.title}>
                <span className="tmu-tile tmu-tile-orange tmu-tile-lg">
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
      <section className="section section-soft tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Temu services</h2>
            <p className="lead">Eight services covering the whole store. On Temu, model choice and assortment gate everything else, so that is where the work starts.</p>
          </div>
          <div className="tmu-services-grid">
            {services.map((s) => (
              <article className="tmu-service-card" key={s.num}>
                <p className="tmu-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tmu-closing">Selling on Amazon too? Most of our clients do. See <Link href="/amazon-agency/">Amazon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Stock position and dispatch performance are the two things that most often hold a store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tmu-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Temu.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work starts with assortment: the right products, at the right price band, with complete attributes and imagery that earns the click.</p>
          </div>
          <div className="tmu-ops-grid">
            {catalogCards.map((c) => (
              <article className="tmu-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tmu-closing">On the last few Temu accounts we took on, the range was too broad and too shallow. Focusing it is usually the fastest route to traction.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Temu search &amp; organic visibility</h2>
            <p className="lead">Temu surfaces products on relevance, price competitiveness, ratings, sales history and delivery promise. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tmu-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Temu advertising &amp; paid growth</h2>
            <p className="lead">Promotional spend should breathe with the event calendar and answer to contribution. Discounting everything, all the time, is how volume grows while margin disappears.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tmu-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Built for a fast-scrolling, value-led feed. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="tmu-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tmu-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tmu-bullets-card">
            <div className="tmu-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tmu-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tmu-page tmu-navy">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — price, image, rating and delivery promise do most of the selling.</p>
          </div>
          <div className="tmu-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tmu-journey-item">
                <h4 className="tmu-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right tmu-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tmu-conv-grid">
            {conversionCards.map((c) => (
              <article className="tmu-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tmu-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tmu-closing tmu-closing-navy">On Temu a slow delivery promise quietly caps conversion no matter how sharp the price is. Local stock is often worth more than a deeper discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Service levels and dispatch performance affect exposure and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; sale events</h2>
            <p className="lead">Temu's calendar is built around frequent sale events and category promotions. The winners plan stock and funded pricing ahead; everyone else discounts reactively.</p>
          </div>
          <div className="tmu-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tmu-timeline-item">
                <h4 className="tmu-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right tmu-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tmu-ops-grid">
            {campaignCards.map((c) => (
              <article className="tmu-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tmu-closing">Sale events are won on stock and funded-pricing preparation, not on joining every promotion offered. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Temu growth process</h2>
            <p className="lead">Six steps. Model choice and assortment sit at the front, because nothing else can start until the economics work product by product.</p>
          </div>
          <div className="tmu-steps-grid">
            {steps.map((s) => (
              <article className="tmu-step-card" key={s.num}>
                <p className="tmu-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tmu-closing">Promoting products whose contribution has never been modelled is the most common wasted spend on this platform. The economics come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Temu services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="tmu-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`tmu-compare-row${i % 2 === 1 ? " tmu-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Temu</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tmu-why-grid">
            {whyUs.map((w, i) => (
              <article className="tmu-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Temu results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="tmu-case-grid">
            {cases.map((c) => (
              <article className="tmu-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="tmu-case-sub">{c.sub}</p>
                <Image
                  className="tmu-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="tmu-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tmu-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tmu-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tmu-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tmu-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tmu-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tmu-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tmu-case-btns">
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
      <section className="section tmu-page">
        <div className="container">
          <div className="tmu-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Temu FAQs</h2>
            <p className="lead">Eight questions that come up in most Temu conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tmu-page final-cta-blue tmu-cta">
        <div className="container">
          <h2>Find out what your Temu store is actually capable of</h2>
          <p className="lead">Book a Temu audit. We will review model fit, assortment, pricing, listing quality, promotions, service levels and return economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tmu-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Temu audit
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
