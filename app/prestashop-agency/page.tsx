import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "PrestaShop Agency | Management & Growth | Dazzle Commerce",
  description: "PrestaShop agency for store management, multilingual SEO, PPC, CRO, retention, modules and performance. One team running your PrestaShop store end to end.",
  alternates: { canonical: "https://dazzlecommerce.com/prestashop-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/prestashop-agency/",
    siteName: "Dazzle Commerce",
    title: "PrestaShop Agency | Management & Growth | Dazzle Commerce",
    description: "PrestaShop agency for store management, multilingual SEO, PPC, CRO, retention, modules and performance. One team running your PrestaShop store end to end.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PrestaShop Agency | Management & Growth | Dazzle Commerce",
    description: "PrestaShop agency for store management, multilingual SEO, PPC, CRO, retention, modules and performance. One team running your PrestaShop store end to end.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is PrestaShop really free?",
    "a": "The core software is open source and free to download and self-host, with no platform transaction fee on your sales. The store around it is not free: hosting, a domain, paid modules and themes from the Addons marketplace, and the maintenance time all cost money. There is also a hosted PrestaShop offer on a monthly subscription if you would rather not run a server. We cost the whole picture for your catalog and markets before recommending either route."
  },
  {
    "q": "Why choose PrestaShop over Shopify or WooCommerce?",
    "a": "Usually for international selling. Multi-language, multi-currency and multistore are core features rather than add-ons, so running separate storefronts per country — with their own catalogs, prices and tax rules — is native. It is also purpose-built for commerce rather than adapted from a blogging platform. The trade-off is that you own hosting, updates and security, which is exactly the part we take off your desk."
  },
  {
    "q": "Can you take over a PrestaShop store another agency built?",
    "a": "Yes. Onboarding starts with a documented audit: version and upgrade path, module and override inventory, theme condition, hosting and database health, carrier and tax configuration, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "How many modules is too many?",
    "a": "It depends what they do and who maintains them. A lean store with well-supported modules beats a smaller count of abandoned ones. That said, most stores we audit are carrying duplicates — two SEO modules, three abandoned-cart tools — and every extra module is an upgrade risk and a renewal bill. We consolidate before we add."
  },
  {
    "q": "Will a PrestaShop upgrade break our store?",
    "a": "Not the way we run it. Major version upgrades are planned projects: module compatibility checked first, everything rehearsed on staging, regression tests on the paths that earn money, then a scheduled go-live with a rollback ready. Minor and security updates follow the same staging-first discipline on a regular cadence."
  },
  {
    "q": "Can you migrate us to or from PrestaShop?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects per language, product and combination data checks, customer and order history, and a rankings-protection plan agreed before anything moves. Multilingual migrations get extra care, because a redirect mistake multiplies by every language you sell in."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do, always — the server, the database, the domain, the Addons account, the ad accounts and the email platform. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  },
  {
    "q": "Does PrestaShop scale to a large catalog?",
    "a": "Yes, with the right hosting and configuration. Large combination-heavy catalogs need proper caching, image handling, search configuration and database care, and faceted navigation has to be tuned rather than left on defaults. Where a store genuinely outgrows the platform, we will say so plainly instead of selling around it."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-language",
    "value": "4",
    "label": "Markets, one back office"
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "value": "-11",
    "label": "Modules removed"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+38%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.4s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Languages, currencies, tax rules and carriers configured per market, not copied and hoped for",
  "Module stack audited and pruned, so upgrades stop being an annual act of courage",
  "Reporting by market and margin, so expansion decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Module sprawl",
    "body": "Dozens of installed modules, several doing overlapping jobs, some unmaintained for years — and an upgrade nobody dares to start."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Translations that drift",
    "body": "A second language launched with machine translation and never revisited, so half the catalog reads like a warning label."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow category pages",
    "body": "Faceted navigation, oversized images and no proper caching turning your best landing pages into your slowest."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Upgrade paralysis",
    "body": "Two major versions behind because the last upgrade broke checkout, so security patches are now the thing being deferred."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Multistore in name only",
    "body": "Three storefronts sharing one back office but none of the settings — prices, carriers and taxes copied by hand and drifting apart."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Combinations chaos",
    "body": "Attributes and combinations set up inconsistently at launch, so stock, filtering and feeds have been unreliable ever since."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO split by language",
    "body": "Hreflang errors, duplicate category URLs and thin translated content quietly capping organic growth in every market."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Carrier choices and delivery costs revealed too late, guest checkout buried, and payment options that ignore local habits."
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Hosting chosen on price",
    "body": "Shared hosting that throttles the back office and the storefront alike the moment a campaign or a sale lands."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Security left to chance",
    "body": "No staging, no update routine, no monitoring — just hope, which is not a patching strategy."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong first orders, weak repeat. No lifecycle automation in any language, so every order costs full price to win."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A host blaming modules, a module author blaming the theme, an agency blaming the store. Nobody owns the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "PrestaShop Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and market management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "PrestaShop Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "PrestaShop SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in every language you sell in, hreflang included."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "PrestaShop PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off localized feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "PrestaShop CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, faceted navigation, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "PrestaShop Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation in your customers' own language, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "PrestaShop Development",
    "href": "/ecommerce-development/",
    "body": "Themes, modules, hosting, upgrades and the performance work that keeps a multistore fast."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "PrestaShop Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and performance creative, localized properly rather than translated at the last minute."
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
      "Product and combination updates, launches and end-of-life handling",
      "Categories and features kept to a defined taxonomy in every language",
      "Merchandising — featured products, packs, accessories and cross-sells",
      "Attributes standardised so filtering, stock and feeds behave"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle arranged on striped linen",
    "items": [
      "Store administration, tax rules, carriers and payment settings per market",
      "Catalog price rules, cart rules and campaign landing pages",
      "Content updates — CMS pages, banners and navigation in each language"
    ]
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Maintenance & Optimization",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing an online store category page with product cards",
    "items": [
      "Core and module updates rehearsed on staging first, then live",
      "Backups, uptime monitoring, security scanning and incident response",
      "Cache, image and database hygiene with Core Web Vitals monitoring"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "items": [
      "Sales by market, channel, category and product with period comparison",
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
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "Desktop monitor showing mobile content layouts in a bright office",
    "body": "Qualified sessions in each language you sell in, with category content and buying guides written for that market rather than translated as an afterthought."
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
    "body": "More of that traffic buying, from research-led work on category pages, product pages, faceted filtering and a checkout that shows delivery costs early."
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
    "body": "Second and third orders won in the customer's own language, without paying for the click again — which is what makes expansion maths work."
  }
];

const buildItemsA = [
  "PrestaShop store development — new builds from scoping through launch",
  "Theme development and customization, child themes done properly",
  "Multistore and multilingual setup — storefronts, languages, currencies and tax rules",
  "Migrations to and from Shopify, WooCommerce, Magento and custom carts",
  "Custom modules built properly instead of core overrides hacked quietly"
];

const buildItemsB = [
  "Module stack audit, consolidation and replacement of abandoned tools",
  "API and system integrations — ERP, 3PL, POS, CRM and marketplaces",
  "Hosting specification, migration, caching, CDN and search configuration",
  "Performance optimization against Core Web Vitals and real device data",
  "Version upgrades, security hardening, staging workflow, backups and monitoring"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and menu structure per storefront",
      "Faceted search and filtering that stays fast",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Combination selection, stock and delivery messaging",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart page behaviour and the continue-shopping path",
      "Accessories and cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, carrier clarity and local payment options",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout per market, monitoring and documentation"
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
      "Carriers, rates and labels",
      "Fulfillment and 3PL connections"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Site search and faceted filtering",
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
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus version, modules, hosting and per-market configuration. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per market, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with all development going through staging before it touches a live storefront."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by market, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add markets once the configuration and infrastructure can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch a PrestaShop store",
    "fit": "Design & development — hosting specification, build, catalog and market setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Sell in a new country",
    "fit": "Multistore & localization — storefront, language, currency, tax and carrier configuration with localized SEO from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "PrestaShop SEO — technical foundation, hreflang, category and product optimization in every language."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — localized feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "PrestaShop CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation in each market's language."
  },
  {
    "goal": "Upgrade without the fear",
    "fit": "Development & optimization — module compatibility, staging rehearsal, performance work and a rollback plan."
  },
  {
    "goal": "Scale an established store",
    "fit": "Integrated growth strategy — every lane and every market running on one plan, one forecast and one owner."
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
  "On PrestaShop these three are inseparable. Here they sit in one team, so the module fix and the campaign change happen in the same week.",
  "Hosting, caching, updates, backups and security are inside the engagement rather than someone else's remit to blame.",
  "We report contribution after ad spend and COGS, by market — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, PrestaShop and the ad platforms are reconciled before anyone argues about performance.",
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
    "name": "Atelier Nord",
    "sub": "PrestaShop — fashion, France & Belgium",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "challenge": "One storefront serving two countries with machine-translated product pages, hreflang errors and a module stack nobody had audited in three years.",
    "services": "PrestaShop management, SEO and development.",
    "strategy": "Use the platform's native multilingual structure properly instead of fighting it — separate the markets, then earn rankings in each.",
    "execution": "Multistore split with per-market catalogs and carriers, native-language category content, hreflang rebuild and a module audit removing eleven tools.",
    "result": "Organic revenue up 38% across both markets in eight months, with the Belgian storefront converting at parity with the French one.",
    "metrics": [
      {
        "value": "+38%",
        "label": "Organic revenue"
      },
      {
        "value": "2",
        "label": "Markets separated"
      },
      {
        "value": "-11",
        "label": "Modules"
      }
    ]
  },
  {
    "name": "Pantry & Co",
    "sub": "PrestaShop — packaged foods, Spain",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "challenge": "A combination-heavy catalog on shared hosting. Category pages took six seconds on mobile and faceted filtering timed out under campaign traffic.",
    "services": "Development, management and CRO.",
    "strategy": "Fix infrastructure and filtering before spending another euro on traffic, then rebuild the category experience around how people actually shop food.",
    "execution": "Hosting migration with proper caching, faceted navigation tuning, image pipeline rebuild and a category template with delivery-cost clarity.",
    "result": "Mobile LCP to 2.4s, category-to-product click-through up 31%, and no campaign-day slowdowns across the following year.",
    "metrics": [
      {
        "value": "2.4s",
        "label": "Mobile LCP"
      },
      {
        "value": "+31%",
        "label": "Category CTR"
      },
      {
        "value": "+17%",
        "label": "AOV"
      }
    ]
  },
  {
    "name": "Casa Cocina",
    "sub": "PrestaShop — kitchenware, Italy & Germany",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "challenge": "Two major versions behind, checkout abandonment high in Germany, and repeat purchase almost entirely dependent on discount codes.",
    "services": "Upgrade programme, CRO and email & retention.",
    "strategy": "Make the platform safe to change first, then fix the German checkout experience and build retention that does not rely on margin giveaways.",
    "execution": "Staged version upgrade with module replacements, local payment and carrier clarity at checkout, and nine lifecycle flows in both languages.",
    "result": "Upgrade shipped with zero downtime, German checkout completion up 26%, and repeat purchase rate up 29% within two quarters.",
    "metrics": [
      {
        "value": "0",
        "label": "Upgrade downtime"
      },
      {
        "value": "+26%",
        "label": "Checkout completion"
      },
      {
        "value": "+29%",
        "label": "Repeat rate"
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
    <div className="prs-card-head">
      <span className="prs-tile prs-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function PrestaShopAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero prs-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-chart-simple">PrestaShop Agency</Pill>
              <h1>A PrestaShop Agency for Stores That Sell Across Borders, Not Just Borders on a Map</h1>
              <p className="lead">Management, marketing, development and creative for PrestaShop stores — built around the platform's real strengths: multilingual, multi-currency and multistore selling from one back office, run by a team that also owns the modules, hosting and conversion rate.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row prs-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a PrestaShop
                  audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="prs-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Clothing rails with colourful garments inside a fashion studio showroom"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="prs-hero-stats">
                {heroStats.map((s) => (
                  <div className="prs-hero-stat" key={s.label}>
                    <span className="prs-hero-stat-icon">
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
      <section className="section prs-page">
        <div className="container">
          <div className="prs-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>PrestaShop challenges we solve</h2>
            <p className="lead">PrestaShop gives you genuine control over languages, markets and code — which also means every shortcut stays yours. Most of what goes wrong is configuration nobody consciously chose.</p>
          </div>
          <div className="prs-prob-grid">
            {problems.map((p) => (
              <article className="prs-prob-card" key={p.title}>
                <span className="prs-tile prs-tile-orange prs-tile-lg">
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
      <section className="section section-soft prs-page">
        <div className="container">
          <div className="prs-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our PrestaShop services</h2>
            <p className="lead">Eight services across the whole store. Each links to the specialist page where the method lives — this page is about how they behave on PrestaShop specifically.</p>
          </div>
          <div className="prs-services-grid">
            {services.map((s) => (
              <article className="prs-service-card" key={s.num}>
                <p className="prs-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="prs-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">PrestaShop audit</Link> covers all eight plus the module stack and market configuration.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft prs-page">
        <div className="container">
          <div className="prs-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>PrestaShop store management</h2>
            <p className="lead">Everything that has to happen every week, in every language and storefront, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="prs-ops-grid">
            {opsCards.map((c) => (
              <article className="prs-ops-card" key={c.title}>
                <Image
                  className="prs-card-img"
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
          <p className="prs-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to
             the way PrestaShop multistore and multilingual catalogs actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section prs-page">
        <div className="container">
          <div className="prs-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>PrestaShop marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On PrestaShop the first lane has a head start most stores waste: native multilingual structure means each market can rank on its own terms instead of competing with your other storefronts.</p>
          </div>
          <div className="prs-lanes-grid">
            {lanes.map((lane) => (
              <article className="prs-lane-card" key={lane.title}>
                <Image
                  className="prs-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="prs-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="prs-lane-label-item">
                      <h4 className="prs-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right prs-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down prs-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="prs-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft prs-page">
        <div className="container">
          <div className="prs-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>PrestaShop development &amp; technology</h2>
            <p className="lead">On PrestaShop the infrastructure is yours, so it has to be someone's job. Here it is ours, planned around the markets the store has to serve commercially.</p>
          </div>
          <Image
            className="prs-build-img"
            src="/images/lon-hero.webp"
            alt="London skyline with a glass skyscraper seen across a green park"
            width={1920}
            height={960}
          />
          <p className="prs-build-intro">Ten areas we work in on PrestaShop. The module audit and the upgrade path are where most engagements start, because they are usually where risk and money are quietly accumulating.</p>
          <div className="prs-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="prs-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section prs-page prs-navy">
        <div className="container">
          <div className="prs-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>PrestaShop CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a multilingual store it leaks in several languages at once. We measure which step and which market leaks most before changing anything.</p>
          </div>
          <div className="prs-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="prs-journey-item">
                <h4 className="prs-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right prs-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="prs-conv-grid">
            {conversionCards.map((c) => (
              <article className="prs-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list prs-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="prs-closing prs-closing-navy">
            PrestaShop checkout is configurable enough to help or to hurt. We change it against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Modules & Integrations */}
      <section className="section prs-page">
        <div className="container">
          <div className="prs-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>PrestaShop modules &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every module is a query, a security surface and a renewal.</p>
          </div>
          <div className="prs-stack-grid">
            {stackCards.map((c) => (
              <article className="prs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="prs-closing">Every engagement starts with a module audit. Across recent PrestaShop stores we have taken on, consolidation typically removes a double-digit number of modules with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft prs-page">
        <div className="container">
          <div className="prs-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our PrestaShop growth process</h2>
            <p className="lead">Six steps. On PrestaShop the audit has to cover market configuration and the module stack as well as marketing, because a tax rule or a slow filter can cap a whole country's conversion rate.</p>
          </div>
          <div className="prs-steps-grid">
            {steps.map((s) => (
              <article className="prs-step-card" key={s.num}>
                <p className="prs-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="prs-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On PrestaShop the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section prs-page">
        <div className="container">
          <div className="prs-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>PrestaShop services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="prs-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`prs-compare-row${i % 2 === 1 ? " prs-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft prs-page">
        <div className="container">
          <div className="prs-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your PrestaShop agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="prs-why-grid">
            {whyUs.map((w, i) => (
              <article className="prs-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section prs-page">
        <div className="container">
          <div className="prs-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>PrestaShop results &amp; case studies</h2>
            <p className="lead">Three PrestaShop engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="prs-case-grid">
            {cases.map((c) => (
              <article className="prs-case-card" key={c.name}>
                <Image
                  className="prs-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="prs-case-sub">{c.sub}</p>
                <div>
                  <p className="prs-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="prs-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="prs-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="prs-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="prs-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="prs-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="prs-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row prs-case-btns">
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
      <section className="section prs-page">
        <div className="container">
          <div className="prs-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>PrestaShop FAQs</h2>
            <p className="lead">
              Eight questions that come up in most PrestaShop conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section prs-page final-cta-blue prs-cta">
        <div className="container">
          <h2>Find out what your PrestaShop store is costing you</h2>
          <p className="lead">Book a PrestaShop audit. We will review the store, markets, module stack, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row prs-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a PrestaShop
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
