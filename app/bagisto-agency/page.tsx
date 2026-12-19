import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Bagisto Agency | Laravel eCommerce Development, SEO & Growth",
  description: "Bagisto agency for Laravel-based stores: development, management, SEO, PPC and CRO, with honest advice on extensions, marketplace editions and hosting.",
  alternates: { canonical: "https://dazzlecommerce.com/bagisto-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bagisto-agency/",
    siteName: "Dazzle Commerce",
    title: "Bagisto Agency | Laravel eCommerce Development, SEO & Growth",
    description: "Bagisto agency for Laravel-based stores: development, management, SEO, PPC and CRO, with honest advice on extensions, marketplace editions and hosting.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bagisto Agency | Laravel eCommerce Development, SEO & Growth",
    description: "Bagisto agency for Laravel-based stores: development, management, SEO, PPC and CRO, with honest advice on extensions, marketplace editions and hosting.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Bagisto cost?",
    "a": "The core is open source under an MIT licence, so the download is free — but the licence is the smallest part of the bill. Hosting, implementation, paid extensions (marketplace, PWA and many integrations are commercial add-ons), and ongoing development usually cost more. There is no honest headline number for your case. What we can do is scope the total cost against the revenue the store has to carry, and tell you plainly if a hosted platform would serve you better."
  },
  {
    "q": "Is Bagisto right outside its home ecosystem?",
    "a": "It can be, but be honest about the fit. Bagisto's deepest ecosystem — its maker Webkul, extension catalogue and community — is smaller than WooCommerce's or Magento's, so some integrations will be custom builds rather than downloads. The counterweight is Laravel: PHP developers who can work on it are comparatively easy to hire. We will tell you when the ecosystem gap matters for your roadmap."
  },
  {
    "q": "Bagisto or WooCommerce or Magento?",
    "a": "Usually the decision turns on stack and scale. Bagisto suits teams that want a Laravel codebase, multi-channel and marketplace options, and full ownership. WooCommerce is simpler for content-led stores on WordPress; Adobe Commerce is the heavier enterprise option. We recommend based on your catalog, channels and internal capability — not on which generates more billable development."
  },
  {
    "q": "How long does a Bagisto implementation take?",
    "a": "Weeks to months depending on scope — discovery, theme development, catalog and channel configuration, payment and ERP integrations, testing and training. Timelines compress when scope is disciplined and expand when every legacy process must be replicated. We scope in phases so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over a Bagisto store another agency built?",
    "a": "Yes. Onboarding starts with a documented audit: package inventory and licences, upgrade position, channel and inventory-source configuration, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Do we need a headless or PWA Bagisto storefront?",
    "a": "Usually not. Bagisto's standard storefront, properly built and optimised, serves most stores well. Headless or PWA earns its cost when you have an app, multiple frontends, or a team that genuinely wants to run a separate frontend stack. We assess it against your roadmap rather than selling it as a default."
  },
  {
    "q": "Can you migrate us to or from Bagisto?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects per locale, catalog and pricing data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the code, the store, the data, the domain, the ad accounts and the email platform, subject to any commercial extension licences. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-code",
    "value": "MIT",
    "label": "Open-source licence"
  },
  {
    "icon": "fa-solid fa-layer-group",
    "value": "Laravel",
    "label": "PHP framework base"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+29%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.1s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Extension costs scoped honestly — the free core, paid add-ons and marketplace modules weighed against your actual trading needs",
  "Channels, inventory sources and locales configured as one operation, not a pile of packages",
  "Reporting by channel, locale and margin, so expansion decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Free core, paid everything else",
    "body": "A free download, then a growing stack of paid extensions for marketplace, PWA and integrations."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Package sprawl",
    "body": "Dozens of packages, half overlapping, slowing the store and breaking on every upgrade."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Upgrades deferred forever",
    "body": "Laravel and Bagisto upgrades postponed because nobody knows what the customisations will do."
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Underpowered hosting",
    "body": "Shared hosting chosen for price, then blamed for a store it was never sized to run."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Channels without a plan",
    "body": "New channels and locales launched faster than the team can merchandise or report on them."
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Marketplace by spreadsheet",
    "body": "Sellers onboarded, commissioned and paid by hand because the marketplace module was never configured."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow storefront",
    "body": "Heavy themes, unoptimised media and package overhead turning a capable framework into a slow shop."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO left to defaults",
    "body": "URL structure, canonicals and locale versions mishandled at launch or migration."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment and shipping options that ignore how each market actually buys."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Locales half-finished",
    "body": "Currencies and languages switched on, with tax, payment and delivery left in the home-market setup."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "Inventory sources, warehouse and storefront drifting apart, so overselling follows."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by channel or segment."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Bagisto Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and channel management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Bagisto Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per channel and market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Bagisto SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in every language and channel you sell in."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Bagisto PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Bagisto CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Bagisto Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by segment and market, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Bagisto Development",
    "href": "/ecommerce-development/",
    "body": "Theme and extension development, API integrations, upgrades and the performance work self-hosted commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Bagisto Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and category content, localized properly rather than translated at the last minute."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/bty-hero.webp",
    "alt": "Skincare tubes and bottles arranged on white bathroom shelves",
    "items": [
      "Product, variant and pricing updates across channels and locales",
      "Attributes, families and categories kept to a defined taxonomy",
      "Merchandising — cross-sells, up-sells and related products",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Clothing store rail of colourful garments against a botanical wall",
    "items": [
      "Cart rules, catalog rules and shipping methods per channel",
      "Marketplace seller, commission and payout configuration",
      "CMS pages, menus and content in each locale"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ret-hero.webp",
    "alt": "Seller packing orders at a desk beside a laptop and cardboard boxes",
    "items": [
      "Order, invoice, shipment and refund states monitored",
      "Inventory-source allocation and delivery-promise configuration",
      "Returns, cancellations and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-report.webp",
    "alt": "Laptop showing sales charts and graphs on a desk",
    "items": [
      "Sales by channel, locale, category and product with period comparison",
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
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator sitting on a living-room floor beside a camera on a tripod",
    "body": "Qualified sessions in each market and language you sell in, with category content written for that audience rather than translated as an afterthought."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers comparing a card and phone over iced coffee",
    "body": "More of that traffic buying, from research-led work on category pages, product pages, search and a checkout that shows local payment and delivery options early."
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
    "body": "Second and third orders won by channel and segment, without paying for the click again — which is what makes the self-hosting maths work."
  }
];

const buildItemsA = [
  "Bagisto implementation support — hosting, deployment pipeline and phased launch planning",
  "Theme development and storefront customization with performance budgets",
  "Multi-channel, multi-currency and multi-locale configuration",
  "Migrations from WooCommerce, Magento, OpenCart and custom platforms",
  "Headless and PWA options assessed honestly against your team and roadmap"
];

const buildItemsB = [
  "Marketplace configuration — sellers, commissions, payouts and moderation",
  "API and system integrations — ERP, PIM, WMS, POS, CRM and payments",
  "Custom package development where the marketplace genuinely cannot do the job",
  "Performance optimization — caching, queues, indexing and Core Web Vitals",
  "Upgrade management, staging workflow, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure per locale",
      "Search and filtering that stays fast at catalog scale",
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
      "Cart behaviour across B2C and marketplace seller rules",
      "Cross-sells that do not interrupt the flow"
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
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus packages, upgrade position and hosting. You keep the document either way."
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
    "goal": "Launch on Bagisto",
    "fit": "Implementation support — hosting and package choice, storefront, catalog and integration setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Open a marketplace",
    "fit": "Multi-vendor setup — seller onboarding, commissions, payouts, moderation and seller reporting."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Bagisto SEO — technical foundation, locale versions, category and product optimization in every channel."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Bagisto CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by channel and locale."
  },
  {
    "goal": "Fix upgrades and packages",
    "fit": "Technical clean-up — package consolidation, upgrade catch-up and performance work on staging first."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane, channel and locale running on one plan, one forecast and one owner."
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
  "On Bagisto these three are inseparable. Here they sit in one team, so the package fix and the campaign change happen in the same week.",
  "If Bagisto is the wrong fit for your markets or team, we will say so and recommend the simpler platform instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by channel and market — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Bagisto and the ad platforms are reconciled before anyone argues about performance.",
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
    "name": "Sahara Homewares",
    "sub": "Bagisto — multi-channel home retail",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware pots on a gas hob in a bright kitchen",
    "challenge": "A second channel launched by copying the first, with pricing and content drifting and no clean view of either.",
    "services": "Bagisto management, SEO and development.",
    "strategy": "Rebuild the channel configuration properly — shared catalog, per-channel pricing and content — and report by channel and margin.",
    "execution": "Channel reconfiguration, canonical fixes, category content rewrite and feed reconciliation.",
    "result": "Organic revenue up 29% in seven months, with both channels finally reporting from one definition of truth.",
    "metrics": [
      {
        "value": "+29%",
        "label": "Organic revenue"
      },
      {
        "value": "2",
        "label": "Channels unified"
      },
      {
        "value": "2.1s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "TradeNest Marketplace",
    "sub": "Bagisto — multi-vendor marketplace",
    "img": "/images/b2b-acquisition.webp",
    "alt": "Business team discussing plans around a table with a laptop",
    "challenge": "Sellers onboarded by email, commissions calculated in spreadsheets, and a marketplace package nobody had configured.",
    "services": "Marketplace configuration, integrations and management.",
    "strategy": "Configure seller onboarding, commissions and payouts properly, and automate the moderation queue.",
    "execution": "Marketplace module setup, seller migration, payout workflow and admin training.",
    "result": "Manual seller admin fell sharply and active sellers grew within one quarter.",
    "metrics": [
      {
        "value": "-44%",
        "label": "Manual seller admin"
      },
      {
        "value": "+31%",
        "label": "Active sellers"
      },
      {
        "value": "Auto",
        "label": "Payouts running"
      }
    ]
  },
  {
    "name": "Bloom & Co",
    "sub": "Bagisto — beauty, package clean-up",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Serum bottles and a cream jar styled with olive leaves",
    "challenge": "Thirty-plus packages, upgrades two years behind, and a storefront slow enough to hurt both rankings and conversion.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Consolidate packages, catch up upgrades on staging, then fix the product-page experience the speed work exposed.",
    "execution": "Package audit and removal, staged upgrade programme, caching and queue tuning, nine lifecycle flows.",
    "result": "Mobile load time nearly halved, a sustainable upgrade cycle restored, repeat rate up within two quarters.",
    "metrics": [
      {
        "value": "-47%",
        "label": "Mobile load time"
      },
      {
        "value": "15",
        "label": "Packages removed"
      },
      {
        "value": "+23%",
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
    <div className="bgt-card-head">
      <span className="bgt-tile bgt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function BagistoAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bgt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Bagisto Agency</Pill>
              <h1>A Bagisto Agency for Laravel Stores That Want to Own Their Stack</h1>
              <p className="lead">Management, marketing, development and creative for Bagisto — the open-source eCommerce framework built on Laravel — for merchants who want multi-channel selling and full code ownership without an enterprise licence, run by a team that owns the trading as well as the technology.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bgt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bagisto audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bgt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bigcommerce-hero.webp"
                  alt="Seller holding a phone and parcel beside stacked shipping boxes"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bgt-hero-stats">
                {heroStats.map((s) => (
                  <div className="bgt-hero-stat" key={s.label}>
                    <span className="bgt-hero-stat-icon">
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
      <section className="section bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Bagisto challenges we solve</h2>
            <p className="lead">Bagisto gives you a Laravel codebase you fully own — channels, inventory sources, locales and a package system for everything else. That ownership is the point, and also the risk: most Bagisto problems are package sprawl and hosting nobody sized properly.</p>
          </div>
          <div className="bgt-prob-grid">
            {problems.map((p) => (
              <article className="bgt-prob-card" key={p.title}>
                <span className="bgt-tile bgt-tile-orange bgt-tile-lg">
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
      <section className="section section-soft bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Bagisto services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Bagisto specifically.</p>
          </div>
          <div className="bgt-services-grid">
            {services.map((s) => (
              <article className="bgt-service-card" key={s.num}>
                <p className="bgt-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="bgt-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Bagisto audit</Link> covers all eight plus packages, upgrade position and hosting.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Bagisto store management</h2>
            <p className="lead">Everything that has to happen every week, in every channel and market, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="bgt-ops-grid">
            {opsCards.map((c) => (
              <article className="bgt-ops-card" key={c.title}>
                <Image
                  className="bgt-card-img"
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
          <p className="bgt-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Bagisto channels, inventory sources and packages actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Bagisto marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Bagisto the first lane has a head start many brands waste: a Laravel codebase your developers already understand, so content and landing pages can ship without platform fights.</p>
          </div>
          <div className="bgt-lanes-grid">
            {lanes.map((lane) => (
              <article className="bgt-lane-card" key={lane.title}>
                <Image
                  className="bgt-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="bgt-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="bgt-lane-label-item">
                      <h4 className="bgt-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right bgt-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down bgt-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="bgt-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Bagisto development &amp; technology</h2>
            <p className="lead">Bagisto is open source on Laravel, so the work is packages, themes, APIs and upgrades rather than fighting a closed platform — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="bgt-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="bgt-build-intro">Ten areas we work in on Bagisto. The package inventory and upgrade position are where most engagements start, because they are usually where cost and risk quietly accumulate.</p>
          <div className="bgt-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="bgt-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section bgt-page bgt-navy">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Bagisto CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a multi-channel store it leaks in several locales at once. We measure which step and which channel leaks most before changing anything.</p>
          </div>
          <div className="bgt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bgt-journey-item">
                <h4 className="bgt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right bgt-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bgt-conv-grid">
            {conversionCards.map((c) => (
              <article className="bgt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bgt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bgt-closing bgt-closing-navy">
            Bagisto cart rules and checkout are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Bagisto apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every extension is code to update and a contract to renew.</p>
          </div>
          <div className="bgt-stack-grid">
            {stackCards.map((c) => (
              <article className="bgt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bgt-closing">Every engagement starts with a package and integration audit. Across recent Bagisto stores we have taken on, consolidation typically removes duplicate extensions and fragile custom code with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Bagisto growth process</h2>
            <p className="lead">Six steps. On Bagisto the audit has to cover packages, upgrades and hosting as well as marketing, because a shipping rule or a slow extension can cap a whole channel's conversion rate.</p>
          </div>
          <div className="bgt-steps-grid">
            {steps.map((s) => (
              <article className="bgt-step-card" key={s.num}>
                <p className="bgt-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="bgt-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On Bagisto the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Bagisto services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="bgt-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`bgt-compare-row${i % 2 === 1 ? " bgt-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Bagisto agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bgt-why-grid">
            {whyUs.map((w, i) => (
              <article className="bgt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Bagisto results &amp; case studies</h2>
            <p className="lead">Three Bagisto engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="bgt-case-grid">
            {cases.map((c) => (
              <article className="bgt-case-card" key={c.name}>
                <Image
                  className="bgt-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="bgt-case-sub">{c.sub}</p>
                <div>
                  <p className="bgt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bgt-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bgt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bgt-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="bgt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bgt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bgt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bgt-case-btns">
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
      <section className="section bgt-page">
        <div className="container">
          <div className="bgt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Bagisto FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Bagisto conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section bgt-page final-cta-blue bgt-cta">
        <div className="container">
          <h2>Find out what your Bagisto store is costing you</h2>
          <p className="lead">Book a Bagisto audit. We will review the store, packages, upgrade position, hosting, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bgt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bagisto audit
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
