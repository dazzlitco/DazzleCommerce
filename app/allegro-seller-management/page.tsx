import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Allegro Seller Management Agency | Poland & CEE",
  description:
    "Allegro seller management for Poland and Central Europe: account operations, Polish listings, Allegro One Fulfillment, Smart delivery, Allegro Ads, campaigns and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/allegro-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/allegro-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Allegro Seller Management Agency | Poland & CEE",
    description:
      "Allegro seller management for Poland and Central Europe: account operations, Polish listings, Allegro One Fulfillment, Smart delivery, Allegro Ads, campaigns and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Allegro Seller Management Agency | Poland & CEE",
    description:
      "Allegro seller management for Poland and Central Europe: account operations, Polish listings, Allegro One Fulfillment, Smart delivery, Allegro Ads, campaigns and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Which Allegro markets do you cover?",
    a: "Poland first, where Allegro is the dominant marketplace, plus its Central European expansion markets where relevant. Each market has its own language, currency and delivery expectations, so we plan per market rather than copying the Polish store everywhere.",
  },
  {
    q: "Do listings really need Polish content?",
    a: "Yes, and properly rather than machine-translated. Polish shoppers search and browse in Polish, and the difference between native copy and translated English shows up in both search visibility and conversion. It is one of the clearest differentiators available on this platform.",
  },
  {
    q: "What is Allegro One Fulfillment?",
    a: "It is Allegro's fulfilment service: stock is sent to an Allegro warehouse and they store, pick, pack and deliver, including handling the delivery promise. It usually strengthens conversion and Smart eligibility; whether it wins on margin depends on your product and volume, so we model it rather than assume it.",
  },
  {
    q: "How does Allegro Smart affect sellers?",
    a: "Smart is Allegro's buyer programme built around fast, often free delivery above thresholds. Offers that qualify tend to convert better and surface more prominently, but the delivery cost lands somewhere — so Smart participation, pricing thresholds and fulfilment choice need modelling together.",
  },
  {
    q: "How do Allegro fees work?",
    a: "Fees vary by category and service, with commissions, listing and promotional costs and fulfilment or delivery charges on top. Rather than quote a headline rate, we build a contribution model covering commission, delivery or One Fulfillment costs, advertising and returns.",
  },
  {
    q: "Why are our offers not showing in search?",
    a: "Usually a combination of incomplete parameters, weak Polish titles, poor offer quality, uncompetitive delivery terms, or sales and rating history that limits exposure. We diagnose which of those is binding before spending on Allegro Ads.",
  },
  {
    q: "Can you manage Allegro alongside Amazon in Europe?",
    a: "Yes, and many sellers run both. Catalog, pricing and campaign calendars benefit from being planned together, with each platform's mechanics respected. See our Amazon and platforms pages for the wider picture.",
  },
  {
    q: "Who owns the Allegro account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you.",
  },
];

const heroStats = [
  {
    icon: "fa-solid fa-sack-dollar",
    value: "+36%",
    label: "Campaign revenue",
  },
  {
    icon: "fa-solid fa-truck-fast",
    value: "Smart",
    label: "Delivery modelled",
  },
  {
    icon: "fa-solid fa-chart-line",
    value: "3.4x",
    label: "Allegro Ads ROAS",
  },
  {
    icon: "fa-solid fa-star",
    value: "4.9",
    label: "Seller rating",
  },
];

const heroChecks = [
  "Polish listings written natively, not machine-translated and hoped over",
  "Allegro One Fulfillment versus self-fulfilment modelled rather than assumed",
  "Smart delivery economics built into pricing, not discovered afterwards",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-language",
    title: "Polish content that reads as translated",
    body: "Machine-translated titles and descriptions in a market where buyers search and compare in Polish.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete parameters",
    body: "Required and recommended product parameters left blank, so offers miss filtered browsing where much of the traffic sits.",
  },
  {
    icon: "fa-solid fa-truck",
    title: "Delivery terms losing the sale",
    body: "Slow or expensive delivery competing against Smart offers with fast, free delivery above a threshold.",
  },
  {
    icon: "fa-solid fa-warehouse",
    title: "Fulfilment chosen on instinct",
    body: "One Fulfillment adopted or avoided without modelling storage, delivery and conversion effects.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing without a fee model",
    body: "Prices set from home-market margins without commission, delivery subsidies and returns in the maths.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Peak windows missed",
    body: "Black Week and Christmas offers prepared too late to secure placement, stock cover or ad budget.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Allegro Ads on a flat budget",
    body: "The same daily spend in a quiet week and during Black Week, which is exactly backwards.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "Seller rating drifting",
    body: "Late dispatch, cancellations and slow responses pulling ratings below the level where placement suffers.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalog structure in a mess",
    body: "Duplicate offers, wrong categories and variations split across listings instead of grouped properly.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Returns treated as bad luck",
    body: "Return reasons never analysed, so sizing and expectation issues repeat across every restock.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Commission, delivery costs, advertising and returns living outside the reporting.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person handling Allegro alongside another job, so deadlines and service issues get noticed too late.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Allegro Account Management",
    href: "/ecommerce-management/",
    body: "Account operations, store settings, fulfilment configuration and the weekly rhythm that keeps the store healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalog & Listing Management",
    body: "Offer creation, parameters, variations and catalog hygiene in Polish.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Allegro SEO & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and parameter research for Allegro search in Polish.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Allegro Ads Management",
    href: "/ecommerce-ppc/",
    body: "Sponsored offer structure, targeting and budgets paced around the Polish campaign calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Promotion Management",
    body: "Black Week, Christmas and category campaign planning, pricing and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Listing imagery, Polish copy, storefront creative and campaign assets.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Offer quality, delivery and Smart presentation, price positioning and trust.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Performance analysis, contribution modelling and Central European expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Keyword research in Polish",
      "Competitor offer and price-position analysis",
      "Category and parameter requirement mapping",
],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around Polish search terms",
      "Descriptions and specifications completed in full",
      "Parameters completed to category requirement",
      "Copy written natively, not machine-translated",
],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Offer creation and quality management",
      "Category placement and product matching",
      "Variations and offer structure",
      "Image compliance with platform guidelines",
],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Offer quality and exposure tracking",
      "Search visibility by keyword and product",
      "Conversion rate by product and traffic source",
      "Continuous updates on a documented cycle",
],
  },
];

const operationsLists: string[][] = [
  [
    "Account management — users, settings and notifications",
    "Offer publication, quality monitoring and issue resolution",
    "Pricing, promotions and competitor position monitoring",
],
  [
    "Storefront and brand presence management where eligible",
    "Operational monitoring — out-of-stock, paused and restricted offers",
    "Inventory coordination including peak-window stock planning",
],
  [
    "Fulfilment management across One Fulfillment and self-fulfilment",
    "Performance reporting on sales, ad spend, ratings and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
],
];

const organicLists: string[][] = [
  [
    "Keyword research from Polish search behaviour on Allegro",
    "Title optimization within character limits and for mobile truncation",
    "Parameter completeness, which feeds relevance and filtered browsing",
],
  [
    "Category placement and product matching",
    "Content quality — images, specifications and description depth",
    "Offer quality score improvement as a ranking input",
],
  [
    "Price position and delivery terms, including Smart, as placement factors",
    "Seller ratings and service levels as visibility factors",
    "Competitor visibility tracking by keyword and category",
],
];

const paidLists: string[][] = [
  [
    "Sponsored offer structure by product, margin and intent",
    "Keyword and placement targeting in Polish",
    "Bid and budget management by competitive position",
],
  [
    "Budget pacing built around Black Week, Christmas and category peaks",
    "Search-term and placement analysis reviewed weekly",
    "Campaign-window budget scaling rather than flat annual spend",
],
  [
    "Promotion and Smart interaction with advertising modelled together",
    "Market-level budget split as Central European markets are added",
    "Advertising performance measured against contribution after all costs",
],
];

const healthLists: string[][] = [
  [
    "Seller rating and service-level monitoring against thresholds",
    "Offer status — paused, restricted and quality-flagged items",
    "Dispatch time and carrier or One Fulfillment handover performance",
],
  [
    "Cancellation, return and refund tracking with cause analysis",
    "Inventory and availability monitoring, including peak-window stock cover",
    "Pricing and promotion monitoring across competing offers",
],
  [
    "Brand, category and product compliance maintenance",
    "Polish and EU tax, invoicing and regulatory awareness",
    "Operational reporting with an exception list rather than a data dump",
],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/lazada-tile-main.webp",
    alt: "A photo studio set dressed for a product shoot",
    title: "Main product image",
  },
  {
    img: "/images/lazada-tile-spec.webp",
    alt: "A laptop being used for design work",
    title: "Specification graphics",
  },
  {
    img: "/images/lazada-tile-campaign.webp",
    alt: "A large monitor on a wooden studio desk",
    title: "Campaign creative",
  },
  {
    img: "/images/lazada-tile-lifestyle.webp",
    alt: "Someone relaxing at home with a magazine",
    title: "Lifestyle images",
  },
  {
    img: "/images/lazada-tile-variation.webp",
    alt: "Colour variants arranged on a wooden table",
    title: "Variation & colour",
  },
  {
    img: "/images/lazada-tile-promo.webp",
    alt: "Comparing a printed report against a laptop",
    title: "Promotion graphics",
  },
  {
    img: "/images/lazada-tile-decoration.webp",
    alt: "A designer reviewing work on screen",
    title: "Storefront design",
  },
  {
    img: "/images/lazada-tile-live.webp",
    alt: "A camera capturing a live scene",
    title: "Product video",
  },
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Allegro size and background guidelines",
    "Specification graphics that answer the questions causing returns",
    "Polish versions of every graphic, written natively",
    "Lifestyle imagery establishing context and use case",
],
  [
    "Size and scale references, a leading cause of returns in apparel and homeware",
    "Black Week and Christmas creative produced ahead of deadlines",
    "Storefront creative maintained across peak windows",
    "Short product video where the category supports it",
],
];

const journeyLabels = [
  "Visibility",
  "Offer",
  "Order placed",
  "Delivered fast",
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price competitiveness against competing offers",
      "Titles and parameters aligned to Polish buying intent",
      "Variation and bundle presentation",
],
  },
  {
    title: "Presentation",
    items: [
      "Image sequence and thumbnail legibility",
      "Specification clarity and expectation setting",
      "Delivery terms and Smart badge presentation",
],
  },
  {
    title: "Trust",
    items: [
      "Seller ratings, reviews and store credibility signals",
      "Brand presentation and official store presence",
      "Warranty and returns assurances in Polish",
],
  },
  {
    title: "Delivery",
    items: [
      "Dispatch speed and handover reliability",
      "One Fulfillment placement for faster promises",
      "Smart threshold pricing that encourages larger baskets",
],
  },
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Peak window",
  "Post-campaign",
];

const campaignCards: OpsCard[] = [
  {
    icon: "fa-solid fa-calendar-days",
    title: "Regional Calendar",
    items: [
      "Black Week and Christmas planning, including delivery cut-offs",
      "Category, seasonal and back-to-school campaign participation",
      "Stock and cash-flow planning against forecast peak volume",
],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Deal and promotion participation with modelled pricing",
      "Seller-funded discounts, coupons and bundle construction",
      "Smart threshold and price-competitiveness monitoring",
],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Allegro Ads budget scaling for peak windows",
      "Category and campaign placement where available",
      "Storefront and campaign asset refresh in Polish",
],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution analysis after discount, commission, delivery and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next campaign cycle",
],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Account health, ratings, offer quality, search visibility, advertising, campaign history and fulfilment economics. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword research in Polish, competitor and price-position analysis, plus a contribution model with commission, delivery and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan built around the Polish retail calendar, with named owners, target metrics and stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Complete parameters, rebuild content in Polish and fix delivery terms before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Allegro Ads structured and paced to the calendar, scaled hard into peak windows and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Ratings, returns and contribution monitored weekly, then scaling — more SKUs, One Fulfillment, or additional Central European markets.",
  },
];

const fitRows = [
  {
    goal: "Launch on Allegro",
    fit: "Account setup, catalog creation, fulfilment configuration and a Polish launch plan.",
  },
  {
    goal: "Fix invisible offers",
    fit: "Listing management — parameter completion, native Polish titles and offer-quality work.",
  },
  {
    goal: "Improve product visibility",
    fit: "Allegro SEO — Polish keyword research, parameter completion and content quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus Allegro Ads plus campaign participation, in that order.",
  },
  {
    goal: "Win the peak windows",
    fit: "Campaign management — Black Week and Christmas planning, pricing, stock and assets.",
  },
  {
    goal: "Improve delivery competitiveness",
    fit: "Fulfilment work — One Fulfillment modelling, Smart economics and dispatch discipline.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Allegro Ads restructure — targeting, bids and calendar-aware budget pacing.",
  },
  {
    goal: "Expand across Central Europe",
    fit: "Multi-market strategy beyond Poland on one catalog and pricing plan.",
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
    icon: "fa-solid fa-language",
    title: "Polish Content as Standard",
    items: [
],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Smart Economics Modelled",
    items: [
],
  },
  {
    icon: "fa-solid fa-warehouse",
    title: "Fulfilment Decided on Maths",
    items: [
],
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Regional Calendar Discipline",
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
  "Allegro behaves differently from Amazon and Western European marketplaces, and we work to how it actually ranks and sells.",
  "Native Polish copy and creative rather than translated English, because that is how buyers search and compare.",
  "Smart thresholds and delivery subsidies built into pricing before they eat the margin.",
  "One Fulfillment versus self-fulfilment decided on contribution, product by product.",
  "Black Week and Christmas planned well ahead rather than reactively.",
  "Search terms, offer quality and product-level conversion drive decisions rather than category folklore.",
  "Contribution after commission, delivery, advertising and returns — less flattering, more useful.",
  "Allegro alongside Amazon, your own store and other European marketplaces, on one catalog strategy.",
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
    sub: "Allegro Poland — kitchenware",
    img: "/images/lazada-case-kitchenary.webp",
    alt: "A cookware set arranged on floating shelves",
    gallery: "Kitchenary listing imagery",
    challenge: "English listings with incomplete parameters, sitting low in search despite a strong product range.",
    services: "Catalog management, account management and content.",
    strategy: "Rebuild titles and parameters around Polish search terms, complete the catalog data, then move best sellers into One Fulfillment.",
    result: "Search visibility and conversion up across the core range, with campaign revenue growing strongly at Black Week.",
    metrics: [
      { value: "+36%", label: "Campaign revenue" },
      { value: "+22%", label: "Conversion" },
      { value: "4.9", label: "Seller rating" },
    ],
  },
  {
    name: "Nutriblend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Allegro Poland — supplements",
    img: "/images/lazada-case-nutriblend.webp",
    alt: "A supplement bottle with a blank label",
    gallery: "Nutriblend Polish graphics",
    challenge: "Delivery terms losing against Smart offers, with returns rising because expectations were set poorly.",
    services: "Conversion optimization, fulfilment modelling and operations.",
    strategy: "Model Smart and One Fulfillment economics into pricing, rebuild specifications in Polish, and tighten dispatch.",
    result: "Conversion up, return rate down, and margin per order improved on the same range.",
    metrics: [
      { value: "-17%", label: "Return rate" },
      { value: "+15%", label: "Margin/order" },
      { value: "+28%", label: "Conversion" },
    ],
  },
  {
    name: "Aurelia Studio",
    sub: "Allegro Poland & CEE — apparel",
    img: "/images/lazada-case-aurelia.webp",
    alt: "A studio shot of a white dress",
    gallery: "Aurelia campaign creative",
    challenge: "Allegro Ads running a flat budget all year, so Black Week was under-funded and quiet weeks over-funded.",
    services: "Allegro Ads, campaign management and analytics.",
    strategy: "Make the budget breathe with the Polish retail calendar and restructure campaigns by margin band.",
    result: "Advertising return up on similar annual spend, with most of it now deployed inside peak windows.",
    metrics: [
      { value: "3.4x", label: "Ads ROAS" },
      { value: "63%", label: "Spend in peaks" },
      { value: "+30%", label: "Ad revenue" },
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
    <div className="alg-card-head">
      <span className="alg-tile alg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="alg-list-card">
      <div className="alg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AllegroSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero alg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Allegro Seller Management</Pill>
              <h1>Allegro Seller Management for Poland and Central Europe</h1>
              <p className="lead">Account operations, Polish listing quality, Allegro Ads, campaign planning, Smart delivery and One Fulfillment strategy — managed as one channel.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row alg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Allegro audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="alg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-management-hero.webp"
                  alt="Warehouse aisle stacked with boxes and pallets"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="alg-hero-stats">
                {heroStats.map((s) => (
                  <div className="alg-hero-stat" key={s.label}>
                    <span className="alg-hero-stat-icon">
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
      <section className="section alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Allegro seller challenges we solve</h2>
            <p className="lead">Allegro rewards complete parameters, native Polish content and fast, reliable delivery. Most struggling sellers are stuck on one of those three before advertising is even relevant.</p>
          </div>
          <div className="alg-prob-grid">
            {problems.map((p) => (
              <article className="alg-prob-card" key={p.title}>
                <span className="alg-tile alg-tile-orange alg-tile-lg">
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
      <section className="section section-soft alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Allegro services</h2>
            <p className="lead">Eight services covering the whole store. On Allegro, offer quality and delivery terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="alg-services-grid">
            {services.map((s) => (
              <article className="alg-service-card" key={s.num}>
                <p className="alg-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="alg-closing">Selling on Amazon in Europe too? Most of our clients do. See <Link href="/amazon-agency/">Amazon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Offer quality and fulfilment performance are the two things that most often hold a store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="alg-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Allegro.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks until the parameters are complete and the copy matches how Polish buyers search.</p>
          </div>
          <div className="alg-ops-grid">
            {catalogCards.map((c) => (
              <article className="alg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="alg-closing">On the last few Allegro accounts we took on, a large share of offers had incomplete parameters. Completing them is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Allegro search &amp; organic visibility</h2>
            <p className="lead">Allegro search weighs relevance, offer quality, price competitiveness, delivery terms and seller ratings. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="alg-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Allegro advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with the Polish retail calendar. A flat annual budget under-funds the weeks that matter and over-funds the ones that do not.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="alg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Polish by default, and campaign-heavy around the regional peaks. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="alg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="alg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="alg-bullets-card">
            <div className="alg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="alg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section alg-page alg-navy">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Allegro the delivery promise and Smart presentation do much of the selling.</p>
          </div>
          <div className="alg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="alg-journey-item">
                <h4 className="alg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right alg-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="alg-conv-grid">
            {conversionCards.map((c) => (
              <article className="alg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list alg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="alg-closing alg-closing-navy">Uncompetitive delivery terms quietly cap conversion no matter how good the offer is. Fixing fulfilment is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings and fulfilment performance affect placement and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Polish retail calendar is concentrated around Black Week, Christmas and seasonal category peaks. Planning has to start months before each one.</p>
          </div>
          <div className="alg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="alg-timeline-item">
                <h4 className="alg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right alg-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="alg-ops-grid">
            {campaignCards.map((c) => (
              <article className="alg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="alg-closing">Black Week is won on stock, delivery cut-offs and pricing preparation, not on last-minute discounts. Planning it as a normal sale week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Allegro growth process</h2>
            <p className="lead">Six steps. Offer quality and delivery sit at the front, because nothing else can start until the products are complete, localised and competitively delivered.</p>
          </div>
          <div className="alg-steps-grid">
            {steps.map((s) => (
              <article className="alg-step-card" key={s.num}>
                <p className="alg-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="alg-closing">Advertising offers with incomplete parameters and weak delivery terms is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Allegro services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="alg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`alg-compare-row${i % 2 === 1 ? " alg-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Allegro</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="alg-why-grid">
            {whyUs.map((w, i) => (
              <article className="alg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Allegro results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="alg-case-grid">
            {cases.map((c) => (
              <article className="alg-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="alg-case-sub">{c.sub}</p>
                <Image
                  className="alg-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="alg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="alg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="alg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="alg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="alg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="alg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="alg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row alg-case-btns">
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
      <section className="section alg-page">
        <div className="container">
          <div className="alg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Allegro FAQs</h2>
            <p className="lead">Eight questions that come up in most Allegro conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section alg-page final-cta-blue alg-cta">
        <div className="container">
          <h2>Find out what your Allegro store is actually capable of</h2>
          <p className="lead">Book an Allegro audit. We will review account health, ratings, Polish listing quality, advertising, campaign history and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row alg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Allegro audit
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
