import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Daraz Seller Management Agency | PK, LK, BD, NP",
  description:
    "Daraz seller management for South Asian markets: Seller Center operations, catalog and listings, Daraz Ads, campaign planning, creative and marketplace growth.",
  alternates: { canonical: "https://dazzlecommerce.com/daraz-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/daraz-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Daraz Seller Management Agency | PK, LK, BD, NP",
    description:
      "Daraz seller management for South Asian markets: Seller Center operations, catalog and listings, Daraz Ads, campaign planning, creative and marketplace growth.",
    modifiedTime: "2026-09-04T08:35:19-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daraz Seller Management Agency | PK, LK, BD, NP",
    description:
      "Daraz seller management for South Asian markets: Seller Center operations, catalog and listings, Daraz Ads, campaign planning, creative and marketplace growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Which Daraz markets do you cover?",
    a: "Pakistan, Sri Lanka, Bangladesh and Nepal primarily, with Myanmar where the account and logistics situation supports it. The platform mechanics are consistent across them; pricing, category demand, campaign behaviour and courier performance are not, so each market gets its own plan rather than a copy.",
  },
  {
    q: "How far ahead do mega campaigns need planning?",
    a: "A quarter, realistically. Nomination deadlines fall weeks before the campaign, and the work behind them — pricing and contribution modelling, stock and cash planning, assets, and the advertising budget shift — takes longer than the nomination form suggests. Sellers who start the week before end up nominating whatever they happen to have.",
  },
  {
    q: "Can you actually reduce our cash-on-delivery returns?",
    a: "In most cases yes, meaningfully. High refusal rates are usually caused by expectation gaps: specifications that are vague, images that flatter, sizing that is unclear, or delivery times that overrun what was promised. Fixing those, plus a confirmation contact before dispatch, is normally worth more to margin than a comparable improvement in traffic.",
  },
  {
    q: "Is DarazMall worth applying for?",
    a: "If you are eligible and can meet the service standards, generally yes — the badge affects buyer trust and placement in a market where counterfeits are a live concern. It also brings obligations on returns and delivery that need to be operationally realistic before you sign up to them.",
  },
  {
    q: "Do listings need to be in local languages?",
    a: "It depends on the market and the category. English carries a lot of Daraz search volume, but local-language terms have real and growing volume in several categories, and coverage costs little once the research is done. We include it where the data supports it rather than as a default.",
  },
  {
    q: "How do you handle stock planning for campaigns?",
    a: "Forecast from previous campaign performance and category growth, then plan cover deliberately — including what you are willing to sell out of. Selling out at hour three loses revenue and the ranking momentum that campaign traffic builds, so cover is planned rather than hoped for.",
  },
  {
    q: "Can you manage Daraz alongside Shopee and Lazada?",
    a: (
      <>
        Yes. Many sellers run several Asian marketplaces, and the catalog, pricing and
        campaign calendars benefit from being planned together. See{" "}
        <Link href="/shopee-seller-management/">Shopee</Link>,{" "}
        <Link href="/lazada-seller-management/">Lazada</Link>, or{" "}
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
  { icon: "fa-solid fa-bullhorn", value: "+3.2x", label: "Campaign GMV" },
  { icon: "fa-solid fa-rotate-left", value: "-31%", label: "COD return rate" },
  { icon: "fa-solid fa-store", value: "4.7", label: "Seller rating" },
  { icon: "fa-solid fa-chart-line", value: "2.9x", label: "Sponsored ROAS" },
];

const heroChecks = [
  "Campaign calendar planned months ahead, because that is where the year’s margin sits",
  "Cash-on-delivery return rates treated as a unit-economics problem, not a nuisance",
  "Seller ratings and shipping performance monitored weekly, because they gate visibility",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Campaigns joined late or not at all",
    body: "Nomination deadlines missed, so the biggest traffic days of the year happen without your products on the campaign pages.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Cash-on-delivery returns eating margin",
    body: "A high refusal rate on delivery, absorbed as a cost of doing business rather than diagnosed as a listing-accuracy problem.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete listing attributes",
    body: "Required and recommended fields left blank, so products never appear in filtered browsing where much of the traffic is.",
  },
  {
    icon: "fa-solid fa-images",
    title: "Images that fail the guidelines",
    body: "Rejected or downgraded listings from images that do not meet size, background or watermark rules.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Sponsored ads on a flat budget",
    body: "Sponsored Discovery running the same daily budget in a quiet week and on 11.11, which is exactly backwards.",
  },
  {
    icon: "fa-solid fa-truck",
    title: "Shipping performance dragging visibility",
    body: "Late handover to the courier and slow ready-to-ship times, quietly suppressing placement across the whole store.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "Seller rating drifting",
    body: "Rating below the threshold where DarazMall eligibility and campaign nomination get harder.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing without competitor visibility",
    body: "Prices set on cost-plus with no view of where comparable listings sit in a market where price is the primary filter.",
  },
  {
    icon: "fa-solid fa-language",
    title: "Content only in English",
    body: "Listings written for one audience in markets where local-language search terms carry real volume.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Stock-outs during campaigns",
    body: "Selling out at hour three of a mega campaign, losing both the revenue and the ranking momentum.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Commission, campaign discounts, voucher cost, shipping subsidy and COD returns living outside the reporting.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person handling Daraz alongside another job, so campaign deadlines and rating drift get noticed too late.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Daraz Account Management",
    href: "/ecommerce-management/",
    body: "Seller Center operations, store settings, shipping configuration and the weekly rhythm that keeps the store healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Listing & Catalog Management",
    body: "Product upload, attributes, variants and catalog hygiene across the SKU estate.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Daraz SEO & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and attribute research for Daraz search, including local-language terms.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Daraz Sponsored Advertising",
    href: "/ecommerce-ppc/",
    body: "Sponsored Discovery and affiliate placements, structured and paced around the campaign calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Promotion Management",
    body: "Mega campaign nomination, flash sales, vouchers, Flexi Combo and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Listing imagery to Daraz guidelines, campaign banners and store page creative.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Listing effectiveness, pricing, offer presentation and COD return reduction.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Business Advisor analysis, contribution modelling and cross-market expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Keyword research including local-language search terms",
      "Competitor listing and price-position analysis",
      "Category and attribute requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built to Daraz conventions and search behaviour",
      "Key features and specifications completed in full",
      "Descriptions that reduce COD refusals by setting expectations",
      "Attributes completed to category requirement",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Category placement and product taxonomy",
      "Variants and SKU structure",
      "Bulk upload templates and feed hygiene",
      "Image compliance with platform guidelines",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Search visibility by keyword and product",
      "Listing rejection and downgrade resolution",
      "Conversion rate by product and traffic source",
      "Continuous updates on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Seller Center account management — users, settings and notifications",
    "Product upload, updates and rejected-listing resolution",
    "Pricing, flash sales, seller vouchers and Flexi Combo configuration",
  ],
  [
    "Store page and DarazMall storefront management where eligible",
    "Operational monitoring — out-of-stock, delisted and pending-review products",
    "Inventory coordination including campaign stock planning",
  ],
  [
    "Shipping performance — ready-to-ship times and courier handover",
    "Performance reporting on GMV, ad spend, seller rating and return rate",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from Daraz search behaviour and category data",
    "Title optimization within character limits and for mobile truncation",
    "Local-language keyword coverage where the market supports it",
  ],
  [
    "Attribute completeness, which feeds relevance and filtered browsing",
    "Category and taxonomy placement",
    "Listing quality — images, specifications and content depth",
  ],
  [
    "Price position and seller rating effects on placement",
    "Competitor visibility tracking by keyword and category",
    "Ongoing optimization cycles rather than a one-off listing rewrite",
  ],
];

const paidLists: string[][] = [
  [
    "Sponsored Discovery campaign structure by product, margin and intent",
    "Sponsored affiliate and partner placements where available",
    "Budget pacing built around mega campaigns and category peaks",
  ],
  [
    "Keyword and product targeting with negative discipline",
    "Bid management by placement and competitive position",
    "Campaign-window budget scaling rather than flat annual spend",
  ],
  [
    "Search-term analysis reviewed weekly, not monthly",
    "Store voucher and ad interaction modelled rather than run separately",
    "Advertising performance measured against contribution after discounts and returns",
  ],
];

const healthLists: string[][] = [
  [
    "Seller rating and performance score monitoring against thresholds",
    "Listing status — rejected, delisted, pending-review and out-of-stock items",
    "Ready-to-ship time and courier handover performance",
  ],
  [
    "Cancellation, return and refusal rate tracking with cause analysis",
    "Inventory and availability monitoring, including campaign stock cover",
    "Pricing and price-parity monitoring across the market",
  ],
  [
    "DarazMall and programme eligibility maintenance where applicable",
    "Policy and compliance awareness across category requirements",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/daraz-tile-main.webp",
    alt: "Eyeglasses arranged on a lit retail display",
    title: "Main product image",
  },
  {
    img: "/images/daraz-tile-spec.webp",
    alt: "A designer reviewing work on screen",
    title: "Specification graphics",
  },
  {
    img: "/images/daraz-tile-lifestyle.webp",
    alt: "Bath products styled on a wooden stool",
    title: "Lifestyle images",
  },
  {
    img: "/images/daraz-tile-scale.webp",
    alt: "An assortment of tape measures",
    title: "Size & scale reference",
  },
  {
    img: "/images/daraz-tile-banner.webp",
    alt: "A large monitor on a wooden studio desk",
    title: "Campaign banners",
  },
  {
    img: "/images/daraz-tile-store.webp",
    alt: "A flat screen monitor in a design workspace",
    title: "Store page creative",
  },
  {
    img: "/images/daraz-tile-voucher.webp",
    alt: "Two people reviewing a design on a desktop screen",
    title: "Voucher & promo tiles",
  },
  {
    img: "/images/daraz-tile-video.webp",
    alt: "A smartphone set up to film",
    title: "Product video",
  },
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Daraz size, background and watermark guidelines",
    "Specification graphics that answer the questions causing COD refusals",
    "Lifestyle imagery establishing context and use case",
    "Size and scale references, a leading cause of returns in apparel and homeware",
  ],
  [
    "Campaign banners produced ahead of nomination deadlines, not after",
    "Store page and DarazMall storefront creative kept current",
    "Voucher and flash-sale tiles for promotion windows",
    "Short product video where the category and connection speeds support it",
  ],
];

const journeyLabels = ["Visibility", "Listing", "Order placed", "Parcel accepted"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price position against comparable listings",
      "Titles and attributes aligned to buying intent",
      "Variant and bundle presentation",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Image sequence and thumbnail legibility",
      "Specification clarity and expectation setting",
      "Delivery time and shipping cost presentation",
    ],
  },
  {
    title: "Trust",
    items: [
      "Seller rating, reviews and store credibility signals",
      "DarazMall or Verified badging where eligible",
      "Return and warranty terms stated clearly",
    ],
  },
  {
    title: "COD Acceptance",
    items: [
      "Listing accuracy to reduce refusal at the door",
      "Order confirmation contact before dispatch",
      "Packaging and delivery experience quality",
    ],
  },
];

const campaignTimeline = [
  "Nominate",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Campaign day",
  "Post-campaign",
];

const campaignCards: OpsCard[] = [
  {
    icon: "fa-solid fa-calendar-days",
    title: "Calendar Planning",
    items: [
      "Mega campaign planning for 11.11, 12.12 and Ramadan",
      "Category and seasonal campaign nomination deadlines",
      "Stock and cash-flow planning against forecast volume",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Flexi Combo, bundle and quantity-discount construction",
      "Seller vouchers, store vouchers and platform voucher stacking",
      "Flash sale slot nomination and pricing strategy",
    ],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Sponsored Discovery budget scaling for campaign windows",
      "Affiliate and creator activity timed to the campaign",
      "Store page and campaign landing asset refresh",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution analysis after discount, commission and returns",
      "Stock reconciliation and dead-stock clearance planning",
      "Learnings fed into the next campaign nomination",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Account health, catalog, listing quality, search visibility, advertising, campaign history and return rates reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword, competitor and price-position research, plus a contribution model with commission, campaign discounts, vouchers, shipping and COD returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan built around the campaign calendar, with named owners, target metrics and stock and cash planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Catalog, attributes and imagery first, then operational fixes to shipping and rating, so campaigns land on a healthy store.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Sponsored Discovery structured and paced to the calendar, scaled hard into campaign windows and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Rating, returns and contribution monitored weekly, then scaling — more SKUs, DarazMall, or additional markets.",
  },
];

const fitRows = [
  {
    goal: "Launch on Daraz",
    fit: "Account setup, catalog upload, category approval, shipping configuration and a launch plan.",
  },
  {
    goal: "Improve product visibility",
    fit: "Daraz SEO — keyword research, attribute completion and listing quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus sponsored advertising plus campaign participation, in that order.",
  },
  {
    goal: "Win the mega campaigns",
    fit: "Campaign management — nomination, pricing, stock planning, assets and traffic scaling.",
  },
  {
    goal: "Reduce COD returns",
    fit: "Conversion work — listing accuracy, expectation setting and order confirmation process.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Sponsored advertising restructure — targeting, bids and calendar-aware budget pacing.",
  },
  {
    goal: "Fix seller performance",
    fit: "Operations — ready-to-ship times, cancellation rate and rating recovery.",
  },
  {
    goal: "Expand across markets",
    fit: "Multi-market strategy across Pakistan, Sri Lanka, Bangladesh and Nepal on one catalog plan.",
  },
];

const whyUs: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Marketplace-Focused Expertise", items: [] },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Campaign Planning as a Discipline",
    items: [],
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "We Treat COD Returns as Economics",
    items: [],
  },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", items: [] },
  { icon: "fa-solid fa-language", title: "Local Market Awareness", items: [] },
  {
    icon: "fa-solid fa-layer-group",
    title: "Management + Marketing Under One Team",
    items: [],
  },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
  { icon: "fa-solid fa-globe", title: "Multi-Marketplace Capability", items: [] },
];

const whyUsBodies = [
  "Daraz behaves differently from Western marketplaces, and we work to how it actually ranks and sells.",
  "Nomination deadlines, stock cover and contribution modelling planned a quarter ahead rather than reactively.",
  "Refusal rate is diagnosed and reduced rather than absorbed, because in these markets it decides whether the channel is profitable.",
  "Business Advisor data, search terms and product-level conversion drive decisions rather than category folklore.",
  "Local-language search coverage and market-specific pricing and campaign behaviour rather than a translated playbook.",
  "Catalog, operations, creative and advertising in one place, so the fix and the campaign change land together.",
  "Contribution after commission, discounts, vouchers, shipping and returns — less flattering, more useful.",
  "Daraz alongside Shopee, Lazada, Amazon and your own store, on one catalog strategy and one forecast.",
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
    sub: "Daraz Pakistan — kitchenware, 620 SKUs",
    img: "/images/daraz-case-kitchenary.webp",
    alt: "A frying pan photographed flat lay with tomatoes",
    gallery: "Kitchenary campaign banners",
    challenge:
      "Missed nomination for two consecutive mega campaigns, so the largest traffic days of the year passed without campaign placement.",
    services: "Campaign management, account management and sponsored advertising.",
    strategy:
      "Build the year backwards from the campaign calendar, with stock, pricing and assets ready before deadlines rather than after.",
    result:
      "11.11 GMV up 3.2x year on year, with contribution positive after discounts because the pricing was modelled rather than guessed.",
    metrics: [
      { value: "3.2x", label: "Campaign GMV" },
      { value: "+18%", label: "Contribution" },
      { value: "0", label: "Missed deadlines" },
    ],
  },
  {
    name: "Nutriblend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Daraz Pakistan & Bangladesh — supplements",
    img: "/images/daraz-case-nutriblend.webp",
    alt: "A black jar with a plain white label",
    gallery: "Nutriblend listing graphics",
    challenge:
      "Cash-on-delivery refusal rate near a third of orders, absorbed as a category norm and never diagnosed.",
    services: "Conversion optimization, listing management and operations.",
    strategy:
      "Treat refusals as a listing-accuracy problem: fix specifications, images and delivery expectations, then confirm orders before dispatch.",
    result:
      "COD return rate down 31%, effective margin per order up 22%, and rating improved as a side effect.",
    metrics: [
      { value: "-31%", label: "COD returns" },
      { value: "+22%", label: "Margin/order" },
      { value: "4.7", label: "Rating" },
    ],
  },
  {
    name: "Aurelia Studio",
    sub: "Daraz Sri Lanka — apparel & accessories",
    img: "/images/daraz-case-aurelia.webp",
    alt: "A model in a t-shirt and denim shorts",
    gallery: "Aurelia campaign creative",
    challenge:
      "Sponsored Discovery running a flat daily budget all year, so campaign windows were under-funded and quiet weeks over-funded.",
    services: "Sponsored advertising, analytics and campaign management.",
    strategy:
      "Make the budget breathe with the calendar and restructure campaigns by margin band.",
    result:
      "Sponsored ROAS from 1.6x to 2.9x on the same annual spend, with 61% of it now deployed inside campaign windows.",
    metrics: [
      { value: "2.9x", label: "Sponsored ROAS" },
      { value: "61%", label: "Spend in campaigns" },
      { value: "+27%", label: "Ad revenue" },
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
    <div className="drz-card-head">
      <span className="drz-tile drz-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="drz-list-card">
      <div className="drz-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DarazSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero drz-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Daraz Seller Management</Pill>
              <h1>
                Daraz Seller Management for South Asian Marketplace Growth
              </h1>
              <p className="lead">
                Seller Center operations, catalog and listing quality, Daraz Ads,
                campaign planning and creative for sellers in Pakistan, Sri Lanka,
                Bangladesh, Nepal and Myanmar — managed as one channel.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row drz-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  Daraz audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="drz-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/daraz-hero.webp"
                  alt="Shopper walking through a busy South Asian market stall"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="drz-hero-stats">
                {heroStats.map((s) => (
                  <div className="drz-hero-stat" key={s.label}>
                    <span className="drz-hero-stat-icon">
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
      <section className="section drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Daraz seller challenges we solve</h2>
            <p className="lead">
              Daraz rewards campaign discipline, listing completeness and delivery
              performance. Most struggling sellers are losing on one of those three,
              and usually on returns as well.
            </p>
          </div>
          <div className="drz-prob-grid">
            {problems.map((p) => (
              <article className="drz-prob-card" key={p.title}>
                <span className="drz-tile drz-tile-orange drz-tile-lg">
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
      <section className="section section-soft drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Daraz services</h2>
            <p className="lead">
              Eight services covering the whole store. On Daraz, operations and
              campaign planning carry more weight than on most marketplaces, so that
              is where the emphasis sits.
            </p>
          </div>
          <div className="drz-services-grid">
            {services.map((s) => (
              <article className="drz-service-card" key={s.num}>
                <p className="drz-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="drz-closing">
            Selling in Southeast Asia too? See{" "}
            <Link href="/shopee-seller-management/">Shopee</Link> and{" "}
            <Link href="/lazada-seller-management/">Lazada</Link>, or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">
              The weekly operational work. On Daraz, shipping and rating performance
              suppress visibility directly, so operations is commercial work rather
              than admin.
            </p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="drz-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service,
            applied to Daraz Seller Center.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">
              Listing completeness drives both search relevance and filtered browsing
              on Daraz, and it is the input most sellers leave half done at upload.
            </p>
          </div>
          <div className="drz-ops-grid">
            {catalogCards.map((c) => (
              <article className="drz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="drz-closing">
            Accurate specifications reduce cash-on-delivery refusals, which on Daraz
            is a margin lever as much as a customer-service one.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Daraz search &amp; organic visibility</h2>
            <p className="lead">
              Daraz search weighs relevance, listing quality, price competitiveness,
              seller rating and delivery performance together. Keywords alone address
              one of five.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="drz-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Daraz advertising &amp; paid growth</h2>
            <p className="lead">
              Sponsored budget should breathe with the campaign calendar. A flat daily
              budget across the year is the most common structural mistake on this
              platform.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="drz-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">
              Daraz has strict image guidelines and a heavy campaign-banner culture.
              Eight asset types below, in the order they usually matter.
            </p>
          </div>
          <div className="drz-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="drz-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="drz-bullets-card">
            <div className="drz-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="drz-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section drz-page drz-navy">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">
              You do not control checkout, so optimization means everything upstream
              — and on a cash-on-delivery market, the sale is not finished until the
              parcel is accepted.
            </p>
          </div>
          <div className="drz-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="drz-journey-item">
                <h4 className="drz-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right drz-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="drz-conv-grid">
            {conversionCards.map((c) => (
              <article className="drz-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list drz-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="drz-closing drz-closing-navy">
            In cash-on-delivery markets a high refusal rate is usually an accuracy
            problem in the listing, not a customer problem. It is fixable and it is
            worth real money.
          </p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">
              The monitoring layer, and on Daraz it is unusually consequential because
              shipping and rating performance directly suppress placement.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns &amp; promotions</h2>
            <p className="lead">
              On Daraz the campaign calendar is the revenue calendar. Sellers who plan
              around 11.11, 12.12 and Ramadan months ahead earn most of the year’s
              margin in a handful of weeks.
            </p>
          </div>
          <div className="drz-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="drz-timeline-item">
                <h4 className="drz-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right drz-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="drz-ops-grid">
            {campaignCards.map((c) => (
              <article className="drz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="drz-closing">
            Discounting into a mega campaign without modelling contribution first is
            the most common way sellers turn a record GMV day into a loss.
          </p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Daraz growth process</h2>
            <p className="lead">
              Six steps. The campaign calendar sits underneath all of them, because on
              Daraz the plan has to be built around fixed dates rather than against
              them.
            </p>
          </div>
          <div className="drz-steps-grid">
            {steps.map((s) => (
              <article className="drz-step-card" key={s.num}>
                <p className="drz-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="drz-closing">
            Campaign nomination deadlines fall weeks before the campaign. Planning
            starts a quarter out, not the week before.
          </p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Daraz services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need two of
              these, not eight.
            </p>
          </div>
          <div className="drz-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`drz-compare-row${i % 2 === 1 ? " drz-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Daraz</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="drz-why-grid">
            {whyUs.map((w, i) => (
              <article className="drz-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Daraz results &amp; case studies</h2>
            <p className="lead">
              Three stores with the baseline, the work and the outcome. Full write-ups
              on the case studies page.
            </p>
          </div>
          <div className="drz-case-grid">
            {cases.map((c) => (
              <article className="drz-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="drz-case-sub">{c.sub}</p>
                <Image
                  className="drz-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="drz-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="drz-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="drz-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="drz-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="drz-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="drz-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="drz-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row drz-case-btns">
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
      <section className="section drz-page">
        <div className="container">
          <div className="drz-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Daraz FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Daraz conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section drz-page final-cta-blue drz-cta">
        <div className="container">
          <h2>Find out what your Daraz store is actually capable of</h2>
          <p className="lead">
            Book a Daraz audit. We will review account health, catalog, listing
            quality, advertising, campaign history and return economics, and tell you
            which two things to fix first — whether or not you hire us.
          </p>
          <div className="btn-row drz-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              Daraz audit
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
