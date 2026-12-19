import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "SHEIN Marketplace Seller Management Agency | Fashion & Beauty",
  description:
    "SHEIN Marketplace seller management: account operations, fashion and beauty listings, sizing and returns control, on-platform promotion, campaign planning and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/shein-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/shein-seller-management/",
    siteName: "Dazzle Commerce",
    title: "SHEIN Marketplace Seller Management Agency | Fashion & Beauty",
    description:
      "SHEIN Marketplace seller management: account operations, fashion and beauty listings, sizing and returns control, on-platform promotion, campaign planning and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "SHEIN Marketplace Seller Management Agency | Fashion & Beauty",
    description:
      "SHEIN Marketplace seller management: account operations, fashion and beauty listings, sizing and returns control, on-platform promotion, campaign planning and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Which markets can third-party sellers sell in on SHEIN Marketplace?",
    a: "SHEIN Marketplace has opened to third-party sellers market by market rather than everywhere at once, so eligibility, categories and fulfilment options depend on where you are based and where you want to sell. We check current availability for your business before planning a launch, because the answer changes as the marketplace expands.",
  },
  {
    q: "How is selling on SHEIN different from other fashion marketplaces?",
    a: "The shopper arrives expecting trend-led product, sharp prices and a constantly refreshed range. That rewards fast assortment decisions, strong main images and accurate sizing far more than a static catalogue. Sellers who upload a fixed range and leave it usually fade against fresher listings.",
  },
  {
    q: "How do SHEIN Marketplace fees work?",
    a: "Costs generally combine a category-based commission with shipping, returns and any promotion or advertising you choose to run, and the detail varies by market and category. We build a contribution model per product group before pricing, so a low headline price is never set without the returns rate in the maths.",
  },
  {
    q: "What fulfilment options are available?",
    a: "Depending on the market, sellers may dispatch orders themselves or use fulfilment arrangements offered through the platform or its partners. The right choice depends on where stock sits, delivery promises in that market and your returns profile, so we model both routes rather than assuming one.",
  },
  {
    q: "Why do sizing and returns matter so much on SHEIN?",
    a: "Fashion returns are driven largely by fit and expectation. Clear size charts with garment measurements, honest fabric and stretch information, and imagery on a model of stated height reduce avoidable returns and protect both margin and account standing.",
  },
  {
    q: "Can we sell beauty and home products, not just fashion?",
    a: "Yes, the marketplace spans categories beyond apparel, including beauty, accessories and home goods, subject to category approval and product compliance in each market. Beauty and personal care in particular need careful labelling and claims discipline.",
  },
  {
    q: "How do promotions and sale events work?",
    a: "SHEIN runs frequent promotional moments and major sale events through the year. Participation needs pricing, stock and creative prepared ahead of deadlines, with discount depth modelled against commission and returns so a campaign does not buy revenue at a loss.",
  },
  {
    q: "Who owns the SHEIN seller account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you.",
  },
];

const heroStats = [
  {
    icon: "fa-solid fa-shirt",
    value: "+31%",
    label: "Campaign revenue",
  },
  {
    icon: "fa-solid fa-ruler-combined",
    value: "-18%",
    label: "Sizing returns",
  },
  {
    icon: "fa-solid fa-chart-line",
    value: "2.8x",
    label: "Promotion ROAS",
  },
  {
    icon: "fa-solid fa-star",
    value: "Healthy",
    label: "Account standing",
  },
];

const heroChecks = [
  "Assortment and pricing built for trend-led, price-sensitive fashion shoppers",
  "Size charts and fit guidance that cut avoidable returns before they happen",
  "Sale events and promotions planned ahead, with discount depth modelled on margin",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-shirt",
    title: "A static range in a trend-led store",
    body: "The same catalogue left untouched for months while competing listings refresh weekly, so visibility and click-through decay.",
  },
  {
    icon: "fa-solid fa-ruler-combined",
    title: "Size charts buyers cannot trust",
    body: "Generic size labels with no garment measurements, so shoppers guess, order two sizes and return one — or both.",
  },
  {
    icon: "fa-solid fa-camera",
    title: "Main images that do not stop the scroll",
    body: "Flat, poorly lit product shots competing against styled on-model imagery in a feed built for visual browsing.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing without a returns model",
    body: "Prices set on product cost and commission alone, with fashion return rates quietly erasing the margin.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Stock depth in the wrong sizes",
    body: "Units concentrated in slow sizes while the sizes shoppers want sell out during the short trend window.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Returns treated as bad luck",
    body: "Return reasons never analysed, so the same fit, fabric and expectation issues repeat drop after drop.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Sale events joined too late",
    body: "Promotions entered at the deadline with no stock cover, weak creative and discounting that was never modelled.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Promotion spend on weak listings",
    body: "Paid visibility driving traffic to listings with poor imagery and sizing, converting badly and teaching the wrong lesson.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete attributes",
    body: "Colour, material, fit and occasion fields left blank, so products miss filtered browsing where fashion shoppers actually shop.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Compliance gaps",
    body: "Labelling, fibre content, product safety and image-rights issues that risk listing removal in regulated markets.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Commission, shipping, promotion cost and returns living outside the reporting, style by style.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person running the account alongside another job, so trend windows, deadlines and account notices get missed.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "SHEIN Account Management",
    href: "/ecommerce-management/",
    body: "Account operations, seller settings, fulfilment configuration and the weekly rhythm that keeps the store healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-shirt",
    title: "Assortment & Listing Management",
    body: "Range planning, listing creation, attributes, variations and catalogue hygiene for fast-moving fashion.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "SHEIN Search & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword, attribute and trend research for how SHEIN shoppers browse and filter.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "SHEIN Promotion & Advertising",
    href: "/ecommerce-ppc/",
    body: "On-platform promotion and sponsored visibility structured by margin, trend window and event calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Sale Event Management",
    body: "Seasonal sales and major event planning, pricing, stock cover and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "On-model imagery, size and fit graphics, storefront creative and campaign assets.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Main-image testing, price presentation, fit guidance and review-driven trust.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Style-level performance, returns analysis, contribution modelling and range expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Trend, keyword and filter research per category",
      "Competitor range and price-position analysis",
      "Category, attribute and compliance requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around style, fit and occasion terms",
      "Fabric, stretch and care information completed in full",
      "Size charts with garment measurements, not just labels",
      "Attributes completed to category requirement",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Listing creation and quality management",
      "Colour and size variation structure",
      "Category placement and filter matching",
      "Image compliance with platform guidelines",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Click-through and conversion by style",
      "Search and filter visibility tracking",
      "Returns rate by style and size",
      "Continuous refresh on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Account management — users, settings, category approvals and notifications",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing, promotion and competitor position monitoring",
  ],
  [
    "Storefront and brand presentation where the market supports it",
    "Operational monitoring — paused, out-of-stock and restricted listings",
    "Inventory coordination including size-level stock planning for drops",
  ],
  [
    "Fulfilment management across seller-dispatch and platform arrangements",
    "Performance reporting on sales, promotion spend, returns and account standing",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from how shoppers search by style, fit and occasion",
    "Title optimization within character limits and for mobile truncation",
    "Attribute completeness, which feeds relevance and filtered browsing",
  ],
  [
    "Category placement and trend-tag alignment",
    "Content quality — on-model imagery, fabric detail and fit guidance",
    "Sales velocity and freshness as ranking inputs",
  ],
  [
    "Price position against comparable styles",
    "Dispatch speed, returns rate and account standing as visibility factors",
    "Competitor visibility tracking by category and trend",
  ],
];

const paidLists: string[][] = [
  [
    "Promotion structure by style, margin and trend stage",
    "Sponsored visibility targeting by category and search intent",
    "Budget management by placement and competitive position",
  ],
  [
    "Budget pacing built around seasonal sales and major events",
    "Performance analysis reviewed weekly at style level",
    "Campaign-window scaling rather than flat annual spend",
  ],
  [
    "Discount and promotion interaction modelled together",
    "New-drop launch support versus proven-style scaling",
    "Advertising measured against contribution after returns",
  ],
];

const healthLists: string[][] = [
  [
    "Account standing and performance metric monitoring",
    "Listing status — paused, restricted and quality-flagged items",
    "Dispatch time and tracking performance",
  ],
  [
    "Cancellation, claim and return tracking with cause analysis",
    "Inventory and size-level availability monitoring",
    "Pricing and promotion monitoring across competing sellers",
  ],
  [
    "Product compliance, labelling and image-rights maintenance",
    "Market-level tax and regulatory awareness",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/fsh-merchandising.webp",
    alt: "Flat lay of apparel and accessories styled for a product shoot",
    title: "Main product image",
  },
  {
    img: "/images/ebay-tile-swatches.webp",
    alt: "Coloured textile samples laid side by side",
    title: "Fabric & colour detail",
  },
  {
    img: "/images/aliexpress-tile-sizing.webp",
    alt: "A measuring tape used for sizing",
    title: "Size & fit graphics",
  },
  {
    img: "/images/shopee-tile-lifestyle.webp",
    alt: "Skincare products arranged on a wooden table",
    title: "Beauty & lifestyle images",
  },
  {
    img: "/images/lazada-tile-variation.webp",
    alt: "Colour variants arranged on a wooden table",
    title: "Colour variations",
  },
  {
    img: "/images/tiktok-tile-hook.webp",
    alt: "A phone mounted on a tripod for filming",
    title: "Short product video",
  },
  {
    img: "/images/fsh-acquisition.webp",
    alt: "Creator filming a fashion video on a camera",
    title: "Creator-style content",
  },
  {
    img: "/images/shopee-tile-main.webp",
    alt: "A product styling set with studio lighting",
    title: "Campaign creative",
  },
];

const creativeLists: string[][] = [
  [
    "On-model imagery meeting platform size and background guidelines",
    "Size and fit graphics that answer the questions causing returns",
    "Fabric, stretch and detail close-ups for expectation setting",
    "Lifestyle imagery establishing styling and occasion",
  ],
  [
    "Colour-true variation imagery so shades match what arrives",
    "Sale-event creative produced ahead of deadlines",
    "Storefront creative maintained across peak windows",
    "Short video and creator-style content where the category supports it",
  ],
];

const journeyLabels = [
  "Discovery",
  "Listing",
  "Order placed",
  "Kept, not returned",
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price competitiveness against comparable styles",
      "Titles and attributes aligned to trend and occasion intent",
      "Bundle and multi-buy presentation",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Main-image legibility in a fast-scrolling feed",
      "Size chart clarity and model fit information",
      "Fabric and detail imagery that sets expectations",
    ],
  },
  {
    title: "Trust",
    items: [
      "Reviews and photo reviews from real buyers",
      "Brand and storefront presentation",
      "Returns and delivery assurances stated clearly",
    ],
  },
  {
    title: "Delivery",
    items: [
      "Dispatch speed and tracking reliability",
      "Fulfilment route matched to the market",
      "Return-cause reduction style by style",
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
      "Seasonal sale and major event planning per market",
      "New-season drop and trend-window timing",
      "Stock and cash-flow planning against forecast peak volume",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Sale participation with modelled pricing",
      "Coupons, bundles and multi-buy construction",
      "Price-competitiveness monitoring during events",
    ],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Promotion budget scaling for peak windows",
      "Campaign and category placement where available",
      "Storefront and campaign asset refresh",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution after discount, commission, shipping and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next drop and event cycle",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Account health, listing quality, search visibility, promotion history, returns causes and fulfilment economics. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Trend and keyword research, competitor and price-position analysis, plus a contribution model with commission, shipping and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan built around drops, seasons and sale events, with named owners, target metrics and size-level stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Fix attributes, rebuild size charts and imagery, and protect account standing before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Promotion structured and paced to trend windows, scaled hard into sale events and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Returns, account health and contribution monitored weekly, then scaling — more styles, new categories, or additional markets.",
  },
];

const fitRows = [
  {
    goal: "Launch on SHEIN Marketplace",
    fit: "Account setup, category approval, catalogue creation and a market-by-market launch plan.",
  },
  {
    goal: "Fix invisible listings",
    fit: "Listing management — attribute completion, trend-aligned titles and imagery rebuilds.",
  },
  {
    goal: "Improve product visibility",
    fit: "SHEIN search optimization — keyword, filter and content quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus promotion plus sale-event participation, in that order.",
  },
  {
    goal: "Cut sizing returns",
    fit: "Fit work — garment-measurement size charts, model information and return-cause analysis.",
  },
  {
    goal: "Win the sale events",
    fit: "Campaign management — event planning, pricing, size-level stock and assets.",
  },
  {
    goal: "Improve promotion efficiency",
    fit: "Promotion restructure — targeting, budgets and trend-window pacing.",
  },
  {
    goal: "Expand categories or markets",
    fit: "Multi-category strategy across fashion, beauty and home on one range plan.",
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
    icon: "fa-solid fa-shirt",
    title: "Fashion-Native Range Thinking",
    items: [
    ],
  },
  {
    icon: "fa-solid fa-ruler-combined",
    title: "We Fix Fit First",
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
    title: "Sale Calendar Discipline",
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
  "SHEIN behaves differently from general marketplaces, and we work to how it actually ranks and sells fashion.",
  "Assortment, drops and trend windows managed as fashion, not as a static catalogue.",
  "Size charts and fit guidance rebuilt before promotion spend, because returns decide the margin.",
  "Seller dispatch versus platform arrangements decided on contribution maths, market by market.",
  "Seasonal sales and major events planned well ahead rather than reactively.",
  "Style-level click-through, conversion and returns drive decisions rather than category folklore.",
  "Contribution after commission, shipping, promotion and returns — less flattering, more useful.",
  "SHEIN alongside Amazon, TikTok Shop, your own store and other fashion channels, on one range strategy.",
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
    name: "Veluna",
    sub: "SHEIN Marketplace — womenswear",
    img: "/images/lazada-case-aurelia.webp",
    alt: "A studio shot of a white dress",
    gallery: "Veluna listing imagery",
    challenge: "A static range with generic size charts, sitting low in filtered browsing despite competitive pricing.",
    services: "Catalogue management, account management and content.",
    strategy: "Rebuild attributes and titles around style and occasion terms, replace size charts with garment measurements, refresh main imagery.",
    result: "Click-through and conversion up across the core range, with sizing returns down at the next sale event.",
    metrics: [
      { value: "+31%", label: "Campaign revenue" },
      { value: "-18%", label: "Sizing returns" },
      { value: "+22%", label: "Conversion" },
    ],
  },
  {
    name: "Mira Thread",
    sub: "SHEIN Marketplace — beauty & accessories",
    img: "/images/shopee-case-aurelia.webp",
    alt: "A model photographed in a dress",
    gallery: "Mira Thread campaign creative",
    challenge: "Promotion spend driving traffic to listings with weak imagery and incomplete shade and ingredient information.",
    services: "Conversion optimization, listing management and operations.",
    strategy: "Rebuild imagery and product information, complete attributes, and tighten dispatch and claim handling.",
    result: "Conversion up, claim rate down, and margin per order improved on the same range.",
    metrics: [
      { value: "+26%", label: "Conversion" },
      { value: "-15%", label: "Claim rate" },
      { value: "+14%", label: "Margin/order" },
    ],
  },
  {
    name: "Nordform Studio",
    sub: "SHEIN Marketplace — casual apparel",
    img: "/images/tiktok-case-aurelia.webp",
    alt: "A studio set prepared for filming",
    gallery: "Nordform drop creative",
    challenge: "A flat promotion budget all year, so sale events were under-funded and fading styles kept spending.",
    services: "Promotion management, campaign management and analytics.",
    strategy: "Make the budget follow trend windows and the sale calendar, and restructure promotion by margin band.",
    result: "Promotion return up on similar annual spend, with most of it now deployed inside peak windows.",
    metrics: [
      { value: "2.8x", label: "Promotion ROAS" },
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
    <div className="shn-card-head">
      <span className="shn-tile shn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="shn-list-card">
      <div className="shn-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SheinSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero shn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">SHEIN Marketplace Seller Management</Pill>
              <h1>SHEIN Marketplace Seller Management for Fashion & Beauty Brands</h1>
              <p className="lead">Account operations, listing quality, sizing and returns control, on-platform promotion and campaign planning — managed as one channel for trend-led fashion, beauty and lifestyle ranges.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row shn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SHEIN audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="shn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful garments in a fashion boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="shn-hero-stats">
                {heroStats.map((s) => (
                  <div className="shn-hero-stat" key={s.label}>
                    <span className="shn-hero-stat-icon">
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
      <section className="section shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>SHEIN seller challenges we solve</h2>
            <p className="lead">SHEIN rewards fresh assortment, strong imagery and accurate fit information at sharp prices. Most struggling sellers are stuck on range, sizing or returns before promotion is even relevant.</p>
          </div>
          <div className="shn-prob-grid">
            {problems.map((p) => (
              <article className="shn-prob-card" key={p.title}>
                <span className="shn-tile shn-tile-orange shn-tile-lg">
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
      <section className="section section-soft shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our SHEIN Marketplace services</h2>
            <p className="lead">Eight services covering the whole store. On SHEIN, assortment freshness and fit accuracy gate everything else, so that is where the work starts.</p>
          </div>
          <div className="shn-services-grid">
            {services.map((s) => (
              <article className="shn-service-card" key={s.num}>
                <p className="shn-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="shn-closing">Selling fashion on other marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/fashion-ecommerce-agency/">fashion eCommerce</Link> page.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Assortment freshness and dispatch reliability are the two things that most often hold a SHEIN store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="shn-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to SHEIN Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because nothing converts until attributes, sizing and imagery match how fashion shoppers filter and decide.</p>
          </div>
          <div className="shn-ops-grid">
            {catalogCards.map((c) => (
              <article className="shn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shn-closing">On the last few fashion accounts we took on, a large share of listings had incomplete attributes and generic size charts. Fixing both is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>SHEIN search &amp; organic visibility</h2>
            <p className="lead">Visibility on SHEIN blends relevance, imagery, price competitiveness, sales velocity and account health. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="shn-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>SHEIN advertising &amp; paid growth</h2>
            <p className="lead">Promotion budget should follow trend windows and the sale calendar. A flat budget over-funds fading styles and under-funds the drops that are actually moving.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="shn-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Fit-led by default, and campaign-heavy around sale events. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="shn-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="shn-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="shn-bullets-card">
            <div className="shn-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="shn-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section shn-page shn-navy">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on SHEIN the main image, the price and the size chart do most of the selling.</p>
          </div>
          <div className="shn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="shn-journey-item">
                <h4 className="shn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right shn-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="shn-conv-grid">
            {conversionCards.map((c) => (
              <article className="shn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list shn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="shn-closing shn-closing-navy">A weak size chart quietly caps conversion and inflates returns no matter how good the imagery is. Fixing fit information is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Account standing, dispatch performance and returns rates affect placement and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Fashion retail on SHEIN runs on drops, seasons and sale events. The calendar is concentrated, trend windows are short, and planning starts well before each peak.</p>
          </div>
          <div className="shn-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="shn-timeline-item">
                <h4 className="shn-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right shn-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="shn-ops-grid">
            {campaignCards.map((c) => (
              <article className="shn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shn-closing">Sale events in fashion are won on stock depth in the right sizes and honest fit information, not on last-minute discounting. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our SHEIN growth process</h2>
            <p className="lead">Six steps. Assortment, sizing and imagery sit at the front, because nothing else can start until the products are complete, wearable on paper and priced on real margin.</p>
          </div>
          <div className="shn-steps-grid">
            {steps.map((s) => (
              <article className="shn-step-card" key={s.num}>
                <p className="shn-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="shn-closing">Promoting listings with generic size charts and weak main images is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>SHEIN services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="shn-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`shn-compare-row${i % 2 === 1 ? " shn-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for SHEIN Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="shn-why-grid">
            {whyUs.map((w, i) => (
              <article className="shn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>SHEIN results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="shn-case-grid">
            {cases.map((c) => (
              <article className="shn-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="shn-case-sub">{c.sub}</p>
                <Image
                  className="shn-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="shn-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="shn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="shn-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="shn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="shn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="shn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="shn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row shn-case-btns">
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
      <section className="section shn-page">
        <div className="container">
          <div className="shn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>SHEIN Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most SHEIN conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section shn-page final-cta-blue shn-cta">
        <div className="container">
          <h2>Find out what your SHEIN store is actually capable of</h2>
          <p className="lead">Book a SHEIN audit. We will review account health, listing quality, sizing and returns, promotion history and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row shn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SHEIN audit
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
