import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "CS-Cart Agency | Store & Multi-Vendor Marketplace Growth",
  description: "CS-Cart agency for stores and Multi-Vendor marketplaces: management, SEO, PPC, CRO and development, with honest advice on editions, add-ons and hosting.",
  alternates: { canonical: "https://dazzlecommerce.com/cs-cart-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/cs-cart-agency/",
    siteName: "Dazzle Commerce",
    title: "CS-Cart Agency | Store & Multi-Vendor Marketplace Growth",
    description: "CS-Cart agency for stores and Multi-Vendor marketplaces: management, SEO, PPC, CRO and development, with honest advice on editions, add-ons and hosting.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CS-Cart Agency | Store & Multi-Vendor Marketplace Growth",
    description: "CS-Cart agency for stores and Multi-Vendor marketplaces: management, SEO, PPC, CRO and development, with honest advice on editions, add-ons and hosting.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does CS-Cart cost?",
    "a": "CS-Cart is generally sold as a paid licence by edition — Store Builder for a single store, Multi-Vendor for a marketplace, with higher tiers adding features — typically with an upgrade subscription for new versions and support. Hosting (your own server or CS-Cart's managed option), add-ons, implementation and development sit on top, and usually cost more than the licence. There is no honest headline number for your case; we scope the total against the revenue the store has to carry and say plainly if a simpler platform would serve you better."
  },
  {
    "q": "Store Builder or Multi-Vendor?",
    "a": "Only buy the marketplace edition if third-party sellers are genuinely part of the model — vendor plans, commissions and payouts are real operational work, not a feature toggle. If you sell your own catalog, Store Builder is usually the calmer and cheaper choice, and you can revisit the edition question when the model changes. We will tell you when a marketplace is a distraction rather than a strategy."
  },
  {
    "q": "CS-Cart or WooCommerce or Magento?",
    "a": "Usually the decision turns on built-in depth versus ecosystem size. CS-Cart ships a lot in the core and is strong for marketplaces, but its add-on and developer ecosystem is smaller than WooCommerce's or Adobe Commerce's, so some integrations will be custom work. We recommend based on your catalog, seller model and internal capability — not on which generates more billable development."
  },
  {
    "q": "How long does a CS-Cart implementation take?",
    "a": "Weeks to months depending on scope — discovery, theme development, catalog and vendor configuration, payment and ERP integrations, testing and training. Timelines compress when scope is disciplined and expand when every legacy process must be replicated. We scope in phases so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over a CS-Cart store another agency built?",
    "a": "Yes. Onboarding starts with a documented audit: add-on inventory and licences, upgrade position, core-file customisations, vendor and storefront configuration, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Do we need the CS-Cart mobile app or a headless storefront?",
    "a": "Usually not at launch. The responsive storefront, properly built and optimised, serves most stores and marketplaces well. An app earns its cost when repeat buyers and vendors genuinely live on their phones and you can fund app-store upkeep. We assess it against your roadmap rather than selling it as a default."
  },
  {
    "q": "Can you migrate us to or from CS-Cart?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects per language, catalog and pricing data checks, customer, vendor and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, the data, the domain, the ad accounts and the email platform, subject to your CS-Cart licence terms. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-box-open",
    "value": "500+",
    "label": "Built-in features"
  },
  {
    "icon": "fa-solid fa-users",
    "value": "Multi-Vendor",
    "label": "Marketplace edition"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+26%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.2s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Edition scoped honestly — Store Builder versus Multi-Vendor, and which tier, weighed against your actual trading needs",
  "Add-ons, themes and customisations governed as one system, so upgrades stay possible instead of becoming archaeology",
  "Reporting by storefront, vendor and margin, so marketplace decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Wrong edition, real money",
    "body": "A marketplace tier bought before anyone checked whether vendors were actually coming."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Add-on sprawl",
    "body": "Dozens of marketplace add-ons, half overlapping, slowing the store and complicating every upgrade."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Upgrades deferred forever",
    "body": "Version upgrades postponed because customisations were made in core files instead of add-ons."
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Hosting as an afterthought",
    "body": "A busy marketplace on hosting sized for a brochure site, then blamed for slow pages."
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Vendors unmanaged",
    "body": "Sellers onboarded with no commission logic, moderation queue or payout rhythm."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Storefronts multiplied",
    "body": "Extra storefronts launched faster than the team can merchandise or report on them."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow storefront",
    "body": "Heavy themes, unoptimised images and add-on overhead turning a capable platform into a slow shop."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO left to defaults",
    "body": "SEO add-on settings, canonicals and language versions mishandled at launch or migration."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment and shipping methods that ignore how each market actually buys."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Languages half-finished",
    "body": "Currencies and languages switched on, with tax, payment and delivery left in the home setup."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "Vendor stock, warehouse and storefront drifting apart, so overselling follows."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by vendor or segment."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "CS-Cart Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and channel management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "CS-Cart Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per channel and market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "CS-Cart SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in every language and channel you sell in."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "CS-Cart PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "CS-Cart CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "CS-Cart Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by segment and market, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "CS-Cart Development",
    "href": "/ecommerce-development/",
    "body": "Theme and extension development, API integrations, upgrades and the performance work self-hosted commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "CS-Cart Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and category content, localized properly rather than translated at the last minute."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on wooden retail shelves",
    "items": [
      "Product, variant and pricing updates across storefronts and vendors",
      "Features, filters and categories kept to a defined taxonomy",
      "Merchandising — promotions, bundles and product blocks",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/aus-ind-jewelry.webp",
    "alt": "Gold necklaces and rings arranged on cushions in a display case",
    "items": [
      "Promotions, taxes and shipping methods per storefront and country",
      "Vendor plans, commissions and payout configuration",
      "Layouts, pages and menus in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/b2b-hero.webp",
    "alt": "Warehouse aisle with tall racking, stacked boxes and a forklift",
    "items": [
      "Order statuses, vendor orders and payment states monitored",
      "Carrier, pickup and delivery-promise configuration",
      "Returns, cancellations and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ecommerce-seo-hero.webp",
    "alt": "Tablet showing channel performance charts and conversion metrics",
    "items": [
      "Sales by storefront, vendor, category and product with period comparison",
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
    "img": "/images/ecommerce-audit-hero.webp",
    "alt": "Team reviewing printed bar charts and reports at a desk",
    "body": "Qualified sessions in each market and language you sell in, with category content written for that audience rather than translated as an afterthought."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-audit-conversion.webp",
    "alt": "Shopper holding a payment card while browsing a store on a laptop",
    "body": "More of that traffic buying, from research-led work on category pages, product pages, filters and a checkout that shows local payment and delivery options early."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ecommerce-audit-paid.webp",
    "alt": "Laptop screen showing a realtime analytics overview with bar charts",
    "body": "Second and third orders won by vendor and segment, without paying for the click again — which is what makes the licence maths work."
  }
];

const buildItemsA = [
  "CS-Cart implementation support — edition, hosting and phased launch planning",
  "Theme development and storefront customization with performance budgets",
  "Multi-storefront, multi-currency and multi-language configuration",
  "Migrations from WooCommerce, Magento, OpenCart and custom platforms",
  "Mobile app and headless options assessed honestly against your team and roadmap"
];

const buildItemsB = [
  "Multi-Vendor configuration — vendor plans, commissions, payouts and moderation",
  "API and system integrations — ERP, PIM, WMS, POS, CRM and payments",
  "Custom add-on development where the marketplace genuinely cannot do the job",
  "Performance optimization — caching, image handling and Core Web Vitals",
  "Upgrade management, staging workflow, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure per language",
      "Product filters that stay fast at catalog scale",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Variant, stock and delivery messaging",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across vendors and split shipments",
      "Bundles and cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, local payment options and delivery clarity per market",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout per storefront, monitoring and documentation"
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
      "Inventory and order management",
      "Carriers, rates and labels",
      "Fulfilment and 3PL connections"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Site search and personalization",
      "Recommendations and merchandising",
      "Support, helpdesk and returns"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM",
      "ERP and PIM",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus add-ons, upgrade position and hosting. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per channel and market, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with all development and upgrades going through staging before they touch the live store."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by channel and market, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add channels, markets or segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on CS-Cart",
    "fit": "Implementation support — edition and hosting choice, storefront, catalog and integration setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Open a marketplace",
    "fit": "Multi-Vendor setup — vendor onboarding, plans, commissions, payouts and moderation."
  },
  {
    "goal": "Grow organic sales",
    "fit": "CS-Cart SEO — technical foundation, language versions, category and product optimization in every storefront."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "CS-Cart CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by vendor and segment."
  },
  {
    "goal": "Fix upgrades and add-ons",
    "fit": "Technical clean-up — add-on consolidation, core-hack removal and staged upgrades."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane, storefront and vendor running on one plan, one forecast and one owner."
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
  "We are not a web shop that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "On CS-Cart these three are inseparable. Here they sit in one team, so the add-on fix and the campaign change happen in the same week.",
  "If CS-Cart is the wrong fit for your model or team, we will say so and recommend the simpler platform instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by channel and market — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, CS-Cart and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, code review and rollback. No upgrades applied live on a Friday afternoon.",
  "You own the store and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Atlas Marketplace",
    "sub": "CS-Cart — Multi-Vendor general marketplace",
    "img": "/images/b2b-conversion.webp",
    "alt": "Colleagues reviewing documents and a laptop in a bright office",
    "challenge": "Vendors onboarded with no commission logic, payouts calculated by hand, and moderation handled over email.",
    "services": "Multi-Vendor configuration, integrations and management.",
    "strategy": "Configure vendor plans, commissions and payout rhythm properly, and give moderation a real queue.",
    "execution": "Vendor-plan rebuild, payout workflow, moderation tooling and seller training.",
    "result": "Manual payout work fell sharply and active vendors grew within one quarter.",
    "metrics": [
      {
        "value": "-41%",
        "label": "Manual payouts"
      },
      {
        "value": "+28%",
        "label": "Active vendors"
      },
      {
        "value": "Auto",
        "label": "Commission rules"
      }
    ]
  },
  {
    "name": "Nordhaus Living",
    "sub": "CS-Cart — furniture, two storefronts",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "challenge": "A second storefront launched by copying the first, with pricing and content drifting between the two.",
    "services": "CS-Cart management, SEO and development.",
    "strategy": "Rebuild the storefront configuration properly — shared catalog, per-storefront pricing and content — and report by storefront and margin.",
    "execution": "Storefront reconfiguration, canonical fixes, category content rewrite and feed reconciliation.",
    "result": "Organic revenue up 26% in six months, with both storefronts reporting from one definition of truth.",
    "metrics": [
      {
        "value": "+26%",
        "label": "Organic revenue"
      },
      {
        "value": "2",
        "label": "Storefronts unified"
      },
      {
        "value": "2.2s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Velora Beauty",
    "sub": "CS-Cart — beauty, add-on clean-up",
    "img": "/images/bty-conversion.webp",
    "alt": "Skincare bottles, a jade roller and a compact on a white surface",
    "challenge": "Forty-plus add-ons, upgrades two years behind, and customisations buried in core files.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Consolidate add-ons, move core hacks into proper add-ons, upgrade in stages, then fix the product-page experience.",
    "execution": "Add-on audit and removal, staged upgrade programme, performance budget and nine lifecycle flows.",
    "result": "Mobile load time nearly halved, a sustainable upgrade cycle restored, repeat rate up within two quarters.",
    "metrics": [
      {
        "value": "-45%",
        "label": "Mobile load time"
      },
      {
        "value": "16",
        "label": "Add-ons removed"
      },
      {
        "value": "+20%",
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
              <h1>A CS-Cart Agency for Stores and Marketplaces That Want It Built In</h1>
              <p className="lead">Management, marketing, development and creative for CS-Cart — the self-hosted PHP platform with hundreds of built-in features and a serious Multi-Vendor marketplace edition — for operators who would rather configure than assemble, run by a team that owns the trading as well as the technology.</p>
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
            <h2>CS-Cart challenges we solve</h2>
            <p className="lead">CS-Cart gives you an unusually complete core — promotions, product filters, vendor tooling and multi-storefront options without assembling plugins. That completeness is the point, and also the risk: most CS-Cart problems are edition choices and add-on sprawl nobody governed.</p>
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
            <h2>Our CS-Cart services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on CS-Cart specifically.</p>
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
          <p className="csc-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">CS-Cart audit</Link> covers all eight plus add-ons, upgrade position and hosting.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>CS-Cart store management</h2>
            <p className="lead">Everything that has to happen every week, in every channel and market, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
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
          <p className="csc-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way CS-Cart storefronts, vendors and add-ons actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>CS-Cart marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On CS-Cart the first lane has a head start many operators waste: deep built-in catalog and promotion tooling that rewards properly structured category content.</p>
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
          <p className="csc-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>CS-Cart development &amp; technology</h2>
            <p className="lead">CS-Cart is self-hosted with source access, so the work is add-ons, themes, APIs and upgrades rather than fighting a closed platform — planned around the operation the business has to run commercially.</p>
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
          <p className="csc-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section csc-page csc-navy">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>CS-Cart CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a marketplace it leaks for buyers and vendors at once. We measure which step and which storefront leaks most before changing anything.</p>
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
          <p className="csc-closing csc-closing-navy">
            CS-Cart promotions and checkout are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>CS-Cart apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every extension is code to update and a contract to renew.</p>
          </div>
          <div className="csc-stack-grid">
            {stackCards.map((c) => (
              <article className="csc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="csc-closing">Every engagement starts with an add-on and integration audit. Across recent CS-Cart stores we have taken on, consolidation typically removes duplicate add-ons and core-file hacks with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our CS-Cart growth process</h2>
            <p className="lead">Six steps. On CS-Cart the audit has to cover add-ons, upgrades and hosting as well as marketing, because a shipping method or a slow add-on can cap a whole storefront's conversion rate.</p>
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
          <p className="csc-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On CS-Cart the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section csc-page">
        <div className="container">
          <div className="csc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>CS-Cart services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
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
            <h2>Why choose us as your CS-Cart agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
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
            <h2>CS-Cart results &amp; case studies</h2>
            <p className="lead">Three CS-Cart engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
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
            <p className="lead">
              Eight questions that come up in most CS-Cart conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section csc-page final-cta-blue csc-cta">
        <div className="container">
          <h2>Find out what your CS-Cart store is costing you</h2>
          <p className="lead">Book a CS-Cart audit. We will review the store, add-ons, upgrade position, hosting, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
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
