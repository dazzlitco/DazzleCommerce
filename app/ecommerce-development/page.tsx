import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Development Agency & Technology | Dazzle Commerce",
  description:
    "eCommerce website development on Shopify, WooCommerce and BigCommerce: custom builds, replatforming, integrations, performance and ongoing technical support.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-development/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-development/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Development Agency & Technology | Dazzle Commerce",
    description:
      "eCommerce website development on Shopify, WooCommerce and BigCommerce: custom builds, replatforming, integrations, performance and ongoing technical support.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Development Agency & Technology | Dazzle Commerce",
    description:
      "eCommerce website development on Shopify, WooCommerce and BigCommerce: custom builds, replatforming, integrations, performance and ongoing technical support.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How long does an eCommerce build take?",
    a: "A straightforward Shopify build on a customised theme is typically 6–10 weeks. A replatform with data migration and integrations runs 10–16. Custom functionality or B2B portals extend that further. The variable that moves timelines most is not development speed — it is how quickly content, product data and decisions come back from your side, which we scope explicitly at planning.",
  },
  {
    q: "What does eCommerce development cost?",
    a: (
      <>
        Project builds typically start around $15,000 for a well-specified Shopify store
        and run to $60,000+ for replatforms with custom functionality and integrations.
        Ongoing maintenance and development retainers run $1,500–$6,000/month. We scope
        from requirements rather than quoting a package.{" "}
        <Link href="/pricing/">Our pricing page</Link> explains the approach.
      </>
    ),
  },
  {
    q: "Which platform should we be on?",
    a: "For most D2C brands under roughly $20M, Shopify or Shopify Plus, because the ecosystem and hosting burden are solved problems. WooCommerce where content and WordPress integration genuinely matter. BigCommerce for complex B2B pricing. Adobe Commerce only where the catalog complexity truly demands it and you have budget for the maintenance. We will tell you if your current platform is fine — migrations are expensive and often unnecessary.",
  },
  {
    q: "Will a replatform cost us our search rankings?",
    a: "Not if it is planned properly. A full URL inventory, a mapped redirect for every URL that has earned a link or a ranking, preserved URL patterns where they carry equity, and a staged crawl-and-fix programme through the first eight weeks. On the Luxury Comforts migration we retained 94% of rankings. Migrations lose traffic when redirects are treated as a launch-day task rather than a planning-phase deliverable.",
  },
  {
    q: "Do you work with our existing developer or agency?",
    a: "Frequently. We can take a defined workstream, work alongside an in-house developer, or act as the escalation path for work beyond their specialism. What we ask for is clear ownership boundaries in writing, because shared codebases without them produce conflicts nobody wants to untangle at launch.",
  },
  {
    q: "What happens after launch?",
    a: "Either a maintenance retainer or a handover, and both are legitimate choices. A retainer covers monitoring, updates, small development and a named developer who knows the codebase. If you would rather take it in-house, we document the build and hand over cleanly — we will not hold your store hostage through undocumented custom code.",
  },
  {
    q: "Can you fix a store somebody else built?",
    a: "Yes, and about half our development work starts that way. The first step is an audit of the existing codebase to establish what is salvageable, because sometimes an honest answer is that a rebuild costs less than continuing to patch. We will tell you which one it is before you commit budget.",
  },
  {
    q: "Do you handle hosting and infrastructure?",
    a: "On Shopify and BigCommerce it is handled by the platform. On WooCommerce and Adobe Commerce we will specify and configure hosting, CDN and caching, and either manage it or work with your provider. We do not resell hosting, so the recommendation is based on what the store needs rather than what we margin on.",
  },
];

const heroStats = [
  { value: "1.6s", label: "Mobile LCP achieved", icon: "fa-solid fa-mobile-screen" },
  { value: "94%", label: "Rankings retained", icon: "fa-solid fa-magnifying-glass" },
  { value: "11 wk", label: "Migration delivered", icon: "fa-solid fa-truck-fast" },
  { value: "-38%", label: "Platform cost cut", icon: "fa-solid fa-diagram-project" },
];

const heroChecks = [
  "Performance budgeted from the first commit, not retrofitted after launch",
  "Migrations planned around redirects and rankings, not just data transfer",
  "SEO and CRO considered during build, because the same team owns them after",
];

const challenges = [
  {
    title: "Slow or outdated stores",
    body: "Apps stacked on apps and a theme three major versions behind. Every added feature makes the next one slower.",
    icon: "fa-solid fa-gauge-high",
  },
  {
    title: "Poor mobile experiences",
    body: "Most of the traffic, a fraction of the revenue, on a layout that was designed and signed off on a desktop monitor.",
    icon: "fa-solid fa-mobile-screen",
  },
  {
    title: "Limited platform functionality",
    body: "The business needs something the platform does not do natively, and the available app does 60% of it badly.",
    icon: "fa-solid fa-lock",
  },
  {
    title: "Difficult integrations",
    body: "An ERP, a 3PL and a POS that each expect a different data shape, joined by a spreadsheet somebody exports weekly.",
    icon: "fa-solid fa-plug-circle-xmark",
  },
  {
    title: "Disconnected systems",
    body: "Stock in one system, orders in another, customers in a third. No single source of truth, so every report disagrees.",
    icon: "fa-solid fa-diagram-project",
  },
  {
    title: "Checkout friction",
    body: "Extra steps, missing payment methods and a shipping calculator that reveals cost at the worst possible moment.",
    icon: "fa-solid fa-credit-card",
  },
  {
    title: "Scalability limitations",
    body: "A build that works at 500 orders a month and falls over at 5,000, because nothing was designed for the second number.",
    icon: "fa-solid fa-arrows-up-down-left-right",
  },
  {
    title: "Technical SEO problems",
    body: "Faceted URLs generating index bloat, broken canonicals and JavaScript rendering that hides content from crawlers.",
    icon: "fa-solid fa-magnifying-glass-minus",
  },
  {
    title: "Frequent bugs",
    body: "Releases that break something else each time, because there is no staging environment and no regression testing.",
    icon: "fa-solid fa-bug",
  },
  {
    title: "Difficult store maintenance",
    body: "Nobody left who understands the custom code, so every small change becomes a quote and a two-week wait.",
    icon: "fa-solid fa-screwdriver-wrench",
  },
  {
    title: "Legacy technology",
    body: "A stack chosen five years ago for reasons nobody documented, now expensive to host and impossible to hire for.",
    icon: "fa-solid fa-box-archive",
  },
  {
    title: "Platform limitations",
    body: "A genuine ceiling on what the current platform can do, reached long before anybody admitted it was the constraint.",
    icon: "fa-solid fa-ban",
  },
];

const services = [
  {
    num: "01",
    title: "eCommerce Website Development",
    body: "Custom, conversion-focused online stores built around how your customers actually buy. Hiring an eCommerce website developer by the hour gets you a build; this gets you a build the same team then has to market. Where the brief is the experience rather than the engineering, that is",
    link: { href: "/ecommerce-web-design/", label: "eCommerce web design" },
    icon: "fa-solid fa-store",
  },
  {
    num: "02",
    title: "Shopify Development",
    body: "Store builds, theme customization, apps and Shopify Plus functionality including Flow and Markets.",
    icon: "fa-brands fa-shopify",
  },
  {
    num: "03",
    title: "WooCommerce Development",
    body: "Flexible WordPress-based eCommerce, with the hosting and plugin discipline it needs to stay fast.",
    icon: "fa-brands fa-wordpress",
  },
  {
    num: "04",
    title: "Custom eCommerce Development",
    body: "Bespoke functionality where the platform and its app ecosystem genuinely cannot deliver it, including",
    link: { href: "/ecommerce-app-development/", label: "private platform apps and mobile apps" },
    icon: "fa-solid fa-code",
  },
  {
    num: "05",
    title: "Store Redesign & Replatforming",
    body: "Modernization and platform migrations with rankings, redirects and data integrity planned first.",
    icon: "fa-solid fa-arrows-rotate",
  },
  {
    num: "06",
    title: "eCommerce Integrations",
    body: "Connecting the storefront to ERP, CRM, 3PL, POS and the rest of the systems that run the business.",
    icon: "fa-solid fa-plug",
  },
  {
    num: "07",
    title: "Performance Optimization",
    body: "Core Web Vitals, front-end weight, app audit and the stability work that keeps it fast.",
    icon: "fa-solid fa-gauge-high",
  },
  {
    num: "08",
    title: "Maintenance & Technical Support",
    body: "Ongoing development, updates, monitoring and the troubleshooting that stops small issues compounding.",
    icon: "fa-solid fa-headset",
  },
];

const platformGroups = [
  {
    title: "eCommerce Platforms",
    items: ["Shopify & Shopify Plus", "WooCommerce", "BigCommerce", "Adobe Commerce / Magento"],
    icon: "fa-solid fa-store",
  },
  {
    title: "Front-End & Technology",
    items: ["WordPress", "React", "Next.js", "HTML / CSS / JavaScript"],
    icon: "fa-solid fa-laptop-code",
  },
  {
    title: "Business & Marketing Integrations",
    items: [
      "CRM",
      "ERP",
      "Email platforms",
      "Analytics",
      "Payment systems",
      "Shipping & fulfillment systems",
    ],
    icon: "fa-solid fa-plug",
  },
];

const scopeItems = [
  { label: "New eCommerce stores", icon: "fa-solid fa-store" },
  { label: "Custom storefronts", icon: "fa-solid fa-paintbrush" },
  { label: "Product & category experiences", icon: "fa-solid fa-box-open" },
  { label: "Landing pages", icon: "fa-solid fa-file-lines" },
  { label: "Subscription stores", icon: "fa-solid fa-arrows-rotate" },
  { label: "B2B eCommerce portals", icon: "fa-solid fa-building" },
  { label: "Multi-store experiences", icon: "fa-solid fa-layer-group" },
  { label: "Custom checkout experiences", icon: "fa-solid fa-credit-card" },
  { label: "Customer account areas", icon: "fa-solid fa-user-gear" },
  { label: "Custom features & functionality", icon: "fa-solid fa-puzzle-piece" },
];

const ecosystem = [
  {
    title: "Payments",
    body: "Gateways, wallets, BNPL and multi-currency settlement.",
    icon: "fa-solid fa-credit-card",
  },
  {
    title: "Inventory",
    body: "Stock sync across storefront, marketplaces and warehouse.",
    icon: "fa-solid fa-boxes-stacked",
  },
  {
    title: "CRM",
    body: "Customer records, service history and segmentation.",
    icon: "fa-solid fa-address-book",
  },
  {
    title: "ERP",
    body: "Orders, invoicing, purchasing and financial reconciliation.",
    icon: "fa-solid fa-building-columns",
  },
  {
    title: "Email / SMS",
    body: "Klaviyo, Omnisend and Attentive with full event data.",
    icon: "fa-solid fa-envelope",
  },
  {
    title: "Analytics",
    body: "GA4, server-side tracking and reporting warehouses.",
    icon: "fa-solid fa-chart-simple",
  },
  {
    title: "Shipping",
    body: "3PL, carrier rates, labels and tracking back to the customer.",
    icon: "fa-solid fa-truck-fast",
  },
  {
    title: "Marketplaces",
    body: "Amazon, Walmart, eBay and Etsy listing and order sync.",
    icon: "fa-solid fa-store",
  },
  {
    title: "Customer Support",
    body: "Helpdesk, live chat and returns portals with order context.",
    icon: "fa-solid fa-headset",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discover",
    body: "Business requirements, current technology and the systems already in place. What the store has to do, what it must not break, and who depends on it internally.",
  },
  {
    num: "02",
    title: "Plan",
    body: "Architecture, functionality scope and a project roadmap with sequencing. Approved before any code is written, so scope changes are decisions rather than surprises.",
  },
  {
    num: "03",
    title: "Design",
    body: "UX and UI for a conversion-focused storefront — templates, states and edge cases, designed mobile-first because that is where the traffic is.",
  },
  {
    num: "04",
    title: "Develop",
    body: "Storefront, features and integrations built on a staging environment, in reviewable increments rather than one reveal at the end.",
  },
  {
    num: "05",
    title: "Test",
    body: "Performance, device coverage, checkout, functionality and QA. Including the failure paths — declined payments, out-of-stock races, integration timeouts.",
  },
  {
    num: "06",
    title: "Launch",
    body: "Deployment, data migration and redirect mapping, with a rollback plan and someone watching for the first 48 hours.",
  },
  {
    num: "07",
    title: "Optimize & Support",
    body: "Maintenance, monitoring and continuous technical improvement, so the build keeps working as the business changes shape.",
  },
];

const needs = [
  {
    need: "Launch a New Store",
    solution: "eCommerce design & development",
    body: "A build scoped around your catalog, margin and fulfilment reality rather than a template demo. If you have been looking for an eCommerce web developer and finding freelancers who will build what you specify, the difference here is that we will argue with the specification first. Most brands at this stage are weighing one eCommerce developer against an agency, and the honest distinction is not skill but accountability after launch — eCommerce web developers hand over a build, while the team that has to market the store afterwards has to live with it.",
    icon: "fa-solid fa-rocket",
  },
  {
    need: "Improve an Existing Store",
    solution: "Redesign & optimization",
    body: "Incremental rebuilds of the templates carrying revenue, measured rather than replaced wholesale.",
    icon: "fa-solid fa-wand-magic-sparkles",
  },
  {
    need: "Change Platforms",
    solution: "Store migration / replatforming",
    body: "Full URL inventory, redirect map and staged crawl-and-fix so the traffic survives the move.",
    icon: "fa-solid fa-arrows-rotate",
  },
  {
    need: "Improve Site Speed",
    solution: "Performance optimization",
    body: "App audit, front-end weight, image pipeline and Core Web Vitals against a measured baseline.",
    icon: "fa-solid fa-gauge-high",
  },
  {
    need: "Add New Functionality",
    solution: "Custom development",
    body: "Built natively where the platform allows it, so it survives the next platform update.",
    icon: "fa-solid fa-puzzle-piece",
  },
  {
    need: "Connect Business Systems",
    solution: "API & third-party integrations",
    body: "ERP, CRM, 3PL and POS joined properly, with error handling for when one of them is down.",
    icon: "fa-solid fa-plug",
  },
  {
    need: "Scale the Business",
    solution: "Scalable architecture",
    body: "Designed for the order volume and catalog size you are heading toward, not the current one.",
    icon: "fa-solid fa-arrow-up-right-dots",
  },
  {
    need: "Maintain the Store",
    solution: "Technical support & maintenance",
    body: "Monitoring, updates and a named developer who already knows your codebase.",
    icon: "fa-solid fa-screwdriver-wrench",
  },
];

const foundations = [
  {
    title: "Performance",
    items: ["Page speed", "Core Web Vitals", "Front-end optimization"],
    icon: "fa-solid fa-gauge-high",
  },
  {
    title: "Reliability",
    items: ["Testing", "Error handling", "Stable releases"],
    icon: "fa-solid fa-shield-halved",
  },
  {
    title: "Security",
    items: ["Secure development practices", "Payment & data considerations", "Updates and maintenance"],
    icon: "fa-solid fa-lock",
  },
  {
    title: "Scalability",
    items: ["Growing catalogs", "Increased traffic", "New markets & channels", "Future integrations"],
    icon: "fa-solid fa-arrow-up-right-dots",
  },
];

const whyChoose = [
  {
    title: "eCommerce-Specific Expertise",
    body: "Variant logic, faceted navigation, feed generation and checkout constraints are our daily work, not something we look up when a ticket mentions them.",
    icon: "fa-solid fa-store",
  },
  {
    title: "Growth-Focused Development",
    body: "We build the store we then have to grow. That changes what gets prioritised — nobody here ships a beautiful build that cannot be marketed.",
    icon: "fa-solid fa-chart-line",
  },
  {
    title: "UX + Technology Thinking",
    body: "Design and engineering in the same conversation, so the interface that tests well is also the one that can actually be built and maintained.",
    icon: "fa-solid fa-wand-magic-sparkles",
  },
  {
    title: "Performance-First Approach",
    body: "A performance budget set before development starts and enforced at review, rather than a speed audit two months after launch.",
    icon: "fa-solid fa-gauge-high",
  },
  {
    title: "Scalable Architecture",
    body: "Built for the catalog and order volume you are heading toward. Rebuilding at 5,000 orders a month because it was scoped for 500 is an avoidable cost.",
    icon: "fa-solid fa-layer-group",
  },
  {
    title: "Integration Expertise",
    body: "ERP, CRM, 3PL, POS and marketplace connections, including the error handling for the days one of them is unavailable.",
    icon: "fa-solid fa-plug",
  },
  {
    title: "SEO & CRO Awareness",
    body: "URL structure, crawlability, schema and conversion patterns are decided during the build, by the team that owns those metrics afterwards.",
    icon: "fa-solid fa-magnifying-glass-chart",
  },
  {
    title: "Ongoing Technical Support",
    body: "A named developer who already knows your codebase, rather than a support queue that starts from scratch each time.",
    icon: "fa-solid fa-headset",
  },
];

type Project = {
  name: string;
  nameHref?: string;
  sub: string;
  requirement: string;
  technology: string;
  built: string;
  metrics: { value: string; label: string }[];
  desktop: { src: string; alt: string; width: number; height: number };
  mobile: { src: string; alt: string; width: number; height: number };
};

const projects: Project[] = [
  {
    name: "Luxury Comforts",
    sub: "Magento to Shopify Plus replatform",
    requirement:
      "A 2,400-SKU furniture catalog on Adobe Commerce with rising hosting costs, an eighteen-month development backlog and a configurator unusable below 768px.",
    technology: "Shopify Plus, custom configurator app, Next.js content layer, ERP and 3PL integration",
    built:
      "Full migration with a mapped redirect for every ranking URL, the product configurator rebuilt as a mobile-native flow, and finance messaging plus delivery estimates added to the buy box.",
    metrics: [
      { value: "-38%", label: "Platform cost" },
      { value: "94%", label: "Rankings retained" },
      { value: "+61%", label: "Mobile revenue" },
      { value: "11 wk", label: "Delivery time" },
    ],
    desktop: {
      src: "/images/ecommerce-development-luxury-comforts-desktop.webp",
      alt: "Desktop monitor showing an elegant modern furniture eCommerce storefront",
      width: 1920,
      height: 1280,
    },
    mobile: {
      src: "/images/ecommerce-development-luxury-comforts-mobile.webp",
      alt: "Smartphone showing a furniture product configurator with fabric colour options",
      width: 1920,
      height: 1280,
    },
  },
  {
    name: "Kitchenary",
    nameHref: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "Performance rebuild & template overhaul",
    requirement:
      "A Shopify theme carrying fourteen apps, a 4.1 second mobile LCP and category templates showing four products above the fold on a phone.",
    technology: "Shopify, custom theme fork, image pipeline rework, app consolidation",
    built:
      "App audit removing six redundant apps, category and product templates rebuilt mobile-first, image delivery reworked, and render-blocking scripts deferred or eliminated.",
    metrics: [
      { value: "1.6s", label: "Mobile LCP" },
      { value: "+52%", label: "Conversion rate" },
      { value: "-61%", label: "Page weight" },
      { value: "6", label: "Apps removed" },
    ],
    desktop: {
      src: "/images/ecommerce-development-kitchenary-desktop.webp",
      alt: "Laptop on a kitchen counter showing a bright cookware eCommerce store",
      width: 1920,
      height: 1280,
    },
    mobile: {
      src: "/images/ecommerce-development-kitchenary-mobile.webp",
      alt: "Smartphone showing a fast mobile kitchenware product page",
      width: 1920,
      height: 1280,
    },
  },
  {
    name: "Northline Supply",
    sub: "B2B portal & net-terms checkout",
    requirement:
      "A B2B distributor taking trade orders by email and phone, with customer-specific pricing held in an ERP that the storefront could not see.",
    technology: "BigCommerce, custom B2B portal, ERP integration, net-terms checkout",
    built:
      "A customer account area exposing contract pricing from the ERP in real time, quote-to-order workflow, net-terms checkout with credit limit checks, and reorder from order history.",
    metrics: [
      { value: "+73%", label: "B2B orders" },
      { value: "-64%", label: "Order admin time" },
      { value: "2.1x", label: "Reorder rate" },
      { value: "9 wk", label: "Delivery time" },
    ],
    desktop: {
      src: "/images/ecommerce-development-northline-desktop.webp",
      alt: "Desktop monitor in a warehouse office showing a B2B wholesale supply eCommerce portal",
      width: 1920,
      height: 1280,
    },
    mobile: {
      src: "/images/ecommerce-development-northline-mobile.webp",
      alt: "Laptop at a warehouse desk showing a B2B order history and reorder page",
      width: 1920,
      height: 1280,
    },
  },
];

export default function EcommerceDevelopmentPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ed-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-code">Development &amp; Technology</Pill>
              <h1>eCommerce Development That Holds Up After Launch</h1>
              <p className="lead">
                Shopify, WooCommerce and custom builds designed around conversion and speed,
                integrated with the systems that actually run your business. Built by people who
                then have to market the store they shipped.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  technical audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ed-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-development-hero.webp"
                  alt="Developer editing code on a laptop screen"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ed-hero-stats">
                {heroStats.map((s) => (
                  <div className="ed-hero-stat" key={s.label}>
                    <span className="ed-hero-stat-icon">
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

      {/* 2. The eCommerce technology challenge */}
      <section className="section ed-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>
            The Problem
          </Pill>
          <h2>The eCommerce technology challenge</h2>
          <p className="lead">
            Twelve things that turn a store into a constraint. The audit usually finds the real
            bottleneck is one or two of them, and the rest are symptoms.
          </p>
          <div className="ed-grid-problem">
            {challenges.map((c) => (
              <article className="ed-card ed-iconbox-card" key={c.title}>
                <span className="ed-icon-tile ed-tile-orange">
                  <i className={c.icon} aria-hidden="true" />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our eCommerce development services */}
      <section className="section section-soft ed-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>
            What We Do
          </Pill>
          <h2>Our eCommerce development services</h2>
          <p className="lead">
            Eight services covering build, migration, integration and maintenance. Each will get
            its own detail page as we publish them. Scope the eCommerce development services you
            need from the audit, not from a package list.
          </p>
          <div className="ed-grid-services">
            {services.map((s) => (
              <article className="ed-card ed-service-card" key={s.num}>
                <p className="ed-svc-num">{s.num}</p>
                <div className="ed-svc-title-row">
                  <span className="ed-icon-tile-sm ed-tile-blue">
                    <i className={s.icon} aria-hidden="true" />
                  </span>
                  <h3>{s.title}</h3>
                </div>
                <p>
                  {s.body}
                  {s.link ? (
                    <>
                      {" "}
                      <Link href={s.link.href}>{s.link.label}</Link> .
                    </>
                  ) : null}
                </p>
              </article>
            ))}
          </div>
          <p className="ed-close">
            Development sits underneath everything else — it is what makes{" "}
            <Link href="/ecommerce-seo/">SEO</Link> ,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">retention</Link> possible, and it is
            included in a full <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            engagement. Mobile and progressive web apps are scoped separately under{" "}
            <Link href="/ecommerce-app-development/">eCommerce app development</Link> .
          </p>
        </div>
      </section>

      {/* 4. Platforms & technologies we work with */}
      <section className="section ed-page">
        <div className="container">
          <Pill icon="fa-solid fa-screwdriver-wrench" center>
            Stack
          </Pill>
          <h2>Platforms &amp; technologies we work with</h2>
          <p className="lead">
            We recommend the platform that fits the business, not the one we would rather build
            on.
          </p>
          <div className="ed-grid-stack">
            {platformGroups.map((g) => (
              <article className="ed-card ed-group-card" key={g.title}>
                <div className="ed-group-title-row">
                  <span className="ed-icon-tile-sm ed-tile-blue">
                    <i className={g.icon} aria-hidden="true" />
                  </span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. What our eCommerce web development covers */}
      <section className="section section-soft ed-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>
            Scope
          </Pill>
          <h2>What our eCommerce web development covers</h2>
          <p className="lead">
            Ten things we ship regularly. If what you need is not on the list, it is worth a
            conversation rather than an assumption — most eCommerce website development work turns
            out to be two of these ten, not all of them. The question of how to build an
            eCommerce website is almost always really a question about which two.
          </p>
          <div className="ed-grid-scope">
            {scopeItems.map((item) => (
              <article className="ed-card ed-scope-item" key={item.label}>
                <span className="ed-icon-tile-md ed-tile-blue">
                  <i className={item.icon} aria-hidden="true" />
                </span>
                <h3>{item.label}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Integrations & eCommerce technology ecosystem */}
      <section className="section ed-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>
            Ecosystem
          </Pill>
          <h2>Integrations &amp; eCommerce technology ecosystem</h2>
          <p className="lead">
            The storefront sits at the centre. Everything below connects to it, and every
            connection is a place where data can silently stop matching.
          </p>
          <div className="ed-eco-hub">
            <span className="ed-eco-hub-icon">
              <i className="fa-solid fa-store" aria-hidden="true" />
            </span>
            <h3>Your Storefront</h3>
            <p>Connected to the nine systems below</p>
          </div>
          <div className="ed-grid-eco">
            {ecosystem.map((e) => (
              <article className="ed-card ed-eco-card" key={e.title}>
                <div className="ed-eco-title-row">
                  <span className="ed-icon-tile-sm ed-tile-blue">
                    <i className={e.icon} aria-hidden="true" />
                  </span>
                  <h3>{e.title}</h3>
                </div>
                <p>{e.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Our eCommerce development process */}
      <section className="section section-soft ed-page">
        <div className="container">
          <Pill icon="fa-solid fa-compass" center>
            The Process
          </Pill>
          <h2>Our eCommerce development process</h2>
          <p className="lead">
            Seven stages. The last one is not an afterthought — it is where most of the value of
            a good build is either kept or lost.
          </p>
          <div className="ed-grid-process-4">
            {processSteps.slice(0, 4).map((s) => (
              <article className="ed-card ed-step-card" key={s.num}>
                <p className="ed-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <div className="ed-grid-process-3">
            {processSteps.slice(4).map((s) => (
              <article className="ed-card ed-step-card" key={s.num}>
                <p className="ed-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Development by business need */}
      <section className="section ed-page">
        <div className="container">
          <Pill icon="fa-solid fa-map-location-dot" center>
            By Need
          </Pill>
          <h2>Development by business need</h2>
          <p className="lead">Eight needs and the solution each one calls for.</p>
          <div className="ed-needs">
            {needs.map((n) => (
              <article className="ed-card ed-need" key={n.need}>
                <div className="ed-need-side">
                  <span className="ed-icon-tile-sm ed-tile-blue">
                    <i className={n.icon} aria-hidden="true" />
                  </span>
                  <h3>{n.need}</h3>
                </div>
                <div className="ed-need-body">
                  <h4>{n.solution}</h4>
                  <p>{n.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Performance, security & scalability */}
      <section className="section section-soft ed-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>
            Foundations
          </Pill>
          <h2>Performance, security &amp; scalability</h2>
          <p className="lead">
            Four non-negotiables. They are cheap to build in and expensive to add later, which is
            why they are in scope by default on every eCommerce web development project we take.
          </p>
          <div className="ed-grid-foundations">
            {foundations.map((f) => (
              <article className="ed-card ed-group-card ed-found-card" key={f.title}>
                <div className="ed-group-title-row">
                  <span className="ed-icon-tile-sm ed-tile-blue">
                    <i className={f.icon} aria-hidden="true" />
                  </span>
                  <h3>{f.title}</h3>
                </div>
                <ul className="check-list check-list-blue">
                  {f.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Why choose our eCommerce development company */}
      <section className="section ed-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>
            Why Us
          </Pill>
          <h2>Why choose our eCommerce development company</h2>
          <p className="lead">
            Eight things that separate an eCommerce build from a general web project, and what to
            ask any eCommerce development company before the statement of work is signed.
          </p>
          <div className="ed-grid-whyus">
            {whyChoose.map((w) => (
              <article className="ed-card ed-iconbox-card" key={w.title}>
                <span className="ed-icon-tile ed-tile-blue">
                  <i className={w.icon} aria-hidden="true" />
                </span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Development projects */}
      <section className="section section-soft ed-page">
        <div className="container">
          <Pill icon="fa-solid fa-cubes-stacked" center>
            Proof
          </Pill>
          <h2>Development projects</h2>
          <p className="lead">
            Three builds: requirement, technology, what we built and the business outcome.
          </p>
          <div className="ed-grid-proof">
            {projects.map((p) => (
              <article className="ed-card ed-proof-card" key={p.name}>
                <div className="ed-imgpair">
                  <figure className="ed-proof-figure">
                    <Image
                      src={p.desktop.src}
                      alt={p.desktop.alt}
                      width={p.desktop.width}
                      height={p.desktop.height}
                    />
                    <figcaption>Desktop storefront</figcaption>
                  </figure>
                  <figure className="ed-proof-figure">
                    <Image
                      src={p.mobile.src}
                      alt={p.mobile.alt}
                      width={p.mobile.width}
                      height={p.mobile.height}
                    />
                    <figcaption>Mobile / feature detail</figcaption>
                  </figure>
                </div>
                <h6 className="ed-proof-label">Client / Project</h6>
                <h3>
                  {p.nameHref ? <Link href={p.nameHref}>{p.name}</Link> : p.name}
                </h3>
                <p className="ed-proof-sub">{p.sub}</p>
                <h6 className="ed-proof-label">Requirement</h6>
                <p>{p.requirement}</p>
                <h6 className="ed-proof-label">Technology</h6>
                <p>{p.technology}</p>
                <h6 className="ed-proof-label">What we built</h6>
                <p>{p.built}</p>
                <h6 className="ed-proof-label">Business outcome</h6>
                <div className="ed-metric-grid">
                  {p.metrics.map((m) => (
                    <div className="ed-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
                <div className="btn-row">
                  <Link className="btn btn-white" href="/case-studies/">
                    Read case study{" "}
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ed-proof-links">
            <Link className="btn" href="/case-studies/">
              See all case studies{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link className="btn btn-white" href="/portfolio/">
              Browse the portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* 12. eCommerce development FAQs */}
      <section className="section ed-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>
            FAQs
          </Pill>
          <h2>eCommerce development FAQs</h2>
          <p className="lead">
            Eight questions that come up before most builds. More on{" "}
            <Link href="/faqs/">our full FAQ page</Link> .
          </p>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 13. Final CTA */}
      <section className="section final-cta final-cta-blue ed-page ed-cta">
        <div className="container">
          <h2>Find out whether your store is the constraint</h2>
          <p className="lead">
            Book a technical audit. We will review your build, performance, integrations and
            technical SEO, and tell you what is worth fixing and what is worth replacing —
            whether or not you hire us.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a technical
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
