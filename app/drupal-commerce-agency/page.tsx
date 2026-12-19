import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Drupal Commerce Agency | Development, SEO & Growth",
  description: "Drupal Commerce agency for content-led stores: development, SEO, PPC, CRO and retention, with honest advice on module upkeep, hosting and developer burden.",
  alternates: { canonical: "https://dazzlecommerce.com/drupal-commerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/drupal-commerce-agency/",
    siteName: "Dazzle Commerce",
    title: "Drupal Commerce Agency | Development, SEO & Growth",
    description: "Drupal Commerce agency for content-led stores: development, SEO, PPC, CRO and retention, with honest advice on module upkeep, hosting and developer burden.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Drupal Commerce Agency | Development, SEO & Growth",
    description: "Drupal Commerce agency for content-led stores: development, SEO, PPC, CRO and retention, with honest advice on module upkeep, hosting and developer burden.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Drupal Commerce cost?",
    "a": "The software itself is open source, so there is no licence fee — but that is the smallest part of the bill. Hosting, implementation, custom development, integrations, security updates and ongoing module maintenance are the real cost, and they recur every year. Budget for a development relationship, not a one-off build. We scope total cost of ownership against the revenue the store has to carry, and say plainly if a hosted platform would serve you better."
  },
  {
    "q": "Is Drupal Commerce right for a small store?",
    "a": "Usually not. Drupal Commerce earns its keep when content, community or complex product logic genuinely needs Drupal's flexibility, and when you can fund ongoing development. A small catalog with standard checkout is normally better served by Shopify or WooCommerce, where updates and hosting are somebody else's problem. We will tell you which side of that line you are on."
  },
  {
    "q": "Drupal Commerce or WooCommerce or Shopify?",
    "a": "WooCommerce is the closer cousin — open source, content-friendly, but with a larger commerce-specific ecosystem and lower development burden. Shopify trades control for speed and simplicity. Drupal Commerce wins when the CMS requirements are serious: complex editorial workflows, permissions, multilingual content and commerce in one system. The decision should turn on your content operation and internal capability, not fashion."
  },
  {
    "q": "How long does a Drupal Commerce implementation take?",
    "a": "Weeks to months depending on scope — discovery, theming, product and variation modelling, checkout and tax configuration, integrations, content migration and training. Timelines expand when every legacy process must be replicated. We scope in phases so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over a Drupal Commerce store another agency built?",
    "a": "Yes. Onboarding starts with a documented audit: module and patch inventory, update position, checkout and promotion configuration, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Do we need a decoupled Drupal Commerce frontend?",
    "a": "Usually not. A well-built Drupal theme, properly cached, serves most stores well. Decoupled earns its cost when you have multiple frontends, an app, or a team that genuinely wants a separate frontend stack. We assess it against your roadmap rather than selling it as a default."
  },
  {
    "q": "Can you migrate us to or from Drupal Commerce?",
    "a": "Both directions, including major Drupal version upgrades. Migrations are scoped as projects with URL mapping and redirects per language, product and variation data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the codebase, the data, the domain, the ad accounts and the email platform. Open source means no vendor can hold the store hostage, provided hosting and repositories are in your name. We work under our own logins, and if we part ways our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-code",
    "value": "Open",
    "label": "Source, no licence fee"
  },
  {
    "icon": "fa-solid fa-newspaper",
    "value": "Content",
    "label": "And commerce, one CMS"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+29%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.4s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "No licence fee, but no free lunch either — hosting, Drupal development, module updates and support scoped as the real cost of ownership",
  "Products, variations, checkout flows, promotions and tax configured as one operation, not a pile of contributed modules",
  "Reporting by store, language and margin, so content investment is judged on orders as well as pageviews"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Free software, expensive store",
    "body": "No licence fee, yet development, hosting and maintenance bills that nobody forecast when the platform was chosen."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Contrib module sprawl",
    "body": "Dozens of contributed modules, half overlapping or lightly maintained, slowing the site and complicating every update."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Drupal updates deferred",
    "body": "Core and module security updates postponed because custom code and patches make each release feel risky."
  },
  {
    "icon": "fa-solid fa-user-gear",
    "title": "Developer dependency",
    "body": "Routine merchandising changes that need a Drupal developer because permissions, Views and layouts were never set up for editors."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Checkout built by accretion",
    "body": "Checkout flows, payment gateways and tax rules layered over years until nobody can explain the order total."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Content that does not sell",
    "body": "Strong editorial output with weak product linking, so articles win traffic that never reaches a basket."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow, cache-hostile pages",
    "body": "Uncached Views, heavy media and module overhead turning a capable CMS into a slow shop window."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO and URL drift",
    "body": "Taxonomy, facets and language versions generating duplicate URLs, thin listings and cannibalised category pages."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Variation confusion",
    "body": "Product variations, attributes and pricing rules that shoppers cannot parse and editors cannot maintain."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Content brings readers back, but no lifecycle automation turns that audience into repeat buyers."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "ERP, warehouse and storefront inventory drifting apart, so overselling and cancellations follow."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A Drupal agency, a marketing freelancer and an internal editor each owning a slice and nobody owning revenue."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Drupal Commerce Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, content and merchandising management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Drupal Commerce Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and editorial content, planned per market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Drupal Commerce SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, taxonomy, category and product optimization that respects how Drupal builds URLs and facets."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Drupal Commerce PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Drupal Commerce CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout-flow optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Drupal Commerce Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing by customer group and content interest, so readers become repeat buyers."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Drupal Commerce Development",
    "href": "/ecommerce-development/",
    "body": "Custom modules, theming, API integrations, updates and the performance work open source demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Drupal Commerce Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and editorial content built to sell, not just to publish."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "items": [
      "Product, variation and pricing updates across stores and currencies",
      "Taxonomy, attributes and facets kept to a defined structure",
      "Merchandising — related products, cross-sells and editorial placements",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "items": [
      "Checkout flows, payment gateways and tax configuration",
      "Promotions, coupons and shipping methods per market",
      "Content, landing pages and navigation in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing an online store category page with product cards",
    "items": [
      "Order states, payment status and fulfilment monitored",
      "Carrier, pickup and delivery-promise configuration",
      "Returns, cancellations and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-report.webp",
    "alt": "Laptop showing analytics charts and bar graphs on a desk",
    "items": [
      "Sales by store, language, category and product with period comparison",
      "Content-to-commerce reporting — which articles actually sell",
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
    "img": "/images/ecommerce-seo-hero.webp",
    "alt": "Search analytics charts on a laptop screen",
    "body": "Qualified sessions from editorial and category content written for each market, with product linking designed in rather than bolted on after publication."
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
    "body": "More of that traffic buying, from research-led work on category pages, product variations, search and a checkout flow that shows delivery and tax clearly."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ret-email.webp",
    "alt": "Hand holding a phone showing an email inbox beside a coffee cup",
    "body": "Second and third orders won by customer group and content interest, without paying for the click again — which is what makes the development maths work."
  }
];

const buildItemsA = [
  "Drupal Commerce implementation support — hosting, store setup and phased launch planning",
  "Theme development and storefront customization with performance budgets",
  "Multi-store, multi-language and multi-currency configuration",
  "Migrations from WooCommerce, Magento, Shopify and older Drupal Commerce versions",
  "Decoupled or headless frontends assessed honestly against your team and roadmap"
];

const buildItemsB = [
  "Custom module development where contributed modules genuinely cannot do the job",
  "API and system integrations — ERP, PIM, WMS, POS, CRM and payments",
  "Checkout-flow, promotion and tax configuration with documented rules",
  "Performance optimization — caching, Views and media — against Core Web Vitals",
  "Update management, staging workflow, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and taxonomy structure per language",
      "Search and faceting that stays fast and indexable",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product and variation page structure and content order",
      "Stock, delivery and returns messaging",
      "Trust elements — reviews, guarantees, editorial proof"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across promotions and tax rules",
      "Cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout-flow steps, payment options and order-total clarity",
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
    "body": "Store, catalog, content, SEO, paid media, CRO and retention, plus module inventory, update position and integrations. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort, so sequencing is argued on evidence."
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
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add stores, languages or content programmes once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Drupal Commerce",
    "fit": "Implementation support — hosting choice, store and checkout setup, catalog and integration configuration, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Make content sell",
    "fit": "Content-commerce programme — editorial templates, product linking and category content tied to revenue reporting."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Drupal Commerce SEO — technical foundation, taxonomy and facet control, category and product optimization."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Drupal Commerce CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by customer group and content interest."
  },
  {
    "goal": "Fix updates and modules",
    "fit": "Technical clean-up — module consolidation, update catch-up and performance work on staging first."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane and store running on one plan, one forecast and one owner."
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
  "On Drupal Commerce these three are inseparable. Here they sit in one team, so the module fix and the campaign change happen in the same week.",
  "If Drupal Commerce is the wrong fit for your team — it needs real development capacity — we will say so and recommend the simpler platform instead.",
  "We report contribution after ad spend and COGS, by store and language — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Drupal Commerce and the ad platforms are reconciled before anyone argues about performance.",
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
    "name": "Harbour & Bean",
    "sub": "Drupal Commerce — coffee subscriptions, content-led",
    "img": "/images/aus-ind-food.webp",
    "alt": "Rows of kraft coffee bags on a market table",
    "challenge": "A respected editorial site with a store attached: articles ranked well, but product linking was manual and subscription checkout confused new buyers.",
    "services": "Drupal Commerce management, SEO and development.",
    "strategy": "Treat content as a sales channel — editorial templates with designed product placements, and a simplified subscription checkout flow.",
    "execution": "Template rebuild, internal-linking programme, checkout-flow simplification and feed reconciliation.",
    "result": "Organic revenue up 29% in six months, with subscription starts rising alongside article traffic.",
    "metrics": [
      {
        "value": "+29%",
        "label": "Organic revenue"
      },
      {
        "value": "+34%",
        "label": "Subscription starts"
      },
      {
        "value": "2.4s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Northfield Audio",
    "sub": "Drupal Commerce — electronics, module clean-up",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "challenge": "Sixty-plus contributed modules, updates a year behind, and facet pages generating thousands of thin, indexable URLs.",
    "services": "Development, SEO and CRO.",
    "strategy": "Consolidate modules, catch up updates on staging, then fix facet and taxonomy indexation before touching design.",
    "execution": "Module audit and removal, staged update programme, facet rules and canonical clean-up.",
    "result": "Indexable thin pages cut sharply, update cycle restored, category conversion up within two quarters.",
    "metrics": [
      {
        "value": "-61%",
        "label": "Thin indexed pages"
      },
      {
        "value": "23",
        "label": "Modules removed"
      },
      {
        "value": "+18%",
        "label": "Category conversion"
      }
    ]
  },
  {
    "name": "Sable Botanics",
    "sub": "Drupal Commerce — beauty, multi-currency",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare oil bottles and a cream jar among dried leaves",
    "challenge": "One store selling in three currencies with tax and shipping rules copied from the home market, and returns rising in the newest region.",
    "services": "Store management, integrations and email & retention.",
    "strategy": "Configure each market properly — currency, tax, carriers and localized content — rather than converting prices at checkout.",
    "execution": "Multi-currency configuration, tax and shipping rebuild, localized landing pages and nine lifecycle flows.",
    "result": "New-region conversion close to the home market within two quarters, returns back to normal levels.",
    "metrics": [
      {
        "value": "+24%",
        "label": "Regional conversion"
      },
      {
        "value": "3",
        "label": "Currencies configured"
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
    <div className="dru-card-head">
      <span className="dru-tile dru-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function DrupalCommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dru-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Drupal Commerce Agency</Pill>
              <h1>A Drupal Commerce Agency for Content-Led Stores That Need Commerce Built Their Way</h1>
              <p className="lead">Management, marketing, development and creative for Drupal Commerce — the open-source commerce framework on Drupal, where product, content and community live in one system. We run the trading and the technology together, so editorial ambition does not outrun checkout reliability.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dru-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Drupal Commerce audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dru-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/platforms-hero.webp"
                  alt="Team working together on laptops around a table"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dru-hero-stats">
                {heroStats.map((s) => (
                  <div className="dru-hero-stat" key={s.label}>
                    <span className="dru-hero-stat-icon">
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
      <section className="section dru-page">
        <div className="container">
          <div className="dru-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Drupal Commerce challenges we solve</h2>
            <p className="lead">Drupal Commerce is a framework, not a turnkey shop. That flexibility is exactly why content-rich brands choose it — and why stores drift when nobody owns module choices, update cadence and the commerce configuration underneath the editorial layer.</p>
          </div>
          <div className="dru-prob-grid">
            {problems.map((p) => (
              <article className="dru-prob-card" key={p.title}>
                <span className="dru-tile dru-tile-orange dru-tile-lg">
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
      <section className="section section-soft dru-page">
        <div className="container">
          <div className="dru-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Drupal Commerce services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Drupal Commerce specifically.</p>
          </div>
          <div className="dru-services-grid">
            {services.map((s) => (
              <article className="dru-service-card" key={s.num}>
                <p className="dru-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dru-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Drupal Commerce audit</Link> covers all eight plus the module inventory and update position. Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft dru-page">
        <div className="container">
          <div className="dru-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Drupal Commerce store management</h2>
            <p className="lead">Everything that has to happen every week — catalog, content, orders and reporting — whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="dru-ops-grid">
            {opsCards.map((c) => (
              <article className="dru-ops-card" key={c.title}>
                <Image
                  className="dru-card-img"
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
          <p className="dru-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Drupal Commerce stores, checkout flows and editorial teams actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section dru-page">
        <div className="container">
          <div className="dru-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Drupal Commerce marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Drupal Commerce the first lane has a head start many brands waste: a real CMS, so buying guides, stories and category content can live natively beside the products they sell.</p>
          </div>
          <div className="dru-lanes-grid">
            {lanes.map((lane) => (
              <article className="dru-lane-card" key={lane.title}>
                <Image
                  className="dru-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="dru-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="dru-lane-label-item">
                      <h4 className="dru-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right dru-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down dru-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="dru-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft dru-page">
        <div className="container">
          <div className="dru-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Drupal Commerce development &amp; technology</h2>
            <p className="lead">Drupal Commerce is open source, so the work is custom modules, theming, APIs and disciplined updates rather than fighting a closed platform — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="dru-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="dru-build-intro">Ten areas we work in on Drupal Commerce. The module inventory and update position are where most engagements start, because they are usually where cost and risk quietly accumulate.</p>
          <div className="dru-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="dru-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section dru-page dru-navy">
        <div className="container">
          <div className="dru-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Drupal Commerce CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a content-led store it leaks between the article and the basket as well. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="dru-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dru-journey-item">
                <h4 className="dru-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right dru-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dru-conv-grid">
            {conversionCards.map((c) => (
              <article className="dru-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dru-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dru-closing dru-closing-navy">
            Drupal Commerce checkout flows and promotions are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section dru-page">
        <div className="container">
          <div className="dru-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Drupal Commerce apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every contributed module is code to update and a maintainer to depend on.</p>
          </div>
          <div className="dru-stack-grid">
            {stackCards.map((c) => (
              <article className="dru-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dru-closing">Every engagement starts with a module and integration audit. Across recent Drupal Commerce stores we have taken on, consolidation typically removes overlapping contributed modules and fragile patches with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft dru-page">
        <div className="container">
          <div className="dru-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Drupal Commerce growth process</h2>
            <p className="lead">Six steps. On Drupal Commerce the audit has to cover modules, updates and integrations as well as marketing, because a slow View or a broken promotion rule can cap a whole category's conversion rate.</p>
          </div>
          <div className="dru-steps-grid">
            {steps.map((s) => (
              <article className="dru-step-card" key={s.num}>
                <p className="dru-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dru-closing">The audit covers store, content, SEO, paid media, CRO, retention and technology together. On Drupal Commerce the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section dru-page">
        <div className="container">
          <div className="dru-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Drupal Commerce services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="dru-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`dru-compare-row${i % 2 === 1 ? " dru-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft dru-page">
        <div className="container">
          <div className="dru-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Drupal Commerce agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="dru-why-grid">
            {whyUs.map((w, i) => (
              <article className="dru-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section dru-page">
        <div className="container">
          <div className="dru-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Drupal Commerce results &amp; case studies</h2>
            <p className="lead">Three Drupal Commerce engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="dru-case-grid">
            {cases.map((c) => (
              <article className="dru-case-card" key={c.name}>
                <Image
                  className="dru-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="dru-case-sub">{c.sub}</p>
                <div>
                  <p className="dru-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dru-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dru-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dru-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="dru-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dru-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dru-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dru-case-btns">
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
      <section className="section dru-page">
        <div className="container">
          <div className="dru-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Drupal Commerce FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Drupal Commerce conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section dru-page final-cta-blue dru-cta">
        <div className="container">
          <h2>Find out what your Drupal Commerce store is costing you</h2>
          <p className="lead">Book a Drupal Commerce audit. We will review the store, modules, update position, integrations, content, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dru-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Drupal Commerce audit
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
