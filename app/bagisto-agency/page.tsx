import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Bagisto Agency | Laravel Open-Source eCommerce Experts",
  description: "Bagisto development on Laravel: open-source store, multi-vendor and B2B extensions, headless and PWA options, hosting, SEO and honest total-cost advice.",
  alternates: { canonical: "https://dazzlecommerce.com/bagisto-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bagisto-agency/",
    siteName: "Dazzle Commerce",
    title: "Bagisto Agency | Laravel Open-Source eCommerce Experts",
    description: "Bagisto development on Laravel: open-source store, multi-vendor and B2B extensions, headless and PWA options, hosting, SEO and honest total-cost advice.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bagisto Agency | Laravel Open-Source eCommerce Experts",
    description: "Bagisto development on Laravel: open-source store, multi-vendor and B2B extensions, headless and PWA options, hosting, SEO and honest total-cost advice.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to start with Bagisto?",
    "a": "Install the open-source core on proper PHP hosting, choose theme and extensions, configure payments, tax and shipping, then import catalogue and test orders end to end. We scope extensions first, because marketplace or B2B ambitions change the build."
  },
  {
    "q": "How much does Bagisto cost?",
    "a": "The core is free and MIT-licensed. Real costs are paid Webkul or third-party extensions, theme or custom development, hosting, payment fees and maintenance. Cheaper to licence than SaaS, not free to run."
  },
  {
    "q": "Who is Bagisto right for?",
    "a": "Merchants with Laravel developers, agencies standardising on PHP, and businesses in price-sensitive markets wanting ownership. Non-technical founders wanting everything handled usually belong on Shopify."
  },
  {
    "q": "Bagisto, WooCommerce or CS-Cart?",
    "a": "WooCommerce has the vast plugin ecosystem, CS-Cart sells a licensed multi-vendor product with support, Bagisto gives Laravel developers clean open code and extensions. Team skills decide more than feature lists."
  },
  {
    "q": "Can Bagisto run a marketplace or B2B?",
    "a": "Yes, through paid multi-vendor and B2B extensions covering sellers, commissions, customer groups and quotes in varying depth. Test the exact workflows you need before committing; extension demos are not operations."
  },
  {
    "q": "Headless, PWA or standard Bagisto theme?",
    "a": "Standard themes launch fastest. Bagisto offers headless and PWA routes and GraphQL or REST APIs for apps, worthwhile only with a real frontend team and SEO plan."
  },
  {
    "q": "Who maintains security and updates?",
    "a": "You do, or we do for you: Laravel and Bagisto updates, PHP versions, backups, queues, cache and extension compatibility on staging first. Self-hosted freedom includes patching."
  },
  {
    "q": "Who owns the store and data?",
    "a": "Entirely you: code, database, server and accounts. We work in your repository and hosting, documented, with no platform lock-in to us or Webkul."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-code",
    "value": "Laravel",
    "label": "PHP framework underneath"
  },
  {
    "icon": "fa-solid fa-layer-group",
    "value": "Open source",
    "label": "MIT-licensed core"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "Extensions",
    "label": "B2B, marketplace, POS"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "Self-hosted",
    "label": "Your server, your rules"
  }
];

const heroChecks = [
  "Bagisto is Webkul's Laravel eCommerce framework: free open-source core, paid extensions for marketplace, B2B and POS, and no SaaS rent — but hosting, updates and security become your job",
  "Right for Laravel teams and cost-conscious merchants who want code ownership; wrong for anyone expecting a Shopify app store",
  "We build, extend and maintain Bagisto with proper Laravel practice, and tell you when WooCommerce or Shopify is the cheaper honest answer"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Free core, forgotten running costs",
    "body": "Hosting, extensions, patching and a developer appearing after launch as surprises."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Extensions bought from screenshots",
    "body": "Marketplace and B2B modules that nearly fit the workflow, which is worse than not fitting."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Shared hosting ambitions",
    "body": "Laravel queues, cache and search squeezed onto cheap PHP hosting until checkout crawls."
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Updates applied live",
    "body": "Bagisto, Laravel and extension versions colliding on the production store."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Theme edits in core files",
    "body": "Customisation that makes every upgrade a negotiation."
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Payment and tax localism ignored",
    "body": "Gateways, GST, VAT or sales tax configured for the demo country, not yours."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "No queue or cron discipline",
    "body": "Emails, imports and indexes silently stopping because workers never ran."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO left at default",
    "body": "Thin category pages, duplicate filters and no structured data."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "App dreams, web reality",
    "body": "A PWA or Flutter app commissioned before the store converts."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Importing a messy catalogue",
    "body": "Attributes, variants and images migrated faithfully, chaos included."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Backups assumed, never restored",
    "body": "A backup nobody has tested is a hope with a timestamp."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Developer gone, documentation absent",
    "body": "One freelancer's Laravel choices becoming the company's mystery."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Bagisto Store Management",
    "href": "/ecommerce-management/",
    "body": "Catalogue, orders, extensions and updates run week to week."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Growth Marketing for Lean Budgets",
    "href": "/ecommerce-marketing/",
    "body": "Search, social and email sequenced for merchants who chose open source for a reason."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Bagisto SEO",
    "href": "/ecommerce-seo/",
    "body": "Category architecture, structured data and performance on Laravel."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Paid Advertising and Feeds",
    "href": "/ecommerce-ppc/",
    "body": "Google and Meta feeds from clean catalogue data, margins watched closely."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "CRO Without an App Store",
    "href": "/conversion-rate-optimization/",
    "body": "Checkout, search and product-page fixes built, not rented monthly."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Email and Retention",
    "href": "/email-retention-marketing/",
    "body": "Abandoned basket, repeat purchase and customer-group programmes."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Laravel Development",
    "href": "/ecommerce-development/",
    "body": "Custom packages, APIs, integrations and extension fixes done properly."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Content and Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Product photography and copy that make a lean store look established."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalogue",
    "img": "/images/bty-hero.webp",
    "alt": "Skincare tubes and bottles arranged on white bathroom shelves",
    "items": [
      "Products, variants and attribute families",
      "Categories, filters and search terms",
      "Multi-store or multi-currency ranges",
      "Imports validated before they land"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Clothing store rail of colourful garments against a botanical wall",
    "items": [
      "Tax, shipping and payment configuration",
      "Customer groups and B2B rules",
      "Seller settings where marketplace applies"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders and Server",
    "img": "/images/ret-hero.webp",
    "alt": "Seller packing orders at a desk beside a laptop and cardboard boxes",
    "items": [
      "Order and fulfilment monitoring",
      "Queues, cron, cache and backups checked",
      "Updates staged, never improvised live"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-report.webp",
    "alt": "Laptop showing sales charts and graphs on a desk",
    "items": [
      "Sales by channel, category and customer group",
      "Extension and hosting costs beside revenue",
      "Technical health in plain English"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "SEO",
      "Google Ads",
      "Social",
      "Content"
    ],
    "title": "Affordable Traffic",
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator sitting on a living-room floor beside a camera on a tripod",
    "body": "Category and product search built on clean Laravel pages, with paid spend only where margin proves it."
  },
  {
    "labels": [
      "Checkout",
      "Search",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers comparing a card and phone over iced coffee",
    "body": "Fixes developed once into your codebase instead of five monthly app subscriptions."
  },
  {
    "labels": [
      "Email",
      "WhatsApp where relevant",
      "Loyalty"
    ],
    "title": "Repeat Orders",
    "img": "/images/ret-email.webp",
    "alt": "Hand holding a phone showing an email inbox beside a coffee cup",
    "body": "Retention suited to your market, including WhatsApp-led repeat buying where customers actually use it."
  }
];

const buildItemsA = [
  "Bagisto installation, theme and extension architecture",
  "Multi-vendor, B2B, POS and booking extensions assessed honestly",
  "Multi-store, currency and language configuration",
  "Migration from WooCommerce, Magento or custom PHP",
  "Payment gateways for your country, not the demo"
];

const buildItemsB = [
  "Custom Laravel packages instead of core hacks",
  "REST and GraphQL APIs, headless or PWA where justified",
  "ERP, accounting, shipping and CRM integrations",
  "Redis, queues, search and performance tuning",
  "Staging, backups, monitoring and security patching"
];

const journeyLabels = [
  "Category",
  "Product",
  "Basket",
  "Checkout",
  "Payment",
  "Repeat"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Search that handles your vocabulary",
      "Filters from real attributes",
      "Category pages with actual content"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Variants, stock and delivery clarity",
      "Local payment and COD messaging where relevant",
      "Reviews and trust signals"
    ]
  },
  {
    "title": "Mobile",
    "items": [
      "Fast pages on mid-range Android",
      "Sticky basket and easy quantity",
      "WhatsApp help where customers expect it"
    ]
  },
  {
    "title": "Checkout",
    "items": [
      "Guest checkout and local address formats",
      "Gateway success rates monitored",
      "Tests shipped through staging"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Email and WhatsApp tools",
      "Reviews and loyalty",
      "Social and marketplace feeds"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "GA4 and server-side events",
      "Search Console discipline",
      "Cost reporting including hosting"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "Shipping and label platforms",
      "Inventory and POS",
      "Accounting and GST or VAT tools"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Experience",
    "items": [
      "Search and recommendations",
      "Live chat and support",
      "Returns handling"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Infrastructure",
    "items": [
      "Managed PHP hosting or cloud",
      "Redis, queues and CDN",
      "Backups, monitoring and security"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Fit and cost audit",
    "body": "Extensions, hosting, team skills and total cost against Shopify, WooCommerce and CS-Cart."
  },
  {
    "num": "02",
    "title": "Architecture",
    "body": "Core, extensions, custom packages and integrations decided before installation."
  },
  {
    "num": "03",
    "title": "Build on staging",
    "body": "Theme, tax, payments, shipping and catalogue with test orders."
  },
  {
    "num": "04",
    "title": "Performance and SEO",
    "body": "Cache, queues, structured data and category content before launch."
  },
  {
    "num": "05",
    "title": "Launch and train",
    "body": "Your team taught the admin, updates and backup routine."
  },
  {
    "num": "06",
    "title": "Maintain and grow",
    "body": "Patching, CRO and marketing on a monthly rhythm."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch lean on Laravel",
    "fit": "Open-source core, chosen extensions, proper hosting."
  },
  {
    "goal": "Build a marketplace",
    "fit": "Multi-vendor extension tested against real seller workflows."
  },
  {
    "goal": "Add B2B",
    "fit": "Customer groups, quotes and credit rules assessed honestly."
  },
  {
    "goal": "Escape SaaS rent",
    "fit": "Migration with redirects, data and payment continuity."
  },
  {
    "goal": "Fix a slow Bagisto store",
    "fit": "Hosting, Redis, queues and query work."
  },
  {
    "goal": "Recover from core hacks",
    "fit": "Customisation moved into packages, upgrades restored."
  },
  {
    "goal": "Sell in price-sensitive markets",
    "fit": "Local gateways, COD, WhatsApp and lean costs."
  },
  {
    "goal": "Add an app later",
    "fit": "APIs and PWA once the web store converts."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Laravel Properly",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Total-Cost Honesty",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Extension Scepticism",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Local-Market Sense",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Performance on Modest Hosting",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Security Routine",
    "items": []
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "No Lock-In",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Honest Alternatives",
    "items": []
  }
];

const whyUsBodies = [
  "Packages, tests and staging, not edits to core files.",
  "Free core, paid reality, modelled before you commit.",
  "We test workflows in demos and code before you buy.",
  "Gateways, COD, GST or VAT and WhatsApp where they matter.",
  "Cache and queues tuned before bigger servers are sold.",
  "Patching and tested backups as a calendar, not a crisis.",
  "Your code, server and repository, documented for the next developer.",
  "WooCommerce or Shopify recommended when they genuinely fit better."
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
    "name": "Illustrative: Laravel team's first store",
    "sub": "Bagisto scenario — D2C launch",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware pots on a gas hob in a bright kitchen",
    "challenge": "A hypothetical software firm wants commerce its PHP developers can own.",
    "services": "Architecture, build, training.",
    "strategy": "Core plus few extensions, custom package for the one odd workflow.",
    "execution": "Staging, queues, backups and admin training.",
    "result": "Illustrative outcome: a store the in-house team can maintain; no client figures claimed.",
    "metrics": [
      {
        "value": "Owned",
        "label": "Codebase"
      },
      {
        "value": "Few",
        "label": "Extensions"
      },
      {
        "value": "Trained",
        "label": "Team"
      }
    ]
  },
  {
    "name": "Illustrative: Regional multi-vendor market",
    "sub": "Bagisto scenario — marketplace",
    "img": "/images/b2b-acquisition.webp",
    "alt": "Business team discussing plans around a table with a laptop",
    "challenge": "An imagined local marketplace needs sellers, commissions and COD on a lean budget.",
    "services": "Multi-vendor assessment, payments, operations.",
    "strategy": "Test seller workflows before buying, localise payments and delivery.",
    "execution": "Seller onboarding and payout routine.",
    "result": "Illustrative outcome: marketplace mechanics matched to local habits.",
    "metrics": [
      {
        "value": "Tested",
        "label": "Sellers"
      },
      {
        "value": "Local",
        "label": "Payments"
      },
      {
        "value": "Lean",
        "label": "Running costs"
      }
    ]
  },
  {
    "name": "Illustrative: Slow store, cheap hosting",
    "sub": "Bagisto scenario — performance",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Serum bottles and a cream jar styled with olive leaves",
    "challenge": "A sample store crawls because queues, cache and cron were never configured.",
    "services": "Hosting, Redis, performance.",
    "strategy": "Move to proper PHP hosting, tune cache and workers, fix images.",
    "execution": "Monitoring and update calendar.",
    "result": "Illustrative outcome: speed from configuration before new hardware.",
    "metrics": [
      {
        "value": "Queues",
        "label": "Running"
      },
      {
        "value": "Cache",
        "label": "Tuned"
      },
      {
        "value": "Updates",
        "label": "Staged"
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
    <div className="bgt-card-head">
      <span className="bgt-tile bgt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function BagistoAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bgt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Bagisto Agency</Pill>
              <h1>A Bagisto Agency for Laravel Teams Who Want the Code</h1>
              <p className="lead">Bagisto is Webkul's open-source eCommerce framework on Laravel: MIT core, paid marketplace, B2B and POS extensions, APIs and complete code ownership. We build and maintain it for Laravel teams and lean merchants, with hosting, patching and total cost stated plainly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bgt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bagisto audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bgt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bigcommerce-hero.webp"
                  alt="Seller holding a phone and parcel beside stacked shipping boxes"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bgt-hero-stats">
                {heroStats.map((s) => (
                  <div className="bgt-hero-stat" key={s.label}>
                    <span className="bgt-hero-stat-icon">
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
      <section className="section bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Where Bagisto stores go wrong</h2>
            <p className="lead">Free software with unbudgeted maintenance, extensions bought from screenshots, and queues that never ran.</p>
          </div>
          <div className="bgt-prob-grid">
            {problems.map((p) => (
              <article className="bgt-prob-card" key={p.title}>
                <span className="bgt-tile bgt-tile-orange bgt-tile-lg">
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
      <section className="section section-soft bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Bagisto services without SaaS rent</h2>
            <p className="lead">Management, SEO, paid media, CRO, retention and Laravel development in one team.</p>
          </div>
          <div className="bgt-services-grid">
            {services.map((s) => (
              <article className="bgt-service-card" key={s.num}>
                <p className="bgt-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="bgt-closing">Want the numbers first? A <Link href="/contact/">Bagisto audit</Link> covers extensions and hosting; packages on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Store, server and extensions, operated</h2>
            <p className="lead">Catalogue and orders, plus cron, cache, backups and updates — self-hosted means somebody must.</p>
          </div>
          <div className="bgt-ops-grid">
            {opsCards.map((c) => (
              <article className="bgt-ops-card" key={c.title}>
                <Image
                  className="bgt-card-img"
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
          <p className="bgt-closing">Operating rhythm from our <Link href="/ecommerce-management/">eCommerce management</Link> practice.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Lean traffic, conversion and repeat orders</h2>
            <p className="lead">Search traffic, checkout fixes built once, and repeat buying through the channels your market uses.</p>
          </div>
          <div className="bgt-lanes-grid">
            {lanes.map((lane) => (
              <article className="bgt-lane-card" key={lane.title}>
                <Image
                  className="bgt-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="bgt-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="bgt-lane-label-item">
                      <h4 className="bgt-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right bgt-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down bgt-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="bgt-closing">Lanes in detail: <Link href="/ecommerce-marketing/">marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Laravel development, packages not hacks</h2>
            <p className="lead">Custom packages, APIs and integrations, with core files left alone.</p>
          </div>
          <Image
            className="bgt-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="bgt-build-intro">Ten areas we work in on Bagisto. The package inventory and upgrade position are where most engagements start, because they are usually where cost and risk quietly accumulate.</p>
          <div className="bgt-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="bgt-closing">Engineering process: <Link href="/ecommerce-development/">eCommerce development</Link>.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section bgt-page bgt-navy">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion on mid-range phones</h2>
            <p className="lead">Fast on mid-range Android, local payments, COD and WhatsApp where customers expect them.</p>
          </div>
          <div className="bgt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bgt-journey-item">
                <h4 className="bgt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right bgt-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bgt-conv-grid">
            {conversionCards.map((c) => (
              <article className="bgt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bgt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bgt-closing bgt-closing-navy">Checkout changes tested using our <Link href="/conversion-rate-optimization/">CRO method</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>The stack around a self-hosted store</h2>
            <p className="lead">Hosting, Redis, gateways and accounting chosen for your country and budget.</p>
          </div>
          <div className="bgt-stack-grid">
            {stackCards.map((c) => (
              <article className="bgt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bgt-closing">An extension you have not tested is a hypothesis with a licence fee.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Fit first, install second</h2>
            <p className="lead">Extension fit and total cost before installation, not after.</p>
          </div>
          <div className="bgt-steps-grid">
            {steps.map((s) => (
              <article className="bgt-step-card" key={s.num}>
                <p className="bgt-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="bgt-closing">Ownership is only freedom if somebody patches the server.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>What Bagisto does well</h2>
            <p className="lead">Lean D2C, marketplace, B2B or escaping rent — with eyes open.</p>
          </div>
          <div className="bgt-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`bgt-compare-row${i % 2 === 1 ? " bgt-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why Laravel merchants use us</h2>
            <p className="lead">Laravel practice, extension scepticism and no lock-in.</p>
          </div>
          <div className="bgt-why-grid">
            {whyUs.map((w, i) => (
              <article className="bgt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Bagisto scenarios</h2>
            <p className="lead">Worked examples of typical builds. Illustrative scenarios, not named client results.</p>
          </div>
          <div className="bgt-case-grid">
            {cases.map((c) => (
              <article className="bgt-case-card" key={c.name}>
                <Image
                  className="bgt-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="bgt-case-sub">{c.sub}</p>
                <div>
                  <p className="bgt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bgt-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bgt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bgt-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="bgt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bgt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bgt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bgt-case-btns">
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
      <section className="section bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Bagisto FAQs</h2>
            <p className="lead">Cost, WooCommerce and CS-Cart comparisons answered. More on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section bgt-page final-cta-blue bgt-cta">
        <div className="container">
          <h2>Should you own your stack?</h2>
          <p className="lead">Tell us your team, market and must-have workflows. We will price Bagisto honestly against Shopify, WooCommerce and CS-Cart before building anything.</p>
          <div className="btn-row bgt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bagisto audit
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
