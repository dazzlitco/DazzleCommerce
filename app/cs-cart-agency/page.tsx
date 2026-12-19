import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "CS-Cart Agency | Multi-Vendor Marketplace Development",
  description: "CS-Cart Multi-Vendor and Store Builder experts: vendor plans, commissions, add-ons, mobile app, hosting, upgrades, SEO and marketplace operations.",
  alternates: { canonical: "https://dazzlecommerce.com/cs-cart-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/cs-cart-agency/",
    siteName: "Dazzle Commerce",
    title: "CS-Cart Agency | Multi-Vendor Marketplace Development",
    description: "CS-Cart Multi-Vendor and Store Builder experts: vendor plans, commissions, add-ons, mobile app, hosting, upgrades, SEO and marketplace operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CS-Cart Agency | Multi-Vendor Marketplace Development",
    description: "CS-Cart Multi-Vendor and Store Builder experts: vendor plans, commissions, add-ons, mobile app, hosting, upgrades, SEO and marketplace operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to start with CS-Cart?",
    "a": "Choose Store Builder or Multi-Vendor, licence it, install on suitable PHP and MySQL hosting, configure vendors, commissions, payments and shipping, then pilot with real sellers before recruiting widely. We scope add-ons and custom work first."
  },
  {
    "q": "How much does CS-Cart cost?",
    "a": "Generally a one-time licence by edition, with paid upgrades and support after the included period, plus hosting, add-ons, theme and development. Compare five-year cost with SaaS rent and with open-source maintenance, not sticker prices."
  },
  {
    "q": "Who is CS-Cart right for?",
    "a": "Marketplace founders wanting vendor mechanics out of the box, and merchants wanting self-hosted control with commercial support. Non-technical single stores may still prefer Shopify; Laravel teams may prefer Bagisto."
  },
  {
    "q": "CS-Cart, Bagisto or WooCommerce with Dokan?",
    "a": "CS-Cart Multi-Vendor is a purpose-built licensed marketplace, Bagisto is Laravel open source plus extensions, Dokan bolts vendors onto WordPress. Depth of vendor operations and your developers decide."
  },
  {
    "q": "What does Multi-Vendor include?",
    "a": "Vendor registration and plans, commissions, vendor storefronts and panels, product approval, payouts and marketplace reporting in the core product, with add-ons for bookings, auctions, subscriptions and local payments."
  },
  {
    "q": "Do we need the CS-Cart mobile app?",
    "a": "Only when repeat mobile buyers or vendors justify it. A fast responsive store and good vendor panel usually come first; apps add store approval, updates and push strategy."
  },
  {
    "q": "Who handles hosting, upgrades and security?",
    "a": "You or we do: PHP and MySQL tuning, backups, CS-Cart upgrades and add-on compatibility tested on staging. Licensed does not mean hosted."
  },
  {
    "q": "Who owns the marketplace and data?",
    "a": "You own the licence, data, server and vendor relationships. We work under your accounts and document add-ons and custom code for handover."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-box-open",
    "value": "Licensed",
    "label": "One-time product, support plans"
  },
  {
    "icon": "fa-solid fa-users",
    "value": "Multi-Vendor",
    "label": "Marketplaces built in"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "Add-ons",
    "label": "Large third-party market"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "Self-hosted",
    "label": "PHP and MySQL, yours"
  }
];

const heroChecks = [
  "CS-Cart sells what Bagisto assembles: a licensed PHP product whose Multi-Vendor edition has vendor plans, commissions, payouts and storefronts built in, with vendor support behind it",
  "Store Builder for a single shop, Multi-Vendor for a marketplace, plus B2B and mobile app options — chosen by workflow, not brochure",
  "Add-on discipline matters: the marketplace of extensions is a strength until three add-ons fight over checkout"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Marketplace launched, vendors absent",
    "body": "Software finished before seller recruitment, commissions or trust were planned."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Commission maths nobody modelled",
    "body": "Vendor plans and percentages set without payment fees, refunds or shipping."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Add-ons fighting at checkout",
    "body": "Auctions, bookings and subscriptions installed together, tested separately."
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Vendor catalogue chaos",
    "body": "Duplicate products, wild categories and no approval routine."
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Payouts by spreadsheet",
    "body": "Sellers chasing money the platform was bought to automate."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Hosting too small for vendors",
    "body": "Shared PHP hosting buckling under imports, images and search."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Upgrades postponed for years",
    "body": "Add-on compatibility feared until security forces the issue."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Theme customised beyond recognition",
    "body": "Every CS-Cart upgrade becoming a redesign."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Local payments missing",
    "body": "Vendors and buyers in your market need gateways the demo never showed."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "SEO drowned in vendor duplicates",
    "body": "Same product, twelve vendors, no canonical or category strategy."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Disputes with no policy",
    "body": "Refunds, no-shows and quality claims decided by whoever shouts loudest."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "App before liquidity",
    "body": "A mobile app for a marketplace with neither buyers nor sellers yet."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "CS-Cart Marketplace Operations",
    "href": "/ecommerce-management/",
    "body": "Vendors, approvals, commissions, payouts and disputes run daily."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketplace Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Buyer demand and vendor recruitment as two deliberate funnels."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "CS-Cart SEO",
    "href": "/ecommerce-seo/",
    "body": "Category architecture that survives vendor duplicates."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Buyer acquisition by category, vendor recruitment where supply is thin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "CRO for Buyers and Vendors",
    "href": "/conversion-rate-optimization/",
    "body": "Checkout for shoppers, onboarding and panels for sellers."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Retention and Vendor Success",
    "href": "/email-retention-marketing/",
    "body": "Repeat buyers, active sellers and lapsed-vendor programmes."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "CS-Cart Development",
    "href": "/ecommerce-development/",
    "body": "Add-ons, integrations, themes and upgrades with staging discipline."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Content and Trust Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Category guides, vendor stories and product standards."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Vendors and Catalogue",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on wooden retail shelves",
    "items": [
      "Registration, plans and approvals",
      "Category and duplicate governance",
      "Product standards and image rules",
      "Imports checked before publication"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Commissions and Payouts",
    "img": "/images/aus-ind-jewelry.webp",
    "alt": "Gold necklaces and rings arranged on cushions in a display case",
    "items": [
      "Plans, percentages and fees modelled",
      "Payout calendar and reconciliation",
      "Refunds and chargebacks allocated fairly"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders and Disputes",
    "img": "/images/b2b-hero.webp",
    "alt": "Warehouse aisle with tall racking, stacked boxes and a forklift",
    "items": [
      "Vendor SLAs and late dispatch",
      "Dispute policy applied consistently",
      "Shipping and local delivery rules"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ecommerce-seo-hero.webp",
    "alt": "Tablet showing channel performance charts and conversion metrics",
    "items": [
      "GMV, take rate and active vendors",
      "Category liquidity, supply versus demand",
      "Add-on and hosting costs beside revenue"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "SEO",
      "Google Ads",
      "Vendor recruitment",
      "Content"
    ],
    "title": "Two-Sided Traffic",
    "img": "/images/ecommerce-audit-hero.webp",
    "alt": "Team reviewing printed bar charts and reports at a desk",
    "body": "Buyers by category and sellers where shelves are empty, sequenced so neither side arrives to a ghost town."
  },
  {
    "labels": [
      "Checkout",
      "Vendor onboarding",
      "Trust"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-audit-conversion.webp",
    "alt": "Shopper holding a payment card while browsing a store on a laptop",
    "body": "Buyer checkout and vendor first-product flows, because a seller who never lists is churn."
  },
  {
    "labels": [
      "Email",
      "Vendor success",
      "Loyalty"
    ],
    "title": "Liquidity",
    "img": "/images/ecommerce-audit-paid.webp",
    "alt": "Laptop screen showing a realtime analytics overview with bar charts",
    "body": "Repeat buyers and active vendors, the only marketplace metrics that compound."
  }
];

const buildItemsA = [
  "Store Builder or Multi-Vendor selection and licensing",
  "Vendor plans, commissions, approvals and payouts",
  "Bookings, auctions or subscriptions where the model needs them",
  "Migration from WooCommerce, Magento or custom marketplaces",
  "Local payment gateways and split-payment assessment"
];

const buildItemsB = [
  "Add-on architecture with compatibility testing",
  "Custom development through proper CS-Cart patterns",
  "ERP, accounting, shipping and CRM integrations",
  "PHP, MySQL, cache and search performance",
  "Upgrades, staging, backups and security routine"
];

const journeyLabels = [
  "Category",
  "Vendor compared",
  "Basket",
  "Checkout",
  "Delivery",
  "Review"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Categories governed, duplicates tamed",
      "Search by product and vendor",
      "Filters buyers in your niche use"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Vendor rating, delivery and returns clear",
      "Price and shipping without surprises",
      "Trust badges that mean something"
    ]
  },
  {
    "title": "Vendor Flow",
    "items": [
      "Registration to first product in one sitting",
      "Panel training and import templates",
      "Payout dates stated plainly"
    ]
  },
  {
    "title": "Checkout",
    "items": [
      "Multi-vendor baskets explained",
      "Local payments and COD where needed",
      "Dispute route visible before purchase"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Email and push tools",
      "Reviews and loyalty",
      "Feeds and affiliate programmes"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "GMV and take-rate dashboards",
      "Vendor cohort reporting",
      "Search and category demand data"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "Shipping and label platforms",
      "Accounting and payout services",
      "Support desk and dispute tools"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Experience",
    "items": [
      "Search and recommendations",
      "Chat between buyers and vendors",
      "Mobile app when liquidity justifies it"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Infrastructure",
    "items": [
      "Managed PHP hosting or cloud",
      "Cache, CDN and image optimisation",
      "Backups, monitoring and security"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Liquidity audit",
    "body": "Supply, demand, commissions and whether a marketplace should exist at all."
  },
  {
    "num": "02",
    "title": "Edition and add-ons",
    "body": "Multi-Vendor scope, add-on list and custom work priced over five years."
  },
  {
    "num": "03",
    "title": "Pilot vendors",
    "body": "Real sellers listing real products on staging, payouts tested with real money rules."
  },
  {
    "num": "04",
    "title": "Launch one category",
    "body": "Depth before breadth, disputes and SLAs learned small."
  },
  {
    "num": "05",
    "title": "Recruit and demand",
    "body": "Vendor and buyer funnels balanced by category."
  },
  {
    "num": "06",
    "title": "Scale and upgrade",
    "body": "New categories, app if earned, CS-Cart upgrades kept current."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch a marketplace",
    "fit": "Multi-Vendor, vendor plans and a pilot category."
  },
  {
    "goal": "Add bookings or auctions",
    "fit": "Add-ons tested against your exact model."
  },
  {
    "goal": "Fix vendor chaos",
    "fit": "Approvals, category governance and product standards."
  },
  {
    "goal": "Automate payouts",
    "fit": "Commissions, refunds and payout calendar reconciled."
  },
  {
    "goal": "Escape WordPress vendors",
    "fit": "Migration from Dokan-style setups with data intact."
  },
  {
    "goal": "Speed up CS-Cart",
    "fit": "Hosting, MySQL, cache and image work."
  },
  {
    "goal": "Catch up upgrades",
    "fit": "Add-on compatibility and staged CS-Cart updates."
  },
  {
    "goal": "Grow liquidity",
    "fit": "Buyer demand and vendor recruitment in balance."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplace Economics First",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Add-On Discipline",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Vendor Success, Not Just Software",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Governance Routines",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Upgrade Courage",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Local Payments",
    "items": []
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "Honest Comparisons",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Your Licence, Your Data",
    "items": []
  }
];

const whyUsBodies = [
  "Take rate, payouts and liquidity before themes.",
  "Every extension justified, tested together, documented.",
  "Sellers onboarded, trained and kept active.",
  "Approvals, duplicates and disputes handled by policy.",
  "Staging and compatibility work so versions stay current.",
  "Gateways, COD and payout routes for your market.",
  "Bagisto, Dokan or SaaS recommended when they fit better.",
  "Documented build another CS-Cart team could inherit."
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
    "name": "Illustrative: Niche parts marketplace",
    "sub": "CS-Cart scenario — Multi-Vendor",
    "img": "/images/b2b-conversion.webp",
    "alt": "Colleagues reviewing documents and a laptop in a bright office",
    "challenge": "A hypothetical founder wants every category at launch with three vendors.",
    "services": "Liquidity plan, Multi-Vendor build.",
    "strategy": "Launch one deep category, pilot vendors, commissions modelled net.",
    "execution": "Approvals, payout calendar, dispute policy.",
    "result": "Illustrative outcome: a marketplace with shelves that look full; no client figures claimed.",
    "metrics": [
      {
        "value": "One",
        "label": "Deep category"
      },
      {
        "value": "Modelled",
        "label": "Take rate"
      },
      {
        "value": "Piloted",
        "label": "Vendors"
      }
    ]
  },
  {
    "name": "Illustrative: Local services and bookings",
    "sub": "CS-Cart scenario — bookings add-on",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "challenge": "An imagined services market buys add-ons before testing no-show rules.",
    "services": "Add-on assessment, payments, policy.",
    "strategy": "Test booking, cancellation and payout workflows with pilot providers.",
    "execution": "Local gateways and vendor training.",
    "result": "Illustrative outcome: software matched to the disputes that will actually happen.",
    "metrics": [
      {
        "value": "Tested",
        "label": "Bookings"
      },
      {
        "value": "Clear",
        "label": "Cancellations"
      },
      {
        "value": "Local",
        "label": "Payments"
      }
    ]
  },
  {
    "name": "Illustrative: Upgrade-fearing store",
    "sub": "CS-Cart scenario — maintenance",
    "img": "/images/bty-conversion.webp",
    "alt": "Skincare bottles, a jade roller and a compact on a white surface",
    "challenge": "A sample store runs an old CS-Cart because add-ons might break.",
    "services": "Audit, staging upgrades, performance.",
    "strategy": "Inventory add-ons, remove the dead, upgrade in stages.",
    "execution": "Backups, monitoring and update calendar.",
    "result": "Illustrative outcome: current, secure and faster without a rebuild.",
    "metrics": [
      {
        "value": "Current",
        "label": "Version"
      },
      {
        "value": "Fewer",
        "label": "Add-ons"
      },
      {
        "value": "Staged",
        "label": "Updates"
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
    <div className="csc-card-head">
      <span className="csc-tile csc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function CsCartAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero csc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">CS-Cart Agency</Pill>
              <h1>A CS-Cart Agency for Marketplaces With Actual Vendors</h1>
              <p className="lead">CS-Cart Multi-Vendor puts vendor plans, commissions, storefronts, approvals and payouts into a licensed, self-hosted PHP product. We build it, choose add-ons with restraint, and then do the harder work: recruiting vendors, governing catalogue and balancing supply with demand.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row csc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a CS-Cart audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="csc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-management-hero.webp"
                  alt="Dark warehouse aisle with racking full of boxed stock"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="csc-hero-stats">
                {heroStats.map((s) => (
                  <div className="csc-hero-stat" key={s.label}>
                    <span className="csc-hero-stat-icon">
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
      <section className="section csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>How CS-Cart marketplaces stall</h2>
            <p className="lead">Empty shelves, unmodelled commissions and add-ons fighting at checkout.</p>
          </div>
          <div className="csc-prob-grid">
            {problems.map((p) => (
              <article className="csc-prob-card" key={p.title}>
                <span className="csc-tile csc-tile-orange csc-tile-lg">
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
      <section className="section section-soft csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>CS-Cart services, buyers and vendors</h2>
            <p className="lead">Operations, two-sided marketing, SEO, development and vendor success.</p>
          </div>
          <div className="csc-services-grid">
            {services.map((s) => (
              <article className="csc-service-card" key={s.num}>
                <p className="csc-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="csc-closing">Want the maths first? A <Link href="/contact/">CS-Cart audit</Link> covers take rate and add-ons; packages on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Vendors, commissions and disputes, operated</h2>
            <p className="lead">Approvals, payouts, SLAs and disputes — the daily government of a marketplace.</p>
          </div>
          <div className="csc-ops-grid">
            {opsCards.map((c) => (
              <article className="csc-ops-card" key={c.title}>
                <Image
                  className="csc-card-img"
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
          <p className="csc-closing">Marketplace government from our <Link href="/ecommerce-management/">eCommerce management</Link> practice.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Two-sided traffic and liquidity</h2>
            <p className="lead">Buyers and sellers recruited in balance, category by category.</p>
          </div>
          <div className="csc-lanes-grid">
            {lanes.map((lane) => (
              <article className="csc-lane-card" key={lane.title}>
                <Image
                  className="csc-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="csc-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="csc-lane-label-item">
                      <h4 className="csc-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right csc-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down csc-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="csc-closing">Lanes in detail: <Link href="/ecommerce-marketing/">marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Multi-Vendor development and add-ons</h2>
            <p className="lead">Editions, add-ons, integrations and upgrades, tested together on staging.</p>
          </div>
          <Image
            className="csc-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="csc-build-intro">Ten areas we work in on CS-Cart. The add-on inventory and upgrade position are where most engagements start, because they are usually where cost and risk quietly accumulate.</p>
          <div className="csc-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="csc-closing">Engineering process: <Link href="/ecommerce-development/">eCommerce development</Link>.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section csc-page csc-navy">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion for shoppers and sellers</h2>
            <p className="lead">A vendor who never lists a product has churned; onboarding is conversion too.</p>
          </div>
          <div className="csc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="csc-journey-item">
                <h4 className="csc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right csc-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="csc-conv-grid">
            {conversionCards.map((c) => (
              <article className="csc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list csc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="csc-closing csc-closing-navy">Checkout and onboarding tested using our <Link href="/conversion-rate-optimization/">CRO method</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Systems around a licensed marketplace</h2>
            <p className="lead">Payments, shipping, accounting and hosting suited to your market.</p>
          </div>
          <div className="csc-stack-grid">
            {stackCards.map((c) => (
              <article className="csc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="csc-closing">Liquidity beats features. Ten active vendors outrank fifty add-ons.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Pilot vendors before public launch</h2>
            <p className="lead">Real sellers, real products, one deep category, then breadth.</p>
          </div>
          <div className="csc-steps-grid">
            {steps.map((s) => (
              <article className="csc-step-card" key={s.num}>
                <p className="csc-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="csc-closing">A payout calendar sellers trust is marketing you do not have to buy.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>What CS-Cart does well</h2>
            <p className="lead">Marketplace, bookings, auctions or a controlled single store.</p>
          </div>
          <div className="csc-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`csc-compare-row${i % 2 === 1 ? " csc-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why marketplace founders use us</h2>
            <p className="lead">Economics first, governance always, upgrades kept current.</p>
          </div>
          <div className="csc-why-grid">
            {whyUs.map((w, i) => (
              <article className="csc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative CS-Cart scenarios</h2>
            <p className="lead">Worked examples of typical builds. Illustrative scenarios, not named client results.</p>
          </div>
          <div className="csc-case-grid">
            {cases.map((c) => (
              <article className="csc-case-card" key={c.name}>
                <Image
                  className="csc-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="csc-case-sub">{c.sub}</p>
                <div>
                  <p className="csc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="csc-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="csc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="csc-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="csc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="csc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="csc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row csc-case-btns">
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
      <section className="section csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>CS-Cart FAQs</h2>
            <p className="lead">Licence cost, Bagisto and Dokan comparisons answered. More on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section csc-page final-cta-blue csc-cta">
        <div className="container">
          <h2>Marketplace, or just software?</h2>
          <p className="lead">Describe your vendors, commissions and first category. We will tell you whether CS-Cart Multi-Vendor fits and what liquidity will really require.</p>
          <div className="btn-row csc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a CS-Cart audit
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
