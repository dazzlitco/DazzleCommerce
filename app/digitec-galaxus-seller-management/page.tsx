import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Digitec Galaxus Seller Management Agency | Swiss Marketplace",
  description:
    "Digitec Galaxus seller management for Switzerland: curated merchant onboarding support, multilingual product data, pricing in CHF, fulfilment, service quality and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/digitec-galaxus-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/digitec-galaxus-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Digitec Galaxus Seller Management Agency | Swiss Marketplace",
    description:
      "Digitec Galaxus seller management for Switzerland: curated merchant onboarding support, multilingual product data, pricing in CHF, fulfilment, service quality and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digitec Galaxus Seller Management Agency | Swiss Marketplace",
    description:
      "Digitec Galaxus seller management for Switzerland: curated merchant onboarding support, multilingual product data, pricing in CHF, fulfilment, service quality and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Can any seller join Digitec Galaxus?",
    a: "No — this is a curated merchant model, not an open self-serve marketplace. Assortment fit, data quality and service capability are assessed as part of onboarding, and not every range is accepted. We check fit against the current merchant route before planning a launch, and we will say plainly if another Swiss channel suits you better.",
  },
  {
    q: "What is the difference between digitec and Galaxus?",
    a: "Digitec is the electronics-led shop, while Galaxus carries the wider general range across home, sport, beauty, toys and more. Which storefront a product belongs in depends on category, and we plan assortment and content accordingly rather than duplicating listings.",
  },
  {
    q: "How do merchant fees and margins work?",
    a: "Costs generally sit inside the commercial terms agreed for the merchant arrangement — margin or commission structures, logistics and any promotional participation — varying by category and agreement. We build a contribution model in CHF per product group before pricing, with delivery, returns and cross-border costs included.",
  },
  {
    q: "What about Swiss VAT, customs and delivery from outside Switzerland?",
    a: "Switzerland sits outside the EU customs and VAT area, so importing stock, Swiss VAT registration and returns handling need planning before the first order, not after. We model landed cost and the delivery promise together, because a cheap headline price that arrives slowly with surprise charges destroys reviews.",
  },
  {
    q: "Which languages does content need?",
    a: "German is the largest language region, with French and Italian also served. We prioritise complete, well-written German product data first, then extend French and Italian coverage by category importance rather than machine-translating everything thinly.",
  },
  {
    q: "How do promotions and sale events work?",
    a: "Seasonal campaigns and major retail moments run through the year. Participation needs pricing, stock cover and multilingual content prepared ahead of deadlines, with discount depth modelled against agreed terms and returns.",
  },
  {
    q: "Why do reviews and service quality matter so much here?",
    a: "Swiss shoppers read product reviews and merchant ratings closely, and service responsiveness is part of the offer. Accurate availability, honest delivery times and fast, helpful answers protect both conversion and merchant standing.",
  },
  {
    q: "Who owns the merchant account and product data?",
    a: "You do, always. We work under our own user permissions wherever the arrangement allows. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you.",
  },
];

const heroStats = [
  {
    icon: "fa-solid fa-location-dot",
    value: "CH",
    label: "Swiss market focus",
  },
  {
    icon: "fa-solid fa-language",
    value: "DE · FR · IT",
    label: "Content languages",
  },
  {
    icon: "fa-solid fa-tags",
    value: "Modelled",
    label: "CHF pricing",
  },
  {
    icon: "fa-solid fa-star",
    value: "Healthy",
    label: "Merchant standing",
  },
];

const heroChecks = [
  "Curated-merchant reality checked first — assortment fit and onboarding route before any launch promise",
  "Product data and content prepared for German, French and Italian shoppers",
  "Swiss delivery, returns, VAT and customs economics modelled before pricing is set",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-handshake",
    title: "Assuming an open marketplace",
    body: "Treating Digitec Galaxus like a self-serve marketplace anyone can join, then losing months when curated merchant onboarding works differently.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete product data",
    body: "Missing specifications, dimensions or compatibility fields, so products vanish from filtered comparison where Swiss shoppers decide.",
  },
  {
    icon: "fa-solid fa-language",
    title: "Single-language content",
    body: "German-only listings in a country that also shops in French and Italian, quietly capping reach in two language regions.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "CHF pricing without landed cost",
    body: "Prices converted from euros with customs, Swiss VAT, delivery and returns left out, so margin disappears after launch.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Availability that cannot be trusted",
    body: "Stock feeds lagging reality, so bestsellers show as available until checkout — or sit hidden while units gather dust.",
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Delivery promises that slip",
    body: "Cross-border dispatch and Swiss delivery expectations missed, turning a strong price into a poor rating.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Peak moments joined too late",
    body: "Campaigns entered at the deadline with no stock cover, thin content and discounting that was never modelled.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Promotion spend on weak listings",
    body: "Paid visibility driving traffic to listings with poor imagery and missing data, converting badly and teaching the wrong lesson.",
  },
  {
    icon: "fa-solid fa-camera",
    title: "Images that hide the product",
    body: "Single packshots with no scale, detail or in-use context for shoppers comparing near-identical products.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Compliance and warranty gaps",
    body: "Labelling, safety, energy and warranty information unclear for Swiss consumer expectations.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Merchant terms, logistics, promotion cost and returns living outside the reporting, product group by product group.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person running the account alongside another job, so deadlines, data fixes and merchant notices get missed.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Digitec Galaxus Account Management",
    href: "/ecommerce-management/",
    body: "Merchant operations, settings, fulfilment configuration and the weekly rhythm that keeps the range healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-box-open",
    title: "Assortment & Listing Management",
    body: "Range planning, listing creation, product data, variations and catalogue hygiene across both storefronts.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Search & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword, filter and specification research for how Swiss shoppers compare and choose in three languages.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Promotion & Advertising",
    href: "/ecommerce-ppc/",
    body: "Promotional participation and paid visibility structured by margin, stock cover and the retail calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Sale Event Management",
    body: "Seasonal campaign planning, CHF pricing, stock cover and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Product imagery, specification graphics, comparison content and campaign assets in German, French and Italian.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Main-image testing, price presentation, data clarity and review-driven trust.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Product-level performance, returns analysis, contribution modelling and range expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "German, French and Italian keyword and filter research per category",
      "Competitor range and CHF price-position analysis",
      "Category, data and compliance requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around product, key specification and use case",
      "Dimensions, materials, compatibility and in-the-box detail completed in full",
      "Descriptions written for Swiss shoppers, not translated literally",
      "Attributes completed to category requirement",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Listing creation and quality management",
      "Model, colour and size variation structure",
      "Correct digitec versus Galaxus category placement",
      "Image compliance with platform guidelines",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Click-through and conversion by product",
      "Search and filter visibility tracking by language region",
      "Returns rate by product and reason",
      "Continuous refresh on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
    [
      "Merchant account management — users, settings, approvals and notifications",
      "Listing publication, quality monitoring and issue resolution",
      "CHF pricing, promotion and competitor position monitoring",
    ],
    [
      "Brand presentation where the arrangement supports it",
      "Operational monitoring — paused, unavailable and restricted listings",
      "Inventory coordination including peak-season stock planning",
    ],
    [
      "Fulfilment management across Swiss stock and cross-border routes",
      "Performance reporting on sales, promotion, returns and merchant standing",
      "Ongoing optimization queued weekly and prioritised by likely revenue impact",
    ],
  ];

const organicLists: string[][] = [
    [
      "Keyword research from how Swiss shoppers search by product and specification",
      "Title optimization within character limits and for mobile truncation",
      "Attribute completeness, which feeds relevance and filtered comparison",
    ],
    [
      "Category placement and filter alignment in the right storefront",
      "Content quality — imagery, data depth and review strength",
      "Availability and sales velocity as ranking inputs",
    ],
    [
      "CHF price position against comparable products",
      "Dispatch speed, returns rate and merchant standing as visibility factors",
      "Competitor visibility tracking by category and language",
    ],
  ];

const paidLists: string[][] = [
    [
      "Promotion structure by product, margin and stock position",
      "Paid visibility targeting by category and search intent where available",
      "Budget management by placement and competitive position",
    ],
    [
      "Budget pacing built around seasonal campaigns and major retail moments",
      "Performance analysis reviewed weekly at product level",
      "Campaign-window scaling rather than flat annual spend",
    ],
    [
      "Discount and promotion interaction modelled together",
      "New-line launch support versus proven-line scaling",
      "Advertising measured against contribution after returns",
    ],
  ];

const healthLists: string[][] = [
    [
      "Merchant standing and performance metric monitoring",
      "Listing status — paused, restricted and quality-flagged items",
      "Dispatch time and Swiss delivery performance",
    ],
    [
      "Cancellation, claim and return tracking with cause analysis",
      "Inventory and availability accuracy monitoring",
      "Service responsiveness and review monitoring",
    ],
    [
      "Product compliance, labelling and warranty maintenance",
      "Swiss VAT, customs and regulatory awareness",
      "Operational reporting with an exception list rather than a data dump",
    ],
  ];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/fur-merchandising.webp",
    alt: "A styled living room with a white sofa and armchairs",
    title: "Home & living ranges",
  },
  {
    img: "/images/sft-merchandising.webp",
    alt: "Dumbbells and a resistance band laid out on a wooden surface",
    title: "Sport & fitness",
  },
  {
    img: "/images/bty-merchandising.webp",
    alt: "Skincare products and a jade roller laid out as a daily routine",
    title: "Beauty & care",
  },
  {
    img: "/images/jwl-merchandising.webp",
    alt: "A jeweller working on a piece at a workbench",
    title: "Watches & jewellery detail",
  },
  {
    img: "/images/noon-tile-lifestyle.webp",
    alt: "Opening a drawer of neatly organised homeware",
    title: "Homeware in use",
  },
  {
    img: "/images/aliexpress-tile-lifestyle.webp",
    alt: "A living room styled for a lifestyle shot",
    title: "Lifestyle imagery",
  },
  {
    img: "/images/fur-delivery.webp",
    alt: "A delivery driver unloading furniture from the back of a truck",
    title: "Swiss delivery promise",
  },
  {
    img: "/images/hlt-hero.webp",
    alt: "A row of supplement and vitamin bottles on a shelf",
    title: "Health & nutrition",
  },
];

const creativeLists: string[][] = [
    [
      "Product imagery meeting platform size and background guidelines",
      "Specification and dimension graphics that answer comparison questions",
      "Scale and detail close-ups for expectation setting",
      "Lifestyle imagery establishing real-world use",
    ],
    [
      "Colour-true variation imagery so finishes match what arrives",
      "Campaign creative produced ahead of deadlines in three languages",
      "Brand and range creative maintained across peak windows",
      "Short product video where the category supports it",
    ],
  ];

const journeyLabels = [
  "Discovery",
  "Comparison",
  "Order placed",
  "Delivered & kept",
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "CHF price competitiveness against comparable products",
      "Titles and attributes aligned to specification intent",
      "Bundle and accessory presentation",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Main-image clarity against near-identical rivals",
      "Product data completeness and readability",
      "Dimensions and in-the-box detail up front",
    ],
  },
  {
    title: "Trust",
    items: [
      "Reviews and ratings from real buyers",
      "Warranty and returns information stated clearly",
      "Brand and merchant presentation",
    ],
  },
  {
    title: "Delivery",
    items: [
      "Dispatch speed and Swiss delivery reliability",
      "Fulfilment route matched to stock location",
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
      "Seasonal campaign and major retail moment planning",
      "New-line launch and category peak timing",
      "Stock and cash-flow planning against forecast peak volume",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Campaign participation with modelled CHF pricing",
      "Bundles and accessory attach construction",
      "Price-competitiveness monitoring during events",
    ],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Promotion budget scaling for peak windows",
      "Campaign and category placement where available",
      "Range and campaign asset refresh in three languages",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution after discount, terms, delivery and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next launch and event cycle",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Merchant fit, catalogue quality, language coverage, search visibility, returns causes and Swiss fulfilment economics. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword and competitor research across language regions, CHF price-position analysis, plus a contribution model with landed cost and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "An annual plan built around launches, seasons and sale moments, with named owners, target metrics and stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Complete product data, rebuild multilingual content and imagery, and protect merchant standing before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Promotion structured and paced to the retail calendar, scaled hard into peak moments and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Returns, merchant health and contribution monitored weekly, then scaling — more lines, new categories, or wider language coverage.",
  },
];

const fitRows = [
  {
    goal: "Check merchant fit",
    fit: "Assortment and service-capability review, with an honest verdict on the curated route before you invest.",
  },
  {
    goal: "Launch in Switzerland",
    fit: "Merchant onboarding support, catalogue creation and a multilingual launch plan.",
  },
  {
    goal: "Fix invisible listings",
    fit: "Listing management — data completion, localised titles and imagery rebuilds.",
  },
  {
    goal: "Improve product visibility",
    fit: "Search optimization — keyword, filter and content quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus promotion plus campaign participation, in that order.",
  },
  {
    goal: "Sort Swiss fulfilment",
    fit: "Landed-cost, VAT, customs and delivery-promise modelling before pricing is set.",
  },
  {
    goal: "Win the peak moments",
    fit: "Campaign management — event planning, CHF pricing, stock cover and assets.",
  },
  {
    goal: "Expand categories",
    fit: "Multi-category strategy across digitec electronics and Galaxus general ranges on one plan.",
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
    title: "Multilingual Content",
    items: [
    ],
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Data Quality First",
    items: [
    ],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Swiss Fulfilment Modelled",
    items: [
    ],
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Retail Calendar Discipline",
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
  "Digitec Galaxus behaves differently from open marketplaces, and we work to how its curated merchant model actually operates.",
  "German, French and Italian listings written for how shoppers in each language region search and compare.",
  "Specifications and attributes completed before promotion spend, because comparison decides the sale.",
  "Swiss stock versus cross-border dispatch decided on landed-cost maths, not assumption.",
  "Seasonal campaigns and major moments planned well ahead rather than reactively.",
  "Product-level click-through, conversion and returns drive decisions rather than category folklore.",
  "Contribution after merchant terms, delivery, promotion and returns — less flattering, more useful.",
  "Digitec Galaxus alongside Amazon, your own store and other European channels, on one range strategy.",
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
    name: "Alpenhaus",
    sub: "Galaxus — home & living",
    img: "/images/fur-acquisition.webp",
    alt: "A furnished living room with artwork on the wall",
    gallery: "Alpenhaus range creative",
    challenge: "A home range with thin product data and German-only content, sitting low in filtered comparison despite fair CHF pricing.",
    services: "Catalogue management, account management and content.",
    strategy: "Complete dimensions and materials data, extend French and Italian content on core lines, refresh main imagery.",
    result: "Click-through and conversion improved across the core range, with avoidable returns down at the next peak moment.",
    metrics: [
      { value: "Up", label: "Campaign revenue" },
      { value: "Down", label: "Avoidable returns" },
      { value: "Up", label: "Conversion" },
    ],
  },
  {
    name: "Kochwerk",
    sub: "Galaxus — kitchen",
    img: "/images/jumia-case-kanto.webp",
    alt: "Three stainless steel pans on white tiles",
    gallery: "Kochwerk listing imagery",
    challenge: "Promotion spend driving traffic to listings with weak imagery and unclear compatibility and care information.",
    services: "Conversion optimization, listing management and operations.",
    strategy: "Rebuild imagery and product information, complete attributes, and tighten availability and dispatch handling.",
    result: "Conversion improved, claim rate fell, and margin per order strengthened on the same range.",
    metrics: [
      { value: "Up", label: "Conversion" },
      { value: "Down", label: "Claim rate" },
      { value: "Stronger", label: "Margin per order" },
    ],
  },
  {
    name: "Trailform",
    sub: "Galaxus — sport & outdoor",
    img: "/images/walmart-case-harvest.webp",
    alt: "Stacked plastic stock crates",
    gallery: "Trailform availability work",
    challenge: "A flat promotion budget all year, so seasonal peaks were under-funded and slow lines kept spending.",
    services: "Promotion management, campaign management and analytics.",
    strategy: "Make the budget follow the Swiss retail calendar and restructure promotion by margin band and stock cover.",
    result: "Promotion return improved on similar annual spend, with most of it now deployed inside peak windows.",
    metrics: [
      { value: "Stronger", label: "Promotion return" },
      { value: "Focused", label: "Spend in peaks" },
      { value: "Up", label: "Promo revenue" },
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
    <div className="dgt-card-head">
      <span className="dgt-tile dgt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dgt-list-card">
      <div className="dgt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DigitecGalaxusSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dgt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Digitec Galaxus Seller Management</Pill>
              <h1>Digitec Galaxus Seller Management for Brands Selling in Switzerland</h1>
              <p className="lead">Curated-merchant guidance, multilingual catalogue quality, CHF pricing discipline, Swiss fulfilment and service operations — managed as one channel across electronics and general ranges.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dgt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Digitec Galaxus audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dgt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A modern living room furnished around a large window"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dgt-hero-stats">
                {heroStats.map((s) => (
                  <div className="dgt-hero-stat" key={s.label}>
                    <span className="dgt-hero-stat-icon">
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
      <section className="section dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Digitec Galaxus seller challenges we solve</h2>
            <p className="lead">Swiss shoppers expect complete product data, honest availability and service that answers. Most struggling merchants are held back by data quality, language coverage or cross-border economics before promotion is even relevant.</p>
          </div>
          <div className="dgt-prob-grid">
            {problems.map((p) => (
              <article className="dgt-prob-card" key={p.title}>
                <span className="dgt-tile dgt-tile-orange dgt-tile-lg">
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
      <section className="section section-soft dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Digitec Galaxus services</h2>
            <p className="lead">Eight services covering the whole merchant presence. On Digitec Galaxus, curated assortment fit, data quality and service standards gate everything else, so that is where the work starts.</p>
          </div>
          <div className="dgt-services-grid">
            {services.map((s) => (
              <article className="dgt-service-card" key={s.num}>
                <p className="dgt-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dgt-closing">Selling in other European markets too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/marketplace-management-marketing/">marketplace management</Link> page.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Accurate availability and dependable Swiss delivery are the two things that most often hold a merchant range back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dgt-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Digitec Galaxus.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because shoppers compare specifications, reviews and delivery options across German, French and Italian content.</p>
          </div>
          <div className="dgt-ops-grid">
            {catalogCards.map((c) => (
              <article className="dgt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dgt-closing">On the last few Swiss ranges we took on, a large share of listings had incomplete data and single-language content. Fixing both is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Digitec Galaxus search &amp; organic visibility</h2>
            <p className="lead">Visibility blends relevance, data completeness, price position in CHF, availability and merchant performance. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dgt-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Digitec Galaxus promotion &amp; paid growth</h2>
            <p className="lead">Promotional activity should follow the Swiss retail calendar and stock position. Discounting lines that are already short on stock, or invisible in search, wastes margin.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dgt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Data-led by default, and multilingual throughout. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="dgt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dgt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dgt-bullets-card">
            <div className="dgt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dgt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dgt-page dgt-navy">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and here the product data, the CHF price and the delivery promise do most of the selling.</p>
          </div>
          <div className="dgt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dgt-journey-item">
                <h4 className="dgt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right dgt-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dgt-conv-grid">
            {conversionCards.map((c) => (
              <article className="dgt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dgt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dgt-closing dgt-closing-navy">Incomplete product data quietly caps conversion no matter how sharp the CHF price is. Completing what shoppers compare on is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Availability accuracy, dispatch performance and service responsiveness affect placement and merchant standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Swiss retail runs on seasonal category peaks, major sale moments and Christmas. Planning starts well before each one, in every language region.</p>
          </div>
          <div className="dgt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dgt-timeline-item">
                <h4 className="dgt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right dgt-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dgt-ops-grid">
            {campaignCards.map((c) => (
              <article className="dgt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dgt-closing">Peak moments are won on stock cover and accurate Swiss delivery promises, not on last-minute discounting. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Digitec Galaxus growth process</h2>
            <p className="lead">Six steps. Merchant fit, data and Swiss fulfilment sit at the front, because nothing else can start until the products are complete, localised and priced on real margin.</p>
          </div>
          <div className="dgt-steps-grid">
            {steps.map((s) => (
              <article className="dgt-step-card" key={s.num}>
                <p className="dgt-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dgt-closing">Promoting listings with incomplete data and unreliable availability is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Digitec Galaxus services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most merchants need two of these, not eight.</p>
          </div>
          <div className="dgt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`dgt-compare-row${i % 2 === 1 ? " dgt-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Digitec Galaxus</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="dgt-why-grid">
            {whyUs.map((w, i) => (
              <article className="dgt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Digitec Galaxus results &amp; case studies</h2>
            <p className="lead">Three ranges with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="dgt-case-grid">
            {cases.map((c) => (
              <article className="dgt-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="dgt-case-sub">{c.sub}</p>
                <Image
                  className="dgt-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="dgt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dgt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dgt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dgt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dgt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dgt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dgt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dgt-case-btns">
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
      <section className="section dgt-page">
        <div className="container">
          <div className="dgt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Digitec Galaxus FAQs</h2>
            <p className="lead">Eight questions that come up in most Digitec Galaxus conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dgt-page final-cta-blue dgt-cta">
        <div className="container">
          <h2>Find out whether Digitec Galaxus is the right Swiss route for your range</h2>
          <p className="lead">Book a Digitec Galaxus audit. We will review merchant fit, catalogue and data quality, language coverage, CHF pricing and Swiss fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dgt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Digitec Galaxus audit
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
