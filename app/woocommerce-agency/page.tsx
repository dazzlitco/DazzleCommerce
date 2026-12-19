import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "WooCommerce Agency | Management & Growth | Dazzle Commerce",
  description:
    "WooCommerce agency for store management, marketing, SEO, PPC, CRO, retention, hosting and performance. One team running your WooCommerce store end to end.",
  alternates: { canonical: "https://dazzlecommerce.com/woocommerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/woocommerce-agency/",
    siteName: "Dazzle Commerce",
    title: "WooCommerce Agency | Management & Growth | Dazzle Commerce",
    description:
      "WooCommerce agency for store management, marketing, SEO, PPC, CRO, retention, hosting and performance. One team running your WooCommerce store end to end.",
    modifiedTime: "2026-09-03T12:04:29-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "WooCommerce Agency | Management & Growth | Dazzle Commerce",
    description:
      "WooCommerce agency for store management, marketing, SEO, PPC, CRO, retention, hosting and performance. One team running your WooCommerce store end to end.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Is WooCommerce actually cheaper than Shopify?",
    a: "The licence is free and everything else is not. Once you add managed hosting, premium plugins, a maintenance retainer and the developer time that Shopify would have absorbed, the totals are usually closer than people expect. WooCommerce wins on flexibility, content and no per-transaction platform fee. Shopify wins on the things you no longer have to think about. We will do the actual comparison for your order volume rather than argue the general case.",
  },
  {
    q: "Do you provide hosting?",
    a: "We specify, migrate and manage it, but we do not resell it. That matters: it means the hosting recommendation is based on what your store needs rather than on our margin. You hold the account and the bill, we hold the responsibility for it performing.",
  },
  {
    q: "Can you take over a site another agency built?",
    a: "Yes. Onboarding is a two-week audit and handover: plugin and theme inventory, code review, hosting and database review, security check, tracking reconciliation and a documented list of what we inherited. You get that document regardless of what happens next.",
  },
  {
    q: "How many plugins is too many?",
    a: "The number matters less than what they do and how they are built. Ten badly written plugins are worse than thirty good ones. That said, across the last five stores we took on, the average removal was fourteen with no loss of function, so the honest answer is: probably more than you have.",
  },
  {
    q: "Will updates break the site?",
    a: "Not the way we run them. Everything goes to staging first, gets checked against a regression list covering the paths that actually earn money, then goes live in a window where someone is watching. If something does break, we roll back rather than debug live.",
  },
  {
    q: "Can you migrate us to or from WooCommerce?",
    a: "Both directions, regularly. Migrations are scoped as projects rather than absorbed into a retainer, because they carry risk that needs its own plan — URL mapping and redirects, data integrity, order history, customer accounts, and a rankings-protection plan agreed before anything moves.",
  },
  {
    q: "Who owns the site and the accounts?",
    a: "You do, always. The site, the server, the domain, the ad accounts, the email platform. We work under our own logins. If the relationship ends, we remove our access and everything stays with you, documented.",
  },
  {
    q: "Do you work with WooCommerce at high order volume?",
    a: "Yes, and it is mostly an infrastructure question rather than a platform one. WooCommerce scales further than its reputation suggests when the hosting, caching, database and HPOS configuration are done properly. Where it genuinely stops being the right answer, we will say so.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-mobile-screen", value: "2.1s", label: "Mobile LCP" },
  { icon: "fa-solid fa-chart-column", value: "-14", label: "Plugins removed" },
  { icon: "fa-solid fa-seedling", value: "+44%", label: "Organic revenue" },
  { icon: "fa-solid fa-clock", value: "99.98%", label: "Uptime" },
];

const heroChecks = [
  "Hosting, caching and plugin discipline handled by the same team running your ads",
  "Content and commerce planned together, which is the reason to be on WordPress at all",
  "Reporting on revenue, contribution margin and repeat rate — not plugin dashboards",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-plug-circle-exclamation",
    title: "Plugin sprawl",
    body: "Thirty-eight active plugins, four doing overlapping jobs, two abandoned by their developers, and nobody willing to deactivate any of them to find out.",
  },
  {
    icon: "fa-solid fa-gauge-high",
    title: "A store that got slow",
    body: "Page-builder markup, unoptimised images and no object cache. Six-second mobile loads that no amount of ad budget can outrun.",
  },
  {
    icon: "fa-solid fa-server",
    title: "Hosting chosen on price",
    body: "Shared hosting with a PHP worker limit that throttles checkout the moment a campaign lands, which is exactly when it matters.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Security and update anxiety",
    body: "Updates deferred because the last one broke checkout, so the store now runs an outdated stack nobody wants to touch.",
  },
  {
    icon: "fa-solid fa-database",
    title: "A bloated database",
    body: "Years of transients, revisions, expired sessions and orphaned meta, with wp_options queried on every single request.",
  },
  {
    icon: "fa-solid fa-box-open",
    title: "Catalog that fights back",
    body: "Attributes, variations and categories set up inconsistently at launch, so filtering, feeds and reporting have been unreliable ever since.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "SEO that stalled",
    body: "A blog that ranks and product pages that do not, because content and commerce were treated as two separate projects.",
  },
  {
    icon: "fa-solid fa-cart-arrow-down",
    title: "Checkout friction",
    body: "A long default checkout with no express wallets, no address autocomplete and shipping cost revealed at the last possible moment.",
  },
  {
    icon: "fa-solid fa-code-branch",
    title: "No staging, no process",
    body: "Changes made live on a Friday. No version control, no staging environment and no rollback when something breaks.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Split vendors",
    body: "A host who blames the theme, a developer who blames the plugins and an agency who blames the site. Nobody owns the outcome.",
  },
  {
    icon: "fa-solid fa-rotate-right",
    title: "One-and-done customers",
    body: "Strong acquisition, weak repeat. No lifecycle automation, so every order costs full price to win.",
  },
  {
    icon: "fa-solid fa-arrows-up-down-left-right",
    title: "Scale it cannot carry",
    body: "A configuration fine at 300 orders a month that falls apart at 3,000, because nothing was ever load tested.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string; img: string; alt: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "WooCommerce Management",
    img: "/images/uk-channel-market.webp",
    alt: "Warehouse worker reaching for boxed stock on racking — operations behind WooCommerce store management",
    href: "/ecommerce-management/",
    body: "Day-to-day store, catalog, merchandising and operational management on a documented weekly rhythm.",
  },
  {
    num: "02",
    icon: "fa-solid fa-bullhorn",
    title: "WooCommerce Marketing",
    img: "/images/usa-insight-strategy.webp",
    alt: "Team reviewing charts on a screen in a glass meeting room, planning WooCommerce marketing",
    href: "/ecommerce-marketing/",
    body: "Integrated acquisition and growth across search, paid, social, email and content.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "WooCommerce SEO",
    img: "/images/ecommerce-audit-seo.webp",
    alt: "Search engine results page open on a laptop, checked during WooCommerce SEO work",
    href: "/ecommerce-seo/",
    body: "Technical, category, product and content optimization — the one place WordPress gives you a genuine structural advantage.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "WooCommerce PPC & Paid Advertising",
    img: "/images/usa-acq-paid.webp",
    alt: "Campaign performance charts on a laptop in an office, for WooCommerce paid advertising",
    href: "/ecommerce-ppc/",
    body: "Google Search, Shopping, Performance Max and Meta, running off a product feed that is actually maintained.",
  },
  {
    num: "05",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "WooCommerce CRO",
    img: "/images/uk-conv-conversion.webp",
    alt: "Checkout, shopping cart and card payment screens — the steps WooCommerce CRO improves",
    href: "/conversion-rate-optimization/",
    body: "Product pages, navigation, cart and checkout optimization, tested rather than assumed.",
  },
  {
    num: "06",
    icon: "fa-solid fa-envelope-open-text",
    title: "WooCommerce Email & Retention",
    img: "/images/usa-conv-retention.webp",
    alt: "Hand holding a phone showing an email notification, for WooCommerce retention email",
    href: "/email-retention-marketing/",
    body: "Lifecycle marketing and automation that makes the second order cheaper than the first.",
  },
  {
    num: "07",
    icon: "fa-solid fa-code",
    title: "WooCommerce Development",
    img: "/images/ecommerce-development-hero.webp",
    alt: "Code open in an editor on a laptop during WooCommerce development",
    href: "/ecommerce-development/",
    body: "Themes, custom functionality, hosting, integrations and the performance work that keeps it fast.",
  },
  {
    num: "08",
    icon: "fa-solid fa-camera",
    title: "WooCommerce Creative & Content",
    img: "/images/uk-acq-creative.webp",
    alt: "Studio lighting rig being set up for product photography for a WooCommerce store",
    href: "/ecommerce-creative-content/",
    body: "Product, campaign and performance creative, plus the editorial content WordPress is built to carry.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    icon: "fa-solid fa-box-open",
    title: "Products & Catalog",
    items: [
      "Product updates, launches and end-of-life handling",
      "Categories and tags kept to a defined taxonomy rather than growing wild",
      "Merchandising — featured products, bundles, upsells and cross-sells",
      "Attributes and variations standardised so filtering and feeds behave",
    ],
  },
  {
    icon: "fa-solid fa-sliders",
    title: "Store Operations",
    items: [
      "Store administration, tax, shipping zones and payment settings",
      "Promotions, coupons and campaign landing pages",
      "Content updates — pages, blog, banners and navigation",
    ],
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Maintenance & Optimization",
    items: [
      "Core, theme and plugin updates applied on staging first, then live",
      "Backups, uptime monitoring, security scanning and malware response",
      "Database hygiene, object caching and Core Web Vitals monitoring",
    ],
  },
  {
    icon: "fa-solid fa-chart-column",
    title: "Reporting",
    items: [
      "Sales by channel, category and product with period comparison",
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
    body: "Qualified sessions from commercial and research intent, with editorial content and product pages linked into one architecture instead of two silos.",
  },
  {
    labels: ["CRO", "UX", "Product pages"],
    title: "Conversion",
    body: "More of that traffic buying, from research-led work on category pages, PDPs, cart and a checkout that WooCommerce lets you rebuild properly.",
  },
  {
    labels: ["Email", "SMS", "Retention"],
    title: "Repeat Revenue",
    body: "Second and third orders won without paying for the click again, which is what makes the acquisition maths work.",
  },
];

const buildItemsA = [
  "WooCommerce store development — new builds from scoping through launch",
  "Theme development and customization, block themes or classic",
  "Store redesign with existing analytics and conversion data as the brief",
  "Migrations to and from Shopify, Magento, BigCommerce and custom carts",
  "Custom plugins and features built properly instead of bought badly",
];

const buildItemsB = [
  "Plugin stack audit, consolidation and replacement of abandoned tools",
  "API and system integrations — ERP, 3PL, POS, CRM and subscriptions",
  "Hosting specification, migration, caching, CDN and object cache setup",
  "Performance optimization against Core Web Vitals and real device data",
  "Security hardening, HPOS migration, staging workflow, backups and monitoring",
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    title: "Discovery",
    items: [
      "Navigation and menu structure",
      "Product discovery, search and faceted filtering",
      "Category page layout, content and sort logic",
    ],
  },
  {
    title: "Product",
    items: [
      "Product page structure and content order",
      "Imagery, variation selection and stock messaging",
      "Trust elements — reviews, guarantees, delivery promise",
    ],
  },
  {
    title: "Mobile & Cart",
    items: [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart page or drawer, and the continue-shopping path",
      "Upsells and cross-sells that do not interrupt the flow",
    ],
  },
  {
    title: "Checkout & Testing",
    items: [
      "Checkout rebuild — fields, steps, wallets and shipping clarity",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout, monitoring and documentation of what changed",
    ],
  },
];

const stackCards: OpsCard[] = [
  {
    icon: "fa-solid fa-bullhorn",
    title: "Marketing",
    items: ["Email & SMS platforms", "Reviews and UGC", "Loyalty, referrals and affiliates"],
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
      "Site search and filtering",
      "Personalization and recommendations",
      "Support, helpdesk and returns",
    ],
  },
  {
    icon: "fa-solid fa-database",
    title: "Business Systems",
    items: ["CRM", "ERP", "Accounting and reconciliation"],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Store, catalog, SEO, paid media, CRO, retention, plus hosting, plugins, database and security. You keep the document either way.",
  },
  {
    num: "02",
    title: "Identify Growth Opportunities",
    body: "Everything the audit found, sized by likely revenue impact and effort, so sequencing is argued on evidence rather than preference.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move.",
  },
  {
    num: "04",
    title: "Implement",
    body: "Weekly delivery against a shared board, with all development going through staging and version control before it goes live.",
  },
  {
    num: "05",
    title: "Measure & Optimize",
    body: "Monthly reporting on revenue, conversion rate, AOV, repeat rate and channel contribution, plus what we learned and what changes.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Budget and effort into what proved out, cut what did not, and add channels or markets once the infrastructure can carry them.",
  },
];

const fitRows: { goal: string; fit: string }[] = [
  {
    goal: "Launch a WooCommerce store",
    fit: "Design & development — hosting specification, build, catalog setup, launch checklist and post-launch monitoring.",
  },
  {
    goal: "Grow organic sales",
    fit: "WooCommerce SEO — technical foundation, category and product optimization, and editorial content that earns non-brand traffic.",
  },
  {
    goal: "Generate sales quickly",
    fit: "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin.",
  },
  {
    goal: "Improve conversion rate",
    fit: "WooCommerce CRO — research, prioritised hypotheses and testing across category, PDP, cart and a rebuilt checkout.",
  },
  {
    goal: "Increase repeat purchases",
    fit: "Email & retention — lifecycle flows, segmentation, post-purchase and win-back programmes.",
  },
  {
    goal: "Improve store performance",
    fit: "Development & optimization — hosting, caching, plugin audit, database hygiene and Core Web Vitals.",
  },
  {
    goal: "Manage day-to-day operations",
    fit: "WooCommerce management — catalog, promotions, content, updates, backups, security and reporting.",
  },
  {
    goal: "Scale an established store",
    fit: "Integrated growth strategy — every lane running on one plan, one forecast and one owner.",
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
    icon: "fa-solid fa-server",
    title: "We Own the Infrastructure Question",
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
    icon: "fa-solid fa-code-branch",
    title: "Proper Engineering Practice",
    items: [],
  },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "We are not a WordPress shop that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "On WooCommerce these three are inseparable. Here they sit in one team, so the hosting fix and the campaign change happen in the same week.",
  "Hosting, caching, updates, backups and security are inside the engagement rather than someone else\u2019s remit to blame.",
  "We report contribution after ad spend and COGS, not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so GA4, WooCommerce and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, code review and rollback. No changes made live on a Friday afternoon.",
  "You own the site, the server and every account. Reporting shows what we did, what it cost and what moved — including failures.",
];

type CaseStudy = {
  name: string;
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
    name: "Harvest Table",
    img: "/images/uk-ind-food.webp",
    alt: "Rows of illustrated food pouches — food and subscription products sold on WooCommerce",
    sub: "WooCommerce — food & subscription boxes, UK",
    challenge:
      "A page-builder store on shared hosting with 41 active plugins. Mobile LCP of 6.8s and checkout timing out whenever a campaign landed.",
    services: "WooCommerce development, management and CRO.",
    strategy:
      "Fix the infrastructure before spending another pound on traffic, then rebuild the checkout the platform lets you rebuild.",
    execution:
      "Migration to managed hosting with object caching, plugin audit removing 17, block-theme rebuild of key templates, HPOS migration and a two-step checkout.",
    result:
      "Mobile LCP to 2.1s, checkout completion up 29%, and no campaign-day outages across the following twelve months.",
    metrics: [
      { value: "2.1s", label: "Mobile LCP" },
      { value: "+29%", label: "Checkout completion" },
      { value: "-17", label: "Plugins" },
    ],
  },
  {
    name: "Aurelia Studio",
    img: "/images/ecommerce-creative-content-aurelia-studio.webp",
    alt: "Model in striped trousers against a teal wall — apparel photography for a WooCommerce store",
    sub: "WooCommerce — apparel, EU",
    challenge:
      "A blog that ranked well and product pages that did not. Editorial and commerce had been run as two unconnected projects for three years.",
    services: "WooCommerce SEO, creative and management.",
    strategy:
      "Use the one structural advantage WordPress has — join the content and the catalog into a single architecture with real internal linking.",
    execution:
      "Category content programme, buying guides mapped to collections, internal linking rebuild, fit and sizing content, and a product template that surfaces it.",
    result:
      "Non-brand organic revenue up 44% over eight months, with assisted conversions from editorial up 2.6x.",
    metrics: [
      { value: "+44%", label: "Organic revenue" },
      { value: "2.6x", label: "Assisted conv." },
      { value: "+18%", label: "AOV" },
    ],
  },
  {
    name: "Luxury Comforts",
    img: "/images/portfolio-luxury-comforts.webp",
    alt: "Living room with a green sectional sofa and tall windows — home products sold on WooCommerce",
    sub: "WooCommerce — home & bedding, US",
    challenge:
      "Growing order volume on infrastructure that was never load tested, and a plugin stack costing more per month than the hosting.",
    services: "Development, management and email & retention.",
    strategy:
      "Stabilise first, consolidate the stack second, then spend the saving on retention rather than on more plugins.",
    execution:
      "Hosting migration and load testing, plugin consolidation, database cleanup, monitoring and alerting, then nine lifecycle flows built on the freed budget.",
    result:
      "Uptime of 99.98% across twelve months, platform cost down 38%, and repeat purchase rate up 31%.",
    metrics: [
      { value: "99.98%", label: "Uptime" },
      { value: "-38%", label: "Platform cost" },
      { value: "+31%", label: "Repeat rate" },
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
    <div className="woo-card-head">
      <span className="woo-tile woo-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function WooCommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero woo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-chart-simple">WooCommerce Agency</Pill>
              <h1>A WooCommerce Agency That Owns the Hosting Bill and the Revenue Number</h1>
              <p className="lead">
                Management, marketing, development and creative for WooCommerce stores — from a
                team that treats the server, the plugin stack and the conversion rate as one
                connected problem, because on WooCommerce they are.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row woo-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  WooCommerce audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="woo-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/woocommerce-hero.webp"
                  alt="Laptop open on a wooden desk in a workspace"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="woo-hero-stats">
                {heroStats.map((s) => (
                  <div className="woo-hero-stat" key={s.label}>
                    <span className="woo-hero-stat-icon">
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
      <section className="section woo-page">
        <div className="container">
          <div className="woo-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>WooCommerce challenges we solve</h2>
            <p className="lead">
              WooCommerce gives you complete control, which means it also gives you complete
              responsibility. Most of what goes wrong is a decision nobody consciously made.
            </p>
          </div>
          <div className="woo-prob-grid">
            {problems.map((p) => (
              <article className="woo-prob-card" key={p.title}>
                <span className="woo-tile woo-tile-orange woo-tile-lg">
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
      <section className="section section-soft woo-page">
        <div className="container">
          <div className="woo-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our WooCommerce services</h2>
            <p className="lead">
              Eight services across the whole store. Each links to the specialist page where the
              method lives — this page is about how they behave on WooCommerce specifically.
            </p>
          </div>
          <div className="woo-services-grid">
            {services.map((s) => (
              <article className="woo-service-card" key={s.num}>
                <div className="woo-service-img">
                  <Image src={s.img} alt={s.alt} width={960} height={640} />
                </div>
                <p className="woo-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="woo-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">WooCommerce audit</Link> covers all eight plus hosting and
            the plugin stack. Package detail is on the{" "}
            <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft woo-page">
        <div className="container">
          <div className="woo-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>WooCommerce store management</h2>
            <p className="lead">
              Everything that has to happen every week whether or not anyone has time for it.
              Documented, scheduled, and visible to you on a shared board.
            </p>
          </div>
          <div className="woo-ops-grid">
            {opsCards.map((c) => (
              <article className="woo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="woo-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, with the
            maintenance obligations WooCommerce adds and Shopify does not.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section woo-page">
        <div className="container">
          <div className="woo-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>WooCommerce marketing &amp; growth</h2>
            <p className="lead">
              Three lanes, three outcomes. On WooCommerce the first lane has an advantage most
              stores never use: WordPress was built to publish, so organic content and commerce
              can share one site rather than two.
            </p>
          </div>
          <div className="woo-lanes-grid">
            {lanes.map((lane) => (
              <article className="woo-lane-card" key={lane.title}>
                <div className="woo-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="woo-lane-label-item">
                      <h4 className="woo-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right woo-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down woo-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="woo-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft woo-page">
        <div className="container">
          <div className="woo-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>WooCommerce development &amp; technology</h2>
            <p className="lead">
              On WooCommerce the infrastructure is yours, so it has to be someone’s job. Here
              it is ours, and it is planned around what the store has to do commercially.
            </p>
          </div>
          <p className="woo-build-intro">
            Ten areas we work in on WooCommerce. Hosting and the plugin audit are where most
            engagements start, because they are usually where the money is quietly going.
          </p>
          <div className="woo-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="woo-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section woo-page woo-navy">
        <div className="container">
          <div className="woo-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>WooCommerce CRO &amp; customer experience</h2>
            <p className="lead">
              Every step leaks. We measure which one leaks most before changing anything — and
              on WooCommerce we can actually rebuild the step that is leaking, rather than
              working around it.
            </p>
          </div>
          <div className="woo-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="woo-journey-item">
                <h4 className="woo-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right woo-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="woo-conv-grid">
            {conversionCards.map((c) => (
              <article className="woo-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list woo-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="woo-closing woo-closing-navy">
            WooCommerce checkout is fully editable, which is an advantage and a trap. We change
            it against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Plugins & Integrations */}
      <section className="section woo-page">
        <div className="container">
          <div className="woo-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>WooCommerce plugins &amp; integrations</h2>
            <p className="lead">
              We are vendor-neutral. The right stack is the smallest one that does the job —
              every plugin is a query, a security surface and a renewal.
            </p>
          </div>
          <div className="woo-stack-grid">
            {stackCards.map((c) => (
              <article className="woo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="woo-closing">
            Every engagement starts with a plugin audit. Across the last five WooCommerce
            stores we took on, the average removal was fourteen plugins with no loss of
            function.
          </p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft woo-page">
        <div className="container">
          <div className="woo-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our WooCommerce growth process</h2>
            <p className="lead">
              Six steps. On WooCommerce the audit has to cover infrastructure as well as
              marketing, because the server is often the thing capping the conversion rate.
            </p>
          </div>
          <div className="woo-steps-grid">
            {steps.map((s) => (
              <article className="woo-step-card" key={s.num}>
                <p className="woo-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="woo-closing">
            The audit covers store, SEO, paid media, CRO, retention <em>and</em> technology
            together. On WooCommerce the constraint is the infrastructure roughly half the time.
          </p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section woo-page">
        <div className="container">
          <div className="woo-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>WooCommerce services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need two of these, not
              all eight.
            </p>
          </div>
          <div className="woo-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`woo-compare-row${i % 2 === 1 ? " woo-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft woo-page">
        <div className="container">
          <div className="woo-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your WooCommerce agency</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for evidence on
              any of them.
            </p>
          </div>
          <div className="woo-why-grid">
            {whyUs.map((w, i) => (
              <article className="woo-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section woo-page">
        <div className="container">
          <div className="woo-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>WooCommerce results &amp; case studies</h2>
            <p className="lead">
              Three WooCommerce engagements with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="woo-case-grid">
            {cases.map((c) => (
              <article className="woo-case-card" key={c.name}>
                <div className="woo-case-img">
                  <Image src={c.img} alt={c.alt} width={960} height={640} />
                </div>
                <h3>{c.name}</h3>
                <p className="woo-case-sub">{c.sub}</p>
                <div>
                  <p className="woo-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="woo-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="woo-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="woo-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="woo-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="woo-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="woo-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row woo-case-btns">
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
      <section className="section woo-page">
        <div className="container">
          <div className="woo-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>WooCommerce FAQs</h2>
            <p className="lead">
              Eight questions that come up in most WooCommerce conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section woo-page final-cta-blue woo-cta">
        <div className="container">
          <h2>Find out what your WooCommerce store is costing you</h2>
          <p className="lead">
            Book a WooCommerce audit. We will review the store, hosting, plugin stack, SEO,
            paid media, conversion and retention, and tell you which two things to fix first —
            whether or not you hire us.
          </p>
          <div className="btn-row woo-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a WooCommerce
              audit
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
