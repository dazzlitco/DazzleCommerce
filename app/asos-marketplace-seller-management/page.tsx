import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ASOS Marketplace Seller Management Agency | Fashion Boutiques",
  description:
    "ASOS Marketplace seller management: boutique application support, fashion listings, sizing and returns control, editorial imagery, promotion and campaign growth.",
  alternates: { canonical: "https://dazzlecommerce.com/asos-marketplace-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/asos-marketplace-seller-management/",
    siteName: "Dazzle Commerce",
    title: "ASOS Marketplace Seller Management Agency | Fashion Boutiques",
    description:
      "ASOS Marketplace seller management: boutique application support, fashion listings, sizing and returns control, editorial imagery, promotion and campaign growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "ASOS Marketplace Seller Management Agency | Fashion Boutiques",
    description:
      "ASOS Marketplace seller management: boutique application support, fashion listings, sizing and returns control, editorial imagery, promotion and campaign growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Can anyone sell on ASOS Marketplace?",
    a: "No — boutiques apply and are approved. ASOS Marketplace is built around independent labels, vintage sellers and emerging brands with a distinctive point of view, so range, imagery and brand story are assessed as part of the application. We check fit and prepare the application properly before promising a launch date.",
  },
  {
    q: "How is ASOS Marketplace different from selling on ASOS itself?",
    a: "Marketplace boutiques are independent sellers trading under their own name within the ASOS environment, rather than brands stocked by ASOS retail. That means you control assortment, pricing and dispatch — and you carry the service standards that come with it.",
  },
  {
    q: "How do ASOS Marketplace fees work?",
    a: "Costs generally combine a commission on sales with any listing or promotional charges that apply under current boutique terms, and the detail should be checked against the terms offered at approval. We build a contribution model per product group before pricing, with dispatch and fashion returns included.",
  },
  {
    q: "What fulfilment and dispatch standards apply?",
    a: "Boutiques generally dispatch orders themselves to ASOS Marketplace service standards, with clear delivery options and tracking. Dispatch speed and reliability feed boutique standing, so we set cut-offs and packaging processes that can actually be kept on busy weeks.",
  },
  {
    q: "Why do sizing and condition honesty matter so much?",
    a: "Fashion returns are driven largely by fit and expectation, and vintage adds condition to that list. Garment measurements, model information and honest condition notes reduce avoidable returns and protect both margin and boutique standing.",
  },
  {
    q: "Can we sell vintage and one-off pieces?",
    a: "Yes, vintage and unique pieces are a core part of the marketplace, subject to approval and accurate condition grading. One-off stock needs especially disciplined availability, because overselling a unique piece cannot be fixed with a replacement.",
  },
  {
    q: "How do promotions and sale periods work?",
    a: "Sale periods and seasonal moments run through the fashion calendar. Participation needs pricing, size-level stock and creative prepared ahead of deadlines, with discount depth modelled against commission and returns.",
  },
  {
    q: "Who owns the boutique account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you.",
  },
];

const heroStats = [
  {
    icon: "fa-solid fa-shirt",
    value: "Boutique",
    label: "Independent labels",
  },
  {
    icon: "fa-solid fa-ruler-combined",
    value: "Clearer",
    label: "Sizing guidance",
  },
  {
    icon: "fa-solid fa-camera",
    value: "Editorial",
    label: "Listing imagery",
  },
  {
    icon: "fa-solid fa-star",
    value: "Healthy",
    label: "Boutique standing",
  },
];

const heroChecks = [
  "Application reality first — boutique fit and approval route checked before any launch promise",
  "Imagery and listings styled for a fashion-first shopper, not a general marketplace",
  "Size, fit and condition information that cuts avoidable returns before they happen",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-file-circle-check",
    title: "Applying without a boutique story",
    body: "Applications sent with a generic range and weak imagery, then declined or delayed because the label point of view never came across.",
  },
  {
    icon: "fa-solid fa-camera",
    title: "Main images that do not stop the scroll",
    body: "Flat, poorly lit shots competing against editorial on-model imagery in a feed built for visual browsing.",
  },
  {
    icon: "fa-solid fa-ruler-combined",
    title: "Size information buyers cannot trust",
    body: "Generic size labels with no garment measurements, so shoppers guess, order two sizes and return one — or both.",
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
    title: "Sale periods joined too late",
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
    title: "Condition and compliance gaps",
    body: "Vintage condition, labelling and image-rights issues that risk listing removal and boutique standing.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Commission, dispatch, promotion cost and returns living outside the reporting, style by style.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person running the boutique alongside another job, so drops, deadlines and account notices get missed.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Boutique Account Management",
    href: "/ecommerce-management/",
    body: "Application support, boutique setup, settings and the weekly rhythm that keeps the store healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-shirt",
    title: "Assortment & Listing Management",
    body: "Range planning, listing creation, attributes, variations and catalogue hygiene for independent fashion.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Search & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword, attribute and trend research for how ASOS shoppers browse and filter.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Promotion & Advertising",
    href: "/ecommerce-ppc/",
    body: "Promotional participation and paid visibility structured by margin, trend window and sale calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Sale Management",
    body: "Seasonal sale and occasion-peak planning, pricing, stock cover and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Editorial on-model imagery, size and fit graphics, boutique creative and campaign assets.",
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
      "Competitor boutique and price-position analysis",
      "Category, attribute and approval requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around style, fit and occasion terms",
      "Fabric, stretch, care and condition information completed in full",
      "Size guidance with garment measurements, not just labels",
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
      "Boutique management — users, settings, approvals and notifications",
      "Listing publication, quality monitoring and issue resolution",
      "Pricing, promotion and competitor position monitoring",
    ],
    [
      "Boutique presentation and brand story maintenance",
      "Operational monitoring — paused, sold-out and restricted listings",
      "Inventory coordination including size-level and one-off stock accuracy",
    ],
    [
      "Dispatch management to marketplace service standards",
      "Performance reporting on sales, promotion, returns and boutique standing",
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
      "Category placement and trend alignment",
      "Content quality — editorial imagery, fabric detail and fit guidance",
      "Freshness and sales velocity as ranking inputs",
    ],
    [
      "Price position against comparable styles",
      "Dispatch speed, returns rate and boutique standing as visibility factors",
      "Competitor visibility tracking by category and trend",
    ],
  ];

const paidLists: string[][] = [
    [
      "Promotion structure by style, margin and trend stage",
      "Paid visibility targeting by category and search intent where available",
      "Budget management by placement and competitive position",
    ],
    [
      "Budget pacing built around sale periods and occasion peaks",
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
      "Boutique standing and performance metric monitoring",
      "Listing status — paused, restricted and quality-flagged items",
      "Dispatch time and tracking performance",
    ],
    [
      "Cancellation, claim and return tracking with cause analysis",
      "Inventory and size-level availability monitoring",
      "Pricing and promotion monitoring across competing boutiques",
    ],
    [
      "Condition grading, labelling and image-rights maintenance",
      "Market-level tax and regulatory awareness for international orders",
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
    img: "/images/jwl-gifting.webp",
    alt: "A gift box lined with white tissue paper",
    title: "Packaging & unboxing",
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
    title: "Editorial content",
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
      "Sale-period creative produced ahead of deadlines",
      "Boutique creative maintained across peak windows",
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
      "Size guidance clarity and model fit information",
      "Fabric and condition detail that sets expectations",
    ],
  },
  {
    title: "Trust",
    items: [
      "Reviews and photo reviews from real buyers",
      "Boutique story and brand presentation",
      "Returns and delivery assurances stated clearly",
    ],
  },
  {
    title: "Delivery",
    items: [
      "Dispatch speed and tracking reliability",
      "Delivery options matched to shopper expectations",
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
      "New-season drop, sale period and occasion-peak planning",
      "Trend-window timing for independent ranges",
      "Stock and cash-flow planning against forecast peak volume",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Sale participation with modelled pricing",
      "Bundles and multi-buy construction",
      "Price-competitiveness monitoring during events",
    ],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Promotion budget scaling for peak windows",
      "Campaign and category placement where available",
      "Boutique and campaign asset refresh",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution after discount, commission, dispatch and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next drop and sale cycle",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Boutique fit and approval readiness, listing quality, search visibility, returns causes and dispatch economics. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Trend and keyword research, competitor and price-position analysis, plus a contribution model with commission, dispatch and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "An annual plan built around drops, seasons and sale periods, with named owners, target metrics and size-level stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Fix attributes, rebuild size guidance and imagery, and protect boutique standing before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Promotion structured and paced to trend windows, scaled hard into sale periods and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Returns, boutique health and contribution monitored weekly, then scaling — more styles, new categories, or wider international reach.",
  },
];

const fitRows = [
  {
    goal: "Get approved as a boutique",
    fit: "Application preparation — range, imagery and brand story presented for approval.",
  },
  {
    goal: "Launch your boutique",
    fit: "Boutique setup, catalogue creation and a drop-by-drop launch plan.",
  },
  {
    goal: "Fix invisible listings",
    fit: "Listing management — attribute completion, trend-aligned titles and imagery rebuilds.",
  },
  {
    goal: "Improve product visibility",
    fit: "Search optimization — keyword, filter and content quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus promotion plus sale participation, in that order.",
  },
  {
    goal: "Cut sizing returns",
    fit: "Fit work — garment-measurement guidance, model information and return-cause analysis.",
  },
  {
    goal: "Win the sale periods",
    fit: "Campaign management — event planning, pricing, size-level stock and assets.",
  },
  {
    goal: "Expand categories or markets",
    fit: "Multi-category strategy across womenswear, menswear, vintage and accessories on one range plan.",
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
    icon: "fa-solid fa-camera",
    title: "Editorial Imagery Standards",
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
  "ASOS Marketplace behaves differently from general marketplaces, and we work to how it actually ranks and sells fashion.",
  "Assortment, drops and trend windows managed as fashion, not as a static catalogue.",
  "Size guidance and condition honesty rebuilt before promotion spend, because returns decide the margin.",
  "Main images styled to compete in a fashion feed, not merely to document the product.",
  "Sale periods and occasion peaks planned well ahead rather than reactively.",
  "Style-level click-through, conversion and returns drive decisions rather than category folklore.",
  "Contribution after commission, dispatch, promotion and returns — less flattering, more useful.",
  "ASOS Marketplace alongside your own store and other fashion channels, on one range strategy.",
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
    name: "Velour Lane",
    sub: "ASOS Marketplace — womenswear boutique",
    img: "/images/lazada-case-aurelia.webp",
    alt: "A studio shot of a white dress",
    gallery: "Velour Lane listing imagery",
    challenge: "A distinctive range with generic sizing and flat main images, sitting low in filtered browsing despite fair pricing.",
    services: "Catalogue management, boutique management and content.",
    strategy: "Rebuild attributes and titles around style and occasion terms, replace size labels with garment measurements, refresh editorial imagery.",
    result: "Click-through and conversion improved across the core range, with sizing returns down at the next sale period.",
    metrics: [
      { value: "Up", label: "Campaign revenue" },
      { value: "Down", label: "Sizing returns" },
      { value: "Up", label: "Conversion" },
    ],
  },
  {
    name: "Archive Nine",
    sub: "ASOS Marketplace — vintage",
    img: "/images/daraz-case-aurelia.webp",
    alt: "A model in a t-shirt and denim shorts",
    gallery: "Archive Nine drop creative",
    challenge: "One-off vintage pieces listed with thin condition notes, driving returns and oversell risk on unique stock.",
    services: "Conversion optimization, listing management and operations.",
    strategy: "Standardise condition grading and measurements, tighten availability discipline, and rebuild detail imagery.",
    result: "Conversion improved, claim rate fell, and margin per order strengthened on the same stock.",
    metrics: [
      { value: "Up", label: "Conversion" },
      { value: "Down", label: "Claim rate" },
      { value: "Stronger", label: "Margin per order" },
    ],
  },
  {
    name: "Studio Fern",
    sub: "ASOS Marketplace — occasionwear",
    img: "/images/dhg-case-vantail.webp",
    alt: "Leather boots photographed as a product pair",
    gallery: "Studio Fern campaign creative",
    challenge: "A flat promotion budget all year, so occasion peaks were under-funded and fading styles kept spending.",
    services: "Promotion management, campaign management and analytics.",
    strategy: "Make the budget follow trend windows and the sale calendar, and restructure promotion by margin band.",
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
    <div className="aso-card-head">
      <span className="aso-tile aso-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="aso-list-card">
      <div className="aso-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AsosMarketplaceSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero aso-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">ASOS Marketplace Seller Management</Pill>
              <h1>ASOS Marketplace Seller Management for Independent Fashion Boutiques</h1>
              <p className="lead">Application and boutique setup, listing quality, sizing and returns control, editorial imagery and campaign planning — managed as one channel for independent, vintage and emerging fashion labels.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row aso-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an ASOS Marketplace audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="aso-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/cs-lumen-hero.webp"
                  alt="Fashion studio with a clothing rack and styled garments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="aso-hero-stats">
                {heroStats.map((s) => (
                  <div className="aso-hero-stat" key={s.label}>
                    <span className="aso-hero-stat-icon">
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
      <section className="section aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>ASOS Marketplace seller challenges we solve</h2>
            <p className="lead">ASOS Marketplace shoppers browse for distinctive fashion, not commodity basics. Most struggling boutiques are held back by imagery, sizing honesty or dispatch discipline before promotion is even relevant.</p>
          </div>
          <div className="aso-prob-grid">
            {problems.map((p) => (
              <article className="aso-prob-card" key={p.title}>
                <span className="aso-tile aso-tile-orange aso-tile-lg">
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
      <section className="section section-soft aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our ASOS Marketplace services</h2>
            <p className="lead">Eight services covering the whole boutique. On ASOS Marketplace, approval, presentation and fit information gate everything else, so that is where the work starts.</p>
          </div>
          <div className="aso-services-grid">
            {services.map((s) => (
              <article className="aso-service-card" key={s.num}>
                <p className="aso-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="aso-closing">Selling fashion on other marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/fashion-ecommerce-agency/">fashion eCommerce</Link> page.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Dispatch reliability and listing freshness are the two things that most often hold a boutique back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="aso-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to ASOS Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because nothing converts until imagery, sizing and condition information match how fashion shoppers decide.</p>
          </div>
          <div className="aso-ops-grid">
            {catalogCards.map((c) => (
              <article className="aso-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="aso-closing">On the last few boutiques we took on, a large share of listings had weak main images and generic sizing. Fixing both is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>ASOS Marketplace search &amp; organic visibility</h2>
            <p className="lead">Visibility blends relevance, imagery, price position, freshness and boutique performance. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="aso-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>ASOS Marketplace promotion &amp; paid growth</h2>
            <p className="lead">Promotional activity should follow fashion seasons and sale moments. Discounting weak listings, or lines already short on sizes, wastes margin.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="aso-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Editorial by default, and fit-led throughout. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="aso-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="aso-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="aso-bullets-card">
            <div className="aso-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="aso-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section aso-page aso-navy">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and here the main image, the price and the size information do most of the selling.</p>
          </div>
          <div className="aso-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="aso-journey-item">
                <h4 className="aso-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right aso-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="aso-conv-grid">
            {conversionCards.map((c) => (
              <article className="aso-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list aso-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="aso-closing aso-closing-navy">Weak size and condition information quietly caps conversion and inflates returns no matter how good the imagery is. Fixing fit honesty is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Dispatch performance, returns handling and boutique standing affect placement and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Fashion retail runs on new-season drops, sale periods and occasion peaks. The calendar is concentrated and planning starts well before each one.</p>
          </div>
          <div className="aso-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="aso-timeline-item">
                <h4 className="aso-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right aso-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="aso-ops-grid">
            {campaignCards.map((c) => (
              <article className="aso-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="aso-closing">Sale periods are won on stock depth in the right sizes and honest fit information, not on last-minute discounting. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our ASOS Marketplace growth process</h2>
            <p className="lead">Six steps. Approval, imagery and sizing sit at the front, because nothing else can start until the boutique is accepted and the products are honestly presented.</p>
          </div>
          <div className="aso-steps-grid">
            {steps.map((s) => (
              <article className="aso-step-card" key={s.num}>
                <p className="aso-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="aso-closing">Promoting listings with generic sizing and weak main images is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>ASOS Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most boutiques need two of these, not eight.</p>
          </div>
          <div className="aso-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`aso-compare-row${i % 2 === 1 ? " aso-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for ASOS Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="aso-why-grid">
            {whyUs.map((w, i) => (
              <article className="aso-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>ASOS Marketplace results &amp; case studies</h2>
            <p className="lead">Three boutiques with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="aso-case-grid">
            {cases.map((c) => (
              <article className="aso-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="aso-case-sub">{c.sub}</p>
                <Image
                  className="aso-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="aso-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="aso-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="aso-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="aso-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="aso-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="aso-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="aso-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row aso-case-btns">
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
      <section className="section aso-page">
        <div className="container">
          <div className="aso-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ASOS Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most ASOS Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section aso-page final-cta-blue aso-cta">
        <div className="container">
          <h2>Find out what your ASOS Marketplace boutique is actually capable of</h2>
          <p className="lead">Book an ASOS Marketplace audit. We will review boutique fit and approval readiness, listing quality, sizing and returns, imagery and dispatch economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row aso-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an ASOS Marketplace audit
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
