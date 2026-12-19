import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Mercado Libre Seller Management Agency | Latin America",
  description:
    "Mercado Libre seller management across Latin America: account operations, listings in Spanish and Portuguese, Mercado Envíos and Full fulfilment, Mercado Ads, campaign planning and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/mercado-libre-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/mercado-libre-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Mercado Libre Seller Management Agency | Latin America",
    description:
      "Mercado Libre seller management across Latin America: account operations, listings in Spanish and Portuguese, Mercado Envíos and Full fulfilment, Mercado Ads, campaign planning and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mercado Libre Seller Management Agency | Latin America",
    description:
      "Mercado Libre seller management across Latin America: account operations, listings in Spanish and Portuguese, Mercado Envíos and Full fulfilment, Mercado Ads, campaign planning and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Which Mercado Libre markets do you cover?",
    a: "The major Spanish- and Portuguese-speaking markets, including Mexico, Brazil, Argentina, Colombia and Chile. Each country site has its own catalog, currency, fees, logistics network and buying behaviour, so we plan per market rather than treating the region as one store.",
  },
  {
    q: "Do we need separate listings for each country?",
    a: "In practice, yes. Listings, pricing and stock sit at country level, and copy that works in Mexican Spanish does not automatically work in Brazil, where listings need Portuguese. We localise titles, attributes and creative per market instead of copying one listing everywhere.",
  },
  {
    q: "What is the difference between Mercado Envíos and Full?",
    a: "Mercado Envíos is Mercado Libre's shipping network for orders you dispatch yourself, with labels and carrier handling managed through the platform. Full is its fulfilment service: stock is sent to a Mercado Libre warehouse and they pick, pack and deliver. Full usually earns stronger delivery promises and visibility; whether it wins on margin depends on your product, volume and storage profile, so we model it.",
  },
  {
    q: "How do Mercado Libre fees work?",
    a: "Fees vary by country, category and listing type, and shipping and fulfilment costs sit on top. Rather than quote a headline rate, we build a per-market contribution model covering sale fees, shipping or Full costs, advertising and returns, so pricing decisions rest on real margin.",
  },
  {
    q: "Why are our listings not showing in search?",
    a: "Usually a combination of incomplete attributes, weak title keywords in the local language, poor listing quality scores, uncompetitive delivery promises, or a seller reputation level that limits exposure. We diagnose which of those is binding before spending on advertising.",
  },
  {
    q: "How much does seller reputation matter?",
    a: "A great deal. Reputation is built from dispatch speed, cancellations, claims and service quality, and it influences visibility and buyer trust. Protecting it is an operational discipline, not a marketing task, and it is part of our weekly monitoring.",
  },
  {
    q: "Can you manage Mercado Libre alongside Amazon in the region?",
    a: "Yes, and many sellers run both. Catalog, pricing and campaign calendars benefit from being planned together, with each platform's mechanics respected. See our Amazon and platforms pages for the wider picture.",
  },
  {
    q: "Who owns the Mercado Libre account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you.",
  },
];

const heroStats = [
  {
    icon: "fa-solid fa-sack-dollar",
    value: "+38%",
    label: "Campaign revenue",
  },
  {
    icon: "fa-solid fa-truck-fast",
    value: "Full",
    label: "Fulfilment modelled",
  },
  {
    icon: "fa-solid fa-chart-line",
    value: "3.1x",
    label: "Mercado Ads ROAS",
  },
  {
    icon: "fa-solid fa-star",
    value: "Green",
    label: "Reputation protected",
  },
];

const heroChecks = [
  "Spanish and Portuguese listings written for each country, not translated once and copied",
  "Mercado Envíos versus Full fulfilment modelled on margin, not assumed",
  "Hot Sale, Buen Fin and Black Friday planned well ahead, market by market",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-globe",
    title: "One listing copied across countries",
    body: "The same Spanish copy and pricing logic pushed into every market, including Brazil, where buyers search in Portuguese.",
  },
  {
    icon: "fa-solid fa-language",
    title: "Titles buyers never search for",
    body: "Translated titles that miss the local terms shoppers actually type, so listings stay invisible in organic results.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete attributes",
    body: "Required and recommended fields left blank, so products miss filtered browsing and catalog matching.",
  },
  {
    icon: "fa-solid fa-truck",
    title: "Fulfilment chosen on instinct",
    body: "Full adopted or avoided without modelling storage, shipping and the delivery-promise effect on conversion.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "Reputation slipping",
    body: "Late dispatch, cancellations and unresolved claims pulling the seller level down and visibility with it.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Peak events missed",
    body: "Hot Sale and Buen Fin offers prepared too late to secure placement, stock cover or advertising budget.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Mercado Ads on a flat budget",
    body: "The same daily spend in a quiet week and during a major sale event, which is exactly backwards.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing without a fee model",
    body: "Prices set from home-market margins without country-level sale fees, shipping costs and local tax in the maths.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Stock in the wrong country",
    body: "Inventory concentrated in one market while demand, and stock-outs, happen in another.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Returns treated as bad luck",
    body: "Claim and return reasons never analysed, so the same sizing, quality or expectation issues repeat.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Sale fees, shipping subsidies, advertising and returns living outside the reporting, per country.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person handling several country sites alongside another job, so claims and deadlines get noticed too late.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Mercado Libre Account Management",
    href: "/ecommerce-management/",
    body: "Account operations, store settings, fulfilment configuration and the weekly rhythm that keeps each country store healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalog & Listing Management",
    body: "Listing creation, attributes, variations and catalog hygiene, localised per market.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Mercado Libre SEO & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and attribute research for Mercado Libre search in Spanish and Portuguese.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Mercado Ads Management",
    href: "/ecommerce-ppc/",
    body: "Product Ads structure, targeting and budgets paced around each market's campaign calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Promotion Management",
    body: "Hot Sale, Buen Fin, Black Friday and category event planning, pricing and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Listing imagery, localised copy, storefront creative and campaign assets per country.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Listing quality, delivery promise, price presentation and reputation-driven trust.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Per-market performance analysis, contribution modelling and expansion planning across the region.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Keyword research in Spanish and Portuguese, per country",
      "Competitor listing and price-position analysis",
      "Category and attribute requirement mapping",
],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around local search terms",
      "Descriptions and specifications completed in full",
      "Attributes completed to category requirement",
      "Copy localised, not machine-translated",
],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Listing creation and quality-score management",
      "Category placement and catalog matching",
      "Variations and listing structure",
      "Image compliance with platform guidelines",
],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Listing quality and exposure tracking",
      "Search visibility by keyword and product",
      "Conversion rate by product and traffic source",
      "Continuous updates on a documented cycle",
],
  },
];

const operationsLists: string[][] = [
  [
    "Account management across country sites — users, settings and notifications",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing, offers and competitor position monitoring",
],
  [
    "Official store and brand presence management where eligible",
    "Operational monitoring — paused, out-of-stock and restricted listings",
    "Inventory coordination including peak-event stock planning",
],
  [
    "Fulfilment management across Mercado Envíos and Full",
    "Performance reporting on sales, ad spend, reputation and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
],
];

const organicLists: string[][] = [
  [
    "Keyword research from local search behaviour in Spanish and Portuguese",
    "Title optimization within character limits and for mobile truncation",
    "Attribute completeness, which feeds relevance and filtered browsing",
],
  [
    "Category placement and catalog product matching",
    "Content quality — images, specifications and description depth",
    "Listing quality score improvement as a ranking input",
],
  [
    "Price position and delivery-promise effects on placement",
    "Seller reputation and service levels as visibility factors",
    "Competitor visibility tracking by keyword, category and country",
],
];

const paidLists: string[][] = [
  [
    "Product Ads campaign structure by product, margin and intent",
    "Keyword and audience targeting localised per market",
    "Budget management by placement and competitive position",
],
  [
    "Budget pacing built around Hot Sale, Buen Fin and Black Friday",
    "Search-term and placement analysis reviewed weekly",
    "Campaign-window budget scaling rather than flat annual spend",
],
  [
    "Offer and discount interaction with advertising modelled together",
    "Market-level budget split across countries",
    "Advertising performance measured against contribution after all costs",
],
];

const healthLists: string[][] = [
  [
    "Seller reputation and level monitoring against thresholds",
    "Listing status — paused, restricted and quality-flagged items",
    "Dispatch time and Mercado Envíos handover performance",
],
  [
    "Cancellation, claim and return tracking with cause analysis",
    "Inventory and availability monitoring, including Full stock cover",
    "Pricing and offer monitoring across competing sellers",
],
  [
    "Brand and category compliance maintenance",
    "Local tax, invoicing and regulatory awareness per market",
    "Operational reporting with an exception list rather than a data dump",
],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/daraz-tile-main.webp",
    alt: "Eyeglasses arranged on a lit retail display",
    title: "Main product image",
  },
  {
    img: "/images/daraz-tile-spec.webp",
    alt: "A designer reviewing work on screen",
    title: "Specification graphics",
  },
  {
    img: "/images/daraz-tile-banner.webp",
    alt: "A large monitor on a wooden studio desk",
    title: "Storefront banners",
  },
  {
    img: "/images/daraz-tile-lifestyle.webp",
    alt: "Bath products styled on a wooden stool",
    title: "Lifestyle images",
  },
  {
    img: "/images/daraz-tile-scale.webp",
    alt: "An assortment of tape measures",
    title: "Size & scale reference",
  },
  {
    img: "/images/daraz-tile-voucher.webp",
    alt: "Two people reviewing a design on a desktop screen",
    title: "Campaign creative",
  },
  {
    img: "/images/daraz-tile-store.webp",
    alt: "A flat screen monitor in a design workspace",
    title: "Official store design",
  },
  {
    img: "/images/daraz-tile-video.webp",
    alt: "A smartphone set up to film",
    title: "Product video",
  },
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Mercado Libre size and background guidelines",
    "Specification graphics that answer the questions causing claims",
    "Spanish and Portuguese versions of every graphic, written locally",
    "Lifestyle imagery establishing context and use case",
],
  [
    "Size and scale references, a leading cause of returns in apparel and homeware",
    "Hot Sale and Buen Fin creative produced ahead of event deadlines",
    "Official store creative maintained across peak windows",
    "Short product video where the category supports it",
],
];

const journeyLabels = [
  "Visibility",
  "Listing",
  "Order placed",
  "Delivered on time",
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price competitiveness against competing offers",
      "Titles and attributes aligned to local buying intent",
      "Variation and bundle presentation",
],
  },
  {
    title: "Presentation",
    items: [
      "Image sequence and thumbnail legibility",
      "Specification clarity and expectation setting",
      "Delivery promise and fulfilment badge presentation",
],
  },
  {
    title: "Trust",
    items: [
      "Seller reputation level and ratings",
      "Official store and brand presentation",
      "Warranty and returns assurances in local language",
],
  },
  {
    title: "Delivery",
    items: [
      "Dispatch speed and handover reliability",
      "Full placement for faster promised delivery",
      "Claim and return cause reduction",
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
    title: "Regional Calendar",
    items: [
      "Hot Sale, Buen Fin and Black Friday planning per country",
      "Category and seasonal event participation",
      "Stock and cash-flow planning against forecast peak volume",
],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Offer and deal participation with modelled pricing",
      "Seller-funded discounts, coupons and bundle construction",
      "Price-competitiveness monitoring during events",
],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Mercado Ads budget scaling for peak windows",
      "Campaign and category placement where available",
      "Storefront and campaign asset refresh in both languages",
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
    body: "Account health, reputation, listing quality, search visibility, advertising, campaign history and fulfilment economics, per market. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword research in Spanish and Portuguese, competitor and price-position analysis, plus a contribution model with fees, shipping and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan per country built around the regional event calendar, with named owners, target metrics and stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Fix attributes, rebuild content locally and protect reputation before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Mercado Ads structured and paced to the calendar, scaled hard into peak events and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Reputation, returns and contribution monitored weekly, then scaling — more SKUs, Full fulfilment, or additional countries.",
  },
];

const fitRows = [
  {
    goal: "Launch on Mercado Libre",
    fit: "Account setup, catalog creation, fulfilment configuration and a per-country launch plan.",
  },
  {
    goal: "Fix invisible listings",
    fit: "Listing management — attribute completion, localised titles and quality-score work.",
  },
  {
    goal: "Improve product visibility",
    fit: "Mercado Libre SEO — Spanish and Portuguese keyword research and content quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus Mercado Ads plus campaign participation, in that order.",
  },
  {
    goal: "Win the peak events",
    fit: "Campaign management — Hot Sale and Buen Fin planning, pricing, stock and assets.",
  },
  {
    goal: "Protect seller reputation",
    fit: "Operations work — dispatch discipline, claim handling and service-level monitoring.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Mercado Ads restructure — targeting, budgets and calendar-aware pacing.",
  },
  {
    goal: "Expand across the region",
    fit: "Multi-market strategy across Latin America on one catalog and pricing plan.",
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
    title: "Localised Content as Standard",
    items: [
],
  },
  {
    icon: "fa-solid fa-star",
    title: "We Protect Reputation",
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
  "Mercado Libre behaves differently from North American and European marketplaces, and we work to how it actually ranks and sells.",
  "Spanish and Portuguese copy written per country rather than translated once, because that is how buyers search.",
  "Reputation is monitored and defended weekly, because it gates visibility across every market.",
  "Mercado Envíos versus Full decided on contribution maths, product by product.",
  "Hot Sale, Buen Fin and Black Friday planned well ahead rather than reactively.",
  "Search terms, listing quality and product-level conversion drive decisions rather than category folklore.",
  "Contribution after sale fees, shipping, advertising and returns, per country — less flattering, more useful.",
  "Mercado Libre alongside Amazon, your own store and other regional marketplaces, on one catalog strategy.",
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
    sub: "Mercado Libre Mexico — kitchenware",
    img: "/images/daraz-case-kitchenary.webp",
    alt: "A frying pan photographed flat lay with tomatoes",
    gallery: "Kitchenary listing imagery",
    challenge: "Listings copied from another market with incomplete attributes, sitting low in search despite competitive pricing.",
    services: "Catalog management, account management and content.",
    strategy: "Rebuild titles and attributes around Mexican search terms, complete the catalog data, then move best sellers into Full.",
    result: "Search visibility and conversion up across the core range, with campaign revenue up strongly at the next Hot Sale.",
    metrics: [
      { value: "+38%", label: "Campaign revenue" },
      { value: "+24%", label: "Conversion" },
      { value: "Green", label: "Reputation" },
    ],
  },
  {
    name: "Nutriblend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Mercado Libre Brazil — supplements",
    img: "/images/daraz-case-nutriblend.webp",
    alt: "A black jar with a plain white label",
    gallery: "Nutriblend Portuguese graphics",
    challenge: "Spanish listings pushed into Brazil, with claims and returns rising because expectations were set in the wrong language.",
    services: "Conversion optimization, listing management and operations.",
    strategy: "Rewrite the range in Portuguese, rebuild specification graphics, and tighten dispatch and claim handling.",
    result: "Claim rate down, reputation recovered to green, and margin per order improved on the same range.",
    metrics: [
      { value: "-21%", label: "Claim rate" },
      { value: "+16%", label: "Margin/order" },
      { value: "Green", label: "Reputation" },
    ],
  },
  {
    name: "Aurelia Studio",
    sub: "Mercado Libre Colombia & Chile — apparel",
    img: "/images/daraz-case-aurelia.webp",
    alt: "A model in a t-shirt and denim shorts",
    gallery: "Aurelia campaign creative",
    challenge: "Mercado Ads running a flat budget all year, so peak events were under-funded and quiet weeks over-funded.",
    services: "Mercado Ads, campaign management and analytics.",
    strategy: "Make the budget breathe with each country's event calendar and restructure campaigns by margin band.",
    result: "Advertising return up on similar annual spend, with most of it now deployed inside peak windows.",
    metrics: [
      { value: "3.1x", label: "Ads ROAS" },
      { value: "61%", label: "Spend in peaks" },
      { value: "+29%", label: "Ad revenue" },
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
    <div className="mrc-card-head">
      <span className="mrc-tile mrc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mrc-list-card">
      <div className="mrc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MercadoLibreSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mrc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Mercado Libre Seller Management</Pill>
              <h1>Mercado Libre Seller Management for Latin America</h1>
              <p className="lead">Account operations, listing quality in Spanish and Portuguese, Mercado Ads, campaign planning and Mercado Envíos and Full fulfilment strategy — managed as one channel across Latin America.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mrc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mercado Libre audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mrc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-hero.webp"
                  alt="Container port at sunrise representing cross-border eCommerce trade"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mrc-hero-stats">
                {heroStats.map((s) => (
                  <div className="mrc-hero-stat" key={s.label}>
                    <span className="mrc-hero-stat-icon">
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
      <section className="section mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Mercado Libre seller challenges we solve</h2>
            <p className="lead">Mercado Libre rewards localised listings, complete catalog data and reliable delivery. Most struggling sellers are stuck on one of those three before advertising is even relevant.</p>
          </div>
          <div className="mrc-prob-grid">
            {problems.map((p) => (
              <article className="mrc-prob-card" key={p.title}>
                <span className="mrc-tile mrc-tile-orange mrc-tile-lg">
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
      <section className="section section-soft mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Mercado Libre services</h2>
            <p className="lead">Eight services covering the whole store. On Mercado Libre, listing quality and reputation gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mrc-services-grid">
            {services.map((s) => (
              <article className="mrc-service-card" key={s.num}>
                <p className="mrc-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mrc-closing">Selling on Amazon in the region too? Most of our clients do. See <Link href="/amazon-agency/">Amazon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work, per country. Listing quality and fulfilment performance are the two things that most often hold a store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mrc-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Mercado Libre.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks until the attributes are complete and the copy matches how local buyers search.</p>
          </div>
          <div className="mrc-ops-grid">
            {catalogCards.map((c) => (
              <article className="mrc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mrc-closing">On the last few Mercado Libre accounts we took on, a large share of listings had incomplete attributes. Completing them is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Mercado Libre search &amp; organic visibility</h2>
            <p className="lead">Mercado Libre search weighs relevance, listing quality, price competitiveness, delivery promise and seller reputation. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mrc-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Mercado Libre advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with the regional calendar. A flat annual budget under-funds the events that matter and over-funds the weeks that do not.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mrc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Localised by default, and campaign-heavy around the regional peaks. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mrc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mrc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mrc-bullets-card">
            <div className="mrc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mrc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mrc-page mrc-navy">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Mercado Libre the delivery promise and your reputation do much of the selling.</p>
          </div>
          <div className="mrc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mrc-journey-item">
                <h4 className="mrc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right mrc-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mrc-conv-grid">
            {conversionCards.map((c) => (
              <article className="mrc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mrc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mrc-closing mrc-closing-navy">A weak delivery promise quietly caps conversion no matter how good the listing is. Fixing fulfilment is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Reputation level and fulfilment performance affect placement and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Latin American retail calendar is concentrated around a handful of major sale events. Hot Sale, Buen Fin and Black Friday decide a large share of the year, and planning starts months before each one.</p>
          </div>
          <div className="mrc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mrc-timeline-item">
                <h4 className="mrc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right mrc-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mrc-ops-grid">
            {campaignCards.map((c) => (
              <article className="mrc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mrc-closing">Peak events in this region are won on stock and pricing preparation, not on last-minute discounts. Planning them as normal sale weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Mercado Libre growth process</h2>
            <p className="lead">Six steps. Listing quality and reputation sit at the front, because nothing else can start until the products are complete, localised and trusted.</p>
          </div>
          <div className="mrc-steps-grid">
            {steps.map((s) => (
              <article className="mrc-step-card" key={s.num}>
                <p className="mrc-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mrc-closing">Advertising listings with incomplete attributes and a slipping reputation is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Mercado Libre services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="mrc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`mrc-compare-row${i % 2 === 1 ? " mrc-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Mercado Libre</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mrc-why-grid">
            {whyUs.map((w, i) => (
              <article className="mrc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Mercado Libre results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mrc-case-grid">
            {cases.map((c) => (
              <article className="mrc-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="mrc-case-sub">{c.sub}</p>
                <Image
                  className="mrc-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="mrc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mrc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mrc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mrc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mrc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mrc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mrc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mrc-case-btns">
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
      <section className="section mrc-page">
        <div className="container">
          <div className="mrc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Mercado Libre FAQs</h2>
            <p className="lead">Eight questions that come up in most Mercado Libre conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mrc-page final-cta-blue mrc-cta">
        <div className="container">
          <h2>Find out what your Mercado Libre store is actually capable of</h2>
          <p className="lead">Book a Mercado Libre audit. We will review account health, reputation, listing quality in both languages, advertising, campaign history and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mrc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mercado Libre audit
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
