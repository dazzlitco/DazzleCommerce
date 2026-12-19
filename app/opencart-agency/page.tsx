import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "OpenCart Agency | Management & Growth | Dazzle Commerce",
  description: "OpenCart agency for store management, marketing, SEO, PPC, CRO, retention, extensions and performance. One team running your OpenCart store end to end.",
  alternates: { canonical: "https://dazzlecommerce.com/opencart-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/opencart-agency/",
    siteName: "Dazzle Commerce",
    title: "OpenCart Agency | Management & Growth | Dazzle Commerce",
    description: "OpenCart agency for store management, marketing, SEO, PPC, CRO, retention, extensions and performance. One team running your OpenCart store end to end.",
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenCart Agency | Management & Growth | Dazzle Commerce",
    description: "OpenCart agency for store management, marketing, SEO, PPC, CRO, retention, extensions and performance. One team running your OpenCart store end to end.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is OpenCart really free?",
    "a": "Yes — the software is open source and free to download and self-host, with no platform subscription and no transaction fee on your sales. You pay for hosting, a domain, any paid extensions and themes from the marketplace, and maintenance time. Managed cloud hosting is also offered for merchants who would rather not run a server. We cost the full picture before recommending a route."
  },
  {
    "q": "Why choose OpenCart over Shopify or WooCommerce?",
    "a": "For a straightforward catalog on a lean budget, it is hard to beat: a purpose-built store application with multistore, multi-language and multi-currency in the core, running happily on ordinary PHP hosting. The trade-off is a smaller ecosystem and more responsibility for updates and security — which is the part we take off your desk."
  },
  {
    "q": "Can you take over an OpenCart store another agency built?",
    "a": "Yes. Onboarding is a documented audit: version and upgrade path, extension and modification inventory, theme condition, hosting and database health, and tracking reconciliation. You keep that document either way, and it tells us both what we actually inherited."
  },
  {
    "q": "Will an OpenCart upgrade break our extensions?",
    "a": "It can, which is why we check first. Extension compatibility is verified against the target version, modifications are reviewed, and everything is rehearsed on staging with regression tests on the paths that earn money. Where an extension has no compatible release, we replace it before the upgrade rather than discovering it after."
  },
  {
    "q": "How many extensions is too many?",
    "a": "Quality and maintenance matter more than the count. Ten abandoned extensions are worse than thirty supported ones. Still, most stores we audit carry duplicates and dead weight, and every extra extension is an upgrade risk. We consolidate before we add anything new."
  },
  {
    "q": "Can you migrate us to or from OpenCart?",
    "a": "Both directions, regularly. Migrations are scoped as projects: URL mapping and redirects, product options and data integrity, customer and order history, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store and the accounts?",
    "a": "You do, always — the server, the database, the domain, the marketplace account, the ad accounts and the email platform. We work under our own logins, and if we part ways our access is removed and everything stays with you, documented."
  },
  {
    "q": "Does OpenCart handle a large or complex catalog?",
    "a": "Further than its reputation suggests, with structured categories, sensible options and attributes, proper caching and a search setup that is tuned rather than default. Where a catalog genuinely needs something the platform cannot do well, we will say so instead of stacking extensions until it falls over."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "1.9s",
    "label": "Mobile LCP"
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "value": "-9",
    "label": "Extensions removed"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+41%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "3",
    "label": "Storefronts, one admin"
  }
];

const heroChecks = [
  "Extension stack audited for version compatibility, so upgrades stop being a gamble",
  "Multistore, languages and currencies configured deliberately rather than inherited by accident",
  "Reporting on revenue, contribution margin and repeat rate — not extension dashboards"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Extension sprawl",
    "body": "Years of marketplace purchases layered on top of each other, half of them unmaintained, none of them documented."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Stuck on an old version",
    "body": "Two releases behind because extensions never caught up, so security fixes are now the thing being deferred."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "A store that got slow",
    "body": "Oversized images, uncached category pages and a theme doing far too much on modest shared hosting."
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "Modifications nobody owns",
    "body": "Core files edited directly by a developer who left years ago, so every change is now an archaeology project."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalog that fights back",
    "body": "Options, attributes and categories set up inconsistently, so filtering, feeds and reporting cannot be trusted."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Multistore drift",
    "body": "Several storefronts in one admin with prices, layouts and settings copied by hand and slowly diverging."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO left on defaults",
    "body": "Duplicate URLs, thin category pages and no content strategy, while competitors with worse products outrank you."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "A multi-step default checkout, shipping costs revealed at the end and no express payment options."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Security and update anxiety",
    "body": "No staging, no backup routine, no monitoring — updates deferred because the last one broke something."
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Hosting chosen on price",
    "body": "The cheapest shared plan available, throttling checkout exactly when a campaign starts working."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Decent acquisition, almost no repeat. No lifecycle automation, so every order costs full price to win."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A host blaming extensions, extension authors blaming the theme, an agency blaming the store. Nobody owns the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "OpenCart Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and operational management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "OpenCart Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "OpenCart SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization that fixes duplicate URLs and thin pages first."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "OpenCart PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off a product feed that is actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "OpenCart CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, navigation, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "OpenCart Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation that makes the second order cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "OpenCart Development",
    "href": "/ecommerce-development/",
    "body": "Themes, extensions, hosting, upgrades and the performance work that keeps it fast."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "OpenCart Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and performance creative that makes a lean store look anything but."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/aut-catalog.webp",
    "alt": "Classic car parked between warehouse shelving stacked with boxes",
    "items": [
      "Product updates, launches and end-of-life handling",
      "Categories kept to a defined structure rather than growing wild",
      "Merchandising — featured products, specials, related items and bundles",
      "Options and attributes standardised so filtering and feeds behave"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/ecommerce-growth-assessment-stock-check.webp",
    "alt": "Shop worker checking stock on a clipboard between stocked shelves",
    "items": [
      "Store administration, tax, shipping and payment settings",
      "Coupons, specials and campaign landing pages",
      "Content updates — information pages, banners and navigation"
    ]
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Maintenance & Optimization",
    "img": "/images/b2b-hero.webp",
    "alt": "Forklift moving palletised boxes down a warehouse aisle",
    "items": [
      "Core and extension updates rehearsed on staging first, then live",
      "Backups, uptime monitoring, security scanning and incident response",
      "Cache, image and database hygiene with Core Web Vitals monitoring"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ecommerce-audit-ux.webp",
    "alt": "Man with a laptop and shopping bag sitting in a shoe store",
    "items": [
      "Sales by storefront, channel, category and product with period comparison",
      "Store performance — conversion rate, AOV, sessions and repeat rate",
      "Growth opportunities sized by likely impact and effort"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "SEO",
      "Google Ads",
      "Meta Ads",
      "Content"
    ],
    "title": "Traffic",
    "img": "/images/ecommerce-development-northline-desktop.webp",
    "alt": "Desktop monitor showing a wholesale product listing dashboard in a warehouse",
    "body": "Qualified sessions from commercial and research intent, with category content and guides that give search engines something worth ranking."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ind-ind-electronics.webp",
    "alt": "Electronics store display of headphones and speakers with price cards",
    "body": "More of that traffic buying, from research-led work on category pages, product pages, cart and a checkout rebuilt to show costs early."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ecommerce-growth-assessment-checkout.webp",
    "alt": "Laptop showing an online checkout order summary page",
    "body": "Second and third orders won without paying for the click again, which is what makes the acquisition maths work on a lean platform."
  }
];

const buildItemsA = [
  "OpenCart store development — new builds from scoping through launch",
  "Theme development and customization that survives upgrades",
  "Multistore setup — storefronts, domains, languages and currencies from one admin",
  "Migrations to and from Shopify, WooCommerce, PrestaShop and custom carts",
  "Custom extensions built properly instead of core files edited quietly"
];

const buildItemsB = [
  "Extension stack audit, consolidation and replacement of abandoned tools",
  "API and system integrations — ERP, 3PL, POS, CRM and marketplaces",
  "Hosting specification, migration, caching and CDN setup",
  "Performance optimization against Core Web Vitals and real device data",
  "Version upgrades, security hardening, staging workflow, backups and monitoring"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and menu structure",
      "Product discovery, search and filtering",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Option selection, stock and delivery messaging",
      "Trust elements — reviews, guarantees, delivery promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour and the continue-shopping path",
      "Related products that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout steps, fields, wallets and shipping clarity",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout, monitoring and documentation of what changed"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Email & SMS platforms",
      "Reviews and UGC",
      "Loyalty, referrals and affiliates"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "Tracking and server-side events",
      "Reporting and dashboards",
      "Attribution and post-purchase surveys"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "Inventory and purchasing",
      "Shipping, rates and labels",
      "Fulfillment and 3PL connections"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Site search and filtering",
      "Personalization and recommendations",
      "Support, helpdesk and returns"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM",
      "ERP",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus version, extensions, modifications and hosting. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort, so sequencing is argued on evidence rather than preference."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with all development going through staging before it goes live."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV, repeat rate and channel contribution, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget and effort into what proved out, cut what did not, and add storefronts or channels once the stack can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch an OpenCart store",
    "fit": "Design & development — hosting specification, build, catalog setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Grow organic sales",
    "fit": "OpenCart SEO — technical cleanup, category and product optimization, and content that earns non-brand traffic."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "OpenCart CRO — research, prioritised hypotheses and testing across category, product, cart and a rebuilt checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows, segmentation, post-purchase and win-back programmes."
  },
  {
    "goal": "Upgrade without breaking extensions",
    "fit": "Development & optimization — compatibility checks, replacements, staging rehearsal and a rollback plan."
  },
  {
    "goal": "Manage day-to-day operations",
    "fit": "OpenCart management — catalog, promotions, content, updates, backups, security and reporting."
  },
  {
    "goal": "Scale an established store",
    "fit": "Integrated growth strategy — every lane running on one plan, one forecast and one owner."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "eCommerce-First Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Management + Marketing + Technology",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "We Own the Infrastructure Question",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Revenue-Focused Optimization",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Decisions",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Integrated Specialist Team",
    "items": []
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "Proper Engineering Practice",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  }
];

const whyUsBodies = [
  "We are not a web shop that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "On OpenCart these three are inseparable. Here they sit in one team, so the extension fix and the campaign change happen in the same week.",
  "Hosting, caching, updates, backups and security are inside the engagement rather than someone else's remit to blame.",
  "We report contribution after ad spend and COGS, not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, OpenCart and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, code review and rollback. No changes made live on a Friday afternoon.",
  "You own the store, the server and every account. Reporting shows what we did, what it cost and what moved — including failures."
];

type CaseStudy = {
  name: string;
  sub: string;
  img: string;
  alt: string;
  challenge: string;
  services: string;
  strategy: string;
  execution: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    "name": "TorqueParts",
    "sub": "OpenCart — auto parts, UK",
    "img": "/images/aut-fitment.webp",
    "alt": "Polished car engine with blue hoses in an open engine bay",
    "challenge": "A fitment-heavy catalog on an old OpenCart version with 34 extensions, several abandoned, and category pages that took five seconds on mobile.",
    "services": "OpenCart development, management and SEO.",
    "strategy": "Make the store safe to upgrade first, then fix catalog structure so fitment filtering and search could actually work.",
    "execution": "Extension audit removing nine tools, staged version upgrade, attribute and option standardisation, caching and image pipeline rebuild.",
    "result": "Mobile LCP to 1.9s, organic revenue up 41% over nine months, and upgrades back on a routine cadence instead of an annual crisis.",
    "metrics": [
      {
        "value": "1.9s",
        "label": "Mobile LCP"
      },
      {
        "value": "+41%",
        "label": "Organic revenue"
      },
      {
        "value": "-9",
        "label": "Extensions"
      }
    ]
  },
  {
    "name": "SoundPeak Audio",
    "sub": "OpenCart — headphones & speakers, US",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "challenge": "Strong paid traffic, weak conversion. A multi-step checkout hid shipping costs until the final screen and product pages buried the specs buyers compare.",
    "services": "CRO, PPC and creative.",
    "strategy": "Stop paying for clicks the checkout was wasting — rebuild the buying path, then scale spend into a store that could convert it.",
    "execution": "One-page checkout with early shipping clarity and express wallets, product template rebuilt around comparison specs, and feed restructuring for Shopping.",
    "result": "Checkout completion up 34%, paid revenue up 52% at a lower cost per order, and return rate down as specs got clearer.",
    "metrics": [
      {
        "value": "+34%",
        "label": "Checkout completion"
      },
      {
        "value": "+52%",
        "label": "Paid revenue"
      },
      {
        "value": "-12%",
        "label": "Cost per order"
      }
    ]
  },
  {
    "name": "Nordhaus Electronics",
    "sub": "OpenCart — consumer electronics, three storefronts, EU",
    "img": "/images/elc-hero.webp",
    "alt": "Shelves displaying headphones and small speakers in a bright store",
    "challenge": "Three storefronts in one admin with prices and layouts copied by hand, drifting apart, and repeat purchase dependent on discount codes.",
    "services": "Management, multistore configuration and email & retention.",
    "strategy": "Turn multistore from a copying exercise into a system, then build retention that does not rely on margin giveaways.",
    "execution": "Per-storefront settings and pricing rules documented and automated, shared catalog governance, and eight lifecycle flows across the three stores.",
    "result": "Price and layout errors near zero, repeat purchase rate up 33%, and a fourth storefront launched in weeks rather than months.",
    "metrics": [
      {
        "value": "3",
        "label": "Storefronts unified"
      },
      {
        "value": "+33%",
        "label": "Repeat rate"
      },
      {
        "value": "+19%",
        "label": "AOV"
      }
    ]
  }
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
    <div className="opc-card-head">
      <span className="opc-tile opc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function OpenCartAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero opc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-chart-simple">OpenCart Agency</Pill>
              <h1>An OpenCart Agency That Treats a Lean Platform as an Advantage, Not an Apology</h1>
              <p className="lead">Management, marketing, development and creative for OpenCart stores — from a team that keeps the extension stack honest, the catalog structured and the store fast on modest hosting, while the growth work runs on top.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row opc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a OpenCart
                  audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="opc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aut-hero.webp"
                  alt="Mechanic working under the open bonnet of a car in a workshop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="opc-hero-stats">
                {heroStats.map((s) => (
                  <div className="opc-hero-stat" key={s.label}>
                    <span className="opc-hero-stat-icon">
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
      <section className="section opc-page">
        <div className="container">
          <div className="opc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>OpenCart challenges we solve</h2>
            <p className="lead">OpenCart is lean and capable, which means most problems are not the platform — they are years of undocumented additions on top of it. The fix is discipline, not a rebuild by default.</p>
          </div>
          <div className="opc-prob-grid">
            {problems.map((p) => (
              <article className="opc-prob-card" key={p.title}>
                <span className="opc-tile opc-tile-orange opc-tile-lg">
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
      <section className="section section-soft opc-page">
        <div className="container">
          <div className="opc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our OpenCart services</h2>
            <p className="lead">Eight services across the whole store. Each links to the specialist page where the method lives — this page is about how they behave on OpenCart specifically.</p>
          </div>
          <div className="opc-services-grid">
            {services.map((s) => (
              <article className="opc-service-card" key={s.num}>
                <p className="opc-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="opc-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">OpenCart audit</Link> covers all eight plus the extension stack and upgrade path.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft opc-page">
        <div className="container">
          <div className="opc-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>OpenCart store management</h2>
            <p className="lead">Everything that has to happen every week whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="opc-ops-grid">
            {opsCards.map((c) => (
              <article className="opc-ops-card" key={c.title}>
                <Image
                  className="opc-card-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="opc-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to
             the way OpenCart catalogs, options and multistore setups actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section opc-page">
        <div className="container">
          <div className="opc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>OpenCart marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On OpenCart the advantage is focus: a purpose-built store with no blogging platform underneath, so every improvement lands directly on the shopping experience.</p>
          </div>
          <div className="opc-lanes-grid">
            {lanes.map((lane) => (
              <article className="opc-lane-card" key={lane.title}>
                <Image
                  className="opc-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="opc-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="opc-lane-label-item">
                      <h4 className="opc-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right opc-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down opc-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="opc-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft opc-page">
        <div className="container">
          <div className="opc-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>OpenCart development &amp; technology</h2>
            <p className="lead">On OpenCart the infrastructure is yours, so it has to be someone's job. Here it is ours, planned around what the store has to do commercially.</p>
          </div>
          <Image
            className="opc-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing lines of code on a dark wooden desk"
            width={1920}
            height={960}
          />
          <p className="opc-build-intro">Ten areas we work in on OpenCart. The extension audit and the upgrade path are where most engagements start, because they decide what is safe to change next.</p>
          <div className="opc-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="opc-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section opc-page opc-navy">
        <div className="container">
          <div className="opc-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>OpenCart CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks. We measure which one leaks most before changing anything — and on OpenCart we can rebuild the leaking step rather than working around it.</p>
          </div>
          <div className="opc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="opc-journey-item">
                <h4 className="opc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right opc-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="opc-conv-grid">
            {conversionCards.map((c) => (
              <article className="opc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list opc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="opc-closing opc-closing-navy">
            OpenCart checkout is fully replaceable, which is an advantage and a trap. We change it against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Extensions & Integrations */}
      <section className="section opc-page">
        <div className="container">
          <div className="opc-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>OpenCart extensions &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every extension is a query, a security surface and an upgrade risk.</p>
          </div>
          <div className="opc-stack-grid">
            {stackCards.map((c) => (
              <article className="opc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="opc-closing">Every engagement starts with an extension audit. On recent OpenCart stores, consolidation has typically removed around nine extensions with no loss of function — and made the next upgrade possible.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft opc-page">
        <div className="container">
          <div className="opc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our OpenCart growth process</h2>
            <p className="lead">Six steps. On OpenCart the audit has to cover extensions and version risk as well as marketing, because the stack decides what growth work is even safe to ship.</p>
          </div>
          <div className="opc-steps-grid">
            {steps.map((s) => (
              <article className="opc-step-card" key={s.num}>
                <p className="opc-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="opc-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On OpenCart the constraint is the extension stack roughly half the time.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section opc-page">
        <div className="container">
          <div className="opc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>OpenCart services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="opc-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`opc-compare-row${i % 2 === 1 ? " opc-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft opc-page">
        <div className="container">
          <div className="opc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your OpenCart agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="opc-why-grid">
            {whyUs.map((w, i) => (
              <article className="opc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section opc-page">
        <div className="container">
          <div className="opc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>OpenCart results &amp; case studies</h2>
            <p className="lead">Three OpenCart engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="opc-case-grid">
            {cases.map((c) => (
              <article className="opc-case-card" key={c.name}>
                <Image
                  className="opc-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="opc-case-sub">{c.sub}</p>
                <div>
                  <p className="opc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="opc-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="opc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="opc-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="opc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="opc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="opc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row opc-case-btns">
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
      <section className="section opc-page">
        <div className="container">
          <div className="opc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>OpenCart FAQs</h2>
            <p className="lead">
              Eight questions that come up in most OpenCart conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section opc-page final-cta-blue opc-cta">
        <div className="container">
          <h2>Find out what your OpenCart store is costing you</h2>
          <p className="lead">Book an OpenCart audit. We will review the store, extension stack, upgrade path, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row opc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a OpenCart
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
