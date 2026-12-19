import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "OroCommerce Agency | B2B Commerce, CRM & Marketplace Growth",
  description: "OroCommerce agency for B2B manufacturers, distributors and wholesalers: management, SEO, PPC, CRO, development and retention, with honest advice on fit.",
  alternates: { canonical: "https://dazzlecommerce.com/orocommerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/orocommerce-agency/",
    siteName: "Dazzle Commerce",
    title: "OroCommerce Agency | B2B Commerce, CRM & Marketplace Growth",
    description: "OroCommerce agency for B2B manufacturers, distributors and wholesalers: management, SEO, PPC, CRO, development and retention, with honest advice on fit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "OroCommerce Agency | B2B Commerce, CRM & Marketplace Growth",
    description: "OroCommerce agency for B2B manufacturers, distributors and wholesalers: management, SEO, PPC, CRO, development and retention, with honest advice on fit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does OroCommerce cost?",
    "a": "OroCommerce has an open-source edition and commercial cloud and enterprise options — the licence is only part of the bill either way. Implementation, storefront development, ERP integration and ongoing engineering usually cost more. There is no honest headline number for your case. We scope the total against the B2B revenue it has to carry, and tell you plainly if a simpler platform would serve you better."
  },
  {
    "q": "Is OroCommerce right for B2C?",
    "a": "It can run B2C, but its depth is B2B: corporate accounts, price lists, workflows, CRM and marketplace in one platform. If you sell a standard range to consumers, a hosted B2C platform will launch faster and cost less to run, and we will recommend accordingly."
  },
  {
    "q": "OroCommerce or Spryker or SAP Commerce?",
    "a": "All three serve B2B complexity; the decision usually turns on business model, existing SAP estate, marketplace ambitions and how much CRM you want inside the commerce platform. OroCommerce is often the B2B-first, CRM-unified route, Spryker the more composable one, SAP the natural fit inside an SAP landscape. We recommend based on your model and capability."
  },
  {
    "q": "How long does an OroCommerce implementation take?",
    "a": "Weeks to months depending on scope — account modelling, storefront build, catalog and price-list configuration, ERP and payment integrations, testing and training. Timelines compress when scope is disciplined. We phase delivery so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over an OroCommerce store another integrator built?",
    "a": "Yes. Onboarding starts with a documented audit: customisation inventory, upgrade position, account and price-list configuration, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Can OroCommerce replace our CRM?",
    "a": "For commerce-adjacent sales workflows, often yes — that unification is a genuine strength. For a large field-sales organisation with deep existing CRM processes, integration may beat replacement. We assess it against how your sales team actually works rather than selling consolidation as a default."
  },
  {
    "q": "Can you migrate us to or from OroCommerce?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects, catalog, pricing and account data checks, order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, the data, the domain, the ad accounts and the email platform, subject to any commercial licence you hold. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-industry",
    "value": "B2B",
    "label": "Manufacturers & distributors"
  },
  {
    "icon": "fa-solid fa-address-book",
    "value": "CRM",
    "label": "Commerce + CRM unified"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+28%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.3s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Edition and implementation scoped honestly — open-source, cloud and enterprise options weighed against your actual B2B complexity",
  "Corporate accounts, price lists, workflows and marketplace sellers modelled as one operation, not a pile of customisations",
  "Reporting by account, website and margin, so B2B flexibility is judged on revenue rather than feature lists"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "B2B cost, unclear return",
    "body": "An enterprise licence signed before anyone checked whether the workflows it funds are the ones buyers need."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Customisation without governance",
    "body": "Bundles and workflows extended freely until upgrades become projects in their own right."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Upgrades deferred forever",
    "body": "Version updates postponed because nobody knows which customisations will break."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Corporate accounts half-modelled",
    "body": "Account hierarchies, roles and budgets demoed at sale, unfinished in production."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Pricing in spreadsheets",
    "body": "Customer-specific price lists and quotes maintained outside the platform bought to handle them."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "CRM nobody uses",
    "body": "Customer data split between OroCommerce, inboxes and a legacy CRM, so sales and commerce never agree."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow storefront",
    "body": "Heavy themes, unoptimised media and customisation overhead turning a capable platform into a slow shop window."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in migration",
    "body": "URL structure, canonicals and redirects mishandled moving from Magento or a custom B2B portal."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "A checkout that ignores purchase orders, terms, cost centres and approval limits."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by account or segment."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "ERP, warehouse and storefront inventory drifting apart, so overselling and cancellations follow."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "An integrator, a marketing agency and an internal team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "OroCommerce Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day catalog, price-list, account and merchandising management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "OroCommerce Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per website and market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "OroCommerce SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization for B2B catalogs — including the long-tail part-number searches buyers actually make."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "OroCommerce PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds generated from catalog data that is actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "OroCommerce CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, account buying flows, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "OroCommerce Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by account and segment, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "OroCommerce Development",
    "href": "/ecommerce-development/",
    "body": "Theme and bundle development, API integrations, upgrades and the performance work B2B commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "OroCommerce Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and storefront content that speaks to procurement as clearly as to end users."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cardboard boxes and packaging supplies stacked in a warehouse",
    "items": [
      "Product, variant and kit updates across websites",
      "Categories, attributes and units of measure kept to a defined taxonomy",
      "Merchandising — cross-sells, substitutes and featured ranges",
      "Media management, datasheets and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/ecommerce-growth-assessment-checklist.webp",
    "alt": "A written checklist on a clipboard beside a laptop during eCommerce planning",
    "items": [
      "Price lists, promotions and shipping configuration per account and market",
      "Corporate accounts, roles, budgets and approval configuration",
      "Storefront content, navigation and landing pages in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/tfb-hero.webp",
    "alt": "Cartons stacked on racking inside a fulfilment centre, where FBA storage and picking fees are incurred",
    "items": [
      "Order, quote and payment status monitored",
      "Carrier, pickup and delivery-promise configuration",
      "Returns, cancellations and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ecommerce-growth-assessment-report.webp",
    "alt": "Comparing a printed report against a laptop",
    "items": [
      "Sales by account, website, category and market with period comparison",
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
    "img": "/images/mkg-hero.webp",
    "alt": "eCommerce marketing team reviewing channel performance charts in a planning meeting",
    "body": "Qualified sessions in each market you sell in, with category, application and part-number content written for buyers rather than translated as an afterthought."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/tcb-hero.webp",
    "alt": "Laptop with glasses and payment cards representing an abandoned online checkout",
    "body": "More of that traffic buying, from research-led work on category pages, product pages, account flows and a checkout shaped around purchase orders and terms."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ret-report.webp",
    "alt": "Laptop showing a cohort retention dashboard with repeat purchase data",
    "body": "Second and third orders won by account and segment, without paying for the click again — which is what makes the B2B platform maths work."
  }
];

const buildItemsA = [
  "OroCommerce implementation — edition choice, account modelling and phased launch planning",
  "Storefront theme development with performance budgets and SEO built in",
  "Multi-website, multi-currency and multi-language configuration",
  "Migrations from Magento, SAP, WooCommerce B2B and custom portals",
  "Marketplace seller onboarding, commission and payout configuration"
];

const buildItemsB = [
  "B2B configuration — corporate accounts, price lists, workflows and quote flows",
  "Bundle development where the standard platform genuinely cannot do the job",
  "API and system integrations — ERP, PIM, OMS, CRM, payments and tax",
  "Performance optimization against Core Web Vitals and real device data",
  "Upgrade management, staging workflow, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure per website",
      "Search by part number, attribute and application that stays fast",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure, specs and datasheet access",
      "Account price, stock and delivery messaging",
      "Trust elements — certifications, guarantees, terms clarity"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and quick-order entry",
      "Cart behaviour across account price lists and kits",
      "Substitutes and cross-sells that do not interrupt the buying flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, purchase orders and approval clarity per account",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout per website, monitoring and documentation"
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
      "CRM and sales workflows",
      "ERP, PIM and OMS",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, accounts, SEO, paid media, CRO and retention, plus customisation inventory, upgrade position and integrations. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per website and market, so sequencing is argued on evidence."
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
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by account and website, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add websites, sellers or account segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on OroCommerce",
    "fit": "Implementation support — edition choice, account model, catalog and integration setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Move B2B buyers online",
    "fit": "Account build-out — corporate accounts, price lists, approvals, quick order and buyer onboarding."
  },
  {
    "goal": "Grow organic sales",
    "fit": "OroCommerce SEO — technical foundation, category and product optimization in every market."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "OroCommerce CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by account and segment."
  },
  {
    "goal": "Fix upgrades and customisations",
    "fit": "Technical clean-up — bundle consolidation, upgrade catch-up and performance work on staging first."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane and website running on one plan, one forecast and one owner."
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
  "On OroCommerce these three are inseparable. Here they sit in one team, so the price-list fix and the campaign change happen in the same week.",
  "If OroCommerce is more platform than your B2B complexity needs, we will say so and recommend the simpler option instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by account and website — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, OroCommerce and the ad platforms are reconciled before anyone argues about performance.",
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
    "name": "Brenner Hydraulics",
    "sub": "OroCommerce — B2B manufacturer",
    "img": "/images/aut-fitment.webp",
    "alt": "An open engine bay showing components and fittings",
    "challenge": "Corporate accounts buying by phone because price lists, budgets and approvals never made it into the storefront.",
    "services": "B2B configuration, integrations and management.",
    "strategy": "Configure corporate accounts, price lists and approvals properly, and connect the ERP so prices stop drifting.",
    "execution": "Account and workflow build, ERP price integration, quick-order setup and buyer onboarding for key accounts.",
    "result": "Phone ordering fell sharply and account repeat ordering moved online within one quarter.",
    "metrics": [
      {
        "value": "-42%",
        "label": "Phone orders"
      },
      {
        "value": "+26%",
        "label": "Account repeat rate"
      },
      {
        "value": "ERP",
        "label": "Prices synced"
      }
    ]
  },
  {
    "name": "PartsLine Distribution",
    "sub": "OroCommerce — distributor, multi-website",
    "img": "/images/b2b-hero.webp",
    "alt": "A forklift moving pallets through a distribution warehouse",
    "challenge": "Three regional websites, three catalog copies, and part-number searches landing on whichever site Google guessed.",
    "services": "Development, SEO and management.",
    "strategy": "Unify the catalog model, fix canonicals and hreflang, then rebuild category content around part-number demand.",
    "execution": "Catalog consolidation, metadata and sitemap rebuild, localized category programme and performance budget.",
    "result": "Organic revenue up 28% in seven months across the three websites.",
    "metrics": [
      {
        "value": "+28%",
        "label": "Organic revenue"
      },
      {
        "value": "3",
        "label": "Websites unified"
      },
      {
        "value": "2.3s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "ChemSource Trading",
    "sub": "OroCommerce — marketplace pilot",
    "img": "/images/international-ecommerce-expansion-marketplace-europe-shop-night.webp",
    "alt": "Traditional European shopfront glowing on a cobbled street at dusk",
    "challenge": "A marketplace launched for surplus stock, with seller onboarding, commissions and catalog quality all run from spreadsheets.",
    "services": "Marketplace operations, development and retention.",
    "strategy": "Govern the seller catalog, automate commissions and payouts, then build lifecycle flows by account segment.",
    "execution": "Seller catalog rules, commission automation, dispute workflow setup and account lifecycle programme.",
    "result": "Seller disputes halved and marketplace repeat ordering rose within two quarters.",
    "metrics": [
      {
        "value": "-47%",
        "label": "Seller disputes"
      },
      {
        "value": "Auto",
        "label": "Commissions"
      },
      {
        "value": "+21%",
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
    <div className="oro-card-head">
      <span className="oro-tile oro-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function OroCommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero oro-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">OroCommerce Agency</Pill>
              <h1>An OroCommerce Agency for B2B Sellers Who Need Commerce, CRM and Marketplace in One</h1>
              <p className="lead">Management, marketing, development and creative for OroCommerce — the B2B-first platform unifying digital commerce, CRM and marketplace management — run by a team that owns the trading as well as the technology.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row oro-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an OroCommerce audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="oro-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/usa-hero.webp"
                  alt="Warehouse team managing inventory in a United States fulfilment centre aisle"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="oro-hero-stats">
                {heroStats.map((s) => (
                  <div className="oro-hero-stat" key={s.label}>
                    <span className="oro-hero-stat-icon">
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
      <section className="section oro-page">
        <div className="container">
          <div className="oro-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>OroCommerce challenges we solve</h2>
            <p className="lead">OroCommerce gives you B2B depth most platforms bolt on — corporate accounts, price lists, workflows, CRM, marketplace — which also means modelling choices have operational consequences. Most of what goes wrong is ungoverned customisation and decisions nobody consciously made.</p>
          </div>
          <div className="oro-prob-grid">
            {problems.map((p) => (
              <article className="oro-prob-card" key={p.title}>
                <span className="oro-tile oro-tile-orange oro-tile-lg">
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
      <section className="section section-soft oro-page">
        <div className="container">
          <div className="oro-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our OroCommerce services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on OroCommerce specifically.</p>
          </div>
          <div className="oro-services-grid">
            {services.map((s) => (
              <article className="oro-service-card" key={s.num}>
                <p className="oro-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="oro-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">OroCommerce audit</Link> covers all eight plus the customisation inventory and upgrade position.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft oro-page">
        <div className="container">
          <div className="oro-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>OroCommerce store management</h2>
            <p className="lead">Everything that has to happen every week, in every website and market, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="oro-ops-grid">
            {opsCards.map((c) => (
              <article className="oro-ops-card" key={c.title}>
                <Image
                  className="oro-card-img"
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
          <p className="oro-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way OroCommerce accounts, price lists and B2B operations actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section oro-page">
        <div className="container">
          <div className="oro-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>OroCommerce marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On OroCommerce the first lane has a head start many distributors waste: deep catalogs that can win part-number and application searches competitors cannot structure.</p>
          </div>
          <div className="oro-lanes-grid">
            {lanes.map((lane) => (
              <article className="oro-lane-card" key={lane.title}>
                <Image
                  className="oro-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="oro-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="oro-lane-label-item">
                      <h4 className="oro-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right oro-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down oro-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="oro-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft oro-page">
        <div className="container">
          <div className="oro-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>OroCommerce development &amp; technology</h2>
            <p className="lead">OroCommerce is B2B-first at its core, so the work is account modelling, workflows, bundles and integrations — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="oro-build-img"
            src="/images/ecommerce-management-hero.webp"
            alt="Warehouse aisle stacked with boxes and pallets"
            width={1920}
            height={960}
          />
          <p className="oro-build-intro">Ten areas we work in on OroCommerce. The customisation inventory and upgrade position are where most engagements start, because they are usually where cost and risk quietly accumulate.</p>
          <div className="oro-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="oro-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section oro-page oro-navy">
        <div className="container">
          <div className="oro-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>OroCommerce CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and account-based buying leaks in its own places — pricing clarity, approvals, purchase orders. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="oro-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="oro-journey-item">
                <h4 className="oro-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right oro-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="oro-conv-grid">
            {conversionCards.map((c) => (
              <article className="oro-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list oro-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="oro-closing oro-closing-navy">
            OroCommerce checkout and workflow logic are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section oro-page">
        <div className="container">
          <div className="oro-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>OroCommerce apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every bundle and integration is code to maintain and a contract to renew.</p>
          </div>
          <div className="oro-stack-grid">
            {stackCards.map((c) => (
              <article className="oro-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="oro-closing">Every engagement starts with a customisation and integration audit. Across recent OroCommerce stores we have taken on, consolidation typically removes duplicate tooling and fragile custom code with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft oro-page">
        <div className="container">
          <div className="oro-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our OroCommerce growth process</h2>
            <p className="lead">Six steps. On OroCommerce the audit has to cover customisations, upgrades and integrations as well as marketing, because an approval workflow can cap a whole account segment's conversion rate.</p>
          </div>
          <div className="oro-steps-grid">
            {steps.map((s) => (
              <article className="oro-step-card" key={s.num}>
                <p className="oro-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="oro-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On OroCommerce the constraint is as often the account model as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section oro-page">
        <div className="container">
          <div className="oro-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>OroCommerce services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most operations need two of these, not all eight.</p>
          </div>
          <div className="oro-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`oro-compare-row${i % 2 === 1 ? " oro-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft oro-page">
        <div className="container">
          <div className="oro-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your OroCommerce agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="oro-why-grid">
            {whyUs.map((w, i) => (
              <article className="oro-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section oro-page">
        <div className="container">
          <div className="oro-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>OroCommerce results &amp; case studies</h2>
            <p className="lead">Three OroCommerce engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="oro-case-grid">
            {cases.map((c) => (
              <article className="oro-case-card" key={c.name}>
                <Image
                  className="oro-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="oro-case-sub">{c.sub}</p>
                <div>
                  <p className="oro-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="oro-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="oro-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="oro-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="oro-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="oro-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="oro-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row oro-case-btns">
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
      <section className="section oro-page">
        <div className="container">
          <div className="oro-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>OroCommerce FAQs</h2>
            <p className="lead">
              Eight questions that come up in most OroCommerce conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section oro-page final-cta-blue oro-cta">
        <div className="container">
          <h2>Find out what your OroCommerce store is costing you</h2>
          <p className="lead">Book an OroCommerce audit. We will review the store, customisations, upgrade position, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row oro-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an OroCommerce audit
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
