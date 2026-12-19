import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "DHgate Agency | Seller & Wholesale Store Management",
  description:
    "DHgate agency: seller account management, wholesale catalog and tier pricing, search visibility, sponsored ads, inquiry handling and cross-border growth.",
  alternates: { canonical: "https://dazzlecommerce.com/dhgate-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/dhgate-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "DHgate Agency | Seller & Wholesale Store Management",
    description:
      "DHgate agency: seller account management, wholesale catalog and tier pricing, search visibility, sponsored ads, inquiry handling and cross-border growth.",
    modifiedTime: "2026-09-04T08:36:44-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "DHgate Agency | Seller & Wholesale Store Management",
    description:
      "DHgate agency: seller account management, wholesale catalog and tier pricing, search visibility, sponsored ads, inquiry handling and cross-border growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How is DHgate different from Alibaba.com and AliExpress?",
    a: "It sits between them. Alibaba.com is bulk B2B built around inquiries, quotations and container-scale orders. AliExpress is retail, one unit at a time, to consumers. DHgate is small-lot wholesale — buyers who are reselling, but who order in tens and hundreds rather than thousands. That middle position is why the pricing ladder matters so much: the listing has to serve someone testing with five units and someone reordering three hundred, without giving away the margin on either.",
  },
  {
    q: "What lot size should we set?",
    a: "Lower than most sellers instinctively want. A high minimum feels like it protects margin, but on DHgate it mostly filters out the buyers who would have become repeat volume accounts. The pattern we see repeatedly is a small entry tier that loses nothing, followed by breaks that genuinely reward larger orders. We model it per product line rather than setting one number across the catalog.",
  },
  {
    q: "Our dispute rate is high. What actually fixes it?",
    a: "Listing accuracy, nine times out of ten. Most disputes trace back to something the buyer could not find before ordering — a dimension, a voltage, a material, a compatibility detail, a realistic delivery window. We audit disputes by reason, fix the listings that generate them, and then staff case response inside the required window. Operations changes come third, not first.",
  },
  {
    q: "Does seller level really affect sales?",
    a: "Yes, and more than the badge suggests. Seller level, rating, dispute rate and shipping performance all feed into how much visibility your listings get. A suppressed account paying for sponsored placement is buying clicks into a throttled position, which is the most expensive way to trade here. We fix health before we increase spend.",
  },
  {
    q: "Should we run a dropshipper programme?",
    a: "Usually yes, if your packaging and turnaround can support it. Dropshippers look small and awkward individually, but they cost almost nothing to acquire once the listing exists, and a meaningful share grow into steady repeat accounts. It works best as a defined programme with its own packaging standards and turnaround commitment rather than as an exception you tolerate.",
  },
  {
    q: "How do you handle shipping across so many countries?",
    a: "By choosing the method per corridor rather than globally. Shipping cost and transit time vary enormously by lane and weight band, and the delivery window you promise sets your dispute risk. We model landed cost including shipping, payment fees and duty treatment, then set the promise conservatively enough that it holds.",
  },
  {
    q: "Can you manage DHgate alongside AliExpress?",
    a: (
      <>
        Yes, and many sellers run both. The catalogs, pricing and creative
        benefit from being planned together, with the differences respected
        rather than flattened — AliExpress buyers are consumers, DHgate buyers
        are reselling, and the same listing rarely serves both well. See{" "}
        <Link href="/aliexpress-seller-management/">AliExpress</Link> or{" "}
        <Link href="/platforms/">all platforms we support</Link>.
      </>
    ),
  },
  {
    q: "Who owns the DHgate account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — storefront, listings, creative, campaigns, documentation — stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-file-signature", value: "+2.8x", label: "Qualified inquiries" },
  { icon: "fa-solid fa-store", value: "4.8", label: "Seller rating" },
  { icon: "fa-solid fa-boxes-stacked", value: "-43%", label: "Dispute rate" },
  { icon: "fa-solid fa-box", value: "3.3x", label: "Ad-sourced orders" },
];

const heroChecks = [
  "Priced for small-lot buyers and dropshippers without giving away bulk margin",
  "Seller level and dispute rate managed weekly, because they gate exposure",
  "Measured on contribution after commission, shipping and chargebacks",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-scale-unbalanced",
    title: "Priced as pure bulk",
    body: "Bulk-only pricing on a marketplace where most buyers start at one to ten units and grow from there.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "Slow buyer response",
    body: "Buyers messaging several sellers at once and ordering from whoever answers first with real information.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "Seller level drifting down",
    body: "Rating, dispute rate and shipping performance sliding, quietly restricting exposure across the whole store.",
  },
  {
    icon: "fa-solid fa-scale-balanced",
    title: "Disputes lost by default",
    body: "Buyer protection cases unanswered inside the window, so refunds and rating damage both land.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete listing attributes",
    body: "Required fields left blank, so products never appear in the filtered browsing buyers rely on.",
  },
  {
    icon: "fa-solid fa-truck-plane",
    title: "Wrong shipping method per lane",
    body: "One shipping option applied globally, so delivery times collapse in the longest corridors.",
  },
  {
    icon: "fa-solid fa-magnifying-glass-minus",
    title: "Invisible in DHgate search",
    body: "Keyword coverage built from your product naming rather than how cross-border resellers search.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Advertising run without structure",
    body: "One campaign carrying the whole catalog, so nothing can be judged, paused or scaled on its own numbers.",
  },
  {
    icon: "fa-solid fa-copyright",
    title: "Compliance risk ignored",
    body: "Branded or restricted items listed without checking policy, then removed along with the store rating.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "No dropshipper programme",
    body: "The reseller buyers who become repeat volume treated as a nuisance rather than a segment.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Commission, shipping, disputes and refunds sitting outside the reporting entirely.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person covering several marketplaces, so rating drift and stock issues are found too late.",
  },
];

type ServiceCard = {
  num: string;
  icon: string;
  title: string;
  href?: string;
  body: string;
};

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Seller Account Management",
    href: "/ecommerce-management/",
    body: "Day-to-day account operations, storefront upkeep, seller level and the weekly rhythm behind them.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Wholesale Catalog Management",
    body: "Product creation, attributes, variations, lot sizes and tier pricing across the full range.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "DHgate Search Visibility",
    href: "/ecommerce-seo/",
    body: "Keyword research from cross-border reseller behaviour, plus listing and attribute optimization.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Sponsored Advertising",
    href: "/ecommerce-ppc/",
    body: "Paid placement structured by product line, margin band and the buyer types you can serve.",
  },
  {
    num: "05",
    icon: "fa-solid fa-comments-dollar",
    title: "Inquiry & Order Management",
    body: "Buyer messaging coverage, quotation handling, dispute response and follow-up cadence.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Product Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Listing imagery, specification graphics, scale references and storefront creative.",
  },
  {
    num: "07",
    icon: "fa-solid fa-truck-fast",
    title: "Fulfilment & Shipping Strategy",
    body: "Shipping method selection per corridor, delivery promises and the cost model behind them.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Contribution modelling after commission, shipping and disputes, plus scaling strategy.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Buyer Research",
    items: [
      "Keyword research from cross-border reseller behaviour",
      "Competitor seller and price-ladder benchmarking",
      "Category and attribute requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built to how resellers search, within character limits",
      "Full specification tables and material detail",
      "Variation and option structure that does not confuse the lot size",
      "Compliance and category restriction checks before listing",
    ],
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Commercial Structure",
    items: [
      "Lot sizes set so small buyers can start and large ones get rewarded",
      "Tier pricing that moves order sizes up rather than protecting the floor",
      "Shipping cost built into the pricing decision, not bolted on after",
      "Sample and trial-order policy designed to open accounts",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Information completeness tracked product by product",
      "Search visibility by keyword and product line",
      "Conversion and inquiry rate by product and buyer type",
      "Continuous updates on a documented cycle",
    ],
  },
];

const profileLists: string[][] = [
  [
    "Seller account management — users, settings, notifications and policy standing",
    "Seller level and rating maintained as commercial metrics rather than vanity ones",
    "Storefront layout, product grouping and featured product selection",
  ],
  [
    "Company and capability content written for a reseller audience",
    "Certifications and compliance documentation where the category requires them",
    "Trade capability detail — lot sizes, lead times, sample policy and terms",
  ],
  [
    "Promotion and coupon configuration across the storefront",
    "Membership tier and showcase allocation reviewed against search competition",
    "Response rate, dispute rate and transaction history monitored weekly",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from cross-border reseller search behaviour",
    "Product title optimization within character limits and for mobile truncation",
    "Attribute completeness, which drives the filtered browsing buyers rely on",
  ],
  [
    "Category placement and product grouping",
    "Specification depth as a relevance and quality input",
    "Sales history and price competitiveness as ranking evidence",
  ],
  [
    "Seller level, rating and shipping performance as visibility inputs",
    "Competitor seller visibility and price-position tracking",
    "Ongoing optimization cycles rather than a one-off listing rewrite",
  ],
];

const paidLists: string[][] = [
  [
    "Sponsored product placement in search and category browsing",
    "Campaign structure by product line, margin band and objective",
    "Keyword and product targeting with negative discipline reviewed weekly",
  ],
  [
    "Bid management by placement and competitive position",
    "Budget pacing built around promotional windows and category peaks",
    "Coupon and promotion interaction modelled rather than managed separately",
  ],
  [
    "Landing product selection so the ad and the lot structure match intent",
    "Performance measured against contribution after commission and shipping",
    "Interaction between paid placement and organic visibility managed deliberately",
  ],
];

const journeyLabels = [
  "Visibility",
  "Buyer inquiry",
  "Sample order",
  "First wholesale order",
  "Repeat account",
];

type PipelineCard = { title: string; items: string[] };

const pipelineCards: PipelineCard[] = [
  {
    title: "Response Coverage",
    items: [
      "Buyer messaging staffed against destination time zones",
      "First-reply templates that answer rather than greet",
      "Response rate protected because it feeds visibility",
    ],
  },
  {
    title: "Quotation Quality",
    items: [
      "Structured quotes with tier pricing and lead times",
      "Shipping options and delivery windows stated up front",
      "Customisation and branding capability set out clearly",
    ],
  },
  {
    title: "Disputes & Protection",
    items: [
      "Buyer-protection cases answered inside the response window",
      "Dispute root causes traced back to listing accuracy",
      "Refund and replacement policy applied consistently",
    ],
  },
  {
    title: "Account Development",
    items: [
      "Every inquiry tracked through to order and outcome",
      "Repeat-order prompts and dropshipper conversion",
      "Win and loss reasons recorded and fed back into listings",
    ],
  },
];

type ContentTile = { img: string; alt: string; title: string };

const contentTiles: ContentTile[] = [
  {
    img: "/images/dhg-tile-main.webp",
    alt: "A product styling set with studio lighting",
    title: "Main product image",
  },
  {
    img: "/images/dhg-tile-scale.webp",
    alt: "A tape measure on a white background",
    title: "Scale & size reference",
  },
  {
    img: "/images/dhg-tile-spec.webp",
    alt: "A large monitor on a wooden studio desk",
    title: "Specification graphics",
  },
  {
    img: "/images/dhg-tile-variation.webp",
    alt: "A wall of colour blocks in white, blue, red and yellow",
    title: "Variation imagery",
  },
  {
    img: "/images/dhg-tile-material.webp",
    alt: "A photo studio set dressed for a product shoot",
    title: "Material & detail shots",
  },
  {
    img: "/images/dhg-tile-lot.webp",
    alt: "Open cartons ready for packing",
    title: "Lot & packaging visuals",
  },
  {
    img: "/images/dhg-tile-tier.webp",
    alt: "A flat screen monitor in a design workspace",
    title: "Tier pricing graphics",
  },
  {
    img: "/images/dhg-tile-banner.webp",
    alt: "Two people reviewing a design on a desktop screen",
    title: "Storefront banner set",
  },
];

const contentLists: string[][] = [
  [
    "Product imagery that shows construction and finish rather than lifestyle context",
    "Scale references, because resellers cannot judge size from a studio shot",
    "Specification graphics carrying the detail that prevents disputes",
    "Variation imagery so options are chosen correctly the first time",
  ],
  [
    "Material and detail shots for categories where quality is the objection",
    "Lot and packaging visuals so buyers know exactly what arrives in the carton",
    "Tier pricing presented visually so buyers self-qualify before messaging",
    "Storefront creative that makes a small seller look like a reliable supplier",
  ],
];

const crossBorderSteps = [
  "Market selection",
  "Lot & pricing",
  "Shipping lane",
  "Delivery promise",
  "Acceptance",
  "Repeat account",
];

const crossBorderCards: OpsCard[] = [
  {
    icon: "fa-solid fa-earth-americas",
    title: "Market Prioritisation",
    items: [
      "Destination market selection by category demand and shipping economics",
      "Buyer-type profiling — dropshipper, small reseller or regional distributor",
      "Restricted and regulated product screening per destination",
    ],
  },
  {
    icon: "fa-solid fa-truck-plane",
    title: "Shipping Strategy",
    items: [
      "Shipping method selected per corridor and per weight band",
      "Delivery windows stated honestly, because the promise sets the dispute risk",
      "Tracking coverage and handover performance monitored per lane",
    ],
  },
  {
    icon: "fa-solid fa-calculator",
    title: "Landed Economics",
    items: [
      "Pricing modelled on landed cost including shipping and payment fees",
      "Duty and de minimis thresholds factored into lot-size decisions",
      "Dispute and refund cost priced into product margin, not discovered later",
    ],
  },
  {
    icon: "fa-solid fa-arrows-rotate",
    title: "Account Development",
    items: [
      "Dropshipper programme with packaging and turnaround standards",
      "First-order to repeat-order follow-through as a defined process",
      "Buyer expansion across your product range once trust is established",
    ],
  },
];

const healthLists: string[][] = [
  [
    "Seller level and rating monitored component by component",
    "Dispute and refund rate analysis by product and by reason",
    "Buyer-protection cases answered inside the required response window",
  ],
  [
    "Response rate and response time tracked against platform expectations",
    "Shipping performance and on-time delivery by corridor",
    "Listing status — removed, restricted, deboosted and out-of-stock items",
  ],
  [
    "Inventory and availability monitoring across lot sizes",
    "Pricing and price-competitiveness monitoring by category",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Seller level, storefront, catalog, lot and price structure, search visibility, advertising, dispute history and shipping performance reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword and competitor research from reseller behaviour, plus a landed-cost contribution model with commission, shipping, duty and disputes in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan covering storefront, catalog, pricing architecture, search, advertising and inquiry handling, with named owners and stage targets.",
  },
  {
    num: "04",
    title: "Setup & Optimize",
    body: "Seller health and catalog first, because advertising into a suppressed account buys clicks and disputes in roughly equal measure.",
  },
  {
    num: "05",
    title: "Market & Manage",
    body: "Sponsored placement, promotions, creative and day-to-day buyer messaging run together on a weekly rhythm.",
  },
  {
    num: "06",
    title: "Measure & Scale",
    body: "Contribution and dispute rate monitored weekly, then scaling — more SKUs, a dropshipper programme, or additional destination markets.",
  },
];

const fitRows = [
  {
    goal: "Launch on DHgate",
    fit: "Account setup, storefront build, catalog upload, lot and tier structure, and a launch plan.",
  },
  {
    goal: "Get found by buyers",
    fit: "Search visibility — keyword research, listing and attribute optimization.",
  },
  {
    goal: "Generate more orders",
    fit: "Search visibility plus sponsored advertising plus response coverage.",
  },
  {
    goal: "Improve buyer quality",
    fit: "Lot size and pricing architecture so the buyers who order are ones you can serve at a margin.",
  },
  {
    goal: "Cut disputes and refunds",
    fit: "Listing accuracy, specification clarity, delivery promises and shipping method selection.",
  },
  {
    goal: "Recover seller level",
    fit: "Account health — dispute response, shipping performance and rating brought back to threshold.",
  },
  {
    goal: "Build a dropshipper base",
    fit: "Buyer segmentation, packaging standards and the repeat-account programme behind them.",
  },
  {
    goal: "Scale wholesale revenue",
    fit: "Integrated strategy across storefront, catalog, search, ads and cross-border fulfilment.",
  },
];

type WhyCard = { icon: string; title: string; body: ReactNode };

const whyUs: WhyCard[] = [
  {
    icon: "fa-solid fa-handshake",
    title: "Wholesale Funnel Expertise",
    body: "We manage this as a pipeline — visibility, inquiry, sample, first order, repeat account — not as a shop window.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "We Build the Price Ladder",
    body: "Lot sizes and tier breaks designed to move order sizes up rather than copied from the next listing.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Dispute Rate Treated Commercially",
    body: "Cases answered in window and root causes traced back to the listing that caused them.",
  },
  {
    icon: "fa-solid fa-truck-plane",
    title: "Corridor-Level Shipping Thinking",
    body: "Shipping method chosen per lane and weight band, because delivery performance gates exposure.",
  },
  {
    icon: "fa-solid fa-calculator",
    title: "We Model Landed Cost",
    body: "Commission, shipping, duty, disputes and refunds priced into the SKU before the price is set.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Data-Driven Optimization",
    body: "Search terms, product-level conversion and dispute data drive decisions rather than category folklore.",
  },
  {
    icon: "fa-solid fa-file-invoice",
    title: "Transparent Reporting",
    body: "Contribution after commission, shipping, disputes and returns — less flattering, more useful.",
  },
  {
    icon: "fa-solid fa-globe",
    title: "Multi-Marketplace Capability",
    body: (
      <>
        DHgate alongside{" "}
        <Link href="/aliexpress-seller-management/">AliExpress</Link> and{" "}
        <Link href="/alibaba-b2b-agency/">Alibaba.com</Link>, on one commercial
        strategy.
      </>
    ),
  },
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
    name: "Vantail Accessories",
    sub: "DHgate — phone and device accessories",
    img: "/images/dhg-case-vantail.webp",
    alt: "Leather boots photographed as a product pair",
    gallery: "Vantail product range",
    challenge:
      "Minimum lot of 200 units on a catalog where most buyers wanted to test with ten. Traffic was healthy and conversion was near zero.",
    services: "Catalog management, pricing architecture, search visibility.",
    strategy:
      "Rebuild the ladder with a 10-unit entry tier and breaks at 50, 200 and 500, and present the tiers visually on every listing.",
    result:
      "Qualified inquiries up 2.8x, repeat order rate up 34%, and the entry tier now the first purchase for three quarters of new accounts.",
    metrics: [
      { value: "2.8x", label: "Qualified inquiries" },
      { value: "+34%", label: "Repeat rate" },
      { value: "3/4", label: "Start at entry tier" },
    ],
  },
  {
    name: "Lumeo Lighting",
    sub: "DHgate — LED and lighting components",
    img: "/images/dhg-case-lumeo.webp",
    alt: "Machinery being operated on a production line",
    gallery: "Lumeo specification graphics",
    challenge:
      "Dispute rate at 6.1% and seller rating sliding to 4.2. Buyers opened cases over voltage and fitting compatibility not stated anywhere on the listing.",
    services: "Listing optimization, creative, account health management.",
    strategy:
      "Add voltage, fitting and compatibility detail with graphics to every listing, then staff dispute response inside the required window.",
    result:
      "Dispute rate down 43%, seller rating recovered to 4.8, and organic impressions up 2.2x on the same catalog.",
    metrics: [
      { value: "-43%", label: "Dispute rate" },
      { value: "4.8", label: "Seller rating" },
      { value: "2.2x", label: "Impressions" },
    ],
  },
  {
    name: "Corsa Apparel",
    sub: "DHgate — activewear and sportswear",
    img: "/images/dhg-case-corsa.webp",
    alt: "A model in a tailored blazer and trousers",
    gallery: "Corsa Apparel listing creative",
    challenge:
      "One sponsored campaign carrying 600 SKUs on a single budget, so nothing could be judged, paused or scaled on its own performance.",
    services: "Sponsored advertising, analytics, cross-border fulfilment strategy.",
    strategy:
      "Split campaigns by margin band and destination corridor, exclude the terms attracting single-unit buyers, and reprice on landed cost.",
    result:
      "Ad-sourced orders up 3.3x on the same annual budget, and contribution up 26% after shipping and disputes.",
    metrics: [
      { value: "3.3x", label: "Ad-sourced orders" },
      { value: "+26%", label: "Contribution" },
      { value: "-38%", label: "Cost per order" },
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
    <div className="dhg-card-head">
      <span className="dhg-tile dhg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dhg-list-card">
      <div className="dhg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DhgateB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dhg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-list-check">DHgate Seller Management</Pill>
              <h1>
                DHgate Agency for Small-Lot Wholesale and Cross-Border Growth
              </h1>
              <p className="lead">
                Seller account and storefront management, small-lot wholesale
                catalog and tier pricing, DHgate search visibility, sponsored
                advertising, buyer inquiry handling and cross-border
                fulfilment strategy — run as one channel for the wholesale
                marketplace that sits between retail and bulk.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dhg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  DHgate audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dhg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dhg-hero.webp"
                  alt="Pile of brown cardboard cartons taped for shipping"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dhg-hero-stats">
                {heroStats.map((s) => (
                  <div className="dhg-hero-stat" key={s.label}>
                    <span className="dhg-hero-stat-icon">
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
      <section className="section dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Challenges we solve on DHgate</h2>
            <p className="lead">
              DHgate sits awkwardly between retail and wholesale — small lot
              sizes, cross-border shipping and buyers who behave like
              consumers but order like resellers. Twelve problems below.
            </p>
          </div>
          <div className="dhg-prob-grid">
            {problems.map((p) => (
              <article className="dhg-prob-card" key={p.title}>
                <span className="dhg-tile dhg-tile-orange dhg-tile-lg">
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
      <section className="section section-soft dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our DHgate services</h2>
            <p className="lead">
              Eight services covering the whole account. On DHgate, pricing
              architecture and seller performance carry the most weight, so
              that is where the emphasis sits.
            </p>
          </div>
          <div className="dhg-services-grid">
            {services.map((s) => (
              <article className="dhg-service-card" key={s.num}>
                <p className="dhg-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dhg-closing">
            Also on other wholesale marketplaces? See{" "}
            <Link href="/alibaba-b2b-agency/">Alibaba.com</Link>,{" "}
            <Link href="/1688-b2b-agency/">1688</Link>,{" "}
            <Link href="/made-in-china-b2b-agency/">Made-in-China</Link>,{" "}
            <Link href="/aliexpress-seller-management/">AliExpress</Link>, or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Profile */}
      <section className="section section-soft dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-store" center>
              Profile
            </Pill>
            <h2>Seller account &amp; storefront management</h2>
            <p className="lead">
              Your storefront and seller level are the shortlisting mechanism.
              A reseller comparing five sellers checks rating, dispute rate
              and shipping performance before they read a single product
              description.
            </p>
          </div>
          <ListCard lists={profileLists} />
          <p className="dhg-closing">
            Same operating discipline as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            service, applied to a cross-border wholesale seller account.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Wholesale catalog &amp; lot pricing</h2>
            <p className="lead">
              DHgate buyers sit between consumer and wholesale. The listing
              has to work for someone buying three units to test and for
              someone buying three hundred, which makes the lot and price
              structure the most important thing on the page.
            </p>
          </div>
          <div className="dhg-ops-grid">
            {catalogCards.map((c) => (
              <article className="dhg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dhg-closing">
            The most common structural mistake here is a minimum lot that
            filters out the exact buyers who would have grown into volume
            accounts within a year.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>DHgate search visibility</h2>
            <p className="lead">
              DHgate search weighs keyword relevance, information
              completeness, sales history, price competitiveness and seller
              performance together. Keyword work alone addresses one of five.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dhg-closing">
            Marketplace search and web search are different disciplines. Our
            web methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Sponsored advertising &amp; buyer acquisition</h2>
            <p className="lead">
              Paid placement on DHgate works when it is structured by what
              each product can afford to pay for a buyer. One campaign
              carrying the whole catalog is the most common inherited mistake.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dhg-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Pipeline — navy */}
      <section className="section dhg-page dhg-navy">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Pipeline
            </Pill>
            <h2>Buyer inquiry &amp; order management</h2>
            <p className="lead">
              DHgate has a checkout, but the accounts worth having still start
              with a conversation. The funnel runs from visibility to a repeat
              reseller account through messaging, samples and reliable
              delivery.
            </p>
          </div>
          <div className="dhg-journey" aria-label="Buyer pipeline">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dhg-journey-item">
                <h4 className="dhg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right dhg-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dhg-conv-grid">
            {pipelineCards.map((c) => (
              <article className="dhg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dhg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dhg-closing dhg-closing-navy">
            Disputes on DHgate are usually a listing problem wearing an
            operations costume. Most of them trace back to a specification the
            buyer could not find before ordering.
          </p>
        </div>
      </section>

      {/* 9. Content */}
      <section className="section dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-camera" center>
              Content
            </Pill>
            <h2>Product content &amp; creative</h2>
            <p className="lead">
              Cross-border resellers are buying stock they will resell to
              someone else, so they need to know exactly what arrives. Eight
              asset types below, in the order they usually earn their
              production cost.
            </p>
          </div>
          <div className="dhg-tiles-grid">
            {contentTiles.map((t) => (
              <div className="dhg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dhg-bullets-card">
            <div className="dhg-bullets-grid">
              {contentLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dhg-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 10. Cross-Border */}
      <section className="section section-soft dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Cross-Border
            </Pill>
            <h2>Cross-border selling &amp; fulfilment strategy</h2>
            <p className="lead">
              Almost every DHgate order crosses a border, which means shipping
              method, delivery promise and duty treatment are commercial
              decisions rather than logistics admin. Getting them wrong shows
              up in your dispute rate before it shows up in your margin.
            </p>
          </div>
          <div className="dhg-timeline" aria-label="Cross-border journey">
            {crossBorderSteps.map((label, i) => (
              <span key={label} className="dhg-timeline-item">
                <h4 className="dhg-timeline-chip">{label}</h4>
                {i < crossBorderSteps.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right dhg-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dhg-ops-grid">
            {crossBorderCards.map((c) => (
              <article className="dhg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dhg-closing">
            On a cross-border marketplace the conversion that matters is not
            the order — it is the parcel arriving as described, on time,
            without a case being opened.
          </p>
        </div>
      </section>

      {/* 11. Health */}
      <section className="section dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Seller performance &amp; account health</h2>
            <p className="lead">
              The monitoring layer. On DHgate, seller level, dispute rate and
              shipping performance restrict exposure directly, so this is
              watched weekly rather than quarterly.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our DHgate growth process</h2>
            <p className="lead">
              Six steps. Seller health sits underneath all of them, because
              visibility on this platform is gated by performance before it is
              gated by relevance.
            </p>
          </div>
          <div className="dhg-steps-grid">
            {steps.map((s) => (
              <article className="dhg-step-card" key={s.num}>
                <p className="dhg-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dhg-closing">
            Fixing dispute rate before increasing ad spend is the cheapest
            sequencing decision available here, and it is almost always a
            listing-accuracy problem rather than an operations one.
          </p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-compass" center>
              Fit
            </Pill>
            <h2>DHgate services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most sellers need
              two of these, not eight.
            </p>
          </div>
          <div className="dhg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`dhg-compare-row${i % 2 === 1 ? " dhg-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for DHgate</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us
              for evidence on any of them.
            </p>
          </div>
          <div className="dhg-why-grid">
            {whyUs.map((w) => (
              <article className="dhg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>DHgate results &amp; case studies</h2>
            <p className="lead">
              Three sellers with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="dhg-case-grid">
            {cases.map((c) => (
              <article className="dhg-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="dhg-case-sub">{c.sub}</p>
                <Image
                  className="dhg-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="dhg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dhg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dhg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dhg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dhg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dhg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dhg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dhg-case-btns">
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
      <section className="section dhg-page">
        <div className="container">
          <div className="dhg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>DHgate FAQs</h2>
            <p className="lead">
              Eight questions that come up in most DHgate conversations. More
              on <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dhg-page final-cta-blue dhg-cta">
        <div className="container">
          <h2>Find out whether your DHgate store is actually profitable</h2>
          <p className="lead">
            Book a DHgate audit. We will review seller level, catalog, lot
            and price structure, search visibility, advertising, dispute
            history and your real landed economics, and tell you which two
            things to fix first — whether or not you hire us.
          </p>
          <div className="btn-row dhg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              DHgate audit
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
