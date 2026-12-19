import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "BigCommerce Agency | Management & Growth | Dazzle Commerce",
  description:
    "BigCommerce agency for store management, marketing, SEO, PPC, CRO, retention and Stencil or headless development. One team running your store end to end.",
  alternates: { canonical: "https://dazzlecommerce.com/bigcommerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bigcommerce-agency/",
    siteName: "Dazzle Commerce",
    title: "BigCommerce Agency | Management & Growth | Dazzle Commerce",
    description:
      "BigCommerce agency for store management, marketing, SEO, PPC, CRO, retention and Stencil or headless development. One team running your store end to end.",
    modifiedTime: "2026-09-03T12:04:33-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "BigCommerce Agency | Management & Growth | Dazzle Commerce",
    description:
      "BigCommerce agency for store management, marketing, SEO, PPC, CRO, retention and Stencil or headless development. One team running your store end to end.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Why BigCommerce instead of Shopify?",
    a: "Usually for three reasons: more included in the base plan so fewer apps, no platform transaction fee on any payment gateway, and stronger native B2B and multi-storefront handling. Shopify wins on ecosystem breadth and on how much you can do without a developer. We have recommended both. The honest comparison depends on your catalog complexity, whether you sell B2B, and how many storefronts you need.",
  },
  {
    q: "Do we need Stencil development or can we use the control panel?",
    a: "A lot can be done in the control panel and Page Builder, and we use them where they are the right tool. Anything structural — template changes, custom functionality, performance work — goes through a proper Stencil workflow with version control and a local environment, because control-panel edits are difficult to review, test or roll back.",
  },
  {
    q: "Should we go headless?",
    a: "Only for a specific reason: a content-heavy front end, an existing design system, genuinely unusual UX requirements, or multiple front ends on one catalog. Headless adds engineering cost and removes some of what you are paying BigCommerce for. If the reason is \u201cit sounds faster\u201d, a well-built Stencil theme will usually get you there for far less.",
  },
  {
    q: "Can you fix our faceted search SEO problem?",
    a: "Yes, and it is one of the most common reasons stores come to us. The work is deciding which filter combinations deserve to be indexable, configuring canonicals and robots rules accordingly, then building real content on the category pages that survive. It is not glamorous and it is usually the single biggest organic lever on a BigCommerce store.",
  },
  {
    q: "Can you migrate us to BigCommerce?",
    a: "Yes, most often from Magento or WooCommerce. Migrations run as scoped projects rather than inside a retainer, because they carry risk that needs its own plan — URL mapping and redirects, catalog and option restructuring, order and customer history, and a rankings-protection plan agreed before anything moves.",
  },
  {
    q: "Do you work with B2B Edition?",
    a: "Yes. Price lists, customer groups, quoting, payment terms, purchase orders and the sales-rep experience. Most of the value is in configuration rather than code, and most stores we take on have it switched on and set up incompletely.",
  },
  {
    q: "Who owns the store and the ad accounts?",
    a: "You do, always. We work in your accounts under our own logins. If the relationship ends, we remove our access and everything — theme code, configuration, campaigns, flows, documentation — stays with you.",
  },
  {
    q: "How do you report on performance?",
    a: "A monthly report and a live dashboard covering revenue, sessions, conversion rate, AOV, repeat rate and channel contribution, reconciled between BigCommerce, GA4 and the ad platforms. It includes what we shipped, what moved, what did not, and what changes next month.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-chart-simple", value: "+52%", label: "Non-brand traffic" },
  { icon: "fa-solid fa-store", value: "3", label: "Storefronts" },
  { icon: "fa-solid fa-box", value: "+27%", label: "B2B order value" },
  { icon: "fa-solid fa-chart-line", value: "2.4x", label: "Blended ROAS" },
];

const heroChecks = [
  "Native faceted search, promotions and multi-storefront used properly before anything is bought",
  "Stencil and headless builds by the same team that runs the ads and the SEO",
  "Reporting on revenue, contribution margin and repeat rate — not platform dashboards",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-puzzle-piece",
    title: "Apps duplicating native features",
    body: "Paying monthly for faceted search, promotions or reviews that the plan already includes, because nobody read what came with it.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Faceted URLs eating the crawl budget",
    body: "Filter combinations generating thousands of near-duplicate URLs, with canonicals and robots rules never configured.",
  },
  {
    icon: "fa-solid fa-code",
    title: "Stencil theme nobody can touch",
    body: "A theme customised by a developer who has moved on, no local dev setup documented, and every small change now a quote.",
  },
  {
    icon: "fa-solid fa-box-open",
    title: "Catalog structure fighting the store",
    body: "Categories, options and modifiers set up inconsistently at launch, so faceted search, feeds and reporting all behave unpredictably.",
  },
  {
    icon: "fa-solid fa-gauge-high",
    title: "Slow storefront",
    body: "Heavy hero imagery, unused scripts and a theme carrying features the store does not use. Mobile performance nobody has measured.",
  },
  {
    icon: "fa-solid fa-store",
    title: "Multi-storefront run as separate stores",
    body: "Three storefronts with three catalogs, three sets of content and three times the maintenance, when one catalog would do.",
  },
  {
    icon: "fa-solid fa-briefcase",
    title: "B2B running on B2C settings",
    body: "Wholesale customers buying at retail prices through a retail checkout, with price lists and customer groups left unconfigured.",
  },
  {
    icon: "fa-solid fa-cart-arrow-down",
    title: "Checkout friction",
    body: "Optimised One-Page Checkout available and unused, no express wallets, and shipping cost revealed too late.",
  },
  {
    icon: "fa-solid fa-plug-circle-xmark",
    title: "Integrations held together by exports",
    body: "An ERP and a 3PL joined to the store by a weekly CSV somebody downloads by hand.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Split vendors",
    body: "A theme developer, a media agency and an in-house merchandiser, none of whom can see the whole number.",
  },
  {
    icon: "fa-solid fa-rotate-right",
    title: "One-and-done customers",
    body: "Strong acquisition, weak repeat. No lifecycle automation, so every order is bought at full price.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "Reporting nobody trusts",
    body: "BigCommerce Analytics, GA4 and the ad platforms all disagree, so decisions get made on whichever number helps.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string; img: string; alt: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "BigCommerce Management",
    img: "/images/can-channel-market.webp",
    alt: "Shrink-wrapped pallets on warehouse racking — inventory behind BigCommerce store management",
    href: "/ecommerce-management/",
    body: "Day-to-day store, catalog, merchandising and operational management on a documented weekly rhythm.",
  },
  {
    num: "02",
    icon: "fa-solid fa-bullhorn",
    title: "BigCommerce Marketing",
    img: "/images/uk-insight-strategy.webp",
    alt: "Team reviewing printed charts and a tablet together, planning BigCommerce marketing",
    href: "/ecommerce-marketing/",
    body: "Integrated acquisition and growth across search, paid, social, email and content.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "BigCommerce SEO",
    img: "/images/uk-channel-acq.webp",
    alt: "Pie and line charts on a tablet used to review BigCommerce SEO performance",
    href: "/ecommerce-seo/",
    body: "Technical, category, product and content optimization — starting with faceted URL control, which is where most BigCommerce SEO is won or lost. Our BigCommerce SEO services treat the facet decision as an architecture choice made per attribute, not a global setting, because this is one of the few hosted platforms that will let you promote a filter combination to a real indexable page.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "BigCommerce PPC & Paid Advertising",
    img: "/images/can-acq-paid.webp",
    alt: "Advertising analytics on a laptop in an office, for BigCommerce paid media",
    href: "/ecommerce-ppc/",
    body: "Google Search, Shopping, Performance Max and Meta, running off a product feed that reflects the real catalog.",
  },
  {
    num: "05",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "BigCommerce CRO",
    img: "/images/can-conv-conversion.webp",
    alt: "Checkout, shopping cart and tap-to-pay screens — the journey BigCommerce CRO tests",
    href: "/conversion-rate-optimization/",
    body: "Product pages, faceted navigation, cart and Optimized One-Page Checkout, tested rather than assumed.",
  },
  {
    num: "06",
    icon: "fa-solid fa-envelope-open-text",
    title: "BigCommerce Email & Retention",
    img: "/images/uk-conv-retention.webp",
    alt: "Email app icon with a notification badge on a phone, for BigCommerce retention email",
    href: "/email-retention-marketing/",
    body: "Lifecycle marketing and automation that makes the second order cheaper than the first.",
  },
  {
    num: "07",
    icon: "fa-solid fa-code",
    title: "BigCommerce Development",
    img: "/images/ecommerce-web-design-developer-handover.webp",
    alt: "Developer working on code and a design handover document on a laptop for BigCommerce",
    href: "/ecommerce-development/",
    body: "Stencil themes, headless builds, custom functionality, API integrations and performance work.",
  },
  {
    num: "08",
    icon: "fa-solid fa-camera",
    title: "BigCommerce Creative & Content",
    img: "/images/can-acq-creative.webp",
    alt: "Crew member adjusting a softbox light in a photography studio for BigCommerce creative",
    href: "/ecommerce-creative-content/",
    body: "Product, campaign and performance creative, produced against what the data says is working.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    icon: "fa-solid fa-box-open",
    title: "Products & Catalog",
    items: [
      "Product updates, launches and end-of-life handling",
      "Categories, options, modifiers and variant rules kept to one standard",
      "Merchandising — featured products, related items, bundles and badging",
      "Custom fields and metafields maintained so feeds and filters stay accurate",
    ],
  },
  {
    icon: "fa-solid fa-sliders",
    title: "Store Operations",
    items: [
      "Store settings, tax, shipping zones, channels and storefront configuration",
      "Promotions and cart-level rules using the native promotions engine",
      "Content updates — web pages, banners, navigation and blog",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Store health — 404s, redirects, out-of-stock and low-stock handling",
      "Faceted search configuration and index hygiene",
      "Performance monitoring against Core Web Vitals and real device data",
    ],
  },
  {
    icon: "fa-solid fa-chart-column",
    title: "Reporting",
    items: [
      "Sales by channel, storefront, category and product with period comparison",
      "Store performance — conversion rate, AOV, sessions and repeat rate",
      "Growth opportunities sized by likely impact and effort",
    ],
  },
];

type Lane = { labels: string[]; title: string; body: string };

const lanes: Lane[] = [
  {
    labels: ["SEO", "Google Ads", "Meta Ads", "Content"],
    title: "Traffic",
    body: "Qualified sessions from commercial intent, with faceted navigation configured so filters help shoppers without generating thousands of indexable near-duplicates.",
  },
  {
    labels: ["CRO", "UX", "Product pages"],
    title: "Conversion",
    body: "More of that traffic buying, from research-led work on category and product pages, cart, and the Optimized One-Page Checkout.",
  },
  {
    labels: ["Email", "SMS", "Retention"],
    title: "Repeat Revenue",
    body: "Second and third orders won without paying for the click again, which is what makes the first lane affordable.",
  },
];

const buildItemsA = [
  "BigCommerce store development — new builds from scoping through launch",
  "Stencil theme development, customization and local dev workflow documentation",
  "Store redesign with existing analytics and conversion data as the brief",
  "Migrations from Magento, WooCommerce, Shopify and custom carts",
  "Headless builds — Catalyst, Next.js and BigCommerce for WordPress",
];

const buildItemsB = [
  "Multi-storefront architecture on a single shared catalog",
  "B2B Edition setup — price lists, customer groups, quoting and payment terms",
  "API and system integrations to ERP, 3PL, POS, CRM and PIM",
  "App stack audit and replacement of anything the platform already does natively",
  "Performance optimization and ongoing technical maintenance",
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    title: "Discovery",
    items: [
      "Navigation and menu structure",
      "Faceted search configuration and filter labelling",
      "Category page layout, content and sort logic",
    ],
  },
  {
    title: "Product",
    items: [
      "Product page structure and content order",
      "Imagery, option and modifier selection, stock messaging",
      "Trust elements — reviews, guarantees, delivery promise",
    ],
  },
  {
    title: "Mobile & Cart",
    items: [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart experience and the continue-shopping path",
      "Upsells and cross-sells that do not interrupt the flow",
    ],
  },
  {
    title: "Checkout & Testing",
    items: [
      "Optimized One-Page Checkout, wallets and shipping clarity",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout, monitoring and documentation of what changed",
    ],
  },
];

const stackCards: OpsCard[] = [
  {
    icon: "fa-solid fa-bullhorn",
    title: "Marketing",
    items: ["Email & SMS platforms", "Reviews and UGC", "Loyalty and referrals"],
  },
  {
    icon: "fa-solid fa-chart-simple",
    title: "Analytics",
    items: [
      "Tracking and server-side events",
      "Reporting and dashboards",
      "Attribution and post-purchase surveys",
    ],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Operations",
    items: [
      "Inventory and purchasing",
      "Shipping, rates and labels",
      "Fulfillment and 3PL connections",
    ],
  },
  {
    icon: "fa-solid fa-headset",
    title: "Customer Experience",
    items: [
      "Native faceted search and merchandising",
      "Personalization and recommendations",
      "Support, helpdesk and returns",
    ],
  },
  {
    icon: "fa-solid fa-database",
    title: "Business Systems",
    items: ["CRM", "ERP and PIM", "Accounting and reconciliation"],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Store, catalog, faceted search, SEO, paid media, CRO, retention and the app stack against native features. You keep the document either way.",
  },
  {
    num: "02",
    title: "Identify Growth Opportunities",
    body: "Everything the audit found, sized by likely revenue impact and effort, so sequencing is argued on evidence.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move.",
  },
  {
    num: "04",
    title: "Implement",
    body: "Weekly delivery against a shared board, with theme work going through a documented Stencil workflow rather than the control panel.",
  },
  {
    num: "05",
    title: "Measure & Optimize",
    body: "Monthly reporting on revenue, conversion rate, AOV, repeat rate and channel contribution, with what we learned and what changes.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Budget into what proved out, cut what did not, and add storefronts, channels or markets once the catalog architecture can carry them.",
  },
];

const fitRows: { goal: string; fit: string }[] = [
  {
    goal: "Launch a BigCommerce store",
    fit: "Design & development — catalog architecture, Stencil build, configuration, launch checklist and monitoring.",
  },
  {
    goal: "Grow organic sales",
    fit: "BigCommerce SEO — faceted URL control first, then category, product and content optimization.",
  },
  {
    goal: "Generate sales quickly",
    fit: "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin.",
  },
  {
    goal: "Improve conversion rate",
    fit: "BigCommerce CRO — research, prioritised hypotheses and testing across category, PDP, cart and checkout.",
  },
  {
    goal: "Increase repeat purchases",
    fit: "Email & retention — lifecycle flows, segmentation, post-purchase and win-back programmes.",
  },
  {
    goal: "Improve store performance",
    fit: "Development & optimization — theme weight, app audit, script strategy and Core Web Vitals.",
  },
  {
    goal: "Sell B2B and B2C together",
    fit: "B2B Edition configuration — price lists, customer groups, quoting and terms alongside the retail storefront.",
  },
  {
    goal: "Scale into new markets",
    fit: "Multi-storefront architecture on one catalog, with localised content, pricing and campaigns.",
  },
];

const whyUs: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "eCommerce-First Expertise", items: [] },
  {
    icon: "fa-solid fa-layer-group",
    title: "Management + Marketing + Technology",
    items: [],
  },
  {
    icon: "fa-solid fa-toggle-on",
    title: "Native Features Before Apps",
    items: [],
  },
  {
    icon: "fa-solid fa-sack-dollar",
    title: "Revenue-Focused Optimization",
    items: [],
  },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Decisions", items: [] },
  {
    icon: "fa-solid fa-people-group",
    title: "Integrated Specialist Team",
    items: [],
  },
  {
    icon: "fa-solid fa-briefcase",
    title: "B2B and B2C Under One Roof",
    items: [],
  },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "Every client sells products online. The pattern library is specific to commerce rather than borrowed from brand work.",
  "One team across all three, so the catalog fix and the campaign change happen in the same week rather than two months apart.",
  "We audit what your plan already includes before recommending anything with a monthly fee. It usually reduces the bill.",
  "We report contribution after ad spend and COGS, not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, reconciled across BigCommerce Analytics, GA4 and the ad platforms before anyone argues.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Wholesale and retail run as one commercial plan rather than two disconnected projects with two vendors.",
  "You own every account. Reporting shows what we did, what it cost and what moved — including what failed.",
];

type CaseStudy = {
  name: string;
  href?: string;
  sub: string;
  challenge: string;
  services: string;
  strategy: string;
  execution: string;
  result: string;
  metrics: { value: string; label: string }[];
  img: string;
  alt: string;
};

const cases: CaseStudy[] = [
  {
    name: "VAC Vacuums",
    img: "/images/cs-vac-hero.webp",
    alt: "Person holding a canister vacuum cleaner in a living room — appliances sold on BigCommerce",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    sub: "BigCommerce — appliances & parts, US",
    challenge:
      "Faceted search generating tens of thousands of indexable filter URLs. Crawl budget spent on combinations nobody searches for, and category pages ranking for nothing.",
    services: "BigCommerce SEO, management and development.",
    strategy:
      "Control what is indexable before publishing another word of content, then build category pages worth ranking.",
    execution:
      "Faceted URL rules and canonical strategy, category content programme, internal linking rebuild, and a product template surfacing compatibility data.",
    result:
      "Non-brand organic sessions up 52% over seven months, with indexable URLs down from 41,000 to 3,800.",
    metrics: [
      { value: "+52%", label: "Non-brand traffic" },
      { value: "-90%", label: "Indexed URLs" },
      { value: "+31%", label: "Organic revenue" },
    ],
  },
  {
    name: "Northwind Supply",
    img: "/images/uk-ind-b2b.webp",
    alt: "Forklift moving wrapped pallets down a warehouse aisle — B2B industrial supply on BigCommerce Enterprise",
    sub: "BigCommerce Enterprise — B2B industrial, US",
    challenge:
      "Wholesale customers buying at retail prices through a retail checkout. Quotes handled over email and re-keyed by hand.",
    services: "Development, management and marketing.",
    strategy:
      "Use B2B Edition properly rather than bolting wholesale logic onto a retail store.",
    execution:
      "Customer groups and price lists configured, quoting enabled, payment terms set up, ERP integration replacing the weekly CSV, and a separate B2B storefront on the shared catalog.",
    result:
      "B2B average order value up 27%, quote-to-order time down from four days to under one, and manual re-keying eliminated.",
    metrics: [
      { value: "+27%", label: "B2B AOV" },
      { value: "-75%", label: "Quote time" },
      { value: "3", label: "Storefronts" },
    ],
  },
  {
    name: "Kitchenary",
    img: "/images/ecommerce-creative-content-kitchenary-product.webp",
    alt: "Red utensils, plates and a casserole dish on a kitchen shelf — kitchenware on BigCommerce",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "BigCommerce — kitchenware, UK & EU",
    challenge:
      "A product feed that did not reflect the real catalog, so Shopping spend was going to out-of-stock and mis-categorised items.",
    services: "PPC, management and creative.",
    strategy:
      "Fix the feed before touching campaign structure, because no bidding strategy survives bad data.",
    execution:
      "Feed rebuild from custom fields, supplemental feed for missing attributes, Shopping and Performance Max restructure by margin band, and refreshed campaign creative.",
    result:
      "Blended ROAS from 1.6x to 2.4x on flat spend, with wasted spend on unavailable items effectively eliminated.",
    metrics: [
      { value: "2.4x", label: "Blended ROAS" },
      { value: "-100%", label: "OOS ad spend" },
      { value: "+19%", label: "Paid revenue" },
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
    <div className="bgc-card-head">
      <span className="bgc-tile bgc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function BigCommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bgc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-screwdriver-wrench">BigCommerce Agency</Pill>
              <h1>A BigCommerce Agency That Uses What the Platform Already Gives You</h1>
              <p className="lead">
                Management, marketing, development and creative for BigCommerce and BigCommerce
                Enterprise merchants — from a team that starts with the native feature set
                instead of reaching for an app.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bgc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  BigCommerce audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bgc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bigcommerce-hero.webp"
                  alt="Online store owner checking a parcel beside a laptop and packed orders"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bgc-hero-stats">
                {heroStats.map((s) => (
                  <div className="bgc-hero-stat" key={s.label}>
                    <span className="bgc-hero-stat-icon">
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
      <section className="section bgc-page">
        <div className="container">
          <div className="bgc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>BigCommerce challenges we solve</h2>
            <p className="lead">
              BigCommerce ships with more built in than its competitors, which creates a
              specific failure mode: stores paying for apps that duplicate features they
              already own.
            </p>
          </div>
          <div className="bgc-prob-grid">
            {problems.map((p) => (
              <article className="bgc-prob-card" key={p.title}>
                <span className="bgc-tile bgc-tile-orange bgc-tile-lg">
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
      <section className="section section-soft bgc-page">
        <div className="container">
          <div className="bgc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our BigCommerce services</h2>
            <p className="lead">
              Eight services covering the whole store. Each links to the specialist page where
              the method lives — this page is about how they behave on BigCommerce specifically.
            </p>
          </div>
          <div className="bgc-services-grid">
            {services.map((s) => (
              <article className="bgc-service-card" key={s.num}>
                <div className="bgc-service-img">
                  <Image src={s.img} alt={s.alt} width={960} height={640} />
                </div>
                <p className="bgc-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="bgc-closing">
            Not sure which two matter most right now? A{" "}
            <Link href="/contact/">BigCommerce audit</Link> covers all eight plus the app
            stack and the native features you are already paying for. Packages are on the{" "}
            <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft bgc-page">
        <div className="container">
          <div className="bgc-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>BigCommerce store management</h2>
            <p className="lead">
              The weekly work that decides whether everything else compounds. Documented,
              scheduled and visible to you on a shared board.
            </p>
          </div>
          <div className="bgc-ops-grid">
            {opsCards.map((c) => (
              <article className="bgc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bgc-closing">
            The same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to
            BigCommerce&rsquo;s specific configuration surface.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section bgc-page">
        <div className="container">
          <div className="bgc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>BigCommerce marketing &amp; growth</h2>
            <p className="lead">
              Three lanes, three outcomes. On BigCommerce the first lane needs the faceted URL
              question answered before any content work starts, or the traffic never arrives.
              The platform rewards getting the taxonomy right far more than it rewards
              publishing volume.
            </p>
          </div>
          <div className="bgc-lanes-grid">
            {lanes.map((lane) => (
              <article className="bgc-lane-card" key={lane.title}>
                <div className="bgc-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="bgc-lane-label-item">
                      <h4 className="bgc-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right bgc-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down bgc-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="bgc-closing">
            Detail on each lane sits on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft bgc-page">
        <div className="container">
          <div className="bgc-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>BigCommerce development services and technology</h2>
            <p className="lead">
              BigCommerce development services on Stencil or headless, decided on what the
              business actually needs rather than on what is fashionable. Built by the team
              that then has to market the result.
            </p>
          </div>
          <p className="bgc-build-intro">
            Ten areas we work in on BigCommerce. The app audit is where most engagements start,
            because native feature overlap is the most common source of avoidable cost.
          </p>
          <div className="bgc-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="bgc-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section bgc-page bgc-navy">
        <div className="container">
          <div className="bgc-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>BigCommerce CRO &amp; customer experience</h2>
            <p className="lead">
              Every step leaks. We measure which one leaks most before changing anything — and
              on BigCommerce, faceted navigation is usually further up the list than people
              expect.
            </p>
          </div>
          <div className="bgc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bgc-journey-item">
                <h4 className="bgc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right bgc-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bgc-conv-grid">
            {conversionCards.map((c) => (
              <article className="bgc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bgc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bgc-closing bgc-closing-navy">
            We test where traffic supports significance and validate sequentially where it does
            not — the method is set out on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section bgc-page">
        <div className="container">
          <div className="bgc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Stack
            </Pill>
            <h2>BigCommerce apps &amp; integrations</h2>
            <p className="lead">
              We are vendor-neutral, and on BigCommerce the first question is always whether
              the platform already does it. Often it does.
            </p>
          </div>
          <div className="bgc-stack-grid">
            {stackCards.map((c) => (
              <article className="bgc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bgc-closing">
            On the last four BigCommerce stores we audited, three were paying for at least one
            app that duplicated a feature included in their plan.
          </p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft bgc-page">
        <div className="container">
          <div className="bgc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our BigCommerce growth process</h2>
            <p className="lead">
              Six steps. The audit covers the platform configuration as well as the marketing,
              because on BigCommerce the configuration is doing more work than most teams
              realise.
            </p>
          </div>
          <div className="bgc-steps-grid">
            {steps.map((s) => (
              <article className="bgc-step-card" key={s.num}>
                <p className="bgc-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="bgc-closing">
            The audit covers store, SEO, paid media, CRO, retention and technology together.
            On BigCommerce the constraint is frequently the catalog and faceted configuration.
          </p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section bgc-page">
        <div className="container">
          <div className="bgc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>BigCommerce services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need two of these, not
              eight.
            </p>
          </div>
          <div className="bgc-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`bgc-compare-row${i % 2 === 1 ? " bgc-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft bgc-page">
        <div className="container">
          <div className="bgc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your BigCommerce agency</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for evidence on
              any of them.
            </p>
          </div>
          <div className="bgc-why-grid">
            {whyUs.map((w, i) => (
              <article className="bgc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section bgc-page">
        <div className="container">
          <div className="bgc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>BigCommerce results &amp; case studies</h2>
            <p className="lead">
              Three BigCommerce engagements with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="bgc-case-grid">
            {cases.map((c) => (
              <article className="bgc-case-card" key={c.name}>
                <div className="bgc-case-img">
                  <Image src={c.img} alt={c.alt} width={960} height={640} />
                </div>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bgc-case-sub">{c.sub}</p>
                <div>
                  <p className="bgc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bgc-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bgc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bgc-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="bgc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bgc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bgc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bgc-case-btns">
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

      {/* 13. FAQs */}
      <section className="section bgc-page">
        <div className="container">
          <div className="bgc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>BigCommerce FAQs</h2>
            <p className="lead">
              Eight questions that come up in most BigCommerce conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section bgc-page final-cta-blue bgc-cta">
        <div className="container">
          <h2>Find out what your BigCommerce store is leaving on the table</h2>
          <p className="lead">
            Book a BigCommerce audit. We will review the store, catalog, faceted search, SEO,
            paid media, conversion and retention, and tell you which two things to fix first —
            whether or not you hire us.
          </p>
          <div className="btn-row bgc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              BigCommerce audit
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
