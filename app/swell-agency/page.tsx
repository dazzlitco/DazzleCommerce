import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Swell Agency | Swell Store Management, SEO & Growth",
  description: "Swell agency for subscription, B2B and DTC stores: management, SEO, PPC, CRO, development and retention, with honest advice on plans, themes and headless.",
  alternates: { canonical: "https://dazzlecommerce.com/swell-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/swell-agency/",
    siteName: "Dazzle Commerce",
    title: "Swell Agency | Swell Store Management, SEO & Growth",
    description: "Swell agency for subscription, B2B and DTC stores: management, SEO, PPC, CRO, development and retention, with honest advice on plans, themes and headless.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swell Agency | Swell Store Management, SEO & Growth",
    description: "Swell agency for subscription, B2B and DTC stores: management, SEO, PPC, CRO, development and retention, with honest advice on plans, themes and headless.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Swell cost?",
    "a": "Swell is sold as tiered SaaS plans, generally scaling with sales volume and API usage, with custom pricing at the top end — check current plan terms before budgeting, because limits and overages matter more than the headline. On top of the plan sit implementation, storefront development, integrations and ongoing marketing. We scope the total against the revenue the store has to carry, and tell you plainly if a simpler platform would serve you better."
  },
  {
    "q": "Swell or Shopify?",
    "a": "Shopify is the safer default for a standard store: bigger app ecosystem, more developers, fewer surprises. Swell earns its place when you need what Shopify makes awkward — native subscriptions with flexible models, B2B pricing alongside DTC, custom data models, or a headless build without app sprawl. We recommend based on your model, not on which platform we prefer building on."
  },
  {
    "q": "Do we need a headless Swell storefront?",
    "a": "Usually not at first. A well-built themed storefront launches faster and is cheaper to run. Headless earns its cost when you have multiple frontends, an app, or a team that genuinely wants to run a separate frontend stack. We assess it against your roadmap rather than selling it as a default."
  },
  {
    "q": "How long does a Swell implementation take?",
    "a": "Weeks to months depending on scope — plan and storefront route, catalog and subscription configuration, integrations, testing and training. Timelines compress when scope is disciplined and expand when every legacy process must be replicated. We scope in phases so trading starts on a solid core."
  },
  {
    "q": "Can you take over a Swell store another agency built?",
    "a": "Yes. Onboarding starts with a documented audit: plan fit, theme or frontend state, subscription and price-rule configuration, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together."
  },
  {
    "q": "Can Swell handle B2B and DTC together?",
    "a": "Yes — that is one of its genuine strengths, with B2B accounts, customer-specific pricing and terms alongside a consumer storefront. The caveat is operational: two buying motions need two merchandising and reporting disciplines, which is where most mixed stores quietly fail."
  },
  {
    "q": "Can you migrate us to or from Swell?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects, catalog, subscription and pricing data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves. Active subscriptions need particular care — payment tokens and renewal dates are planned explicitly."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, the data, the domain, the ad accounts and the email platform, subject to your Swell plan contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-rotate-right",
    "value": "Subs",
    "label": "Subscriptions built in"
  },
  {
    "icon": "fa-solid fa-plug",
    "value": "API",
    "label": "Headless-ready core"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+29%",
    "label": "Subscription revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.1s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Plan and sales limits scoped honestly — subscription tiers, API usage and overages weighed against your actual trading volume",
  "Products, price rules, subscriptions and B2B accounts configured as one operation, not a pile of workarounds",
  "Reporting by product type, subscriber cohort and margin, so growth decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Plan limits, surprise overages",
    "body": "A tier chosen on headline price, then sales or API usage pushes the bill up mid-growth."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Subscriptions bolted on badly",
    "body": "Recurring offers configured without dunning, pauses, swaps or cancellation saves — churn by design."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Theme stretched past its limits",
    "body": "A hosted theme customised until every update is a negotiation."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Headless with no SEO plan",
    "body": "A custom frontend that launches fast for users and invisible to search engines."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "B2B pricing in spreadsheets",
    "body": "Wholesale price lists and terms maintained outside the platform bought to handle them."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Custom models, messy data",
    "body": "Flexible product and content models that nobody governed, so reporting stops agreeing with itself."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow storefront",
    "body": "Heavy scripts, unoptimised media and app overhead turning a capable platform into a slow shop window."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in migration",
    "body": "URL structure, canonicals and redirects mishandled moving from Shopify or WooCommerce."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment options, subscription choices and account flows that confuse first-time buyers."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by subscriber status or segment."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "Warehouse, subscriptions and storefront inventory drifting apart, so renewals ship late or not at all."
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
    "title": "Swell Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, subscription and merchandising management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Swell Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per product type and market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Swell SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization for themed and headless Swell storefronts alike."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Swell PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Swell CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, subscription offers, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Swell Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by subscriber status and segment, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Swell Development",
    "href": "/ecommerce-development/",
    "body": "Theme and headless development, API integrations and the custom data-model work Swell makes possible."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Swell Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and storefront content that sells the subscription as clearly as the product."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "items": [
      "Product, variant, bundle and subscription-plan updates",
      "Categories, attributes and custom fields kept to a defined taxonomy",
      "Merchandising — cross-sells, bundles and subscribe-and-save offers",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/fdb-subscription.webp",
    "alt": "A gourmet subscription box packed with pastries, fruit and chocolate",
    "items": [
      "Price rules, promotions and shipping configuration per market",
      "B2B accounts, wholesale pricing and payment terms",
      "Storefront pages, navigation and content in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-web-design-product-template.webp",
    "alt": "Laptop showing a canvas backpack product page beside a notebook",
    "items": [
      "Order, subscription and payment status monitored",
      "Carrier, pickup and delivery-promise configuration",
      "Returns, cancellations, pauses and failed-payment recovery reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands holding a branded delivery box, the unboxing moment that sets up a second order",
    "items": [
      "Sales by product type, cohort, category and market with period comparison",
      "Store performance — conversion rate, AOV, churn and repeat rate",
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
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator filming a fashion video on a camera",
    "body": "Qualified sessions in each market you sell in, with category and guide content written for that audience rather than translated as an afterthought."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-app-development-browse-and-buy.webp",
    "alt": "Hand holding a phone showing a red dress product page",
    "body": "More of that traffic buying — and subscribing — from research-led work on product pages, offer framing, search and checkout clarity."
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
    "body": "Second and third orders won by subscriber status and segment, without paying for the click again — which is what makes subscription maths work."
  }
];

const buildItemsA = [
  "Swell implementation — plan choice, storefront route and phased launch planning",
  "Theme development and storefront customisation with performance budgets",
  "Headless storefront options assessed honestly against your team and roadmap",
  "Multi-currency, multi-language and B2B account configuration",
  "Migrations from Shopify, WooCommerce, Magento and custom platforms"
];

const buildItemsB = [
  "Subscription configuration — plans, dunning, pauses, swaps and cancellation flows",
  "Custom data models and backend functions where the standard model cannot do the job",
  "API and system integrations — ERP, WMS, POS, CRM, payments and fulfilment",
  "Performance optimization against Core Web Vitals and real device data",
  "App and integration audits, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure per market",
      "Search and filtering that stays fast",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and subscription offer framing",
      "Variant, stock and delivery messaging",
      "Trust elements — reviews, guarantees, pause-anytime promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across one-off and subscription items",
      "Bundles and cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, payment options and subscription terms clarity",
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
      "ERP and accounting",
      "Subscription analytics and dunning tools"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, subscriptions, SEO, paid media, CRO and retention, plus plan fit and integrations. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per product type and market, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with storefront changes tested before they touch the live store."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV, churn and repeat rate, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add markets, product types or B2B segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Swell",
    "fit": "Implementation support — plan and storefront choice, catalog and subscription setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Sell subscriptions properly",
    "fit": "Subscription build-out — plans, dunning, account portal, pause and swap flows, cancellation saves."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Swell SEO — technical foundation, category and product optimization in every market."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Swell CRO — research, prioritised hypotheses and testing across product, offer, cart and checkout."
  },
  {
    "goal": "Reduce churn",
    "fit": "Retention work — lifecycle flows, failed-payment recovery and segmentation by subscriber status."
  },
  {
    "goal": "Add B2B or wholesale",
    "fit": "B2B configuration — accounts, price lists, terms and bulk ordering alongside your DTC store."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane and product type running on one plan, one forecast and one owner."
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
  "On Swell these three are inseparable. Here they sit in one team, so the subscription fix and the campaign change happen in the same week.",
  "If Swell is the wrong fit for your model or team, we will say so and recommend the simpler platform instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by cohort — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Swell and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control and tested releases for storefront work. No theme edits live on a Friday afternoon.",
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
    "name": "Kova Skin Lab",
    "sub": "Swell — skincare subscriptions",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "challenge": "A subscription offer buried under the one-off price, no dunning, and churn nobody was measuring by cohort.",
    "services": "Swell management, CRO and retention.",
    "strategy": "Reframe the offer around the routine, fix failed-payment recovery, then build lifecycle flows by subscriber status.",
    "execution": "Product-page and account-portal rebuild, dunning configuration, nine lifecycle flows and a cohort dashboard.",
    "result": "Subscription revenue up 29% in five months, with involuntary churn cut by a third.",
    "metrics": [
      {
        "value": "+29%",
        "label": "Subscription revenue"
      },
      {
        "value": "-33%",
        "label": "Involuntary churn"
      },
      {
        "value": "2.1s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Harbour Roast Co.",
    "sub": "Swell — coffee, DTC and wholesale",
    "img": "/images/fdb-hero.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "challenge": "Wholesale pricing in spreadsheets, quotes by email, and a DTC store that treated trade buyers as an afterthought.",
    "services": "B2B configuration, integrations and management.",
    "strategy": "Configure B2B accounts, price lists and terms properly, and connect fulfilment so stock stops drifting.",
    "execution": "B2B account setup, wholesale price-rule migration, fulfilment integration and buyer onboarding flows.",
    "result": "Manual quote handling fell sharply and wholesale repeat ordering moved online within one quarter.",
    "metrics": [
      {
        "value": "-41%",
        "label": "Manual quotes"
      },
      {
        "value": "+24%",
        "label": "Wholesale repeat rate"
      },
      {
        "value": "B2B",
        "label": "Accounts live"
      }
    ]
  },
  {
    "name": "Velour Athletics",
    "sub": "Swell — apparel, headless rebuild",
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "challenge": "A headless storefront that launched fast and ranked for almost nothing, because category content was never rendered for search.",
    "services": "Development, SEO and email & retention.",
    "strategy": "Fix rendering and indexation first, then rebuild category content around real search demand.",
    "execution": "Metadata and sitemap overhaul, internal-linking rebuild, performance budget and lifecycle flows by segment.",
    "result": "Organic revenue recovered past the pre-migration baseline within two quarters, repeat rate up with it.",
    "metrics": [
      {
        "value": "+26%",
        "label": "Organic revenue"
      },
      {
        "value": "-44%",
        "label": "Mobile load time"
      },
      {
        "value": "+19%",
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
    <div className="swe-card-head">
      <span className="swe-tile swe-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function SwellAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero swe-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Swell Agency</Pill>
              <h1>A Swell Agency for Brands That Outgrew Their First Platform's Rules</h1>
              <p className="lead">Management, marketing, development and creative for Swell — the API-first SaaS platform with subscriptions, B2B pricing and custom data models built in — run by a team that owns the trading as well as the storefront.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row swe-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Swell audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="swe-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bigcommerce-hero.webp"
                  alt="Online store owner checking a parcel beside a laptop and packed orders"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="swe-hero-stats">
                {heroStats.map((s) => (
                  <div className="swe-hero-stat" key={s.label}>
                    <span className="swe-hero-stat-icon">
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
      <section className="section swe-page">
        <div className="container">
          <div className="swe-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Swell challenges we solve</h2>
            <p className="lead">Swell gives you unusual flexibility for a SaaS platform — subscriptions, B2B pricing, custom models, headless options — which also means configuration choices have operational consequences. Most of what goes wrong is plan misfit and subscription setup nobody finished.</p>
          </div>
          <div className="swe-prob-grid">
            {problems.map((p) => (
              <article className="swe-prob-card" key={p.title}>
                <span className="swe-tile swe-tile-orange swe-tile-lg">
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
      <section className="section section-soft swe-page">
        <div className="container">
          <div className="swe-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Swell services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Swell specifically.</p>
          </div>
          <div className="swe-services-grid">
            {services.map((s) => (
              <article className="swe-service-card" key={s.num}>
                <p className="swe-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="swe-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Swell audit</Link> covers all eight plus plan fit and subscription configuration.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft swe-page">
        <div className="container">
          <div className="swe-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Swell store management</h2>
            <p className="lead">Everything that has to happen every week, for subscribers, wholesale buyers and one-off customers alike, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="swe-ops-grid">
            {opsCards.map((c) => (
              <article className="swe-ops-card" key={c.title}>
                <Image
                  className="swe-card-img"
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
          <p className="swe-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Swell subscriptions, price rules and B2B accounts actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section swe-page">
        <div className="container">
          <div className="swe-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Swell marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Swell the third lane has a head start many brands waste: subscriptions and B2B accounts that turn repeat revenue into a system rather than a hope.</p>
          </div>
          <div className="swe-lanes-grid">
            {lanes.map((lane) => (
              <article className="swe-lane-card" key={lane.title}>
                <Image
                  className="swe-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="swe-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="swe-lane-label-item">
                      <h4 className="swe-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right swe-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down swe-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="swe-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft swe-page">
        <div className="container">
          <div className="swe-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Swell development &amp; technology</h2>
            <p className="lead">Swell is API-first, so the work is storefront, data models, backend functions and integrations rather than fighting a closed platform — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="swe-build-img"
            src="/images/ecommerce-web-design-hero.webp"
            alt="Two people reviewing a design on a desktop screen"
            width={1920}
            height={960}
          />
          <p className="swe-build-intro">Ten areas we work in on Swell. The plan fit and subscription configuration are where most engagements start, because they are usually where cost and churn quietly accumulate.</p>
          <div className="swe-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="swe-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section swe-page swe-navy">
        <div className="container">
          <div className="swe-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Swell CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and subscription offers leak in their own places — framing, terms, account management. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="swe-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="swe-journey-item">
                <h4 className="swe-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right swe-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="swe-conv-grid">
            {conversionCards.map((c) => (
              <article className="swe-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list swe-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="swe-closing swe-closing-navy">
            Swell offer and checkout configuration are flexible enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section swe-page">
        <div className="container">
          <div className="swe-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Swell apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every app is a contract to renew and data to reconcile.</p>
          </div>
          <div className="swe-stack-grid">
            {stackCards.map((c) => (
              <article className="swe-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="swe-closing">Every engagement starts with an app and integration audit. Across recent Swell stores we have taken on, consolidation typically removes duplicate tools and fragile workarounds with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft swe-page">
        <div className="container">
          <div className="swe-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Swell growth process</h2>
            <p className="lead">Six steps. On Swell the audit has to cover plan fit, subscriptions and integrations as well as marketing, because a dunning gap can cap a whole cohort's lifetime value.</p>
          </div>
          <div className="swe-steps-grid">
            {steps.map((s) => (
              <article className="swe-step-card" key={s.num}>
                <p className="swe-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="swe-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On Swell the constraint is as often subscription configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section swe-page">
        <div className="container">
          <div className="swe-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Swell services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="swe-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`swe-compare-row${i % 2 === 1 ? " swe-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft swe-page">
        <div className="container">
          <div className="swe-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Swell agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="swe-why-grid">
            {whyUs.map((w, i) => (
              <article className="swe-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section swe-page">
        <div className="container">
          <div className="swe-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Swell results &amp; case studies</h2>
            <p className="lead">Three Swell engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="swe-case-grid">
            {cases.map((c) => (
              <article className="swe-case-card" key={c.name}>
                <Image
                  className="swe-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="swe-case-sub">{c.sub}</p>
                <div>
                  <p className="swe-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="swe-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="swe-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="swe-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="swe-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="swe-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="swe-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row swe-case-btns">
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
      <section className="section swe-page">
        <div className="container">
          <div className="swe-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Swell FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Swell conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section swe-page final-cta-blue swe-cta">
        <div className="container">
          <h2>Find out what your Swell store is costing you</h2>
          <p className="lead">Book a Swell audit. We will review the store, plan fit, subscription setup, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row swe-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Swell audit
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
