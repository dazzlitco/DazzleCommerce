import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Spree Agency | Headless Rails Commerce, SEO & Growth",
  description: "Spree agency for open-source Rails stores: headless builds, extensions, hosting costs, SEO and growth, with honest TCO advice vs Shopify and Magento.",
  alternates: { canonical: "https://dazzlecommerce.com/spree-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/spree-agency/",
    siteName: "Dazzle Commerce",
    title: "Spree Agency | Headless Rails Commerce, SEO & Growth",
    description: "Spree agency for open-source Rails stores: headless builds, extensions, hosting costs, SEO and growth, with honest TCO advice vs Shopify and Magento.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spree Agency | Headless Rails Commerce, SEO & Growth",
    description: "Spree agency for open-source Rails stores: headless builds, extensions, hosting costs, SEO and growth, with honest TCO advice vs Shopify and Magento.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do you build on Spree and how to sell with Spree?",
    "a": "You do not open a Spree account and start listing. To build on Spree you host the Ruby on Rails application yourself (or through a managed host), choose a storefront — Spree's own or a headless frontend calling its APIs — then configure products, tax zones, shipping, payments and promotions before trading. How to sell with Spree is therefore an engineering project first and a merchandising job second, and we scope both together so launch is not a working codebase with nothing ready to sell."
  },
  {
    "q": "What are Spree costs — are there Spree seller fees?",
    "a": "There are no Spree seller fees or transaction percentages charged by the platform, and the core is BSD-3 open source. The real Spree costs are hosting, Rails development, storefront work, integrations, payment processing, monitoring, security patching and version upgrades. Fees vary enormously by scope, so we model total cost of ownership over several years rather than quoting the licence as if it were the bill."
  },
  {
    "q": "What are the Spree requirements and eligibility considerations?",
    "a": "Nobody vets your eligibility for Spree — anyone can download it. The practical Spree requirements are access to Ruby on Rails skills, a hosting and deployment setup, staging, backups, and someone accountable for patches and upgrades. If that capability cannot be hired or retained, the honest answer is usually a hosted platform, however attractive the freedom looks."
  },
  {
    "q": "Spree vs Shopify vs Magento — which fits us?",
    "a": "Shopify removes infrastructure and constrains unusual logic; Magento / Adobe Commerce offers a vast PHP extension market and a heavier footprint; Spree gives a Rails team a comparatively lean, API-first core they can read and reshape. Choose Spree for multi-vendor, B2B pricing, subscriptions or checkout rules that SaaS fights, not simply to avoid a subscription."
  },
  {
    "q": "Can Spree run headless, multi-store or as a marketplace?",
    "a": "Yes — those are common reasons teams pick it. Storefront and platform APIs support separate web, app or in-store frontends, and multi-store and multi-vendor setups are established patterns, though commissions, vendor onboarding, payouts and moderation still need designing and often extending. We test those workflows with real operators before calling them done."
  },
  {
    "q": "How do Spree extensions and upgrades work in practice?",
    "a": "Extensions and gems add payments, search, subscriptions and more, but every one becomes code you must keep compatible. We prefer core configuration first, maintained extensions second and bespoke code last, keep an inventory of overrides, and upgrade in small, tested steps on staging instead of letting versions accumulate into a rescue project."
  },
  {
    "q": "Can you migrate our store to or away from Spree?",
    "a": "Both ways. We map products, variants, customers, orders, pricing rules and URLs, protect redirects and search visibility, re-point ERP, warehouse and payment integrations, and rehearse cutover. Leaving Spree is also a legitimate outcome if Rails cover has become the constraint — ownership should make exit easier, not trap you."
  },
  {
    "q": "Who owns a Spree store, its code and its data?",
    "a": "You do: repository, database, domain, hosting, analytics and ad accounts. We work through named logins, document architecture decisions and runbooks, and hand over cleanly. That developer control is the central promise of open-source Spree, so our contracts and access model should never dilute it."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-code",
    "value": "Rails",
    "label": "Ruby on Rails core"
  },
  {
    "icon": "fa-solid fa-plug",
    "value": "API-first",
    "label": "Headless by design"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "BSD-3",
    "label": "No licence or seller fees"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "Yours",
    "label": "Code, data and hosting"
  }
];

const heroChecks = [
  "TCO before enthusiasm: hosting, Rails cover, patching and upgrade time priced alongside the build, so no licence fee is never mistaken for no cost",
  "Core before custom: taxonomies, promotions, price rules and maintained extensions exhausted before anyone writes an override you must maintain",
  "One accountable team for storefront, API, catalogue and campaigns — a slow endpoint and a weak landing page get fixed in the same conversation"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "The free-software illusion",
    "body": "Budget approved on a zero licence, then hosting, deploys and Rails day rates arrive unplanned."
  },
  {
    "icon": "fa-solid fa-user-slash",
    "title": "A bus factor of one",
    "body": "One Ruby developer knows the overrides; holidays and departures become trading risks."
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "Decorators on decorators",
    "body": "Behaviour patched in layers until nobody can say where a price or promotion is decided."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Versions left behind",
    "body": "Upgrades skipped because extensions lag, turning routine maintenance into a replatform debate."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "Frontend promising too much",
    "body": "A polished headless shop displaying stock, discounts or delivery dates the API cannot honour."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Stores multiplying",
    "body": "New locales and currencies launched before tax, content and fulfilment for the last one settled."
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Marketplace by spreadsheet",
    "body": "Vendors approved, moderated and paid manually while the software was bought to automate it."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "N+1 queries in production",
    "body": "Catalogue pages slowing as variants grow, because caching and query shape were never profiled."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible to search",
    "body": "Client-rendered category pages, missing canonicals and faceted URLs multiplying without a plan."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout edge cases",
    "body": "Split shipments, trade accounts and local payment methods colliding at the final step."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Inventory disagreements",
    "body": "Spree stock locations, the warehouse and the ERP each telling a different story."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "No second order",
    "body": "Acquisition funded while lifecycle email, subscriptions and reordering sit unbuilt."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Spree Management",
    "href": "/ecommerce-management/",
    "body": "Catalogue, promotions, vendors and store settings run weekly by operators who know what belongs in admin and what needs a developer."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Spree Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Search, paid, email and content planned around your margins and markets, not around whichever channel shouted last."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Spree SEO",
    "href": "/ecommerce-seo/",
    "body": "Server-rendered taxons, canonical and hreflang discipline, structured data and faceted-navigation rules engineered into the storefront."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Spree PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Product feeds generated from clean Spree data, with availability and price changes reaching Google and Meta before they waste spend."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Spree CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Research on search, product pages and checkout states, tested where traffic allows and reasoned honestly where it does not."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Spree Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle flows fed by order and customer events from Spree, segmented by store, trade status and what people actually bought."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Spree Development",
    "href": "/ecommerce-development/",
    "body": "Rails development, headless frontends, extensions, API integrations, upgrades and performance profiling with staging and review as standard."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Spree Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Category, product and editorial content your merchandisers can publish without filing a development ticket."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and accessories arranged as a flat lay",
    "items": [
      "Products, variants, option types and properties kept to a documented data model",
      "Taxons and classifications pruned so navigation mirrors how buyers shop",
      "Price books, sale prices and trade pricing checked before campaigns",
      "Imagery and documents complete across every storefront"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle arranged on striped linen",
    "items": [
      "Promotion rules and actions tested for stacking and exclusions",
      "Tax categories, zones and shipping methods per destination",
      "Vendor terms, commission and payout settings where you run a marketplace"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing an online store category page with product cards",
    "items": [
      "Order, payment and shipment states watched for stuck exceptions",
      "Split shipments, backorders and stock-location rules reviewed",
      "Returns and refunds reconciled with the warehouse and accounts"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "items": [
      "Revenue and margin by store, taxon, vendor and customer group",
      "Conversion, search and checkout drop-off with API performance alongside",
      "A short list of fixes ranked by effort and likely trading value"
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
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "Desktop monitor showing mobile content layouts in a bright office",
    "body": "Buyers arriving on category and guide pages that render fast, index cleanly and reflect live ranges — the dividend of doing headless SEO properly rather than hoping JavaScript is crawled."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Desktop monitor showing a furniture store product page with fabric options",
    "body": "Fewer dead ends between taxon, product and checkout: honest stock, delivery and trade-price messaging pulled from the same APIs that take the order."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Laptop showing search results for a gardening guide on a wooden desk",
    "body": "Reorder, subscription and lifecycle programmes built on order history you own outright, so growth is not rented click by click."
  }
];

const buildItemsA = [
  "Greenfield Spree builds — architecture, hosting, CI/CD, staging and a phased launch",
  "Headless storefronts on the Storefront API, with rendering and caching chosen per page type",
  "Multi-store, multi-currency and multi-language configuration without duplicated catalogues",
  "Migrations from Shopify, Magento, WooCommerce or a bespoke Rails shop",
  "Marketplace and B2B builds — vendors, approvals, quotes, credit and customer-specific pricing"
];

const buildItemsB = [
  "Integrations with ERP, PIM, WMS, POS, CRM, tax and payment providers",
  "Extension selection, and bespoke gems only where core genuinely falls short",
  "Profiling, query and cache work, image delivery and Core Web Vitals",
  "Spree and Rails upgrades, security patches, backups, monitoring and runbooks",
  "Admin improvements so merchandisers stop queuing behind developers"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Taxonomy and navigation tested against real search terms",
      "Facets and sorting that stay quick on large variant counts",
      "Category content that helps buyers choose, not filler for crawlers"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Variant, stock-location and lead-time truth from the API",
      "Trade, subscription and retail prices shown without ambiguity",
      "Reviews, documents, compatibility and returns where doubt arises"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Thumb-reachable actions and a cart that survives poor connections",
      "Promotion adjustments explained line by line",
      "Cross-sells drawn from relations you control, not noise"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Address, delivery and payment states shortened per market",
      "Wallet and local payment options where they genuinely help",
      "Experiments with a hypothesis, a guardrail and a stop rule"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Email and SMS fed by Spree events",
      "Reviews, loyalty and referrals",
      "Feeds for search and social channels"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "Server-side tracking from order events",
      "Dashboards joining store and ad data",
      "Error, uptime and API monitoring"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "OMS, WMS and stock-location sync",
      "Carriers, labels and tracking",
      "3PL and returns portals"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Search and recommendations",
      "Helpdesk with order context",
      "CMS or editorial tooling for headless pages"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM and trade-account records",
      "ERP, PIM and accounting",
      "Tax, fraud and payment reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Codebase, extensions, Spree and Rails versions, hosting, catalogue, search visibility and trading data. The written findings are yours either way."
  },
  {
    "num": "02",
    "title": "Decide What Matters",
    "body": "We separate revenue leaks from engineering tidiness and sequence both, because an elegant refactor that changes nothing for buyers can wait."
  },
  {
    "num": "03",
    "title": "Plan the Quarter",
    "body": "A costed roadmap with owners, release rhythm and the commercial measures each piece of work is meant to move."
  },
  {
    "num": "04",
    "title": "Ship in Small Releases",
    "body": "Reviewed code through staging, catalogue and campaign work in parallel, and no big-bang launch hiding ten risks at once."
  },
  {
    "num": "05",
    "title": "Measure Honestly",
    "body": "Trading, performance and reliability reported together, including releases that did not help and what we changed next."
  },
  {
    "num": "06",
    "title": "Earn the Right to Scale",
    "body": "New stores, vendors or markets added once fulfilment, support and upgrade discipline can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Decide if Spree fits",
    "fit": "A requirements and TCO assessment against Shopify and Magento, including Rails hiring, hosting and upgrade obligations."
  },
  {
    "goal": "Build on Spree",
    "fit": "Architecture, storefront, catalogue model, integrations and launch — how to sell with Spree, planned end to end."
  },
  {
    "goal": "Open a marketplace",
    "fit": "Vendor onboarding, catalogue approval, commissions, payouts, moderation and seller reporting."
  },
  {
    "goal": "Fix headless SEO",
    "fit": "Rendering, canonicals, hreflang, structured data, sitemaps and facet rules across every store."
  },
  {
    "goal": "Speed up the store",
    "fit": "Query profiling, caching, API payloads, images and frontend budgets, measured before and after."
  },
  {
    "goal": "Escape upgrade debt",
    "fit": "Extension and override inventory, then staged Spree and Rails upgrades with test coverage where it counts."
  },
  {
    "goal": "Grow repeat revenue",
    "fit": "Lifecycle email, reordering and subscriptions using order data you own."
  },
  {
    "goal": "Scale without sprawl",
    "fit": "Stores, markets and channels on one catalogue, one release process and one set of numbers."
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
    "title": "Honest Platform Advice",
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
  "Commerce is the whole practice here, so a pricing-rule argument and a paid-search argument are recognisably the same argument.",
  "Operators, marketers and Rails developers share a board; catalogue fixes do not wait a month for a separate agency.",
  "We will recommend Shopify when convenience wins and Magento when its ecosystem wins. Spree has to earn the brief.",
  "Reporting follows contribution after media, fulfilment and platform running costs — the TCO belongs in the growth story.",
  "Analytics, Spree orders and ad platforms reconciled before anyone claims a win.",
  "Named specialists and one lead who can explain both a deploy and a margin report.",
  "Version control, review, staging, backups and rollback. Production is not a test environment.",
  "Your repository, your data, documented decisions, and reporting that includes the misses."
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
    "name": "Multi-store retailer",
    "sub": "Spree — multi-store pattern",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "challenge": "A copied second store whose prices, tax and content drifted daily, with reporting nobody trusted.",
    "services": "Store configuration, SEO and catalogue operations.",
    "strategy": "One catalogue with deliberate per-store pricing and content, and definitions agreed before dashboards were rebuilt.",
    "execution": "Store and locale reconfiguration, canonical and hreflang repair, feed checks per store.",
    "result": "Illustrative pattern: cleaner reporting and steadier organic trading, with far less manual reconciliation. Directional, not a promised figure.",
    "metrics": [
      {
        "value": "Cleaner",
        "label": "Reporting"
      },
      {
        "value": "Shared",
        "label": "Catalogue"
      },
      {
        "value": "Faster",
        "label": "Storefront"
      }
    ]
  },
  {
    "name": "B2B wholesaler",
    "sub": "Spree — B2B pattern",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "challenge": "Customer prices in spreadsheets, quotes by email, and an ERP that disagreed with the shop.",
    "services": "B2B configuration and ERP integration.",
    "strategy": "Price rules and approvals in Spree, the ERP as source of truth, and reordering made easier than phoning.",
    "execution": "Pricing build, integration, customer-group migration and staff training.",
    "result": "Illustrative pattern: less manual quoting and more repeat trade orders placed online. Outcomes depend on range and adoption.",
    "metrics": [
      {
        "value": "Less",
        "label": "Manual quoting"
      },
      {
        "value": "Synced",
        "label": "ERP prices"
      },
      {
        "value": "Easier",
        "label": "Reordering"
      }
    ]
  },
  {
    "name": "Fashion label",
    "sub": "Spree — upgrade pattern",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "challenge": "Several versions behind, undocumented overrides, and a headless frontend slowing every campaign.",
    "services": "Development, performance and retention.",
    "strategy": "Remove extensions the core now covers, upgrade in stages, then improve the product pages speed had been masking.",
    "execution": "Override audit, staged upgrades, API caching and lifecycle flows.",
    "result": "Illustrative pattern: a maintainable release cycle restored and a noticeably quicker shop. No precise result is claimed here.",
    "metrics": [
      {
        "value": "Current",
        "label": "Versions"
      },
      {
        "value": "Leaner",
        "label": "Extensions"
      },
      {
        "value": "Quicker",
        "label": "Mobile pages"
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
    <div className="spx-card-head">
      <span className="spx-tile spx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function SpreeAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero spx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Spree Agency</Pill>
              <h1>A Spree Agency for Teams Who Want to Own Their Commerce Code</h1>
              <p className="lead">Spree Commerce is open-source commerce on Ruby on Rails: an API-first core you can read, extend and host where you like, with no licence and no seller fees — and no one else to blame for uptime. We build and run Spree stores for teams who want that developer control for a reason, and we say plainly when Shopify or Magento would be the wiser buy.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row spx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Spree audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="spx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="Warehouse aisle with tall racking, stacked boxes and a forklift"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="spx-hero-stats">
                {heroStats.map((s) => (
                  <div className="spx-hero-stat" key={s.label}>
                    <span className="spx-hero-stat-icon">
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
      <section className="section spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Spree challenges we solve</h2>
            <p className="lead">Taxonomies, promotions, stock locations, price rules and vendors can all be reshaped in code. That is Spree at its best, and also how stores accumulate overrides nobody dares touch. These are the patterns we are usually called into.</p>
          </div>
          <div className="spx-prob-grid">
            {problems.map((p) => (
              <article className="spx-prob-card" key={p.title}>
                <span className="spx-tile spx-tile-orange spx-tile-lg">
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
      <section className="section section-soft spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Spree services</h2>
            <p className="lead">Development alone does not trade, and marketing cannot outrun a slow API. Eight services, one team, each linked to its specialist page; here the focus is how they behave on a Rails store you own.</p>
          </div>
          <div className="spx-services-grid">
            {services.map((s) => (
              <article className="spx-service-card" key={s.num}>
                <p className="spx-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="spx-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Spree audit</Link> covers all eight plus custom code, upgrade position and hosting.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Spree store management</h2>
            <p className="lead">The unglamorous weekly work — catalogue, promotions, orders and reporting — done in Spree admin where it belongs, with developers reserved for things that truly need code.</p>
          </div>
          <div className="spx-ops-grid">
            {opsCards.map((c) => (
              <article className="spx-ops-card" key={c.title}>
                <Image
                  className="spx-card-img"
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
          <p className="spx-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Spree stores, vendors and headless storefronts actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Spree marketing &amp; growth</h2>
            <p className="lead">Traffic, conversion and repeat revenue, in that order of dependency. A headless storefront can be a publishing advantage, provided rendering and indexation were designed rather than discovered.</p>
          </div>
          <div className="spx-lanes-grid">
            {lanes.map((lane) => (
              <article className="spx-lane-card" key={lane.title}>
                <Image
                  className="spx-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="spx-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="spx-lane-label-item">
                      <h4 className="spx-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right spx-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down spx-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="spx-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Spree development &amp; technology</h2>
            <p className="lead">Rails development with a commercial brief: core configuration first, maintained extensions second, bespoke code only when the business rule is genuinely yours.</p>
          </div>
          <Image
            className="spx-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="spx-build-intro">Ten areas, one rule: document every deviation from core, because the person upgrading Spree in two years deserves to know why it exists.</p>
          <div className="spx-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="spx-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section spx-page spx-navy">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Spree CRO &amp; customer experience</h2>
            <p className="lead">A headless journey can leak in the browser, the API or the warehouse promise behind it. We locate the leak by store and step before redesigning anything.</p>
          </div>
          <div className="spx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="spx-journey-item">
                <h4 className="spx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right spx-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="spx-conv-grid">
            {conversionCards.map((c) => (
              <article className="spx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list spx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="spx-closing spx-closing-navy">
            Spree promotions and checkout are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Spree apps &amp; integrations</h2>
            <p className="lead">Vendor-neutral and extension-sceptical. Every gem and SaaS tool is a compatibility obligation at upgrade time, so the stack should be as small as the job allows.</p>
          </div>
          <div className="spx-stack-grid">
            {stackCards.map((c) => (
              <article className="spx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="spx-closing">We begin by inventorying gems, overrides and integrations. Core Spree absorbs features over time, and deleting yesterday's custom code is often the cheapest upgrade you will ever do.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Spree growth process</h2>
            <p className="lead">Six steps that put codebase and hosting health beside marketing, because on Spree a fragile extension can cap conversion as surely as weak advertising.</p>
          </div>
          <div className="spx-steps-grid">
            {steps.map((s) => (
              <article className="spx-step-card" key={s.num}>
                <p className="spx-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="spx-closing">If the constraint is Rails cover rather than demand, the plan says so — including what a move to a hosted platform would cost and save.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Spree services by business goal</h2>
            <p className="lead">Start with the constraint in front of you this quarter. Most Spree teams need two of these, sequenced well, not all eight at once.</p>
          </div>
          <div className="spx-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`spx-compare-row${i % 2 === 1 ? " spx-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Spree agency</h2>
            <p className="lead">Checkable reasons, not platform evangelism. Ask how we would handle your overrides, your upgrade path and your exit if Spree stops fitting.</p>
          </div>
          <div className="spx-why-grid">
            {whyUs.map((w, i) => (
              <article className="spx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Spree results &amp; case studies</h2>
            <p className="lead">Three illustrative Spree patterns with directional outcomes only. We do not invent precise results; your audit establishes your own baseline.</p>
          </div>
          <div className="spx-case-grid">
            {cases.map((c) => (
              <article className="spx-case-card" key={c.name}>
                <Image
                  className="spx-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="spx-case-sub">{c.sub}</p>
                <div>
                  <p className="spx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="spx-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="spx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="spx-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="spx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="spx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="spx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row spx-case-btns">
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
      <section className="section spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Spree FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Spree conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section spx-page final-cta-blue spx-cta">
        <div className="container">
          <h2>Know your Spree TCO before the next build</h2>
          <p className="lead">Book a Spree audit covering code, extensions, versions, hosting, catalogue, SEO and trading. You will get the two fixes that matter first and an honest view on whether Spree still fits — whether or not you hire us.</p>
          <div className="btn-row spx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Spree audit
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
