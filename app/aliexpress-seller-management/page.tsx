import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "AliExpress Seller Management Agency | Cross-Border",
  description:
    "AliExpress seller management for cross-border growth: store operations, international catalog, listing optimization, ads, promotions and global strategy.",
  alternates: { canonical: "https://dazzlecommerce.com/aliexpress-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/aliexpress-seller-management/",
    siteName: "Dazzle Commerce",
    title: "AliExpress Seller Management Agency | Cross-Border",
    description:
      "AliExpress seller management for cross-border growth: store operations, international catalog, listing optimization, ads, promotions and global strategy.",
    modifiedTime: "2026-09-04T08:36:00-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "AliExpress Seller Management Agency | Cross-Border",
    description:
      "AliExpress seller management for cross-border growth: store operations, international catalog, listing optimization, ads, promotions and global strategy.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "What makes AliExpress different from a domestic marketplace?",
    a: "Everything downstream of the listing. You are selling one catalog into dozens of countries at once, each with its own price sensitivity, language, delivery expectation, duty treatment and returns behaviour. On a domestic marketplace, logistics and pricing are largely solved once. Here they are decisions you make per corridor, and getting them wrong shows up in your ratings before it shows up in your P&L.",
  },
  {
    q: "How many markets should we actually target?",
    a: "Fewer than most sellers assume at the start. We normally prioritise six to ten countries where the category demand, competition and landed-cost margin all work, and do those properly, rather than listing everywhere and localising nowhere. Adding markets is easy once the catalog and shipping structure can support them.",
  },
  {
    q: "Is machine translation good enough for listings?",
    a: "For a first pass on a long tail, sometimes. For the products that carry your revenue, no. Search behaviour differs by language, so machine-translated titles rarely match what buyers actually type. Machine translation also loses the specification detail that prevents item-not-as-described disputes, which is expensive in a way that shows up in your DSR.",
  },
  {
    q: "How do we protect our store rating?",
    a: "Mostly through listing accuracy and delivery method choice. Most rating damage comes from two places: a buyer receiving something different from what they expected, and a parcel arriving later than promised. Both are decided before the order is placed, by listing content and by which shipping method you selected for that corridor. Dispute response speed handles what is left.",
  },
  {
    q: "Should we use overseas warehouses or Choice fulfilment?",
    a: "It depends on volume, margin and how concentrated your demand is. Holding stock in-market transforms delivery times and therefore conversion and ratings, but it puts working capital in a warehouse a long way from you. We model it per market against the volume you actually have rather than the volume you hope for, and it is usually a decision for your second or third year rather than your first.",
  },
  {
    q: "How do the campaign windows work?",
    a: "The platform calendar is anchored by the 11.11 Global Shopping Festival, the March Anniversary Sale and the Summer Sale, with smaller category and country campaigns between them. Registration opens well in advance and the commercial decisions — stock, pricing, assets — have lead times longer than the registration window. Planning a quarter ahead is the minimum that works.",
  },
  {
    q: "Can you manage AliExpress alongside Amazon or eBay?",
    a: (
      <>
        Yes, and most cross-border sellers run at least two. The catalogs,
        pricing and campaign calendars benefit from being planned together,
        with the platform differences respected rather than flattened. See{" "}
        <Link href="/amazon-agency/">Amazon</Link>,{" "}
        <Link href="/ebay-store-management/">eBay</Link>, or{" "}
        <Link href="/platforms/">all platforms we support</Link>.
      </>
    ),
  },
  {
    q: "Who owns the Seller Center account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns, documentation — stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-sack-dollar", value: "+3.4x", label: "11.11 GMV" },
  { icon: "fa-solid fa-store", value: "4.8", label: "Store DSR" },
  { icon: "fa-solid fa-chart-column", value: "+29%", label: "Contribution" },
  { icon: "fa-solid fa-chart-line", value: "3.9x", label: "Ad ROAS" },
];

const heroChecks = [
  "Pricing modelled on landed cost per country, including duty, shipping and payment fees",
  "Listings localised per market rather than machine-translated from one English original",
  "Store rating, DSR and on-time delivery managed per country, because they are scored per country",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-earth-americas",
    title: "One listing for the whole world",
    body: "A single English listing sold into thirty countries, with no localisation, no local sizing and no local delivery promise.",
  },
  {
    icon: "fa-solid fa-calculator",
    title: "Pricing that ignores landed cost",
    body: "Margin set on ex-works cost, then eaten by shipping, duty, payment fees and disputes that were never in the model.",
  },
  {
    icon: "fa-solid fa-truck-plane",
    title: "Wrong shipping method per corridor",
    body: "The same shipping option applied globally, so on-time delivery rate collapses in the countries with the longest lanes.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "DSR and store rating drifting down",
    body: "Detailed Seller Ratings falling on delivery speed and item description, quietly restricting exposure and campaign access.",
  },
  {
    icon: "fa-solid fa-scale-unbalanced",
    title: "Disputes handled reactively",
    body: "Buyer-protection cases lost by default because nobody responds inside the window, in the buyer’s language.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete product attributes",
    body: "Required and recommended fields left blank, so products never appear in the filtered browsing that cross-border buyers rely on.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Campaigns joined late or not at all",
    body: "11.11, the Anniversary Sale and Summer Sale approached without registration, stock cover, pricing or assets prepared.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Advertising run as one campaign",
    body: "Keyword, smart and affiliate placements sharing one budget rule, so none can be judged or scaled on its own numbers.",
  },
  {
    icon: "fa-solid fa-percent",
    title: "Promotion stacking with no model",
    body: "Coins, store coupons, platform coupons and flash pricing landing on the same order and producing losses at volume.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Stock-outs during campaign peaks",
    body: "Selling out on day one of the festival, losing both the revenue and the ranking momentum the traffic was building.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Commission, shipping subsidy, coupon cost, dispute refunds and return cost sitting outside the reporting entirely.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person covering several marketplaces, so rating drift and registration deadlines are noticed far too late.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "AliExpress Account Management",
    href: "/ecommerce-management/",
    body: "Seller Center operations, store settings, shipping templates and the weekly rhythm that protects store rating.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Listing & Catalog Management",
    body: "Product creation, attributes, variations and catalog hygiene across the SKU estate and across markets.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "AliExpress SEO & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and attribute research per destination language, built for AliExpress search rather than for Google.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "AliExpress Advertising Management",
    href: "/ecommerce-ppc/",
    body: "Keyword, smart and affiliate placements structured by product, margin band and objective.",
  },
  {
    num: "05",
    icon: "fa-solid fa-percent",
    title: "Promotions & Campaign Management",
    body: "11.11, Anniversary and Summer Sale registration, coupon strategy, flash deals and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Localised Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Listing imagery, specification graphics, store decoration and campaign assets adapted per market.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Listing effectiveness, pricing, delivery clarity and the trust signals that close a cross-border buyer.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Contribution modelling by country, market prioritisation and cross-border expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Keyword research per destination language",
      "Competitor listing and price-position analysis by country",
      "Category and attribute requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built to AliExpress conventions and mobile truncation",
      "Specifications completed in full, including compliance detail",
      "Descriptions structured for translation rather than idiom",
      "Sizing, voltage and compatibility stated per market",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Category placement and product taxonomy",
      "Variation and SKU structure across markets",
      "Bulk upload templates and feed hygiene",
      "Restricted and regulated product screening",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Content completeness tracked product by product",
      "Search visibility by keyword, language and product",
      "Conversion rate by product and by destination country",
      "Continuous updates on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Seller Center account management — users, settings and notifications",
    "Product creation, updates and resolution of rejected or restricted listings",
    "Shipping template configuration per corridor and per product weight band",
  ],
  [
    "Pricing, coupons, coins, flash deals and store promotion configuration",
    "Store decoration and storefront maintenance across languages",
    "Operational monitoring — offline, out-of-stock and pending-review products",
  ],
  [
    "Inventory coordination including campaign stock cover per market",
    "Dispute, refund and buyer-protection case handling within response windows",
    "Performance reporting on GMV, ad spend, DSR and on-time delivery by country",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research per destination language, from AliExpress search behaviour",
    "Title optimization within character limits and for mobile truncation",
    "Multi-language coverage across the priority destination markets",
  ],
  [
    "Attribute completeness, which feeds relevance and filtered browsing",
    "Category and taxonomy placement",
    "Content completeness — images, specifications and description depth",
  ],
  [
    "Sales history and price competitiveness as relevance evidence",
    "Store rating and delivery performance as visibility inputs",
    "Competitor visibility and price-position tracking by country",
  ],
];

const paidLists: string[][] = [
  [
    "Keyword-targeted placement structured by product, intent and margin band",
    "Smart and automated placement used where the catalog is broad and data is thin",
    "Affiliate commission rates set per product rather than as one store-wide number",
  ],
  [
    "Campaign structure built so performance is readable by product and by country",
    "Negative and exclusion discipline reviewed weekly rather than at campaign level",
    "Bid management by placement, country and competitive position",
  ],
  [
    "Budget pacing built around 11.11, Anniversary and Summer Sale windows",
    "Advertising and promotion interaction modelled rather than managed separately",
    "Performance measured against contribution after shipping, coupons and disputes",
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
    img: "/images/aliexpress-tile-scale.webp",
    alt: "A tape measure on a plain background",
    title: "Scale & size reference",
  },
  {
    img: "/images/aliexpress-tile-spec.webp",
    alt: "A designer reviewing work on screen",
    title: "Specification graphics",
  },
  {
    img: "/images/aliexpress-tile-lifestyle.webp",
    alt: "A living room styled for a lifestyle shot",
    title: "Lifestyle images",
  },
  {
    img: "/images/aliexpress-tile-variation.webp",
    alt: "A close view of coloured sample papers",
    title: "Variation imagery",
  },
  {
    img: "/images/aliexpress-tile-sizing.webp",
    alt: "A measuring tape used for sizing",
    title: "Localised sizing charts",
  },
  {
    img: "/images/aliexpress-tile-store.webp",
    alt: "A large monitor on a wooden studio desk",
    title: "Store decoration banners",
  },
  {
    img: "/images/aliexpress-tile-campaign.webp",
    alt: "A flat screen monitor in a design workspace",
    title: "Campaign & deal tiles",
  },
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting AliExpress guidelines and legible at feed thumbnail size",
    "Scale references, because cross-border buyers cannot judge size from a studio shot",
    "Specification graphics carrying the detail that prevents item-not-as-described disputes",
    "Localised sizing, voltage and compatibility charts per destination market",
  ],
  [
    "Lifestyle imagery establishing context and use case for the target market",
    "Variation imagery so options are chosen correctly the first time",
    "Store decoration kept current across the languages you actually sell in",
    "Campaign and deal tiles prepared ahead of registration deadlines",
  ],
];

const journeyLabels = ["Visibility", "Listing", "Cart", "Purchase", "Delivered as described"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Landed price position against local alternatives",
      "Titles and attributes aligned to buying intent per language",
      "Variation and bundle presentation",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Image sequence with scale and context established early",
      "Specification clarity and expectation setting",
      "Delivery window and shipping cost stated without ambiguity",
    ],
  },
  {
    title: "Trust",
    items: [
      "Store rating, DSR and review volume as credibility signals",
      "Buyer protection and return terms stated clearly",
      "Response time on pre-purchase questions",
    ],
  },
  {
    title: "Offer",
    items: [
      "Coupon, coin and flash-deal mechanics tested against contribution",
      "Free shipping threshold economics per corridor",
      "Bundle and multi-buy pricing for freight efficiency",
    ],
  },
];

const healthLists: string[][] = [
  [
    "Store rating and Detailed Seller Ratings monitored component by component",
    "On-time delivery rate tracked per country and per shipping method",
    "Dispute and refund rate analysis by product and by reason",
  ],
  [
    "Buyer-protection case handling within the required response windows",
    "Listing status — offline, restricted, deboosted and out-of-stock items",
    "Inventory and availability monitoring, including campaign stock cover",
  ],
  [
    "Returns and cross-border reverse logistics handling",
    "Pricing and price-competitiveness monitoring by destination country",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

const crossBorderTimeline = [
  "Market selection",
  "Localization",
  "Pricing & duty",
  "Shipping method",
  "Delivery promise",
  "Post-purchase",
];

const crossBorderCards: OpsCard[] = [
  {
    icon: "fa-solid fa-earth-europe",
    title: "Market Localization",
    items: [
      "Country prioritisation by category demand, competition and margin — not by traffic volume",
      "Listing translation and localisation for Spanish, French, Russian, Portuguese, Korean and more",
      "Sizing, voltage, plug type, compliance and compatibility stated per destination market",
      "Local holiday and seasonality mapped against the platform campaign calendar",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "International Pricing",
    items: [
      "Landed-cost pricing per country including shipping, duty and payment fees",
      "Price-position analysis against local competitors, not against other AliExpress sellers alone",
      "Currency exposure reviewed on a schedule rather than absorbed silently",
      "Threshold pricing set around de minimis and local VAT collection rules",
    ],
  },
  {
    icon: "fa-solid fa-box-open",
    title: "International Catalog Strategy",
    items: [
      "One master catalog with per-market variants rather than duplicated listings",
      "SKU rationalisation — which products actually travel well and which do not",
      "Attribute and specification completeness for cross-border filtered browsing",
      "Restricted and regulated product screening before a listing is created",
    ],
  },
  {
    icon: "fa-solid fa-truck-plane",
    title: "Cross-Border Operations",
    items: [
      "Shipping method selection per corridor — AliExpress Standard, Cainiao and local carriers",
      "On-time delivery rate managed per country, because it is scored per country",
      "Overseas warehouse and Choice fulfilment evaluated against margin and volume",
      "Returns, disputes and buyer-protection handling across time zones and languages",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Store rating, catalog, content completeness, search visibility, advertising, campaign history, shipping performance and landed-cost economics reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword, competitor and price-position research per destination language, plus a landed-cost contribution model with duty, shipping, coupons and disputes in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "Market prioritisation and a twelve-month plan built around the global campaign calendar, with named owners, target metrics and stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Catalog, localisation and shipping templates first, so advertising and campaigns land on a store that can deliver on what the listing promises.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Keyword, smart and affiliate placements split and paced to the calendar, with budgets allocated by country contribution.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "DSR, delivery performance and contribution monitored weekly, then scaling — more SKUs, more markets, overseas warehousing or Choice fulfilment.",
  },
];

const fitRows = [
  {
    goal: "Launch on AliExpress",
    fit: "Account setup, catalog upload, shipping templates, compliance screening and a launch plan.",
  },
  {
    goal: "Improve product visibility",
    fit: "AliExpress SEO — multi-language keyword research and attribute completion.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus advertising plus campaign participation, in that order.",
  },
  {
    goal: "Enter new countries",
    fit: "Cross-border strategy — market prioritisation, localisation, pricing and shipping per corridor.",
  },
  {
    goal: "Fix cross-border margin",
    fit: "Landed-cost modelling — duty, shipping, coupons, disputes and returns priced into the SKU.",
  },
  {
    goal: "Recover store rating",
    fit: "Operations — delivery performance, dispute handling and listing accuracy brought back to threshold.",
  },
  {
    goal: "Win 11.11 and Anniversary",
    fit: "Campaign management — registration, pricing, stock cover, assets and traffic scaling.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Advertising restructure — keyword, smart and affiliate separated, then paced by country.",
  },
];

type WhyCard = { icon: string; title: string; body: string };

const whyUs: WhyCard[] = [
  {
    icon: "fa-solid fa-globe",
    title: "Cross-Border as a Discipline",
    body: "Market localisation, landed-cost pricing and corridor logistics treated as the core work rather than an afterthought.",
  },
  {
    icon: "fa-solid fa-language",
    title: "Genuine Localisation",
    body: "Listings built for the language and market they sell into rather than machine-translated from one English original.",
  },
  {
    icon: "fa-solid fa-calculator",
    title: "We Model Landed Cost",
    body: "Duty, shipping, payment fees, coupons, disputes and returns priced into the SKU before the price is set.",
  },
  {
    icon: "fa-solid fa-truck-plane",
    title: "Corridor-Level Logistics Thinking",
    body: "Shipping method chosen per lane and per weight band, because on-time delivery is scored per country.",
  },
  {
    icon: "fa-solid fa-star",
    title: "Rating Protected Deliberately",
    body: "DSR, dispute rate and delivery performance monitored weekly, because they gate exposure and campaigns.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Data-Driven Optimization",
    body: "Search terms, country-level conversion and delivery data drive decisions rather than category folklore.",
  },
  {
    icon: "fa-solid fa-file-invoice",
    title: "Transparent Reporting",
    body: "Contribution after shipping, duty, coupons, disputes and returns — less flattering, more useful.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Multi-Marketplace Capability",
    body: "AliExpress alongside Amazon, eBay and your own store, on one catalog strategy and one forecast.",
  },
];

type CaseStudy = {
  name: string;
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
    name: "Nordvelt",
    sub: "AliExpress — outdoor gear, EU and LATAM",
    img: "/images/aliexpress-case-nordvelt.webp",
    alt: "A cylindrical product on a plain white surface",
    gallery: "Nordvelt localised listings",
    challenge:
      "One English listing sold into twenty-eight countries at one price, with margin set on ex-works cost and no duty or shipping in the model.",
    services: "Cross-border strategy, listing optimization, analytics.",
    strategy:
      "Build a landed-cost model per corridor, prioritise eight markets, localise those listings properly and reprice on contribution.",
    result:
      "Contribution up 29% on 6% lower GMV, with three previously loss-making countries either repriced into profit or exited.",
    metrics: [
      { value: "+29%", label: "Contribution" },
      { value: "8", label: "Priority markets" },
      { value: "3", label: "Corridors fixed" },
    ],
  },
  {
    name: "Casa Lumo",
    sub: "AliExpress — home decor, global",
    img: "/images/aliexpress-case-casalumo.webp",
    alt: "Measuring tapes for sizing reference",
    gallery: "Casa Lumo dimension graphics",
    challenge:
      "Store DSR at 4.3 and falling, driven by item-not-as-described disputes on size and finish, restricting exposure across the catalog.",
    services: "Listing and catalog management, creative, operations.",
    strategy:
      "Add scale references and dimension graphics to every listing, rewrite specifications, and staff dispute response inside the required window.",
    result:
      "DSR to 4.8 within two quarters, dispute rate down 46%, and organic impressions up 2.7x on the same catalog.",
    metrics: [
      { value: "4.8", label: "Store DSR" },
      { value: "-46%", label: "Disputes" },
      { value: "2.7x", label: "Impressions" },
    ],
  },
  {
    name: "Ridgeline Tech",
    sub: "AliExpress — consumer accessories, global",
    img: "/images/aliexpress-case-ridgeline.webp",
    alt: "Two people reviewing a design on a desktop screen",
    gallery: "Ridgeline campaign creative",
    challenge:
      "Keyword, smart and affiliate placements sharing one budget rule across 1,400 SKUs, so nothing could be judged or scaled on its own numbers.",
    services: "Advertising management, promotions, analytics.",
    strategy:
      "Split the three placement types, set affiliate rates per product margin band, and pace budget into the 11.11 and Anniversary windows.",
    result:
      "ROAS from 1.8x to 3.9x on the same annual spend, and 11.11 GMV up 3.4x year on year.",
    metrics: [
      { value: "3.9x", label: "ROAS" },
      { value: "3.4x", label: "11.11 GMV" },
      { value: "+37%", label: "Ad revenue" },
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
    <div className="alx-card-head">
      <span className="alx-tile alx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="alx-list-card">
      <div className="alx-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AliExpressSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero alx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">AliExpress Seller Management</Pill>
              <h1>
                AliExpress Seller Management for Cross-Border Marketplace Growth
              </h1>
              <p className="lead">
                Seller Center operations, international catalog strategy,
                AliExpress advertising, promotions and campaign planning,
                cross-border logistics and localised creative — managed as one
                global channel rather than one listing repeated in twenty
                markets.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row alx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an
                  AliExpress audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="alx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aliexpress-hero.webp"
                  alt="Shipping containers stacked at a port at sunset"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="alx-hero-stats">
                {heroStats.map((s) => (
                  <div className="alx-hero-stat" key={s.label}>
                    <span className="alx-hero-stat-icon">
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
      <section className="section alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>AliExpress seller challenges we solve</h2>
            <p className="lead">
              AliExpress rewards competitive pricing, catalog depth, delivery
              reliability and campaign participation. Cross-border sellers
              usually lose on at least two of those, and almost always on the
              landed-cost maths.
            </p>
          </div>
          <div className="alx-prob-grid">
            {problems.map((p) => (
              <article className="alx-prob-card" key={p.title}>
                <span className="alx-tile alx-tile-orange alx-tile-lg">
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
      <section className="section section-soft alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our AliExpress services</h2>
            <p className="lead">
              Eight services covering the whole store. On AliExpress,
              cross-border strategy and catalog quality carry the most weight,
              so that is where the emphasis sits.
            </p>
          </div>
          <div className="alx-services-grid">
            {services.map((s) => (
              <article className="alx-service-card" key={s.num}>
                <p className="alx-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="alx-closing">
            Selling wholesale rather than retail? That is a different platform
            and a different funnel — see{" "}
            <Link href="/alibaba-b2b-agency/">Alibaba.com B2B</Link>, or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-store" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">
              The weekly operational work. On AliExpress, store rating and
              on-time delivery suppress exposure directly, which makes
              operations commercial work rather than admin.
            </p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="alx-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            service, applied to AliExpress Seller Center.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">
              Catalog completeness drives search relevance, filtered browsing
              and campaign eligibility. Across borders it also determines
              whether the buyer receives what they expected, which is what
              protects your rating.
            </p>
          </div>
          <div className="alx-ops-grid">
            {catalogCards.map((c) => (
              <article className="alx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="alx-closing">
            Item-as-described is a scored rating on this platform. A vague
            listing is not just a conversion problem — it becomes a dispute, a
            refund and a permanent mark on your store.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>AliExpress search &amp; organic visibility</h2>
            <p className="lead">
              AliExpress search weighs relevance, sales history, price
              competitiveness, store rating and delivery performance together.
              Keywords alone address one of five, and they have to be
              researched in the buyer’s language.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="alx-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>AliExpress advertising &amp; paid growth</h2>
            <p className="lead">
              Keyword placement, smart placement and affiliate commission solve
              three different problems. Running them on one budget rule is the
              most common structural mistake we inherit here.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="alx-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content, imagery &amp; localised creative</h2>
            <p className="lead">
              Cross-border buyers judge an unfamiliar seller almost entirely
              on the listing. Eight asset types below, in the order they
              usually earn their production cost.
            </p>
          </div>
          <div className="alx-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="alx-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="alx-bullets-card">
            <div className="alx-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="alx-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section alx-page alx-navy">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-globe" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">
              You do not control checkout, so optimization means everything
              upstream. Cross-border adds a step: the buyer has to believe the
              parcel will actually arrive, and arrive as described.
            </p>
          </div>
          <div className="alx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="alx-journey-item">
                <h4 className="alx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right alx-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="alx-conv-grid">
            {conversionCards.map((c) => (
              <article className="alx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list alx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="alx-closing alx-closing-navy">
            On a cross-border marketplace the conversion event is not the
            order — it is the parcel arriving as described. Everything before
            that is a promise the listing made on your behalf.
          </p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">
              The monitoring layer. On AliExpress, DSR, on-time delivery and
              dispute rate restrict exposure and campaign eligibility directly,
              so this is watched weekly.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Cross-Border */}
      <section className="section alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-calendar-days" center>
              Cross-Border
            </Pill>
            <h2>Cross-border marketplace growth</h2>
            <p className="lead">
              This is what makes AliExpress a different job from a domestic
              marketplace. One catalog is sold into dozens of countries at
              once, each with its own price sensitivity, language, delivery
              expectation, duty treatment and returns behaviour. Treating that
              as one market is the most expensive assumption a cross-border
              seller makes.
            </p>
          </div>
          <div className="alx-timeline" aria-label="Cross-border process">
            {crossBorderTimeline.map((label, i) => (
              <span key={label} className="alx-timeline-item">
                <h4 className="alx-timeline-chip">{label}</h4>
                {i < crossBorderTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right alx-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="alx-ops-grid">
            {crossBorderCards.map((c) => (
              <article className="alx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="alx-closing">
            The listing that wins in Spain and the listing that wins in Brazil
            are usually the same product with different photography, different
            sizing information, different delivery promise and a different
            price. Cross-border growth is that work, done deliberately.
          </p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our AliExpress growth process</h2>
            <p className="lead">
              Six steps. Market prioritisation sits underneath all of them,
              because deciding where you are actually trying to win changes
              every downstream decision.
            </p>
          </div>
          <div className="alx-steps-grid">
            {steps.map((s) => (
              <article className="alx-step-card" key={s.num}>
                <p className="alx-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="alx-closing">
            Fixing delivery performance before increasing ad spend is the
            cheapest sequencing decision available. Paid traffic into a store
            with a falling DSR buys clicks and disputes in roughly equal
            measure.
          </p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-compass" center>
              Fit
            </Pill>
            <h2>AliExpress services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need
              two of these, not eight.
            </p>
          </div>
          <div className="alx-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`alx-compare-row${i % 2 === 1 ? " alx-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for AliExpress</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="alx-why-grid">
            {whyUs.map((w) => (
              <article className="alx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>AliExpress results &amp; case studies</h2>
            <p className="lead">
              Three stores with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="alx-case-grid">
            {cases.map((c) => (
              <article className="alx-case-card" key={c.name}>
                <h3>{c.name}</h3>
                <p className="alx-case-sub">{c.sub}</p>
                <Image
                  className="alx-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="alx-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="alx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="alx-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="alx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="alx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="alx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="alx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row alx-case-btns">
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
      <section className="section alx-page">
        <div className="container">
          <div className="alx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>AliExpress FAQs</h2>
            <p className="lead">
              Eight questions that come up in most AliExpress conversations.
              More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section alx-page final-cta-blue alx-cta">
        <div className="container">
          <h2>Find out whether your AliExpress store is actually profitable</h2>
          <p className="lead">
            Book an AliExpress audit. We will review store rating, catalog,
            localisation, advertising, campaign history and your real
            landed-cost economics by country, and tell you which two things to
            fix first — whether or not you hire us.
          </p>
          <div className="btn-row alx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an
              AliExpress audit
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
