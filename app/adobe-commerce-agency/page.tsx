import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Adobe Commerce & Magento Agency | Dazzle Commerce",
  description:
    "Adobe Commerce and Magento agency for store management, marketing, SEO, PPC, CRO, retention, B2B configuration, upgrades and performance engineering.",
  alternates: { canonical: "https://dazzlecommerce.com/adobe-commerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/adobe-commerce-agency/",
    siteName: "Dazzle Commerce",
    title: "Adobe Commerce & Magento Agency | Dazzle Commerce",
    description:
      "Adobe Commerce and Magento agency for store management, marketing, SEO, PPC, CRO, retention, B2B configuration, upgrades and performance engineering.",
    modifiedTime: "2026-09-03T12:04:38-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adobe Commerce & Magento Agency | Dazzle Commerce",
    description:
      "Adobe Commerce and Magento agency for store management, marketing, SEO, PPC, CRO, retention, B2B configuration, upgrades and performance engineering.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "What is the difference between Magento Open Source and Adobe Commerce?",
    a: "Open Source is the free, self-hosted edition. Adobe Commerce is the licensed edition, adding B2B, advanced merchandising, customer segmentation, staging and preview, and Adobe support — with Adobe Commerce Cloud as a hosted option on top. If you are not using the B2B module, staging, or segmentation, the licence is frequently the largest line item delivering the least. We will tell you honestly which one your business needs.",
  },
  {
    q: "Should we stay on Adobe Commerce or move to something simpler?",
    a: "It depends on catalog complexity, B2B requirements, multi-store needs and how much engineering capacity you have. Adobe Commerce earns its cost on complex catalogs, real B2B and multi-website estates. If your store is 400 SKUs on a single site, you are almost certainly paying for capability you do not use, and we will say so rather than defend a bigger retainer.",
  },
  {
    q: "How risky is a version upgrade?",
    a: "Risk scales with how far behind you are and how many extensions override core behaviour. We start with an audit that lists every override and every extension\u2019s compatibility status, then upgrade against a documented regression suite covering the paths that earn money. The genuine risk is deferring it — each skipped version makes the next one more expensive.",
  },
  {
    q: "Do you work with Hyv\u00e4?",
    a: "Yes, and often. On stores where the default Luma theme has accumulated years of customisation, a Hyv\u00e4 rebuild is usually cheaper and faster than continuing to optimise around the existing front end. It is not automatically the right answer, and we will scope both before recommending one.",
  },
  {
    q: "Can you take over from our current development partner?",
    a: "Yes. Onboarding is a code and infrastructure audit: module inventory, override map, custom code review, hosting and cache configuration, indexer and cron health, security patch status, and a documented list of what we inherited. You get that document regardless of what happens next.",
  },
  {
    q: "Can you fix our layered navigation SEO?",
    a: "Yes, and it is one of the most common reasons Magento stores come to us. The work is deciding which filter combinations deserve to be indexable, configuring canonicals and robots rules accordingly, then building content on the category pages that survive. It is usually the single biggest organic lever on a large Magento catalog.",
  },
  {
    q: "Do you handle hosting?",
    a: "We specify and manage it but do not resell it, whether you are on Adobe Commerce Cloud or self-hosted with a specialist provider. That keeps the recommendation about what the store needs rather than about our margin. You hold the account; we hold responsibility for it performing.",
  },
  {
    q: "Who owns the code and the accounts?",
    a: "You do, always. The repository, the servers, the licence, the ad accounts. We work under our own logins and commit to your repository. If the relationship ends, we hand over documentation and remove our access.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-mobile-screen", value: "2.3s", label: "Mobile LCP" },
  { icon: "fa-solid fa-boxes-stacked", value: "48k", label: "SKUs managed" },
  { icon: "fa-solid fa-repeat", value: "+34%", label: "B2B repeat orders" },
  { icon: "fa-solid fa-chart-column", value: "-41%", label: "Extension count" },
];

const heroChecks = [
  "Indexers, cache and search treated as commercial infrastructure, not sysadmin trivia",
  "B2B, multi-store and multi-currency configured properly instead of worked around",
  "Reporting on revenue, contribution margin and repeat rate — not admin panel charts",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-gauge-high",
    title: "Slow front end",
    body: "Time to first byte of two seconds before anything renders. Varnish misconfigured or bypassed, and full-page cache hit rates nobody has ever looked at.",
  },
  {
    icon: "fa-solid fa-plug-circle-exclamation",
    title: "Extension conflicts",
    body: "Thirty third-party modules rewriting the same core classes, so every upgrade turns into an archaeology project.",
  },
  {
    icon: "fa-solid fa-money-bill-trend-up",
    title: "Upgrade cost that keeps growing",
    body: "Each version behind makes the next upgrade more expensive, so it gets deferred again, which makes it more expensive again.",
  },
  {
    icon: "fa-solid fa-database",
    title: "Indexers and cron falling over",
    body: "Stale prices, missing products in category listings and a cron queue nobody monitors until a customer reports it.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Layered navigation SEO problems",
    body: "Filter and sort parameters generating enormous numbers of crawlable URLs, with canonicals and robots rules left at defaults.",
  },
  {
    icon: "fa-solid fa-box-open",
    title: "Catalog complexity nobody owns",
    body: "Attribute sets, configurable products and category rules built by four different people over six years with no standard.",
  },
  {
    icon: "fa-solid fa-briefcase",
    title: "B2B bolted on rather than configured",
    body: "Company accounts, requisition lists, quotes and payment terms available in the licence and never switched on.",
  },
  {
    icon: "fa-solid fa-server",
    title: "Hosting nobody wants to touch",
    body: "A stack of Varnish, Redis, OpenSearch and RabbitMQ configured once at launch and never revisited or documented.",
  },
  {
    icon: "fa-solid fa-cart-arrow-down",
    title: "Checkout friction",
    body: "A multi-step checkout with slow shipping-rate calls, no express wallets and a guest flow that quietly discourages guests.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Split vendors",
    body: "A development partner, a hosting provider and a media agency, each with a plausible explanation for why it is one of the others.",
  },
  {
    icon: "fa-solid fa-rotate-right",
    title: "One-and-done customers",
    body: "Sophisticated acquisition, almost no lifecycle automation, so every order is bought at full price.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "Reporting nobody trusts",
    body: "Magento reports, GA4 and the ad platforms all disagree, so decisions get made on whichever number supports the plan.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string; img: string; alt: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Adobe Commerce Management",
    img: "/images/b2b-hero.webp",
    alt: "Forklift in a tall warehouse aisle of boxed stock — operations behind Adobe Commerce management",
    href: "/ecommerce-management/",
    body: "Day-to-day store, catalog, merchandising and operational management across websites and store views.",
  },
  {
    num: "02",
    icon: "fa-solid fa-bullhorn",
    title: "Adobe Commerce Marketing",
    img: "/images/how-we-work-strategy-board.webp",
    alt: "Two marketers mapping a growth strategy board covered in sticky notes for Adobe Commerce",
    href: "/ecommerce-marketing/",
    body: "Integrated acquisition and growth across search, paid, social, email and content.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Magento SEO",
    img: "/images/usa-region-paid.webp",
    alt: "Bar, line and pie charts on a laptop beside a notebook, reviewing Magento SEO performance",
    href: "/ecommerce-seo/",
    body: "Technical, category, product and content optimization — starting with layered navigation control, which is where most Magento SEO is decided. Magento eCommerce SEO is unusual in that the platform will happily generate hundreds of thousands of filter URLs and index every one, so the first deliverable is a governed facet policy rather than a content plan.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Adobe Commerce PPC & Paid Advertising",
    img: "/images/uk-land-paid.webp",
    alt: "Laptop showing a world map and campaign charts, for Adobe Commerce paid advertising across markets",
    href: "/ecommerce-ppc/",
    body: "Google Search, Shopping, Performance Max and Meta, running off a feed built from real attribute data.",
  },
  {
    num: "05",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Adobe Commerce CRO",
    img: "/images/ecommerce-growth-assessment-checkout.webp",
    alt: "Online bag review and order summary on a laptop — the checkout step Adobe Commerce CRO tests",
    href: "/conversion-rate-optimization/",
    body: "Product pages, layered navigation, cart and checkout optimization, tested rather than assumed.",
  },
  {
    num: "06",
    icon: "fa-solid fa-envelope-open-text",
    title: "Adobe Commerce Email & Retention",
    img: "/images/ret-unbox.webp",
    alt: "Customer opening a delivered parcel at a table — the post-purchase experience Adobe Commerce retention builds on",
    href: "/email-retention-marketing/",
    body: "Lifecycle marketing and automation, including B2B reorder and requisition-driven programmes.",
  },
  {
    num: "07",
    icon: "fa-solid fa-code",
    title: "Magento Development",
    img: "/images/ecommerce-web-design-design-system.webp",
    alt: "Design system colours and components on a laptop and phone during Magento development",
    href: "/ecommerce-development/",
    body: "Custom modules, Hyv\u00e4 and PWA front ends, upgrades, integrations and performance engineering. Magento eCommerce development is a specialism rather than general PHP work, and the scarcity of people who can do it properly is the main reason stores stay on versions they should have left.",
  },
  {
    num: "08",
    icon: "fa-solid fa-camera",
    title: "Adobe Commerce Creative & Content",
    img: "/images/ecommerce-creative-content-short-form-videos.webp",
    alt: "Phone on a tripod recording short-form video outdoors for Adobe Commerce creative",
    href: "/ecommerce-creative-content/",
    body: "Product, campaign and performance creative at the volume a large catalog actually needs.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    icon: "fa-solid fa-box-open",
    title: "Products & Catalog",
    items: [
      "Product updates, launches and end-of-life across websites and store views",
      "Attribute sets, configurable and bundle products kept to one standard",
      "Category rules, merchandising and sort logic maintained deliberately",
      "Catalog price rules, tier pricing and customer-group pricing",
    ],
  },
  {
    icon: "fa-solid fa-sliders",
    title: "Store Operations",
    items: [
      "Store, website and store-view configuration, tax and shipping rules",
      "Cart price rules, promotions and campaign landing pages",
      "CMS blocks, pages and Page Builder content maintenance",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Technical Health",
    items: [
      "Indexer and cron monitoring with alerting rather than discovery by complaint",
      "Cache hit rates, Varnish behaviour and search index health",
      "404s, redirects, out-of-stock handling and log rotation",
    ],
  },
  {
    icon: "fa-solid fa-chart-column",
    title: "Reporting",
    items: [
      "Sales by website, channel, category and product with period comparison",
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
    body: "Qualified sessions from commercial intent, with layered navigation configured so filters serve shoppers rather than flooding the index.",
  },
  {
    labels: ["CRO", "UX", "Product pages"],
    title: "Conversion",
    body: "More of that traffic buying, from research-led work on category pages, PDPs, cart and a checkout that can genuinely be rebuilt.",
  },
  {
    labels: ["Email", "SMS", "Retention"],
    title: "Repeat Revenue",
    body: "Second and third orders won without paying for the click again — and on B2B, reorder programmes built on requisition data.",
  },
];

const buildItemsA = [
  "Adobe Commerce and Magento Open Source development and custom modules",
  "Version upgrades and security patching with a documented regression suite",
  "Magento 1 and legacy platform migrations with a rankings-protection plan",
  "Hyv\u00e4 theme builds and front-end rebuilds where the default theme is the bottleneck",
  "PWA Studio and headless front ends where the requirement genuinely justifies it",
];

const buildItemsB = [
  "Multi-website, multi-store-view and multi-currency architecture",
  "B2B configuration — company accounts, requisition lists, quotes and terms",
  "Performance engineering — Varnish, Redis, OpenSearch, indexers and cron",
  "Integrations to ERP, PIM, 3PL, POS and CRM via APIs and message queues",
  "Extension audit, consolidation and removal of anything duplicating core behaviour",
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: OpsCard[] = [
  {
    icon: "",
    title: "Discovery",
    items: [
      "Navigation and category tree structure",
      "Layered navigation, filter labelling and search relevance",
      "Category page layout, content and sort logic",
    ],
  },
  {
    icon: "",
    title: "Product",
    items: [
      "Product page structure and content order",
      "Configurable option selection, imagery and stock messaging",
      "Trust elements — reviews, guarantees, delivery promise",
    ],
  },
  {
    icon: "",
    title: "Mobile & Cart",
    items: [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart experience, shipping estimator and continue-shopping path",
      "Upsells, cross-sells and related-product rules",
    ],
  },
  {
    icon: "",
    title: "Checkout & Testing",
    items: [
      "Checkout steps, rate-call latency, wallets and guest flow",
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
      "Reporting and BI connections",
      "Attribution and post-purchase surveys",
    ],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Operations",
    items: [
      "Inventory, MSI and purchasing",
      "Shipping, rates and labels",
      "Fulfillment, 3PL and warehouse systems",
    ],
  },
  {
    icon: "fa-solid fa-headset",
    title: "Customer Experience",
    items: [
      "Search relevance and merchandising",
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
    body: "Store, catalog, layered navigation, SEO, paid media, CRO, retention, plus hosting, extensions, indexers and upgrade exposure. You keep the document either way.",
  },
  {
    num: "02",
    title: "Identify Growth Opportunities",
    body: "Everything the audit found, sized by likely revenue impact and effort, with technical debt priced honestly alongside the marketing work.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move.",
  },
  {
    num: "04",
    title: "Implement",
    body: "Weekly delivery against a shared board. All development through Git, code review, automated tests and a staging environment that mirrors production.",
  },
  {
    num: "05",
    title: "Measure & Optimize",
    body: "Monthly reporting on revenue, conversion rate, AOV, repeat rate and channel contribution, with what we learned and what changes.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Budget into what proved out, cut what did not, and add websites, markets or B2B capability once the architecture can carry them.",
  },
];

const fitRows: { goal: string; fit: string }[] = [
  {
    goal: "Launch or replatform",
    fit: "Design & development — architecture, catalog modelling, build, migration and a launch plan that protects rankings.",
  },
  {
    goal: "Grow organic sales",
    fit: "Magento SEO — layered navigation control first, then category, product and content optimization at catalog scale.",
  },
  {
    goal: "Generate sales quickly",
    fit: "PPC & Shopping — feed built from real attribute data, then Search, Shopping and Performance Max structured for margin.",
  },
  {
    goal: "Improve conversion rate",
    fit: "Adobe Commerce CRO — discovery first, then PDP, cart and checkout, tested with a stated hypothesis.",
  },
  {
    goal: "Increase repeat purchases",
    fit: "Email & retention — lifecycle flows, segmentation, reorder and win-back programmes.",
  },
  {
    goal: "Fix performance",
    fit: "Performance engineering — Varnish, Redis, OpenSearch, indexers, cron and front-end weight.",
  },
  {
    goal: "Sell B2B properly",
    fit: "B2B configuration — company accounts, requisition lists, quotes, terms and the sales-rep experience.",
  },
  {
    goal: "Reduce total cost of ownership",
    fit: "Extension audit, upgrade path, hosting review and consolidation of anything duplicating core behaviour.",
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
    icon: "fa-solid fa-screwdriver-wrench",
    title: "We Price Technical Debt Honestly",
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
    title: "Real B2B Capability",
    items: [],
  },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "Every client sells products online. We are not a systems integrator that also does storefronts.",
  "One team across all three, so the indexer fix and the campaign change do not sit in two different vendors\u2019 backlogs.",
  "Upgrade exposure and extension liability appear in the plan with a number against them, not as a footnote.",
  "We report contribution after ad spend and COGS, not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, reconciled across Magento, GA4 and the ad platforms before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Company accounts, requisition lists, quoting and terms configured and then actually marketed, rather than switched on and forgotten.",
  "You own the code, the servers and every account. Reporting shows what we did, what it cost and what moved.",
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
    name: "Northwind Supply",
    img: "/images/can-ind-b2b.webp",
    alt: "Forklift carrying wrapped pallets between numbered warehouse aisles — B2B industrial supply on Adobe Commerce",
    sub: "Adobe Commerce — B2B industrial, US",
    challenge:
      "48,000 SKUs across four websites, with B2B features licensed and never configured. Wholesale customers phoning orders through because the site could not take them.",
    services: "Magento development, management and email & retention.",
    strategy:
      "Switch on and configure what was already paid for, then build reorder programmes on top of the data it produces.",
    execution:
      "Company accounts, requisition lists, negotiable quotes and payment terms configured; ERP integration via message queues; then reorder and replenishment flows built on requisition history.",
    result:
      "B2B repeat orders up 34%, phone-ordered volume down by two thirds, and quote turnaround from four days to under one.",
    metrics: [
      { value: "+34%", label: "B2B repeat" },
      { value: "48k", label: "SKUs" },
      { value: "-66%", label: "Phone orders" },
    ],
  },
  {
    name: "Luxury Comforts",
    img: "/images/ecommerce-seo-luxury-comforts.webp",
    alt: "Cream sofa and wooden side table in a bright living room — home products on Adobe Commerce",
    sub: "Adobe Commerce — home & bedding, US",
    challenge:
      "A default Luma theme carrying seven years of customisation. Mobile LCP of 7.4s and a full-page cache hit rate under 40%.",
    services: "Development, CRO and PPC.",
    strategy:
      "Rebuild the front end rather than optimise around it, since every incremental fix was being undone by the next release.",
    execution:
      "Hyv\u00e4 theme rebuild, Varnish and Redis reconfiguration, extension consolidation removing 41% of modules, then a paid media restructure onto the faster landing experience.",
    result:
      "Mobile LCP to 2.3s, cache hit rate above 90%, paid conversion rate up 31% and the next upgrade quoted at a third of the previous one.",
    metrics: [
      { value: "2.3s", label: "Mobile LCP" },
      { value: "+31%", label: "Paid CVR" },
      { value: "-41%", label: "Extensions" },
    ],
  },
  {
    name: "VAC Vacuums",
    img: "/images/cs-vac-client.webp",
    alt: "Yellow canister vacuum cleaner on a tiled floor — appliances and parts on Magento Open Source",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    sub: "Magento Open Source — appliances & parts, US",
    challenge:
      "Layered navigation generating hundreds of thousands of crawlable URLs on a parts catalog, with compatibility data trapped in attributes nobody surfaced.",
    services: "Magento SEO, management and creative.",
    strategy:
      "Decide what deserves to be indexable, then turn the compatibility data into the reason those pages rank.",
    execution:
      "Layered navigation and canonical rules, category content programme, attribute-driven compatibility tables on PDPs, and internal linking rebuilt around model numbers.",
    result:
      "Non-brand organic sessions up 2.8x over ten months, with crawlable URLs reduced by 94% and crawl budget redirected to pages that convert.",
    metrics: [
      { value: "2.8x", label: "Non-brand traffic" },
      { value: "-94%", label: "Crawlable URLs" },
      { value: "+37%", label: "Organic revenue" },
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
    <div className="adc-card-head">
      <span className="adc-tile adc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function AdobeCommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero adc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-box-open">Adobe Commerce &amp; Magento</Pill>
              <h1>An Adobe Commerce Agency for Catalogs That Outgrew Everything Else</h1>
              <p className="lead">
                Management, marketing, development and creative for Adobe Commerce and Magento
                Open Source merchants — large catalogs, multi-store, B2B and the operational
                complexity that comes with both. One Magento eCommerce agency for the storefront,
                the search traffic and the catalogue, rather than three vendors blaming each
                other.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row adc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Adobe
                  Commerce audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="adc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/adobe-commerce-hero.webp"
                  alt="Interior of a large modern department store with merchandise displays"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="adc-hero-stats">
                {heroStats.map((s) => (
                  <div className="adc-hero-stat" key={s.label}>
                    <span className="adc-hero-stat-icon">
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
      <section className="section adc-page">
        <div className="container">
          <div className="adc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Adobe Commerce challenges we solve</h2>
            <p className="lead">
              Adobe Commerce can do almost anything, which is exactly the problem. Most stores
              are carrying complexity they chose years ago for reasons nobody wrote down.
            </p>
          </div>
          <div className="adc-prob-grid">
            {problems.map((p) => (
              <article className="adc-prob-card" key={p.title}>
                <span className="adc-tile adc-tile-orange adc-tile-lg">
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
      <section className="section section-soft adc-page">
        <div className="container">
          <div className="adc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Adobe Commerce and Magento agency services</h2>
            <p className="lead">
              Eight services covering the whole store. Each links to the specialist page where
              the method lives — what a Magento agency has to add is how those services behave
              on Adobe Commerce specifically.
            </p>
          </div>
          <div className="adc-services-grid">
            {services.map((s) => (
              <article className="adc-service-card" key={s.num}>
                <div className="adc-service-img">
                  <Image src={s.img} alt={s.alt} width={960} height={640} />
                </div>
                <p className="adc-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="adc-closing">
            Not sure where the cost is going? An{" "}
            <Link href="/contact/">Adobe Commerce audit</Link> covers all eight plus hosting,
            extensions, indexers and upgrade exposure. Packages are on the{" "}
            <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft adc-page">
        <div className="container">
          <div className="adc-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Adobe Commerce store management</h2>
            <p className="lead">
              On a large catalog the weekly operational work is the difference between a store
              that compounds and one that slowly degrades. Documented, scheduled and visible to
              you.
            </p>
          </div>
          <div className="adc-ops-grid">
            {opsCards.map((c) => (
              <article className="adc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="adc-closing">
            The same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, scaled to a
            multi-website Adobe Commerce estate.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section adc-page">
        <div className="container">
          <div className="adc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Adobe Commerce marketing &amp; growth</h2>
            <p className="lead">
              Three lanes, three outcomes. On a large Magento catalog the first lane is mostly
              an information-architecture problem before it is a content problem.
            </p>
          </div>
          <div className="adc-lanes-grid">
            {lanes.map((lane) => (
              <article className="adc-lane-card" key={lane.title}>
                <div className="adc-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="adc-lane-label-item">
                      <h4 className="adc-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right adc-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down adc-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="adc-closing">
            Detail on each lane sits on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft adc-page">
        <div className="container">
          <div className="adc-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Magento development &amp; technology</h2>
            <p className="lead">
              Engineering on Adobe Commerce is mostly about restraint: fewer overrides, fewer
              modules, and an upgrade path that stays open.
            </p>
          </div>
          <p className="adc-build-intro">
            Ten areas we work in on Adobe Commerce. The extension audit and the upgrade path
            are where most engagements start, because deferred upgrades are the most expensive
            debt on this platform.
          </p>
          <div className="adc-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="adc-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section adc-page adc-navy">
        <div className="container">
          <div className="adc-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Adobe Commerce CRO &amp; customer experience</h2>
            <p className="lead">
              Every step leaks. On a large catalog the biggest leak is usually discovery —
              people who cannot find the product they came for do not convert on any of the
              later steps.
            </p>
          </div>
          <div className="adc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="adc-journey-item">
                <h4 className="adc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right adc-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="adc-conv-grid">
            {conversionCards.map((c) => (
              <article className="adc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list adc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="adc-closing adc-closing-navy">
            On B2B stores the same discipline applies to requisition lists, quick order and
            quote flows — the method is on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Extensions & Integrations */}
      <section className="section adc-page">
        <div className="container">
          <div className="adc-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Extensions &amp; integrations</h2>
            <p className="lead">
              We are vendor-neutral, and on Adobe Commerce the first question is always whether
              the core already does it. Every extension is an upgrade liability.
            </p>
          </div>
          <div className="adc-stack-grid">
            {stackCards.map((c) => (
              <article className="adc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="adc-closing">
            On the last three Adobe Commerce upgrades we ran, extension count fell by an
            average of 41% with no loss of function — and the next upgrade got materially
            cheaper.
          </p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft adc-page">
        <div className="container">
          <div className="adc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Adobe Commerce growth process</h2>
            <p className="lead">
              Six steps. On this platform the audit has to include upgrade exposure, because
              that liability compounds whether or not anyone is looking at it.
            </p>
          </div>
          <div className="adc-steps-grid">
            {steps.map((s) => (
              <article className="adc-step-card" key={s.num}>
                <p className="adc-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="adc-closing">
            The audit covers store, SEO, paid media, CRO, retention and technology together. On
            Adobe Commerce the constraint is technical more often than on any other platform we
            work with.
          </p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section adc-page">
        <div className="container">
          <div className="adc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Adobe Commerce services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need two of these, not
              eight.
            </p>
          </div>
          <div className="adc-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`adc-compare-row${i % 2 === 1 ? " adc-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft adc-page">
        <div className="container">
          <div className="adc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Adobe Commerce agency</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for evidence on
              any of them.
            </p>
          </div>
          <div className="adc-why-grid">
            {whyUs.map((w, i) => (
              <article className="adc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section adc-page">
        <div className="container">
          <div className="adc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Adobe Commerce results &amp; case studies</h2>
            <p className="lead">
              Three engagements with the baseline, the work and the outcome. Full write-ups on
              the case studies page.
            </p>
          </div>
          <div className="adc-case-grid">
            {cases.map((c) => (
              <article className="adc-case-card" key={c.name}>
                <div className="adc-case-img">
                  <Image src={c.img} alt={c.alt} width={960} height={640} />
                </div>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="adc-case-sub">{c.sub}</p>
                <div>
                  <p className="adc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="adc-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="adc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="adc-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="adc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="adc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="adc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row adc-case-btns">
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
      <section className="section adc-page">
        <div className="container">
          <div className="adc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Adobe Commerce &amp; Magento FAQs</h2>
            <p className="lead">
              Eight questions that come up in most conversations on this platform. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section adc-page final-cta-blue adc-cta">
        <div className="container">
          <h2>Find out what your Adobe Commerce store really costs to run</h2>
          <p className="lead">
            Book an audit. We will review the store, catalog, layered navigation, extensions,
            upgrade exposure, hosting, SEO, paid media, conversion and retention — and tell you
            what to fix first, whether or not you hire us.
          </p>
          <div className="btn-row adc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Adobe
              Commerce audit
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
