import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Myntra Seller Management Agency | India Fashion Marketplace",
  description: "Myntra seller management for fashion brands in India: curated onboarding readiness, catalogue and size-chart quality, returns control, ads, sale events and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/myntra-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/myntra-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Myntra Seller Management Agency | India Fashion Marketplace",
    description: "Myntra seller management for fashion brands in India: curated onboarding readiness, catalogue and size-chart quality, returns control, ads, sale events and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Myntra Seller Management Agency | India Fashion Marketplace",
    description: "Myntra seller management for fashion brands in India: curated onboarding readiness, catalogue and size-chart quality, returns control, ads, sale events and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Can any brand sell on Myntra?",
    a: "Not automatically. Myntra onboards sellers and brands through a curated, approval-led process rather than open self-registration, and category and brand fit are assessed before a store goes live. We prepare your catalogue, brand assets and compliance documentation so the application presents properly, but approval itself sits with Myntra.",
  },
  {
    q: "How is Myntra different from general marketplaces in India?",
    a: "Myntra is fashion-first, so shoppers arrive expecting branded apparel, footwear, beauty and accessories with strong imagery and reliable sizing. Brand presentation, fit information and return experience carry far more weight than on a general-merchandise marketplace.",
  },
  {
    q: "How do Myntra fees work?",
    a: "Costs generally combine a category-based commission with fulfilment, shipping and returns charges that depend on the model you operate under, plus any advertising you choose to run. The detail varies by category and arrangement, so we model contribution per style group before pricing rather than working from a headline rate.",
  },
  {
    q: "What fulfilment models are available?",
    a: "Depending on category and approval, sellers may dispatch from their own facility or place stock through platform-linked fulfilment arrangements. The right model depends on where stock sits, pin-code coverage, delivery promise and your returns profile, so we model both routes rather than assuming one.",
  },
  {
    q: "Why do sizing and returns matter so much on Myntra?",
    a: "Fashion returns are driven largely by fit and expectation, and Indian shoppers compare size charts across brands that size differently. Clear garment measurements, model information and honest fabric detail reduce avoidable returns and protect both margin and account standing.",
  },
  {
    q: "Can we sell beauty and accessories, not just apparel?",
    a: "Yes, Myntra spans footwear, beauty, watches, accessories and home categories alongside apparel, subject to brand and category approval. Beauty and personal care in particular need careful labelling and claims discipline.",
  },
  {
    q: "How do Myntra sale events work?",
    a: "Myntra runs major sale moments through the year, including its End of Reason Sale and festive-period events. Participation needs pricing, size-level stock and creative prepared ahead of deadlines, with discount depth modelled against commission and returns so a sale does not buy revenue at a loss.",
  },
  {
    q: "Who owns the Myntra seller account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you.",
  },
];
const heroStats = [
  {
    icon: "fa-solid fa-shirt",
    value: "+28%",
    label: "Sale-event revenue",
  },
  {
    icon: "fa-solid fa-ruler-combined",
    value: "-16%",
    label: "Sizing returns",
  },
  {
    icon: "fa-solid fa-chart-line",
    value: "2.7x",
    label: "Ads ROAS",
  },
  {
    icon: "fa-solid fa-star",
    value: "Healthy",
    label: "Seller standing",
  },
];

const heroChecks = [
  "Catalogue and brand presentation built to pass curated onboarding and stay compliant",
  "Size charts and fit guidance that cut avoidable returns before they happen",
  "End of Reason Sale and festive events planned ahead, with discount depth modelled on margin",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-door-open",
    title: "Onboarding attempted unprepared",
    body: "Applications submitted with thin brand assets and incomplete documentation, stalling a curated approval process.",
  },
  {
    icon: "fa-solid fa-shirt",
    title: "A static range in a fashion-first store",
    body: "The same catalogue left untouched across seasons while competing brands refresh, so visibility decays.",
  },
  {
    icon: "fa-solid fa-ruler-combined",
    title: "Size charts buyers cannot trust",
    body: "Generic size labels with no garment measurements, so shoppers guess, order two sizes and return one — or both.",
  },
  {
    icon: "fa-solid fa-camera",
    title: "Imagery below brand standard",
    body: "Flat product shots competing against styled on-model imagery in a feed built for visual browsing.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Discounting without a returns model",
    body: "Sale prices set on product cost and commission alone, with fashion return rates quietly erasing the margin.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Stock depth in the wrong sizes",
    body: "Units concentrated in slow sizes while the sizes shoppers want sell out during the short sale window.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Returns treated as bad luck",
    body: "Return reasons never analysed, so the same fit, fabric and expectation issues repeat season after season.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Sale events joined too late",
    body: "End of Reason Sale entered at the deadline with no size cover, weak creative and unmodelled discounting.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Ads spend on weak listings",
    body: "Paid visibility driving traffic to listings with poor imagery and sizing, converting badly.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete attributes",
    body: "Colour, fabric, fit, occasion and pattern fields left blank, so products miss filtered browsing where fashion shoppers actually shop.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Compliance gaps",
    body: "Labelling, fibre content, MRP and image-rights issues that risk listing removal or onboarding rejection.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person running the account alongside another job, so sale deadlines and account notices get missed.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Myntra Account Management",
    href: "/ecommerce-management/",
    body: "Onboarding readiness, account operations, seller settings and the weekly rhythm that keeps the store healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-shirt",
    title: "Catalogue & Listing Management",
    body: "Range planning, listing creation, attributes, size variations and catalogue hygiene for fashion.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Myntra Search Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword, attribute and trend research for how Indian fashion shoppers browse and filter.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Myntra Advertising Management",
    href: "/ecommerce-ppc/",
    body: "On-platform advertising structured by margin, season and the sale-event calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Sale Event Management",
    body: "End of Reason Sale, festive and seasonal event planning, pricing, size cover and analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "On-model imagery, size and fit graphics, brand storefront creative and campaign assets.",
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
      "Competitor brand, range and price-position analysis",
      "Category, attribute and onboarding requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around style, fit and occasion terms",
      "Fabric, stretch, wash and care information completed in full",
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
    "Pricing, discount and competitor position monitoring",
  ],
  [
    "Brand storefront presentation to fashion-retail standard",
    "Operational monitoring — paused, out-of-stock and restricted listings",
    "Inventory coordination including size-level stock planning for sales",
  ],
  [
    "Fulfilment management across seller-dispatch and platform arrangements",
    "Performance reporting on sales, ads spend, returns and account standing",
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
    "Content quality — on-model imagery, fabric detail and fit guidance",
    "Sales velocity and freshness as ranking inputs",
  ],
  [
    "Price position against comparable styles and brands",
    "Dispatch speed, returns rate and account standing as visibility factors",
    "Competitor visibility tracking by category and trend",
  ],
];

const paidLists: string[][] = [
  [
    "Advertising structure by style, margin and season stage",
    "Targeting by category, brand and search intent",
    "Budget management by placement and competitive position",
  ],
  [
    "Budget pacing built around sale events and festive peaks",
    "Performance analysis reviewed weekly at style level",
    "Campaign-window scaling rather than flat annual spend",
  ],
  [
    "Discount and advertising interaction modelled together",
    "New-season launch support versus proven-style scaling",
    "Advertising measured against contribution after returns",
  ],
];

const healthLists: string[][] = [
  [
    "Account standing and performance metric monitoring",
    "Listing status — paused, restricted and quality-flagged items",
    "Dispatch time, pin-code coverage and tracking performance",
  ],
  [
    "Cancellation, claim and return tracking with cause analysis",
    "Inventory and size-level availability monitoring",
    "Pricing and discount monitoring across competing brands",
  ],
  [
    "Product compliance, labelling, MRP and image-rights maintenance",
    "Indian tax and regulatory awareness",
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
    img: "/images/fsh-insight-seo.webp",
    alt: "Sneakers beside a folded hoodie on a plain background",
    title: "Footwear & styling images",
  },
  {
    img: "/images/etsy-tile-variation.webp",
    alt: "Holding a printed colour reference sheet",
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
    "Brand storefront creative maintained across peak windows",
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
      "Price competitiveness against comparable styles and brands",
      "Titles and attributes aligned to trend and occasion intent",
      "Bundle and set presentation where it lifts basket value",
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
      "Brand storefront presentation",
      "Returns, exchange and delivery assurances stated clearly",
    ],
  },
  {
    title: "Delivery",
    items: [
      "Dispatch speed and pin-code coverage",
      "Fulfilment route matched to category and returns profile",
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
      "End of Reason Sale, festive and seasonal event planning",
      "New-season launch and trend-window timing",
      "Stock and cash-flow planning against forecast peak volume",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Sale participation with modelled pricing",
      "Coupons, bundles and set construction",
      "Price-competitiveness monitoring during events",
    ],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Advertising budget scaling for peak windows",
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
      "Learnings fed into the next season and sale cycle",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Onboarding readiness or account health, listing quality, search visibility, advertising history and returns causes. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Trend and keyword research, competitor brand analysis, plus a contribution model with commission, shipping and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan built around seasons and sale events, with named owners, target metrics and size-level stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Fix attributes, rebuild size charts and imagery, and protect account standing before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Advertising structured and paced to season and sale windows, scaled hard into events and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Returns, account health and contribution monitored weekly, then scaling — more styles, new categories, or additional Indian channels.",
  },
];

const fitRows = [
  {
    goal: "Get onboarded on Myntra",
    fit: "Curated-onboarding readiness — brand assets, catalogue preparation and compliance documentation.",
  },
  {
    goal: "Fix invisible listings",
    fit: "Listing management — attribute completion, trend-aligned titles and imagery rebuilds.",
  },
  {
    goal: "Improve product visibility",
    fit: "Myntra search optimization — keyword, filter and content quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus advertising plus sale-event participation, in that order.",
  },
  {
    goal: "Cut sizing returns",
    fit: "Fit work — garment-measurement size charts, model information and return-cause analysis.",
  },
  {
    goal: "Win the sale events",
    fit: "Campaign management — End of Reason Sale planning, pricing, size-level stock and assets.",
  },
  {
    goal: "Improve advertising efficiency",
    fit: "Advertising restructure — targeting, budgets and sale-window pacing.",
  },
  {
    goal: "Expand categories",
    fit: "Multi-category strategy across apparel, footwear, beauty and accessories on one range plan.",
  },
];

const whyUs: OpsCard[] = [
  {
    icon: "fa-solid fa-store",
    title: "Fashion-First Expertise",
    items: [],
  },
  {
    icon: "fa-solid fa-door-open",
    title: "Onboarding Readiness",
    items: [],
  },
  {
    icon: "fa-solid fa-ruler-combined",
    title: "We Fix Fit First",
    items: [],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Fulfilment Modelled, Not Assumed",
    items: [],
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Sale Calendar Discipline",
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
  "Myntra behaves differently from general marketplaces, and we work to how it actually ranks and sells fashion in India.",
  "Brand assets, catalogue and documentation prepared properly for a curated approval process.",
  "Size charts and fit guidance rebuilt before advertising spend, because returns decide the margin.",
  "Seller dispatch versus platform arrangements decided on contribution maths and pin-code coverage.",
  "End of Reason Sale and festive events planned well ahead rather than reactively.",
  "Style-level click-through, conversion and returns drive decisions rather than category folklore.",
  "Contribution after commission, shipping, advertising and returns — less flattering, more useful.",
  "Myntra alongside Amazon India, Ajio, your own store and other fashion channels, on one range strategy.",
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
    name: "Aaranya",
    sub: "Myntra — womenswear",
    img: "/images/lazada-case-aurelia.webp",
    alt: "A studio shot of a white dress",
    gallery: "Aaranya listing imagery",
    challenge: "A static range with generic size charts, sitting low in filtered browsing despite competitive pricing.",
    services: "Catalogue management, account management and content.",
    strategy: "Rebuild attributes and titles around style and occasion terms, replace size charts with garment measurements, refresh main imagery.",
    result: "Click-through and conversion up across the core range, with sizing returns down at the next sale event.",
    metrics: [
      { value: "+28%", label: "Sale revenue" },
      { value: "-16%", label: "Sizing returns" },
      { value: "+21%", label: "Conversion" },
    ],
  },
  {
    name: "Kicks District",
    sub: "Myntra — footwear",
    img: "/images/fsh-returns.webp",
    alt: "Folded clothing packed into a box ready for delivery or return",
    gallery: "Kicks District campaign creative",
    challenge: "Advertising spend driving traffic to listings with weak imagery and incomplete size and fit information.",
    services: "Conversion optimization, listing management and operations.",
    strategy: "Rebuild imagery and fit guidance, complete attributes, and tighten dispatch and exchange handling.",
    result: "Conversion up, exchange rate down, and margin per order improved on the same range.",
    metrics: [
      { value: "+25%", label: "Conversion" },
      { value: "-14%", label: "Exchange rate" },
      { value: "+13%", label: "Margin/order" },
    ],
  },
  {
    name: "GlowKart Beauty",
    sub: "Myntra — beauty & accessories",
    img: "/images/tiktok-case-aurelia.webp",
    alt: "A studio set prepared for filming",
    gallery: "GlowKart campaign creative",
    challenge: "A flat advertising budget all year, so sale events were under-funded and fading lines kept spending.",
    services: "Advertising management, campaign management and analytics.",
    strategy: "Make the budget follow the sale calendar and restructure advertising by margin band.",
    result: "Advertising return up on similar annual spend, with most of it now deployed inside peak windows.",
    metrics: [
      { value: "2.7x", label: "Ads ROAS" },
      { value: "56%", label: "Spend in peaks" },
      { value: "+26%", label: "Promo revenue" },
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
    <div className="myn-card-head">
      <span className="myn-tile myn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="myn-list-card">
      <div className="myn-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MyntraSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero myn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Myntra Seller Management</Pill>
              <h1>Myntra Seller Management for Fashion Brands in India</h1>
              <p className="lead">Onboarding readiness, catalogue quality, sizing and returns control, on-platform advertising and sale-event planning — managed as one channel for India's fashion-first marketplace.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row myn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Myntra audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="myn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-conversion.webp"
                  alt="Two shoppers comparing a fashion product on a phone with a payment card in hand"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="myn-hero-stats">
                {heroStats.map((s) => (
                  <div className="myn-hero-stat" key={s.label}>
                    <span className="myn-hero-stat-icon">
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
      <section className="section myn-page">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Myntra seller challenges we solve</h2>
            <p className="lead">Myntra rewards brand presentation, strong imagery and accurate fit information. Most struggling sellers are stuck on onboarding readiness, sizing or returns before advertising is even relevant.</p>
          </div>
          <div className="myn-prob-grid">
            {problems.map((p) => (
              <article className="myn-prob-card" key={p.title}>
                <span className="myn-tile myn-tile-orange myn-tile-lg">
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
      <section className="section section-soft myn-page">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Myntra services</h2>
            <p className="lead">Eight services covering the whole store. On Myntra, catalogue quality and fit accuracy gate everything else, so that is where the work starts.</p>
          </div>
          <div className="myn-services-grid">
            {services.map((s) => (
              <article className="myn-service-card" key={s.num}>
                <p className="myn-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="myn-closing">Selling fashion in India on other marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/fashion-ecommerce-agency/">fashion eCommerce</Link> page.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft myn-page">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Catalogue freshness and dispatch reliability are the two things that most often hold a Myntra store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="myn-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Myntra.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section myn-page">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because nothing converts until attributes, sizing and imagery match how fashion shoppers filter and decide.</p>
          </div>
          <div className="myn-ops-grid">
            {catalogCards.map((c) => (
              <article className="myn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="myn-closing">On the last few fashion accounts we took on, a large share of listings had incomplete attributes and generic size charts. Fixing both is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft myn-page">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Myntra search &amp; organic visibility</h2>
            <p className="lead">Visibility on Myntra blends relevance, imagery, price competitiveness, sales velocity and account health. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="myn-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section myn-page">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Myntra advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should follow seasons and the sale calendar. A flat budget over-funds fading styles and under-funds the events that actually move volume.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="myn-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft myn-page">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Fit-led by default, and campaign-heavy around sale events. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="myn-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="myn-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="myn-bullets-card">
            <div className="myn-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="myn-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section myn-page myn-navy">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Myntra the main image, the price and the size chart do most of the selling.</p>
          </div>
          <div className="myn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="myn-journey-item">
                <h4 className="myn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right myn-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="myn-conv-grid">
            {conversionCards.map((c) => (
              <article className="myn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list myn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="myn-closing myn-closing-navy">A weak size chart quietly caps conversion and inflates returns no matter how good the imagery is. Fixing fit information is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section myn-page">
        <div className="container">
          <div className="myn-head">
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
      <section className="section myn-page">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Fashion retail on Myntra runs on seasons, festive peaks and sale events. The calendar is concentrated, and planning starts well before each peak.</p>
          </div>
          <div className="myn-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="myn-timeline-item">
                <h4 className="myn-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right myn-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="myn-ops-grid">
            {campaignCards.map((c) => (
              <article className="myn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="myn-closing">Sale events in fashion are won on stock depth in the right sizes and honest fit information, not on last-minute discounting. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft myn-page">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Myntra growth process</h2>
            <p className="lead">Six steps. Catalogue, sizing and imagery sit at the front, because nothing else can start until the products are complete, wearable on paper and priced on real margin.</p>
          </div>
          <div className="myn-steps-grid">
            {steps.map((s) => (
              <article className="myn-step-card" key={s.num}>
                <p className="myn-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="myn-closing">Promoting listings with generic size charts and weak main images is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section myn-page">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Myntra services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="myn-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`myn-compare-row${i % 2 === 1 ? " myn-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft myn-page">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Myntra</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="myn-why-grid">
            {whyUs.map((w, i) => (
              <article className="myn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section myn-page">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Myntra results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="myn-case-grid">
            {cases.map((c) => (
              <article className="myn-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="myn-case-sub">{c.sub}</p>
                <Image
                  className="myn-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="myn-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="myn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="myn-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="myn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="myn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="myn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="myn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row myn-case-btns">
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
      <section className="section myn-page">
        <div className="container">
          <div className="myn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Myntra FAQs</h2>
            <p className="lead">Eight questions that come up in most Myntra conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section myn-page final-cta-blue myn-cta">
        <div className="container">
          <h2>Find out what your Myntra store is actually capable of</h2>
          <p className="lead">Book a Myntra audit. We will review onboarding readiness or account health, listing quality, sizing and returns, advertising history and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row myn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Myntra audit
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
