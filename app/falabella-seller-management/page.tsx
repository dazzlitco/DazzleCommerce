import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Falabella Seller Management Agency | Chile, Peru & Colombia",
  description: "Falabella seller management across Chile, Peru and Colombia: Spanish listings, department-store merchandising, fulfilment, sponsored products, campaigns and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/falabella-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/falabella-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Falabella Seller Management Agency | Chile, Peru & Colombia",
    description: "Falabella seller management across Chile, Peru and Colombia: Spanish listings, department-store merchandising, fulfilment, sponsored products, campaigns and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Falabella Seller Management Agency | Chile, Peru & Colombia",
    description: "Falabella seller management across Chile, Peru and Colombia: Spanish listings, department-store merchandising, fulfilment, sponsored products, campaigns and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Which countries can we sell in on Falabella?",
    a: "Falabella's marketplace operates principally in Chile, Peru and Colombia, and each market has its own seller setup, tax and fulfilment requirements. In practice you need a local presence or partner in the country you sell in. We check your route into each market before planning a launch.",
  },
  {
    q: "How is Falabella different from other Latin American marketplaces?",
    a: "Falabella grew out of a department-store group, so shoppers arrive expecting curated brands, reliable delivery and store-like presentation across fashion, home, electronics and beauty. Weak branding and thin product information stand out faster here than on a pure listing marketplace.",
  },
  {
    q: "How do Falabella fees work?",
    a: "Costs generally combine a category-based commission with delivery charges that depend on the fulfilment route, plus any sponsored-product spend you choose to run. Rates vary by country and category, so we model contribution per product group in each market before pricing.",
  },
  {
    q: "What fulfilment options are available?",
    a: "Depending on the country, sellers may dispatch orders themselves or use fulfilment arrangements offered through Falabella or its logistics partners, with store pickup also shaping shopper expectations in some markets. The right route depends on where stock sits and the delivery promise your category needs.",
  },
  {
    q: "Can we use one catalogue for Chile, Peru and Colombia?",
    a: "The range can be shared, but listings cannot simply be copied. Currency, sizing conventions, voltage, seasonality and even Spanish vocabulary differ by country, and pricing needs local tax and freight in it. We run one range plan with localised listings per market.",
  },
  {
    q: "Do listings need to be in Spanish?",
    a: "Yes, and in local Spanish. Titles, attributes and product information need the terms shoppers in each country actually use, including local size and specification conventions. Listings translated from English or copied from another Spanish-speaking market usually underperform and generate avoidable questions.",
  },
  {
    q: "How do Falabella campaigns and cyber events work?",
    a: "Falabella runs major retail and cyber-style sale events through the year in each country, alongside category campaigns. Participation needs pricing, stock and creative ready ahead of deadlines per market, with discount depth modelled against commission and freight.",
  },
  {
    q: "Who owns the Falabella seller account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you.",
  },
];
const heroStats = [
  {
    icon: "fa-solid fa-bag-shopping",
    value: "+27%",
    label: "Campaign revenue",
  },
  {
    icon: "fa-solid fa-globe",
    value: "3",
    label: "Markets managed",
  },
  {
    icon: "fa-solid fa-chart-line",
    value: "2.5x",
    label: "Sponsored ROAS",
  },
  {
    icon: "fa-solid fa-star",
    value: "Healthy",
    label: "Seller standing",
  },
];

const heroChecks = [
  "Spanish listings localised per market, not one catalogue copied across three countries",
  "Merchandising that meets department-store expectations for brand and presentation",
  "Cyber events and seasonal campaigns planned ahead, country by country, on margin",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-globe",
    title: "One catalogue copied across three countries",
    body: "The same listings, prices and sizes pasted into Chile, Peru and Colombia, ignoring currency, seasonality and local terms.",
  },
  {
    icon: "fa-solid fa-language",
    title: "Spanish that reads as foreign",
    body: "Titles translated literally, so local search terms, size conventions and specification details are missing in each market.",
  },
  {
    icon: "fa-solid fa-store",
    title: "Presentation below department-store standard",
    body: "Thin imagery and sparse product information competing against curated brands shoppers trust by default.",
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "A delivery promise that loses the sale",
    body: "Slow or expensive shipping against competitors and store pickup options shoppers compare against.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing without local costs",
    body: "Prices converted from another market without local tax, freight, commission and returns in the maths.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Stock in the wrong country",
    body: "Inventory held in one market while demand and campaign volume sit in another, with no cross-border plan.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete attributes",
    body: "Size, material, dimensions and compatibility fields left blank, so products miss filtered browsing.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Cyber events joined too late",
    body: "Campaigns entered at the deadline in one country and missed entirely in the others.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Sponsored spend on weak listings",
    body: "Paid visibility driving traffic to listings with poor imagery and thin information, converting badly.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Returns treated as bad luck",
    body: "Return and exchange reasons never analysed by country, so the same issues repeat each season.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of profitability by market",
    body: "Commission, freight and ads blended across countries, hiding which market actually makes money.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person running three country accounts alongside another job, so deadlines and notices get missed.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Falabella Account Management",
    href: "/ecommerce-management/",
    body: "Account operations across Chile, Peru and Colombia, seller settings and the weekly rhythm that keeps each store healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-box-open",
    title: "Catalogue & Listing Management",
    body: "Localised Spanish listing creation, attributes, variations and catalogue hygiene per market.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Falabella Search Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and attribute research for how shoppers in each country search, filter and compare.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Sponsored Products Management",
    href: "/ecommerce-ppc/",
    body: "Sponsored visibility structured by margin, country demand and the retail campaign calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Cyber Event Management",
    body: "Cyber events, seasonal campaigns and category promotions planned per country on margin.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Main images, brand storefront creative, specification graphics and campaign assets in Spanish.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Main-image testing, price presentation, delivery promise and review-driven trust.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Country-level performance, freight and returns analysis, contribution modelling and expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Local Spanish keyword and filter research per country",
      "Competitor range and price-position analysis per market",
      "Category, attribute and documentation requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around brand, product and specification terms",
      "Sizes, dimensions, materials and compatibility completed in full",
      "Descriptions localised per country, not copied",
      "Attributes completed to category requirement",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Listing creation and quality management",
      "Variation structure for size, colour and model",
      "Category placement and filter matching",
      "Image compliance with platform guidelines",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Click-through and conversion by product and country",
      "Search and filter visibility tracking",
      "Questions, returns and exchanges by market",
      "Continuous refresh on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Account management — users, settings, category approvals and notifications per country",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing and competitor position monitoring per market",
  ],
  [
    "Brand storefront presentation to department-store standard",
    "Operational monitoring — paused, out-of-stock and restricted listings",
    "Inventory coordination across country stock positions",
  ],
  [
    "Fulfilment management across seller dispatch and platform arrangements",
    "Performance reporting on sales, sponsored spend, freight and standing by country",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from how shoppers in each country search",
    "Title optimization within character limits and for mobile truncation",
    "Attribute completeness, which feeds relevance and filtered browsing",
  ],
  [
    "Category placement and campaign alignment per market",
    "Content quality — imagery, brand presentation and specification detail",
    "Sales velocity, price and delivery promise as ranking inputs",
  ],
  [
    "Price position against comparable products in each country",
    "Dispatch speed, cancellation rate and account standing as visibility factors",
    "Competitor visibility tracking by category and country",
  ],
];

const paidLists: string[][] = [
  [
    "Sponsored structure by product, margin and country",
    "Targeting by category and search intent per market",
    "Budget management by placement and competitive position",
  ],
  [
    "Budget pacing built around cyber events and seasonal peaks",
    "Performance analysis reviewed weekly at product and country level",
    "Campaign-window scaling rather than flat annual spend",
  ],
  [
    "Discount and sponsored interaction modelled together",
    "New-product launch support versus proven-seller scaling",
    "Advertising measured against contribution after freight and returns",
  ],
];

const healthLists: string[][] = [
  [
    "Seller standing and performance metric monitoring per country",
    "Listing status — paused, restricted and quality-flagged items",
    "Dispatch time, tracking and delivery performance",
  ],
  [
    "Cancellation, claim and return tracking with cause analysis",
    "Inventory and availability monitoring by market",
    "Pricing monitoring across competing sellers",
  ],
  [
    "Product compliance, invoicing and documentation maintenance",
    "Local tax and regulatory awareness per country",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/ebay-tile-main.webp",
    alt: "An oil product displayed with its ingredients",
    title: "Main product image",
  },
  {
    img: "/images/walmart-tile-infographics.webp",
    alt: "An artist working on a digital tablet in a studio",
    title: "Specification infographics",
  },
  {
    img: "/images/aliexpress-tile-variation.webp",
    alt: "A close view of coloured sample papers",
    title: "Colour variations",
  },
  {
    img: "/images/ebay-tile-lifestyle.webp",
    alt: "Haircare bottles styled on a book",
    title: "Beauty & lifestyle images",
  },
  {
    img: "/images/lazada-tile-variation.webp",
    alt: "Colour variants arranged on a wooden table",
    title: "Shade & finish variants",
  },
  {
    img: "/images/tiktok-tile-demo.webp",
    alt: "A tripod set up on a shelf",
    title: "Short product video",
  },
  {
    img: "/images/ebay-tile-branding.webp",
    alt: "A designer working with a drawing tablet and colour swatches",
    title: "Brand storefront creative",
  },
  {
    img: "/images/aliexpress-tile-campaign.webp",
    alt: "A flat screen monitor in a design workspace",
    title: "Campaign creative",
  },
];

const creativeLists: string[][] = [
  [
    "Main images meeting platform size and background guidelines",
    "Brand presentation that holds up beside department-store ranges",
    "Specification and dimension graphics for comparison shopping",
    "Lifestyle imagery establishing use, room and occasion",
  ],
  [
    "Colour-true variation imagery so finishes match what arrives",
    "Campaign creative produced ahead of cyber-event deadlines per country",
    "Storefront creative maintained across peak windows",
    "Short video where the category supports demonstration",
  ],
];

const journeyLabels = [
  "Discovery",
  "Listing",
  "Order placed",
  "Delivered or collected",
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price competitiveness against comparable products per country",
      "Titles and attributes aligned to brand and specification intent",
      "Bundle and set presentation where it lifts basket value",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Main-image legibility in a fast-scrolling feed",
      "Size, specification and compatibility clarity",
      "Brand imagery that sets expectations before delivery",
    ],
  },
  {
    title: "Trust",
    items: [
      "Reviews and photo reviews from real buyers",
      "Brand storefront presentation",
      "Delivery, pickup, exchange and warranty information stated clearly",
    ],
  },
  {
    title: "Delivery",
    items: [
      "Dispatch speed and tracking reliability",
      "Fulfilment route matched to country and product size",
      "Return-cause reduction product by product",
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
    title: "Seasonal Calendar",
    items: [
      "Cyber events and seasonal campaign planning per country",
      "Category event and payday-cycle timing",
      "Stock and cash-flow planning against forecast peak volume",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Campaign participation with modelled pricing per market",
      "Coupons, bundles and set construction",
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
      "Contribution after discount, commission, freight and returns",
      "Stock reconciliation and clearance planning by country",
      "Learnings fed into the next campaign cycle",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Account health, listing quality, search visibility, sponsored history and freight economics in each country. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Local Spanish keyword research, competitor analysis per market, plus a contribution model with commission, freight and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan built around each country's retail calendar, with named owners, target metrics and country stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Localise listings, complete attributes, rebuild imagery and protect seller standing before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Sponsored products structured and paced to demand, scaled hard into cyber events and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Freight, account health and contribution monitored weekly by country, then scaling — more range or the next Andean market.",
  },
];

const fitRows = [
  {
    goal: "Launch on Falabella",
    fit: "Account setup, category approval, localised catalogue creation and a country-by-country launch plan.",
  },
  {
    goal: "Fix invisible listings",
    fit: "Listing management — attribute completion, localised titles and imagery rebuilds.",
  },
  {
    goal: "Improve product visibility",
    fit: "Falabella search optimization — keyword, filter and content quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus sponsored products plus campaign participation, in that order.",
  },
  {
    goal: "Expand to another country",
    fit: "Market-entry planning — local setup, pricing, fulfilment and localised listings.",
  },
  {
    goal: "Win the cyber events",
    fit: "Campaign management — event planning, pricing, stock and assets per country.",
  },
  {
    goal: "Improve sponsored efficiency",
    fit: "Sponsored restructure — targeting, budgets and campaign-window pacing.",
  },
  {
    goal: "Build the brand storefront",
    fit: "Brand presentation, storefront creative and range merchandising to department-store standard.",
  },
];

const whyUs: OpsCard[] = [
  {
    icon: "fa-solid fa-store",
    title: "Department-Store Thinking",
    items: [],
  },
  {
    icon: "fa-solid fa-globe",
    title: "Three Markets, Run Properly",
    items: [],
  },
  {
    icon: "fa-solid fa-language",
    title: "Local Spanish, Properly",
    items: [],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Fulfilment Modelled, Not Assumed",
    items: [],
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Cyber Calendar Discipline",
    items: [],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Data-Driven Optimization",
    items: [],
  },
  {
    icon: "fa-solid fa-file-invoice",
    title: "Transparent Reporting",
    items: [],
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Multi-Marketplace Capability",
    items: [],
  },
];

const whyUsBodies = [
  "Falabella shoppers expect curated brands and store-like presentation, and we merchandise to that standard.",
  "Chile, Peru and Colombia managed as distinct markets on one range plan, not one catalogue copied three times.",
  "Listings written in each country's Spanish with local terms, sizes and specifications.",
  "Seller dispatch versus platform arrangements decided on freight and delivery-promise maths, country by country.",
  "Cyber events and seasonal campaigns planned well ahead in each market rather than reactively.",
  "Product and country-level click-through, conversion, freight and returns drive decisions.",
  "Contribution after commission, freight, sponsored spend and returns, split by country.",
  "Falabella alongside Mercado Libre, Amazon and your own store, on one regional range strategy.",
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
    name: "Andina Hogar",
    sub: "Falabella Chile — home & kitchen",
    img: "/images/ebay-case-kitchenary.webp",
    alt: "Steel cooking pots on a serving tray",
    gallery: "Andina Hogar listing imagery",
    challenge: "Listings copied from another market with missing dimensions and materials, sitting low in filtered browsing despite a recognised brand.",
    services: "Catalogue management, account management and content.",
    strategy: "Localise titles and attributes for Chile, add specification graphics, refresh main imagery and storefront.",
    result: "Click-through and conversion up across the core range, with specification questions down at the next cyber event.",
    metrics: [
      { value: "+27%", label: "Campaign revenue" },
      { value: "-16%", label: "Spec questions" },
      { value: "+20%", label: "Conversion" },
    ],
  },
  {
    name: "Pacífico Moda",
    sub: "Falabella Peru — fashion & accessories",
    img: "/images/shopee-case-aurelia.webp",
    alt: "A model photographed in a dress",
    gallery: "Pacífico Moda campaign creative",
    challenge: "Sponsored spend driving traffic to listings with weak imagery and size information shoppers could not trust.",
    services: "Conversion optimization, listing management and operations.",
    strategy: "Rebuild imagery and size guidance, complete attributes, and tighten dispatch and exchange handling.",
    result: "Conversion up, exchange rate down, and margin per order improved on the same range.",
    metrics: [
      { value: "+23%", label: "Conversion" },
      { value: "-13%", label: "Exchange rate" },
      { value: "+12%", label: "Margin/order" },
    ],
  },
  {
    name: "Norte Belleza",
    sub: "Falabella Colombia — beauty & personal care",
    img: "/images/ebay-case-grooming.webp",
    alt: "Beard oil and wax styled on leather",
    gallery: "Norte Belleza campaign creative",
    challenge: "A flat sponsored budget all year, so cyber events were under-funded and slow lines kept spending.",
    services: "Sponsored management, campaign management and analytics.",
    strategy: "Make the budget follow Colombia's retail calendar and restructure sponsored products by margin band.",
    result: "Sponsored return up on similar annual spend, with most of it now deployed inside peak windows.",
    metrics: [
      { value: "2.5x", label: "Sponsored ROAS" },
      { value: "55%", label: "Spend in peaks" },
      { value: "+24%", label: "Promo revenue" },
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
    <div className="fal-card-head">
      <span className="fal-tile fal-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fal-list-card">
      <div className="fal-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FalabellaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fal-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Falabella Seller Management</Pill>
              <h1>Falabella Seller Management for Chile, Peru & Colombia</h1>
              <p className="lead">Account operations, Spanish listing quality, department-store merchandising, fulfilment, sponsored products and campaign planning — managed as one channel across Falabella's Andean markets.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fal-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Falabella audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fal-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/lazada-hero.webp"
                  alt="Shoppers walking through a busy outdoor market"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fal-hero-stats">
                {heroStats.map((s) => (
                  <div className="fal-hero-stat" key={s.label}>
                    <span className="fal-hero-stat-icon">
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
      <section className="section fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Falabella seller challenges we solve</h2>
            <p className="lead">Falabella rewards localised listings, department-store presentation and a credible delivery promise in each country. Most struggling sellers are stuck on localisation or fulfilment before sponsored products are even relevant.</p>
          </div>
          <div className="fal-prob-grid">
            {problems.map((p) => (
              <article className="fal-prob-card" key={p.title}>
                <span className="fal-tile fal-tile-orange fal-tile-lg">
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
      <section className="section section-soft fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Falabella services</h2>
            <p className="lead">Eight services covering the whole store across three countries. On Falabella, localised listing quality and brand presentation gate everything else, so that is where the work starts.</p>
          </div>
          <div className="fal-services-grid">
            {services.map((s) => (
              <article className="fal-service-card" key={s.num}>
                <p className="fal-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="fal-closing">Selling across Latin America on other marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/ecommerce-management/">eCommerce management</Link> page.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work across three country accounts. Dispatch reliability and country stock placement are the two things that most often hold a Falabella store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fal-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Falabella.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because nothing converts until attributes, sizes and imagery match how shoppers in each country filter and compare.</p>
          </div>
          <div className="fal-ops-grid">
            {catalogCards.map((c) => (
              <article className="fal-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fal-closing">On the last few Andean accounts we took on, listings had been copied between countries with sizes, voltage and vocabulary wrong for at least two of them. Localising properly is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Falabella search &amp; organic visibility</h2>
            <p className="lead">Visibility on Falabella blends relevance, imagery, price competitiveness, delivery promise and account health. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fal-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Falabella sponsored products &amp; paid growth</h2>
            <p className="lead">Sponsored budget should follow each country's retail calendar. A flat budget over-funds quiet weeks and under-funds the cyber events that actually move volume.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fal-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Brand-led by default, and campaign-heavy around cyber events. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="fal-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fal-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fal-bullets-card">
            <div className="fal-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fal-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fal-page fal-navy">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Falabella the main image, the price and the delivery promise do most of the selling.</p>
          </div>
          <div className="fal-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fal-journey-item">
                <h4 className="fal-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right fal-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fal-conv-grid">
            {conversionCards.map((c) => (
              <article className="fal-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fal-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fal-closing fal-closing-navy">Presentation below department-store standard quietly caps conversion no matter how competitive the price is. Fixing brand presentation is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer across three country accounts. Seller standing, dispatch performance and cancellation rates affect placement and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Retail on Falabella runs on cyber events, seasonal campaigns and category moments that differ by country. The calendar is concentrated, and planning starts well before each peak.</p>
          </div>
          <div className="fal-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fal-timeline-item">
                <h4 className="fal-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right fal-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fal-ops-grid">
            {campaignCards.map((c) => (
              <article className="fal-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fal-closing">Cyber events are won on stock depth in the right country and honest pricing, not on last-minute discounting. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Falabella growth process</h2>
            <p className="lead">Six steps. Localisation, attributes and imagery sit at the front, because nothing else can start until the products are complete, comparable and priced on real margin in each market.</p>
          </div>
          <div className="fal-steps-grid">
            {steps.map((s) => (
              <article className="fal-step-card" key={s.num}>
                <p className="fal-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="fal-closing">Promoting copied listings with wrong sizes and weak brand presentation is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Falabella services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="fal-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`fal-compare-row${i % 2 === 1 ? " fal-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Falabella</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="fal-why-grid">
            {whyUs.map((w, i) => (
              <article className="fal-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Falabella results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="fal-case-grid">
            {cases.map((c) => (
              <article className="fal-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="fal-case-sub">{c.sub}</p>
                <Image
                  className="fal-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="fal-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fal-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fal-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fal-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fal-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fal-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fal-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fal-case-btns">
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
      <section className="section fal-page">
        <div className="container">
          <div className="fal-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Falabella FAQs</h2>
            <p className="lead">Eight questions that come up in most Falabella conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fal-page final-cta-blue fal-cta">
        <div className="container">
          <h2>Find out what your Falabella store is actually capable of</h2>
          <p className="lead">Book a Falabella audit. We will review account health, listing quality, delivery promise, sponsored history and freight economics by country, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fal-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Falabella audit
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
