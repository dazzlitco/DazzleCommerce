import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Lazada Seller Management Agency | SG, MY, ID, TH, VN",
  description:
    "Lazada seller management for Southeast Asia: store operations, catalog and listings, Sponsored Solutions, campaigns and vouchers, LazLive and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/lazada-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/lazada-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Lazada Seller Management Agency | SG, MY, ID, TH, VN",
    description:
      "Lazada seller management for Southeast Asia: store operations, catalog and listings, Sponsored Solutions, campaigns and vouchers, LazLive and growth.",
    modifiedTime: "2026-09-04T08:35:34-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lazada Seller Management Agency | SG, MY, ID, TH, VN",
    description:
      "Lazada seller management for Southeast Asia: store operations, catalog and listings, Sponsored Solutions, campaigns and vouchers, LazLive and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Which Lazada markets do you cover?",
    a: "Singapore, Malaysia, Indonesia, Thailand, Vietnam and the Philippines. Seller Center works the same way in all six, but pricing, category demand, language and campaign appetite do not — and the fulfilment model you choose, Fulfilled by Lazada or your own, changes the economics market by market. Each one gets its own catalog, price ladder and campaign calendar rather than a copy of the last.",
  },
  {
    q: "What is the difference between the Sponsored Solutions?",
    a: "Sponsored Discovery buys placement across browsing and recommendation surfaces. Sponsored Search buys keyword-driven placement in results. Sponsored Affiliate pays for performance through partner traffic. They have different intent profiles, different efficiency curves and different roles in a campaign window, which is why sharing one budget rule across all three wastes money on at least two of them.",
  },
  {
    q: "How do we stop vouchers eating our margin?",
    a: "By modelling the whole stack before anything is registered. Seller vouchers, platform vouchers, Flash Sale pricing, bundle discounts and the free-shipping subsidy can all land on one order, and the ad cost on top varies with the tool that carried it — Sponsored Discovery is billed per click, Sponsored Display per day or per thousand views. We work out the worst-case combination per SKU, set rules so it cannot produce a loss, then build mechanics that reach the campaign price point without stacking.",
  },
  {
    q: "Is LazMall worth applying for?",
    a: "If you own or are authorised for the brand and can meet the service standards, generally yes. The badge measurably affects buyer trust in categories where counterfeits are a concern, and it brings placement advantages. It also brings obligations on returns and delivery that need to be operationally realistic before you commit.",
  },
  {
    q: "How much does content quality score matter?",
    a: "A lot, and unusually it is both visible and directly actionable in Seller Center. It affects search placement and campaign eligibility. Raising it across a catalog is unglamorous work and it is normally the highest-return thing available in the first ninety days.",
  },
  {
    q: "Should we use Fulfilled by Lazada?",
    a: "It depends on your margins, existing logistics costs and how spiky your demand is around campaigns. FBL helps with dispatch speed and absorbs the campaign volume spike. It is not always cheaper. We model it rather than assume it, and a split across FBL and seller-fulfilled is often the right answer.",
  },
  {
    q: "Can you manage Lazada alongside Shopee?",
    a: (
      <>
        Yes, and most sellers in the region run both. The catalogs, pricing and
        campaign calendars benefit from being planned together, with the
        platform differences respected rather than flattened. See{" "}
        <Link href="/shopee-seller-management/">Shopee</Link> or{" "}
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
  { icon: "fa-solid fa-bullhorn", value: "+3.1x", label: "Campaign GMV" },
  { icon: "fa-solid fa-chart-column", value: "3.7x", label: "Sponsored ROAS" },
  { icon: "fa-solid fa-award", value: "LazMall", label: "Status earned" },
  { icon: "fa-solid fa-gauge-high", value: "+21%", label: "Contribution" },
];

const heroChecks = [
  "Sponsored Discovery, Search and Affiliate run as three tools, not one budget",
  "Campaign and voucher stacking modelled before registration, not reconciled after",
  "Seller ratings and fulfilment performance monitored weekly, because they gate visibility",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-ticket",
    title: "Promotion stack never modelled",
    body: "Seller voucher, platform voucher, Flash Sale price and free-shipping subsidy landing on one order, so volume arrives at negative contribution.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Campaign registration left late",
    body: "Double-day registration closes before the catalog is ready, so the traffic spike arrives with none of your SKUs on the campaign pages.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Sponsored Solutions run as one thing",
    body: "Discovery, Search and Affiliate sharing a single budget rule when they solve three different problems.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete listing attributes",
    body: "Required and recommended fields left blank, so products never surface in filtered browsing where much of the traffic sits.",
  },
  {
    icon: "fa-solid fa-image",
    title: "Listings flagged on image rules",
    body: "Quality-flagged or rejected SKUs because images miss Lazada's size, background and watermark requirements.",
  },
  {
    icon: "fa-solid fa-truck",
    title: "Fulfilment performance dragging visibility",
    body: "Slow ready-to-ship times and late handover, quietly suppressing placement across the whole store.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "Seller rating and penalty points",
    body: "Cancellation and late-shipment points accumulating, restricting campaign eligibility and LazMall consideration.",
  },
  {
    icon: "fa-solid fa-video-slash",
    title: "LazLive never attempted",
    body: "A format that drives real GMV around campaign windows, unused because nobody owns the schedule.",
  },
  {
    icon: "fa-solid fa-language",
    title: "One listing for six markets",
    body: "The same content copied across Malaysia, Indonesia and Thailand with no local-language or pricing adaptation.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Stock-outs during campaigns",
    body: "Selling out early, losing both the revenue and the ranking momentum the campaign traffic was building.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "Profitability invisible per SKU",
    body: "Commission, payment fee, voucher share, shipping subsidy and return cost sitting outside the only report anyone reads.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Run as a side channel",
    body: "One person across several marketplaces, so penalty points and rating drift surface only after the next campaign is lost.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Lazada Account Management",
    href: "/ecommerce-management/",
    body: "Seller Center operations, store settings, shipping configuration and the weekly rhythm that keeps the store healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Listing & Catalog Management",
    body: "Product upload, attributes, variations and catalog hygiene across the SKU estate.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Lazada SEO & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and attribute research for Lazada search, including local-language terms per market.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Sponsored Solutions Management",
    href: "/ecommerce-ppc/",
    body: "Sponsored Discovery, Sponsored Search and Sponsored Affiliate run as three distinct tools.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Voucher Management",
    body: "Campaign registration, Flash Sales, voucher strategy, bundle mechanics and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content, Creative & LazLive",
    href: "/ecommerce-creative-content/",
    body: "Listing imagery, campaign banners, store decoration and LIVE run sheets.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Listing effectiveness, pricing, offer presentation and the trust signals that close a Lazada buyer.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Business Advisor analysis, contribution modelling and multi-market expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Keyword research per market including local-language terms",
      "Competitor listing and price-position analysis",
      "Category and attribute requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built to Lazada conventions and search behaviour",
      "Key features and specifications completed in full",
      "Descriptions structured for mobile reading and objection handling",
      "Attributes completed to category requirement",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Category placement and product taxonomy",
      "Variations and SKU structure",
      "Bulk upload templates and feed hygiene",
      "Image compliance with platform guidelines",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Content quality score tracked product by product",
      "Search visibility by keyword and product",
      "Conversion rate by product and traffic source",
      "Continuous updates on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Seller Center account management — users, settings and notifications",
    "Product upload, updates and rejected or quality-flagged listing resolution",
    "Pricing, Flash Sales, vouchers, bundles and Flexi-Combo configuration",
  ],
  [
    "Store decoration, store categories and LazMall storefront where eligible",
    "Operational monitoring — out-of-stock, delisted and pending-review products",
    "Inventory coordination including campaign stock planning",
  ],
  [
    "Fulfilment management across seller-fulfilled and Fulfilled by Lazada",
    "Performance reporting on GMV, ad spend, seller rating and penalty points",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from Lazada search behaviour per market",
    "Title optimization within character limits and for mobile truncation",
    "Local-language keyword coverage across the six markets",
  ],
  [
    "Attribute completeness, which feeds relevance and filtered browsing",
    "Category and taxonomy placement",
    "Content quality score — images, specifications and description depth",
  ],
  [
    "Sales history and price competitiveness as relevance evidence",
    "Competitor visibility and price-position tracking",
    "Ongoing optimization cycles rather than a one-off listing rewrite",
  ],
];

const paidLists: string[][] = [
  [
    "Sponsored Discovery for placement across browsing and recommendation surfaces",
    "Sponsored Search structured by product, keyword intent and margin band",
    "Sponsored Affiliate for performance-based reach through partner traffic",
  ],
  [
    "Campaign structure built so performance is readable by product and solution",
    "Keyword and product targeting with negative discipline reviewed weekly",
    "Bid management by placement and competitive position",
  ],
  [
    "Budget pacing built around double-day and payday campaign windows",
    "Ad and voucher interaction modelled rather than managed separately",
    "Advertising performance measured against contribution after all promotion cost",
  ],
];

const healthLists: string[][] = [
  [
    "Seller rating and performance score monitoring against thresholds",
    "Penalty point tracking for cancellation, late shipment and policy breaches",
    "Listing status — rejected, delisted, deboosted and out-of-stock items",
  ],
  [
    "Inventory and availability monitoring, including campaign stock cover",
    "Ready-to-ship time and courier or LGS handover performance",
    "Returns, refunds and buyer-dispute handling",
  ],
  [
    "Pricing and price-competitiveness monitoring across the market",
    "LazMall eligibility and service-standard maintenance",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/lazada-tile-main.webp",
    alt: "A photo studio set dressed for a product shoot",
    title: "Main product image",
  },
  {
    img: "/images/lazada-tile-promo.webp",
    alt: "Comparing a printed report against a laptop",
    title: "Promo-badged thumbnails",
  },
  {
    img: "/images/lazada-tile-spec.webp",
    alt: "A laptop being used for design work",
    title: "Specification graphics",
  },
  {
    img: "/images/lazada-tile-lifestyle.webp",
    alt: "Someone relaxing at home with a magazine",
    title: "Lifestyle images",
  },
  {
    img: "/images/lazada-tile-variation.webp",
    alt: "Colour variants arranged on a wooden table",
    title: "Variation imagery",
  },
  {
    img: "/images/lazada-tile-decoration.webp",
    alt: "A designer reviewing work on screen",
    title: "Store decoration banners",
  },
  {
    img: "/images/lazada-tile-campaign.webp",
    alt: "A large monitor on a wooden studio desk",
    title: "Campaign & voucher tiles",
  },
  {
    img: "/images/lazada-tile-live.webp",
    alt: "A camera capturing a live scene",
    title: "LazLive set",
  },
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Lazada guidelines and legible at feed thumbnail size",
    "Promotional badging that competes in a visually dense results page",
    "Specification graphics answering the questions that drive chat and returns",
    "Lifestyle imagery establishing context and use case",
  ],
  [
    "Variation imagery so options are chosen correctly the first time",
    "Store decoration and LazMall storefront creative kept current",
    "Campaign, voucher and Flash Sale tiles prepared ahead of registration deadlines",
    "LazLive set, lighting and product sequencing for scheduled broadcasts",
  ],
];

const journeyLabels = ["Visibility", "Listing", "Cart", "Purchase"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price position after voucher and shipping stack",
      "Titles and attributes aligned to buying intent",
      "Variation and bundle presentation",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Image sequence and promotional badging",
      "Specification clarity and expectation setting",
      "Delivery time and shipping cost clarity",
    ],
  },
  {
    title: "Trust",
    items: [
      "Seller rating, reviews and store credibility signals",
      "LazMall badging where eligible",
      "Return and warranty terms stated clearly",
    ],
  },
  {
    title: "Offer",
    items: [
      "Voucher and bundle mechanics tested against contribution",
      "Flash Sale timing and pricing",
      "Free shipping threshold economics",
    ],
  },
];

const campaignTimeline = [
  "Register",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Campaign day",
  "Post-campaign",
];

const campaignCards: OpsCard[] = [
  {
    icon: "fa-solid fa-calendar-days",
    title: "Campaign Calendar",
    items: [
      "Double-day planning — 9.9, 10.10, 11.11, 12.12 and Birthday Sale",
      "Payday, category and seasonal campaign registration",
      "Stock and cash-flow planning against forecast volume",
    ],
  },
  {
    icon: "fa-solid fa-ticket",
    title: "Promotion Mechanics",
    items: [
      "Flash Sale slot registration and pricing strategy",
      "Seller vouchers, collectible vouchers and store-wide discounts",
      "Bundle Deals, Free Gifts and Flexi-Combo construction",
    ],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Shipping & Subsidy",
    items: [
      "Free Shipping Max participation and cost modelling",
      "Shipping subsidy impact on effective margin per order",
      "Delivery-speed positioning against competing listings",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution analysis after discount, voucher, commission and shipping",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next campaign registration",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Store health, catalog, content quality, search visibility, Sponsored Solutions, campaign history and promotion economics reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword, competitor and price-position research per market, plus a per-SKU contribution model carrying commission, voucher share, shipping subsidy and returns.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan built around the campaign calendar, with named owners, target metrics and stock and cash planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Catalog, attributes and content quality first, so campaigns land on a healthy store rather than amplifying a broken one.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Sponsored Solutions split and paced to the calendar, plus LazLive where the category supports it.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Seller rating, penalty points and per-SKU contribution reviewed weekly, then scaling — more SKUs, a LazMall application, or another market.",
  },
];

const fitRows = [
  {
    goal: "Launch on Lazada",
    fit: "Account setup, catalog upload, category approval, shipping configuration and a launch plan.",
  },
  {
    goal: "Improve product visibility",
    fit: "Lazada SEO — keyword research, attribute completion and content quality score work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus Sponsored Solutions plus campaign participation, in that order.",
  },
  {
    goal: "Win the double-day campaigns",
    fit: "Campaign management — registration, pricing, stock planning, assets and traffic scaling.",
  },
  {
    goal: "Fix promotion profitability",
    fit: "Voucher and promotion modelling — stack analysis and contribution-safe mechanics.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Sponsored Solutions restructure — Discovery, Search and Affiliate separated and paced.",
  },
  {
    goal: "Qualify for LazMall",
    fit: "Operations — service standards, fulfilment performance and rating brought to threshold.",
  },
  {
    goal: "Expand across markets",
    fit: "One catalog plan covering Singapore, Malaysia, Indonesia, Thailand, Vietnam and the Philippines, with pricing set per market.",
  },
];

const whyUs: OpsCard[] = [
  {
    icon: "fa-solid fa-store",
    title: "Marketplace-Focused Expertise",
    items: [],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Sponsored Solutions Run Properly",
    items: [],
  },
  {
    icon: "fa-solid fa-calculator",
    title: "We Model the Promotion Stack",
    items: [],
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Campaign Planning as a Discipline",
    items: [],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Data-Driven Optimization",
    items: [],
  },
  {
    icon: "fa-solid fa-earth-asia",
    title: "Multi-Market Awareness",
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
  "Lazada behaves differently from Western marketplaces, and we work to how it actually ranks and sells.",
  "Discovery, Search and Affiliate treated as three tools with three jobs rather than one budget line.",
  "Voucher, Flash Sale and free-shipping mechanics modelled together before registration rather than after.",
  "Campaign registration dates, stock cover and price points planned a quarter ahead instead of the week before.",
  "Business Advisor data, search terms and product-level conversion drive decisions rather than category folklore.",
  "Six markets whose pricing, language and category demand diverge, each planned on its own rather than cloned from the last.",
  "Contribution after commission, voucher share, shipping subsidy and returns — the less flattering number, and the only useful one.",
  "Lazada alongside Shopee, Daraz, Amazon and your own store, on one catalog strategy and one forecast.",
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
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "Lazada Malaysia & Thailand — kitchenware",
    img: "/images/lazada-case-kitchenary.webp",
    alt: "A cookware set arranged on floating shelves",
    gallery: "Kitchenary campaign creative",
    challenge:
      "Sponsored Discovery, Search and Affiliate sharing one budget rule, so none of the three could be judged on its own performance.",
    services: "Sponsored Solutions, campaign management and analytics.",
    strategy:
      "Split the three solutions, structure by margin band, and pace budget into campaign windows.",
    result:
      "Blended sponsored ROAS from 1.9x to 3.7x on the same annual spend, and 11.11 GMV up 3.1x year on year.",
    metrics: [
      { value: "3.7x", label: "Sponsored ROAS" },
      { value: "3.1x", label: "Campaign GMV" },
      { value: "+29%", label: "Ad revenue" },
    ],
  },
  {
    name: "Aurelia Studio",
    sub: "Lazada Indonesia & Philippines — apparel",
    img: "/images/lazada-case-aurelia.webp",
    alt: "A studio shot of a white dress",
    gallery: "Aurelia listing photography",
    challenge:
      "Seller vouchers and platform vouchers stacking on top of free shipping. GMV was growing and contribution was falling.",
    services: "Campaign and voucher management, analytics, account management.",
    strategy:
      "Model the worst-case promotion combination per SKU, then set rules that make a loss-making order impossible.",
    result:
      "Contribution up 21% on flat GMV, with campaign pricing now set from a model rather than from a competitor screenshot.",
    metrics: [
      { value: "+21%", label: "Contribution" },
      { value: "0", label: "Loss orders" },
      { value: "+12%", label: "AOV" },
    ],
  },
  {
    name: "Nutriblend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Lazada Singapore & Vietnam — supplements",
    img: "/images/lazada-case-nutriblend.webp",
    alt: "A supplement bottle with a blank label",
    gallery: "Nutriblend spec graphics",
    challenge:
      "Content quality scores in the low sixties across the catalog, capping search placement regardless of ad spend.",
    services: "Listing and catalog management, Lazada SEO, creative.",
    strategy:
      "Fix the visible, actionable ranking input before buying more traffic, then apply for LazMall once service standards held.",
    result:
      "Average content quality score to 91, organic impressions up 2.6x, and LazMall status earned within two quarters.",
    metrics: [
      { value: "91", label: "Quality score" },
      { value: "2.6x", label: "Impressions" },
      { value: "LazMall", label: "Earned" },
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
    <div className="lzd-card-head">
      <span className="lzd-tile lzd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="lzd-list-card">
      <div className="lzd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LazadaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero lzd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Lazada Seller Management</Pill>
              <h1>
                Lazada Seller Management for Southeast Asian Marketplace Growth
              </h1>
              <p className="lead">
                Seller Center operations, catalog and listing quality, Lazada
                Sponsored Solutions, campaign and voucher strategy, LazLive and
                creative — managed as one channel across Singapore, Malaysia,
                Indonesia, Thailand, Vietnam and the Philippines.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row lzd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  Lazada audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lzd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/lazada-hero.webp"
                  alt="Shoppers walking through a busy outdoor market"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="lzd-hero-stats">
                {heroStats.map((s) => (
                  <div className="lzd-hero-stat" key={s.label}>
                    <span className="lzd-hero-stat-icon">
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
      <section className="section lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Lazada seller challenges we solve</h2>
            <p className="lead">
              Lazada rewards catalog completeness, campaign discipline and
              fulfilment reliability. Most struggling stores are losing on at
              least one, and usually on the promotion maths as well.
            </p>
          </div>
          <div className="lzd-prob-grid">
            {problems.map((p) => (
              <article className="lzd-prob-card" key={p.title}>
                <span className="lzd-tile lzd-tile-orange lzd-tile-lg">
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
      <section className="section section-soft lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Lazada services</h2>
            <p className="lead">
              Eight services covering the whole store. On Lazada, catalog
              quality and campaign management carry the most weight, so that is
              where the emphasis sits.
            </p>
          </div>
          <div className="lzd-services-grid">
            {services.map((s) => (
              <article className="lzd-service-card" key={s.num}>
                <p className="lzd-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="lzd-closing">
            Also selling on Shopee or Daraz? See{" "}
            <Link href="/shopee-seller-management/">Shopee</Link>,{" "}
            <Link href="/daraz-seller-management/">Daraz</Link>, or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">
              The weekly operational work. On Lazada, fulfilment and rating
              performance suppress visibility directly, so operations is
              commercial work rather than admin.
            </p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="lzd-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            service, applied to Lazada Seller Center.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">
              Attribute completeness is what Lazada uses to decide filtered
              browsing placement and campaign eligibility — and it is the one
              input most sellers leave half finished at upload.
            </p>
          </div>
          <div className="lzd-ops-grid">
            {catalogCards.map((c) => (
              <article className="lzd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lzd-closing">
            Content quality scoring on Lazada is visible and actionable, which
            makes it one of the few ranking inputs a seller can improve
            directly and immediately.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Lazada search &amp; organic visibility</h2>
            <p className="lead">
              Lazada ranks on relevance, content quality, sales history, price
              position and seller performance together. Keyword work moves one
              of the five; the other four are catalog, pricing and operations
              problems.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="lzd-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Sponsored Solutions &amp; paid growth</h2>
            <p className="lead">
              Sponsored Discovery, Sponsored Search and Sponsored Affiliate
              solve three different problems. Running them on one budget rule
              is the most common structural mistake here.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="lzd-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content, store decoration &amp; LazLive</h2>
            <p className="lead">
              Lazada is visually dense and campaign-led. Eight asset types
              below, in the order they usually earn their production cost.
            </p>
          </div>
          <div className="lzd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="lzd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="lzd-bullets-card">
            <div className="lzd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="lzd-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section lzd-page lzd-navy">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">
              You do not control checkout, so optimization means everything
              upstream — and on Lazada the trust signals matter more than most
              sellers assume.
            </p>
          </div>
          <div className="lzd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="lzd-journey-item">
                <h4 className="lzd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right lzd-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lzd-conv-grid">
            {conversionCards.map((c) => (
              <article className="lzd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list lzd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="lzd-closing lzd-closing-navy">
            LazMall status changes buyer behaviour measurably in categories
            where counterfeits are a live concern. Where you are eligible, it
            is worth the service obligations.
          </p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">
              The monitoring layer. On Lazada, penalty points and fulfilment
              metrics restrict visibility and campaign eligibility directly.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns &amp; promotions</h2>
            <p className="lead">
              Lazada runs on a campaign rhythm. Sellers who plan registration,
              pricing and stock a quarter ahead earn a disproportionate share
              of the year in a handful of windows.
            </p>
          </div>
          <div className="lzd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="lzd-timeline-item">
                <h4 className="lzd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right lzd-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lzd-ops-grid">
            {campaignCards.map((c) => (
              <article className="lzd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lzd-closing">
            Registering at a price you have not modelled against commission,
            voucher and shipping subsidy is the standard way a record campaign
            day becomes a loss.
          </p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Lazada growth process</h2>
            <p className="lead">
              Six steps. The campaign calendar sits underneath all of them,
              because the registration dates are fixed and everything else has
              to be ready before them.
            </p>
          </div>
          <div className="lzd-steps-grid">
            {steps.map((s) => (
              <article className="lzd-step-card" key={s.num}>
                <p className="lzd-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="lzd-closing">
            Content quality score is visible in Seller Center and directly
            actionable. Fixing it before spending on Sponsored Solutions is
            the cheapest sequencing decision available.
          </p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Lazada services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need
              two of these, not eight.
            </p>
          </div>
          <div className="lzd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`lzd-compare-row${i % 2 === 1 ? " lzd-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Lazada</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="lzd-why-grid">
            {whyUs.map((w, i) => (
              <article className="lzd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Lazada results &amp; case studies</h2>
            <p className="lead">
              Three stores with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="lzd-case-grid">
            {cases.map((c) => (
              <article className="lzd-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="lzd-case-sub">{c.sub}</p>
                <Image
                  className="lzd-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="lzd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="lzd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="lzd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="lzd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="lzd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="lzd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="lzd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row lzd-case-btns">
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
      <section className="section lzd-page">
        <div className="container">
          <div className="lzd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Lazada FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Lazada conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section lzd-page final-cta-blue lzd-cta">
        <div className="container">
          <h2>Find out whether your Lazada store is actually profitable</h2>
          <p className="lead">
            Book a Lazada audit. We will review store health, catalog, content
            quality, Sponsored Solutions, campaign history and the full
            promotion stack, and tell you which two things to fix first —
            whether or not you hire us.
          </p>
          <div className="btn-row lzd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              Lazada audit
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
