import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Alza Seller Management Agency | Czech & Slovak Marketplace",
  description:
    "Alza seller management for Czech and Slovak shoppers: partner onboarding support, electronics-led listings, Czech and Slovak content, pricing, fulfilment and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/alza-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/alza-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Alza Seller Management Agency | Czech & Slovak Marketplace",
    description:
      "Alza seller management for Czech and Slovak shoppers: partner onboarding support, electronics-led listings, Czech and Slovak content, pricing, fulfilment and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alza Seller Management Agency | Czech & Slovak Marketplace",
    description:
      "Alza seller management for Czech and Slovak shoppers: partner onboarding support, electronics-led listings, Czech and Slovak content, pricing, fulfilment and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Can anyone sell on Alza as a third-party seller?",
    a: "Not in the open, self-serve way some marketplaces allow. Alza works largely through partner and supplier arrangements, so eligibility, category fit and assortment approval come first. We check whether your range and business setup fit the current partner route before planning a launch, and we will tell you plainly if another channel suits you better.",
  },
  {
    q: "Which markets does Alza cover?",
    a: "Alza is rooted in Czechia and Slovakia, with a wider Central European footprint depending on category and arrangement. We plan Czech and Slovak content, pricing and delivery promises separately rather than treating them as one market with two currencies.",
  },
  {
    q: "How do Alza partner fees and margins work?",
    a: "Costs generally sit inside the commercial terms agreed for the partner arrangement — margin or commission structures, logistics and any promotional participation — and the detail varies by category and agreement. We build a contribution model per product group before pricing, so delivery and returns are never left out of the maths.",
  },
  {
    q: "What fulfilment options are available?",
    a: "Depending on the arrangement, stock may flow through Alza logistics, partner dispatch, or a mix, with pickup-point and fast-delivery expectations shaping what shoppers choose. The right route depends on where stock sits and the delivery promise in each market, so we model both rather than assuming one.",
  },
  {
    q: "Why do specifications matter so much on Alza?",
    a: "The shopper arrives comparing models side by side. Complete specification tables, compatibility information and honest accessory or in-the-box detail reduce hesitation, wrong purchases and returns — and they feed the filters shoppers actually use.",
  },
  {
    q: "Can we sell beyond electronics?",
    a: "Yes, the range extends well beyond electronics into home, hobby, beauty, toys and other general categories, subject to partner approval and product compliance. Electronics-led discipline — data completeness and availability accuracy — still applies in every category.",
  },
  {
    q: "How do promotions and sale events work?",
    a: "Seasonal campaigns and major retail moments run through the year. Participation needs pricing, stock cover and content prepared ahead of deadlines, with discount depth modelled against agreed terms and returns so a campaign does not buy revenue at a loss.",
  },
  {
    q: "Who owns the partner account and product data?",
    a: "You do, always. We work under our own user permissions wherever the arrangement allows. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you.",
  },
];

const heroStats = [
  {
    icon: "fa-solid fa-location-dot",
    value: "CZ + SK",
    label: "Core markets",
  },
  {
    icon: "fa-solid fa-list-check",
    value: "Complete",
    label: "Specifications",
  },
  {
    icon: "fa-solid fa-tags",
    value: "Modelled",
    label: "Partner pricing",
  },
  {
    icon: "fa-solid fa-star",
    value: "Healthy",
    label: "Account standing",
  },
];

const heroChecks = [
  "Partner-model reality checked first — eligibility and assortment fit before any launch promise",
  "Specification-led listings in Czech and Slovak that answer comparison shoppers properly",
  "Pricing, availability and delivery promises kept accurate across both markets",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-handshake",
    title: "Assuming an open marketplace",
    body: "Treating Alza like a self-serve marketplace anyone can join, then losing months when the partner route and assortment approval turn out to work differently.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete specification tables",
    body: "Missing dimensions, compatibility, connectivity or in-the-box fields, so products vanish from filtered comparison where shoppers decide.",
  },
  {
    icon: "fa-solid fa-language",
    title: "Machine-translated Czech and Slovak",
    body: "Product copy translated word for word, with wrong technical terms and units, undermining trust in both markets at once.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing without a contribution model",
    body: "Prices set on product cost alone, with partner terms, delivery, returns and promotion participation quietly erasing the margin.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Availability that cannot be trusted",
    body: "Stock feeds lagging reality, so bestsellers show as available until checkout — or sit hidden while units gather dust.",
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Delivery promises that slip",
    body: "Dispatch cut-offs and pickup expectations missed, turning a strong price into a poor review and a weaker partner standing.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Peak events joined too late",
    body: "Campaigns entered at the deadline with no stock cover, thin content and discounting that was never modelled.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Promotion spend on weak listings",
    body: "Paid visibility driving traffic to listings with poor imagery and missing specifications, converting badly and teaching the wrong lesson.",
  },
  {
    icon: "fa-solid fa-camera",
    title: "Images that hide the product",
    body: "Single packshots with no scale, ports, accessories or in-use context for shoppers comparing near-identical models.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Compliance and warranty gaps",
    body: "Labelling, energy, safety and warranty information missing or unclear for Czech and Slovak consumer expectations.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Partner terms, logistics, promotion cost and returns living outside the reporting, product group by product group.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person running the account alongside another job, so deadlines, data fixes and partner notices get missed.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Alza Account Management",
    href: "/ecommerce-management/",
    body: "Partner operations, settings, fulfilment configuration and the weekly rhythm that keeps the range healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-microchip",
    title: "Assortment & Listing Management",
    body: "Range planning, listing creation, specifications, variations and catalogue hygiene for electronics-led catalogues.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Alza Search & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword, filter and specification research for how Czech and Slovak shoppers compare and choose.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Alza Promotion & Advertising",
    href: "/ecommerce-ppc/",
    body: "Promotional participation and paid visibility structured by margin, stock cover and the retail calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Sale Event Management",
    body: "Seasonal campaign planning, pricing, stock cover and post-campaign analysis for both markets.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Product imagery, specification graphics, comparison content and campaign assets in Czech and Slovak.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Main-image testing, price presentation, specification clarity and review-driven trust.",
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
      "Czech and Slovak keyword and filter research per category",
      "Competitor range and price-position analysis",
      "Category, specification and compliance requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around model, key specification and use case",
      "Compatibility, connectivity and in-the-box detail completed in full",
      "Czech and Slovak descriptions written for local shoppers, not translated literally",
      "Attributes completed to category requirement",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Listing creation and quality management",
      "Model, colour and capacity variation structure",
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
      "Returns rate by product and reason",
      "Continuous refresh on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
    [
      "Partner account management — users, settings, approvals and notifications",
      "Listing publication, quality monitoring and issue resolution",
      "Pricing, promotion and competitor position monitoring",
    ],
    [
      "Brand presentation where the arrangement supports it",
      "Operational monitoring — paused, unavailable and restricted listings",
      "Inventory coordination including peak-season stock planning",
    ],
    [
      "Fulfilment management across partner dispatch and Alza logistics routes",
      "Performance reporting on sales, promotion, returns and partner standing",
      "Ongoing optimization queued weekly and prioritised by likely revenue impact",
    ],
  ];

const organicLists: string[][] = [
    [
      "Keyword research from how Czech and Slovak shoppers search by model and specification",
      "Title optimization within character limits and for mobile truncation",
      "Attribute completeness, which feeds relevance and filtered comparison",
    ],
    [
      "Category placement and filter alignment",
      "Content quality — imagery, specification depth and compatibility detail",
      "Availability and sales velocity as ranking inputs",
    ],
    [
      "Price position against comparable models",
      "Dispatch speed, returns rate and partner standing as visibility factors",
      "Competitor visibility tracking by category",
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
      "New-model launch support versus proven-line scaling",
      "Advertising measured against contribution after returns",
    ],
  ];

const healthLists: string[][] = [
    [
      "Partner standing and performance metric monitoring",
      "Listing status — paused, restricted and quality-flagged items",
      "Dispatch time, pickup and tracking performance",
    ],
    [
      "Cancellation, claim and return tracking with cause analysis",
      "Inventory and availability accuracy monitoring",
      "Pricing and promotion monitoring across competing offers",
    ],
    [
      "Product compliance, labelling and warranty maintenance",
      "Czech and Slovak tax and regulatory awareness",
      "Operational reporting with an exception list rather than a data dump",
    ],
  ];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/elc-specification.webp",
    alt: "A laptop, mouse and phone laid out on a desk for comparison",
    title: "Specification comparison",
  },
  {
    img: "/images/elc-acquisition.webp",
    alt: "A shopper browsing electronics in a brightly lit store",
    title: "In-store style browsing",
  },
  {
    img: "/images/elc-lifecycle.webp",
    alt: "A case filled with cables and electronic accessories",
    title: "Accessories & in-the-box",
  },
  {
    img: "/images/walmart-tile-main.webp",
    alt: "A close product shot of a games controller",
    title: "Gaming & entertainment",
  },
  {
    img: "/images/elc-insight-seo.webp",
    alt: "A flat screen monitor on a wooden desk",
    title: "Home office setups",
  },
  {
    img: "/images/elc-insight-conversion.webp",
    alt: "White and black electronic devices side by side",
    title: "Colour & model variants",
  },
  {
    img: "/images/elc-insight-retention.webp",
    alt: "Orange USB charging cables",
    title: "Cables & connectivity",
  },
  {
    img: "/images/jumia-tile-lifestyle.webp",
    alt: "An armchair beside a styled shelf unit",
    title: "Home & living ranges",
  },
];

const creativeLists: string[][] = [
    [
      "Product imagery meeting platform size and background guidelines",
      "Specification and compatibility graphics that answer comparison questions",
      "Scale, port and detail close-ups for expectation setting",
      "Lifestyle imagery establishing real-world use",
    ],
    [
      "Colour-true variation imagery so finishes match what arrives",
      "Campaign creative produced ahead of deadlines in Czech and Slovak",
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
      "Price competitiveness against comparable models",
      "Titles and attributes aligned to specification intent",
      "Bundle and accessory presentation",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Main-image clarity against near-identical rivals",
      "Specification table completeness and readability",
      "Compatibility and in-the-box detail up front",
    ],
  },
  {
    title: "Trust",
    items: [
      "Reviews and ratings from real buyers",
      "Warranty and returns information stated clearly",
      "Brand and partner presentation",
    ],
  },
  {
    title: "Delivery",
    items: [
      "Dispatch speed and pickup reliability",
      "Fulfilment route matched to each market",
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
      "Seasonal campaign and major retail moment planning per market",
      "New-model launch and category peak timing",
      "Stock and cash-flow planning against forecast peak volume",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Campaign participation with modelled pricing",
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
      "Range and campaign asset refresh in both languages",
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
    body: "Partner eligibility, catalogue quality, search visibility, promotion history, returns causes and fulfilment economics. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword and competitor research in Czech and Slovak, price-position analysis, plus a contribution model with partner terms, delivery and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "An annual plan built around launches, seasons and sale events, with named owners, target metrics and stock planning for both markets.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Fix specifications, rebuild local-language content and imagery, and protect partner standing before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Promotion structured and paced to the retail calendar, scaled hard into peak events and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Returns, partner health and contribution monitored weekly, then scaling — more lines, new categories, or wider Central European reach.",
  },
];

const fitRows = [
  {
    goal: "Check Alza partner fit",
    fit: "Eligibility and assortment review, with an honest verdict on the partner route before you invest.",
  },
  {
    goal: "Launch on Alza",
    fit: "Partner onboarding support, catalogue creation and a Czech and Slovak launch plan.",
  },
  {
    goal: "Fix invisible listings",
    fit: "Listing management — specification completion, localised titles and imagery rebuilds.",
  },
  {
    goal: "Improve product visibility",
    fit: "Alza search optimization — keyword, filter and content quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus promotion plus campaign participation, in that order.",
  },
  {
    goal: "Cut avoidable returns",
    fit: "Compatibility and expectation work — complete specifications, clear in-the-box detail and return-cause analysis.",
  },
  {
    goal: "Win the peak events",
    fit: "Campaign management — event planning, pricing, stock cover and assets in both languages.",
  },
  {
    goal: "Expand categories or markets",
    fit: "Multi-category strategy across electronics, home and general ranges on one plan.",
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
    icon: "fa-solid fa-microchip",
    title: "Electronics-Native Data Thinking",
    items: [
    ],
  },
  {
    icon: "fa-solid fa-language",
    title: "Czech & Slovak Content",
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
  "Alza behaves differently from open marketplaces, and we work to how its partner model actually operates.",
  "Specifications, compatibility and model structure managed as comparison data, not as marketing copy.",
  "Local-language listings written for how shoppers in each market actually search and compare.",
  "Partner dispatch versus Alza logistics decided on contribution maths, market by market.",
  "Seasonal campaigns and major moments planned well ahead rather than reactively.",
  "Product-level click-through, conversion and returns drive decisions rather than category folklore.",
  "Contribution after partner terms, delivery, promotion and returns — less flattering, more useful.",
  "Alza alongside Amazon, your own store and other Central European channels, on one range strategy.",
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
    name: "Voltedge",
    sub: "Alza — consumer electronics accessories",
    img: "/images/jumia-case-voltway.webp",
    alt: "A woman working on a laptop showing an orange dashboard interface",
    gallery: "Voltedge listing imagery",
    challenge: "A broad accessories range with thin specification data, sitting low in filtered comparison despite competitive pricing.",
    services: "Catalogue management, account management and content.",
    strategy: "Complete specification and compatibility fields, rewrite Czech and Slovak titles around model and use case, refresh main imagery.",
    result: "Click-through and conversion improved across the core range, with avoidable returns down at the next peak event.",
    metrics: [
      { value: "Up", label: "Campaign revenue" },
      { value: "Down", label: "Avoidable returns" },
      { value: "Up", label: "Conversion" },
    ],
  },
  {
    name: "Nordhaus Living",
    sub: "Alza — home & kitchen",
    img: "/images/lazada-case-kitchenary.webp",
    alt: "A cookware set arranged on floating shelves",
    gallery: "Nordhaus range creative",
    challenge: "Promotion spend driving traffic to listings with weak imagery and unclear dimensions, materials and care information.",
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
    name: "Kabelwerk",
    sub: "Alza — cables & connectivity",
    img: "/images/aut-catalog.webp",
    alt: "A vehicle parked beside warehouse shelves stacked with boxes",
    gallery: "Kabelwerk availability work",
    challenge: "A flat promotion budget all year, so peak events were under-funded and slow lines kept spending.",
    services: "Promotion management, campaign management and analytics.",
    strategy: "Make the budget follow the retail calendar and restructure promotion by margin band and stock cover.",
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
    <div className="alz-card-head">
      <span className="alz-tile alz-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="alz-list-card">
      <div className="alz-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AlzaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero alz-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Alza Seller Management</Pill>
              <h1>Alza Seller Management for Brands Selling in Czechia & Slovakia</h1>
              <p className="lead">Partner-route guidance, catalogue and specification quality, Czech and Slovak product content, pricing discipline and fulfilment operations — managed as one channel for electronics-led and general ranges.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row alz-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Alza audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="alz-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="A retail display of headphones, audio devices and a speaker"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="alz-hero-stats">
                {heroStats.map((s) => (
                  <div className="alz-hero-stat" key={s.label}>
                    <span className="alz-hero-stat-icon">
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
      <section className="section alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Alza seller challenges we solve</h2>
            <p className="lead">Alza shoppers compare specifications, availability and delivery speed hard. Most struggling partners are held back by incomplete data, weak local-language content or unreliable stock before promotion is even relevant.</p>
          </div>
          <div className="alz-prob-grid">
            {problems.map((p) => (
              <article className="alz-prob-card" key={p.title}>
                <span className="alz-tile alz-tile-orange alz-tile-lg">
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
      <section className="section section-soft alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Alza services</h2>
            <p className="lead">Eight services covering the whole partner presence. On Alza, eligibility, data quality and availability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="alz-services-grid">
            {services.map((s) => (
              <article className="alz-service-card" key={s.num}>
                <p className="alz-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="alz-closing">Selling electronics on other marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/electronics-ecommerce-agency/">electronics eCommerce</Link> page.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Accurate availability and delivery promises are the two things that most often hold an Alza range back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="alz-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Alza.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because comparison shoppers decide on specifications, compatibility and clear Czech or Slovak descriptions.</p>
          </div>
          <div className="alz-ops-grid">
            {catalogCards.map((c) => (
              <article className="alz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="alz-closing">On the last few electronics ranges we took on, a large share of listings had missing compatibility and specification fields. Completing both is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Alza search &amp; organic visibility</h2>
            <p className="lead">Visibility on Alza blends relevance, specification completeness, price position, availability and partner performance. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="alz-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Alza promotion &amp; paid growth</h2>
            <p className="lead">Promotional activity should follow the retail calendar and stock position. Discounting lines that are already short on stock, or invisible in search, wastes margin.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="alz-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Specification-led by default, and comparison-friendly throughout. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="alz-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="alz-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="alz-bullets-card">
            <div className="alz-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="alz-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section alz-page alz-navy">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Alza the specification table, the price and the delivery promise do most of the selling.</p>
          </div>
          <div className="alz-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="alz-journey-item">
                <h4 className="alz-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right alz-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="alz-conv-grid">
            {conversionCards.map((c) => (
              <article className="alz-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list alz-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="alz-closing alz-closing-navy">A weak specification table quietly caps conversion no matter how sharp the price is. Completing the data shoppers compare on is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Availability accuracy, dispatch performance and return handling affect placement and partner standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Czech and Slovak retail runs on back-to-school, Black Friday style events, Christmas and seasonal category peaks. Planning starts well before each one.</p>
          </div>
          <div className="alz-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="alz-timeline-item">
                <h4 className="alz-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right alz-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="alz-ops-grid">
            {campaignCards.map((c) => (
              <article className="alz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="alz-closing">Peak events are won on stock cover and accurate delivery promises, not on last-minute discounting. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Alza growth process</h2>
            <p className="lead">Six steps. Eligibility, data and availability sit at the front, because nothing else can start until the products are complete, localised and priced on real margin.</p>
          </div>
          <div className="alz-steps-grid">
            {steps.map((s) => (
              <article className="alz-step-card" key={s.num}>
                <p className="alz-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="alz-closing">Promoting listings with incomplete specifications and unreliable availability is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Alza services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most partners need two of these, not eight.</p>
          </div>
          <div className="alz-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`alz-compare-row${i % 2 === 1 ? " alz-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Alza</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="alz-why-grid">
            {whyUs.map((w, i) => (
              <article className="alz-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Alza results &amp; case studies</h2>
            <p className="lead">Three ranges with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="alz-case-grid">
            {cases.map((c) => (
              <article className="alz-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="alz-case-sub">{c.sub}</p>
                <Image
                  className="alz-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="alz-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="alz-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="alz-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="alz-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="alz-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="alz-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="alz-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row alz-case-btns">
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
      <section className="section alz-page">
        <div className="container">
          <div className="alz-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Alza FAQs</h2>
            <p className="lead">Eight questions that come up in most Alza conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section alz-page final-cta-blue alz-cta">
        <div className="container">
          <h2>Find out whether Alza is the right route for your range</h2>
          <p className="lead">Book an Alza audit. We will review partner eligibility, catalogue and specification quality, Czech and Slovak content, pricing and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row alz-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Alza audit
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
