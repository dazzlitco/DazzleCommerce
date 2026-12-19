import type { Metadata } from "next";
import { Pill } from "@/components/Pill";
import PlatformLogo, { type PlatformLogoKey } from "@/components/PlatformLogo";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";

export const metadata: Metadata = {
  title: "eCommerce Management & Marketing Services | Dazzle Commerce",
  description:
    "Full-service eCommerce services: store management, SEO, PPC, marketplace management, CRO, retention, development and creative. Book a free strategy call.",
  alternates: { canonical: "https://dazzlecommerce.com/services/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/services/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Management & Marketing Services | Dazzle Commerce",
    description:
      "Full-service eCommerce services: store management, SEO, PPC, marketplace management, CRO, retention, development and creative. Book a free strategy call.",
    images: [
      {
        url: "/images/services-why-choose.webp",
        width: 900,
        height: 641,
        alt: "Analytics dashboard showing eCommerce revenue, conversion rate and channel performance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Management & Marketing Services | Dazzle Commerce",
    description:
      "Full-service eCommerce services: store management, SEO, PPC, marketplace management, CRO, retention, development and creative. Book a free strategy call.",
  },
};

const faqs: Faq[] = [
  {
    q: "Can we start with a single service instead of a full service eCommerce agency engagement?",
    a: "Yes, and often you should. Roughly half of new clients start with one channel — usually eCommerce SEO, Amazon management or paid media — and expand once the first workstream is producing. We will tell you on the audit which single service has the highest expected return.",
  },
  {
    q: "Do you handle both storefront and marketplace under one contract?",
    a: "That is the normal setup. A single strategy covers Shopify or WooCommerce alongside Amazon, Walmart, eBay and Etsy, so pricing, inventory, creative and promotional calendars stay aligned instead of competing.",
  },
  {
    q: "Who actually does the work?",
    a: "An in-house pod: a senior strategist who owns the account, plus specialists for each discipline. We do not resell to white-label vendors. You will meet the people doing the work during onboarding.",
  },
  {
    q: "How do you report on performance?",
    a: "A live dashboard you can open any time, a written weekly summary, and a monthly business review covering revenue, contribution margin, blended CAC, channel mix and what we are changing next month.",
  },
  {
    q: "What is the minimum engagement length?",
    a: "Ninety days, because nothing meaningful can be judged faster than that. After the initial period the agreement is month-to-month with 30 days’ notice.",
  },
  {
    q: "Do you offer eCommerce consulting without ongoing management?",
    a: "Yes. Fixed-scope consulting engagements cover channel strategy, replatforming decisions, in-house team structure and due diligence.",
  },
];

const management = [
  {
    title: "Product Listing & Catalog Management",
    body: "Listing creation, bulk enrichment, variant logic, attribute mapping and taxonomy clean-up across every storefront and marketplace you sell on.",
    icon: "fa-solid fa-box",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "eCommerce Operations Management",
    body: "Order routing, returns and RMA workflows, inventory sync across channels, supplier feeds and fulfilment exception handling.",
    icon: "fa-solid fa-gear",
    tint: { background: "#ede9fe", color: "#7c3aed" },
  },
  {
    title: "Dedicated Account Management",
    body: "A named senior manager plus a specialist pod. Weekly stand-ups, a shared board you can see, and one person who owns your number.",
    icon: "fa-solid fa-user-group",
    tint: { background: "#dcfce7", color: "#16a34a" },
  },
  {
    title: "Marketplace Account Health",
    body: "Buy Box monitoring, policy compliance, suppressed-listing recovery, case management and performance-metric defence.",
    icon: "fa-solid fa-globe",
    tint: { background: "#ffedd5", color: "#ea580c" },
  },
  {
    title: "eCommerce Support & Virtual Assistance",
    body: "Trained eCommerce virtual assistant services for customer service, data entry, listing uploads and daily store admin.",
    icon: "fa-solid fa-headphones",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "Reporting & Business Intelligence",
    body: "A single dashboard covering revenue, contribution margin, blended CAC, channel mix and inventory velocity.",
    icon: "fa-solid fa-chart-column",
    tint: { background: "#ede9fe", color: "#7c3aed" },
  },
];

const marketing = [
  {
    title: "eCommerce SEO",
    body: "Technical SEO, collection and product page optimization, internal linking at catalog scale, schema and content that targets commercial intent.",
    icon: "fa-solid fa-magnifying-glass",
    tint: { background: "#dcfce7", color: "#16a34a" },
  },
  {
    title: "PPC & Google Shopping Management",
    body: "Google Ads, Performance Max, Shopping feed optimization and margin-tiered campaign structures. We bid to contribution margin.",
    icon: "fa-solid fa-bullseye",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "Marketplace Advertising",
    body: "Amazon PPC, Walmart Connect and eBay Promoted Listings, managed to TACoS and true profitability rather than raw ad sales.",
    icon: "fa-solid fa-bolt",
    tint: { background: "#ffedd5", color: "#ea580c" },
  },
  {
    title: "Paid Social & Performance Marketing",
    body: "Meta, TikTok and Pinterest built around a creative testing engine. New concepts weekly, winners scaled, fatigue caught early.",
    icon: "fa-solid fa-thumbs-up",
    tint: { background: "#ede9fe", color: "#7c3aed" },
  },
  {
    title: "Email, SMS & Retention Marketing",
    body: "Klaviyo and Attentive lifecycle programmes: welcome, browse and cart abandonment, post-purchase, winback and VIP.",
    icon: "fa-solid fa-envelope",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "Conversion Rate Optimization",
    body: "Heuristic audit, session analysis, hypothesis backlog, then A/B tests on product pages, cart and checkout. Every test documented.",
    icon: "fa-solid fa-arrow-trend-up",
    tint: { background: "#dcfce7", color: "#16a34a" },
  },
];

const development = [
  {
    title: "Shopify & Shopify Plus Development",
    body: "Theme development, Online Store 2.0 sections, headless builds, checkout extensibility and custom app work.",
    icon: "fa-solid fa-cart-shopping",
    tint: { background: "#dcfce7", color: "#16a34a" },
  },
  {
    title: "WooCommerce Development",
    body: "WordPress-native storefronts, custom plugins, high-volume catalog handling and hosting architecture that survives a Black Friday spike.",
    icon: "fa-solid fa-layer-group",
    tint: { background: "#ede9fe", color: "#7c3aed" },
  },
  {
    title: "Replatforming & Migrations",
    body: "Magento, BigCommerce and legacy builds moved to Shopify or WooCommerce with URL mapping and redirect strategy planned first.",
    icon: "fa-solid fa-arrows-rotate",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "Performance & Core Web Vitals",
    body: "LCP, CLS and INP remediation, image and script strategy, caching and CDN tuning. Speed is a conversion lever and a ranking factor.",
    icon: "fa-solid fa-bolt",
    tint: { background: "#ffedd5", color: "#ea580c" },
  },
  {
    title: "Integrations & Automation",
    body: "ERP, PIM, 3PL, subscription and CRM integrations, plus middleware that removes the spreadsheets your team has quietly built a business on.",
    icon: "fa-solid fa-code",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "Analytics & Tracking Architecture",
    body: "GA4, server-side tagging, consent mode, marketplace attribution and a data layer that reconciles with your finance numbers.",
    icon: "fa-solid fa-eye",
    tint: { background: "#ede9fe", color: "#7c3aed" },
  },
  {
    title: "Mobile & Progressive Web Apps",
    body: "Cross-platform shopping apps, installable progressive web apps and private platform apps — scoped only where purchase frequency justifies one.",
    link: { href: "/ecommerce-app-development/", label: "See eCommerce app development" },
    icon: "fa-solid fa-mobile-screen",
    tint: { background: "#ccfbf1", color: "#0d9488" },
  },
  {
    title: "Web Design & UX",
    body: "UX research, information architecture, wireframes, accessible templates and a design system handed over as components.",
    link: { href: "/ecommerce-web-design/", label: "See eCommerce web design" },
    icon: "fa-solid fa-palette",
    tint: { background: "#e0e7ff", color: "#111827" },
  },
];

const creative = [
  {
    title: "Product Photography & Video",
    body: "Studio, lifestyle and UGC-style production built for the exact aspect ratios each channel rewards.",
    icon: "fa-solid fa-palette",
    tint: { background: "#ffedd5", color: "#ea580c" },
  },
  {
    title: "Conversion Copywriting",
    body: "Product detail pages, collection copy, ad angles and email sequences written to be tested, not admired.",
    icon: "fa-solid fa-file-lines",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "A+ Content & Brand Stores",
    body: "Amazon A+ / Enhanced Brand Content, Brand Stores and Walmart rich media that lift conversion and defend your listing.",
    icon: "fa-solid fa-award",
    tint: { background: "#ede9fe", color: "#7c3aed" },
  },
  {
    title: "Landing Pages & Creative Testing",
    body: "Campaign landing pages and a running creative test calendar so paid media never starves for new angles.",
    icon: "fa-solid fa-wand-magic-sparkles",
    tint: { background: "#dcfce7", color: "#16a34a" },
  },
];

const processSteps = [
  {
    num: "01",
    title: "Audit & Discovery",
    body: "A full technical, commercial and channel audit scored by revenue impact. You get the scorecard whether or not we work together.",
  },
  {
    num: "02",
    title: "Strategy & Roadmap",
    body: "A costed 90-day plan with forecast, channel budgets, named owners and the metrics each workstream is accountable to.",
  },
  {
    num: "03",
    title: "Build & Launch",
    body: "Two-week sprints. Listings, campaigns, flows, pages and tracking ship with QA and measurement attached from the start.",
  },
  {
    num: "04",
    title: "Optimize & Scale",
    body: "Weekly tests, monthly business reviews, quarterly replanning. Budget follows evidence.",
  },
];

const platforms: { name: string; note: string; key: PlatformLogoKey }[] = [
  { name: "Shopify", note: "Plus & standard", key: "shopify" },
  { name: "Amazon", note: "Seller & Vendor", key: "amazon" },
  { name: "WooCommerce", note: "WordPress", key: "woocommerce" },
  { name: "Walmart", note: "Marketplace", key: "walmart" },
  { name: "eBay", note: "Stores & listings", key: "ebay" },
  { name: "Etsy", note: "Handmade & craft", key: "etsy" },
];

const platformDetails: { title: string; body: string; key: PlatformLogoKey }[] = [
  {
    title: "Shopify & Shopify Plus",
    body: "Shopify agency services spanning store management, Shopify SEO, Shopify PPC, conversion optimization and custom Shopify development — from first launch to Plus-scale operations.",
    key: "shopify",
  },
  {
    title: "Amazon Seller & Vendor",
    body: "Amazon marketplace management covering listing optimization, Amazon SEO, Amazon PPC management, brand registry, A+ content and account health defense.",
    key: "amazon",
  },
  {
    title: "WooCommerce & WordPress",
    body: "WooCommerce development agency work: custom builds, plugin engineering, large-catalog performance and WooCommerce SEO services for content-led brands.",
    key: "woocommerce",
  },
  {
    title: "Walmart Marketplace",
    body: "Walmart agency services spanning store management, Walmart SEO, Walmart PPC, conversion optimization and custom Walmart consultation — from first launch to Plus-scale operations.",
    key: "walmart",
  },
  {
    title: "eBay Stores & Listings",
    body: "eBay marketplace management covering listing optimization, eBay SEO, eBay PPC management, brand registry, A+ content and account health defense.",
    key: "ebay",
  },
  {
    title: "Etsy Handmade & Crafts",
    body: "Etsy agency work: custom products ideas, handmade inventry production, large-catalog performance and Etsy SEO services for content-led brands.",
    key: "etsy",
  },
];

const specialist = [
  {
    title: "Shopify SEO Agency",
    href: "/shopify-seo-agency/",
    group: "shopify",
    body: "Collection and product SEO, technical fixes, schema and content for stores that want organic revenue, not just rankings.",
    icon: "fa-solid fa-magnifying-glass-chart",
    tint: { background: "#dcfce7", color: "#16a34a" },
  },
  {
    title: "Shopify Development Services",
    href: "/shopify-development-services/",
    group: "shopify",
    body: "Themes, store builds, migrations, speed and integrations, from developers who also have to run growth on what they ship.",
    icon: "fa-solid fa-code",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "Shopify Plus Agency",
    href: "/shopify-plus-agency/",
    group: "shopify",
    body: "Plus development, checkout, B2B, international stores and migrations, with an honest view on fit and scope before you commit.",
    icon: "fa-solid fa-store",
    tint: { background: "#ede9fe", color: "#7c3aed" },
  },
  {
    title: "Amazon SEO Services",
    href: "/amazon-seo-services/",
    group: "amazon",
    body: "Keyword research, listing copywriting, backend terms, A+ Content and storefronts, run by the team that manages the whole account.",
    icon: "fa-solid fa-magnifying-glass",
    tint: { background: "#ffedd5", color: "#ea580c" },
  },
  {
    title: "Amazon PPC Agency",
    href: "/amazon-ppc-agency/",
    group: "amazon",
    body: "Sponsored Products, Brands and Display structured, pruned and reported against margin rather than ACoS in isolation.",
    icon: "fa-solid fa-rectangle-ad",
    tint: { background: "#ffedd5", color: "#ea580c" },
  },
  {
    title: "Amazon Listing Optimization",
    href: "/amazon-listing-optimization/",
    group: "amazon",
    body: "Titles, images, bullets, A+ Content and backend keywords built to earn the click first, then convert it.",
    icon: "fa-solid fa-list-check",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "Amazon Virtual Assistant",
    href: "/amazon-virtual-assistant/",
    group: "amazon",
    body: "Seller Central operations, listings, cases, inventory support and reporting, run by a managed team rather than a lone freelancer.",
    icon: "fa-solid fa-headset",
    tint: { background: "#dcfce7", color: "#16a34a" },
  },
  {
    title: "Google Shopping Agency",
    href: "/google-shopping-agency/",
    group: "marketplace",
    body: "Feed quality, Merchant Center, Performance Max and Shopping campaigns, managed around margin rather than clicks.",
    icon: "fa-solid fa-cart-shopping",
    tint: { background: "#ede9fe", color: "#7c3aed" },
  },
  {
    title: "Amazon Advertising Agency",
    href: "/amazon-advertising-agency/",
    group: "amazon",
    body: "Sponsored Ads, Stores, video and DSP planned as one funnel, judged on total sales and margin.",
    icon: "fa-solid fa-bullhorn",
    tint: { background: "#ffedd5", color: "#ea580c" },
  },
  {
    title: "Amazon Account Management",
    href: "/amazon-account-management/",
    group: "amazon",
    body: "Catalog, inventory, account health, advertising and reporting — one team accountable for Seller Central.",
    icon: "fa-solid fa-briefcase",
    tint: { background: "#dcfce7", color: "#16a34a" },
  },
  {
    title: "Amazon Brand Registry",
    href: "/amazon-brand-registry/",
    group: "amazon",
    body: "Trademark prerequisites, enrolment steps, rejections and protecting your listings once you are in.",
    icon: "fa-solid fa-trademark",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "Amazon FBA Consulting",
    href: "/amazon-fba-consulting/",
    group: "amazon",
    body: "Fees, inventory, shipments and margin — practical FBA advice before storage and returns eat the profit.",
    icon: "fa-solid fa-boxes-stacked",
    tint: { background: "#ede9fe", color: "#7c3aed" },
  },
  {
    title: "Amazon DSP Agency",
    href: "/amazon-dsp-agency/",
    group: "amazon",
    body: "Programmatic display and video on and off Amazon, candid about eligibility and minimums.",
    icon: "fa-solid fa-tv",
    tint: { background: "#ffedd5", color: "#ea580c" },
  },
  {
    title: "Amazon Product Photography",
    href: "/amazon-product-photography/",
    group: "amazon",
    body: "Compliant main images, infographics, lifestyle and scale shots built for the detail page.",
    icon: "fa-solid fa-camera",
    tint: { background: "#dcfce7", color: "#16a34a" },
  },
  {
    title: "Shopify Web Design Agency",
    href: "/shopify-web-design-agency/",
    group: "shopify",
    body: "UX, theme design, product and collection templates for stores that need to look credible and sell.",
    icon: "fa-solid fa-pen-ruler",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "Shopify Migration Services",
    href: "/shopify-migration-services/",
    group: "shopify",
    body: "Replatforming that protects your data, SEO and customers — Magento, WooCommerce, BigCommerce and more.",
    icon: "fa-solid fa-arrow-right-arrow-left",
    tint: { background: "#ede9fe", color: "#7c3aed" },
  },
  {
    title: "Magento to Shopify Migration",
    href: "/magento-to-shopify-migration/",
    group: "shopify",
    body: "Catalog, customers, redirects and B2B handled for Adobe Commerce stores, with honest trade-offs.",
    icon: "fa-solid fa-right-left",
    tint: { background: "#ffedd5", color: "#ea580c" },
  },
  {
    title: "WooCommerce to Shopify Migration",
    href: "/woocommerce-to-shopify-migration/",
    group: "shopify",
    body: "End the plugin and hosting headaches while protecting products, blog traffic and customers.",
    icon: "fa-solid fa-arrows-rotate",
    tint: { background: "#dcfce7", color: "#16a34a" },
  },
  {
    title: "Shopify Marketing Agency",
    href: "/shopify-marketing-agency/",
    group: "shopify",
    body: "Paid, SEO, email and CRO as one plan, judged on profitable revenue rather than channel screenshots.",
    icon: "fa-solid fa-chart-line",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "Klaviyo Agency",
    href: "/klaviyo-agency/",
    group: "marketplace",
    body: "Flows, campaigns, segmentation and SMS run for profitable retention, not discount blasts.",
    icon: "fa-solid fa-envelope-open-text",
    tint: { background: "#ede9fe", color: "#7c3aed" },
  },
  {
    title: "eCommerce Virtual Assistant",
    href: "/ecommerce-virtual-assistant/",
    group: "marketplace",
    body: "A managed virtual assistant for listings, orders, customer messages and catalog upkeep.",
    icon: "fa-solid fa-user-gear",
    tint: { background: "#ffedd5", color: "#ea580c" },
  },
  {
    title: "Marketplace SEO",
    href: "/marketplace-seo/",
    group: "marketplace",
    body: "Keyword research, listing optimisation and conversion work tuned to each marketplace search engine.",
    icon: "fa-solid fa-magnifying-glass-chart",
    tint: { background: "#dcfce7", color: "#16a34a" },
  },
  {
    title: "Etsy SEO Services",
    href: "/etsy-seo-services/",
    group: "marketplace",
    body: "Keyword research, titles, tags, attributes and photos optimised for Etsy search, reported monthly.",
    icon: "fa-solid fa-shop",
    tint: { background: "#dbeafe", color: "#0B5BF4" },
  },
  {
    title: "Walmart Marketplace SEO",
    href: "/walmart-marketplace-seo/",
    group: "marketplace",
    body: "Listing quality, attributes, keywords and delivery signals optimised for Walmart search.",
    icon: "fa-solid fa-cart-shopping",
    tint: { background: "#ede9fe", color: "#7c3aed" },
  },
  {
    title: "eBay Listing Services",
    href: "/ebay-listing-services/",
    group: "marketplace",
    body: "Titles, item specifics, photos and seller standards improved so listings surface in eBay search.",
    icon: "fa-solid fa-tags",
    tint: { background: "#ffedd5", color: "#ea580c" },
  },
];

const specialistGroups = [
  { id: "amazon", title: "Amazon" },
  { id: "shopify", title: "Shopify" },
  { id: "marketplace", title: "Marketplaces, feeds & retention" },
];

const whyChoose = [
  "Senior strategist ownership from first call through to renewal",
  "Contribution margin reported next to ROAS on every dashboard",
  "One accountable team across search, paid, marketplace, email, CRO and development",
  "Certified partners: Shopify, Google Ads, Meta, Amazon Ads and Klaviyo",
  "Month-to-month after the initial 90 days — no hostage clauses",
  "Everything we build, from tracking to templates, remains yours if you leave",
];

export default function ServicesPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero">
        <div className="container center">
          <h1>eCommerce Services That Move Revenue, Not Just Metrics</h1>
          <p className="lead center">
            Management, marketing, development and creative under one roof — delivered by
            one senior team accountable to a single number. Our eCommerce services run from
            catalogue and order operations through to paid media, and the eCommerce agency
            services listed below can be taken individually or as one programme. Engagements
            run either ongoing or, where you only need the thinking, as an eCommerce
            consulting agency arrangement scoped to a single decision.
          </p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link className="btn" href="/book-a-strategy-call/">
              Get Free Strategy Call
            </Link>
            <Link className="btn btn-outline" href="/contact/">
              Talk to a Specialist
            </Link>
          </div>
        </div>
      </section>

      {/* 2. eCommerce Management Services */}
      <section className="section" id="management">
        <div className="container">
          <Pill icon="fa-solid fa-box" center>eCommerce Management Services</Pill>
          <h2 className="center">Run the store properly, then grow it</h2>
          <p className="lead center">
            The operational layer most agencies will not touch. Clean data, healthy accounts
            and reliable fulfilment are what make marketing spend work at all.
          </p>
          <div className="card-grid">
            {management.map((s) => (
              <article className="card" key={s.title}>
                <span className="card-icon" style={s.tint}>
                  <i className={s.icon} aria-hidden="true" />
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. eCommerce Marketing Services */}
      <section className="section section-soft" id="marketing">
        <div className="container">
          <Pill icon="fa-solid fa-arrow-trend-up" center>eCommerce Marketing Services</Pill>
          <h2 className="center">Demand capture and demand creation, measured honestly</h2>
          <p className="lead center">
            Six disciplines, one budget, one forecast. We move spend between channels based
            on evidence rather than whichever team shouts loudest.
          </p>
          <div className="card-grid">
            {marketing.map((s) => (
              <article className="card" key={s.title}>
                <span className="card-icon" style={s.tint}>
                  <i className={s.icon} aria-hidden="true" />
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. eCommerce Development & Technology */}
      <section className="section" id="development">
        <div className="container">
          <Pill icon="fa-solid fa-code" center>eCommerce Development &amp; Technology</Pill>
          <h2 className="center">A storefront that is fast, stable and easy to change</h2>
          <p className="lead center">
            Development is not a separate department here. The people building your site sit
            next to the people responsible for your conversion rate.
          </p>
          <div className="card-grid">
            {development.slice(0, 6).map((s) => (
              <article className="card" key={s.title}>
                <span className="card-icon" style={s.tint}>
                  <i className={s.icon} aria-hidden="true" />
                </span>
                <h3>{s.title}</h3>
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
          <div className="card-grid card-grid-2">
            {development.slice(6).map((s) => (
              <article className="card" key={s.title}>
                <span className="card-icon" style={s.tint}>
                  <i className={s.icon} aria-hidden="true" />
                </span>
                <h3>{s.title}</h3>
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
        </div>
      </section>

      {/* 5. Creative & Content */}
      <section className="section section-soft" id="creative">
        <div className="container">
          <Pill icon="fa-solid fa-palette" center>Creative &amp; Content</Pill>
          <h2 className="center">Assets built for testing, not for the brand book</h2>
          <p className="lead center">
            Creative is the biggest remaining lever in paid media. We produce at a cadence
            that lets the algorithm actually learn.
          </p>
          <div className="card-grid card-grid-2">
            {creative.map((s) => (
              <article className="card" key={s.title}>
                <span className="card-icon" style={s.tint}>
                  <i className={s.icon} aria-hidden="true" />
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our eCommerce Growth Process */}
      <section className="section">
        <div className="container">
          <Pill icon="fa-solid fa-gear" center>Our eCommerce Growth Process</Pill>
          <h2 className="center">Four phases, repeated every quarter</h2>
          <p className="lead center">
            Structured enough to be predictable, flexible enough to chase a result when we find
            one.
          </p>
          <div className="card-grid card-grid-4">
            {processSteps.map((s) => (
              <article className="card" key={s.num}>
                <p className="step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Platforms We Support */}
      <section className="section section-soft" id="platforms">
        <div className="container">
          <Pill icon="fa-solid fa-globe" center>Platforms We Support</Pill>
          <h2 className="center">Storefronts and marketplaces, managed together</h2>
          <p className="lead center">
            Certified where certification matters, experienced everywhere else. Your channel mix
            should follow your margins.
          </p>
          <div className="card-grid card-grid-6">
            {platforms.map((p) => (
              <div className="card platform-card" key={p.name}>
                <div className="platform-mark">
                  <PlatformLogo brand={p.key} size={44} />
                </div>
                <h3 className="platform-name">{p.name}</h3>
                <p>{p.note}</p>
              </div>
            ))}
          </div>
          <div className="card-grid">
            {platformDetails.map((p) => (
              <article className="card" key={p.title}>
                <div className="platform-mark" style={{ justifyContent: "flex-start" }}>
                  <PlatformLogo brand={p.key} size={36} />
                </div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Choose Our Services */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split-img">
              <Image
                src="/images/services-why-choose.webp"
                alt="Analytics dashboard showing eCommerce revenue, conversion rate and channel performance"
                width={1920}
                height={1280}
              />
            </div>
            <div>
              <Pill icon="fa-solid fa-award">Why Choose Our Services</Pill>
              <h2>
                What a full service eCommerce agency should give you that you are probably not
                getting now
              </h2>
              <p>
                We are deliberately not the cheapest option. We are the one that tells you when
                a channel is not worth the money, including when that channel is ours. An
                eCommerce growth agency that cannot say that is selling you retainer, not
                growth.
              </p>
              <ul className="check-list">
                {whyChoose.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
              <div className="btn-row">
                <Link className="btn" href="/book-a-strategy-call/">
                  Get Free Strategy Call
                </Link>
                <Link className="btn btn-outline" href="/case-studies/">
                  See the results
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8b. Specialist services (SEMrush Phases 2 and 4) — sub-services under the
          core disciplines above, each with its own page. */}
      <section className="section section-soft" id="specialist">
        <div className="container">
          <Pill icon="fa-solid fa-bullseye" center>Specialist Services</Pill>
          <h2 className="center">When the problem is one channel, go straight to it</h2>
          <p className="lead center">
            The disciplines above are how we run a whole store. These are the
            specialist pages for brands who already know where it hurts —
            Shopify search, Amazon advertising, the product feed.
          </p>
          {specialistGroups.map((g) => (
            <div key={g.id}>
              <h3 className="center" style={{ marginTop: 48 }}>{g.title}</h3>
              <div className="card-grid card-grid-4">
                {specialist.filter((s) => s.group === g.id).map((s) => (
              <article className="card" key={s.href}>
                <span className="card-icon" style={s.tint}>
                  <i className={s.icon} aria-hidden="true" />
                </span>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                    <p>{s.body}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Service FAQs */}
      <section className="section">
        <div className="container center">
          <Pill icon="fa-solid fa-circle-question" center>Service FAQs</Pill>
          <h2>Practical questions before you commit</h2>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section section-blue final-cta">
        <div className="container">
          <h2>Not sure which service you actually need?</h2>
          <p className="lead">
            That is exactly what the free audit answers. We will rank every opportunity in your
            account by revenue impact and tell you which one to start with — even if it is not
            the one we would sell you.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              Book Your Free Audit
            </Link>
            <Link
              className="btn"
              href="/case-studies/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              Explore Case Studies
            </Link>
          </div>
          <ul className="final-checks">
            <li>Free 30-minute call</li>
            <li>No long-term contracts</li>
            <li>Actionable audit you keep</li>
          </ul>
        </div>
      </section>
    </>
  );
}
