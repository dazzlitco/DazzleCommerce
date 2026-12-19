import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ABOUT YOU Seller Management Agency | German & EU Fashion",
  description:
    "ABOUT YOU seller management: partner onboarding support, fashion catalogue and feed quality, German content, sizing and returns control, campaigns and EU growth.",
  alternates: { canonical: "https://dazzlecommerce.com/about-you-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/about-you-seller-management/",
    siteName: "Dazzle Commerce",
    title: "ABOUT YOU Seller Management Agency | German & EU Fashion",
    description:
      "ABOUT YOU seller management: partner onboarding support, fashion catalogue and feed quality, German content, sizing and returns control, campaigns and EU growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "ABOUT YOU Seller Management Agency | German & EU Fashion",
    description:
      "ABOUT YOU seller management: partner onboarding support, fashion catalogue and feed quality, German content, sizing and returns control, campaigns and EU growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Can any fashion brand sell on ABOUT YOU?",
    a: "Not automatically — ABOUT YOU works through a partner model, so brand fit, range and operational readiness are assessed during onboarding, including how your catalogue and stock integrate. We check fit and the integration route before promising a launch date, and we will say plainly if another European channel suits you better.",
  },
  {
    q: "Which markets can partners sell in?",
    a: "Germany is the home market, with a wider European footprint that varies by partner arrangement and category. We plan language, pricing, delivery and returns market by market rather than switching on every country at once.",
  },
  {
    q: "How do partner fees and margins work?",
    a: "Costs generally sit inside the commercial terms agreed for the partner arrangement — commission or margin structures, logistics and any promotional participation — varying by category and agreement. We build a contribution model per product group before pricing, with European fashion returns included.",
  },
  {
    q: "What integration and fulfilment options are available?",
    a: "Catalogue, stock and order flows typically integrate through feeds or platform connections agreed at onboarding, and fulfilment may run through partner dispatch or platform arrangements depending on the model. The right route depends on where stock sits and the delivery promise in each market.",
  },
  {
    q: "Why do sizing and returns matter so much in European fashion?",
    a: "Fit is the largest driver of fashion returns, and return expectations are high. Garment measurements, model information and honest fabric detail reduce avoidable returns and protect both margin and partner standing.",
  },
  {
    q: "What content standards should we expect?",
    a: "Complete attributes, consistent sizing, strong on-model imagery and German-first product content as a baseline, extended into other market languages as you expand. Personalised discovery rewards complete data, so thin feeds underperform quietly.",
  },
  {
    q: "How do promotions and sale periods work?",
    a: "Sale periods and seasonal moments run through the fashion calendar, with timing and mechanics varying by market. Participation needs pricing, size-level stock and creative prepared ahead of deadlines, with discount depth modelled against terms and returns.",
  },
  {
    q: "Who owns the partner account and product data?",
    a: "You do, always. We work under our own user permissions wherever the arrangement allows. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you.",
  },
];

const heroStats = [
  {
    icon: "fa-solid fa-location-dot",
    value: "DE + EU",
    label: "Core markets",
  },
  {
    icon: "fa-solid fa-ruler-combined",
    value: "Clearer",
    label: "Sizing guidance",
  },
  {
    icon: "fa-solid fa-list-check",
    value: "Clean",
    label: "Catalogue feed",
  },
  {
    icon: "fa-solid fa-star",
    value: "Healthy",
    label: "Partner standing",
  },
];

const heroChecks = [
  "Partner-onboarding reality first — brand fit, integration route and timelines checked before any launch promise",
  "German-first product content with size and fit guidance that cuts avoidable returns",
  "Feed, stock and price accuracy maintained across every European market you trade in",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-handshake",
    title: "Underestimating partner onboarding",
    body: "Treating ABOUT YOU like a self-serve marketplace, then losing a season when brand assessment and integration take longer than planned.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Feed errors nobody owns",
    body: "Rejected products, stale prices and phantom stock in the feed, quietly removing bestsellers from sale.",
  },
  {
    icon: "fa-solid fa-ruler-combined",
    title: "Size information buyers cannot trust",
    body: "Generic size labels with no garment measurements, so shoppers guess, order two sizes and return one — or both.",
  },
  {
    icon: "fa-solid fa-language",
    title: "Thin German content",
    body: "Machine-translated titles and descriptions that read wrong to German shoppers and weaken personalised discovery.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing without a returns model",
    body: "Prices set on product cost and commission alone, with European fashion return rates quietly erasing the margin.",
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
    icon: "fa-solid fa-camera",
    title: "Main images that do not stop the scroll",
    body: "Flat, poorly lit shots competing against editorial on-model imagery in a personalised fashion feed.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Partner terms, logistics, promotion cost and returns living outside the reporting, style by style and market by market.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person running the account alongside another job, so feed fixes, deadlines and partner notices get missed.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Partner Account Management",
    href: "/ecommerce-management/",
    body: "Onboarding support, integration coordination, settings and the weekly rhythm that keeps the range healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-shirt",
    title: "Assortment & Listing Management",
    body: "Range planning, feed and listing quality, attributes, variations and catalogue hygiene for fashion.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Search & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword, attribute and trend research for how ABOUT YOU shoppers browse, filter and discover.",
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
    body: "Seasonal sale and occasion-peak planning per market, pricing, stock cover and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Editorial on-model imagery, size and fit graphics, brand creative and campaign assets.",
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
    body: "Style-level performance, returns analysis, contribution modelling and European expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "German and market-language keyword and filter research per category",
      "Competitor brand and price-position analysis",
      "Category, attribute and onboarding requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built around style, fit and occasion terms",
      "Fabric, stretch and care information completed in full",
      "Size guidance with garment measurements, not just labels",
      "Attributes completed to category requirement",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Feed creation, validation and quality management",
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
      "Search, filter and discovery visibility tracking",
      "Returns rate by style and size",
      "Continuous refresh on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
    [
      "Partner account management — users, settings, approvals and notifications",
      "Feed publication, rejection handling and issue resolution",
      "Pricing, promotion and competitor position monitoring",
    ],
    [
      "Brand presentation where the arrangement supports it",
      "Operational monitoring — paused, sold-out and restricted listings",
      "Inventory coordination including size-level stock planning per market",
    ],
    [
      "Fulfilment management across partner dispatch and platform arrangements",
      "Performance reporting on sales, promotion, returns and partner standing",
      "Ongoing optimization queued weekly and prioritised by likely revenue impact",
    ],
  ];

const organicLists: string[][] = [
    [
      "Keyword research from how shoppers search by style, fit and occasion",
      "Title optimization within character limits and for mobile truncation",
      "Attribute completeness, which feeds personalisation and filtered browsing",
    ],
    [
      "Category placement and trend alignment",
      "Content quality — editorial imagery, fabric detail and fit guidance",
      "Freshness and sales velocity as ranking inputs",
    ],
    [
      "Price position against comparable styles in each market",
      "Dispatch speed, returns rate and partner standing as visibility factors",
      "Competitor visibility tracking by category and market",
    ],
  ];

const paidLists: string[][] = [
    [
      "Promotion structure by style, margin and trend stage",
      "Paid visibility targeting by category and search intent where available",
      "Budget management by market, placement and competitive position",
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
      "Partner standing and performance metric monitoring",
      "Listing and feed status — rejected, paused and quality-flagged items",
      "Dispatch time and tracking performance per market",
    ],
    [
      "Cancellation, claim and return tracking with cause analysis",
      "Inventory and size-level availability monitoring",
      "Pricing and promotion monitoring across competing brands",
    ],
    [
      "Labelling, fibre-content and image-rights maintenance",
      "European tax and regulatory awareness by market",
      "Operational reporting with an exception list rather than a data dump",
    ],
  ];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/fsh-insight-seo.webp",
    alt: "Sneakers beside a folded hoodie on a plain background",
    title: "Streetwear & sneakers",
  },
  {
    img: "/images/fsh-insight-conversion.webp",
    alt: "Folded shirt styled with a phone, watch and sneakers",
    title: "Styled outfit imagery",
  },
  {
    img: "/images/fsh-returns.webp",
    alt: "Folded clothing packed into a box ready for delivery or return",
    title: "Returns-ready presentation",
  },
  {
    img: "/images/bty-acquisition.webp",
    alt: "Beauty shopper holding an open compact",
    title: "Beauty & accessories",
  },
  {
    img: "/images/jumia-tile-variation.webp",
    alt: "Red, yellow and green colour samples",
    title: "Colour variations",
  },
  {
    img: "/images/jumia-tile-size.webp",
    alt: "A tape measure wrapped around a hand for scale",
    title: "Size & fit graphics",
  },
  {
    img: "/images/fsh-insight-retention.webp",
    alt: "Shopper browsing a store on a smartphone",
    title: "Mobile-first discovery",
  },
  {
    img: "/images/etsy-tile-variation.webp",
    alt: "Holding a printed colour reference sheet",
    title: "Colour accuracy checks",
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
      "Sale-period creative produced ahead of deadlines per market",
      "Brand creative maintained across peak windows",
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
      "Main-image legibility in a personalised feed",
      "Size guidance clarity and model fit information",
      "Fabric detail that sets expectations",
    ],
  },
  {
    title: "Trust",
    items: [
      "Reviews and ratings from real buyers",
      "Brand presentation and partner standing",
      "Returns and delivery assurances stated clearly",
    ],
  },
  {
    title: "Delivery",
    items: [
      "Dispatch speed and tracking reliability",
      "Fulfilment route matched to each market",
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
      "New-season drop, sale period and occasion-peak planning per market",
      "Trend-window timing for fashion ranges",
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
      "Brand and campaign asset refresh per market",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution after discount, terms, delivery and returns",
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
    body: "Partner fit and onboarding readiness, feed quality, search visibility, returns causes and fulfilment economics. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Trend and keyword research in German and target-market languages, competitor analysis, plus a contribution model with terms, delivery and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "An annual plan built around drops, seasons and sale periods, with named owners, target metrics and size-level stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Fix feed errors and attributes, rebuild size guidance and imagery, and protect partner standing before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Promotion structured and paced to trend windows, scaled hard into sale periods and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Returns, partner health and contribution monitored weekly, then scaling — more styles, new categories, or additional European markets.",
  },
];

const fitRows = [
  {
    goal: "Check partner fit",
    fit: "Brand, range and integration review, with an honest verdict on onboarding before you invest.",
  },
  {
    goal: "Launch on ABOUT YOU",
    fit: "Partner onboarding support, feed setup, catalogue creation and a market-by-market launch plan.",
  },
  {
    goal: "Fix invisible listings",
    fit: "Feed and listing management — attribute completion, localised titles and imagery rebuilds.",
  },
  {
    goal: "Improve product visibility",
    fit: "Search and discovery optimization — keyword, filter and content quality work.",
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
    fit: "Campaign management — event planning, pricing, size-level stock and assets per market.",
  },
  {
    goal: "Expand across Europe",
    fit: "Multi-market strategy across Germany and wider Europe on one range plan.",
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
    icon: "fa-solid fa-language",
    title: "German-First Content",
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
  "ABOUT YOU behaves differently from general marketplaces, and we work to how its partner model and personalised discovery actually operate.",
  "Assortment, drops and trend windows managed as fashion, not as a static catalogue.",
  "Size guidance rebuilt before promotion spend, because European fashion returns decide the margin.",
  "Listings written for German shoppers first, then extended market by market as you expand.",
  "Sale periods and occasion peaks planned well ahead rather than reactively.",
  "Style-level click-through, conversion and returns drive decisions rather than category folklore.",
  "Contribution after partner terms, delivery, promotion and returns — less flattering, more useful.",
  "ABOUT YOU alongside your own store and other European fashion channels, on one range strategy.",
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
    name: "Lina Mare",
    sub: "ABOUT YOU — womenswear",
    img: "/images/shopee-case-aurelia.webp",
    alt: "A model photographed in a dress",
    gallery: "Lina Mare listing imagery",
    challenge: "A strong range held back by feed rejections, generic sizing and thin German content after onboarding.",
    services: "Feed and catalogue management, partner management and content.",
    strategy: "Clear feed errors, complete attributes, replace size labels with garment measurements and rewrite German titles.",
    result: "Click-through and conversion improved across the core range, with sizing returns down at the next sale period.",
    metrics: [
      { value: "Up", label: "Campaign revenue" },
      { value: "Down", label: "Sizing returns" },
      { value: "Up", label: "Conversion" },
    ],
  },
  {
    name: "Form & Faden",
    sub: "ABOUT YOU — menswear essentials",
    img: "/images/aliexpress-case-casalumo.webp",
    alt: "Measuring tapes for sizing reference",
    gallery: "Form & Faden fit work",
    challenge: "Promotion spend driving traffic to listings with weak imagery and unclear fit and fabric information.",
    services: "Conversion optimization, listing management and operations.",
    strategy: "Rebuild imagery and fit guidance, complete attributes, and tighten dispatch and returns handling.",
    result: "Conversion improved, claim rate fell, and margin per order strengthened on the same range.",
    metrics: [
      { value: "Up", label: "Conversion" },
      { value: "Down", label: "Claim rate" },
      { value: "Stronger", label: "Margin per order" },
    ],
  },
  {
    name: "Atelier Nord",
    sub: "ABOUT YOU — accessories & jewellery",
    img: "/images/jwl-acquisition.webp",
    alt: "A diamond necklace displayed on a mannequin bust",
    gallery: "Atelier Nord campaign creative",
    challenge: "A flat promotion budget all year, so occasion peaks were under-funded and fading lines kept spending.",
    services: "Promotion management, campaign management and analytics.",
    strategy: "Make the budget follow trend windows and the sale calendar, and restructure promotion by margin band and market.",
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
    <div className="aby-card-head">
      <span className="aby-tile aby-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="aby-list-card">
      <div className="aby-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AboutYouSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero aby-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">ABOUT YOU Seller Management</Pill>
              <h1>ABOUT YOU Seller Management for Fashion Brands in Germany & Europe</h1>
              <p className="lead">Partner onboarding support, catalogue and feed quality, German-language content, sizing and returns control and campaign planning — managed as one channel for fashion brands expanding across Europe.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row aby-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an ABOUT YOU audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="aby-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-conversion.webp"
                  alt="Two shoppers comparing a fashion product on a phone with a payment card in hand"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="aby-hero-stats">
                {heroStats.map((s) => (
                  <div className="aby-hero-stat" key={s.label}>
                    <span className="aby-hero-stat-icon">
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
      <section className="section aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>ABOUT YOU seller challenges we solve</h2>
            <p className="lead">ABOUT YOU shoppers discover fashion through personalised feeds and strong imagery. Most struggling partners are held back by feed quality, sizing honesty or returns economics before promotion is even relevant.</p>
          </div>
          <div className="aby-prob-grid">
            {problems.map((p) => (
              <article className="aby-prob-card" key={p.title}>
                <span className="aby-tile aby-tile-orange aby-tile-lg">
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
      <section className="section section-soft aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our ABOUT YOU services</h2>
            <p className="lead">Eight services covering the whole partner presence. On ABOUT YOU, onboarding, data quality and fit information gate everything else, so that is where the work starts.</p>
          </div>
          <div className="aby-services-grid">
            {services.map((s) => (
              <article className="aby-service-card" key={s.num}>
                <p className="aby-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="aby-closing">Selling fashion on other European marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/fashion-ecommerce-agency/">fashion eCommerce</Link> page.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Feed accuracy and dispatch reliability are the two things that most often hold a partner range back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="aby-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to ABOUT YOU.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because personalised discovery only works when attributes, sizing and imagery are complete and consistent.</p>
          </div>
          <div className="aby-ops-grid">
            {catalogCards.map((c) => (
              <article className="aby-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="aby-closing">On the last few fashion feeds we took on, a large share of listings had incomplete attributes and generic sizing. Fixing both is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>ABOUT YOU search &amp; organic visibility</h2>
            <p className="lead">Visibility blends relevance, personalisation signals, imagery, price position and partner performance. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="aby-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>ABOUT YOU promotion &amp; paid growth</h2>
            <p className="lead">Promotional activity should follow fashion seasons and sale moments in each market. Discounting weak listings, or lines already short on sizes, wastes margin.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="aby-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Editorial by default, and fit-led throughout. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="aby-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="aby-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="aby-bullets-card">
            <div className="aby-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="aby-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section aby-page aby-navy">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and here the main image, the price and the size information do most of the selling.</p>
          </div>
          <div className="aby-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="aby-journey-item">
                <h4 className="aby-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right aby-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="aby-conv-grid">
            {conversionCards.map((c) => (
              <article className="aby-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list aby-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="aby-closing aby-closing-navy">Weak size information quietly caps conversion and inflates returns no matter how good the imagery is. Fixing fit honesty is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Dispatch performance, returns handling and partner standing affect placement and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">European fashion retail runs on new-season drops, sale periods and occasion peaks, market by market. Planning starts well before each one.</p>
          </div>
          <div className="aby-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="aby-timeline-item">
                <h4 className="aby-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right aby-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="aby-ops-grid">
            {campaignCards.map((c) => (
              <article className="aby-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="aby-closing">Sale periods are won on stock depth in the right sizes and honest fit information, not on last-minute discounting. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our ABOUT YOU growth process</h2>
            <p className="lead">Six steps. Onboarding, feed quality and sizing sit at the front, because nothing else can start until the brand is accepted and the products are honestly presented.</p>
          </div>
          <div className="aby-steps-grid">
            {steps.map((s) => (
              <article className="aby-step-card" key={s.num}>
                <p className="aby-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="aby-closing">Promoting listings with feed errors and generic sizing is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>ABOUT YOU services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most partners need two of these, not eight.</p>
          </div>
          <div className="aby-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`aby-compare-row${i % 2 === 1 ? " aby-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for ABOUT YOU</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="aby-why-grid">
            {whyUs.map((w, i) => (
              <article className="aby-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>ABOUT YOU results &amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="aby-case-grid">
            {cases.map((c) => (
              <article className="aby-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="aby-case-sub">{c.sub}</p>
                <Image
                  className="aby-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="aby-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="aby-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="aby-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="aby-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="aby-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="aby-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="aby-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row aby-case-btns">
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
      <section className="section aby-page">
        <div className="container">
          <div className="aby-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ABOUT YOU FAQs</h2>
            <p className="lead">Eight questions that come up in most ABOUT YOU conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section aby-page final-cta-blue aby-cta">
        <div className="container">
          <h2>Find out whether ABOUT YOU is the right European route for your brand</h2>
          <p className="lead">Book an ABOUT YOU audit. We will review partner fit and onboarding readiness, feed and catalogue quality, sizing and returns, and European fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row aby-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an ABOUT YOU audit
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
