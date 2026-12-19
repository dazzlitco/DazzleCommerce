import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Sylius Agency | Sylius Development, SEO & Growth",
  description: "Sylius agency for open-source Symfony commerce: development, management, SEO, PPC, CRO and retention, with honest advice on Plus licensing and fit.",
  alternates: { canonical: "https://dazzlecommerce.com/sylius-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/sylius-agency/",
    siteName: "Dazzle Commerce",
    title: "Sylius Agency | Sylius Development, SEO & Growth",
    description: "Sylius agency for open-source Symfony commerce: development, management, SEO, PPC, CRO and retention, with honest advice on Plus licensing and fit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sylius Agency | Sylius Development, SEO & Growth",
    description: "Sylius agency for open-source Symfony commerce: development, management, SEO, PPC, CRO and retention, with honest advice on Plus licensing and fit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Sylius cost?",
    "a": "The open-source core is free under its licence; Sylius Plus modules are licensed, and neither is the real bill. Symfony development, hosting, integrations, upgrades and ongoing customisation usually cost far more than any licence. There is no honest headline number for your case — we scope total cost against the revenue the store has to carry, including the developer capacity you must sustain."
  },
  {
    "q": "Do we need Symfony developers to run Sylius?",
    "a": "Yes, in-house or through a partner — this is the central caveat. Sylius is a framework built on Symfony and PHP; meaningful customisation, upgrades and troubleshooting need developers who know that stack. If you cannot hire or retain them, a hosted platform will serve you better, and we will tell you so before you build on sand."
  },
  {
    "q": "Sylius or Shopware or Shopify Plus?",
    "a": "Usually the decision turns on control versus convenience. Shopify Plus trades control for speed and simplicity. Shopware offers open commerce with a larger plugin ecosystem, especially in Europe. Sylius suits teams who want a decoupled Symfony framework and will staff it properly. We recommend based on your catalog, markets and internal capability — not on billable development."
  },
  {
    "q": "How long does a Sylius implementation take?",
    "a": "Months for a serious build — discovery, data modelling, storefront, catalog and pricing configuration, integrations, testing and training. Sylius is a framework, so more is built than configured compared with hosted platforms. We scope in phases so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over a Sylius store another agency built?",
    "a": "Yes. Onboarding starts with a documented audit: codebase and customisation inventory, Sylius and Symfony versions, test coverage, channel and promotion configuration, integrations, hosting, performance and tracking. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Do we need a headless Sylius storefront?",
    "a": "Usually not. The standard shop front end, properly built and optimised, serves most stores well, and Sylius's API is there when you need it. Headless earns its cost with multiple frontends, an app, or a team that genuinely wants a separate frontend stack. We assess against your roadmap rather than selling it as a default."
  },
  {
    "q": "Can you migrate us to or from Sylius?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects per locale, catalog and pricing data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the code and the data?",
    "a": "You do — the store, your custom code, the data, the domain, the ad accounts and the email platform, subject to any Sylius Plus licence. We work under our own logins and in your repositories. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-code",
    "value": "Symfony",
    "label": "PHP framework core"
  },
  {
    "icon": "fa-solid fa-plug",
    "value": "API",
    "label": "Headless-ready"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+26%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.0s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Symfony development, upgrades and hosting run with proper engineering discipline — staging, tests, code review and rollback",
  "Sylius Plus modules and custom code weighed honestly: licence what saves time, build only what differentiates",
  "Reporting by channel, locale and margin, so customisation decisions rest on numbers rather than developer enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Freedom without a roadmap",
    "body": "Customisation everywhere, strategy nowhere — every feature bespoke, none of it measured."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Upgrades deferred forever",
    "body": "Sylius and Symfony versions drifting behind because nobody knows what the custom code will do."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "No Symfony developers available",
    "body": "A framework that needs skilled PHP developers, and a hiring market that does not hand them out."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Plugin gaps filled with hacks",
    "body": "A smaller ecosystem means missing features become rushed custom code with no tests."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Sylius Plus decision by guesswork",
    "body": "Licensed modules bought — or refused — without comparing licence cost against build-and-maintain cost."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Headless complexity",
    "body": "A separate front end, more moving parts, and nobody owning performance or SEO rendering."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "B2B rules in spreadsheets",
    "body": "Customer-specific pricing, approvals and quotes maintained outside the platform built to model them."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in migration",
    "body": "URL structure, canonicals and locale versions mishandled moving from another platform."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment, tax and delivery configuration that ignores how each market actually buys."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by customer group or locale."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Hosting nobody owns",
    "body": "Performance, caching, backups and security patching assumed to be someone else's job."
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
    "title": "Sylius Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, channel and locale management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Sylius Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Sylius SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in every locale you sell in."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Sylius PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Sylius CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Sylius Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by customer group and locale, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Sylius Development",
    "href": "/ecommerce-development/",
    "body": "Symfony development, API integrations, upgrades and the engineering discipline open source demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Sylius Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and content production, localized properly rather than translated at the last minute."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "items": [
      "Product, variant and pricing updates across channels and locales",
      "Taxons, attributes and options kept to a defined taxonomy",
      "Merchandising — associations, cross-sells and promotions",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "items": [
      "Channel, locale, currency and tax configuration",
      "Promotion, shipping and payment rules per market",
      "B2B pricing, customer groups and approval configuration"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/adobe-commerce-hero.webp",
    "alt": "Grand retail hall with market stalls and shoppers under a high ceiling",
    "items": [
      "Order states, documents and payment status monitored",
      "Carrier, pickup and delivery-promise configuration",
      "Returns, cancellations and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and accessories arranged as a flat lay",
    "items": [
      "Sales by channel, locale, category and product with period comparison",
      "Conversion, AOV, sessions and repeat rate",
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
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle arranged on striped linen",
    "body": "Qualified sessions in each market and locale you sell in, with category content written for that audience rather than translated as an afterthought."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing an online store category page with product cards",
    "body": "More of that traffic buying, from research-led work on taxon pages, product pages, search and a checkout that shows local payment and delivery options early."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "body": "Second and third orders won by customer group and locale, without paying for the click again — which is what makes the development maths work."
  }
];

const buildItemsA = [
  "Sylius implementation support — edition and Plus-module choices, hosting and phased launch planning",
  "Theme and headless storefront development with performance budgets",
  "Multi-locale, multi-currency channel configuration",
  "Migrations from Magento, WooCommerce, Shopware and custom platforms",
  "B2B modelling — customer-specific pricing, approvals and quote flows"
];

const buildItemsB = [
  "API and system integrations — ERP, PIM, WMS, POS, CRM and payments",
  "Custom plugin and bundle development where the ecosystem genuinely cannot do the job",
  "Sylius and Symfony upgrade programmes with automated tests",
  "Performance optimization — caching, queries and Core Web Vitals on real device data",
  "Hosting, monitoring, backups, security patching and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and taxon structure per locale",
      "Search and filtering that stays fast",
      "Category layout, content and sort logic"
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
      "Associations and cross-sells that do not interrupt the flow"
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
    "body": "Store, codebase, upgrade position, hosting, SEO, paid media, CRO and retention. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per channel and locale, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with all development and upgrades going through staging and tests before live."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion, AOV and repeat rate by channel and locale, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add locales, channels or B2B segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Sylius",
    "fit": "Implementation support — Plus-module choices, hosting, storefront, catalog and integration setup, launch checklist and monitoring."
  },
  {
    "goal": "Sell in a new country",
    "fit": "Channel expansion — locale, currency, tax, payment and carrier configuration with localized SEO from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Sylius SEO — technical foundation, locale versions, taxon and product optimization in every channel."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Sylius CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by customer group and locale."
  },
  {
    "goal": "Fix upgrades and code debt",
    "fit": "Technical clean-up — upgrade catch-up, test coverage and customisation consolidation on staging first."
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
  "On Sylius these three are inseparable. Here they sit in one team, so the upgrade fix and the campaign change happen in the same week.",
  "If Sylius demands more developer capacity than you can sustain, we will say so and recommend the hosted platform instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by channel and locale — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Sylius and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, automated tests, code review and rollback. No upgrades applied live on a Friday afternoon.",
  "You own the store, the code and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Nordhaus Living",
    "sub": "Sylius — furniture, multi-locale",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Desktop monitor showing a furniture store product page with fabric options",
    "challenge": "A strong home-market store machine-translated for two new locales, with local payment and delivery options missing.",
    "services": "Sylius management, SEO and development.",
    "strategy": "Treat each locale as its own channel — localized content, payment, carriers and taxon SEO — rather than a translated copy.",
    "execution": "Channel rebuild per locale, hreflang and taxon content rewrite, checkout localization and feed reconciliation.",
    "result": "New-locale organic revenue up 26% in seven months, with checkout completion close to the home store.",
    "metrics": [
      {
        "value": "+26%",
        "label": "Organic revenue"
      },
      {
        "value": "3",
        "label": "Locales localized"
      },
      {
        "value": "2.0s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Kessler Components",
    "sub": "Sylius — B2B industrial supplies",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Laptop showing search results for a gardening guide on a wooden desk",
    "challenge": "Wholesale pricing in spreadsheets, quotes by email, and custom B2B code nobody dared to upgrade.",
    "services": "B2B modelling, integrations and upgrade programme.",
    "strategy": "Model customer-specific pricing and approvals properly, connect the ERP, and bring Sylius and Symfony current behind tests.",
    "execution": "Pricing and approval modelling, ERP integration and a tested Sylius/Symfony upgrade programme.",
    "result": "Manual quote handling fell sharply and upgrades stopped being an annual emergency.",
    "metrics": [
      {
        "value": "-45%",
        "label": "Manual quotes"
      },
      {
        "value": "+23%",
        "label": "B2B repeat rate"
      },
      {
        "value": "Current",
        "label": "Sylius + Symfony"
      }
    ]
  },
  {
    "name": "Atelier Maren",
    "sub": "Sylius — fashion, code clean-up",
    "img": "/images/ecommerce-development-hero.webp",
    "alt": "Laptop showing code on screen in a dim workspace",
    "challenge": "Years of untested customisations, versions far behind, and a storefront slow enough to hurt rankings and conversion.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Consolidate custom code, add test coverage, catch up upgrades on staging, then fix the product-page experience.",
    "execution": "Custom-code consolidation, test coverage on critical flows, staged upgrades and product-page fixes.",
    "result": "Mobile load time nearly halved, a complaint-free upgrade cycle restored, repeat rate up within two quarters.",
    "metrics": [
      {
        "value": "-47%",
        "label": "Mobile load time"
      },
      {
        "value": "Tests",
        "label": "On critical flows"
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
    <div className="syl-card-head">
      <span className="syl-tile syl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function SyliusAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero syl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Sylius Agency</Pill>
              <h1>A Sylius Agency for Brands That Want Open-Source Freedom Without Owning Every Headache</h1>
              <p className="lead">Management, marketing, development and creative for Sylius — the open-source, API-first commerce framework built on Symfony. We help you use its customisation freedom where it earns money, keep upgrades and hosting disciplined, and be honest about the developer capacity a framework like this demands.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row syl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Sylius audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="syl-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-home.webp"
                  alt="Bright living room with a grey sofa and floor-to-ceiling windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="syl-hero-stats">
                {heroStats.map((s) => (
                  <div className="syl-hero-stat" key={s.label}>
                    <span className="syl-hero-stat-icon">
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
      <section className="section syl-page">
        <div className="container">
          <div className="syl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Sylius challenges we solve</h2>
            <p className="lead">Sylius gives you a decoupled, developer-friendly commerce framework — and with it, responsibility. No hosted safety net, a smaller plugin ecosystem than the big platforms, and every customisation is code you own forever. Managed well, that freedom is an asset; managed casually, it is technical debt with a storefront.</p>
          </div>
          <div className="syl-prob-grid">
            {problems.map((p) => (
              <article className="syl-prob-card" key={p.title}>
                <span className="syl-tile syl-tile-orange syl-tile-lg">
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
      <section className="section section-soft syl-page">
        <div className="container">
          <div className="syl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Sylius services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Sylius specifically.</p>
          </div>
          <div className="syl-services-grid">
            {services.map((s) => (
              <article className="syl-service-card" key={s.num}>
                <p className="syl-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="syl-closing">Not sure where the money is leaking? A <Link href="/contact/">Sylius audit</Link> covers all eight plus codebase, upgrades and hosting. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft syl-page">
        <div className="container">
          <div className="syl-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Sylius store management</h2>
            <p className="lead">Everything that has to happen every week, in every channel and locale, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="syl-ops-grid">
            {opsCards.map((c) => (
              <article className="syl-ops-card" key={c.title}>
                <Image
                  className="syl-card-img"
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
          <p className="syl-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Sylius channels, locales and B2B operations actually behave.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section syl-page">
        <div className="container">
          <div className="syl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Sylius marketing & growth</h2>
            <p className="lead">Three lanes, three outcomes. On Sylius the first lane rewards technical quality: a fast, well-structured storefront gives SEO a head start many brands waste.</p>
          </div>
          <div className="syl-lanes-grid">
            {lanes.map((lane) => (
              <article className="syl-lane-card" key={lane.title}>
                <Image
                  className="syl-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="syl-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="syl-lane-label-item">
                      <h4 className="syl-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right syl-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down syl-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="syl-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft syl-page">
        <div className="container">
          <div className="syl-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Sylius development & technology</h2>
            <p className="lead">Sylius is a framework, not a finished shop, so development quality decides everything downstream. We plan it around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="syl-build-img"
            src="/images/ecommerce-creative-content-buying-guides.webp"
            alt="Desktop monitor showing mobile content layouts in a bright office"
            width={1920}
            height={960}
          />
          <p className="syl-build-intro">Ten areas we work in on Sylius. Code quality, upgrade position and hosting are where most engagements start, because they are usually where cost and risk quietly accumulate.</p>
          <div className="syl-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="syl-closing">The full engineering process, stack and QA approach sits on our <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section syl-page syl-navy">
        <div className="container">
          <div className="syl-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Sylius CRO & customer experience</h2>
            <p className="lead">Every step leaks, and with a custom front end the leaks are yours to find. We measure which step loses the most before redesigning anything.</p>
          </div>
          <div className="syl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="syl-journey-item">
                <h4 className="syl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right syl-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="syl-conv-grid">
            {conversionCards.map((c) => (
              <article className="syl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list syl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="syl-closing syl-closing-navy">A custom Sylius checkout is configurable enough to help or to hurt. We change it against evidence, using the method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section syl-page">
        <div className="container">
          <div className="syl-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Sylius apps & integrations</h2>
            <p className="lead">We are vendor-neutral. Sylius's plugin ecosystem is smaller and more developer-led, so the question is build, buy or integrate — answered per capability, not by habit.</p>
          </div>
          <div className="syl-stack-grid">
            {stackCards.map((c) => (
              <article className="syl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="syl-closing">Every engagement starts with a plugin, bundle and custom-code audit. Across recent Sylius stores we have taken on, consolidating fragile customisations removes upgrade risk with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft syl-page">
        <div className="container">
          <div className="syl-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Sylius growth process</h2>
            <p className="lead">Six steps. On Sylius the audit has to cover code quality, upgrade position and hosting as well as marketing, because a fragile customisation can cap a whole channel's conversion rate.</p>
          </div>
          <div className="syl-steps-grid">
            {steps.map((s) => (
              <article className="syl-step-card" key={s.num}>
                <p className="syl-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="syl-closing">The audit covers store, code, SEO, paid media, CRO, retention and technology together. On Sylius the constraint is as often upgrade debt as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section syl-page">
        <div className="container">
          <div className="syl-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Sylius services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most Sylius stores need two of these, not all eight.</p>
          </div>
          <div className="syl-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`syl-compare-row${i % 2 === 1 ? " syl-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft syl-page">
        <div className="container">
          <div className="syl-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Sylius agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="syl-why-grid">
            {whyUs.map((w, i) => (
              <article className="syl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section syl-page">
        <div className="container">
          <div className="syl-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Sylius results & case studies</h2>
            <p className="lead">Three Sylius engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="syl-case-grid">
            {cases.map((c) => (
              <article className="syl-case-card" key={c.name}>
                <Image
                  className="syl-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="syl-case-sub">{c.sub}</p>
                <div>
                  <p className="syl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="syl-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="syl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="syl-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="syl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="syl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="syl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row syl-case-btns">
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
      <section className="section syl-page">
        <div className="container">
          <div className="syl-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Sylius FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Sylius conversations. More on <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section syl-page final-cta-blue syl-cta">
        <div className="container">
          <h2>Find out what your Sylius store is costing you</h2>
          <p className="lead">Book a Sylius audit. We will review the store, codebase, upgrade position, hosting, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row syl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Sylius audit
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
