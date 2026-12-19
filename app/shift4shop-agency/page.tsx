import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Shift4Shop Agency | Store Management, SEO & Growth",
  description: "Shift4Shop agency for hosted stores: management, SEO, PPC, CRO and theme work, with honest advice on plans, payments, apps and when to migrate.",
  alternates: { canonical: "https://dazzlecommerce.com/shift4shop-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/shift4shop-agency/",
    siteName: "Dazzle Commerce",
    title: "Shift4Shop Agency | Store Management, SEO & Growth",
    description: "Shift4Shop agency for hosted stores: management, SEO, PPC, CRO and theme work, with honest advice on plans, payments, apps and when to migrate.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shift4Shop Agency | Store Management, SEO & Growth",
    description: "Shift4Shop agency for hosted stores: management, SEO, PPC, CRO and theme work, with honest advice on plans, payments, apps and when to migrate.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Shift4Shop cost?",
    "a": "Shift4Shop is sold on tiered monthly plans, with pricing and included features that change over time, and some arrangements tie plan value to using Shift4 payment processing. The honest total is plan plus payment processing, apps, theme work and any premium services. We model that total against your order value and volume before recommending a tier — and check the current published terms rather than quoting a stale headline price."
  },
  {
    "q": "Is Shift4Shop the same as 3dcart?",
    "a": "Yes — Shift4Shop is the renamed 3dcart platform, acquired by Shift4. Long-running stores may still carry old 3dcart-era themes, settings and URLs. We audit what survived the rename before changing anything, because legacy configuration is where odd checkout and SEO behaviour usually hides."
  },
  {
    "q": "Shift4Shop or Shopify or BigCommerce?",
    "a": "Shift4Shop is feature-rich for a hosted platform and can suit merchants who want a lot built in. Shopify generally offers a larger app and partner ecosystem; BigCommerce is often stronger for bigger, more complex catalogs. The right answer depends on your products, integrations and how much customisation you truly need — we will say plainly if you have outgrown Shift4Shop."
  },
  {
    "q": "Do we have to use Shift4 for payments?",
    "a": "Not necessarily, but plan economics may reward it, and gateway choice affects fees, checkout options and support. We compare total processing cost, wallet support and chargeback handling before you commit, rather than treating the bundled option as automatically cheapest."
  },
  {
    "q": "Can you take over a Shift4Shop store someone else built?",
    "a": "Yes. Onboarding starts with a documented audit: theme and custom code, plan and payment setup, catalog structure, promotions, apps, tracking and search visibility. You keep that document whether or not we continue together."
  },
  {
    "q": "How good is Shift4Shop for SEO?",
    "a": "The platform gives you the basics — editable titles, URLs, redirects and content pages — but results depend on category structure, duplicate variant URLs, faceted pages and content quality. We fix the technical layer first, then build category content that can actually rank."
  },
  {
    "q": "Can you migrate us to or from Shift4Shop?",
    "a": "Both directions. Migrations are scoped with URL mapping and redirects, catalog and customer data checks, payment and shipping reconfiguration, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, domain, data, ad accounts and email platform, subject to your Shift4Shop plan contract. We work under our own logins, and if we part ways our access is removed and everything stays documented with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Hosted",
    "label": "No servers to run"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Payments",
    "label": "Shift4 & gateways"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+27%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.6s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Plan and payment setup checked against your order volume — including what the bundled processing really costs you",
  "Catalog, promotions and abandoned-cart tools configured as one operation, not switched on and forgotten",
  "Reporting by category, campaign and margin, so a feature-rich admin still answers simple trading questions"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Plan value nobody checked",
    "body": "A tier chosen at launch and never revisited, while payment terms quietly decide what the store really costs."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Features switched on, not configured",
    "body": "Promotions, loyalty, gift certificates and abandoned-cart tools enabled with defaults that were never thought through."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Legacy 3dcart baggage",
    "body": "Old themes, scripts and URL habits from the 3dcart era still shaping how the store renders and ranks."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Catalog structure drift",
    "body": "Categories and option sets added ad hoc until shoppers and search engines both struggle to find products."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Promotions that leak margin",
    "body": "Coupon and sale rules stacking in ways nobody intended, discovered at month-end rather than at checkout."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Content pages gone stale",
    "body": "Buying guides and landing pages built once, then left while campaigns point at generic category pages."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow theme, heavy images",
    "body": "A dated template plus unoptimised media turning a capable hosted store into a slow shop window."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO basics half-done",
    "body": "Duplicate variant URLs, thin categories and missing redirects quietly capping organic growth."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout and payment friction",
    "body": "Wallet options, shipping rates and tax settings that do not match how your customers actually buy."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong first orders, weak repeat. No lifecycle automation by category or purchase history."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "Inventory, marketplaces and the storefront drifting apart, so overselling and cancellations follow."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A theme freelancer, a PPC contractor and an internal team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Shift4Shop Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, promotion and merchandising management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Shift4Shop Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and content, planned around your margins and seasons."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Shift4Shop SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization — URLs, redirects, faceted pages and content that earns rankings."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Shift4Shop PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Shift4Shop CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Shift4Shop Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by category and purchase history, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Shift4Shop Development",
    "href": "/ecommerce-development/",
    "body": "Theme customisation, app and API integrations, and the performance work a hosted store still needs."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Shift4Shop Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and landing-page content written for buyers, not stuffed for search engines."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "items": [
      "Product, option-set and pricing updates with a defined taxonomy",
      "Categories, filters and search kept tidy as the range grows",
      "Merchandising — featured products, cross-sells and accessories",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "items": [
      "Promotions, coupons and sale rules checked for margin leaks",
      "Shipping, tax and payment settings reviewed per market",
      "Content pages, navigation and landing pages kept current"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-development-kitchenary-desktop.webp",
    "alt": "Laptop showing a cookware storefront on a kitchen counter with copper pans",
    "items": [
      "Order states, payment status and fraud flags monitored",
      "Carrier, pickup and delivery-promise configuration",
      "Returns, cancellations and exceptions reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands holding a branded delivery box, the unboxing moment that sets up a second order",
    "items": [
      "Sales by category, product and campaign with period comparison",
      "Conversion rate, AOV, sessions and repeat rate",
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
    "body": "Qualified sessions from search, shopping ads and content, landing on categories structured the way buyers actually browse — not the way the catalog was first uploaded."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers comparing a fashion product on a phone with a payment card in hand",
    "body": "More of that traffic buying, from research-led work on category pages, product options, search and a checkout with the payment choices your customers expect."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ret-email.webp",
    "alt": "Close-up of a smartphone showing an email inbox, where lifecycle marketing actually lands",
    "body": "Second and third orders won by category and purchase history, using the platform's built-in tools plus proper email automation — without paying for the click again."
  }
];

const buildItemsA = [
  "Store setup and relaunch support — plan, payments and phased go-live planning",
  "Theme customisation within what the platform allows, with performance budgets",
  "Catalog, option-set and category architecture that scales with the range",
  "Migrations from WooCommerce, Magento, Wix and legacy 3dcart setups",
  "Multi-channel selling configuration for marketplaces and social shops"
];

const buildItemsB = [
  "API and app integrations — shipping, accounting, CRM and email platforms",
  "Custom code and scripts audited, documented and kept to a minimum",
  "Performance optimization against Core Web Vitals and real device data",
  "Tracking, feeds and server-side events reconciled with ad platforms",
  "Ongoing admin, security hygiene and platform-change monitoring"
];

const journeyLabels = [
  "Homepage",
  "Category",
  "Product",
  "Cart",
  "Checkout",
  "Purchase"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure shoppers can scan",
      "Search and filtering that stays fast",
      "Category layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Option, stock and delivery messaging",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour with promotions applied correctly",
      "Accessories and cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, wallet options and delivery clarity",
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
      "Accounting and reconciliation",
      "Marketplace channel management"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus plan, payment terms, theme code and apps. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with theme and setting changes tested before they touch live trading."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add channels or markets once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Shift4Shop",
    "fit": "Setup support — plan and payment choice, theme, catalog and shipping configuration, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Cut platform and payment costs",
    "fit": "Plan and processing review — total cost modelled against volume, with the trade-offs stated plainly."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Shift4Shop SEO — technical clean-up, category architecture and content in the areas buyers search."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Shift4Shop CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by category and purchase history."
  },
  {
    "goal": "Modernise a legacy store",
    "fit": "Theme refresh and legacy clean-up — old scripts, settings and URLs audited before anything is rebuilt."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane and channel running on one plan, one forecast and one owner."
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
    "title": "Careful Change Management",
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
  "On a hosted platform these three are inseparable. Here they sit in one team, so the theme fix and the campaign change happen in the same week.",
  "If Shift4Shop's ecosystem or customisation limits are holding you back, we will say so and scope the migration instead of selling workarounds.",
  "We report contribution after ad spend, processing fees and COGS — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, the store and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Settings, promotions and theme changes documented and tested. No coupon rules edited live on a Friday afternoon.",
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
    "name": "Harbor & Pine",
    "sub": "Shift4Shop — home goods, legacy 3dcart store",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "challenge": "A decade-old store still running a legacy theme, with duplicate variant URLs and categories nobody had restructured since launch.",
    "services": "Shift4Shop management, SEO and theme work.",
    "strategy": "Modernise the theme, rebuild category architecture and fix the URL layer before spending more on ads.",
    "execution": "Theme refresh, redirect map, category content rewrite and feed reconciliation.",
    "result": "Organic revenue up 27% in six months, with mobile conversion close to desktop for the first time.",
    "metrics": [
      {
        "value": "+27%",
        "label": "Organic revenue"
      },
      {
        "value": "-38%",
        "label": "Duplicate URLs"
      },
      {
        "value": "2.6s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "VoltEdge Supply",
    "sub": "Shift4Shop — electronics accessories",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "challenge": "Promotion rules stacking unpredictably, so headline sales growth hid shrinking margin on best-selling lines.",
    "services": "Store operations, PPC and CRO.",
    "strategy": "Audit every promotion and coupon interaction, then rebuild paid campaigns around contribution margin.",
    "execution": "Promotion clean-up, margin-based campaign restructure and product-page testing.",
    "result": "Margin per order recovered within one quarter while revenue held steady.",
    "metrics": [
      {
        "value": "+19%",
        "label": "Margin per order"
      },
      {
        "value": "14",
        "label": "Rules removed"
      },
      {
        "value": "+12%",
        "label": "Conversion rate"
      }
    ]
  },
  {
    "name": "Verdano Pantry",
    "sub": "Shift4Shop — specialty foods, repeat purchase",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "challenge": "Strong first orders from search, almost no repeat — no lifecycle email and loyalty tools switched on but unused.",
    "services": "Email & retention, management and creative.",
    "strategy": "Build lifecycle flows by product category and make the built-in loyalty tools worth using.",
    "execution": "Nine automated flows, replenishment timing by product, and a monthly content cadence.",
    "result": "Repeat rate up within two quarters and email became a top-three revenue channel.",
    "metrics": [
      {
        "value": "+24%",
        "label": "Repeat rate"
      },
      {
        "value": "9",
        "label": "Flows live"
      },
      {
        "value": "Top 3",
        "label": "Email channel"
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
    <div className="sh4-card-head">
      <span className="sh4-tile sh4-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function Shift4ShopAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sh4-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Shift4Shop Agency</Pill>
              <h1>A Shift4Shop Agency for Merchants Who Want the Features to Actually Pay</h1>
              <p className="lead">Management, marketing, theme work and creative for Shift4Shop — the hosted platform formerly known as 3dcart — run by a team that treats plan economics, payment processing and catalog structure as trading decisions, not admin settings.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sh4-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shift4Shop audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sh4-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bigcommerce-hero.webp"
                  alt="Online store owner checking a parcel beside a laptop and packed orders"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sh4-hero-stats">
                {heroStats.map((s) => (
                  <div className="sh4-hero-stat" key={s.label}>
                    <span className="sh4-hero-stat-icon">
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
      <section className="section sh4-page">
        <div className="container">
          <div className="sh4-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Shift4Shop challenges we solve</h2>
            <p className="lead">Shift4Shop packs a lot into a hosted store — promotions, loyalty, abandoned-cart tools, multi-channel selling. Most of what goes wrong is that richness: features enabled with defaults, legacy 3dcart configuration, and nobody checking what the plan and payments really cost.</p>
          </div>
          <div className="sh4-prob-grid">
            {problems.map((p) => (
              <article className="sh4-prob-card" key={p.title}>
                <span className="sh4-tile sh4-tile-orange sh4-tile-lg">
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
      <section className="section section-soft sh4-page">
        <div className="container">
          <div className="sh4-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Shift4Shop services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Shift4Shop specifically.</p>
          </div>
          <div className="sh4-services-grid">
            {services.map((s) => (
              <article className="sh4-service-card" key={s.num}>
                <p className="sh4-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sh4-closing">Not sure where the money is leaking? A <Link href="/contact/">Shift4Shop audit</Link> covers all eight plus plan and payment terms. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft sh4-page">
        <div className="container">
          <div className="sh4-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Shift4Shop store management</h2>
            <p className="lead">Everything that has to happen every week — catalog, promotions, orders, content — whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="sh4-ops-grid">
            {opsCards.map((c) => (
              <article className="sh4-ops-card" key={c.title}>
                <Image
                  className="sh4-card-img"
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
          <p className="sh4-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Shift4Shop promotions, catalogs and orders actually behave.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section sh4-page">
        <div className="container">
          <div className="sh4-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Shift4Shop marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Shift4Shop the head start many merchants waste is the built-in toolkit: promotions, loyalty and cart recovery that only pay when they are configured around margin.</p>
          </div>
          <div className="sh4-lanes-grid">
            {lanes.map((lane) => (
              <article className="sh4-lane-card" key={lane.title}>
                <Image
                  className="sh4-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="sh4-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="sh4-lane-label-item">
                      <h4 className="sh4-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right sh4-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down sh4-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="sh4-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft sh4-page">
        <div className="container">
          <div className="sh4-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Shift4Shop development &amp; technology</h2>
            <p className="lead">Shift4Shop is hosted, so the work is theme, settings, apps and APIs rather than servers — planned around what the platform genuinely allows, and honest about where it stops.</p>
          </div>
          <Image
            className="sh4-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Developer editing code on a laptop screen"
            width={1920}
            height={960}
          />
          <p className="sh4-build-intro">Ten areas we work in on Shift4Shop. Plan, payment and legacy-configuration audits are where most engagements start, because that is where cost and risk quietly accumulate.</p>
          <div className="sh4-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="sh4-closing">The full engineering process and QA approach sits on our <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section sh4-page sh4-navy">
        <div className="container">
          <div className="sh4-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Shift4Shop CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a promotion-heavy store it leaks margin as well as customers. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="sh4-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sh4-journey-item">
                <h4 className="sh4-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right sh4-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sh4-conv-grid">
            {conversionCards.map((c) => (
              <article className="sh4-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sh4-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sh4-closing sh4-closing-navy">Shift4Shop promotions and checkout settings are configurable enough to help or to hurt. We change them against evidence, using the method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section sh4-page">
        <div className="container">
          <div className="sh4-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Shift4Shop apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every app is a subscription to renew and a setting that can break.</p>
          </div>
          <div className="sh4-stack-grid">
            {stackCards.map((c) => (
              <article className="sh4-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sh4-closing">Every engagement starts with an app and settings audit. Across recent Shift4Shop stores we have taken on, consolidation typically removes duplicate tools and forgotten subscriptions with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft sh4-page">
        <div className="container">
          <div className="sh4-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Shift4Shop growth process</h2>
            <p className="lead">Six steps. On Shift4Shop the audit has to cover plan, payments and legacy configuration as well as marketing, because a promotion rule or a dated theme can cap a whole category's margin.</p>
          </div>
          <div className="sh4-steps-grid">
            {steps.map((s) => (
              <article className="sh4-step-card" key={s.num}>
                <p className="sh4-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sh4-closing">The audit covers store, SEO, paid media, CRO, retention and platform costs together. On Shift4Shop the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section sh4-page">
        <div className="container">
          <div className="sh4-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Shift4Shop services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="sh4-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`sh4-compare-row${i % 2 === 1 ? " sh4-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft sh4-page">
        <div className="container">
          <div className="sh4-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Shift4Shop agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="sh4-why-grid">
            {whyUs.map((w, i) => (
              <article className="sh4-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section sh4-page">
        <div className="container">
          <div className="sh4-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Shift4Shop results &amp; case studies</h2>
            <p className="lead">Three Shift4Shop engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="sh4-case-grid">
            {cases.map((c) => (
              <article className="sh4-case-card" key={c.name}>
                <Image
                  className="sh4-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="sh4-case-sub">{c.sub}</p>
                <div>
                  <p className="sh4-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sh4-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sh4-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sh4-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="sh4-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sh4-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sh4-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sh4-case-btns">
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
      <section className="section sh4-page">
        <div className="container">
          <div className="sh4-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Shift4Shop FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Shift4Shop conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section sh4-page final-cta-blue sh4-cta">
        <div className="container">
          <h2>Find out what your Shift4Shop store is costing you</h2>
          <p className="lead">Book a Shift4Shop audit. We will review the store, plan and payment terms, catalog, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sh4-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shift4Shop audit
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
