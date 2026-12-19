import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Shopify Agency | Store Management & Growth | Dazzle Commerce",
  description:
    "Shopify agency for management, marketing, SEO, PPC, CRO, retention and development. One team running your Shopify or Shopify Plus store end to end.",
  alternates: { canonical: "https://dazzlecommerce.com/shopify-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/shopify-agency/",
    siteName: "Dazzle Commerce",
    title: "Shopify Agency | Store Management & Growth | Dazzle Commerce",
    description:
      "Shopify agency for management, marketing, SEO, PPC, CRO, retention and development. One team running your Shopify or Shopify Plus store end to end.",
    modifiedTime: "2026-09-03T07:56:17-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Agency | Store Management & Growth | Dazzle Commerce",
    description:
      "Shopify agency for management, marketing, SEO, PPC, CRO, retention and development. One team running your Shopify or Shopify Plus store end to end.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Do you only work with Shopify?",
    a: (
      <>
        No. We work across Shopify, WooCommerce, BigCommerce and Adobe Commerce, plus the
        major marketplaces. Shopify is the platform we see most often, and this page exists
        because the way you run growth on Shopify differs enough from the others to be worth
        its own answer. If you are on another platform, the equivalent pages are linked from{" "}
        <Link href="/platforms/">platforms we support</Link>.
      </>
    ),
  },
  {
    q: "Can you take over a store built by another agency?",
    a: "Yes, and it is most of what we do. The first two weeks are an audit and a handover: theme and app inventory, code review, account access, tracking reconciliation and a documented list of what we inherited. You get that document regardless of what happens next.",
  },
  {
    q: "Do we need Shopify Plus?",
    a: "Usually not. Plus earns its cost at higher order volumes, or when you specifically need checkout extensibility, B2B, Markets at scale, Functions or multiple storefronts. We have moved clients onto Plus and we have talked clients out of it. The maths is order volume and the specific features, not ambition. We are a Shopify Plus agency where Plus is justified and will say so when it is not.",
  },
  {
    q: "How long before we see results?",
    a: "Paid media and CRO changes show inside 30 to 60 days. Retention flows show a first read at 60 to 90 days. SEO on a store with an unbuilt collection architecture is a six-month conversation. We will tell you which of these your store is before you sign anything.",
  },
  {
    q: "Will you reduce the number of apps we pay for?",
    a: "Almost certainly. An app audit is part of onboarding. We look at what each one does, whether anything else already does it, what it costs in subscription and in page weight, and whether removing it needs development work. The saving usually covers part of the retainer.",
  },
  {
    q: "Who owns the Shopify store and the ad accounts?",
    a: "You do, always. We work in your accounts under our own user logins. If the relationship ends, we remove our access and everything — theme, code, flows, campaigns, documentation — stays with you.",
  },
  {
    q: "Do you do one-off projects or only retainers?",
    a: "Both. Migrations, replatforms, theme rebuilds, audits and CRO programmes run as projects. Management, marketing and retention run as retainers because they are ongoing by nature. Many clients start with a project and move into a retainer afterwards.",
  },
  {
    q: "How do you report on performance?",
    a: "A monthly report and a live dashboard covering revenue, sessions, conversion rate, AOV, repeat rate and channel contribution, reconciled between Shopify, GA4 and the ad platforms. It includes what we shipped, what moved, what did not, and what changes next month.",
  },
  {
    q: "Do you do Shopify web design, or only development?",
    a: "Both, and they are not the same job. Design covers the storefront people actually see — layout, templates, product and collection pages, the mobile experience. Development covers what sits behind it. We take on Shopify web design agency work as part of a build or a theme rebuild, with the same rule as everywhere else: the design has to survive contact with the conversion data, so we test it rather than present it.",
  },
  {
    q: "How do you choose a Shopify agency in the USA or the UK?",
    a: "There is no single best Shopify agency for every merchant. A Shopify agency USA brands can reach in their own working hours matters for day-to-day operations, but scope matters more: who owns SEO, development and retention after launch, and whether one team is accountable for the result. We work with US merchants from this hub and run a dedicated Shopify agency London page for UK brands.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-chart-line", value: "+61%", label: "Shopify revenue" },
  { icon: "fa-solid fa-mobile-screen", value: "1.6s", label: "Mobile LCP" },
  { icon: "fa-solid fa-repeat", value: "+38%", label: "Repeat purchase rate" },
  { icon: "fa-solid fa-magnifying-glass", value: "2.9x", label: "Blended ROAS" },
];

const heroChecks = [
  "One team across store operations, acquisition, conversion and retention",
  "Theme, app and speed work done by the people who then have to market the store",
  "Reporting tied to revenue, contribution margin and repeat rate, not vanity metrics",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-arrow-trend-down",
    title: "Flat sales on rising spend",
    body: "Ad costs climb, sessions hold steady and revenue does not move. The store is converting the same traffic slightly worse every month.",
  },
  {
    icon: "fa-solid fa-gauge-high",
    title: "A theme that got slow",
    body: "Eleven apps, four script tags and a hero video. Mobile LCP over four seconds, and every new feature makes the next one slower.",
  },
  {
    icon: "fa-solid fa-box-open",
    title: "Catalog nobody owns",
    body: "Collections built once and never revisited, missing metafields, inconsistent variant naming and products that never surface in search or filters.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "No organic visibility",
    body: "Product pages with thin duplicate copy, collection pages with no content and a blog nobody has touched since launch.",
  },
  {
    icon: "fa-solid fa-cart-arrow-down",
    title: "Cart and checkout leakage",
    body: "Shipping cost revealed too late, no express wallets, and a cart drawer that makes it easy to leave and hard to continue.",
  },
  {
    icon: "fa-solid fa-mobile-screen",
    title: "A desktop-first experience",
    body: "Seventy percent of sessions on mobile, signed off on a 27-inch monitor. Tap targets, filters and PDP layout all built for the wrong device.",
  },
  {
    icon: "fa-solid fa-envelope",
    title: "Email that is only campaigns",
    body: "A weekly send to the whole list, no welcome flow worth the name, no browse abandonment and a win-back that never fires.",
  },
  {
    icon: "fa-solid fa-puzzle-piece",
    title: "App sprawl",
    body: "Subscriptions for tools nobody uses, two apps doing the same job, and a monthly bill that has quietly become a line item worth auditing.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Vendor fragmentation",
    body: "An agency for ads, a freelancer for the theme and a VA for listings. Nobody is accountable for the number at the bottom.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "Reporting nobody trusts",
    body: "Shopify analytics, GA4 and the ad platforms all disagree, so decisions get made on whichever number supports the plan.",
  },
  {
    icon: "fa-solid fa-rotate-right",
    title: "One-and-done customers",
    body: "Strong first purchase, almost no second. Acquisition cost never gets amortised because nothing brings people back.",
  },
  {
    icon: "fa-solid fa-arrows-up-down-left-right",
    title: "Growth the setup cannot carry",
    body: "A configuration that works at 500 orders a month and creaks at 5,000, because nothing was designed for the second number.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string; img: string; alt: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Shopify Management",
    img: "/images/usa-region-fulfilment.webp",
    alt: "Warehouse team member checking stock against a clipboard — the fulfilment side of Shopify store management",
    href: "/ecommerce-management/",
    body: "Day-to-day store, catalog, merchandising and operational management, run to a documented weekly rhythm.",
  },
  {
    num: "02",
    icon: "fa-solid fa-bullhorn",
    title: "Shopify Marketing",
    img: "/images/ecommerce-marketing-hero.webp",
    alt: "Marketing team planning a campaign around a board of sticky notes for a Shopify store",
    href: "/ecommerce-marketing/",
    body: "Integrated acquisition and growth strategy across search, paid, social, email and content.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Shopify SEO",
    img: "/images/ecommerce-seo-hero.webp",
    alt: "Analytics charts on a laptop used to review Shopify SEO traffic and conversion",
    href: "/ecommerce-seo/",
    body: "Technical, collection, product and content optimization built around how Shopify actually generates URLs.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Shopify PPC & Paid Advertising",
    img: "/images/ecommerce-ppc-hero.webp",
    alt: "Paid media performance charts on a laptop for Shopify advertising",
    href: "/ecommerce-ppc/",
    body: "Google Search, Shopping, Performance Max and Meta, wired to a clean product feed and clean conversion data.",
  },
  {
    num: "05",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Shopify CRO",
    img: "/images/ecommerce-audit-conversion.webp",
    alt: "Shopper with a payment card browsing an online store on a laptop — the journey Shopify CRO tests",
    href: "/conversion-rate-optimization/",
    body: "Product pages, navigation, cart and checkout optimization, tested rather than assumed.",
  },
  {
    num: "06",
    icon: "fa-solid fa-envelope-open-text",
    title: "Shopify Email & Retention",
    img: "/images/email-retention-marketing-hero.webp",
    alt: "Email app icon with a notification badge on a phone, for Shopify retention email",
    href: "/email-retention-marketing/",
    body: "Lifecycle marketing, automation and the repeat-purchase work that makes acquisition affordable.",
  },
  {
    num: "07",
    icon: "fa-solid fa-code",
    title: "Shopify Web Design Agency & Development",
    img: "/images/ecommerce-web-design-product-template.webp",
    alt: "Storefront product page for a canvas backpack open on a laptop beside a notebook, during Shopify web design work",
    body: "Themes, custom sections, app and API integrations, and the performance work that keeps it fast.",
  },
  {
    num: "08",
    icon: "fa-solid fa-camera",
    title: "Shopify Creative & Content",
    img: "/images/usa-acq-creative.webp",
    alt: "Photographer setting up studio lighting for a product shoot for Shopify creative",
    href: "/ecommerce-creative-content/",
    body: "Product, campaign and performance creative, produced against what the ad and PDP data says is working.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    icon: "fa-solid fa-box-open",
    title: "Products & Catalog",
    items: [
      "Product updates, new launches and end-of-life handling",
      "Collections — automated rules, manual curation and sort order",
      "Merchandising: hero placement, bundles, cross-sells and badging",
      "Catalog organization — tags, metafields, variants and naming standards",
    ],
  },
  {
    icon: "fa-solid fa-sliders",
    title: "Store Operations",
    items: [
      "Store administration, settings, markets and shipping profiles",
      "Promotions, discount codes and automatic discount rules",
      "Content updates — pages, banners, navigation and announcement bars",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Store health — broken links, redirects, out-of-stock handling",
      "Performance monitoring against Core Web Vitals and theme weight",
      "Continuous improvements shipped in a prioritised weekly queue",
    ],
  },
  {
    icon: "fa-solid fa-chart-column",
    title: "Reporting",
    items: [
      "Sales by channel, collection and product with period comparison",
      "Store performance — conversion rate, AOV, sessions and repeat rate",
      "Growth opportunities flagged with an estimated size and effort",
    ],
  },
];

type Lane = { labels: string[]; title: string; body: string };

const lanes: Lane[] = [
  {
    labels: ["SEO", "Google Ads", "Meta Ads", "Content"],
    title: "Traffic",
    body: "Qualified sessions from people with commercial intent, at a cost you can defend against contribution margin rather than revenue.",
  },
  {
    labels: ["CRO", "UX", "Product pages"],
    title: "Conversion",
    body: "More of that traffic buying, from research-led changes to navigation, PDPs, cart and checkout — tested, not guessed.",
  },
  {
    labels: ["Email", "SMS", "Retention"],
    title: "Repeat Revenue",
    body: "Second and third orders that arrive without paying for the click again, which is what makes the first lane affordable.",
  },
];

const buildItemsA = [
  "Shopify store development — new builds from scoping to launch",
  "Theme customization on Dawn, premium themes and bespoke builds",
  "Store redesign with the existing conversion data as the brief",
  "Shopify migrations from WooCommerce, Magento, BigCommerce and custom carts",
  "Custom sections and features built native rather than bolted on",
];

const buildItemsB = [
  "App integrations — selection, configuration and the audit that removes three",
  "API integrations to ERP, 3PL, POS, CRM and subscription platforms",
  "Performance optimization against Core Web Vitals and real device data",
  "Technical maintenance, monitoring and a staging workflow that catches regressions",
  "Shopify Plus development — Functions, Flow, Markets, B2B and checkout extensibility",
];

const journeyLabels = ["Homepage", "Collection", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: OpsCard[] = [
  {
    icon: "fa-solid fa-compass",
    title: "Discovery",
    items: [
      "Navigation and menu structure",
      "Product discovery, search and filtering",
      "Collection page layout and sort logic",
    ],
  },
  {
    icon: "fa-solid fa-bag-shopping",
    title: "Product",
    items: [
      "Product page structure and content order",
      "Imagery, variant selection and stock messaging",
      "Trust elements — reviews, guarantees, delivery promise",
    ],
  },
  {
    icon: "fa-solid fa-mobile-screen",
    title: "Mobile & Cart",
    items: [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart drawer experience and continue-shopping path",
      "Upsells and cross-sells that do not interrupt",
    ],
  },
  {
    icon: "fa-solid fa-credit-card",
    title: "Checkout & Testing",
    items: [
      "Checkout friction, wallets and shipping transparency",
      "A/B testing with a stated hypothesis and stop rule",
      "Post-test rollout, monitoring and documentation",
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
      "Shipping and rates",
      "Fulfillment and 3PL connections",
    ],
  },
  {
    icon: "fa-solid fa-headset",
    title: "Customer Experience",
    items: [
      "Site search and merchandising",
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
    body: "A full read of the store: catalog and merchandising, SEO, paid media, CRO, retention and technology. You get the document whether or not you continue.",
  },
  {
    num: "02",
    title: "Identify Growth Opportunities",
    body: "Everything the audit found, sized by likely revenue impact and effort, so the argument about what to do first happens on evidence.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan with a ninety-day detailed sprint, named owners, a measurement framework and the numbers we expect to move.",
  },
  {
    num: "04",
    title: "Implement",
    body: "Weekly delivery against a shared board. Store, marketing, development and creative work run in parallel rather than in a queue.",
  },
  {
    num: "05",
    title: "Measure & Optimize",
    body: "Monthly reporting on revenue, conversion rate, AOV, repeat rate and channel contribution, with what we learned and what changes next.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Push budget and effort into what proved out, cut what did not, and add channels or markets only once the core is stable.",
  },
];

const fitRows: { goal: string; fit: string }[] = [
  {
    goal: "Launch a Shopify store",
    fit: "Design & development — scoping, build, catalog setup, launch checklist and post-launch monitoring.",
  },
  {
    goal: "Grow organic sales",
    fit: "Shopify SEO — technical foundation, collection and product optimization, and content that earns non-brand traffic.",
  },
  {
    goal: "Generate sales quickly",
    fit: "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin, not just ROAS.",
  },
  {
    goal: "Improve conversion rate",
    fit: "Shopify CRO — research, prioritised hypotheses and testing across PDP, cart and checkout.",
  },
  {
    goal: "Increase repeat purchases",
    fit: "Email & retention — lifecycle flows, segmentation, post-purchase and win-back programmes.",
  },
  {
    goal: "Improve store performance",
    fit: "Development & optimization — theme weight, app audit, Core Web Vitals and stability work.",
  },
  {
    goal: "Manage day-to-day operations",
    fit: "Shopify management — catalog, merchandising, promotions, content and reporting on a weekly rhythm.",
  },
  {
    goal: "Scale an established store",
    fit: "Integrated growth strategy — all lanes running together with one plan, one forecast and one owner.",
  },
];

const whyUs: OpsCard[] = [
  {
    icon: "fa-solid fa-store",
    title: "eCommerce-First Expertise",
    items: [],
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Management + Marketing + Technology",
    items: [],
  },
  {
    icon: "fa-solid fa-filter",
    title: "Full-Funnel Growth Strategy",
    items: [],
  },
  {
    icon: "fa-solid fa-sack-dollar",
    title: "Revenue-Focused Optimization",
    items: [],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Data-Driven Decisions",
    items: [],
  },
  {
    icon: "fa-solid fa-people-group",
    title: "Integrated Specialist Team",
    items: [],
  },
  {
    icon: "fa-solid fa-arrows-up-down-left-right",
    title: "Scalable Support",
    items: [],
  },
  {
    icon: "fa-solid fa-file-invoice",
    title: "Transparent Reporting",
    items: [],
  },
];

const whyUsBodies = [
  "We do not do eCommerce alongside brand work and SaaS retainers. Every client sells products online, so the pattern library is deep and specific.",
  "The three usually sit with three vendors. Here they sit in one team, so the theme change and the ad account change happen in the same week.",
  "Traffic, conversion and retention planned as one system. Pushing spend into a store that converts at 1.1% is not a strategy.",
  "We report contribution after ad spend and COGS, not just ROAS. It is a less flattering number and a more useful one.",
  "A single measurement setup agreed up front, so GA4, Shopify and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists in each discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Capacity that flexes for peak, migrations and launches without renegotiating the whole retainer each time.",
  "You own every account. Reporting shows what we did, what it cost and what moved — including the tests that failed.",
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
    name: "Kitchenary",
    img: "/images/case-kitchenary.webp",
    alt: "Red cookware on a gas hob in a bright kitchen — Kitchenary kitchenware on Shopify",
    sub: "Shopify — kitchenware, UK & EU",
    challenge:
      "Strong brand search, almost no non-brand traffic. Collection pages had no content and PDP copy was manufacturer boilerplate across 1,900 SKUs.",
    services: "Shopify management, SEO, CRO and creative.",
    strategy:
      "Rebuild collection architecture around how people actually shop the category, then earn non-brand traffic before touching paid spend.",
    execution:
      "Collection content programme, metafield-driven PDP template, internal linking rebuild, and a PDP test sequence on imagery and delivery messaging.",
    result:
      "Non-brand organic sessions up 3.1x over nine months, with conversion rate holding through the traffic increase rather than diluting.",
    metrics: [
      { value: "+61%", label: "Revenue" },
      { value: "3.1x", label: "Non-brand traffic" },
      { value: "+0.4pt", label: "Conv. rate" },
    ],
  },
  {
    name: "Cadence Audio",
    img: "/images/ecommerce-creative-content-cadence-audio.webp",
    alt: "White wired earbuds on a plain background — consumer electronics sold on Shopify Plus",
    sub: "Shopify Plus — consumer electronics, US",
    challenge:
      "A theme carrying eleven apps and a 4.1s mobile LCP. Paid traffic was expensive and the landing experience was wasting it.",
    services: "Shopify development, PPC and CRO.",
    strategy:
      "Fix the destination before spending more on the click. Performance and PDP work first, media restructure second.",
    execution:
      "App audit removing four tools, theme rebuild on a lighter base, image and script strategy, then a Shopping and PMax restructure on a cleaned feed.",
    result:
      "Mobile LCP to 1.6s, paid conversion rate up 34%, and blended ROAS up from 1.9x to 2.9x on flat spend.",
    metrics: [
      { value: "1.6s", label: "Mobile LCP" },
      { value: "+34%", label: "Paid CVR" },
      { value: "2.9x", label: "Blended ROAS" },
    ],
  },
  {
    name: "Nutriblend",
    img: "/images/ecommerce-creative-content-nutriblend.webp",
    alt: "Supplement tubs and a shaker bottle — subscription supplements sold on Shopify",
    sub: "Shopify — supplements & subscription, US",
    challenge:
      "Good first-purchase performance, weak second. One weekly campaign to the whole list and no lifecycle automation worth the name.",
    services: "Email & retention, CRO and creative.",
    strategy:
      "Treat the second order as the growth lever, since acquisition cost was already at the ceiling the category allows.",
    execution:
      "Eleven lifecycle flows built and tested, RFM segmentation, subscription onboarding sequence, and post-purchase creative reshot.",
    result:
      "Repeat purchase rate up 38%, flow revenue from 9% to 31% of email revenue, and 90-day CLV up 27%.",
    metrics: [
      { value: "+38%", label: "Repeat rate" },
      { value: "31%", label: "Flow revenue" },
      { value: "+27%", label: "90-day CLV" },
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
    <div className="shp-card-head">
      <span className="shp-tile shp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function ShopifyAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero shp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-brands fa-shopify">Shopify Agency</Pill>
              <h1>A Shopify Agency That Runs the Store, Not Just Builds It</h1>
              <p className="lead">
                Unlike Shopify agencies that hand the store over at launch, we run management, marketing, development and creative for Shopify and Shopify Plus
                merchants — delivered by one team that owns the result rather than handing it
                between three vendors.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row shp-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shopify
                  audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="shp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/shopify-hero.webp"
                  alt="Person shopping online with a laptop and payment card"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="shp-hero-stats">
                {heroStats.map((s) => (
                  <div className="shp-hero-stat" key={s.label}>
                    <span className="shp-hero-stat-icon">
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
      <section className="section shp-page">
        <div className="container">
          <div className="shp-head">
            <Pill icon="fa-solid fa-star" center>
              The Problem
            </Pill>
            <h2>Shopify challenges we solve</h2>
            <p className="lead">
              Shopify removes most of the technical excuses. What is left is usually
              merchandising, traffic quality, conversion and the app stack — and those are the
              ones that cost money quietly.
            </p>
          </div>
          <div className="shp-prob-grid">
            {problems.map((p) => (
              <article className="shp-prob-card" key={p.title}>
                <span className="shp-tile shp-tile-orange shp-tile-lg">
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
      <section className="section section-soft shp-page">
        <div className="container">
          <div className="shp-head">
            <Pill icon="fa-solid fa-star" center>
              What We Do
            </Pill>
            <h2>Our Shopify services</h2>
            <p className="lead">
              Eight services covering the whole store. Each one links through to the specialist
              page where the methodology lives — this page is about how they work together on
              Shopify.
            </p>
          </div>
          <div className="shp-services-grid">
            {services.map((s) => (
              <article className="shp-service-card" key={s.num}>
                <div className="shp-service-img">
                  <Image src={s.img} alt={s.alt} width={960} height={640} />
                </div>
                <p className="shp-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="shp-closing">
            Not sure which of these you actually need? A{" "}
            <Link href="/contact/">Shopify audit</Link> looks at all eight and tells you which
            two are costing you the most right now. Pricing for each is on the{" "}
            <Link href="/pricing/">pricing page</Link>. Want to check the numbers yourself
            first? Our free{" "}
            <Link href="/tools/shopify-profit-calculator/">Shopify profit calculator</Link>{" "}
            works out contribution per order and what your app stack costs you in orders.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft shp-page">
        <div className="container">
          <div className="shp-head">
            <Pill icon="fa-solid fa-star" center>
              Operations
            </Pill>
            <h2>Shopify store management</h2>
            <p className="lead">
              The unglamorous work that decides whether everything else compounds. Run weekly,
              documented, and visible to you in a shared board.
            </p>
          </div>
          <div className="shp-ops-grid">
            {opsCards.map((c) => (
              <article className="shp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shp-closing">
            This is the same operating model described on our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> page, applied
            specifically to Shopify.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section shp-page">
        <div className="container">
          <div className="shp-head">
            <Pill icon="fa-solid fa-star" center>
              Growth Model
            </Pill>
            <h2>Shopify SEO agency, paid media &amp; growth</h2>
            <p className="lead">
              Three lanes, three outcomes. Most Shopify stores run one of them well and treat
              the other two as someone else’s problem, which is why growth stalls — so we work
              as your Shopify SEO agency, your Shopify digital marketing agency and your
              analyst inside one plan rather than three.
            </p>
          </div>
          <div className="shp-lanes-grid">
            {lanes.map((lane) => (
              <article className="shp-lane-card" key={lane.title}>
                <div className="shp-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="shp-lane-label-item">
                      <h4 className="shp-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right shp-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i
                  className="fa-solid fa-arrow-down shp-lane-down"
                  aria-hidden="true"
                />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="shp-closing">
            Full detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft shp-page">
        <div className="container">
          <div className="shp-head">
            <Pill icon="fa-solid fa-star" center>
              Build
            </Pill>
            <h2>What our Shopify development agency builds</h2>
            <p className="lead">
              Development that is planned around what the store has to do commercially, by the
              team that has to market it afterwards. That is the difference between a Shopify
              development agency and a theme shop. The same team handles replatforming, so you
              are not hiring a separate Shopify migration agency to move you off WooCommerce or
              Magento and then explaining the store to somebody new, and builds the custom
              tooling a Shopify app development agency would quote for when an off-the-shelf
              app cannot do the job — see{" "}
              <Link href="/ecommerce-app-development/">eCommerce app development</Link> for
              private apps and mobile builds.
            </p>
          </div>
          <p className="shp-build-intro">
            Ten areas we work in on Shopify. Migrations and Plus work are scoped separately
            because they carry risk that a monthly retainer should not absorb.
          </p>
          <div className="shp-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="shp-closing">
            The full engineering process, stack and QA approach is on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section shp-page shp-navy">
        <div className="container">
          <div className="shp-head">
            <Pill icon="fa-solid fa-star" center tone="dark">
              Conversion
            </Pill>
            <h2>Shopify CRO &amp; customer experience</h2>
            <p className="lead">
              Every step below leaks. We find which one leaks most for your store before
              touching anything, because the biggest win is rarely where people expect it. A
              Shopify CRO agency that starts with a redesign is guessing; this starts with the
              funnel measured per device.
            </p>
          </div>
          <div className="shp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="shp-journey-item">
                <h4 className="shp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right shp-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="shp-conv-grid">
            {conversionCards.map((c) => (
              <article className="shp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list shp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="shp-closing shp-closing-navy">
            We run A/B tests where traffic supports significance and sequential validation
            where it does not — the method is set out on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section shp-page">
        <div className="container">
          <div className="shp-head">
            <Pill icon="fa-solid fa-star" center>
              Stack
            </Pill>
            <h2>Shopify apps &amp; integrations</h2>
            <p className="lead">
              We are not tied to any vendor. The right stack is the smallest one that does the
              job, because every app is weight on the page and a line on the bill.
            </p>
          </div>
          <div className="shp-stack-grid">
            {stackCards.map((c) => (
              <article className="shp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shp-closing">
            App audits are part of every engagement. On the last five we ran, the average store
            was paying for two tools it had stopped using.
          </p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft shp-page">
        <div className="container">
          <div className="shp-head">
            <Pill icon="fa-solid fa-star" center>
              How It Works
            </Pill>
            <h2>Our Shopify growth process</h2>
            <p className="lead">
              Six steps. The first one is the one most agencies skip, which is why month three
              is usually where the plan falls apart.
            </p>
          </div>
          <div className="shp-steps-grid">
            {steps.map((s) => (
              <article className="shp-step-card" key={s.num}>
                <p className="shp-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="shp-closing">
            The audit in step one covers store, SEO, paid media, CRO, retention and
            technology together — the point is finding which of the six is actually the
            constraint.
          </p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section shp-page">
        <div className="container">
          <div className="shp-head">
            <Pill icon="fa-solid fa-star" center>
              Fit
            </Pill>
            <h2>Shopify services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter and work backwards. Most stores need
              two of these, not eight.
            </p>
          </div>
          <div className="shp-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`shp-compare-row${i % 2 === 1 ? " shp-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft shp-page">
        <div className="container">
          <div className="shp-head">
            <Pill icon="fa-solid fa-star" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Shopify agency</h2>
            <p className="lead">
              Eight reasons that are checkable rather than adjectives. Ask us for evidence on
              any of them.
            </p>
          </div>
          <div className="shp-why-grid">
            {whyUs.map((w, i) => (
              <article className="shp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section shp-page">
        <div className="container">
          <div className="shp-head">
            <Pill icon="fa-solid fa-star" center>
              Proof
            </Pill>
            <h2>Shopify and Shopify Plus agency results</h2>
            <p className="lead">
              Three Shopify engagements with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="shp-case-grid">
            {cases.map((c) => (
              <article className="shp-case-card" key={c.name}>
                <div className="shp-case-img">
                  <Image src={c.img} alt={c.alt} width={960} height={640} />
                </div>
                <h3>{c.name}</h3>
                <p className="shp-case-sub">{c.sub}</p>
                <div>
                  <p className="shp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="shp-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="shp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="shp-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="shp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="shp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="shp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row shp-case-btns">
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
      <section className="section shp-page">
        <div className="container">
          <div className="shp-head">
            <Pill icon="fa-solid fa-star" center>
              FAQs
            </Pill>
            <h2>Shopify FAQs</h2>
            <p className="lead">
              Ten questions that come up in most Shopify conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Related services (Phase 1 retarget, 2026-12-19) */}
      <section className="section section-soft shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-link" center>
            Shopify Services
          </Pill>
          <h2>Go deeper on one part of the store</h2>
          <p className="lead">This page is the hub. The specialist work inside it has its own pages, scope and process.</p>
          <div className="card-grid card-grid-4">
            <div className="card">
              <h3>
                <Link href="/shopify-seo-agency/">Shopify SEO agency</Link>
              </h3>
              <p>Collection architecture, technical SEO and product-page content for Shopify stores.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/shopify-development-services/">Shopify development services</Link>
              </h3>
              <p>Theme builds, custom functionality, app rationalisation and performance work.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/shopify-plus-agency/">Shopify Plus agency</Link>
              </h3>
              <p>Checkout extensibility, B2B, international stores and Plus-level operations.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/shopify-agency-london/">Shopify agency London</Link>
              </h3>
              <p>The same team and scope, framed for UK merchants selling from London and beyond.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section shp-page final-cta-blue shp-cta">
        <div className="container">
          <h2>Find out what your Shopify store is actually losing</h2>
          <p className="lead">
            Book a Shopify audit. We will review the store, catalog, SEO, paid media,
            conversion and retention, and tell you which two things are costing you most —
            whether or not you hire us.
          </p>
          <div className="btn-row shp-cta-btns">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shopify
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
