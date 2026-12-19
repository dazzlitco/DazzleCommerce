import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Facebook Shops Management Agency | Meta Commerce",
  description:
    "Facebook Shops management: Commerce Manager catalogs, shop collections, checkout route planning, Messenger selling, Marketplace eligibility and Advantage+ catalog ads across Meta.",
  alternates: { canonical: "https://dazzlecommerce.com/facebook-shops-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/facebook-shops-management/",
    siteName: "Dazzle Commerce",
    title: "Facebook Shops Management Agency | Meta Commerce",
    description:
      "Facebook Shops management: Commerce Manager catalogs, shop collections, checkout route planning, Messenger selling, Marketplace eligibility and Advantage+ catalog ads across Meta.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Facebook Shops Management Agency | Meta Commerce",
    description:
      "Facebook Shops management: Commerce Manager catalogs, shop collections, checkout route planning, Messenger selling, Marketplace eligibility and Advantage+ catalog ads across Meta.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Can customers check out inside Facebook?",
    a: "It depends on your country and eligibility. Checkout on Facebook and Instagram is available only in selected markets — most notably the United States — and depends on your business, categories and account standing. Elsewhere, your shop sends buyers to your website to pay. We design the shop around the route actually available to you.",
  },
  {
    q: "How is a Facebook Shop different from Marketplace?",
    a: "Your Shop is your own storefront on your Page, built from your catalog. Marketplace is Meta's discovery surface where eligible listings can also appear, subject to commerce policies and market availability. We set up the shop properly first, then pursue Marketplace visibility where your products and country qualify.",
  },
  {
    q: "What do we need to open a Facebook Shop?",
    a: "A Facebook Page, a Business Manager account, a product catalog in Commerce Manager, and compliance with Meta's commerce eligibility requirements and policies — including domain verification where required. Most delays are catalog data or policy issues, which is why the audit starts there.",
  },
  {
    q: "How do Facebook Shops fees work?",
    a: "There is no listing fee for having a shop. Where checkout happens on Meta's surfaces, a selling fee generally applies to those orders; where buyers pay on your website, your normal payment costs apply. Advertising is separate and auction-priced. We model fees, ad spend and returns together before recommending a checkout route.",
  },
  {
    q: "Why are products rejected or the shop restricted?",
    a: "Usually feed errors, price or availability mismatches with the landing page, prohibited or restricted items, claims that break commerce policies, or account-quality issues. We resolve rejection reasons at feed source and monitor account quality so restrictions are caught early, not after visibility drops.",
  },
  {
    q: "Can we sell through Messenger as well?",
    a: "Yes. Many buyers prefer to ask before they buy, and Messenger — and WhatsApp where connected — can carry product questions, order updates and assisted sales. We set up FAQs, response workflows and product sharing so conversations convert instead of stalling.",
  },
  {
    q: "Does the same catalog power Instagram Shopping?",
    a: "Yes. One Commerce Manager catalog feeds your Facebook Shop, Instagram product tags and Advantage+ catalog ads. Managing them together keeps prices, stock and collections consistent across every Meta surface.",
  },
  {
    q: "Who owns the Page, shop and catalog?",
    a: "You do, always. We work through Business Manager permissions on assets you own. If the relationship ends, we remove our access and everything — catalog, collections, creative and documentation — stays with you.",
  },
];

const heroStats = [
  {
    icon: "fa-solid fa-shop",
    value: "+36%",
    label: "Shop conversion",
  },
  {
    icon: "fa-solid fa-comments",
    value: "Messenger",
    label: "Selling supported",
  },
  {
    icon: "fa-solid fa-chart-line",
    value: "3.2x",
    label: "Catalog ads ROAS",
  },
  {
    icon: "fa-solid fa-circle-check",
    value: "Clean",
    label: "Catalog approvals",
  },
];

const heroChecks = [
  "One catalog, correctly synced, powering Facebook, Instagram and ads",
  "Collections curated for browsing, not dumped in feed order",
  "Checkout and Marketplace eligibility checked for your country first",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-shop",
    title: "A shop tab that looks abandoned",
    body: "Default collections, stale products and no featured range, so visitors conclude the business is inactive.",
  },
  {
    icon: "fa-solid fa-box-open",
    title: "Catalog full of rejected items",
    body: "Products disapproved for feed errors or policy issues, shrinking the range shoppers can actually see.",
  },
  {
    icon: "fa-solid fa-rotate",
    title: "Prices and stock out of sync",
    body: "The shop shows one price, the website another, and sold-out items stay listed for weeks.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Collections in feed order",
    body: "Hundreds of products in one undifferentiated grid instead of collections built around buying intent.",
  },
  {
    icon: "fa-solid fa-globe",
    title: "Checkout assumed, not checked",
    body: "A funnel built for in-app checkout in a country where buyers must be sent to the website.",
  },
  {
    icon: "fa-solid fa-store",
    title: "Marketplace eligibility unexplored",
    body: "Listings that could surface on Marketplace never checked against policy or market availability.",
  },
  {
    icon: "fa-solid fa-comments",
    title: "Messenger questions unanswered",
    body: "Buyers asking about sizes, delivery and stock, then buying elsewhere while the inbox sits unread.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Catalog ads fed by a dirty feed",
    body: "Advantage+ campaigns promoting out-of-stock items and weak images because the catalog was never cleaned.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "Ratings and reviews ignored",
    body: "Page reviews and product feedback left unmanaged, quietly suppressing trust and click-through.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Account quality warnings missed",
    body: "Commerce policy notices left unread until the shop or catalog is restricted.",
  },
  {
    icon: "fa-solid fa-mobile-screen",
    title: "Product pages that fail on mobile",
    body: "Traffic sent from Facebook to slow, cluttered pages where the buy button is hard to find.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of shop profitability",
    body: "Shop visits reported while orders, fees, ad spend and returns live in separate places.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Facebook Shop Management",
    href: "/ecommerce-management/",
    body: "Shop setup, collections, Page commerce settings and the weekly operating rhythm.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalog & Feed Management",
    body: "Commerce Manager catalog quality, variant structure and rejection resolution.",
  },
  {
    num: "03",
    icon: "fa-solid fa-layer-group",
    title: "Collections & Merchandising",
    body: "Collections curated around seasons, use cases and best sellers.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Advantage+ Catalog Ads",
    href: "/ecommerce-ppc/",
    body: "Catalog sales campaigns across Facebook and Instagram, structured by margin and stock.",
  },
  {
    num: "05",
    icon: "fa-solid fa-comments",
    title: "Messenger & WhatsApp Selling",
    body: "FAQs, response workflows and assisted selling where buyers prefer to chat.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Shop Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Product imagery, collection covers and campaign assets for the shop.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Product page quality, price trust and the shop-to-checkout journey.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Shop, message and ad performance joined up across Meta surfaces.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Keyword and category research for product titles",
      "Competitor shop and Marketplace analysis",
      "Commerce policy and eligibility mapping",
],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Product Data",
    items: [
      "Titles written for search and scanning",
      "Descriptions that answer sizing and delivery questions",
      "Attributes completed — colour, size, material, brand",
      "Prices and availability synced with the website",
],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog Structure",
    items: [
      "Variant grouping so options sit under one item",
      "Product sets built for collections and ads",
      "Category placement matched to Meta taxonomy",
      "Image compliance with commerce guidelines",
],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Rejection and warning resolution at feed source",
      "Approval rate and catalog health tracking",
      "Bestseller coverage checks across surfaces",
      "Continuous updates on a documented cycle",
],
  },
];

const operationsLists: string[][] = [
  [
    "Shop and Page commerce management — settings, permissions, notifications",
    "Collection curation and seasonal refreshes",
    "Catalog sync monitoring — failed uploads and stale items",
],
  [
    "Order, shipping and returns settings where Meta checkout applies",
    "Messenger and WhatsApp inbox workflows and FAQs",
    "Stock and availability coordination with your store",
],
  [
    "Ratings, reviews and customer feedback management",
    "Performance reporting on shop visits, orders, ads and revenue",
    "Ongoing optimization queued weekly by likely revenue impact",
],
];

const organicLists: string[][] = [
  [
    "Product titles and keywords matched to Facebook search",
    "Collection names written around how shoppers browse",
    "Page posts that feature products with shop links",
],
  [
    "Shop tab presentation — featured collections first",
    "Marketplace visibility where eligible and compliant",
    "Group and community presence signposting the shop",
],
  [
    "Reviews and ratings as trust and ranking inputs",
    "Seasonal collection refreshes that resurface products",
    "Competitor shop visibility tracking by category",
],
];

const paidLists: string[][] = [
  [
    "Advantage+ catalog campaigns by product set and margin",
    "Shops ads sending traffic to the shop or product page",
    "Retargeting built from product viewers and cart abandoners",
],
  [
    "Creative testing — video, carousel and collection formats",
    "Budget pacing around peak retail dates and paydays",
    "Placement and audience analysis across Facebook and Instagram",
],
  [
    "Catalog quality gates before spend scales",
    "Offer and discount interaction modelled with ad costs",
    "Advertising measured against contribution after fees and returns",
],
];

const healthLists: string[][] = [
  [
    "Account quality and commerce policy status monitoring",
    "Catalog diagnostics — rejections, warnings and stale items",
    "Domain verification and asset permission checks",
],
  [
    "Price and availability accuracy against the website",
    "Checkout eligibility and order-issue monitoring",
    "Message response times and unresolved conversations",
],
  [
    "Restricted-category and claims compliance maintenance",
    "Page quality, ratings and review monitoring",
    "Operational reporting with an exception list, not a data dump",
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
    img: "/images/daraz-tile-banner.webp",
    alt: "A large monitor on a wooden studio desk",
    title: "Shop banners",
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
    img: "/images/daraz-tile-voucher.webp",
    alt: "Two people reviewing a design on a desktop screen",
    title: "Offer graphics",
  },
  {
    img: "/images/daraz-tile-store.webp",
    alt: "A flat screen monitor in a design workspace",
    title: "Collection covers",
  },
  {
    img: "/images/daraz-tile-video.webp",
    alt: "A smartphone set up to film",
    title: "Product video",
  },
];

const creativeLists: string[][] = [
  [
    "Product imagery that reads clearly in a shop grid",
    "Specification graphics answering common Messenger questions",
    "Lifestyle imagery establishing context and use case",
    "Collection cover imagery refreshed seasonally",
],
  [
    "Size and scale references, a leading cause of returns",
    "Peak-date campaign creative produced ahead of deadlines",
    "Short product video for items that need demonstrating",
    "Offer graphics consistent between shop, Page and ads",
],
];

const journeyLabels = [
  "Discovery",
  "Shop visit",
  "Product page",
  "Checkout",
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price competitiveness against comparable products",
      "Collections ordered by buying intent, not feed order",
      "Variant and bundle presentation",
],
  },
  {
    title: "Presentation",
    items: [
      "Image sequence and grid legibility",
      "Specification clarity and expectation setting",
      "Shipping and returns information up front",
],
  },
  {
    title: "Trust",
    items: [
      "Ratings, reviews and Page credibility",
      "Consistent pricing between catalog and website",
      "Clear policies in the shop and Page",
],
  },
  {
    title: "Checkout",
    items: [
      "The right checkout route for your country",
      "Fast, mobile-first product pages when traffic leaves Facebook",
      "Messenger answers that unblock hesitant buyers",
],
  },
];

const campaignTimeline = [
  "Plan",
  "Catalog ready",
  "Assets due",
  "Traffic push",
  "Peak event",
  "Post-campaign",
];

const campaignCards: OpsCard[] = [
  {
    icon: "fa-solid fa-calendar-days",
    title: "Retail Calendar",
    items: [
      "Black Friday, payday and seasonal planning",
      "Category and gift-guide collection planning",
      "Stock planning against forecast shop traffic",
],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Offer presentation in shop and collections",
      "Discount codes and bundle construction",
      "Price-competitiveness monitoring during events",
],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Catalog ads scaled for peak windows",
      "Page posts and live sessions driving to the shop",
      "Messenger broadcasts where permitted and relevant",
],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution analysis after fees, ads and returns",
      "Sell-through and leftover stock planning",
      "Learnings fed into the next event cycle",
],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Account quality, catalog health, shop presentation, checkout route, messaging and advertising. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Category and competitor shop analysis, keyword research for product titles, and a contribution model with fees and ad costs in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan around peak retail dates, with named owners, target metrics and stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Fix the feed, rebuild collections and set up messaging before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Advantage+ catalog ads scaled into peak windows and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Catalog health, shop performance and contribution monitored weekly, then scaling — more products, Marketplace where eligible, more Meta surfaces.",
  },
];

const fitRows = [
  {
    goal: "Launch a Facebook Shop",
    fit: "Eligibility, catalog setup, shop configuration and a merchandising plan.",
  },
  {
    goal: "Fix rejected products",
    fit: "Catalog management — feed errors and policy rejections resolved at source.",
  },
  {
    goal: "Make the shop browsable",
    fit: "Collections and merchandising built around buying intent.",
  },
  {
    goal: "Increase sales",
    fit: "Catalog quality plus collections plus catalog ads, in that order.",
  },
  {
    goal: "Win peak retail dates",
    fit: "Campaign management — planning, creative, stock and ad scaling.",
  },
  {
    goal: "Sell through chat",
    fit: "Messenger and WhatsApp workflows, FAQs and assisted selling.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Advantage+ catalog restructure — product sets, creative and pacing.",
  },
  {
    goal: "Sell across Meta",
    fit: "Facebook and Instagram run from one catalog and one strategy.",
  },
];

const whyUs: OpsCard[] = [
  {
    icon: "fa-solid fa-store",
    title: "Meta Commerce Specialists",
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
    icon: "fa-solid fa-layer-group",
    title: "Merchandised, Not Dumped",
    items: [
],
  },
  {
    icon: "fa-solid fa-globe",
    title: "Honest Checkout Planning",
    items: [
],
  },
  {
    icon: "fa-solid fa-comments",
    title: "Chat Selling Handled",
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
  "A Facebook Shop is a catalog and merchandising system, and we run it that way rather than as a Page tab.",
  "Approvals, variants and price accuracy fixed at feed source, because the same catalog powers every Meta surface.",
  "Collections curated around how people shop — seasons, use cases, best sellers — not feed order.",
  "Checkout and Marketplace availability vary by country, so we check eligibility before designing the funnel.",
  "Messenger questions answered with workflows and FAQs, because chat is where many Facebook sales are won.",
  "Shop visits, product views and conversion drive decisions rather than reach folklore.",
  "Contribution after selling fees where they apply, ad spend and returns — less flattering, more useful.",
  "Facebook alongside Instagram Shopping, TikTok Shop and your own store, on one catalog strategy.",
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
    sub: "Facebook Shop — kitchenware",
    img: "/images/daraz-case-kitchenary.webp",
    alt: "A frying pan photographed flat lay with tomatoes",
    gallery: "Kitchenary shop collections",
    challenge: "A shop tab mirroring the full feed in random order, with best sellers buried and prices drifting from the website.",
    services: "Catalog management, merchandising and account management.",
    strategy: "Fix feed sync, rebuild collections around cooking occasions, and feature proven products on the shop front.",
    result: "Shop conversion and product-page views up across the core range, with catalog ads now working from accurate data.",
    metrics: [
      { value: "+36%", label: "Shop conversion" },
      { value: "+22%", label: "Product views" },
      { value: "Clean", label: "Catalog" },
    ],
  },
  {
    name: "Nutriblend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Facebook Shop — supplements",
    img: "/images/daraz-case-nutriblend.webp",
    alt: "A black jar with a plain white label",
    gallery: "Nutriblend compliant listings",
    challenge: "Repeat product rejections from claims language, plus Messenger questions going unanswered for days.",
    services: "Catalog compliance, Messenger selling and conversion optimization.",
    strategy: "Rewrite titles and descriptions within commerce policy, fix feed attributes, and set up FAQ-driven chat workflows.",
    result: "Approvals recovered, chat response times cut, and margin per order improved on the same range.",
    metrics: [
      { value: "95%", label: "Approval rate" },
      { value: "-70%", label: "Response time" },
      { value: "+15%", label: "Margin/order" },
    ],
  },
  {
    name: "Aurelia Studio",
    sub: "Facebook Shop — apparel",
    img: "/images/daraz-case-aurelia.webp",
    alt: "A model in a t-shirt and denim shorts",
    gallery: "Aurelia campaign collections",
    challenge: "Catalog ads running a flat budget all year, under-funding peak dates and promoting out-of-stock sizes.",
    services: "Advantage+ catalog ads, campaign management and analytics.",
    strategy: "Gate campaigns on stock and margin, pace budgets to the retail calendar, and refresh collection creative per season.",
    result: "Advertising return up on similar annual spend, with most budget now deployed inside peak windows.",
    metrics: [
      { value: "3.2x", label: "Catalog ROAS" },
      { value: "59%", label: "Spend in peaks" },
      { value: "+26%", label: "Ad revenue" },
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
    <div className="fbs-card-head">
      <span className="fbs-tile fbs-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fbs-list-card">
      <div className="fbs-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FacebookShopsManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fbs-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-brands fa-facebook">Facebook Shops Management</Pill>
              <h1>Facebook Shops Management for Meta Commerce</h1>
              <p className="lead">One clean Commerce Manager catalog powering your Facebook Shop, Instagram tags and catalog ads — with collections worth browsing, a checkout route that fits your country, and Messenger selling handled properly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fbs-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Facebook Shops audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fbs-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-creative-content-social-graphics.webp"
                  alt="A laptop, phone and payment card together"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fbs-hero-stats">
                {heroStats.map((s) => (
                  <div className="fbs-hero-stat" key={s.label}>
                    <span className="fbs-hero-stat-icon">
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
      <section className="section fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Facebook Shops challenges we solve</h2>
            <p className="lead">Facebook rewards a clean catalog, merchandised collections and fast answers in chat. Most struggling shops are stuck on one of those three before advertising is even relevant.</p>
          </div>
          <div className="fbs-prob-grid">
            {problems.map((p) => (
              <article className="fbs-prob-card" key={p.title}>
                <span className="fbs-tile fbs-tile-orange fbs-tile-lg">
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
      <section className="section section-soft fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Facebook Shops services</h2>
            <p className="lead">Eight services covering the whole shop. On Meta, catalog quality gates the shop, Instagram tags and ads alike, so that is where the work starts.</p>
          </div>
          <div className="fbs-services-grid">
            {services.map((s) => (
              <article className="fbs-service-card" key={s.num}>
                <p className="fbs-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="fbs-closing">Running Instagram Shopping too? Both surfaces share one catalog. See <Link href="/instagram-shopping-management/">Instagram Shopping</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Shop account &amp; storefront management</h2>
            <p className="lead">The weekly operational work. Catalog sync and message response are the two things that most often hold a shop back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fbs-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Facebook Shops.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalog, feed &amp; product data optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because the shop, Instagram tags, Marketplace eligibility and catalog ads all read from the same feed.</p>
          </div>
          <div className="fbs-ops-grid">
            {catalogCards.map((c) => (
              <article className="fbs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fbs-closing">On the last few Facebook shops we took on, a large share of the range was rejected or out of sync. Fixing the feed improves every surface at once.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Facebook search &amp; organic discovery</h2>
            <p className="lead">Discovery on Facebook weighs product data, shop presentation, Page activity and trust signals. Posting alone addresses one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fbs-closing">Social discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Catalog advertising &amp; paid growth</h2>
            <p className="lead">Advantage+ catalog ads are only as good as the feed behind them. Budget should breathe with the retail calendar rather than run flat all year.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fbs-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Shop content &amp; creative</h2>
            <p className="lead">Merchandised for browsing and built to answer questions before they reach Messenger. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="fbs-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fbs-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fbs-bullets-card">
            <div className="fbs-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fbs-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fbs-page fbs-navy">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; shopping journey optimization</h2>
            <p className="lead">You do not control the app, so optimization means everything around the tap — and on Facebook, trust signals and chat answers do much of the selling.</p>
          </div>
          <div className="fbs-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fbs-journey-item">
                <h4 className="fbs-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right fbs-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fbs-conv-grid">
            {conversionCards.map((c) => (
              <article className="fbs-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fbs-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fbs-closing fbs-closing-navy">A price mismatch or an unanswered message quietly caps conversion no matter how good the shop looks. Fixing trust is often worth more than extra reach.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Account quality &amp; commerce compliance</h2>
            <p className="lead">The monitoring layer. Account quality and catalog diagnostics affect shop visibility, Marketplace eligibility and ad delivery directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Promotions &amp; retail peaks</h2>
            <p className="lead">The retail calendar is concentrated around a handful of major dates. Black Friday and the gift season decide a large share of the year, and planning starts weeks before each one.</p>
          </div>
          <div className="fbs-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fbs-timeline-item">
                <h4 className="fbs-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right fbs-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fbs-ops-grid">
            {campaignCards.map((c) => (
              <article className="fbs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fbs-closing">Peak dates on Facebook are won on catalog readiness and stock, not last-minute discounts. Treating them as normal posting weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Facebook Shops growth process</h2>
            <p className="lead">Six steps. Catalog quality and merchandising sit at the front, because nothing else can start until products are approved and browsable.</p>
          </div>
          <div className="fbs-steps-grid">
            {steps.map((s) => (
              <article className="fbs-step-card" key={s.num}>
                <p className="fbs-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="fbs-closing">Advertising a catalog full of rejected or out-of-stock items is the most common wasted spend on Meta. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Facebook Shops services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most shops need two of these, not eight.</p>
          </div>
          <div className="fbs-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`fbs-compare-row${i % 2 === 1 ? " fbs-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Facebook Shops</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="fbs-why-grid">
            {whyUs.map((w, i) => (
              <article className="fbs-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Facebook Shops results &amp; case studies</h2>
            <p className="lead">Three shops with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="fbs-case-grid">
            {cases.map((c) => (
              <article className="fbs-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="fbs-case-sub">{c.sub}</p>
                <Image
                  className="fbs-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="fbs-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fbs-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fbs-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fbs-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fbs-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fbs-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fbs-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fbs-case-btns">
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
      <section className="section fbs-page">
        <div className="container">
          <div className="fbs-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Facebook Shops FAQs</h2>
            <p className="lead">Eight questions that come up in most Facebook Shops conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fbs-page final-cta-blue fbs-cta">
        <div className="container">
          <h2>Find out what your Facebook Shop is actually capable of</h2>
          <p className="lead">Book a Facebook Shops audit. We will review account quality, catalog health, collections, checkout route, messaging and advertising, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fbs-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Facebook Shops audit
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
