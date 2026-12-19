import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Shopware Agency | Shopware 6 Management, SEO & Growth",
  description: "Shopware agency for Shopware 6 stores: management, SEO, PPC, CRO, development and retention, with honest advice on editions, hosting and DE/EU selling.",
  alternates: { canonical: "https://dazzlecommerce.com/shopware-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/shopware-agency/",
    siteName: "Dazzle Commerce",
    title: "Shopware Agency | Shopware 6 Management, SEO & Growth",
    description: "Shopware agency for Shopware 6 stores: management, SEO, PPC, CRO, development and retention, with honest advice on editions, hosting and DE/EU selling.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopware Agency | Shopware 6 Management, SEO & Growth",
    description: "Shopware agency for Shopware 6 stores: management, SEO, PPC, CRO, development and retention, with honest advice on editions, hosting and DE/EU selling.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Shopware cost?",
    "a": "Shopware has a free open-source Community edition, paid plans with additional features and support, and cloud options — but the licence is only part of the bill. Hosting, implementation, plugins, integrations and ongoing development usually cost more than the edition itself. There is no honest headline number for your case. What we can do is scope the total cost against the revenue the store has to carry, and tell you plainly if a simpler platform would serve you better."
  },
  {
    "q": "Is Shopware right outside Germany and Europe?",
    "a": "It can be, but be honest about the fit. Shopware's deepest ecosystem — agencies, plugins, payment and carrier integrations, community knowledge — is in Germany and Europe. Outside that region you may find fewer local partners and extensions, while platforms with larger global ecosystems can be easier to staff. If your markets, languages and B2B needs suit it, Shopware is excellent; we will tell you when they do not."
  },
  {
    "q": "Shopware 6 or Shopify Plus or Adobe Commerce?",
    "a": "Usually the decision turns on control versus convenience. Shopware gives you an open-source core, strong B2B and content tooling and no transaction-fee model, in exchange for owning hosting, updates and development. Shopify Plus trades control for speed and simplicity; Adobe Commerce is the heavier enterprise option. We recommend based on your catalog, markets and internal capability — not on which generates more billable development."
  },
  {
    "q": "How long does a Shopware implementation take?",
    "a": "Weeks to months depending on scope — discovery, theme development, catalog and pricing configuration, ERP and payment integrations, testing and training. Timelines compress when scope is disciplined and expand when every legacy process must be replicated. We scope in phases so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over a Shopware store another agency built?",
    "a": "Yes. Onboarding starts with a documented audit: theme and plugin inventory, update position, sales-channel and rule configuration, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Do we need a headless Shopware storefront?",
    "a": "Usually not. Shopware's standard storefront, properly built and optimised, serves most stores well. Headless earns its cost when you have multiple frontends, an app, or a team that genuinely wants to run a separate frontend stack. We assess it against your roadmap rather than selling it as a default."
  },
  {
    "q": "Can you migrate us to or from Shopware?",
    "a": "Both directions, including Shopware 5 to 6. Migrations are scoped as projects with URL mapping and redirects per language, catalog and pricing data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, the data, the domain, the ad accounts and the email platform, subject to any Shopware plan contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-language",
    "value": "DE/EU",
    "label": "Core markets served"
  },
  {
    "icon": "fa-solid fa-plug",
    "value": "API",
    "label": "Storefront & admin"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+31%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.3s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Edition and hosting scoped honestly — Community, paid plans and cloud options weighed against your actual trading needs",
  "Sales channels, rule builder and shopping experiences configured as one operation, not a pile of plugins",
  "Reporting by sales channel, language and margin, so expansion decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Edition cost, unclear return",
    "body": "A paid plan or cloud contract signed before anyone checked whether the features it unlocks are the ones you need."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Plugin sprawl",
    "body": "Dozens of store extensions, half overlapping, slowing the store and breaking on every update."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Updates deferred forever",
    "body": "Security and feature updates postponed because nobody knows what the customisations will do."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "German-first, translated later",
    "body": "A store built for DE shoppers, then machine-translated for other markets with local payment and delivery ignored."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "B2B rules in spreadsheets",
    "body": "Customer-specific pricing, approvals and quotes maintained outside the platform that was bought to handle them."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Shopping experiences gone stale",
    "body": "CMS pages built at launch and never touched, while campaigns point at generic category pages."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow storefront",
    "body": "Heavy themes, unoptimised media and plugin overhead turning a capable platform into a slow shop window."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in migration",
    "body": "URL structure, canonicals and language versions mishandled moving from Shopware 5 or another platform."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment methods, shipping rules and account flows that ignore how each market actually buys."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by customer group or language."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "ERP, warehouse and storefront inventory drifting apart, so overselling and cancellations follow."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A development agency, a marketing freelancer and an internal team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Shopware Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and sales-channel management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Shopware Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per channel and language."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Shopware SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in every language and sales channel you sell in."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Shopware PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Shopware CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Shopware Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by customer group and language, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Shopware Development",
    "href": "/ecommerce-development/",
    "body": "Theme and plugin development, API integrations, updates and the performance work open commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Shopware Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and shopping-experience content, localized properly rather than translated at the last minute."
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
      "Product, variant and pricing updates across sales channels",
      "Categories, properties and custom fields kept to a defined taxonomy",
      "Merchandising — dynamic product groups, cross-sells and accessories",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle arranged on striped linen",
    "items": [
      "Rule builder, promotions and shipping rules per channel and country",
      "B2B pricing, customer groups and approval configuration",
      "Shopping experiences, pages and navigation in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing an online store category page with product cards",
    "items": [
      "Order states, documents and payment status monitored",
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
      "Sales by channel, language, category and product with period comparison",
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
    "body": "Qualified sessions in each market and language you sell in, with shopping experiences and category content written for that audience rather than translated as an afterthought."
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
    "body": "More of that traffic buying, from research-led work on category pages, product pages, search and a checkout that shows local payment and delivery options early."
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
    "body": "Second and third orders won by customer group and language, without paying for the click again — which is what makes the platform maths work."
  }
];

const buildItemsA = [
  "Shopware 6 implementation support — edition, hosting and phased launch planning",
  "Theme development and storefront customization with performance budgets",
  "Multi-language and multi-currency sales-channel configuration",
  "Migrations from Shopware 5, Magento, WooCommerce and custom platforms",
  "Headless storefront options assessed honestly against your team and roadmap"
];

const buildItemsB = [
  "B2B configuration — customer-specific pricing, approvals and quote flows",
  "API and system integrations — ERP, PIM, WMS, POS, CRM and payments",
  "Plugin development where the store genuinely cannot do the job",
  "Performance optimization against Core Web Vitals and real device data",
  "Update management, staging workflow, monitoring and incident response"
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
      "Variant, stock and delivery messaging",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across B2C and B2B price rules",
      "Accessories and cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, local payment options and delivery clarity per market",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout per sales channel, monitoring and documentation"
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
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus plugin inventory, update position and integrations. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per channel and language, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with all development and updates going through staging before they touch the live store."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by channel and language, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add languages, channels or B2B segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Shopware",
    "fit": "Implementation support — edition and hosting choice, storefront, catalog and integration setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Sell in a new country",
    "fit": "Sales-channel expansion — language, currency, tax, payment and carrier configuration with localized SEO from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Shopware SEO — technical foundation, language versions, category and product optimization in every channel."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Shopware CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by customer group and language."
  },
  {
    "goal": "Fix updates and plugins",
    "fit": "Technical clean-up — plugin consolidation, update catch-up and performance work on staging first."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane, channel and language running on one plan, one forecast and one owner."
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
  "On Shopware these three are inseparable. Here they sit in one team, so the plugin fix and the campaign change happen in the same week.",
  "If Shopware is the wrong fit for your markets or team, we will say so and recommend the simpler platform instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by channel and language — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Shopware and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, code review and rollback. No updates applied live on a Friday afternoon.",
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
    "name": "Bergmann Living",
    "sub": "Shopware — furniture, DE and AT",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "challenge": "A strong German store machine-translated for Austria, with local payment and delivery options missing and conversion lagging far behind the home market.",
    "services": "Shopware management, SEO and development.",
    "strategy": "Treat Austria as its own sales channel — localized content, payment, carriers and category SEO — rather than a translated copy.",
    "execution": "Sales-channel rebuild, hreflang and category content rewrite, checkout localization and feed reconciliation.",
    "result": "Austrian organic revenue up 31% in seven months, with checkout completion close to the German store.",
    "metrics": [
      {
        "value": "+31%",
        "label": "Organic revenue"
      },
      {
        "value": "2",
        "label": "Channels localized"
      },
      {
        "value": "2.3s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Kranz Technik",
    "sub": "Shopware — B2B industrial supplies",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "challenge": "Wholesale pricing maintained in spreadsheets, quotes handled by email, and a B2B suite licence nobody had configured.",
    "services": "B2B configuration, integrations and management.",
    "strategy": "Configure customer-specific pricing, approvals and quote flows properly, and connect the ERP so prices stop drifting.",
    "execution": "B2B suite setup, ERP price integration, customer-group migration and approval workflow training.",
    "result": "Manual quote handling fell sharply and B2B repeat ordering moved online within one quarter.",
    "metrics": [
      {
        "value": "-42%",
        "label": "Manual quotes"
      },
      {
        "value": "+26%",
        "label": "B2B repeat rate"
      },
      {
        "value": "ERP",
        "label": "Prices synced"
      }
    ]
  },
  {
    "name": "Atelier Weiss",
    "sub": "Shopware — fashion, plugin clean-up",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "challenge": "Forty-plus plugins, updates two years behind, and a storefront slow enough to hurt both rankings and conversion.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Consolidate plugins, catch up updates on staging, then fix the product-page experience the speed work exposed.",
    "execution": "Plugin audit and removal, staged update programme, performance budget and nine lifecycle flows by segment.",
    "result": "Mobile load time nearly halved, complaint-free update cycle restored, repeat rate up within two quarters.",
    "metrics": [
      {
        "value": "-48%",
        "label": "Mobile load time"
      },
      {
        "value": "17",
        "label": "Plugins removed"
      },
      {
        "value": "+22%",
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
    <div className="shw-card-head">
      <span className="shw-tile shw-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function ShopwareAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero shw-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Shopware Agency</Pill>
              <h1>A Shopware Agency for Stores That Want Open Commerce Without the Overhead</h1>
              <p className="lead">Management, marketing, development and creative for Shopware 6 — built around what the platform does best: a flexible open-source core, strong B2B and content-commerce tooling, and deep roots in German and European retail, run by a team that owns the trading as well as the technology.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row shw-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shopware audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="shw-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/adobe-commerce-hero.webp"
                  alt="Grand retail hall with market stalls and shoppers under a high ceiling"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="shw-hero-stats">
                {heroStats.map((s) => (
                  <div className="shw-hero-stat" key={s.label}>
                    <span className="shw-hero-stat-icon">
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
      <section className="section shw-page">
        <div className="container">
          <div className="shw-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Shopware challenges we solve</h2>
            <p className="lead">Shopware 6 gives you real flexibility — sales channels, a rule builder, shopping experiences, B2B tooling — which also means configuration choices have operational consequences. Most of what goes wrong is plugin sprawl and decisions nobody consciously made.</p>
          </div>
          <div className="shw-prob-grid">
            {problems.map((p) => (
              <article className="shw-prob-card" key={p.title}>
                <span className="shw-tile shw-tile-orange shw-tile-lg">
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
      <section className="section section-soft shw-page">
        <div className="container">
          <div className="shw-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Shopware services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Shopware specifically.</p>
          </div>
          <div className="shw-services-grid">
            {services.map((s) => (
              <article className="shw-service-card" key={s.num}>
                <p className="shw-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="shw-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Shopware audit</Link> covers all eight plus the plugin inventory and update position.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft shw-page">
        <div className="container">
          <div className="shw-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Shopware store management</h2>
            <p className="lead">Everything that has to happen every week, in every sales channel and language, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="shw-ops-grid">
            {opsCards.map((c) => (
              <article className="shw-ops-card" key={c.title}>
                <Image
                  className="shw-card-img"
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
          <p className="shw-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Shopware sales channels, rules and B2B operations actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section shw-page">
        <div className="container">
          <div className="shw-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Shopware marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Shopware the first lane has a head start many brands waste: strong content-commerce tooling and European search demand that rewards properly localized category content.</p>
          </div>
          <div className="shw-lanes-grid">
            {lanes.map((lane) => (
              <article className="shw-lane-card" key={lane.title}>
                <Image
                  className="shw-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="shw-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="shw-lane-label-item">
                      <h4 className="shw-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right shw-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down shw-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="shw-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft shw-page">
        <div className="container">
          <div className="shw-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Shopware development &amp; technology</h2>
            <p className="lead">Shopware is open source at its core, so the work is theme, plugins, APIs and updates rather than fighting a closed platform — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="shw-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="shw-build-intro">Ten areas we work in on Shopware. The plugin inventory and update position are where most engagements start, because they are usually where cost and risk quietly accumulate.</p>
          <div className="shw-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="shw-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section shw-page shw-navy">
        <div className="container">
          <div className="shw-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Shopware CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a multi-language store it leaks in several markets at once. We measure which step and which language leaks most before changing anything.</p>
          </div>
          <div className="shw-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="shw-journey-item">
                <h4 className="shw-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right shw-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="shw-conv-grid">
            {conversionCards.map((c) => (
              <article className="shw-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list shw-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="shw-closing shw-closing-navy">
            Shopware checkout and rule-builder promotions are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section shw-page">
        <div className="container">
          <div className="shw-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Shopware apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every plugin is code to update and a contract to renew.</p>
          </div>
          <div className="shw-stack-grid">
            {stackCards.map((c) => (
              <article className="shw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shw-closing">Every engagement starts with a plugin and integration audit. Across recent Shopware stores we have taken on, consolidation typically removes duplicate extensions and fragile custom code with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft shw-page">
        <div className="container">
          <div className="shw-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Shopware growth process</h2>
            <p className="lead">Six steps. On Shopware the audit has to cover plugins, updates and integrations as well as marketing, because a shipping rule or a slow extension can cap a whole channel's conversion rate.</p>
          </div>
          <div className="shw-steps-grid">
            {steps.map((s) => (
              <article className="shw-step-card" key={s.num}>
                <p className="shw-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="shw-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On Shopware the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section shw-page">
        <div className="container">
          <div className="shw-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Shopware services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="shw-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`shw-compare-row${i % 2 === 1 ? " shw-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft shw-page">
        <div className="container">
          <div className="shw-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Shopware agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="shw-why-grid">
            {whyUs.map((w, i) => (
              <article className="shw-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section shw-page">
        <div className="container">
          <div className="shw-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Shopware results &amp; case studies</h2>
            <p className="lead">Three Shopware engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="shw-case-grid">
            {cases.map((c) => (
              <article className="shw-case-card" key={c.name}>
                <Image
                  className="shw-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="shw-case-sub">{c.sub}</p>
                <div>
                  <p className="shw-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="shw-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="shw-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="shw-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="shw-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="shw-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="shw-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row shw-case-btns">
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
      <section className="section shw-page">
        <div className="container">
          <div className="shw-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Shopware FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Shopware conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section shw-page final-cta-blue shw-cta">
        <div className="container">
          <h2>Find out what your Shopware store is costing you</h2>
          <p className="lead">Book a Shopware audit. We will review the store, plugins, update position, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row shw-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shopware audit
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
