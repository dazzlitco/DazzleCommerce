import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Shopee Seller Management Agency | SG, MY, ID, TH, VN",
  description:
    "Shopee seller management for Southeast Asia: shop operations, listings, Shopee Ads, campaigns and vouchers, Shopee Live and growth across six markets.",
  alternates: { canonical: "https://dazzlecommerce.com/shopee-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/shopee-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Shopee Seller Management Agency | SG, MY, ID, TH, VN",
    description:
      "Shopee seller management for Southeast Asia: shop operations, listings, Shopee Ads, campaigns and vouchers, Shopee Live and growth across six markets.",
    modifiedTime: "2026-09-04T08:35:27-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopee Seller Management Agency | SG, MY, ID, TH, VN",
    description:
      "Shopee seller management for Southeast Asia: shop operations, listings, Shopee Ads, campaigns and vouchers, Shopee Live and growth across six markets.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Which Shopee markets do you cover?",
    a: "Singapore, Malaysia, Indonesia, Thailand, Vietnam and the Philippines, plus Taiwan and Brazil where the account situation supports it. The platform mechanics are consistent; pricing, category demand, language and campaign behaviour are not, so each market gets its own plan rather than a copy of the last one.",
  },
  {
    q: "How do we stop vouchers eating our margin?",
    a: "By modelling the whole stack before registering anything. Shop vouchers, platform vouchers, Flash Deal pricing, bundle discounts and free-shipping subsidy can all land on the same order. We work out the worst-case combination per SKU and set rules so it cannot produce a loss-making order, then design mechanics that hit the campaign price point without stacking into one.",
  },
  {
    q: "Is the Free Shipping Programme worth joining?",
    a: "In most categories the visibility and conversion effect outweighs the subsidy, but it is not automatic and it depends on your basket value and shipping cost. We model it rather than assume it. For low-value, heavy items the maths sometimes goes the other way, and it is worth knowing that before committing.",
  },
  {
    q: "How important is chat response rate?",
    a: "More than most sellers realise. It affects Preferred Seller eligibility, it is a ranking input, and it directly affects conversion in a channel where buyers ask before they buy. It is also the cheapest problem on this list to fix, through templates, a defined handling window and reducing the questions at source with better listing content.",
  },
  {
    q: "Should we do Shopee Live?",
    a: "In several categories it drives meaningful GMV, particularly around campaign windows. What matters is whether you can run it consistently, because occasional broadcasts with no rhythm rarely build an audience. We will tell you honestly whether your category and capacity justify the staging and host investment.",
  },
  {
    q: "What is the difference between Preferred Seller and Shopee Mall?",
    a: "Preferred Seller is earned through service performance and sales metrics, and brings a badge plus increased visibility. Shopee Mall is for brands and authorised distributors, with stricter obligations on authenticity, returns and service, and correspondingly stronger buyer trust. Which is right depends on whether you own or are authorised for the brand.",
  },
  {
    q: "Can you manage Shopee alongside Lazada?",
    a: (
      <>
        Yes, and most sellers in the region run both. The catalogs, pricing and
        campaign calendars benefit from being planned together, with the
        differences between the platforms respected rather than flattened. See{" "}
        <Link href="/lazada-seller-management/">Lazada</Link> or{" "}
        <Link href="/platforms/">all platforms we support</Link>.
      </>
    ),
  },
  {
    q: "Who owns the Seller Centre account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns, documentation — stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-bullhorn", value: "+3.6x", label: "Campaign GMV" },
  { icon: "fa-solid fa-chart-column", value: "98%", label: "Chat response rate" },
  { icon: "fa-solid fa-store", value: "3.4x", label: "Shopee Ads ROAS" },
  { icon: "fa-solid fa-gauge-high", value: "+24%", label: "Contribution" },
];

const heroChecks = [
  "Campaign and voucher stacking modelled before registration, not reconciled after",
  "Chat response rate and shop rating protected, because they gate Preferred Seller",
  "Shopee Ads structured by product and intent rather than run on a flat daily budget",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-ticket",
    title: "Voucher stacking nobody modelled",
    body: "Shop voucher on top of platform voucher on top of free shipping, producing orders that lose money at volume.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Campaigns registered late",
    body: "Registration windows missed, so the double-day traffic surge happens without your products on campaign pages.",
  },
  {
    icon: "fa-solid fa-comments",
    title: "Chat response rate too low",
    body: "Buyer messages answered on a business-hours rhythm in a channel where response rate is a ranking and badge criterion.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Shopee Ads on a flat budget",
    body: "Search and Discovery Ads running the same daily budget in a quiet week and on 11.11, which is exactly backwards.",
  },
  {
    icon: "fa-solid fa-truck",
    title: "Free shipping cost absorbed blindly",
    body: "Programme participation treated as mandatory with no view of the subsidy cost per order or its effect on margin.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete listing attributes",
    body: "Required and recommended fields left blank, so products never appear in filtered browsing where much of the traffic is.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "Shop rating and penalty points",
    body: "Late shipment, cancellation and non-fulfilment points accumulating, quietly restricting visibility and campaign eligibility.",
  },
  {
    icon: "fa-solid fa-video-slash",
    title: "Shopee Live never attempted",
    body: "A format that drives meaningful GMV in several categories, unused because nobody owns the schedule.",
  },
  {
    icon: "fa-solid fa-language",
    title: "One listing for six markets",
    body: "The same content copied across Singapore, Malaysia and Indonesia with no local-language or pricing adaptation.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Stock-outs during campaigns",
    body: "Selling out early in a campaign, losing both the revenue and the ranking momentum the traffic was building.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Commission, transaction fees, voucher cost, shipping subsidy and returns living outside the reporting.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person handling several marketplaces, so registration deadlines and rating drift get noticed too late.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Shopee Account Management",
    href: "/ecommerce-management/",
    body: "Seller Centre operations, shop settings, shipping configuration and the weekly rhythm that keeps the shop healthy.",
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
    title: "Shopee SEO & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and attribute research for Shopee search, including local-language terms per market.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Shopee Ads Management",
    href: "/ecommerce-ppc/",
    body: "Search Ads and Discovery Ads structured by product and intent, paced around the campaign calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Voucher Management",
    body: "Campaign registration, Flash Deals, voucher strategy, bundle mechanics and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content, Creative & Shopee Live",
    href: "/ecommerce-creative-content/",
    body: "Listing imagery, campaign banners, shop decoration and LIVE run sheets.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Listing effectiveness, pricing, offer presentation and the service metrics that affect conversion.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Business Insights analysis, contribution modelling and multi-market expansion planning.",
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
      "Titles built to Shopee conventions and search behaviour",
      "Descriptions structured for mobile reading and objection handling",
      "Attributes completed to category requirement",
      "Variation names and images that make selection unambiguous",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Category placement and product taxonomy",
      "Variations, models and SKU structure",
      "Bulk upload templates and feed hygiene",
      "Image compliance with platform guidelines",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Search visibility by keyword and product",
      "Listing violation and downgrade resolution",
      "Conversion rate by product and traffic source",
      "Continuous updates on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Seller Centre account management — users, settings and notifications",
    "Product upload, updates and banned or restricted listing resolution",
    "Pricing, Flash Deals, vouchers, bundles and Add-on Deals configuration",
  ],
  [
    "Shop decoration, shop categories and Shopee Mall storefront where eligible",
    "Operational monitoring — out-of-stock, delisted and violation-flagged items",
    "Inventory coordination including campaign stock planning",
  ],
  [
    "Chat response management with templates and a defined handling window",
    "Performance reporting on GMV, ad spend, shop rating and penalty points",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from Shopee search behaviour per market",
    "Title optimization within character limits and for mobile truncation",
    "Local-language keyword coverage across the six markets",
  ],
  [
    "Attribute completeness, which feeds relevance and filtered browsing",
    "Category and taxonomy placement",
    "Listing quality — images, descriptions and content depth",
  ],
  [
    "Sales history and price competitiveness, which Shopee treats as relevance evidence",
    "Competitor visibility and price-position tracking",
    "Ongoing optimization cycles rather than a one-off listing rewrite",
  ],
];

const paidLists: string[][] = [
  [
    "Search Ads structured by product, keyword intent and margin band",
    "Discovery Ads for placement across the app’s recommendation surfaces",
    "Auto and manual campaigns run deliberately rather than by default",
  ],
  [
    "Keyword targeting with negative keyword discipline reviewed weekly",
    "Bid management by placement and competitive position",
    "Budget pacing built around double-day and payday campaign windows",
  ],
  [
    "Ad and voucher interaction modelled rather than managed separately",
    "Live and video ad placements where the category supports them",
    "Advertising performance measured against contribution after all promotion cost",
  ],
];

const healthLists: string[][] = [
  [
    "Shop performance monitoring — rating, response rate and preparation time",
    "Penalty point tracking for late shipment, cancellation and non-fulfilment",
    "Listing status — banned, delisted, deboosted and out-of-stock items",
  ],
  [
    "Inventory and availability monitoring, including campaign stock cover",
    "Order fulfilment and SPX or courier handover performance",
    "Returns, refunds and buyer-dispute handling",
  ],
  [
    "Pricing and price-competitiveness monitoring across the market",
    "Preferred Seller and Shopee Mall eligibility maintenance",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/shopee-tile-main.webp",
    alt: "A product styling set with studio lighting",
    title: "Main product image",
  },
  {
    img: "/images/shopee-tile-promo.webp",
    alt: "Working on a laptop beside a cup of coffee",
    title: "Promo-badged thumbnails",
  },
  {
    img: "/images/shopee-tile-spec.webp",
    alt: "A designer working with a drawing tablet and colour swatches",
    title: "Specification graphics",
  },
  {
    img: "/images/shopee-tile-lifestyle.webp",
    alt: "Skincare products arranged on a wooden table",
    title: "Lifestyle images",
  },
  {
    img: "/images/shopee-tile-variation.webp",
    alt: "A circle of colour samples arranged on a table",
    title: "Variation imagery",
  },
  {
    img: "/images/shopee-tile-decoration.webp",
    alt: "Design books open beside a tablet and stylus",
    title: "Shop decoration banners",
  },
  {
    img: "/images/shopee-tile-campaign.webp",
    alt: "An artist working on a digital tablet in a studio",
    title: "Campaign & voucher tiles",
  },
  {
    img: "/images/shopee-tile-live.webp",
    alt: "A group presenting in front of a camera",
    title: "Shopee Live set",
  },
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Shopee guidelines and legible at feed thumbnail size",
    "Promotional badging that competes in a visually dense results page",
    "Specification graphics answering the questions that drive chat volume",
    "Lifestyle imagery establishing context and use case",
  ],
  [
    "Variation imagery so options are chosen correctly the first time",
    "Shop decoration and Shopee Mall storefront creative kept current",
    "Campaign, voucher and Flash Deal tiles prepared ahead of registration deadlines",
    "Shopee Live set, lighting and product sequencing for scheduled broadcasts",
  ],
];

const journeyLabels = ["Visibility", "Listing", "Chat & cart", "Purchase"];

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
      "Description structure and objection handling",
      "Delivery time and shipping cost clarity",
    ],
  },
  {
    title: "Service",
    items: [
      "Chat response speed and message templates",
      "Shop rating, reviews and Preferred Seller badging",
      "Return and warranty terms stated clearly",
    ],
  },
  {
    title: "Offer",
    items: [
      "Voucher and bundle mechanics tested against contribution",
      "Flash Deal timing and pricing",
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
      "Double-day campaign planning — 9.9, 10.10, 11.11, 12.12",
      "Payday, category and seasonal campaign registration",
      "Stock and cash-flow planning against forecast volume",
    ],
  },
  {
    icon: "fa-solid fa-ticket",
    title: "Promotion Mechanics",
    items: [
      "Flash Deals slot registration and pricing strategy",
      "Shop vouchers, follow vouchers and product vouchers",
      "Bundle Deals, Add-on Deals and Buy More Save More construction",
    ],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Shipping Promotions",
    items: [
      "Free Shipping Programme participation and cost modelling",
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
    body: "Shop health, catalog, listing quality, search visibility, ads, campaign history and promotion economics reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword, competitor and price-position research per market, plus a contribution model with commission, vouchers, shipping subsidy and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan built around the campaign calendar, with named owners, target metrics and stock and cash planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Catalog, attributes and service metrics first, so campaigns land on a healthy shop rather than amplifying a broken one.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Shopee Ads structured and paced to the calendar, plus Shopee Live where the category supports it.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Rating, penalty points and contribution monitored weekly, then scaling — more SKUs, Shopee Mall, or additional markets.",
  },
];

const fitRows = [
  {
    goal: "Launch on Shopee",
    fit: "Account setup, catalog upload, category approval, shipping configuration and a launch plan.",
  },
  {
    goal: "Improve product visibility",
    fit: "Shopee SEO — keyword research, attribute completion and listing quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus Shopee Ads plus campaign participation, sequenced rather than launched together.",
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
    fit: "Shopee Ads restructure — Search and Discovery separated, bids and calendar-aware pacing.",
  },
  {
    goal: "Earn Preferred Seller",
    fit: "Operations — chat response, preparation time, cancellation rate and penalty point recovery.",
  },
  {
    goal: "Expand across markets",
    fit: "Multi-market strategy across SG, MY, ID, TH, VN and PH on one catalog plan.",
  },
];

const whyUs: OpsCard[] = [
  {
    icon: "fa-solid fa-store",
    title: "Marketplace-Focused Expertise",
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
    icon: "fa-solid fa-comments",
    title: "Service Metrics Managed",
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
  "Shopee behaves differently from Western marketplaces, and we work to how it actually ranks and sells.",
  "Voucher, Flash Deal and free-shipping mechanics modelled together before registration rather than reconciled afterwards.",
  "Registration deadlines, stock cover and pricing planned a quarter ahead rather than reactively.",
  "Chat response rate and preparation time treated as ranking inputs, because that is what they are.",
  "Business Insights, search terms and product-level conversion drive decisions rather than category folklore.",
  "Six markets with different pricing, language and category behaviour, planned separately rather than copied.",
  "Contribution after commission, vouchers, shipping subsidy and returns — less flattering, more useful.",
  "Shopee alongside Lazada, Daraz, Amazon and your own store, on one catalog strategy and one forecast.",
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
    name: "Aurelia Studio",
    sub: "Shopee Malaysia & Singapore — apparel",
    img: "/images/shopee-case-aurelia.webp",
    alt: "A model photographed in a dress",
    gallery: "Aurelia campaign creative",
    challenge:
      "Shop voucher, platform voucher and free shipping stacking on the same orders. GMV was growing and contribution was falling.",
    services: "Campaign and voucher management, analytics, account management.",
    strategy:
      "Model the full promotion stack per SKU and set voucher rules that cannot combine into a loss-making order.",
    result:
      "Contribution up 24% on flat GMV, then 11.11 GMV up 3.6x year on year with the new mechanics holding margin.",
    metrics: [
      { value: "+24%", label: "Contribution" },
      { value: "3.6x", label: "Campaign GMV" },
      { value: "0", label: "Loss orders" },
    ],
  },
  {
    name: "Nutriblend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Shopee Indonesia & Philippines — supplements",
    img: "/images/shopee-case-nutriblend.webp",
    alt: "A supplement container photographed with water splashes",
    gallery: "Nutriblend spec graphics",
    challenge:
      "Chat response rate at 71%, blocking Preferred Seller and suppressing listings against competitors who answered faster.",
    services: "Shop operations, conversion optimization and listing management.",
    strategy:
      "Fix the service metric first, since it was gating both the badge and the placement, then reduce chat volume at source.",
    result:
      "Response rate to 98% and Preferred Seller earned, with chat volume down a third after specification graphics were added.",
    metrics: [
      { value: "98%", label: "Response rate" },
      { value: "Pref.", label: "Seller earned" },
      { value: "-33%", label: "Chat volume" },
    ],
  },
  {
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "Shopee Thailand & Vietnam — kitchenware",
    img: "/images/shopee-case-kitchenary.webp",
    alt: "A frying pan on a hob",
    gallery: "Kitchenary listing imagery",
    challenge:
      "Search and Discovery Ads sharing one flat daily budget all year, under-funding campaign windows and over-funding quiet weeks.",
    services: "Shopee Ads, campaign management and analytics.",
    strategy:
      "Separate the two ad products, structure by margin band, and make the budget breathe with the calendar.",
    result:
      "Shopee Ads ROAS from 1.8x to 3.4x on the same annual spend, with campaign-window spend up to 58% of the total.",
    metrics: [
      { value: "3.4x", label: "Ads ROAS" },
      { value: "58%", label: "Spend in campaigns" },
      { value: "+31%", label: "Ad revenue" },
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
    <div className="shp2-card-head">
      <span className="shp2-tile shp2-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="shp2-list-card">
      <div className="shp2-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ShopeeSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero shp2-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Shopee Seller Management</Pill>
              <h1>
                Shopee Seller Management for Southeast Asian Marketplace Growth
              </h1>
              <p className="lead">
                Shop operations, catalog and listing quality, Shopee Ads, campaign
                and voucher strategy, Shopee Live and creative — managed as one
                channel across Singapore, Malaysia, Indonesia, Thailand, Vietnam
                and the Philippines.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row shp2-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  Shopee audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="shp2-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/shopee-hero.webp"
                  alt="Busy Southeast Asian night market lined with stalls"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="shp2-hero-stats">
                {heroStats.map((s) => (
                  <div className="shp2-hero-stat" key={s.label}>
                    <span className="shp2-hero-stat-icon">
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
      <section className="section shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Shopee seller challenges we solve</h2>
            <p className="lead">
              Shopee rewards campaign discipline, service metrics and price
              competitiveness. Most struggling shops are losing on the promotion
              maths without knowing it.
            </p>
          </div>
          <div className="shp2-prob-grid">
            {problems.map((p) => (
              <article className="shp2-prob-card" key={p.title}>
                <span className="shp2-tile shp2-tile-orange shp2-tile-lg">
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
      <section className="section section-soft shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Shopee services</h2>
            <p className="lead">
              Eight services covering the whole shop. On Shopee, campaign and
              promotion management carries more weight than on almost any other
              marketplace.
            </p>
          </div>
          <div className="shp2-services-grid">
            {services.map((s) => (
              <article className="shp2-service-card" key={s.num}>
                <p className="shp2-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="shp2-closing">
            Also selling on Lazada or Daraz? See{" "}
            <Link href="/lazada-seller-management/">Lazada</Link>,{" "}
            <Link href="/daraz-seller-management/">Daraz</Link>, or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; shop management</h2>
            <p className="lead">
              The weekly operational work. On Shopee the service metrics are a
              ranking input, so operations is commercial work rather than admin.
            </p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="shp2-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            service, applied to Shopee Seller Centre.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">
              Listing completeness drives search relevance and filtered browsing
              on Shopee, and it is the input most sellers leave half finished at
              upload.
            </p>
          </div>
          <div className="shp2-ops-grid">
            {catalogCards.map((c) => (
              <article className="shp2-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shp2-closing">
            Variation setup matters more here than most sellers expect —
            ambiguous options generate returns, disputes and the service metrics
            that then suppress your listings.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Shopee search &amp; organic visibility</h2>
            <p className="lead">
              Shopee search weighs relevance, listing quality, sales history,
              price competitiveness and shop performance together. Keywords alone
              address one of five.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="shp2-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Shopee Ads &amp; paid growth</h2>
            <p className="lead">
              Search Ads and Discovery Ads do different jobs and should not share
              a budget rule. Both should scale into campaign windows rather than
              run flat.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="shp2-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content, shop decoration &amp; LIVE</h2>
            <p className="lead">
              Shopee is visually noisy and heavily promotional. Eight asset types
              below, in the order they usually earn their production cost.
            </p>
          </div>
          <div className="shp2-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="shp2-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="shp2-bullets-card">
            <div className="shp2-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="shp2-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section shp2-page shp2-navy">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">
              You do not control checkout, so optimization means everything
              upstream — and on Shopee the service metrics feed back into
              visibility as well as conversion.
            </p>
          </div>
          <div className="shp2-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="shp2-journey-item">
                <h4 className="shp2-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right shp2-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="shp2-conv-grid">
            {conversionCards.map((c) => (
              <article className="shp2-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list shp2-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="shp2-closing shp2-closing-navy">
            Chat response rate is simultaneously a conversion lever, a badge
            criterion and a ranking input. It is the cheapest thing on this page
            to fix.
          </p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; shop performance</h2>
            <p className="lead">
              The monitoring layer. On Shopee, penalty points and service metrics
              restrict visibility and campaign eligibility directly.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns &amp; promotions</h2>
            <p className="lead">
              Shopee is a promotions platform with a marketplace attached. Sellers
              who do not plan the campaign calendar are competing on the quiet
              days against sellers who planned the loud ones.
            </p>
          </div>
          <div className="shp2-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="shp2-timeline-item">
                <h4 className="shp2-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right shp2-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="shp2-ops-grid">
            {campaignCards.map((c) => (
              <article className="shp2-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shp2-closing">
            The voucher and free-shipping mechanics stack in ways that quietly
            turn a profitable price into an unprofitable one. We model the stack
            before registering, not after.
          </p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Shopee growth process</h2>
            <p className="lead">
              Six steps. The campaign calendar sits underneath all of them,
              because the registration dates are fixed and everything else has
              to be ready before them.
            </p>
          </div>
          <div className="shp2-steps-grid">
            {steps.map((s) => (
              <article className="shp2-step-card" key={s.num}>
                <p className="shp2-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="shp2-closing">
            Registering for a campaign at a price you have not modelled is the
            fastest way to turn a record GMV day into a loss. The maths comes
            before the registration.
          </p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Shopee services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most shops need two
              of these, not eight.
            </p>
          </div>
          <div className="shp2-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`shp2-compare-row${i % 2 === 1 ? " shp2-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Shopee</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="shp2-why-grid">
            {whyUs.map((w, i) => (
              <article className="shp2-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Shopee results &amp; case studies</h2>
            <p className="lead">
              Three shops with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="shp2-case-grid">
            {cases.map((c) => (
              <article className="shp2-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="shp2-case-sub">{c.sub}</p>
                <Image
                  className="shp2-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="shp2-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="shp2-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="shp2-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="shp2-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="shp2-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="shp2-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="shp2-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row shp2-case-btns">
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
      <section className="section shp2-page">
        <div className="container">
          <div className="shp2-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Shopee FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Shopee conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section shp2-page final-cta-blue shp2-cta">
        <div className="container">
          <h2>Find out whether your Shopee shop is actually profitable</h2>
          <p className="lead">
            Book a Shopee audit. We will review shop health, catalog, listings,
            ads, campaign history and the full promotion stack, and tell you
            which two things to fix first — whether or not you hire us.
          </p>
          <div className="btn-row shp2-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              Shopee audit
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
