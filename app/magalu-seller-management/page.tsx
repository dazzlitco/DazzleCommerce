import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Magalu Seller Management Agency | Brazil Marketplace Growth",
  description: "Magalu seller management for Brazil: Portuguese listings, Magalu Entregas fulfilment, instalment pricing, Magalu Ads, campaign planning and account operations.",
  alternates: { canonical: "https://dazzlecommerce.com/magalu-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/magalu-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Magalu Seller Management Agency | Brazil Marketplace Growth",
    description: "Magalu seller management for Brazil: Portuguese listings, Magalu Entregas fulfilment, instalment pricing, Magalu Ads, campaign planning and account operations.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Magalu Seller Management Agency | Brazil Marketplace Growth",
    description: "Magalu seller management for Brazil: Portuguese listings, Magalu Entregas fulfilment, instalment pricing, Magalu Ads, campaign planning and account operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Who can sell on Magalu Marketplace?",
    a: "Magalu Marketplace is built around Brazilian sellers, so in practice you need a Brazilian business registration and the tax and invoicing setup that goes with it. International brands usually sell through a local entity or partner. We check your route to market before planning a launch, because the structure decides everything downstream.",
  },
  {
    q: "How is Magalu different from other Brazilian marketplaces?",
    a: "Magalu grew out of Magazine Luiza's retail stores, so shoppers arrive with department-store expectations across electronics, appliances, home, beauty and more. Brand trust, delivery promise and instalment options carry unusual weight, and the store network shapes how fulfilment and pickup are perceived.",
  },
  {
    q: "How do Magalu fees work?",
    a: "Costs generally combine a category-based commission with delivery charges that depend on the fulfilment route, plus any Magalu Ads spend you choose to run. Rates vary by category and arrangement, so we model contribution per product group before pricing rather than working from a headline rate.",
  },
  {
    q: "What is Magalu Entregas and should we use it?",
    a: "Magalu Entregas is the platform's delivery programme, with options that range from seller dispatch with platform-arranged shipping through to stock held closer to the customer, depending on eligibility. The right route depends on where stock sits in Brazil, product size and the delivery promise your category needs, so we model the options rather than assuming one.",
  },
  {
    q: "Why do instalments matter so much in Brazil?",
    a: "Brazilian shoppers routinely pay in monthly instalments on card, and the instalment amount is often the number they compare first. Pricing, promotion depth and margin all need to be read through that lens, including who carries the cost of interest-free instalments on a given offer.",
  },
  {
    q: "Do listings need to be in Portuguese?",
    a: "Yes. Titles, attributes and product information need proper Brazilian Portuguese, including local terms for sizes, voltage, measurements and use cases. Machine-translated listings from another market usually read as foreign, miss local search terms and create avoidable questions and returns.",
  },
  {
    q: "How do Magalu campaigns and sale events work?",
    a: "Magalu runs major retail moments through the year, including Black Friday and consumer-day style events, alongside category campaigns. Participation needs pricing, stock and creative ready ahead of deadlines, with discount and instalment cost modelled together so a campaign does not buy revenue at a loss.",
  },
  {
    q: "Who owns the Magalu seller account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you.",
  },
];
const heroStats = [
  {
    icon: "fa-solid fa-cart-shopping",
    value: "+29%",
    label: "Campaign revenue",
  },
  {
    icon: "fa-solid fa-truck-fast",
    value: "Faster",
    label: "Dispatch promise",
  },
  {
    icon: "fa-solid fa-chart-line",
    value: "2.6x",
    label: "Ads ROAS",
  },
  {
    icon: "fa-solid fa-star",
    value: "Healthy",
    label: "Seller standing",
  },
];

const heroChecks = [
  "Portuguese listings written for how Brazilian shoppers actually search and compare",
  "Delivery and instalment pricing modelled together, not as afterthoughts",
  "Black Friday, Dia do Consumidor and seasonal campaigns planned ahead on margin",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-language",
    title: "Listings translated, not localised",
    body: "Titles carried over from another market with literal translations, so Brazilian search terms, sizes and voltage details are missing.",
  },
  {
    icon: "fa-solid fa-credit-card",
    title: "Instalment cost ignored in pricing",
    body: "Prices set on commission alone while interest-free instalments and delivery quietly erode the margin on every order.",
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "A delivery promise that loses the sale",
    body: "Slow or expensive shipping against competitors offering faster delivery, in a market where freight cost decides baskets.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Stock in the wrong region",
    body: "Inventory concentrated far from demand, so delivery times and freight charges look uncompetitive across much of Brazil.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing without a contribution model",
    body: "Headline prices matched to competitors without commission, freight, instalments and returns in the maths.",
  },
  {
    icon: "fa-solid fa-camera",
    title: "Main images that do not explain the product",
    body: "Single packshots with no scale, dimensions or in-use imagery for appliances, electronics and home goods shoppers compare carefully.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete attributes",
    body: "Voltage, dimensions, capacity and compatibility fields left blank, so products miss filtered browsing and generate questions.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Black Friday joined too late",
    body: "Campaigns entered at the deadline with no stock cover, weak creative and discounting that was never modelled.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Ads spend on weak listings",
    body: "Magalu Ads driving traffic to listings with poor imagery and thin information, converting badly and teaching the wrong lesson.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Returns treated as bad luck",
    body: "Return and exchange reasons never analysed, so the same specification and expectation issues repeat.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Commission, freight, instalment cost and ads living outside the reporting, product by product.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person running the account alongside another job, so campaign deadlines and account notices get missed.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Magalu Account Management",
    href: "/ecommerce-management/",
    body: "Account operations, seller settings, fulfilment configuration and the weekly rhythm that keeps the store healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-box-open",
    title: "Catalogue & Listing Management",
    body: "Portuguese listing creation, attributes, variations and catalogue hygiene across general-merchandise categories.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Magalu Search Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and attribute research for how Brazilian shoppers search, filter and compare on Magalu.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Magalu Ads Management",
    href: "/ecommerce-ppc/",
    body: "Sponsored visibility structured by margin, category demand and the retail campaign calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Sale Event Management",
    body: "Black Friday, consumer-day and seasonal campaign planning, pricing, stock cover and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Main images, specification graphics, comparison content and campaign assets in Portuguese.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Main-image testing, instalment price presentation, delivery promise and review-driven trust.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Product-level performance, freight and returns analysis, contribution modelling and range expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Brazilian Portuguese keyword and filter research per category",
      "Competitor range, price and instalment-position analysis",
      "Category, attribute and documentation requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around product, specification and use-case terms",
      "Voltage, dimensions, capacity and compatibility completed in full",
      "Descriptions written for Brazilian shoppers, not translated",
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
      "Click-through and conversion by product",
      "Search and filter visibility tracking",
      "Questions, returns and exchanges by product",
      "Continuous refresh on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Account management — users, settings, category approvals and notifications",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing, instalment and competitor position monitoring",
  ],
  [
    "Storefront and brand presentation where the category supports it",
    "Operational monitoring — paused, out-of-stock and restricted listings",
    "Inventory coordination including regional stock placement",
  ],
  [
    "Fulfilment management across seller dispatch and Magalu Entregas routes",
    "Performance reporting on sales, ads spend, freight and account standing",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from how Brazilian shoppers search by product and specification",
    "Title optimization within character limits and for mobile truncation",
    "Attribute completeness, which feeds relevance and filtered browsing",
  ],
  [
    "Category placement and campaign-tag alignment",
    "Content quality — imagery, specification detail and comparison information",
    "Sales velocity, price and delivery promise as ranking inputs",
  ],
  [
    "Instalment presentation against comparable products",
    "Dispatch speed, cancellation rate and account standing as visibility factors",
    "Competitor visibility tracking by category",
  ],
];

const paidLists: string[][] = [
  [
    "Magalu Ads structure by product, margin and demand stage",
    "Sponsored targeting by category and search intent",
    "Budget management by placement and competitive position",
  ],
  [
    "Budget pacing built around Black Friday and seasonal peaks",
    "Performance analysis reviewed weekly at product level",
    "Campaign-window scaling rather than flat annual spend",
  ],
  [
    "Discount, instalment and ads interaction modelled together",
    "New-product launch support versus proven-seller scaling",
    "Advertising measured against contribution after freight and returns",
  ],
];

const healthLists: string[][] = [
  [
    "Seller standing and performance metric monitoring",
    "Listing status — paused, restricted and quality-flagged items",
    "Dispatch time, tracking and delivery performance",
  ],
  [
    "Cancellation, claim and return tracking with cause analysis",
    "Inventory and regional availability monitoring",
    "Pricing and instalment monitoring across competing sellers",
  ],
  [
    "Product compliance, invoicing and documentation maintenance",
    "Brazilian tax and regulatory awareness",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/walmart-tile-main.webp",
    alt: "A close product shot of a games controller",
    title: "Main product image",
  },
  {
    img: "/images/ebay-tile-detail.webp",
    alt: "A cylindrical product on a plain white surface",
    title: "Specification detail",
  },
  {
    img: "/images/lazada-tile-main.webp",
    alt: "A photo studio set dressed for a product shoot",
    title: "Studio product set",
  },
  {
    img: "/images/shopee-tile-variation.webp",
    alt: "A circle of colour samples arranged on a table",
    title: "Colour variations",
  },
  {
    img: "/images/walmart-tile-lifestyle.webp",
    alt: "A styled interior detail",
    title: "Home & lifestyle images",
  },
  {
    img: "/images/walmart-tile-video.webp",
    alt: "A camera on a tripod in front of a window",
    title: "Short product video",
  },
  {
    img: "/images/lazada-tile-campaign.webp",
    alt: "A large monitor on a wooden studio desk",
    title: "Campaign creative",
  },
  {
    img: "/images/shopee-tile-promo.webp",
    alt: "Working on a laptop beside a cup of coffee",
    title: "Promotion graphics",
  },
];

const creativeLists: string[][] = [
  [
    "Main images meeting platform size and background guidelines",
    "Specification and dimension graphics that answer comparison questions",
    "Scale and in-use imagery for appliances, electronics and home goods",
    "Lifestyle imagery establishing room, use and occasion",
  ],
  [
    "Colour-true variation imagery so finishes match what arrives",
    "Campaign creative produced ahead of retail-event deadlines",
    "Storefront creative maintained across peak windows",
    "Short video where the category supports demonstration",
  ],
];

const journeyLabels = [
  "Discovery",
  "Listing",
  "Order placed",
  "Delivered on promise",
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price and instalment competitiveness against comparable products",
      "Titles and attributes aligned to specification and use-case intent",
      "Bundle and kit presentation where it lifts basket value",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Main-image legibility in a fast-scrolling feed",
      "Specification, dimension and compatibility clarity",
      "Detail imagery that sets expectations before delivery",
    ],
  },
  {
    title: "Trust",
    items: [
      "Reviews and photo reviews from real buyers",
      "Brand and storefront presentation",
      "Delivery, exchange and warranty information stated clearly",
    ],
  },
  {
    title: "Delivery",
    items: [
      "Dispatch speed and tracking reliability",
      "Fulfilment route matched to region and product size",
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
      "Black Friday, consumer-day and seasonal campaign planning",
      "Category event and payday-cycle timing",
      "Stock and cash-flow planning against forecast peak volume",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Campaign participation with modelled pricing",
      "Coupons, bundles and instalment-offer construction",
      "Price-competitiveness monitoring during events",
    ],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Magalu Ads budget scaling for peak windows",
      "Campaign and category placement where available",
      "Storefront and campaign asset refresh",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution after discount, commission, freight and instalments",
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
    body: "Account health, listing quality, search visibility, ads history, freight economics and returns causes. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Portuguese keyword research, competitor and instalment-position analysis, plus a contribution model with commission, freight and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan built around the Brazilian retail calendar, with named owners, target metrics and regional stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Fix attributes, rebuild specification content and imagery, and protect seller standing before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Magalu Ads structured and paced to demand, scaled hard into retail peaks and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Freight, account health and contribution monitored weekly, then scaling — more range, new categories, or additional Brazilian channels.",
  },
];

const fitRows = [
  {
    goal: "Launch on Magalu",
    fit: "Account setup, category approval, Portuguese catalogue creation and a Brazil launch plan.",
  },
  {
    goal: "Fix invisible listings",
    fit: "Listing management — attribute completion, localised titles and imagery rebuilds.",
  },
  {
    goal: "Improve product visibility",
    fit: "Magalu search optimization — keyword, filter and content quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus Magalu Ads plus campaign participation, in that order.",
  },
  {
    goal: "Improve the delivery promise",
    fit: "Fulfilment work — route selection, regional stock and dispatch discipline.",
  },
  {
    goal: "Win Black Friday",
    fit: "Campaign management — event planning, instalment-aware pricing, stock and assets.",
  },
  {
    goal: "Improve ads efficiency",
    fit: "Magalu Ads restructure — targeting, budgets and campaign-window pacing.",
  },
  {
    goal: "Expand categories",
    fit: "Multi-category strategy across electronics, home, beauty and more on one range plan.",
  },
];

const whyUs: OpsCard[] = [
  {
    icon: "fa-solid fa-store",
    title: "Marketplace-Focused Expertise",
    items: [],
  },
  {
    icon: "fa-solid fa-language",
    title: "Brazilian Portuguese, Properly",
    items: [],
  },
  {
    icon: "fa-solid fa-credit-card",
    title: "Instalments in the Maths",
    items: [],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Fulfilment Modelled, Not Assumed",
    items: [],
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Retail Calendar Discipline",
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
  "Magalu behaves differently from a general marketplace listing feed, and we work to how Brazilian shoppers actually compare and buy.",
  "Listings written in local Portuguese with local terms, sizes and specifications — not translated from another market.",
  "Pricing and promotions modelled with instalment cost included, because that is the number shoppers compare.",
  "Seller dispatch versus Magalu Entregas routes decided on freight and delivery-promise maths, region by region.",
  "Black Friday and seasonal campaigns planned well ahead rather than reactively.",
  "Product-level click-through, conversion, freight and returns drive decisions rather than category folklore.",
  "Contribution after commission, freight, instalments, ads and returns — less flattering, more useful.",
  "Magalu alongside Mercado Libre, Amazon Brazil, your own store and other channels, on one range strategy.",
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
    name: "Casa Prisma",
    sub: "Magalu — home & kitchen",
    img: "/images/walmart-case-kitchenary.webp",
    alt: "Cooking pots on a gas hob",
    gallery: "Casa Prisma listing imagery",
    challenge: "Translated listings with missing dimensions and capacity attributes, sitting low in filtered browsing despite competitive pricing.",
    services: "Catalogue management, account management and content.",
    strategy: "Rebuild attributes and titles in Brazilian Portuguese, add specification graphics, refresh main imagery.",
    result: "Click-through and conversion up across the core range, with specification questions down at the next campaign.",
    metrics: [
      { value: "+29%", label: "Campaign revenue" },
      { value: "-17%", label: "Spec questions" },
      { value: "+21%", label: "Conversion" },
    ],
  },
  {
    name: "Vetor Audio",
    sub: "Magalu — consumer electronics",
    img: "/images/walmart-case-vac.webp",
    alt: "A labelled bottle photographed against a plain backdrop",
    gallery: "Vetor Audio campaign creative",
    challenge: "Ads spend driving traffic to listings with weak imagery and an uncompetitive delivery promise from a single distant warehouse.",
    services: "Conversion optimization, fulfilment review and operations.",
    strategy: "Rebuild imagery and product information, complete attributes, and rework stock placement and dispatch.",
    result: "Conversion up, cancellation rate down, and margin per order improved on the same range.",
    metrics: [
      { value: "+24%", label: "Conversion" },
      { value: "-14%", label: "Cancellations" },
      { value: "+13%", label: "Margin/order" },
    ],
  },
  {
    name: "Lume Beleza",
    sub: "Magalu — beauty & personal care",
    img: "/images/shopee-case-nutriblend.webp",
    alt: "A supplement container photographed with water splashes",
    gallery: "Lume Beleza campaign creative",
    challenge: "A flat ads budget all year, so retail peaks were under-funded and slow lines kept spending.",
    services: "Magalu Ads management, campaign management and analytics.",
    strategy: "Make the budget follow the retail calendar and restructure ads by margin band.",
    result: "Ads return up on similar annual spend, with most of it now deployed inside peak windows.",
    metrics: [
      { value: "2.6x", label: "Ads ROAS" },
      { value: "57%", label: "Spend in peaks" },
      { value: "+25%", label: "Promo revenue" },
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
    <div className="mgl-card-head">
      <span className="mgl-tile mgl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mgl-list-card">
      <div className="mgl-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MagaluSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mgl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Magalu Seller Management</Pill>
              <h1>Magalu Seller Management for Brands Selling in Brazil</h1>
              <p className="lead">Account operations, Portuguese listing quality, delivery promise, instalment-aware pricing, Magalu Ads and campaign planning — managed as one channel for Brazil's general-merchandise marketplace.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mgl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Magalu audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mgl-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/walmart-hero.webp"
                  alt="Retail store aisle with fully stocked shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mgl-hero-stats">
                {heroStats.map((s) => (
                  <div className="mgl-hero-stat" key={s.label}>
                    <span className="mgl-hero-stat-icon">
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
      <section className="section mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Magalu seller challenges we solve</h2>
            <p className="lead">Magalu rewards localised listings, a credible delivery promise and instalment-aware pricing. Most struggling sellers are stuck on localisation, freight or pricing before ads are even relevant.</p>
          </div>
          <div className="mgl-prob-grid">
            {problems.map((p) => (
              <article className="mgl-prob-card" key={p.title}>
                <span className="mgl-tile mgl-tile-orange mgl-tile-lg">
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
      <section className="section section-soft mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Magalu services</h2>
            <p className="lead">Eight services covering the whole store. On Magalu, Portuguese listing quality and the delivery promise gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mgl-services-grid">
            {services.map((s) => (
              <article className="mgl-service-card" key={s.num}>
                <p className="mgl-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mgl-closing">Selling in Brazil on other marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/ecommerce-management/">eCommerce management</Link> page.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Dispatch reliability and regional stock placement are the two things that most often hold a Magalu store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mgl-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Magalu.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because nothing converts until attributes, specifications and imagery match how Brazilian shoppers filter and compare.</p>
          </div>
          <div className="mgl-ops-grid">
            {catalogCards.map((c) => (
              <article className="mgl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mgl-closing">On the last few Brazilian accounts we took on, a large share of listings were translated rather than localised, with specification attributes missing. Fixing both is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Magalu search &amp; organic visibility</h2>
            <p className="lead">Visibility on Magalu blends relevance, imagery, price and instalment competitiveness, delivery promise and account health. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mgl-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Magalu Ads &amp; paid growth</h2>
            <p className="lead">Ads budget should follow the Brazilian retail calendar. A flat budget over-funds quiet weeks and under-funds Black Friday and the peaks that actually move volume.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mgl-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Specification-led by default, and campaign-heavy around retail peaks. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mgl-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mgl-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mgl-bullets-card">
            <div className="mgl-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mgl-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mgl-page mgl-navy">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Magalu the main image, the instalment price and the delivery promise do most of the selling.</p>
          </div>
          <div className="mgl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mgl-journey-item">
                <h4 className="mgl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right mgl-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mgl-conv-grid">
            {conversionCards.map((c) => (
              <article className="mgl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mgl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mgl-closing mgl-closing-navy">An uncompetitive delivery promise quietly caps conversion no matter how good the imagery is. Fixing freight and dispatch is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Seller standing, dispatch performance and cancellation rates affect placement and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Retail on Magalu runs on Black Friday, consumer-day moments and seasonal campaigns. The calendar is concentrated, and planning starts well before each peak.</p>
          </div>
          <div className="mgl-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mgl-timeline-item">
                <h4 className="mgl-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right mgl-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mgl-ops-grid">
            {campaignCards.map((c) => (
              <article className="mgl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mgl-closing">Retail peaks in Brazil are won on stock depth, freight readiness and honest instalment pricing, not on last-minute discounting. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Magalu growth process</h2>
            <p className="lead">Six steps. Localisation, specifications and imagery sit at the front, because nothing else can start until the products are complete, comparable and priced on real margin.</p>
          </div>
          <div className="mgl-steps-grid">
            {steps.map((s) => (
              <article className="mgl-step-card" key={s.num}>
                <p className="mgl-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mgl-closing">Promoting translated listings with missing attributes and a weak delivery promise is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Magalu services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="mgl-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`mgl-compare-row${i % 2 === 1 ? " mgl-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Magalu</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mgl-why-grid">
            {whyUs.map((w, i) => (
              <article className="mgl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Magalu results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mgl-case-grid">
            {cases.map((c) => (
              <article className="mgl-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="mgl-case-sub">{c.sub}</p>
                <Image
                  className="mgl-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="mgl-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mgl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mgl-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mgl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mgl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mgl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mgl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mgl-case-btns">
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
      <section className="section mgl-page">
        <div className="container">
          <div className="mgl-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Magalu FAQs</h2>
            <p className="lead">Eight questions that come up in most Magalu conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mgl-page final-cta-blue mgl-cta">
        <div className="container">
          <h2>Find out what your Magalu store is actually capable of</h2>
          <p className="lead">Book a Magalu audit. We will review account health, listing quality, delivery promise, ads history and freight economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mgl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Magalu audit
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
