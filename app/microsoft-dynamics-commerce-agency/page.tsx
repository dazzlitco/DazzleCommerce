import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Microsoft Dynamics Commerce Agency | Dynamics 365 Growth",
  description: "Microsoft Dynamics 365 Commerce agency: unified POS and e-commerce management, SEO, PPC and CRO, with honest advice on licensing, add-ons and partner cost.",
  alternates: { canonical: "https://dazzlecommerce.com/microsoft-dynamics-commerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/microsoft-dynamics-commerce-agency/",
    siteName: "Dazzle Commerce",
    title: "Microsoft Dynamics Commerce Agency | Dynamics 365 Growth",
    description: "Microsoft Dynamics 365 Commerce agency: unified POS and e-commerce management, SEO, PPC and CRO, with honest advice on licensing, add-ons and partner cost.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Microsoft Dynamics Commerce Agency | Dynamics 365 Growth",
    description: "Microsoft Dynamics 365 Commerce agency: unified POS and e-commerce management, SEO, PPC and CRO, with honest advice on licensing, add-ons and partner cost.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Microsoft Dynamics 365 Commerce cost?",
    "a": "Generally it is licensed per user for the core Commerce capability, with tenant-level add-ons for e-commerce and for headless storefronts, on top of whatever Dynamics 365 Finance or Supply Chain licensing the back office already carries. Published prices vary by market and agreement, so treat any headline number as indicative and confirm with Microsoft or your licensing partner. Implementation, integration and partner support usually cost more than the licences. We scope total cost against the revenue the operation has to carry."
  },
  {
    "q": "Is Dynamics 365 Commerce right without physical stores?",
    "a": "Rarely. Its strength is unifying POS, online, call centre and order management on one retail back office. A purely online brand usually gets there faster and cheaper on Shopify Plus, Adobe Commerce or a headless stack. If you have stores, warehouses and a Dynamics back office, the calculus flips — and we will show you the maths either way."
  },
  {
    "q": "Dynamics 365 Commerce or Shopify Plus or Adobe Commerce?",
    "a": "Shopify Plus trades control for speed and simplicity and has no native POS estate of this depth. Adobe Commerce is the heavier open enterprise option. Dynamics 365 Commerce wins when unified retail operations and the Microsoft estate matter more than storefront agility. We recommend based on your channels, back office and internal capability — not on which generates more billable development."
  },
  {
    "q": "How long does a Dynamics 365 Commerce implementation take?",
    "a": "Months, typically — discovery, licensing and environment setup, channel and POS configuration, catalog and pricing, Finance and warehouse integrations, testing and store training. Timelines compress when scope is disciplined and expand when every legacy retail process must be replicated. We scope in phases so trading starts on a solid core."
  },
  {
    "q": "Can you take over a Dynamics 365 Commerce estate another partner built?",
    "a": "Yes. Onboarding starts with a documented audit: licensing position, extension inventory, channel and fulfilment configuration, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Do we need the headless add-on?",
    "a": "Usually not at first. The standard storefront and site builder, properly built and optimised, serve most retailers well. Headless earns its tenant cost when you have multiple frontends, an app, or a team that genuinely wants a separate frontend stack. We assess it against your roadmap rather than selling it as a default."
  },
  {
    "q": "Can you migrate us to or from Dynamics 365 Commerce?",
    "a": "Both directions, including legacy POS and retail platforms. Migrations are scoped as projects with URL mapping and redirects per language, catalog and pricing data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the data, the domain, the ad accounts and the email platform, subject to your Microsoft licensing agreement. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-cash-register",
    "value": "POS",
    "label": "And online, one platform"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "DOM",
    "label": "Distributed order mgmt"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+27%",
    "label": "Omnichannel revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.5s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Licensing scoped honestly — per-user Dynamics 365 Commerce licences plus e-commerce and headless tenant add-ons, weighed against actual trading needs",
  "POS, online storefront, pricing, promotions and inventory configured as one operation, not separate channels that happen to share a logo",
  "Reporting by channel, store and margin, so omnichannel decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Licence cost, unclear return",
    "body": "Per-user licences and tenant add-ons renewed before anyone checked which capabilities the business actually uses."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Partner dependency",
    "body": "Every change routed through an implementation partner's queue, at partner rates, with trading waiting."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Updates and extensions deferred",
    "body": "Dynamics updates and custom extensions drifting until a forced upgrade becomes a project of its own."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "POS and online out of step",
    "body": "Store and web pricing, promotions and stock disagreeing, so customers are quoted two versions of the truth."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "B2B rules in spreadsheets",
    "body": "Customer-specific pricing, approvals and quotes maintained outside the platform bought to handle them."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Storefront content gone stale",
    "body": "Site-builder pages built at launch and never touched, while campaigns point at generic category pages."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow storefront",
    "body": "Heavy modules, unoptimised media and integration overhead turning an enterprise platform into a slow shop window."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in migration",
    "body": "URL structure, canonicals and language versions mishandled moving from a legacy retail platform."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment, pickup and delivery options that ignore how each market actually buys."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Loyalty without lifecycle",
    "body": "A loyalty programme collecting points while email and retention automation sit unbuilt."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "Warehouse, store and online inventory drifting apart, so endless-aisle promises end in cancellations."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "An implementation partner, a marketing freelancer and an internal retail team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Dynamics 365 Commerce Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day storefront, catalog, merchandising and channel management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Dynamics 365 Commerce Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and in-store, planned per channel and market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Dynamics 365 Commerce SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in every language and market you sell in."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Dynamics 365 Commerce PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Dynamics 365 Commerce CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart, pickup and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Dynamics 365 Commerce Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and loyalty activation by customer segment, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Dynamics 365 Commerce Development",
    "href": "/ecommerce-development/",
    "body": "Storefront modules, API integrations, extensions and the release discipline enterprise commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Dynamics 365 Commerce Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and site-builder content, localized properly rather than translated at the last minute."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and a resistance band laid out on a wooden surface",
    "items": [
      "Product, variant and pricing updates across channels",
      "Categories, attributes and assortments kept to a defined taxonomy",
      "Merchandising — cross-sells, accessories and endless-aisle ranges",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/aus-ind-beauty.webp",
    "alt": "Shelves of blue and white skincare products in a bright store",
    "items": [
      "Pricing, promotions and loyalty configuration per channel",
      "POS, pickup, ship-from-store and returns setup",
      "Site-builder pages and navigation in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-growth-assessment-stock-check.webp",
    "alt": "An inspector checking stock with a clipboard",
    "items": [
      "Distributed order management rules and fulfilment monitoring",
      "Carrier, pickup and delivery-promise configuration",
      "Returns, cancellations and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "items": [
      "Sales by channel, store, category and product with period comparison",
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
    "img": "/images/ecommerce-marketing-hero.webp",
    "alt": "Marketing team reviewing strategy at a whiteboard",
    "body": "Qualified sessions in each market, with local inventory, store pages and category content written for that audience rather than translated as an afterthought."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-growth-assessment-checkout.webp",
    "alt": "Laptop showing an online checkout order summary page",
    "body": "More of that traffic buying, from research-led work on category pages, product pages, search and a checkout that shows pickup and delivery options early."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/bty-acquisition.webp",
    "alt": "Beauty shopper holding an open compact",
    "body": "Second and third orders won by segment and loyalty tier, across store and online, without paying for the click again."
  }
];

const buildItemsA = [
  "Dynamics 365 Commerce implementation support — licensing, environments and phased launch planning",
  "Storefront theming and module development with performance budgets",
  "Multi-language, multi-currency and multi-entity channel configuration",
  "Migrations from legacy POS, Magento, Salesforce and custom retail platforms",
  "Headless storefront options assessed honestly against your team and roadmap"
];

const buildItemsB = [
  "B2B configuration — customer-specific pricing, approvals and quote flows",
  "API and system integrations — Finance, Supply Chain, WMS, CRM and payments",
  "Custom extensions where standard capability genuinely cannot do the job",
  "Performance optimization against Core Web Vitals and real device data",
  "Update management, sandbox workflow, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure per language",
      "Search and filtering that stays fast",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Variant, store-stock and delivery messaging",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across pickup and delivery fulfilment",
      "Accessories and cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, local payment options and delivery clarity per market",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout per channel, monitoring and documentation"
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
      "CRM and Customer Insights",
      "Finance and Supply Chain",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Storefront, POS, catalog, SEO, paid media, CRO and retention, plus licensing, extension inventory and integrations. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per channel, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with changes going through sandbox environments before they touch live trading."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by channel, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add markets, stores or B2B segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Dynamics 365 Commerce",
    "fit": "Implementation support — licensing and environment setup, storefront and POS configuration, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Unify store and online",
    "fit": "Omnichannel programme — shared pricing, promotions, inventory and loyalty across POS and web."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Dynamics 365 Commerce SEO — technical foundation, local and category optimization in every market."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed and local-inventory hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Dynamics 365 Commerce CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows, loyalty activation and segmentation by customer group."
  },
  {
    "goal": "Cut licensing and extension waste",
    "fit": "Technical clean-up — licence review, extension consolidation and performance work in sandbox first."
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
  "We are not a web shop that also does stores. Every client sells products online and, here, in physical retail too.",
  "On Dynamics 365 Commerce these three are inseparable. Here they sit in one team, so the fulfilment fix and the campaign change happen in the same week.",
  "If Dynamics 365 Commerce is the wrong fit — no POS estate, no Dynamics back office — we will say so and recommend the simpler platform instead.",
  "We report contribution after ad spend and COGS, by channel and store — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Dynamics 365 and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Sandbox environments, version control, code review and rollback. No changes applied live on a Friday afternoon.",
  "You own the data and the accounts, subject to your Microsoft contract. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Trailhead Outdoor",
    "sub": "Dynamics 365 Commerce — retail stores and online",
    "img": "/images/aus-ind-sports.webp",
    "alt": "Athletes training with resistance equipment in a gym",
    "challenge": "Store and online pricing disagreed weekly, pickup stock was unreliable, and the loyalty programme collected points nobody redeemed.",
    "services": "Dynamics 365 Commerce management, CRO and email & retention.",
    "strategy": "Unify pricing and promotions across POS and web, fix store-stock accuracy, then activate loyalty with lifecycle flows.",
    "execution": "Channel configuration rebuild, distributed order rules, pickup journey redesign and twelve lifecycle flows.",
    "result": "Omnichannel revenue up 27% in eight months, with pickup orders growing fastest.",
    "metrics": [
      {
        "value": "+27%",
        "label": "Omnichannel revenue"
      },
      {
        "value": "+38%",
        "label": "Pickup orders"
      },
      {
        "value": "2.5s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Meridian Home",
    "sub": "Dynamics 365 Commerce — furniture, B2B trade",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "challenge": "Trade pricing maintained in spreadsheets, quotes handled by email, and a B2B capability nobody had configured.",
    "services": "B2B configuration, integrations and management.",
    "strategy": "Configure customer-specific pricing, approvals and quote flows properly, and connect Finance so prices stop drifting.",
    "execution": "B2B setup, Finance price integration, customer-group migration and approval workflow training.",
    "result": "Manual quote handling fell sharply and trade repeat ordering moved online within one quarter.",
    "metrics": [
      {
        "value": "-44%",
        "label": "Manual quotes"
      },
      {
        "value": "+25%",
        "label": "Trade repeat rate"
      },
      {
        "value": "ERP",
        "label": "Prices synced"
      }
    ]
  },
  {
    "name": "Verdano Pantry",
    "sub": "Dynamics 365 Commerce — grocery, licence review",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "challenge": "Per-user licences and add-ons renewed on autopilot, extensions overlapping, and a storefront slow enough to hurt conversion.",
    "services": "Development, licensing review and SEO.",
    "strategy": "Audit licences and extensions first, consolidate, then fix the product-page experience the speed work exposed.",
    "execution": "Licence and extension audit, staged consolidation, performance budget and category content rewrite.",
    "result": "Licence waste removed, mobile load time cut, organic revenue up within two quarters.",
    "metrics": [
      {
        "value": "-19%",
        "label": "Licence cost"
      },
      {
        "value": "-41%",
        "label": "Mobile load time"
      },
      {
        "value": "+23%",
        "label": "Organic revenue"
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
    <div className="msd-card-head">
      <span className="msd-tile msd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function MicrosoftDynamicsCommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero msd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Microsoft Dynamics Commerce Agency</Pill>
              <h1>A Microsoft Dynamics Commerce Agency for Retailers Unifying Stores, POS and Online</h1>
              <p className="lead">Management, marketing, development and creative for Microsoft Dynamics 365 Commerce — where point of sale, e-commerce, call centre and distributed order management share one retail back office. We run the trading as well as the technology, so the unified platform produces unified numbers.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row msd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Dynamics 365 Commerce audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="msd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-management-hero.webp"
                  alt="Warehouse aisle stacked with boxes and pallets"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="msd-hero-stats">
                {heroStats.map((s) => (
                  <div className="msd-hero-stat" key={s.label}>
                    <span className="msd-hero-stat-icon">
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
      <section className="section msd-page">
        <div className="container">
          <div className="msd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Dynamics 365 Commerce challenges we solve</h2>
            <p className="lead">Dynamics 365 Commerce is powerful when retail operations genuinely span stores, warehouses and online. It is also enterprise software: licensing layers, implementation partners and back-office dependencies that punish vague scope.</p>
          </div>
          <div className="msd-prob-grid">
            {problems.map((p) => (
              <article className="msd-prob-card" key={p.title}>
                <span className="msd-tile msd-tile-orange msd-tile-lg">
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
      <section className="section section-soft msd-page">
        <div className="container">
          <div className="msd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Dynamics 365 Commerce services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Dynamics 365 Commerce specifically.</p>
          </div>
          <div className="msd-services-grid">
            {services.map((s) => (
              <article className="msd-service-card" key={s.num}>
                <p className="msd-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="msd-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Dynamics 365 Commerce audit</Link> covers all eight plus the licensing and extension inventory. Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft msd-page">
        <div className="container">
          <div className="msd-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Dynamics 365 Commerce store management</h2>
            <p className="lead">Everything that has to happen every week, across online, stores and warehouses, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="msd-ops-grid">
            {opsCards.map((c) => (
              <article className="msd-ops-card" key={c.title}>
                <Image
                  className="msd-card-img"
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
          <p className="msd-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Dynamics 365 Commerce channels, POS and order management actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section msd-page">
        <div className="container">
          <div className="msd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Dynamics 365 Commerce marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Dynamics 365 Commerce the first lane has a head start many retailers waste: store inventory and pickup options that make local search and shopping ads convert harder.</p>
          </div>
          <div className="msd-lanes-grid">
            {lanes.map((lane) => (
              <article className="msd-lane-card" key={lane.title}>
                <Image
                  className="msd-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="msd-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="msd-lane-label-item">
                      <h4 className="msd-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right msd-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down msd-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="msd-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft msd-page">
        <div className="container">
          <div className="msd-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Dynamics 365 Commerce development &amp; technology</h2>
            <p className="lead">Dynamics 365 Commerce sits inside the wider Dynamics and Azure estate, so the work is storefront modules, APIs, extensions and release management — planned around the retail operation the business has to run.</p>
          </div>
          <Image
            className="msd-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="msd-build-intro">Ten areas we work in on Dynamics 365 Commerce. The licensing position and extension inventory are where most engagements start, because they are usually where cost quietly accumulates.</p>
          <div className="msd-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="msd-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section msd-page msd-navy">
        <div className="container">
          <div className="msd-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Dynamics 365 Commerce CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on an omnichannel operation it leaks in store and online at once. We measure which step and which channel leaks most before changing anything.</p>
          </div>
          <div className="msd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="msd-journey-item">
                <h4 className="msd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right msd-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="msd-conv-grid">
            {conversionCards.map((c) => (
              <article className="msd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list msd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="msd-closing msd-closing-navy">
            Dynamics 365 Commerce pricing, promotions and fulfilment options are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section msd-page">
        <div className="container">
          <div className="msd-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Dynamics 365 Commerce apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every extension is code to maintain and a contract to renew.</p>
          </div>
          <div className="msd-stack-grid">
            {stackCards.map((c) => (
              <article className="msd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="msd-closing">Every engagement starts with a licensing, extension and integration audit. Across recent Dynamics 365 Commerce estates we have taken on, consolidation typically removes duplicate extensions and unused licences with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft msd-page">
        <div className="container">
          <div className="msd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Dynamics 365 Commerce growth process</h2>
            <p className="lead">Six steps. On Dynamics 365 Commerce the audit has to cover licensing, extensions and integrations as well as marketing, because a fulfilment rule or a slow module can cap a whole channel's conversion rate.</p>
          </div>
          <div className="msd-steps-grid">
            {steps.map((s) => (
              <article className="msd-step-card" key={s.num}>
                <p className="msd-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="msd-closing">The audit covers storefront, stores, SEO, paid media, CRO, retention and technology together. On Dynamics 365 Commerce the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section msd-page">
        <div className="container">
          <div className="msd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Dynamics 365 Commerce services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most retailers need two of these, not all eight.</p>
          </div>
          <div className="msd-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`msd-compare-row${i % 2 === 1 ? " msd-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft msd-page">
        <div className="container">
          <div className="msd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Dynamics 365 Commerce agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="msd-why-grid">
            {whyUs.map((w, i) => (
              <article className="msd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section msd-page">
        <div className="container">
          <div className="msd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Dynamics 365 Commerce results &amp; case studies</h2>
            <p className="lead">Three Dynamics 365 Commerce engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="msd-case-grid">
            {cases.map((c) => (
              <article className="msd-case-card" key={c.name}>
                <Image
                  className="msd-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="msd-case-sub">{c.sub}</p>
                <div>
                  <p className="msd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="msd-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="msd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="msd-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="msd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="msd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="msd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row msd-case-btns">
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
      <section className="section msd-page">
        <div className="container">
          <div className="msd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Dynamics 365 Commerce FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Dynamics 365 Commerce conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section msd-page final-cta-blue msd-cta">
        <div className="container">
          <h2>Find out what your Dynamics 365 Commerce estate is costing you</h2>
          <p className="lead">Book a Dynamics 365 Commerce audit. We will review licensing, extensions, channels, POS, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row msd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Dynamics 365 Commerce audit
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
