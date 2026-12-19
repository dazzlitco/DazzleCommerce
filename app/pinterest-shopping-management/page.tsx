import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Pinterest Shopping Management Agency | Product Pins & Ads",
  description:
    "Pinterest Shopping management: catalog ingestion and product Pins, Verified Merchant setup, board and search optimization, seasonal planning and Shopping ads that turn planning into purchases.",
  alternates: { canonical: "https://dazzlecommerce.com/pinterest-shopping-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/pinterest-shopping-management/",
    siteName: "Dazzle Commerce",
    title: "Pinterest Shopping Management Agency | Product Pins & Ads",
    description:
      "Pinterest Shopping management: catalog ingestion and product Pins, Verified Merchant setup, board and search optimization, seasonal planning and Shopping ads that turn planning into purchases.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pinterest Shopping Management Agency | Product Pins & Ads",
    description:
      "Pinterest Shopping management: catalog ingestion and product Pins, Verified Merchant setup, board and search optimization, seasonal planning and Shopping ads that turn planning into purchases.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Can customers check out inside Pinterest?",
    a: "Generally, no. For most merchants, product Pins send shoppers to your website to complete the purchase, and any in-app checkout options have been limited to selected merchants and markets. We plan Pinterest as a high-intent discovery channel that feeds your store, and make sure the landing pages convert the traffic it sends.",
  },
  {
    q: "What is the Verified Merchant Program?",
    a: "Pinterest's programme for merchants who meet its quality and policy standards, which can unlock a verified badge, product Pins with pricing and availability, and greater distribution. Eligibility depends on your site, policies, product data and account standing. We prepare the catalog and site details so verification is not blocked by avoidable issues.",
  },
  {
    q: "How does catalog ingestion work?",
    a: "You supply a product feed — directly, through a partner platform, or from your store — and Pinterest ingests it to create product Pins and power Shopping ads. Feed errors, stale prices and broken links suppress distribution, so we fix data at source and monitor ingestion diagnostics.",
  },
  {
    q: "How do Pinterest Shopping fees work?",
    a: "There is no listing fee for product Pins from your catalog. You pay when you advertise, on auction-based pricing for Shopping and other ad formats, and your normal website payment costs apply at checkout. We model ad spend against margin and repeat purchase value before scaling.",
  },
  {
    q: "Why are our Pins not getting distribution?",
    a: "Usually a mix of weak titles and descriptions for Pinterest search, boards with no topical focus, stale or rejected catalog items, landing pages that do not match the Pin, or seasonal content published too late. Pinterest rewards fresh, relevant, well-described Pins saved to well-organised boards.",
  },
  {
    q: "How far ahead should seasonal content go out?",
    a: "Earlier than feels natural. People plan weddings, renovations, holidays and gift lists weeks or months ahead on Pinterest, so seasonal Pins and campaigns need to be live while planning peaks, not when the date arrives. Our calendar works backwards from planning behaviour, not retail dates alone.",
  },
  {
    q: "Does Pinterest suit our category?",
    a: "It is strongest where purchases are planned and visual — home, fashion, beauty, food, weddings, DIY and gifts — but considered purchases in other categories also start with boards and searches. The audit checks search demand for your products before recommending spend.",
  },
  {
    q: "Who owns the Pinterest account and catalog?",
    a: "You do, always. We work through your business account permissions. If the relationship ends, we remove our access and the boards, Pins, catalog and documentation stay with you.",
  },
];

const heroStats = [
  {
    icon: "fa-solid fa-thumbtack",
    value: "+44%",
    label: "Outbound clicks",
  },
  {
    icon: "fa-solid fa-calendar-days",
    value: "45 days",
    label: "Ahead of season",
  },
  {
    icon: "fa-solid fa-chart-line",
    value: "3.6x",
    label: "Shopping ads ROAS",
  },
  {
    icon: "fa-solid fa-circle-check",
    value: "Verified",
    label: "Merchant status",
  },
];

const heroChecks = [
  "Catalog feed ingested cleanly — prices, stock and links Pinterest can trust",
  "Seasonal Pins published while people plan, not when they buy",
  "Boards and titles written for search, not for a social feed",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-box-open",
    title: "Catalog ingestion failing quietly",
    body: "Feed errors and rejected items mean whole ranges never become product Pins at all.",
  },
  {
    icon: "fa-solid fa-money-bill-wave",
    title: "Stale prices on product Pins",
    body: "Pins showing last season's price, so shoppers arrive at a different number and leave.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Titles nobody searches for",
    body: "Clever Pin titles with none of the keywords people type into Pinterest search.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Boards with no topical focus",
    body: "Everything saved to a few generic boards, giving Pinterest no signal about what each Pin is for.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Seasonal content published late",
    body: "Christmas Pins in December, when planning peaked in October and distribution is already spoken for.",
  },
  {
    icon: "fa-solid fa-image",
    title: "Images that stop no thumbs",
    body: "Small, cluttered or landscape images in a vertical, visual feed built for saving.",
  },
  {
    icon: "fa-solid fa-link-slash",
    title: "Landing pages that do not match",
    body: "Pins promising one product and linking to a homepage or a sold-out variant.",
  },
  {
    icon: "fa-solid fa-circle-check",
    title: "Verified Merchant never pursued",
    body: "No badge, weaker product Pin presentation and less distribution than verified competitors.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Shopping ads fed by a dirty feed",
    body: "Campaigns promoting out-of-stock items and poor images because the catalog was never cleaned.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Old Pins left to rot",
    body: "Broken links and discontinued products still circulating, wasting clicks and trust.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "Saves reported, sales ignored",
    body: "Impressions and saves in the report while outbound clicks and revenue go unmeasured.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed like a social feed",
    body: "Daily posting with no search strategy, on a platform that behaves like a visual search engine.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Pinterest Account Management",
    href: "/ecommerce-management/",
    body: "Business account setup, Verified Merchant preparation and the weekly operating rhythm.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalog & Feed Management",
    body: "Feed ingestion, product Pin accuracy, variant structure and rejection resolution.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Pinterest Search Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword research for Pin titles, descriptions and board names.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Pinterest Shopping Ads",
    href: "/ecommerce-ppc/",
    body: "Shopping and catalog campaigns structured by margin, season and intent.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Seasonal Campaign Planning",
    body: "Planning-led calendars for holidays, weddings, renovations and gift seasons.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Pin Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Vertical, save-worthy imagery and video built for product Pins.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Landing page match, price trust and the Pin-to-purchase journey.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Outbound clicks, saves and revenue joined up, with category expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Keyword research from Pinterest search behaviour",
      "Competitor board and product Pin analysis",
      "Verified Merchant and policy requirement mapping",
],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Product Data",
    items: [
      "Titles written around search terms",
      "Descriptions that answer size, material and use questions",
      "Attributes completed — colour, size, category, brand",
      "Prices and availability synced with the website",
],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog Structure",
    items: [
      "Product groups built for boards and campaigns",
      "Category placement matched to Pinterest taxonomy",
      "Variant handling so options stay accurate",
      "Image compliance with product Pin guidelines",
],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Ingestion diagnostics and rejection resolution",
      "Approval rate and feed health tracking",
      "Bestseller coverage checks — nothing missing",
      "Continuous updates on a documented cycle",
],
  },
];

const operationsLists: string[][] = [
  [
    "Account management — permissions, settings and notifications",
    "Board structure, naming and seasonal refreshes",
    "Catalog ingestion monitoring — failures and stale items",
],
  [
    "Product Pin accuracy checks against the website",
    "Fresh Pin publishing on a planned cadence",
    "Stock and availability coordination with your store",
],
  [
    "Broken-link and discontinued-product clean-up",
    "Performance reporting on saves, outbound clicks and revenue",
    "Ongoing optimization queued weekly by likely revenue impact",
],
];

const organicLists: string[][] = [
  [
    "Keyword research from Pinterest search and trends",
    "Pin titles and descriptions written for search intent",
    "Board names and descriptions with topical focus",
],
  [
    "Fresh Pins for proven products, not just new launches",
    "Idea-led content that earns saves and resurfaces products",
    "Rich, accurate product data on every Pin",
],
  [
    "Seasonal keywords targeted while planning peaks",
    "Visual search readiness — clear, uncluttered imagery",
    "Competitor visibility tracking by keyword and category",
],
];

const paidLists: string[][] = [
  [
    "Shopping campaigns by product group, margin and season",
    "Catalog sales objectives with accurate feed data",
    "Retargeting built from Pin engagers and site visitors",
],
  [
    "Creative testing — static, video and collection formats",
    "Budget pacing that starts while planning peaks",
    "Keyword and audience analysis reviewed weekly",
],
  [
    "Catalog quality gates before spend scales",
    "Offer and discount interaction modelled with ad costs",
    "Advertising measured against contribution after returns",
],
];

const healthLists: string[][] = [
  [
    "Account quality and merchant policy status monitoring",
    "Catalog diagnostics — rejections, warnings and stale items",
    "Domain claim and asset permission checks",
],
  [
    "Price and availability accuracy against the website",
    "Landing page match and broken-link monitoring",
    "Verified Merchant standing and requirements",
],
  [
    "Restricted-category and claims compliance maintenance",
    "Seasonal readiness checks ahead of planning peaks",
    "Operational reporting with an exception list, not a data dump",
],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/etsy-tile-hero.webp",
    alt: "Hands shaping the rim of a ceramic bowl",
    title: "Hero product Pin",
  },
  {
    img: "/images/etsy-tile-lifestyle.webp",
    alt: "A handmade pot taking shape on the wheel",
    title: "In-context lifestyle",
  },
  {
    img: "/images/etsy-tile-scale.webp",
    alt: "A tape measure on a white background",
    title: "Size & scale reference",
  },
  {
    img: "/images/etsy-tile-detail.webp",
    alt: "Hand-forming pottery in a workshop",
    title: "Detail & texture",
  },
  {
    img: "/images/etsy-tile-process.webp",
    alt: "A maker throwing a clay vase",
    title: "Process & craft",
  },
  {
    img: "/images/etsy-tile-variation.webp",
    alt: "Holding a printed colour reference sheet",
    title: "Colour & variants",
  },
  {
    img: "/images/etsy-tile-video.webp",
    alt: "A compact action camera",
    title: "Video Pins",
  },
  {
    img: "/images/etsy-tile-banner.webp",
    alt: "A craftsperson finishing a handmade bowl",
    title: "Board covers",
  },
];

const creativeLists: string[][] = [
  [
    "Vertical imagery composed for the Pinterest feed",
    "Text overlays that name the benefit, not just the product",
    "In-context shots showing scale, room and use case",
    "Fresh Pin variants for proven products each season",
],
  [
    "Step-by-step and how-to Pins that earn saves",
    "Seasonal creative produced ahead of planning peaks",
    "Video Pins for products that need demonstrating",
    "Board cover imagery that signals topical focus",
],
];

const journeyLabels = [
  "Planning",
  "Save & search",
  "Product Pin",
  "Your store",
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price competitiveness against comparable products",
      "Boards and product groups ordered by intent",
      "Variant and bundle presentation",
],
  },
  {
    title: "Presentation",
    items: [
      "Vertical image legibility in the feed",
      "Titles and overlays that set expectations",
      "Shipping and returns information on the landing page",
],
  },
  {
    title: "Trust",
    items: [
      "Verified Merchant badge and accurate product data",
      "Consistent pricing between Pin and website",
      "Reviews and social proof on landing pages",
],
  },
  {
    title: "Landing",
    items: [
      "Pins linking to the exact product, not a homepage",
      "Fast, mobile-first pages for Pinterest traffic",
      "Stock accuracy so saved Pins still convert months later",
],
  },
];

const campaignTimeline = [
  "Plan",
  "Catalog ready",
  "Assets due",
  "Planning peak",
  "Season",
  "Post-season",
];

const campaignCards: OpsCard[] = [
  {
    icon: "fa-solid fa-calendar-days",
    title: "Planning Calendar",
    items: [
      "Holiday, wedding and renovation seasons mapped early",
      "Gift-guide and occasion board planning",
      "Stock planning against forecast Pin traffic",
],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Offer presentation on product Pins and boards",
      "Discount and bundle landing pages",
      "Price-competitiveness monitoring during events",
],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Shopping ads scaled into planning peaks",
      "Seasonal Pins published ahead of demand",
      "Creator and partner Pins where relevant",
],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Season",
    items: [
      "Contribution analysis after ad spend and returns",
      "Evergreen Pins carried into the next cycle",
      "Learnings fed into next year's earlier start",
],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Account quality, catalog ingestion, board structure, search visibility, seasonal timing and advertising. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Pinterest keyword and trends research, competitor board analysis, and a contribution model with ad costs in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month planning-led calendar, with named owners, target metrics and stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Fix the feed, rebuild boards and rewrite titles before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Shopping ads scaled into planning peaks and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Feed health, outbound clicks and contribution monitored weekly, then scaling — more products, more seasons, more categories.",
  },
];

const fitRows = [
  {
    goal: "Launch Pinterest Shopping",
    fit: "Account setup, catalog ingestion, Verified Merchant preparation and board structure.",
  },
  {
    goal: "Fix missing product Pins",
    fit: "Catalog management — ingestion errors and rejections resolved at source.",
  },
  {
    goal: "Improve search visibility",
    fit: "Pinterest SEO — keyword research for titles, descriptions and boards.",
  },
  {
    goal: "Increase sales",
    fit: "Catalog quality plus search optimization plus Shopping ads, in that order.",
  },
  {
    goal: "Win seasonal planning",
    fit: "Campaign management — early seasonal Pins, creative and ad scaling.",
  },
  {
    goal: "Earn Verified Merchant status",
    fit: "Policy, site and catalog preparation for verification.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Shopping campaign restructure — product groups, creative and pacing.",
  },
  {
    goal: "Expand into new categories",
    fit: "Search-demand-led expansion across boards and product groups.",
  },
];

const whyUs: OpsCard[] = [
  {
    icon: "fa-solid fa-thumbtack",
    title: "Discovery-Channel Specialists",
    items: [
],
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalog Quality First",
    items: [
],
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Search, Not Social",
    items: [
],
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Seasonal Timing Discipline",
    items: [
],
  },
  {
    icon: "fa-solid fa-circle-check",
    title: "Verified Merchant Focus",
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
    title: "Multi-Platform Capability",
    items: [
],
  },
];

const whyUsBodies = [
  "Pinterest is a planning and discovery engine with a long memory, and we run it that way rather than as another social feed.",
  "Ingestion, prices and availability fixed at feed source, because product Pins and Shopping ads both read from the catalog.",
  "Titles, descriptions and boards written for Pinterest search terms people actually type.",
  "Seasonal content live while planning peaks, weeks ahead of the retail date itself.",
  "Site, policy and catalog preparation so verification — and the distribution that comes with it — is not blocked.",
  "Outbound clicks and product-level conversion drive decisions rather than save-count folklore.",
  "Contribution after ad spend and returns, with Pinterest's longer consideration window made explicit.",
  "Pinterest alongside Instagram, Facebook Shops and your own store, on one catalog strategy.",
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
    sub: "Pinterest Shopping — homeware",
    img: "/images/etsy-case-aurelia.webp",
    alt: "Shaping clay on a potter's wheel",
    gallery: "Aurelia seasonal boards",
    challenge: "Beautiful product photography saved to generic boards with unsearchable titles, and holiday Pins published in December.",
    services: "Catalog management, Pinterest SEO and seasonal planning.",
    strategy: "Rebuild boards around rooms and occasions, rewrite titles for search, and move seasonal publishing six weeks earlier.",
    result: "Outbound clicks and product-page views up strongly through the gift season, with Pins still converting months later.",
    metrics: [
      { value: "+44%", label: "Outbound clicks" },
      { value: "+31%", label: "Product views" },
      { value: "45 days", label: "Earlier seasonal" },
    ],
  },
  {
    name: "Harvest Table",
    sub: "Pinterest Shopping — kitchen & dining",
    img: "/images/etsy-case-harvest.webp",
    alt: "A monochrome product box on fabric",
    gallery: "Harvest Table product Pins",
    challenge: "A third of the range missing from Pinterest because catalog ingestion was failing on attribute errors nobody had checked.",
    services: "Feed management, Verified Merchant preparation and creative.",
    strategy: "Fix attributes at source, complete verification requirements, and produce fresh vertical Pins for best sellers.",
    result: "Full range live as product Pins with verified presentation, and Shopping ads working from accurate data.",
    metrics: [
      { value: "98%", label: "Catalog live" },
      { value: "Verified", label: "Merchant" },
      { value: "+24%", label: "Ad revenue" },
    ],
  },
  {
    name: "Northgate Grooming",
    sub: "Pinterest Shopping — grooming",
    img: "/images/etsy-case-grooming.webp",
    alt: "A beard balm bottle in a bathroom setting",
    gallery: "Routine-led Pins",
    challenge: "Shopping ads running flat all year against a feed with stale prices, missing the gifting peaks entirely.",
    services: "Shopping ads, campaign management and analytics.",
    strategy: "Gate campaigns on feed accuracy, build routine and gift-guide boards, and pace budgets into planning peaks.",
    result: "Advertising return up on similar annual spend, with most budget now deployed while people are planning gifts.",
    metrics: [
      { value: "3.6x", label: "Shopping ROAS" },
      { value: "57%", label: "Spend in peaks" },
      { value: "+29%", label: "Outbound clicks" },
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
    <div className="pin-card-head">
      <span className="pin-tile pin-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="pin-list-card">
      <div className="pin-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PinterestShoppingManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero pin-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-brands fa-pinterest">Pinterest Shopping Management</Pill>
              <h1>Pinterest Shopping Management for Planners Who Buy</h1>
              <p className="lead">Catalog ingestion that keeps product Pins accurate, boards and titles built for Pinterest search, seasonal content published while people are still planning, and Shopping ads behind it — managed as a discovery channel with a long memory.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row pin-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Pinterest Shopping audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="pin-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="Hands shaping clay on a pottery wheel in a maker workshop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="pin-hero-stats">
                {heroStats.map((s) => (
                  <div className="pin-hero-stat" key={s.label}>
                    <span className="pin-hero-stat-icon">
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
      <section className="section pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Pinterest Shopping challenges we solve</h2>
            <p className="lead">Pinterest rewards accurate product data, searchable titles and seasonal timing. Most struggling accounts are stuck on one of those three before advertising is even relevant.</p>
          </div>
          <div className="pin-prob-grid">
            {problems.map((p) => (
              <article className="pin-prob-card" key={p.title}>
                <span className="pin-tile pin-tile-orange pin-tile-lg">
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
      <section className="section section-soft pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Pinterest Shopping services</h2>
            <p className="lead">Eight services covering the whole channel. On Pinterest, catalog ingestion and search visibility gate everything else, so that is where the work starts.</p>
          </div>
          <div className="pin-services-grid">
            {services.map((s) => (
              <article className="pin-service-card" key={s.num}>
                <p className="pin-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="pin-closing">Selling on Instagram and Facebook too? See <Link href="/instagram-shopping-management/">Instagram Shopping</Link>, <Link href="/facebook-shops-management/">Facebook Shops</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Account &amp; board management</h2>
            <p className="lead">The weekly operational work. Feed ingestion and fresh Pin cadence are the two things that most often hold an account back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="pin-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Pinterest Shopping.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalog ingestion &amp; product Pin optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because product Pins, Verified Merchant presentation and Shopping ads all read from the same feed.</p>
          </div>
          <div className="pin-ops-grid">
            {catalogCards.map((c) => (
              <article className="pin-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pin-closing">On the last few Pinterest accounts we took on, a large share of the range was missing or stale. Fixing ingestion is usually free distribution.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Pinterest search &amp; organic discovery</h2>
            <p className="lead">Pinterest is a visual search engine: titles, descriptions, board focus and fresh Pins decide distribution. Posting volume alone addresses one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="pin-closing">Pinterest search and web search are cousins, not twins. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Shopping advertising &amp; paid growth</h2>
            <p className="lead">Shopping ads are only as good as the feed behind them, and budget should start while planning peaks rather than when the season arrives.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="pin-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Pin content &amp; creative</h2>
            <p className="lead">Vertical, save-worthy and searchable. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="pin-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="pin-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="pin-bullets-card">
            <div className="pin-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="pin-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section pin-page pin-navy">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; Pin-to-purchase optimization</h2>
            <p className="lead">Checkout happens on your store, so optimization means the whole journey — and on Pinterest, landing-page match and price trust do much of the selling.</p>
          </div>
          <div className="pin-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="pin-journey-item">
                <h4 className="pin-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right pin-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pin-conv-grid">
            {conversionCards.map((c) => (
              <article className="pin-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list pin-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="pin-closing pin-closing-navy">A saved Pin may convert months later. If the price, stock or link has rotted by then, that sale is lost quietly.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Merchant quality &amp; policy compliance</h2>
            <p className="lead">The monitoring layer. Account quality and catalog diagnostics affect product Pin distribution and ad delivery directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons, occasions &amp; planning peaks</h2>
            <p className="lead">Pinterest planning runs ahead of retail: holidays, weddings and renovations are researched weeks or months early. Campaigns that start at the planning peak win the season.</p>
          </div>
          <div className="pin-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="pin-timeline-item">
                <h4 className="pin-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right pin-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pin-ops-grid">
            {campaignCards.map((c) => (
              <article className="pin-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pin-closing">Seasonal success on Pinterest is decided by how early you publish, not how hard you discount later. Starting on the retail date is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Pinterest Shopping growth process</h2>
            <p className="lead">Six steps. Catalog ingestion and search structure sit at the front, because nothing else can start until products are live and findable.</p>
          </div>
          <div className="pin-steps-grid">
            {steps.map((s) => (
              <article className="pin-step-card" key={s.num}>
                <p className="pin-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="pin-closing">Advertising a catalog that failed ingestion is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Pinterest Shopping services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most accounts need two of these, not eight.</p>
          </div>
          <div className="pin-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`pin-compare-row${i % 2 === 1 ? " pin-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Pinterest Shopping</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="pin-why-grid">
            {whyUs.map((w, i) => (
              <article className="pin-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Pinterest Shopping results &amp; case studies</h2>
            <p className="lead">Three accounts with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="pin-case-grid">
            {cases.map((c) => (
              <article className="pin-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="pin-case-sub">{c.sub}</p>
                <Image
                  className="pin-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="pin-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="pin-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="pin-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="pin-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="pin-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="pin-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="pin-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row pin-case-btns">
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
      <section className="section pin-page">
        <div className="container">
          <div className="pin-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Pinterest Shopping FAQs</h2>
            <p className="lead">Eight questions that come up in most Pinterest Shopping conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section pin-page final-cta-blue pin-cta">
        <div className="container">
          <h2>Find out what your Pinterest account is actually capable of</h2>
          <p className="lead">Book a Pinterest Shopping audit. We will review account quality, catalog ingestion, board structure, search visibility, seasonal timing and advertising, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row pin-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Pinterest Shopping audit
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
