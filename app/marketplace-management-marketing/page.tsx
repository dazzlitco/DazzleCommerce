import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Marketplace Management Services | Dazzle Commerce",
  description:
    "Marketplace management services across Amazon, Walmart, eBay, Etsy and TikTok Shop: account management, listings, SEO, advertising and expansion.",
  alternates: { canonical: "https://dazzlecommerce.com/marketplace-management-marketing/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/marketplace-management-marketing/",
    siteName: "Dazzle Commerce",
    title: "Marketplace Management Services | Dazzle Commerce",
    description:
      "Marketplace management services across Amazon, Walmart, eBay, Etsy and TikTok Shop: account management, listings, SEO, advertising and expansion.",
    modifiedTime: "2026-09-04T08:33:19-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marketplace Management Services | Dazzle Commerce",
    description:
      "Marketplace management services across Amazon, Walmart, eBay, Etsy and TikTok Shop: account management, listings, SEO, advertising and expansion.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Which marketplaces do you manage?",
    a: "Twelve: Amazon, Walmart, eBay, Etsy and TikTok Shop across North America and globally; Daraz in South Asia; Shopee and Lazada in Southeast Asia; noon in the Gulf; Jumia across Africa; AliExpress for cross-border; and Alibaba.com for B2B wholesale. Each has its own page setting out exactly how we run it. If you sell somewhere not on that list, tell us — we will say honestly whether we already run it or would be learning it on your budget.",
  },
  {
    q: "Can you manage multiple marketplaces at once?",
    a: "Yes, and that is most of what we do. The value is not in running four accounts in parallel — anyone can do that. It is in one master catalog with per-channel variants, pricing set so your channels stop undercutting each other, stock allocated against a single forecast, and one contribution number per channel that your finance team can reconcile.",
  },
  {
    q: "Do you provide marketplace SEO?",
    a: (
      <>
        Yes, and it is a different discipline from web SEO. Marketplace search weighs
        relevance, information completeness, sales history, price competitiveness and seller
        performance together, and the keyword research has to come from how people search on
        that marketplace rather than on Google. Our web methodology is on the{" "}
        <Link href="/ecommerce-seo/">eCommerce SEO page</Link>; the marketplace application
        sits here and on each channel page.
      </>
    ),
  },
  {
    q: "Do you manage marketplace advertising?",
    a: (
      <>
        Yes — sponsored products, sponsored brands, display and the regional equivalents,
        structured by product line, margin band and objective. We measure on contribution
        after commission, fulfilment and returns rather than on ROAS alone, because a
        campaign can look excellent on ROAS and still lose money once the channel costs are
        in. General paid media sits on our <Link href="/ecommerce-ppc/">PPC page</Link>.
      </>
    ),
  },
  {
    q: "Can you optimize our product listings?",
    a: "Yes. Titles, bullets, descriptions, attributes, category placement, variations, imagery, infographics, video and enhanced content where the marketplace supports it. On most accounts we inherit, attribute completeness is the single highest-return fix available in the first ninety days, and it costs nothing but the work.",
  },
  {
    q: "Can you help us expand internationally?",
    a: "Yes, and we will usually argue for fewer markets than you have in mind. Adding a marketplace has a real operating cost — catalog work, content, advertising management, operational monitoring — and three channels done properly beats six done thinly every time. We model landed cost, localise the listings for real, and sequence the launches.",
  },
  {
    q: "Do you provide marketplace creative?",
    a: (
      <>
        Yes. Product imagery, specification graphics, lifestyle shots, scale references,
        video and enhanced content, built to each marketplace’s guidelines rather than
        reused from your own storefront. The full creative process and portfolio is on our{" "}
        <Link href="/ecommerce-creative-content/">creative &amp; content page</Link>.
      </>
    ),
  },
  {
    q: "Can you manage large catalogs?",
    a: "Yes. Bulk upload and update workflows, feed hygiene, variation and attribute management, and listing-health monitoring so suppressed or out-of-stock items surface as an exception list rather than being discovered a month later. Catalogs in the thousands of SKUs are normal work for us rather than an exception.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-globe", value: "12", label: "Marketplaces" },
  { icon: "fa-solid fa-earth-americas", value: "4", label: "Continents" },
  { icon: "fa-solid fa-users", value: "8", label: "Disciplines" },
  { icon: "fa-solid fa-diagram-project", value: "1", label: "Set of numbers" },
];

const trustBadges = [
  "Management and marketing under one team, because on marketplaces they are the same job",
  "Twelve marketplaces from North America to South Asia, the Gulf and Africa",
  "Measured on contribution after commission, fulfilment, ads and returns — not on GMV",
];

const problems = [
  {
    icon: "fa-solid fa-window-restore",
    title: "Multiple accounts, no shared view",
    body: "Four seller dashboards, four logins, four definitions of a good week, and no way to compare them.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Large catalogs nobody owns",
    body: "Thousands of SKUs across channels, each needing different attributes, and no one accountable for keeping them right.",
  },
  {
    icon: "fa-solid fa-clone",
    title: "Inconsistent listings",
    body: "The same product described three different ways, with different images and different specs, on three marketplaces.",
  },
  {
    icon: "fa-solid fa-magnifying-glass-minus",
    title: "Poor marketplace visibility",
    body: "Products that never surface in search or filtered browsing, because attributes and content were never completed.",
  },
  {
    icon: "fa-solid fa-arrow-trend-up",
    title: "Rising advertising costs",
    body: "Cost per click climbing every quarter while campaign structure stays exactly as it was at launch.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "Twelve different algorithms",
    body: "What ranks on Amazon does not rank on Etsy, Shopee or Alibaba.com. One playbook cannot serve all of them.",
  },
  {
    icon: "fa-solid fa-scale-balanced",
    title: "Different policies and requirements",
    body: "Category approvals, compliance rules and seller obligations that differ by marketplace and by country.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing and promotion complexity",
    body: "Vouchers, coupons, flash sales and shipping subsidies stacking into orders that lose money at volume.",
  },
  {
    icon: "fa-solid fa-image",
    title: "Weak product content",
    body: "Imagery and copy built for your own store, reused where the rules, sizes and buyer expectations are different.",
  },
  {
    icon: "fa-solid fa-triangle-exclamation",
    title: "Operational issues found late",
    body: "Suppressed listings, stock-outs and rating drift discovered a month after they started costing money.",
  },
  {
    icon: "fa-solid fa-earth-americas",
    title: "Expansion that stalls",
    body: "A new market opened on optimism, with no localisation, no landed-cost model and no local demand research.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "Fragmented reporting",
    body: "Numbers that never reconcile against your accounts, so nobody can say which channel actually makes money.",
  },
];

type Pillar = { num: string; icon: string; title: string; href?: string; body: string };

const pillars: Pillar[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Marketplace Account Management",
    href: "/ecommerce-management/",
    body: "Day-to-day seller account operations, settings, compliance and the weekly rhythm that keeps accounts healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Listings & Catalog Management",
    body: "Product data, listing creation, attributes, variations, categories and catalog hygiene at scale.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Marketplace SEO",
    href: "/ecommerce-seo/",
    body: "Keyword and attribute research built for marketplace search behaviour rather than for Google.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Marketplace Advertising",
    href: "/ecommerce-ppc/",
    body: "Sponsored products, brands and display, structured by product, margin band and objective.",
  },
  {
    num: "05",
    icon: "fa-solid fa-camera",
    title: "Creative & Product Content",
    href: "/ecommerce-creative-content/",
    body: "Listing imagery, infographics, video and enhanced content built to each marketplace’s rules.",
  },
  {
    num: "06",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Marketplace Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Listing effectiveness, offer presentation, pricing position and the trust signals that close the sale.",
  },
  {
    num: "07",
    icon: "fa-solid fa-clipboard-check",
    title: "Marketplace Operations",
    body: "Account health, promotions, catalog issues, inventory and seller-performance monitoring.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Marketplace Analytics & Growth",
    href: "/ecommerce-marketing/",
    body: "Contribution reporting by channel and product, plus the scaling and expansion strategy behind it.",
  },
];

type Marketplace = {
  region: string;
  name: string;
  icon: string;
  href: string;
  body: ReactNode;
  explore: string;
};

const marketplaces: Marketplace[] = [
  {
    region: "North America / Global",
    name: "Amazon",
    icon: "fa-solid fa-box",
    href: "/amazon-agency/",
    body: "Account and catalog management, Amazon SEO, Sponsored Products, Brands and Display, A+ content and Brand Store.",
    explore: "Explore Amazon services →",
  },
  {
    region: "North America",
    name: "Walmart",
    icon: "fa-solid fa-basket-shopping",
    href: "/walmart-marketplace-management/",
    body: "Seller Center operations, listing quality, Walmart Connect advertising and Pro Seller performance.",
    explore: "Explore Walmart services →",
  },
  {
    region: "North America / Global",
    name: "eBay",
    icon: "fa-solid fa-gavel",
    href: "/ebay-store-management/",
    body: "Listing management at scale, item specifics, Promoted Listings, pricing strategy and seller performance.",
    explore: "Explore eBay services →",
  },
  {
    region: "North America / Global",
    name: "Etsy",
    icon: "fa-solid fa-palette",
    href: "/etsy-shop-management/",
    body: (
      <>
        Etsy SEO, listing creative, shop branding, Etsy Ads and the shop-quality signals
        that drive placement. The method is published in full in our{" "}
        <Link href="/guides/etsy-seo/">guide to Etsy SEO</Link>.
      </>
    ),
    explore: "Explore Etsy services →",
  },
  {
    region: "North America / Global",
    name: "TikTok Shop",
    icon: "fa-solid fa-video",
    href: "/tiktok-shop-agency/",
    body: "Creator and affiliate programmes, shoppable video, LIVE commerce, product listings and Shop Ads.",
    explore: "Explore TikTok Shop services →",
  },
  {
    region: "South Asia",
    name: "Daraz",
    icon: "fa-solid fa-store",
    href: "/daraz-seller-management/",
    body: "Pakistan, Sri Lanka, Bangladesh, Nepal and Myanmar — store operations, campaigns and sponsored ads.",
    explore: "Explore Daraz services →",
  },
  {
    region: "Southeast Asia",
    name: "Shopee",
    icon: "fa-solid fa-bag-shopping",
    href: "/shopee-seller-management/",
    body: "Shop operations, campaigns and vouchers, Shopee Ads, Shopee Live and listing optimization.",
    explore: "Explore Shopee services →",
  },
  {
    region: "Southeast Asia",
    name: "Lazada",
    icon: "fa-solid fa-cart-flatbed",
    href: "/lazada-seller-management/",
    body: "Seller Center operations, Sponsored Solutions, campaigns and vouchers, LazLive and catalog quality.",
    explore: "Explore Lazada services →",
  },
  {
    region: "Middle East",
    name: "noon",
    icon: "fa-solid fa-sun",
    href: "/noon-seller-management/",
    body: "Saudi Arabia, the UAE and Egypt — Seller Lab operations, bilingual listings and Sponsored Products.",
    explore: "Explore noon services →",
  },
  {
    region: "Africa",
    name: "Jumia",
    icon: "fa-solid fa-earth-africa",
    href: "/jumia-seller-management/",
    body: "Nigeria, Kenya, Egypt, Morocco and West Africa — Seller Score, catalog, advertising and campaigns.",
    explore: "Explore Jumia services →",
  },
  {
    region: "Cross-Border",
    name: "AliExpress",
    icon: "fa-solid fa-globe",
    href: "/aliexpress-seller-management/",
    body: "Market localisation, landed-cost pricing, international catalog strategy, ads and promotions.",
    explore: "Explore AliExpress services →",
  },
  {
    region: "B2B / Wholesale",
    name: "Alibaba.com",
    icon: "fa-solid fa-industry",
    href: "/alibaba-b2b-agency/",
    body: "Supplier profile, wholesale catalog, search visibility, RFQ handling and buyer acquisition.",
    explore: "Explore Alibaba.com services →",
  },
];

const operationsLists = [
  [
    "Seller account management — users, settings, notifications and compliance",
    "Storefront and brand-page management where the marketplace supports it",
    "Catalog maintenance, product creation and rejected-listing resolution",
    "Product updates — attributes, variations, imagery and specification changes",
  ],
  [
    "Promotions, deals, vouchers and campaign registration across channels",
    "Pricing coordination so your channels stop undercutting each other",
    "Inventory and availability monitoring, including campaign stock cover",
    "Marketplace performance — seller ratings, defect rates and policy standing",
  ],
  [
    "Operational issue monitoring with an exception list rather than a data dump",
    "Reporting on GMV, ad spend, account health and contribution by channel",
  ],
];

const visibilityFlow = [
  "Keyword & market research",
  "Product listing",
  "Content & creative",
  "Search visibility",
  "Conversion",
];

const visibilityGroups = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Marketplace keyword research per channel and per language",
      "Competitor listing and price-position analysis",
      "Category, attribute and compliance requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Build",
    items: [
      "Product titles written to each marketplace’s conventions and limits",
      "Bullets, descriptions and structured specifications",
      "Attributes completed in full, which drives filtered browsing",
      "Category placement, variations and catalog taxonomy",
    ],
  },
  {
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    items: [
      "Main imagery meeting each platform’s guidelines",
      "Infographics and specification graphics",
      "Lifestyle imagery and scale references",
      "Video and enhanced content where the marketplace supports it",
    ],
  },
  {
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Optimization",
    items: [
      "Search visibility tracked by keyword and product",
      "Content quality and completeness scored where exposed",
      "Conversion rate by product and by traffic source",
      "Continuous optimization cycles rather than a one-off rewrite",
    ],
  },
];

const paidFlow = ["Visibility", "Traffic", "Sales", "Efficiency", "Scale"];

const paidGroups = [
  {
    title: "Ad Formats",
    items: [
      "Sponsored product placement in search and browse",
      "Sponsored brand and storefront placement",
      "Display and off-platform retargeting where available",
    ],
  },
  {
    title: "Targeting",
    items: [
      "Keyword targeting with negative discipline",
      "Product and category targeting",
      "Audience and remarketing where the platform supports it",
    ],
  },
  {
    title: "Management",
    items: [
      "Campaign structure by product, margin band and objective",
      "Bid management by placement and competitive position",
      "Budget pacing built around the campaign calendar",
    ],
  },
  {
    title: "Measurement",
    items: [
      "Search-term analysis reviewed weekly, not monthly",
      "ACOS and TACOS read together rather than separately",
      "Performance judged on contribution after all channel cost",
    ],
  },
];

const expansionGroups = [
  {
    icon: "fa-solid fa-compass-drafting",
    title: "Marketplace Selection",
    items: [
      "Channel selection by category demand rather than by marketplace size",
      "Competitive density and price-position analysis before you commit",
      "Operating-cost model per channel — the real cost of being there",
    ],
  },
  {
    icon: "fa-solid fa-chart-simple",
    title: "Market Research",
    items: [
      "Local demand, seasonality and category behaviour per country",
      "Buyer expectations on delivery, payment and returns",
      "Regulatory, certification and category-approval requirements",
    ],
  },
  {
    icon: "fa-solid fa-language",
    title: "Catalog Adaptation & Localization",
    items: [
      "Listing translation and genuine localisation, not machine output",
      "Sizing, voltage, compatibility and compliance stated per market",
      "SKU selection — not every product travels well",
      "Imagery and creative adapted to local buying context",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing & Positioning",
    items: [
      "Landed-cost pricing including duty, shipping and payment fees",
      "Price position against local competitors, not against your home market",
      "Product positioning and range strategy per region",
      "Regional promotion calendars planned a quarter ahead",
    ],
  },
];

const processSteps = [
  {
    num: "01",
    title: "Audit",
    body: "Account health, catalog, listings, marketplace SEO, advertising, content and operations reviewed together, per channel. You keep the document whether or not you hire us.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword, competitor and price-position research per marketplace and market, plus a contribution model with commission, fulfilment, ads and returns in it.",
  },
  {
    num: "03",
    title: "Strategy",
    body: "A twelve-month plan with channel roles, catalog and pricing decisions, campaign calendars, named owners and target metrics per stage.",
  },
  {
    num: "04",
    title: "Setup & Optimize",
    body: "Catalog, listings and account health first, so advertising and campaigns land on channels that can actually convert the traffic.",
  },
  {
    num: "05",
    title: "Market & Manage",
    body: "Advertising, promotions, creative and day-to-day operations run together on a weekly rhythm rather than in separate workstreams.",
  },
  {
    num: "06",
    title: "Measure & Scale",
    body: "Contribution monitored weekly by channel, then scaling — more SKUs, more ad coverage, or a new marketplace once the current one is working.",
  },
];

const goalRows = [
  {
    goal: "Launch on a marketplace",
    help: "Account setup, catalog upload, category approval and listing build, with a launch plan per channel.",
  },
  {
    goal: "Increase product visibility",
    help: "Marketplace SEO — keyword research, attribute completion and content quality work.",
  },
  {
    goal: "Generate more sales",
    help: "Marketplace SEO plus advertising, sequenced so the listings are ready before the spend starts.",
  },
  {
    goal: "Improve conversion",
    help: "Listing and creative optimization — imagery, specifications, offer presentation and trust signals.",
  },
  {
    goal: "Improve ad efficiency",
    help: "Marketplace PPC restructure — separation by product and margin band, then pacing and negatives.",
  },
  {
    goal: "Manage large catalogs",
    help: "Catalog management — bulk operations, attribute completeness and listing-health monitoring.",
  },
  {
    goal: "Expand internationally",
    help: "Multi-marketplace strategy — channel selection, localisation, landed-cost pricing and regional execution.",
  },
  {
    goal: "Reduce operational workload",
    help: "Marketplace management — we run the accounts, you keep the ownership and the decisions.",
  },
  {
    goal: "Scale marketplace revenue",
    help: "Integrated management and marketing across every channel, on one catalog plan and one forecast.",
  },
];

const whyUs = [
  {
    icon: "fa-solid fa-people-group",
    title: "Management + Marketing Together",
    body: "Operations and growth in one team, because seller health and listing status control how much traffic your ads can even reach.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Multi-Marketplace Expertise",
    body: "Twelve marketplaces run in-house, with specialists per channel rather than generalists rotating between accounts.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "Full-Funnel Approach",
    body: "Research, listing, content, search, advertising, conversion and operations treated as one chain, not seven quotes.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Data-Driven Optimization",
    body: "Search terms, product-level conversion and platform data drive decisions rather than category folklore.",
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Integrated Creative & Advertising",
    body: "The people making the listing assets and the people buying the placement work from the same brief.",
  },
  {
    icon: "fa-solid fa-earth-asia",
    title: "Regional Marketplace Knowledge",
    body: "Cash-on-delivery economics, campaign calendars, bilingual listings and seller-score mechanics, per region.",
  },
  {
    icon: "fa-solid fa-arrows-up-to-line",
    title: "Scalable Operations",
    body: "Add a channel or a market without rebuilding your team, your catalog process or your reporting.",
  },
  {
    icon: "fa-solid fa-file-invoice",
    title: "Transparent Reporting",
    body: "Contribution after commission, fulfilment, advertising and returns — less flattering, more useful.",
  },
];

type CaseStudy = {
  name: string;
  href?: string;
  subtitle: string;
  img: string;
  imgAlt: string;
  caption: string;
  challenge: string;
  services: string;
  strategy: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    name: "Cadence Audio",
    subtitle: "Amazon brand — consumer audio, US and EU",
    img: "/images/marketplace-management-marketing-cadence-audio.webp",
    imgAlt: "Headphones photographed on a white surface",
    caption: "Cadence Audio listing creative",
    challenge:
      "Strong ad spend on a catalog where two thirds of listings had incomplete attributes and no enhanced content, so paid traffic hit pages that could not convert it.",
    services: "Listings and catalog management, marketplace SEO, creative, advertising.",
    strategy:
      "Rebuild the catalog and A+ content first, hold ad budget flat for a quarter, then restructure campaigns by margin band.",
    result:
      "Organic sessions up 2.9x, conversion rate from 8.4% to 13.1%, and ACOS down from 34% to 19% on the same annual spend.",
    metrics: [
      { value: "2.9x", label: "Organic sessions" },
      { value: "13.1%", label: "Conversion rate" },
      { value: "19%", label: "ACOS" },
    ],
  },
  {
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    subtitle: "Multi-marketplace seller — Amazon, Walmart, eBay",
    img: "/images/marketplace-management-marketing-kitchenary.webp",
    imgAlt: "Stainless steel kitchen utensils",
    caption: "Kitchenary catalog imagery",
    challenge:
      "Three marketplaces run by three freelancers with three price lists. Channels were undercutting each other and no one could say which was profitable.",
    services: "Marketplace management, analytics, advertising, catalog management.",
    strategy:
      "One master catalog with per-channel variants, one contribution model, and pricing set deliberately per channel rather than matched.",
    result:
      "Contribution up 34% on 9% higher GMV, with one channel deliberately shrunk and the freed budget moved to the two that paid.",
    metrics: [
      { value: "+34%", label: "Contribution" },
      { value: "3", label: "Channels aligned" },
      { value: "1", label: "Set of numbers" },
    ],
  },
  {
    name: "Aurelia Studio",
    subtitle: "International expansion — SEA and the Gulf",
    img: "/images/marketplace-management-marketing-aurelia-studio.webp",
    imgAlt: "A studio portrait for a fashion range",
    caption: "Aurelia localised listings",
    challenge:
      "A US apparel brand wanting six new marketplaces at once, with English listings, home-market sizing and no landed-cost model.",
    services: "Multi-marketplace strategy, localisation, catalog adaptation, advertising.",
    strategy:
      "Cut the launch list from six to three, localise those properly, build regional sizing and pricing, then scale into the rest.",
    result:
      "Three profitable channels within two quarters instead of six unprofitable ones, and return rate 22% below the brand’s domestic average.",
    metrics: [
      { value: "3", label: "Profitable channels" },
      { value: "2", label: "Quarters to break even" },
      { value: "-22%", label: "Return rate" },
    ],
  },
];

function Flow({ steps, navy }: { steps: string[]; navy?: boolean }) {
  return (
    <div className={`mmm-flow${navy ? " mmm-flow-navy" : ""}`} aria-label="Process flow">
      {steps.map((s) => (
        <span className="mmm-flow-label" key={s}>
          {s}
        </span>
      ))}
    </div>
  );
}

export default function MarketplaceManagementMarketingPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mmm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Marketplace Management &amp; Marketing</Pill>
              <h1>
                Marketplace Management Services Built to Grow Your Brand Across Leading
                Marketplaces
              </h1>
              <p className="lead">
                Account operations, catalog and listings, marketplace SEO, sponsored advertising,
                product creative and international expansion — run by one integrated team across
                twelve marketplaces on four continents, against one set of numbers. Marketplace
                management services, not a listings contractor: ecommerce marketplace management in one place, from marketplace account management to advertising, where the same team owns the catalog,
                the advertising and the margin behind both.
              </p>
              <ul className="check-list">
                {trustBadges.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="btn-row mmm-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Discuss your
                  marketplace strategy
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mmm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/marketplace-management-marketing-hero.webp"
                  alt="Aerial view of colourful shipping containers at a busy port"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mmm-hero-stats">
                {heroStats.map((s) => (
                  <div className="mmm-hero-stat" key={s.label}>
                    <span className="mmm-hero-stat-icon">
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
      <section className="section mmm-page">
        <div className="container">
          <div className="mmm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>The marketplace growth challenge</h2>
            <p className="lead">
              Selling on one marketplace is difficult. Managing growth across several is a
              different problem entirely — twelve of them below, and most sellers we meet are
              living with at least five. Multi marketplace management is the discipline that
              keeps one catalog, one price logic and one set of numbers across all of them, and
              a marketplace management agency earns its fee on exactly that.
            </p>
          </div>
          <div className="mmm-prob-grid">
            {problems.map((p) => (
              <article className="mmm-prob-card" key={p.title}>
                <span className="mmm-tile mmm-tile-orange mmm-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do */}
      <section className="section section-soft mmm-page">
        <div className="container">
          <div className="mmm-head">
            <Pill icon="fa-solid fa-globe" center>
              What We Do
            </Pill>
            <h2>Our marketplace management services &amp; marketing</h2>
            <p className="lead">
              Eight pillars covering the whole channel. Each links through to the specialist
              service behind it — the methodology lives there, the marketplace application lives
              here. Together they are what online marketplace management services should cover,
              rather than listings alone.
            </p>
          </div>
          <div className="mmm-pillar-grid">
            {pillars.map((p) => (
              <article className="mmm-pillar-card" key={p.num}>
                <p className="mmm-pillar-num">{p.num}</p>
                <span className="mmm-tile mmm-tile-blue">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <h3>
                  {p.href ? <Link href={p.href}>{p.title}</Link> : p.title}
                </h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
          <p className="mmm-closing">
            Running your own store as well? Our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> and{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link> services cover the
            storefront side, and <Link href="/platforms/">the platforms page</Link> lists
            everything we work on.
          </p>
        </div>
      </section>

      {/* 4. Where We Work */}
      <section className="section section-soft mmm-page">
        <div className="container">
          <div className="mmm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Where We Work
            </Pill>
            <h2>Marketplaces we manage</h2>
            <p className="lead">
              Twelve marketplaces, each with a dedicated team and its own page explaining exactly
              how we run it. Consumer marketplaces in seven regions, plus one B2B wholesale
              marketplace with an entirely different funnel.
            </p>
          </div>
          <div className="mmm-mkt-grid">
            {marketplaces.map((m) => (
              <article className="mmm-mkt-card" key={m.name}>
                <h6 className="mmm-mkt-region">{m.region}</h6>
                <span className="mmm-tile mmm-tile-blue">
                  <i className={m.icon} aria-hidden="true" />
                </span>
                <h3>
                  <Link href={m.href}>{m.name}</Link>
                </h3>
                <p>{m.body}</p>
                <p className="mmm-mkt-explore">
                  <Link href={m.href}>{m.explore}</Link>
                </p>
              </article>
            ))}
          </div>
          <p className="mmm-closing">
            Also selling on your own storefront? See{" "}
            <Link href="/shopify-agency/">Shopify</Link>,{" "}
            <Link href="/woocommerce-agency/">WooCommerce</Link>,{" "}
            <Link href="/bigcommerce-agency/">BigCommerce</Link> and{" "}
            <Link href="/adobe-commerce-agency/">Adobe Commerce</Link>, or{" "}
            <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 5. Operations */}
      <section className="section mmm-page">
        <div className="container">
          <div className="mmm-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">
              The weekly operational work that most agencies leave to you. On marketplaces,
              seller health and listing status gate visibility directly, which makes operations
              commercial work rather than admin.
            </p>
          </div>
          <div className="mmm-ops-card">
            <div className="mmm-ops-grid">
              {operationsLists.map((list, i) => (
                <ul className="check-list check-list-blue" key={i}>
                  {list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          <p className="mmm-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, applied
            across every marketplace account you run.
          </p>
        </div>
      </section>

      {/* 6. Visibility */}
      <section className="section section-soft mmm-page">
        <div className="container">
          <div className="mmm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Visibility
            </Pill>
            <h2>Marketplace listings, SEO &amp; content</h2>
            <p className="lead">
              These three are one workflow, not three services. Research feeds the listing, the
              listing carries the content, the content drives search placement, and placement is
              worth nothing if the listing does not convert.
            </p>
          </div>
          <Flow steps={visibilityFlow} />
          <div className="mmm-col-grid">
            {visibilityGroups.map((g) => (
              <article className="mmm-col-card" key={g.title}>
                <div className="mmm-col-head">
                  <span className="mmm-tile mmm-tile-blue">
                    <i className={g.icon} aria-hidden="true" />
                  </span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mmm-closing">
            Platform-specific implementation lives on each marketplace page. Our wider
            methodology sits on the <Link href="/ecommerce-seo/">eCommerce SEO</Link> and{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link> pages.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section mmm-page mmm-navy">
        <div className="container">
          <div className="mmm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Marketplace advertising &amp; growth</h2>
            <p className="lead">
              Marketplace advertising buys placement next to purchase intent, which makes it
              efficient and easy to overspend on at the same time. The point is not more spend
              — it is spend that survives contribution.
            </p>
          </div>
          <Flow steps={paidFlow} navy />
          <div className="mmm-col-grid">
            {paidGroups.map((g) => (
              <article className="mmm-col-card mmm-paid-card" key={g.title}>
                <h3>{g.title}</h3>
                <ul className="check-list mmm-check-navy">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mmm-closing mmm-closing-navy">
            Our general paid media methodology — Google, Shopping, Meta and Performance Max —
            sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
            This section is about marketplace ad systems specifically.
          </p>
        </div>
      </section>

      {/* 8. Expansion */}
      <section className="section section-soft mmm-page">
        <div className="container">
          <div className="mmm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Expansion
            </Pill>
            <h2>Multi-marketplace management &amp; international expansion</h2>
            <p className="lead">
              This is the part most marketplace agencies do not do. Adding a marketplace is
              easy; adding one that earns its operating cost is a research, localisation and
              logistics decision before it is a listing decision.
            </p>
          </div>
          <div className="mmm-exp-imgcol">
            <div className="mmm-exp-img">
              <Image
                src="/images/marketplace-management-marketing-expansion.webp"
                alt="A designer working with a drawing tablet and colour swatches"
                width={1920}
                height={1280}
              />
            </div>
            <h4 className="mmm-img-caption">Marketplace coverage map</h4>
          </div>
          <div className="mmm-exp-grid">
            {expansionGroups.map((g) => (
              <article className="mmm-col-card mmm-exp-card" key={g.title}>
                <div className="mmm-col-head">
                  <span className="mmm-tile mmm-tile-blue">
                    <i className={g.icon} aria-hidden="true" />
                  </span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mmm-closing">
            We cover North America, South Asia, Southeast Asia, the Middle East, Africa and
            cross-border global selling. Each region has its own operational reality — cash on
            delivery in one, campaign calendars in another, bilingual listings in a third —
            and each gets planned separately rather than copied.
          </p>
        </div>
      </section>

      {/* 9. How It Works */}
      <section className="section mmm-page">
        <div className="container">
          <div className="mmm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              How It Works
            </Pill>
            <h2>Our online marketplace management services process</h2>
            <p className="lead">
              Six steps, applied the same way on every marketplace we run. The audit is the part
              that changes most by channel; everything after it follows the same discipline.
            </p>
          </div>
          <div className="mmm-steps-grid">
            {processSteps.map((s) => (
              <article className="mmm-step-card" key={s.num}>
                <p className="mmm-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mmm-closing">
            The sequencing matters more than the tactics. Paying for traffic into a suppressed
            account or an incomplete catalog is the most common and most expensive mistake on
            marketplaces.
          </p>
        </div>
      </section>

      {/* 10. Fit */}
      <section className="section mmm-page">
        <div className="container">
          <div className="mmm-head">
            <Pill icon="fa-solid fa-cubes-stacked" center>
              Fit
            </Pill>
            <h2>Marketplace solutions by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most sellers need two of these, not
              nine.
            </p>
          </div>
          <div className="mmm-compare">
            <div className="mmm-compare-head">
              <h4>Business goal</h4>
              <h4>How we help</h4>
            </div>
            {goalRows.map((row, i) => (
              <div
                key={row.goal}
                className={`mmm-compare-row${i % 2 === 1 ? " mmm-compare-row-alt" : ""}`}
              >
                <h4>{row.goal}</h4>
                <p>{row.help}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft mmm-page">
        <div className="container">
          <div className="mmm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose our marketplace management agency</h2>
            <p className="lead">
              One partner for marketplace management, marketing and expansion. Eight reasons you
              can check rather than take on trust.
            </p>
          </div>
          <div className="mmm-why-grid">
            {whyUs.map((w) => (
              <article className="mmm-why-card" key={w.title}>
                <div className="mmm-col-head">
                  <span className="mmm-tile mmm-tile-blue">
                    <i className={w.icon} aria-hidden="true" />
                  </span>
                  <h3>{w.title}</h3>
                </div>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof */}
      <section className="section mmm-page">
        <div className="container">
          <div className="mmm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Marketplace results &amp; case studies</h2>
            <p className="lead">
              Three sellers in three different marketplace situations — a single-channel brand,
              a multi-marketplace seller and an international expansion. Full write-ups on the
              case studies page.
            </p>
          </div>
          <div className="mmm-case-grid">
            {cases.map((c) => (
              <article className="mmm-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="mmm-case-sub">{c.subtitle}</p>
                <Image
                  className="mmm-case-img"
                  src={c.img}
                  alt={c.imgAlt}
                  width={1920}
                  height={1280}
                />
                <h4 className="mmm-case-caption">{c.caption}</h4>
                <h4 className="mmm-case-label">CHALLENGE</h4>
                <p>{c.challenge}</p>
                <h4 className="mmm-case-label">SERVICES</h4>
                <p>{c.services}</p>
                <h4 className="mmm-case-label">STRATEGY</h4>
                <p>{c.strategy}</p>
                <h4 className="mmm-case-label">RESULT</h4>
                <p>{c.result}</p>
                <div className="mmm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mmm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mmm-case-btns">
            <Link className="btn btn-white" href="/case-studies/">
              Read the full case studies{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link className="btn btn-white" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. FAQs */}
      <section className="section mmm-page">
        <div className="container">
          <div className="mmm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Marketplace FAQs</h2>
            <p className="lead">
              Eight questions that come up in most marketplace conversations, including the ones
              worth asking any marketplace marketing agency before you sign. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="mmm-faq-guide">
            Prefer to read before you talk to anyone? Our{" "}
            <Link href="/guides/marketplace-selling/">
              Marketplace Selling &amp; Growth Guide
            </Link>{" "}
            is the eight-chapter version of how we think about this work, published in full.
          </p>
        </div>
      </section>

      {/* Related services (Phase 1 retarget, 2026-12-19) */}
      <section className="section section-soft mmm-page">
        <div className="container">
          <Pill icon="fa-solid fa-link" center>
            Related Services
          </Pill>
          <h2>Marketplace disciplines in depth</h2>
          <p className="lead">Amazon and Google carry enough search and advertising complexity to need their own pages.</p>
          <div className="card-grid">
            <div className="card">
              <h3>
                <Link href="/amazon-seo-services/">Amazon SEO services</Link>
              </h3>
              <p>Keyword research and listing copy written for Amazon search behaviour.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/amazon-ppc-agency/">Amazon PPC agency</Link>
              </h3>
              <p>Sponsored advertising structured around margin, TACoS and catalog priorities.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/google-shopping-agency/">Google Shopping agency</Link>
              </h3>
              <p>Product feeds and Shopping campaigns for the demand that starts outside a marketplace.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section mmm-page final-cta-blue mmm-cta">
        <div className="container">
          <h2>Ready to grow across the world’s leading marketplaces?</h2>
          <p className="lead">
            Book a marketplace audit. We will review your accounts, catalog, listings, search
            visibility, advertising and real contribution per channel, then tell you which
            channel to fix first and which one to add next — whether or not you hire us.
          </p>
          <div className="btn-row mmm-cta-btns">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Discuss your
              marketplace strategy
            </Link>
            <Link
              className="btn"
              href="/platforms/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              Explore marketplaces{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
