import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Cdiscount Seller Management Agency | France Marketplace",
  description:
    "Cdiscount seller management for France: French listings, Cdiscount fulfilment, sponsored products, soldes and Black Friday planning, compliance and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/cdiscount-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/cdiscount-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Cdiscount Seller Management Agency | France Marketplace",
    description:
      "Cdiscount seller management for France: French listings, Cdiscount fulfilment, sponsored products, soldes and Black Friday planning, compliance and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cdiscount Seller Management Agency | France Marketplace",
    description:
      "Cdiscount seller management for France: French listings, Cdiscount fulfilment, sponsored products, soldes and Black Friday planning, compliance and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Which markets does Cdiscount cover?",
    a: "Cdiscount is centred on France, with delivery reach that can extend to neighbouring French-speaking shoppers depending on the offer. We plan for the French market first — language, consumer law, delivery expectations and the promotional calendar are all distinctly French.",
  },
  {
    q: "Do listings need to be in French?",
    a: "Yes, in practice. French shoppers search, filter and read specifications in French, and machine-translated copy that misses local terms stays invisible and converts badly. We write titles, attributes and creative in French rather than translating a home-market listing once.",
  },
  {
    q: "What fulfilment options are available?",
    a: "Sellers can dispatch orders themselves or use Cdiscount's fulfilment service, where stock is held and shipped through its logistics network. Fulfilment generally strengthens delivery promises and visibility; whether it wins on margin depends on product size, velocity and returns, so we model it.",
  },
  {
    q: "How do Cdiscount fees work?",
    a: "Costs generally combine a seller subscription with category-based commission, plus shipping or fulfilment, advertising and returns. The detail varies by category and offer type, so we build a contribution model per product group rather than quoting a headline rate.",
  },
  {
    q: "Why are our listings not showing in search?",
    a: "Usually a combination of incomplete attributes, weak French title keywords, uncompetitive delivery promises, or seller performance that limits exposure. We diagnose which of those is binding before spending on sponsored products.",
  },
  {
    q: "How important is seller performance?",
    a: "Very. Dispatch speed, cancellations, claims and service quality influence visibility, buyer trust and access to promotional programmes. Protecting performance is an operational discipline, and it is part of our weekly monitoring.",
  },
  {
    q: "What are the soldes, and why do they matter?",
    a: "France has regulated winter and summer sale periods — the soldes — alongside Black Friday and other promotional moments. Pricing and discount rules around these windows need planning, and stock and advertising should be ready well ahead of them.",
  },
  {
    q: "Who owns the Cdiscount seller account?",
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
    value: "Fulfilment",
    label: "Modelled in France",
  },
  {
    icon: "fa-solid fa-chart-line",
    value: "3.0x",
    label: "Sponsored ROAS",
  },
  {
    icon: "fa-solid fa-star",
    value: "Strong",
    label: "Seller performance",
  },
];

const heroChecks = [
  "French listings written for how French shoppers search, not translated once and copied",
  "Seller dispatch versus Cdiscount fulfilment modelled on margin, not assumed",
  "Soldes, Black Friday and seasonal peaks planned well ahead for the French calendar",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-language",
    title: "Listings translated, not written in French",
    body: "Home-market copy machine-translated into French that misses the terms shoppers actually type, so listings stay invisible.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete attributes",
    body: "Required and recommended fields left blank, so products miss filtered browsing and catalogue matching.",
  },
  {
    icon: "fa-solid fa-truck",
    title: "Fulfilment chosen on instinct",
    body: "Cdiscount fulfilment adopted or avoided without modelling storage, shipping and the delivery-promise effect on conversion.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "Seller performance slipping",
    body: "Late dispatch, cancellations and unresolved claims pulling performance down and visibility with it.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Soldes prepared too late",
    body: "Winter and summer sale offers assembled at the deadline, with no stock cover, pricing plan or advertising budget.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Sponsored spend on a flat budget",
    body: "The same daily spend in a quiet week and during Black Friday, which is exactly backwards.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing without a fee model",
    body: "Prices set from home-market margins without commission, subscription, shipping and French tax in the maths.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Stock in the wrong place",
    body: "Inventory held outside France while delivery promises, and stock-outs, are decided inside it.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Returns treated as bad luck",
    body: "Claim and return reasons never analysed, so the same expectation and quality issues repeat.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "French compliance gaps",
    body: "Consumer-law, labelling, EPR and product-information requirements missed until listings are restricted.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Commission, shipping, advertising and returns living outside the reporting, category by category.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person handling the French account alongside another job, so claims and deadlines get noticed too late.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Cdiscount Account Management",
    href: "/ecommerce-management/",
    body: "Account operations, store settings, fulfilment configuration and the weekly rhythm that keeps the French store healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalogue & Listing Management",
    body: "Listing creation, attributes, variations and catalogue hygiene, written in French.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Cdiscount SEO & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and attribute research for Cdiscount search in French.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Cdiscount Sponsored Products",
    href: "/ecommerce-ppc/",
    body: "Sponsored campaign structure, targeting and budgets paced around the French retail calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Promotion Management",
    body: "Soldes, Black Friday and seasonal event planning, pricing and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Listing imagery, French copy, storefront creative and campaign assets.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Listing quality, delivery promise, price presentation and performance-driven trust.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "French market performance analysis, contribution modelling and expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Keyword research in French, per category",
      "Competitor listing and price-position analysis",
      "Category and attribute requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around French search terms",
      "Descriptions and specifications completed in full",
      "Attributes completed to category requirement",
      "Copy written in French, not machine-translated",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Listing creation and quality management",
      "Category placement and catalogue matching",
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
    "Account management — users, settings and notifications",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing, offers and competitor position monitoring",
  ],
  [
    "Storefront and brand presence management where eligible",
    "Operational monitoring — paused, out-of-stock and restricted listings",
    "Inventory coordination including peak-event stock planning",
  ],
  [
    "Fulfilment management across seller dispatch and Cdiscount fulfilment",
    "Performance reporting on sales, ad spend, seller performance and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from French search behaviour",
    "Title optimization within character limits and for mobile truncation",
    "Attribute completeness, which feeds relevance and filtered browsing",
  ],
  [
    "Category placement and catalogue product matching",
    "Content quality — images, specifications and description depth",
    "Listing quality improvement as a ranking input",
  ],
  [
    "Price position and delivery-promise effects on placement",
    "Seller performance and service levels as visibility factors",
    "Competitor visibility tracking by keyword and category",
  ],
];

const paidLists: string[][] = [
  [
    "Sponsored Products structure by product, margin and intent",
    "Keyword and category targeting in French",
    "Budget management by placement and competitive position",
  ],
  [
    "Budget pacing built around soldes and Black Friday",
    "Search-term and placement analysis reviewed weekly",
    "Campaign-window scaling rather than flat annual spend",
  ],
  [
    "Offer and discount interaction with advertising modelled together",
    "Category-level budget split across the range",
    "Advertising measured against contribution after all costs",
  ],
];

const healthLists: string[][] = [
  [
    "Seller performance monitoring against thresholds",
    "Listing status — paused, restricted and quality-flagged items",
    "Dispatch time and carrier handover performance",
  ],
  [
    "Cancellation, claim and return tracking with cause analysis",
    "Inventory and availability monitoring, including fulfilment stock cover",
    "Pricing and offer monitoring across competing sellers",
  ],
  [
    "French consumer-law, labelling and EPR compliance maintenance",
    "Tax and invoicing awareness for the French market",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/elc-specification.webp",
    alt: "A laptop, mouse and phone laid out on a desk for comparison",
    title: "Specification graphics",
  },
  {
    img: "/images/elc-acquisition.webp",
    alt: "A shopper browsing electronics in a brightly lit store",
    title: "Main product image",
  },
  {
    img: "/images/jumia-tile-main.webp",
    alt: "A labelled bottle photographed against a plain backdrop",
    title: "Packaging & labelling",
  },
  {
    img: "/images/lazada-tile-main.webp",
    alt: "A photo studio set dressed for a product shoot",
    title: "Studio product shots",
  },
  {
    img: "/images/ebay-tile-lifestyle.webp",
    alt: "Haircare bottles styled on a book",
    title: "Lifestyle images",
  },
  {
    img: "/images/aliexpress-tile-main.webp",
    alt: "An oil product displayed with its ingredients",
    title: "Ingredient & detail shots",
  },
  {
    img: "/images/shopee-tile-campaign.webp",
    alt: "An artist working on a digital tablet in a studio",
    title: "Campaign creative",
  },
  {
    img: "/images/jumia-tile-thumbs.webp",
    alt: "A tablet showing a rising performance graph",
    title: "Storefront & offers",
  },
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Cdiscount size and background guidelines",
    "Specification graphics that answer the questions causing claims",
    "French versions of every graphic, written locally",
    "Lifestyle imagery establishing context and use case",
  ],
  [
    "Size and scale references where the category needs them",
    "Soldes and Black Friday creative produced ahead of deadlines",
    "Storefront creative maintained across peak windows",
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
      "Titles and attributes aligned to French buying intent",
      "Variation and bundle presentation",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Image sequence and thumbnail legibility",
      "Specification clarity and expectation setting",
      "Delivery promise and fulfilment presentation",
    ],
  },
  {
    title: "Trust",
    items: [
      "Seller performance level and ratings",
      "Storefront and brand presentation",
      "Warranty and returns assurances in French",
    ],
  },
  {
    title: "Delivery",
    items: [
      "Dispatch speed and handover reliability",
      "Fulfilment placement for faster promised delivery",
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
    title: "French Calendar",
    items: [
      "Soldes, Black Friday and seasonal event planning",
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
      "Sponsored budget scaling for peak windows",
      "Campaign and category placement where available",
      "Storefront and campaign asset refresh in French",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution after discount, commission, shipping and returns",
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
    body: "Account health, seller performance, listing quality, search visibility, advertising, campaign history and fulfilment economics. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword research in French, competitor and price-position analysis, plus a contribution model with commission, shipping and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan built around the French event calendar, with named owners, target metrics and stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Fix attributes, rebuild content in French and protect seller performance before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Sponsored Products structured and paced to the calendar, scaled hard into peak events and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Performance, returns and contribution monitored weekly, then scaling — more products, fulfilment placement, or wider European reach.",
  },
];

const fitRows = [
  {
    goal: "Launch on Cdiscount",
    fit: "Account setup, catalogue creation, fulfilment configuration and a French launch plan.",
  },
  {
    goal: "Fix invisible listings",
    fit: "Listing management — attribute completion, French titles and quality work.",
  },
  {
    goal: "Improve product visibility",
    fit: "Cdiscount SEO — French keyword research and content quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus sponsored products plus campaign participation, in that order.",
  },
  {
    goal: "Win the soldes",
    fit: "Campaign management — soldes planning, pricing, stock and assets.",
  },
  {
    goal: "Protect seller performance",
    fit: "Operations work — dispatch discipline, claim handling and service-level monitoring.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Sponsored restructure — targeting, budgets and calendar-aware pacing.",
  },
  {
    goal: "Expand in France",
    fit: "French market strategy on one catalogue and pricing plan.",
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
    title: "French Content as Standard",
    items: [
    ],
  },
  {
    icon: "fa-solid fa-star",
    title: "We Protect Seller Performance",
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
    title: "French Calendar Discipline",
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
  "Cdiscount behaves differently from other European marketplaces, and we work to how it actually ranks and sells in France.",
  "Copy written in French rather than translated once, because that is how buyers search.",
  "Performance is monitored and defended weekly, because it gates visibility across the store.",
  "Seller dispatch versus Cdiscount fulfilment decided on contribution maths, product by product.",
  "Soldes and Black Friday planned well ahead rather than reactively.",
  "Search terms, listing quality and product-level conversion drive decisions rather than category folklore.",
  "Contribution after commission, shipping, advertising and returns — less flattering, more useful.",
  "Cdiscount alongside Amazon France, your own store and other European marketplaces, on one catalogue strategy.",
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
    name: "Voltway",
    sub: "Cdiscount France — consumer electronics",
    img: "/images/jumia-case-voltway.webp",
    alt: "A laptop being used for design work",
    gallery: "Voltway listing imagery",
    challenge: "Listings translated from another market with incomplete attributes, sitting low in search despite competitive pricing.",
    services: "Catalogue management, account management and content.",
    strategy: "Rebuild titles and attributes around French search terms, complete the catalogue data, then move best sellers into fulfilment.",
    result: "Search visibility and conversion up across the core range, with campaign revenue up strongly at the next soldes.",
    metrics: [
      { value: "+36%", label: "Campaign revenue" },
      { value: "+23%", label: "Conversion" },
      { value: "Strong", label: "Performance" },
    ],
  },
  {
    name: "Maison Belle",
    sub: "Cdiscount France — beauty & home",
    img: "/images/ebay-case-vac.webp",
    alt: "A cream jar photographed on a tiered display",
    gallery: "Maison Belle French graphics",
    challenge: "Claims and returns rising because expectations were set by translated copy and incomplete product information.",
    services: "Conversion optimization, listing management and operations.",
    strategy: "Rewrite the range in French, rebuild specification graphics, and tighten dispatch and claim handling.",
    result: "Claim rate down, seller performance recovered, and margin per order improved on the same range.",
    metrics: [
      { value: "-20%", label: "Claim rate" },
      { value: "+15%", label: "Margin/order" },
      { value: "Strong", label: "Performance" },
    ],
  },
  {
    name: "Nutriblend",
    sub: "Cdiscount France — health & nutrition",
    img: "/images/lazada-case-nutriblend.webp",
    alt: "A supplement bottle with a blank label",
    gallery: "Nutriblend campaign creative",
    challenge: "Sponsored spend running a flat budget all year, so the soldes were under-funded and quiet weeks over-funded.",
    services: "Sponsored Products, campaign management and analytics.",
    strategy: "Make the budget breathe with the French event calendar and restructure campaigns by margin band.",
    result: "Advertising return up on similar annual spend, with most of it now deployed inside peak windows.",
    metrics: [
      { value: "3.0x", label: "Sponsored ROAS" },
      { value: "60%", label: "Spend in peaks" },
      { value: "+26%", label: "Ad revenue" },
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
    <div className="cdi-card-head">
      <span className="cdi-tile cdi-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cdi-list-card">
      <div className="cdi-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CdiscountSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cdi-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Cdiscount Seller Management</Pill>
              <h1>Cdiscount Seller Management for the French Market</h1>
              <p className="lead">Account operations, listing quality in French, Cdiscount fulfilment strategy, sponsored products and soldes campaign planning — managed as one channel for France.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cdi-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Cdiscount audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cdi-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="A retail display of headphones, audio devices and a speaker"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cdi-hero-stats">
                {heroStats.map((s) => (
                  <div className="cdi-hero-stat" key={s.label}>
                    <span className="cdi-hero-stat-icon">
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
      <section className="section cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Cdiscount seller challenges we solve</h2>
            <p className="lead">Cdiscount rewards French listings, complete catalogue data and reliable delivery. Most struggling sellers are stuck on one of those three before advertising is even relevant.</p>
          </div>
          <div className="cdi-prob-grid">
            {problems.map((p) => (
              <article className="cdi-prob-card" key={p.title}>
                <span className="cdi-tile cdi-tile-orange cdi-tile-lg">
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
      <section className="section section-soft cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Cdiscount services</h2>
            <p className="lead">Eight services covering the whole store. On Cdiscount, French listing quality and seller performance gate everything else, so that is where the work starts.</p>
          </div>
          <div className="cdi-services-grid">
            {services.map((s) => (
              <article className="cdi-service-card" key={s.num}>
                <p className="cdi-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="cdi-closing">Selling in France on Amazon too? Many of our clients do. See <Link href="/amazon-agency/">Amazon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work for France. Listing quality and fulfilment performance are the two things that most often hold a store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cdi-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Cdiscount.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because nothing ranks until the attributes are complete and the copy matches how French buyers search.</p>
          </div>
          <div className="cdi-ops-grid">
            {catalogCards.map((c) => (
              <article className="cdi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cdi-closing">On the last few French accounts we took on, a large share of listings had incomplete attributes and translated titles. Fixing both is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Cdiscount search &amp; organic visibility</h2>
            <p className="lead">Cdiscount search weighs relevance, listing quality, price competitiveness, delivery promise and seller performance. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cdi-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Cdiscount advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with the French calendar. A flat annual budget under-funds the soldes and Black Friday and over-funds the weeks that do not matter.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cdi-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">French by default, and campaign-heavy around the soldes. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="cdi-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cdi-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cdi-bullets-card">
            <div className="cdi-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cdi-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cdi-page cdi-navy">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Cdiscount the delivery promise and your seller performance do much of the selling.</p>
          </div>
          <div className="cdi-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cdi-journey-item">
                <h4 className="cdi-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right cdi-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cdi-conv-grid">
            {conversionCards.map((c) => (
              <article className="cdi-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cdi-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cdi-closing cdi-closing-navy">A weak delivery promise quietly caps conversion no matter how good the listing is. Fixing fulfilment is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Seller performance and fulfilment reliability affect placement and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; French peaks</h2>
            <p className="lead">The French retail calendar is concentrated around the winter and summer soldes, Black Friday and seasonal moments. Planning starts months before each one.</p>
          </div>
          <div className="cdi-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cdi-timeline-item">
                <h4 className="cdi-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right cdi-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cdi-ops-grid">
            {campaignCards.map((c) => (
              <article className="cdi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cdi-closing">Peak events in France are won on stock, pricing preparation and compliance with sale-period rules, not on last-minute discounts. Planning them as normal sale weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Cdiscount growth process</h2>
            <p className="lead">Six steps. French listing quality and seller performance sit at the front, because nothing else can start until the products are complete, localised and trusted.</p>
          </div>
          <div className="cdi-steps-grid">
            {steps.map((s) => (
              <article className="cdi-step-card" key={s.num}>
                <p className="cdi-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="cdi-closing">Advertising listings with incomplete attributes and slipping performance is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Cdiscount services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="cdi-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`cdi-compare-row${i % 2 === 1 ? " cdi-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Cdiscount</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="cdi-why-grid">
            {whyUs.map((w, i) => (
              <article className="cdi-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Cdiscount results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="cdi-case-grid">
            {cases.map((c) => (
              <article className="cdi-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="cdi-case-sub">{c.sub}</p>
                <Image
                  className="cdi-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="cdi-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cdi-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cdi-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cdi-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cdi-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cdi-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cdi-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cdi-case-btns">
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
      <section className="section cdi-page">
        <div className="container">
          <div className="cdi-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Cdiscount FAQs</h2>
            <p className="lead">Eight questions that come up in most Cdiscount conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cdi-page final-cta-blue cdi-cta">
        <div className="container">
          <h2>Find out what your Cdiscount store is actually capable of</h2>
          <p className="lead">Book a Cdiscount audit. We will review account health, seller performance, listing quality in French, advertising, campaign history and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row cdi-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Cdiscount audit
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
