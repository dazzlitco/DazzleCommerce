import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "VTEX Agency | Enterprise Commerce Management & Growth",
  description: "VTEX agency for enterprise commerce: implementation support, storefront, OMS, marketplace and B2B operations, SEO, PPC, CRO and retention, run end to end.",
  alternates: { canonical: "https://dazzlecommerce.com/vtex-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/vtex-agency/",
    siteName: "Dazzle Commerce",
    title: "VTEX Agency | Enterprise Commerce Management & Growth",
    description: "VTEX agency for enterprise commerce: implementation support, storefront, OMS, marketplace and B2B operations, SEO, PPC, CRO and retention, run end to end.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VTEX Agency | Enterprise Commerce Management & Growth",
    description: "VTEX agency for enterprise commerce: implementation support, storefront, OMS, marketplace and B2B operations, SEO, PPC, CRO and retention, run end to end.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does VTEX cost?",
    "a": "VTEX is priced as an enterprise platform, not a self-serve subscription. Pricing is quoted commercially and typically reflects your sales volume, stores, countries and the modules you use, on top of implementation, integration and ongoing development costs. There is no honest headline number we can publish for your case. What we can do is scope the total cost — licence, implementation partner, integrations, team — against the revenue the platform has to carry, and tell you plainly if a simpler platform would serve you better."
  },
  {
    "q": "Why choose VTEX over Shopify Plus or Adobe Commerce?",
    "a": "Usually for the combination of composable storefront, native order management, marketplace capability and B2B in one SaaS platform, with strong multi-store, multi-language and multi-currency support. Brands selling through their own store, third-party sellers and wholesale channels at once are the natural fit. The trade-off is cost and implementation effort: VTEX rewards a real programme with proper integration, and punishes treating it like a theme install."
  },
  {
    "q": "How long does a VTEX implementation take?",
    "a": "Months, not weeks, for a serious build — discovery, storefront development, catalog and pricing configuration, ERP and payment integrations, OMS and fulfilment setup, testing and training. Timelines compress when scope is disciplined and expand when every legacy process must be replicated. We scope in phases so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over a VTEX store another partner built?",
    "a": "Yes. Onboarding starts with a documented audit: storefront architecture, app and integration inventory, catalog and pricing configuration, OMS and fulfilment setup, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Do we need VTEX IO development, or can we use a faster storefront approach?",
    "a": "It depends on your team and roadmap. VTEX offers composable storefront options, and the right choice balances performance, development speed and how much custom experience you genuinely need. We recommend based on your catalog, markets and internal capability — not on which approach generates more billable development."
  },
  {
    "q": "Can you migrate us to or from VTEX?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects per store and language, catalog and pricing data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves. Enterprise migrations fail on data and integrations more often than on design, so that is where the planning goes."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the VTEX account, the data, the domain, the ad accounts and the email platform, subject to your VTEX contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  },
  {
    "q": "Is VTEX overkill for our size?",
    "a": "Possibly, and we will say so. If you run one store, one market and straightforward fulfilment, a simpler platform will usually deliver the same revenue for a fraction of the total cost. VTEX earns its place when complexity is real: multiple stores or countries, marketplace sellers, B2B pricing, distributed inventory, or an OMS problem. The audit answers this before any commitment."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "3",
    "label": "Stores, one platform"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "OMS",
    "label": "Orders orchestrated"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+34%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.1s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Implementation scoped honestly — VTEX is an enterprise platform with enterprise pricing and timelines, not a weekend launch",
  "Storefront, OMS, marketplace and B2B configured as one operation, not four disconnected projects",
  "Reporting by store, channel and margin, so expansion decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Enterprise cost, unclear return",
    "body": "A significant licence and implementation bill with no clear line from platform capability to revenue."
  },
  {
    "icon": "fa-solid fa-diagram-project",
    "title": "Implementation drift",
    "body": "Scope growing month by month while launch recedes, because every legacy process must be replicated exactly."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "Integrations as an afterthought",
    "body": "ERP, PIM, payments and fulfilment connected late, so catalog, price and stock data never quite agree."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "OMS configured, not designed",
    "body": "Order routing, inventory sources and fulfilment rules set to defaults that do not match how you actually ship."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplace in name only",
    "body": "Third-party sellers onboarded without catalog governance, so quality, pricing and delivery promises drift."
  },
  {
    "icon": "fa-solid fa-building",
    "title": "B2B bolted on",
    "body": "Wholesale pricing, credit terms and approval flows forced into a B2C setup that fights them at every step."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Stores that drift apart",
    "body": "Multiple countries and languages sharing a platform but not content, pricing logic or merchandising standards."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow storefront",
    "body": "Heavy customisation and unoptimised media turning an enterprise platform into a slow shop window."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in migration",
    "body": "Redirects, hreflang and category structure mishandled at launch, capping organic growth for quarters."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment options, delivery choices and account flows that ignore how each market actually buys."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation per store or segment, so every order costs full price."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "An implementation partner, a marketing agency and an internal team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "VTEX Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and market management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "VTEX Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per store and channel."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "VTEX SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in every language and store you sell in."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "VTEX PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "VTEX CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "VTEX Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by store and segment, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "VTEX Development",
    "href": "/ecommerce-development/",
    "body": "Storefront development, integrations, OMS configuration and the performance work enterprise commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "VTEX Creative & Content",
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
      "Product, specification and pricing updates across stores",
      "Categories and attributes kept to a defined taxonomy",
      "Merchandising — collections, kits, accessories and cross-sells",
      "Marketplace seller catalog governance and quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle arranged on striped linen",
    "items": [
      "Trade policies, price tables and promotions per store and channel",
      "B2B pricing, credit and approval configuration",
      "Content updates — pages, banners and navigation in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "OMS & Fulfilment",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing an online store category page with product cards",
    "items": [
      "Inventory sources, docks and order-routing rules maintained",
      "Carrier, pickup and delivery-promise configuration",
      "Order exceptions, cancellations and returns monitored daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "items": [
      "Sales by store, channel, category and product with period comparison",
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
    "body": "Qualified sessions in each market and channel you sell in, with category content written for that audience rather than translated as an afterthought."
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
    "body": "More of that traffic buying, from research-led work on category pages, product pages, site search and a checkout that shows delivery options early."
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
    "body": "Second and third orders won by store and segment, without paying for the click again — which is what makes enterprise platform maths work."
  }
];

const buildItemsA = [
  "VTEX implementation support — discovery, scoping and phased launch planning",
  "Storefront development and customization with performance budgets",
  "Multi-store, multi-language and multi-currency configuration",
  "Migrations to and from Shopify Plus, Adobe Commerce and custom platforms",
  "Marketplace seller onboarding, catalog governance and settlement setup"
];

const buildItemsB = [
  "B2B configuration — price tables, credit, approvals and sales-rep flows",
  "API and system integrations — ERP, PIM, WMS, POS, CRM and payments",
  "OMS design — inventory sources, routing rules, carriers and pickup",
  "Performance optimization against Core Web Vitals and real device data",
  "Release management, staging workflow, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and menu structure per store",
      "Site search and filtering that stays fast",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Specification, stock and delivery messaging",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across B2C, B2B and marketplace items",
      "Accessories and cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, payment options and delivery clarity per market",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout per store, monitoring and documentation"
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
      "Inventory and order orchestration",
      "Carriers, rates and labels",
      "Fulfilment, pickup and 3PL connections"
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
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus storefront architecture, integrations and OMS setup. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per store and channel, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with all development going through staging before it touches a live store."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by store and channel, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add stores, sellers or B2B segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on VTEX",
    "fit": "Implementation support — scoping, storefront, catalog and integration setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Sell in a new country",
    "fit": "Multi-store expansion — store, language, currency, tax and carrier configuration with localized SEO from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "VTEX SEO — technical foundation, hreflang, category and product optimization in every store."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "VTEX CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by store, channel and segment."
  },
  {
    "goal": "Fix order operations",
    "fit": "OMS & fulfilment — inventory sources, routing rules, delivery promise and exception handling."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane, store and channel running on one plan, one forecast and one owner."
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
  "On VTEX these three are inseparable. Here they sit in one team, so the integration fix and the campaign change happen in the same week.",
  "If VTEX is overkill for your operation, we will say so and recommend the simpler platform instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by store and channel — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, VTEX and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, code review and rollback. No changes made live on a Friday afternoon.",
  "You own the account and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Casa Cocina Group",
    "sub": "VTEX — kitchenware, three countries",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "challenge": "Three country stores on disconnected setups, with pricing and content drifting and no shared view of performance.",
    "services": "VTEX management, SEO and development.",
    "strategy": "Use the platform's multi-store structure properly — shared catalog governance with local pricing, content and carriers per country.",
    "execution": "Store consolidation onto one VTEX operation, hreflang and category rebuild, feed and tracking reconciliation per store.",
    "result": "Organic revenue up 34% across the three stores in eight months, with reporting finally comparable between countries.",
    "metrics": [
      {
        "value": "+34%",
        "label": "Organic revenue"
      },
      {
        "value": "3",
        "label": "Stores unified"
      },
      {
        "value": "2.1s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Northline Supply",
    "sub": "VTEX — B2B and B2C industrial supplies",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of packaged goods in a shop",
    "challenge": "Wholesale orders forced through a retail checkout, with price tables maintained in spreadsheets and constant order exceptions.",
    "services": "B2B configuration, OMS design and management.",
    "strategy": "Configure VTEX B2B properly — price tables, credit and approvals — and design OMS routing around real warehouse behaviour.",
    "execution": "B2B storefront and approval flows, ERP price integration, inventory-source and routing-rule rebuild, exception dashboard.",
    "result": "Manual order handling fell sharply, B2B repeat ordering moved online, and delivery promises became reliable enough to publish.",
    "metrics": [
      {
        "value": "-46%",
        "label": "Manual orders"
      },
      {
        "value": "+29%",
        "label": "B2B repeat rate"
      },
      {
        "value": "OMS",
        "label": "Routing rebuilt"
      }
    ]
  },
  {
    "name": "Atelier Nord",
    "sub": "VTEX — fashion marketplace",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "challenge": "Third-party sellers onboarded quickly with no catalog governance, so quality, pricing and delivery promises varied wildly.",
    "services": "Marketplace operations, CRO and email & retention.",
    "strategy": "Govern the seller catalog before growing it, then fix the customer experience across first-party and marketplace items.",
    "execution": "Seller catalog standards and approval workflow, unified cart and delivery messaging, nine lifecycle flows by segment.",
    "result": "Marketplace revenue grew with complaint rates down, and repeat purchase rate rose within two quarters.",
    "metrics": [
      {
        "value": "+38%",
        "label": "Marketplace revenue"
      },
      {
        "value": "-21%",
        "label": "Complaint rate"
      },
      {
        "value": "+24%",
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
    <div className="vtx-card-head">
      <span className="vtx-tile vtx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function VtexAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero vtx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-chart-simple">VTEX Agency</Pill>
              <h1>A VTEX Agency for Enterprise Commerce That Has Outgrown a Simple Storefront</h1>
              <p className="lead">Management, marketing, development and creative for VTEX stores — built around what the platform is actually for: composable enterprise commerce with native OMS, marketplace and B2B capability, multi-store and multi-language selling, run by a team that owns both the trading and the technology.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row vtx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a VTEX audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="vtx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-management-hero.webp"
                  alt="Warehouse aisle with tall shelving representing enterprise commerce operations"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="vtx-hero-stats">
                {heroStats.map((s) => (
                  <div className="vtx-hero-stat" key={s.label}>
                    <span className="vtx-hero-stat-icon">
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
      <section className="section vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>VTEX challenges we solve</h2>
            <p className="lead">VTEX gives you genuine enterprise capability — OMS, marketplace, B2B, multi-store — which also means every configuration choice has operational consequences. Most of what goes wrong is scope and integration decisions nobody consciously made.</p>
          </div>
          <div className="vtx-prob-grid">
            {problems.map((p) => (
              <article className="vtx-prob-card" key={p.title}>
                <span className="vtx-tile vtx-tile-orange vtx-tile-lg">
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
      <section className="section section-soft vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our VTEX services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on VTEX specifically.</p>
          </div>
          <div className="vtx-services-grid">
            {services.map((s) => (
              <article className="vtx-service-card" key={s.num}>
                <p className="vtx-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="vtx-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">VTEX audit</Link> covers all eight plus the integration map and OMS configuration.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>VTEX store management</h2>
            <p className="lead">Everything that has to happen every week, in every store and channel, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="vtx-ops-grid">
            {opsCards.map((c) => (
              <article className="vtx-ops-card" key={c.title}>
                <Image
                  className="vtx-card-img"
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
          <p className="vtx-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to
             the way VTEX multi-store, marketplace and B2B operations actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>VTEX marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On VTEX the first lane has a head start most brands waste: one platform across stores, marketplace and B2B means each channel can be grown on its own terms instead of competing for disconnected budgets.</p>
          </div>
          <div className="vtx-lanes-grid">
            {lanes.map((lane) => (
              <article className="vtx-lane-card" key={lane.title}>
                <Image
                  className="vtx-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="vtx-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="vtx-lane-label-item">
                      <h4 className="vtx-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right vtx-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down vtx-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="vtx-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>VTEX development &amp; technology</h2>
            <p className="lead">On VTEX the platform is SaaS, so the work is configuration, storefront and integration rather than servers — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="vtx-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="vtx-build-intro">Ten areas we work in on VTEX. The integration map and the OMS design are where most engagements start, because they are usually where cost and operational risk quietly accumulate.</p>
          <div className="vtx-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="vtx-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section vtx-page vtx-navy">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>VTEX CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a multi-store operation it leaks in several markets and channels at once. We measure which step and which store leaks most before changing anything.</p>
          </div>
          <div className="vtx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="vtx-journey-item">
                <h4 className="vtx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right vtx-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vtx-conv-grid">
            {conversionCards.map((c) => (
              <article className="vtx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list vtx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="vtx-closing vtx-closing-navy">
            VTEX checkout is configurable enough to help or to hurt, especially across B2C and B2B. We change it against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>VTEX apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every app and integration is a data flow to maintain and a contract to renew.</p>
          </div>
          <div className="vtx-stack-grid">
            {stackCards.map((c) => (
              <article className="vtx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vtx-closing">Every engagement starts with an integration and app audit. Across recent VTEX stores we have taken on, consolidation typically removes duplicate tools and fragile custom flows with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our VTEX growth process</h2>
            <p className="lead">Six steps. On VTEX the audit has to cover integrations and OMS configuration as well as marketing, because a routing rule or a price table can cap a whole channel's conversion rate.</p>
          </div>
          <div className="vtx-steps-grid">
            {steps.map((s) => (
              <article className="vtx-step-card" key={s.num}>
                <p className="vtx-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="vtx-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On VTEX the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>VTEX services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="vtx-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`vtx-compare-row${i % 2 === 1 ? " vtx-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your VTEX agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="vtx-why-grid">
            {whyUs.map((w, i) => (
              <article className="vtx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>VTEX results &amp; case studies</h2>
            <p className="lead">Three VTEX engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="vtx-case-grid">
            {cases.map((c) => (
              <article className="vtx-case-card" key={c.name}>
                <Image
                  className="vtx-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="vtx-case-sub">{c.sub}</p>
                <div>
                  <p className="vtx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="vtx-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="vtx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="vtx-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="vtx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="vtx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="vtx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row vtx-case-btns">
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
      <section className="section vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>VTEX FAQs</h2>
            <p className="lead">
              Eight questions that come up in most VTEX conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section vtx-page final-cta-blue vtx-cta">
        <div className="container">
          <h2>Find out what your VTEX operation is costing you</h2>
          <p className="lead">Book a VTEX audit. We will review the stores, integrations, OMS configuration, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row vtx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a VTEX audit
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
