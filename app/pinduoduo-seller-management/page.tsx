import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Pinduoduo Seller Management Agency | China Value Commerce",
  description: "Pinduoduo seller management for China: local-entity and cross-border routes, value pricing, group-buying mechanics, Mandarin listings, ads, campaigns and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/pinduoduo-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/pinduoduo-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Pinduoduo Seller Management Agency | China Value Commerce",
    description: "Pinduoduo seller management for China: local-entity and cross-border routes, value pricing, group-buying mechanics, Mandarin listings, ads, campaigns and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pinduoduo Seller Management Agency | China Value Commerce",
    description: "Pinduoduo seller management for China: local-entity and cross-border routes, value pricing, group-buying mechanics, Mandarin listings, ads, campaigns and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Can an overseas brand sell on Pinduoduo?",
    a: "Usually not directly in the way it can on a cross-border platform. Pinduoduo is a domestic Chinese marketplace, so selling generally requires a Chinese business entity or a local partner structure, with the tax, invoicing and compliance setup that follows. Cross-border routes exist only in limited forms, so we assess your structure first and will tell you plainly if Pinduoduo is not yet the right channel.",
  },
  {
    q: "How is Pinduoduo different from Tmall or JD?",
    a: "Pinduoduo built its name on value and group buying — shoppers arriving for sharp prices, deals and social, team-based purchasing, including strong demand beyond the largest cities. Brand prestige carries less weight than price, perceived value and sales volume, which changes assortment and pricing decisions completely.",
  },
  {
    q: "How do Pinduoduo fees work?",
    a: "Costs generally combine category-based charges and payment or service fees with shipping, returns and any advertising or promotion you choose to run, and the detail varies by category and shop type. We model contribution per product group before pricing, because value positioning leaves very little room for unmodelled costs.",
  },
  {
    q: "What does group buying mean for sellers?",
    a: "Many purchases are structured around team or group deals, where shoppers invite others to unlock a price. That rewards products with a clear value story, reliable stock depth and pricing that still works after the group discount, rather than a high list price with occasional reductions.",
  },
  {
    q: "Do listings and service need to be in Mandarin?",
    a: "Yes. Listings, product information and customer service need proper Mandarin, including local terms for sizes, specifications and use cases, and response-time expectations are demanding. Machine-translated listings and slow replies damage conversion and shop standing quickly.",
  },
  {
    q: "What fulfilment and delivery standards apply?",
    a: "Delivery speed, tracking and after-sales handling are monitored closely and feed shop standing. Stock location inside China, dispatch discipline and returns handling need to be planned as part of the route to market, not arranged after launch.",
  },
  {
    q: "How do Pinduoduo campaigns and promotions work?",
    a: "The platform runs frequent promotional moments and major shopping festivals through the year. Participation needs pricing, stock and creative prepared ahead of deadlines, with discount depth modelled against fees, shipping and returns so a campaign does not buy volume at a loss.",
  },
  {
    q: "Who owns the Pinduoduo shop?",
    a: "The registered entity owns the shop, which is exactly why the structure matters. Where we manage a shop, we work under agreed permissions and document everything, so listings, creative and campaign history remain with the business.",
  },
];
const heroStats = [
  {
    icon: "fa-solid fa-users",
    value: "+32%",
    label: "Campaign revenue",
  },
  {
    icon: "fa-solid fa-tags",
    value: "Value",
    label: "Price positioning",
  },
  {
    icon: "fa-solid fa-chart-line",
    value: "2.4x",
    label: "Ads ROAS",
  },
  {
    icon: "fa-solid fa-star",
    value: "Healthy",
    label: "Shop standing",
  },
];

const heroChecks = [
  "Local-entity and cross-border routes assessed honestly before any launch commitment",
  "Value pricing and group-buying mechanics modelled on contribution, not headline price",
  "Mandarin listings and service standards built for how Pinduoduo shoppers actually buy",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-building",
    title: "No viable route to market",
    body: "Launching plans made before checking whether a Chinese entity or local partner structure is actually in place.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Value pricing without a contribution model",
    body: "Prices matched to the cheapest competitor without fees, shipping, group discounts and returns in the maths.",
  },
  {
    icon: "fa-solid fa-users",
    title: "Group-buying mechanics ignored",
    body: "Listings priced and presented as a normal store, missing the team-deal behaviour shoppers arrive for.",
  },
  {
    icon: "fa-solid fa-language",
    title: "Listings translated, not localised",
    body: "Titles carried over from another market, so Mandarin search terms, sizes and specifications are missing.",
  },
  {
    icon: "fa-solid fa-camera",
    title: "Main images that do not show value",
    body: "Single packshots with no quantity, scale or comparison imagery for shoppers deciding on perceived value.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Stock depth that cannot support volume",
    body: "Thin inventory behind a promoted deal, so the listing sells out or dispatch slips just as traffic arrives.",
  },
  {
    icon: "fa-solid fa-headset",
    title: "Slow customer service",
    body: "Replies in the wrong language or outside expected response times, damaging conversion and shop standing.",
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Delivery standards missed",
    body: "Dispatch and tracking discipline below platform expectations, with penalties and visibility loss following.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Shopping festivals joined too late",
    body: "Campaigns entered at the deadline with no stock cover and discounting that was never modelled.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Ads spend on weak listings",
    body: "Paid visibility driving traffic to listings with poor imagery and unclear value, converting badly.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Compliance gaps",
    body: "Labelling, product standards, claims and documentation issues that risk listing removal in a regulated market.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Fees, shipping, promotion cost and returns living outside the reporting, product by product.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Pinduoduo Shop Management",
    href: "/ecommerce-management/",
    body: "Route-to-market planning, shop operations, settings and the weekly rhythm that keeps the shop healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-box-open",
    title: "Catalogue & Listing Management",
    body: "Mandarin listing creation, attributes, variations and catalogue hygiene for value-led categories.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Pinduoduo Search Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and attribute research for how Chinese shoppers search, compare and hunt for value.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Pinduoduo Advertising Management",
    href: "/ecommerce-ppc/",
    body: "On-platform advertising structured by margin, deal mechanics and the campaign calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Festival Management",
    body: "Shopping festival and promotion planning, pricing, stock depth and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Main images, value and quantity graphics, comparison content and campaign assets in Mandarin.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Main-image testing, deal presentation, service standards and review-driven trust.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Product-level performance, returns analysis, contribution modelling and assortment expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Mandarin keyword and value-term research per category",
      "Competitor range, price and deal-position analysis",
      "Category, attribute and compliance requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around product, quantity and value terms",
      "Specifications, sizes and contents completed in full",
      "Descriptions written for Chinese shoppers, not translated",
      "Attributes completed to category requirement",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Listing creation and quality management",
      "Variation structure for quantity, size and bundle",
      "Category placement and filter matching",
      "Image compliance with platform guidelines",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Click-through and conversion by product",
      "Search and deal visibility tracking",
      "Questions, disputes and returns by product",
      "Continuous refresh on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Shop management — users, settings, category approvals and notifications",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing, deal and competitor position monitoring",
  ],
  [
    "Shop presentation and deal merchandising",
    "Operational monitoring — paused, out-of-stock and restricted listings",
    "Inventory coordination including stock depth for promoted deals",
  ],
  [
    "Fulfilment management, dispatch discipline and tracking standards",
    "Performance reporting on sales, ads spend, disputes and shop standing",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from how Chinese shoppers search for value",
    "Title optimization within character limits and for mobile truncation",
    "Attribute completeness, which feeds relevance and filtered browsing",
  ],
  [
    "Category placement and deal alignment",
    "Content quality — imagery, quantity clarity and comparison information",
    "Sales volume, price and shop standing as ranking inputs",
  ],
  [
    "Price and deal position against comparable products",
    "Dispatch speed, dispute rate and service response as visibility factors",
    "Competitor visibility tracking by category",
  ],
];

const paidLists: string[][] = [
  [
    "Advertising structure by product, margin and deal stage",
    "Targeting by category and search intent",
    "Budget management by placement and competitive position",
  ],
  [
    "Budget pacing built around shopping festivals and promotions",
    "Performance analysis reviewed weekly at product level",
    "Campaign-window scaling rather than flat annual spend",
  ],
  [
    "Group discount and advertising interaction modelled together",
    "New-product launch support versus proven-seller scaling",
    "Advertising measured against contribution after shipping and returns",
  ],
];

const healthLists: string[][] = [
  [
    "Shop standing and performance metric monitoring",
    "Listing status — paused, restricted and quality-flagged items",
    "Dispatch time, tracking and delivery performance",
  ],
  [
    "Dispute, claim and return tracking with cause analysis",
    "Inventory and stock-depth monitoring behind promoted deals",
    "Pricing and deal monitoring across competing shops",
  ],
  [
    "Product compliance, labelling and documentation maintenance",
    "Chinese tax, invoicing and regulatory awareness",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/aliexpress-tile-main.webp",
    alt: "An oil product displayed with its ingredients",
    title: "Main product image",
  },
  {
    img: "/images/aliexpress-tile-spec.webp",
    alt: "A designer reviewing work on screen",
    title: "Specification graphics",
  },
  {
    img: "/images/ebay-tile-scale.webp",
    alt: "Measuring tapes for sizing reference",
    title: "Size & quantity graphics",
  },
  {
    img: "/images/aliexpress-tile-lifestyle.webp",
    alt: "A living room styled for a lifestyle shot",
    title: "Home & lifestyle images",
  },
  {
    img: "/images/aliexpress-tile-variation.webp",
    alt: "A close view of coloured sample papers",
    title: "Colour variations",
  },
  {
    img: "/images/tiktok-tile-unboxing.webp",
    alt: "A camera and tripod ready to shoot",
    title: "Short product video",
  },
  {
    img: "/images/aliexpress-tile-store.webp",
    alt: "A large monitor on a wooden studio desk",
    title: "Shop presentation",
  },
  {
    img: "/images/lazada-tile-promo.webp",
    alt: "Comparing a printed report against a laptop",
    title: "Promotion graphics",
  },
];

const creativeLists: string[][] = [
  [
    "Main images meeting platform size and background guidelines",
    "Quantity, bundle and value graphics that make the deal obvious",
    "Scale and comparison imagery for expectation setting",
    "Lifestyle imagery establishing use and occasion",
  ],
  [
    "Colour-true variation imagery so finishes match what arrives",
    "Festival creative produced ahead of deadlines",
    "Shop creative maintained across peak windows",
    "Short video where the category supports demonstration",
  ],
];

const journeyLabels = [
  "Discovery",
  "Deal page",
  "Group formed",
  "Delivered & kept",
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price and deal competitiveness against comparable products",
      "Titles and attributes aligned to value and quantity intent",
      "Bundle and multi-buy presentation that strengthens the deal",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Main-image legibility in a fast-scrolling feed",
      "Quantity, size and contents clarity",
      "Comparison imagery that proves the value",
    ],
  },
  {
    title: "Trust",
    items: [
      "Reviews and photo reviews from real buyers",
      "Shop presentation and sales history",
      "Delivery, returns and after-sales assurances stated clearly",
    ],
  },
  {
    title: "Delivery",
    items: [
      "Dispatch speed and tracking reliability",
      "Stock depth matched to promoted volume",
      "Dispute and return-cause reduction product by product",
    ],
  },
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Peak festival",
  "Post-campaign",
];

const campaignCards: OpsCard[] = [
  {
    icon: "fa-solid fa-calendar-days",
    title: "Seasonal Calendar",
    items: [
      "Shopping festival and promotion planning",
      "Category event and payday-cycle timing",
      "Stock and cash-flow planning against forecast peak volume",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Campaign participation with modelled pricing",
      "Group deals, bundles and multi-buy construction",
      "Price-competitiveness monitoring during events",
    ],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Advertising budget scaling for peak windows",
      "Campaign and category placement where available",
      "Shop and campaign asset refresh",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution after discount, fees, shipping and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next festival cycle",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Route to market first, then shop health, listing quality, search visibility, advertising history and fulfilment economics. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Mandarin keyword research, competitor and deal-position analysis, plus a contribution model with fees, shipping and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan built around shopping festivals and promotions, with named owners, target metrics and stock-depth planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Localise listings, complete attributes, rebuild value imagery and protect shop standing before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Advertising structured and paced to deal windows, scaled hard into festivals and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Disputes, shop health and contribution monitored weekly, then scaling — more range, new categories, or additional Chinese channels.",
  },
];

const fitRows = [
  {
    goal: "Assess a China route to market",
    fit: "Entity and partner options, cross-border limits and an honest go or no-go assessment.",
  },
  {
    goal: "Launch on Pinduoduo",
    fit: "Shop setup support, category approval, Mandarin catalogue creation and a launch plan.",
  },
  {
    goal: "Fix invisible listings",
    fit: "Listing management — attribute completion, localised titles and imagery rebuilds.",
  },
  {
    goal: "Improve product visibility",
    fit: "Pinduoduo search optimization — keyword, deal and content quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus advertising plus campaign participation, in that order.",
  },
  {
    goal: "Make value pricing profitable",
    fit: "Contribution modelling across fees, shipping, group discounts and returns.",
  },
  {
    goal: "Win the shopping festivals",
    fit: "Campaign management — festival planning, pricing, stock depth and assets.",
  },
  {
    goal: "Improve advertising efficiency",
    fit: "Advertising restructure — targeting, budgets and deal-window pacing.",
  },
];

const whyUs: OpsCard[] = [
  {
    icon: "fa-solid fa-building",
    title: "Route to Market First",
    items: [],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Value Commerce, Understood",
    items: [],
  },
  {
    icon: "fa-solid fa-users",
    title: "Group-Buying Mechanics",
    items: [],
  },
  {
    icon: "fa-solid fa-language",
    title: "Mandarin, Properly",
    items: [],
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Festival Calendar Discipline",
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
  "Entity, partner and cross-border limits assessed honestly before anyone commits to a launch.",
  "Assortment and pricing built for deal-led shoppers, not copied from a brand-led marketplace.",
  "Deal structure, stock depth and presentation designed around how team purchasing actually behaves.",
  "Listings and service in local Mandarin with local terms, sizes and specifications.",
  "Shopping festivals and promotions planned well ahead rather than reactively.",
  "Product-level click-through, conversion, disputes and returns drive decisions.",
  "Contribution after fees, shipping, advertising and returns — less flattering, more useful.",
  "Pinduoduo alongside Tmall, JD, Douyin and cross-border channels, on one China strategy.",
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
    name: "Harbor Home Goods",
    sub: "Pinduoduo — home & kitchen",
    img: "/images/aliexpress-case-ridgeline.webp",
    alt: "Two people reviewing a design on a desktop screen",
    gallery: "Harbor Home listing imagery",
    challenge: "Translated listings with unclear quantities and bundle contents, sitting low in search despite sharp pricing.",
    services: "Catalogue management, shop management and content.",
    strategy: "Rebuild attributes and titles in Mandarin, add quantity and value graphics, refresh main imagery.",
    result: "Click-through and conversion up across the core range, with content questions down at the next festival.",
    metrics: [
      { value: "+32%", label: "Campaign revenue" },
      { value: "-18%", label: "Content questions" },
      { value: "+22%", label: "Conversion" },
    ],
  },
  {
    name: "DailyCare Essentials",
    sub: "Pinduoduo — personal care",
    img: "/images/ebay-case-vac.webp",
    alt: "A cream jar photographed on a tiered display",
    gallery: "DailyCare campaign creative",
    challenge: "Advertising spend driving traffic to listings with weak imagery and slow Mandarin customer service.",
    services: "Conversion optimization, listing management and operations.",
    strategy: "Rebuild imagery and product information, complete attributes, and tighten service and dispatch standards.",
    result: "Conversion up, dispute rate down, and margin per order improved on the same range.",
    metrics: [
      { value: "+24%", label: "Conversion" },
      { value: "-15%", label: "Dispute rate" },
      { value: "+12%", label: "Margin/order" },
    ],
  },
  {
    name: "ValuePack Living",
    sub: "Pinduoduo — household consumables",
    img: "/images/aliexpress-case-nordvelt.webp",
    alt: "A cylindrical product on a plain white surface",
    gallery: "ValuePack deal creative",
    challenge: "A flat advertising budget all year, so shopping festivals were under-funded and slow lines kept spending.",
    services: "Advertising management, campaign management and analytics.",
    strategy: "Make the budget follow the festival calendar and restructure advertising by margin band.",
    result: "Advertising return up on similar annual spend, with most of it now deployed inside peak windows.",
    metrics: [
      { value: "2.4x", label: "Ads ROAS" },
      { value: "58%", label: "Spend in peaks" },
      { value: "+27%", label: "Promo revenue" },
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
    <div className="pdd-card-head">
      <span className="pdd-tile pdd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="pdd-list-card">
      <div className="pdd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PinduoduoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero pdd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Pinduoduo Seller Management</Pill>
              <h1>Pinduoduo Seller Management for Value Commerce in China</h1>
              <p className="lead">Route-to-market planning, Mandarin listing quality, value pricing, group-buying mechanics, on-platform advertising and campaign planning — managed as one channel for China's value-led marketplace.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row pdd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Pinduoduo audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="pdd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aliexpress-hero.webp"
                  alt="Shipping containers stacked at a port at sunset"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="pdd-hero-stats">
                {heroStats.map((s) => (
                  <div className="pdd-hero-stat" key={s.label}>
                    <span className="pdd-hero-stat-icon">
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
      <section className="section pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Pinduoduo seller challenges we solve</h2>
            <p className="lead">Pinduoduo rewards clear value, group-buying mechanics and fast, reliable operations. Most struggling sellers are stuck on route to market, pricing or service standards before advertising is even relevant.</p>
          </div>
          <div className="pdd-prob-grid">
            {problems.map((p) => (
              <article className="pdd-prob-card" key={p.title}>
                <span className="pdd-tile pdd-tile-orange pdd-tile-lg">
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
      <section className="section section-soft pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Pinduoduo services</h2>
            <p className="lead">Eight services covering the whole shop. On Pinduoduo, a viable local structure and value pricing on real margin gate everything else, so that is where the work starts.</p>
          </div>
          <div className="pdd-services-grid">
            {services.map((s) => (
              <article className="pdd-service-card" key={s.num}>
                <p className="pdd-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="pdd-closing">Selling in China on other platforms too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/ecommerce-management/">eCommerce management</Link> page.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Dispatch discipline, service response and stock depth behind deals are the things that most often hold a Pinduoduo shop back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="pdd-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Pinduoduo.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because nothing converts until attributes, quantities and imagery match how value-led shoppers compare deals.</p>
          </div>
          <div className="pdd-ops-grid">
            {catalogCards.map((c) => (
              <article className="pdd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pdd-closing">On the last few China accounts we took on, listings had been translated rather than localised, with quantity and bundle contents unclear. Fixing both is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Pinduoduo search &amp; organic visibility</h2>
            <p className="lead">Visibility on Pinduoduo blends relevance, imagery, price and deal competitiveness, sales volume and shop standing. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="pdd-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Pinduoduo advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should follow deal windows and shopping festivals. A flat budget over-funds quiet weeks and under-funds the peaks that actually move volume.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="pdd-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Value-led by default, and campaign-heavy around shopping festivals. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="pdd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="pdd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="pdd-bullets-card">
            <div className="pdd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="pdd-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section pdd-page pdd-navy">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Pinduoduo the main image, the deal price and the quantity story do most of the selling.</p>
          </div>
          <div className="pdd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="pdd-journey-item">
                <h4 className="pdd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right pdd-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pdd-conv-grid">
            {conversionCards.map((c) => (
              <article className="pdd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list pdd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="pdd-closing pdd-closing-navy">An unclear quantity or bundle quietly caps conversion and inflates disputes no matter how sharp the price is. Fixing the value story is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Shop standing, dispatch performance and dispute rates affect placement and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Commerce on Pinduoduo runs on promotions, group deals and shopping festivals. The calendar is concentrated, and planning starts well before each peak.</p>
          </div>
          <div className="pdd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="pdd-timeline-item">
                <h4 className="pdd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right pdd-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pdd-ops-grid">
            {campaignCards.map((c) => (
              <article className="pdd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pdd-closing">Shopping festivals are won on stock depth and honest value pricing, not on last-minute discounting. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Pinduoduo growth process</h2>
            <p className="lead">Six steps. Route to market, localisation and value pricing sit at the front, because nothing else can start until the structure is viable and products are priced on real margin.</p>
          </div>
          <div className="pdd-steps-grid">
            {steps.map((s) => (
              <article className="pdd-step-card" key={s.num}>
                <p className="pdd-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="pdd-closing">Promoting translated listings with unclear quantities and unmodelled deal pricing is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Pinduoduo services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="pdd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`pdd-compare-row${i % 2 === 1 ? " pdd-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Pinduoduo</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="pdd-why-grid">
            {whyUs.map((w, i) => (
              <article className="pdd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Pinduoduo results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="pdd-case-grid">
            {cases.map((c) => (
              <article className="pdd-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="pdd-case-sub">{c.sub}</p>
                <Image
                  className="pdd-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="pdd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="pdd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="pdd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="pdd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="pdd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="pdd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="pdd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row pdd-case-btns">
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
      <section className="section pdd-page">
        <div className="container">
          <div className="pdd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Pinduoduo FAQs</h2>
            <p className="lead">Eight questions that come up in most Pinduoduo conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section pdd-page final-cta-blue pdd-cta">
        <div className="container">
          <h2>Find out whether Pinduoduo is right for your brand</h2>
          <p className="lead">Book a Pinduoduo audit. We will review your route to market, listing quality, value pricing, advertising history and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row pdd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Pinduoduo audit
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
