import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Fabric Agency | Fabric Commerce, Headless & AI Merchandising",
  description: "Fabric agency for headless commerce and AI-shopping merchandising: catalog enrichment, SEO, PPC, CRO and retention, with honest advice on licensing and fit.",
  alternates: { canonical: "https://dazzlecommerce.com/fabric-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/fabric-agency/",
    siteName: "Dazzle Commerce",
    title: "Fabric Agency | Fabric Commerce, Headless & AI Merchandising",
    description: "Fabric agency for headless commerce and AI-shopping merchandising: catalog enrichment, SEO, PPC, CRO and retention, with honest advice on licensing and fit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fabric Agency | Fabric Commerce, Headless & AI Merchandising",
    description: "Fabric agency for headless commerce and AI-shopping merchandising: catalog enrichment, SEO, PPC, CRO and retention, with honest advice on licensing and fit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Fabric cost?",
    "a": "Fabric is enterprise software with negotiated licensing — there is no public price list to quote honestly, and the licence is only part of the bill. Implementation, headless front-end development, integrations and ongoing product-data work usually cost as much again. We scope total cost against the revenue the store has to carry, and tell you plainly if a simpler platform or a narrower AI-visibility tool would serve you better."
  },
  {
    "q": "Is Fabric a commerce platform or an AI merchandising tool?",
    "a": "Both, and that is the honest caveat. Fabric built modular headless commerce — cart, checkout, PIM, OMS, experience tooling — and now leads with merchandising for AI shopping, connecting catalogs to answer engines. Before signing, be clear which job you are buying it for, what the roadmap emphasises, and what happens to the modules you depend on. We help you ask those questions before the contract, not after."
  },
  {
    "q": "Fabric or Shopify Plus or commercetools?",
    "a": "Usually the decision turns on complexity versus convenience. Shopify Plus trades control for speed and simplicity and suits most brands. commercetools is the heavier composable core. Fabric's case is strongest where catalog scale and AI-shopping visibility are the bottleneck, or where its modules replace several tools at once. We recommend based on your catalog, team and roadmap — not on which generates more billable development."
  },
  {
    "q": "How long does a Fabric implementation take?",
    "a": "Weeks for a focused AI-merchandising rollout on an existing platform; months for a headless commerce build with integrations. Timelines compress when scope is disciplined and expand when every legacy process must be replicated. We scope in phases so value lands early rather than waiting for everything at once."
  },
  {
    "q": "Can you work with Fabric on top of our existing platform?",
    "a": "Yes — Fabric is designed to work across commerce platforms, including Shopify. Onboarding starts with a stack map: which system owns catalog, price, stock, orders and content, where data drifts, and what Fabric should and should not touch. You keep that document whether or not we continue together."
  },
  {
    "q": "Do we need a headless storefront to use Fabric?",
    "a": "Usually not. If your current storefront trades well, Fabric's catalog and AI-merchandising value can sit on top of it. Headless earns its cost when you have multiple frontends, an app, or a team that genuinely wants to run a separate frontend stack. We assess it against your roadmap rather than selling it as a default."
  },
  {
    "q": "Can you migrate us to or from Fabric?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects, catalog and attribute-model checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, the catalog data, the domain, the ad accounts and the email platform, subject to any Fabric contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-robot",
    "value": "AI",
    "label": "Answer-engine visibility"
  },
  {
    "icon": "fa-solid fa-plug",
    "value": "API",
    "label": "Modular, headless core"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+28%",
    "label": "AI-referred revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.1s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Catalog and product data enriched so AI answer engines can actually recommend your products, with human review before anything publishes",
  "Headless architecture and module choices scoped honestly — what Fabric should own, and what your existing platform should keep",
  "Visibility measured across AI engines, organic search and paid media together, so one channel's gain is not another's quiet loss"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Enterprise licence, unclear return",
    "body": "A platform contract signed for headless ambitions before anyone checked whether the catalog, traffic or team justified it."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Bought for one job, used for another",
    "body": "Fabric's focus has shifted toward AI merchandising; teams that bought a commerce core can find the roadmap moving under them."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Thin product data",
    "body": "Missing attributes, sizing, care and compatibility details that cost you AI recommendations and organic rankings alike."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Headless complexity",
    "body": "A separate front end, more moving parts, and nobody owning performance, SEO rendering or release discipline."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Modules overlapping the stack",
    "body": "Fabric PIM, OMS or experience tools duplicating systems you already pay for, with data drifting between them."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "AI visibility unmeasured",
    "body": "Shoppers asking answer engines what to buy, and no idea whether your products are recommended or invisible."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Enrichment without governance",
    "body": "AI-generated attributes and copy published without brand review, so errors scale as fast as the catalog."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in the replatform",
    "body": "URL structure, canonicals and structured data mishandled moving to a headless front end."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout nobody owns",
    "body": "Cart and checkout modules configured once at launch, then left while payment expectations move on."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation behind the shiny new architecture."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "ERP, warehouse and storefront inventory drifting apart, so overselling and cancellations follow."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A systems integrator, a marketing freelancer and an internal team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Fabric Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day catalog, merchandising and product-data management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Fabric Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across AI visibility, search, paid, social, email and content, planned as one demand system."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Fabric SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization — plus the structured product data answer engines rely on."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Fabric PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off feeds reconciled with your Fabric catalog."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Fabric CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Fabric Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Fabric Development",
    "href": "/ecommerce-development/",
    "body": "API integrations, headless front-end work and the release discipline a modular stack demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Fabric Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product content and enrichment with brand governance — human-reviewed, not auto-published."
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
      "Product, variant and attribute updates across every channel Fabric feeds",
      "Taxonomy and attribute completeness checked against what AI engines actually ask",
      "Enrichment queues reviewed and approved before publishing",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle arranged on striped linen",
    "items": [
      "Merchandising rules, promotions and pricing configuration",
      "Experience and landing-page updates without developer tickets where possible",
      "Feed and syndication health for marketplaces and answer engines"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing an online store category page with product cards",
    "items": [
      "Order states, payment status and fulfilment exceptions monitored",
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
      "Sales by channel and category with period comparison",
      "AI-referred traffic and recommendation share tracked alongside organic",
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
    "body": "Qualified sessions from search, paid media and increasingly AI answer engines — with product data rich enough for all three to recommend you accurately."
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
    "body": "More of that traffic buying, from research-led work on category pages, product pages, search and a checkout that earns trust early."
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
    "body": "Second and third orders won without paying for the click again — which is what makes an enterprise licence maths work."
  }
];

const buildItemsA = [
  "Fabric implementation support — module selection, phased rollout and honest scope control",
  "Headless storefront development with performance and SEO-rendering budgets",
  "Catalog, PIM and attribute-model design that serves shoppers and answer engines",
  "Migrations to or from Fabric, including keeping your current platform where it still fits",
  "AI merchandising setup — visibility monitoring, enrichment workflows and approval governance"
];

const buildItemsB = [
  "API and system integrations — ERP, PLM, WMS, POS, CRM and payments",
  "Cart, checkout and OMS configuration where Fabric owns those jobs",
  "Feed and syndication engineering for search, marketplaces and AI engines",
  "Performance optimization against Core Web Vitals and real device data",
  "Release management, monitoring and incident response across the modular stack"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure that survives headless rendering",
      "Site search and filtering that stays fast",
      "Category layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Variant, stock and delivery messaging",
      "Reviews, guarantees and returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across promotions and price rules",
      "Cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, payment options and delivery clarity",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout, monitoring and documentation"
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
      "AI-visibility and attribution reporting",
      "Post-purchase surveys"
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
      "ERP, PIM and PLM",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog data, AI visibility, SEO, paid media, CRO and retention, plus architecture and licence scope. You keep the document either way."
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
    "body": "Weekly delivery against a shared board, with enrichment and releases going through review before they touch live data."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion, AOV, repeat rate and AI-recommendation share, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add modules or channels only once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Get recommended by AI shoppers",
    "fit": "AI merchandising — catalog enrichment, visibility monitoring and answer-engine optimisation with human governance."
  },
  {
    "goal": "Launch or replatform headless",
    "fit": "Implementation support — module scope, storefront, catalog and integration setup, launch checklist and monitoring."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Fabric SEO — technical foundation, structured product data, category and product optimization."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Fabric CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation behind the new architecture."
  },
  {
    "goal": "Fix data and duplication",
    "fit": "Catalog clean-up — attribute model, enrichment backlog and one owner per data domain."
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
  "We are not a web shop that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "On Fabric these three are inseparable. Here they sit in one team, so the data fix and the campaign change happen in the same week.",
  "If Fabric is more platform than your catalog or team needs — or a simpler tool covers the AI-visibility job — we will say so instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, including AI-referred revenue — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Fabric and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, code review and rollback across a modular stack. No unreviewed enrichment published on a Friday afternoon.",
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
    "name": "Northfield Outdoor",
    "sub": "Fabric — outdoor retail, AI merchandising",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "challenge": "Strong products invisible in AI answers: thin sizing, care and use-case attributes meant answer engines recommended competitors.",
    "services": "AI merchandising, SEO and catalog management.",
    "strategy": "Enrich the attributes shoppers actually ask about, monitor recommendation share weekly, and govern publishing with human review.",
    "execution": "Attribute enrichment sprints, weekly recommendation-share monitoring and approval governance for every publish.",
    "result": "AI-referred revenue up 28% in six months, with organic category rankings improving on the same data work.",
    "metrics": [
      {
        "value": "+28%",
        "label": "AI-referred revenue"
      },
      {
        "value": "Top 3",
        "label": "Answer share"
      },
      {
        "value": "2.1s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Harlow Home",
    "sub": "Fabric — homeware, headless rebuild",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "challenge": "A headless rebuild that launched slow, lost category rankings, and left merchandisers dependent on developers for every change.",
    "services": "Development, SEO and CRO.",
    "strategy": "Fix rendering and performance budgets, restore structured data and redirects, and give merchandisers governed self-serve tooling.",
    "execution": "Rendering and redirect fixes, structured-data restoration and merchandiser tooling shipped in phased releases.",
    "result": "Rankings recovered within a quarter and campaign pages stopped waiting on the dev queue.",
    "metrics": [
      {
        "value": "-44%",
        "label": "Mobile load time"
      },
      {
        "value": "+19%",
        "label": "Organic revenue"
      },
      {
        "value": "0",
        "label": "Dev tickets / campaign"
      }
    ]
  },
  {
    "name": "Vela Beauty",
    "sub": "Fabric — beauty, catalog enrichment",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "challenge": "Thousands of SKUs with inconsistent shade, ingredient and routine data across the store, feeds and marketplaces.",
    "services": "Catalog management, PPC and retention.",
    "strategy": "One attribute model, enrichment backlog cleared in priority order, feeds reconciled to the same source.",
    "execution": "Attribute-model rebuild, prioritised enrichment backlog and feed reconciliation to a single source of truth.",
    "result": "Feed disapprovals fell away and repeat rate rose as shade-finding content finally matched the data.",
    "metrics": [
      {
        "value": "-61%",
        "label": "Feed errors"
      },
      {
        "value": "+17%",
        "label": "Repeat rate"
      },
      {
        "value": "12k",
        "label": "SKUs enriched"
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
    <div className="fab-card-head">
      <span className="fab-tile fab-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function FabricAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fab-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Fabric Agency</Pill>
              <h1>A Fabric Agency for Brands That Want to Be Found by AI Shoppers — and Still Sell Well to Humans</h1>
              <p className="lead">Management, marketing, development and creative around Fabric — the modular, API-first commerce platform from fabric.inc that has evolved into a merchandising layer for AI shopping. We help you use its catalog, product-data and experience tooling to win recommendations in answer engines without neglecting the storefront, search and paid media that pay today.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fab-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fabric audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fab-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/adobe-commerce-hero.webp"
                  alt="Grand retail hall with market stalls and shoppers under a high ceiling"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fab-hero-stats">
                {heroStats.map((s) => (
                  <div className="fab-hero-stat" key={s.label}>
                    <span className="fab-hero-stat-icon">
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
      <section className="section fab-page">
        <div className="container">
          <div className="fab-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Fabric challenges we solve</h2>
            <p className="lead">Fabric began as a headless commerce platform — modular cart, checkout, PIM, OMS and experience tooling — and now leads with merchandising for AI shopping. That dual identity is its strength and its trap: buy it for the wrong job and you pay enterprise money for a problem a simpler tool solves.</p>
          </div>
          <div className="fab-prob-grid">
            {problems.map((p) => (
              <article className="fab-prob-card" key={p.title}>
                <span className="fab-tile fab-tile-orange fab-tile-lg">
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
      <section className="section section-soft fab-page">
        <div className="container">
          <div className="fab-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Fabric services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave when Fabric is in the stack.</p>
          </div>
          <div className="fab-services-grid">
            {services.map((s) => (
              <article className="fab-service-card" key={s.num}>
                <p className="fab-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="fab-closing">Not sure where the money is leaking? A <Link href="/contact/">Fabric audit</Link> covers all eight plus catalog data and AI visibility. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft fab-page">
        <div className="container">
          <div className="fab-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Fabric store management</h2>
            <p className="lead">Whether Fabric runs your commerce core or sits on top of another platform, the weekly work is the same: clean product data, merchandising decisions, orders flowing, and reporting somebody reads.</p>
          </div>
          <div className="fab-ops-grid">
            {opsCards.map((c) => (
              <article className="fab-ops-card" key={c.title}>
                <Image
                  className="fab-card-img"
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
          <p className="fab-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to modular stacks and product-data operations.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section fab-page">
        <div className="container">
          <div className="fab-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Fabric marketing & growth</h2>
            <p className="lead">Three lanes, three outcomes. Fabric adds a fourth surface most brands are not measuring yet — AI answer engines — so we fold it into the traffic lane rather than treating it as a novelty.</p>
          </div>
          <div className="fab-lanes-grid">
            {lanes.map((lane) => (
              <article className="fab-lane-card" key={lane.title}>
                <Image
                  className="fab-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="fab-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="fab-lane-label-item">
                      <h4 className="fab-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right fab-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down fab-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="fab-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft fab-page">
        <div className="container">
          <div className="fab-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Fabric development & technology</h2>
            <p className="lead">Fabric is API-first and modular, which means architecture decisions are real decisions. We plan them around the trading operation, not around a diagram.</p>
          </div>
          <Image
            className="fab-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="fab-build-intro">Ten areas we work in on Fabric. Architecture and product-data quality are where most engagements start, because they decide whether the licence can ever pay back.</p>
          <div className="fab-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="fab-closing">The full engineering process, stack and QA approach sits on our <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section fab-page fab-navy">
        <div className="container">
          <div className="fab-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Fabric CRO & customer experience</h2>
            <p className="lead">Every step leaks, and with a headless front end the leaks are yours to find. We measure which step loses the most money before redesigning anything.</p>
          </div>
          <div className="fab-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fab-journey-item">
                <h4 className="fab-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right fab-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fab-conv-grid">
            {conversionCards.map((c) => (
              <article className="fab-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fab-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fab-closing fab-closing-navy">A headless front end gives you freedom and removes your excuses. We change it against evidence, using the method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section fab-page">
        <div className="container">
          <div className="fab-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Fabric apps & integrations</h2>
            <p className="lead">We are vendor-neutral. Fabric works across commerce platforms, so the question is always which system owns which job — duplication is where cost and data drift creep in.</p>
          </div>
          <div className="fab-stack-grid">
            {stackCards.map((c) => (
              <article className="fab-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fab-closing">Every engagement starts with a stack map: which system owns catalog, price, stock, orders and content. Across recent Fabric work, removing duplicated ownership has saved more than any single optimisation gained.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft fab-page">
        <div className="container">
          <div className="fab-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Fabric growth process</h2>
            <p className="lead">Six steps. With Fabric the audit has to cover product-data quality and AI visibility alongside the store, because thin attributes now cost you recommendations as well as rankings.</p>
          </div>
          <div className="fab-steps-grid">
            {steps.map((s) => (
              <article className="fab-step-card" key={s.num}>
                <p className="fab-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="fab-closing">The audit covers store, data, SEO, paid media, CRO, retention and technology together. On Fabric the constraint is as often product data as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section fab-page">
        <div className="container">
          <div className="fab-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Fabric services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not all eight — and some need to hear that Fabric is more platform than they require.</p>
          </div>
          <div className="fab-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`fab-compare-row${i % 2 === 1 ? " fab-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft fab-page">
        <div className="container">
          <div className="fab-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Fabric agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="fab-why-grid">
            {whyUs.map((w, i) => (
              <article className="fab-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section fab-page">
        <div className="container">
          <div className="fab-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Fabric results & case studies</h2>
            <p className="lead">Three Fabric engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="fab-case-grid">
            {cases.map((c) => (
              <article className="fab-case-card" key={c.name}>
                <Image
                  className="fab-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="fab-case-sub">{c.sub}</p>
                <div>
                  <p className="fab-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fab-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fab-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fab-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="fab-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fab-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fab-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fab-case-btns">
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
      <section className="section fab-page">
        <div className="container">
          <div className="fab-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Fabric FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Fabric conversations. More on <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section fab-page final-cta-blue fab-cta">
        <div className="container">
          <h2>Find out whether Fabric is earning its licence</h2>
          <p className="lead">Book a Fabric audit. We will review your catalog data, AI visibility, storefront, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fab-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fabric audit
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
