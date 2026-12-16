import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "Salesforce Commerce Cloud Agency | B2C & B2B Growth | Dazzle Commerce",
  description: "Salesforce Commerce Cloud agency for B2C and B2B storefronts: management, marketing, SEO, PPC, CRO, retention, composable builds and integrations.",
  alternates: { canonical: "https://dazzlecommerce.com/salesforce-commerce-cloud-agency/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/salesforce-commerce-cloud-agency/",
    siteName: "Dazzle Commerce",
    title: "Salesforce Commerce Cloud Agency | B2C & B2B Growth | Dazzle Commerce",
    description: "Salesforce Commerce Cloud agency for B2C and B2B storefronts: management, marketing, SEO, PPC, CRO, retention, composable builds and integrations.",
    images: [{ url: "https://dazzlecommerce.com/images/ecommerce-development-hero.webp", width: 1920, height: 1280, alt: "Laptop showing lines of code for an enterprise commerce build" }],
    modifiedTime: "2026-12-15T12:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salesforce Commerce Cloud Agency | B2C & B2B Growth | Dazzle Commerce",
    description: "Salesforce Commerce Cloud agency for B2C and B2B storefronts: management, marketing, SEO, PPC, CRO, retention, composable builds and integrations.",
    images: ["https://dazzlecommerce.com/images/ecommerce-development-hero.webp"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How does Salesforce Commerce Cloud pricing work?",
    "a": "Commerce Cloud is generally priced as a percentage of gross merchandise value — the value of merchandise sold through the storefront, typically excluding tax and shipping — rather than a flat subscription. Salesforce publishes editions such as B2C Growth, Plus and Premium with pricing on application, and reported rates are commonly in the low single digits of GMV depending on edition and negotiation. Implementation, success plans and add-on clouds sit on top, so we model total cost, not just the headline rate."
  },
  {
    "q": "What is the difference between B2C and B2B Commerce?",
    "a": "B2C Commerce is the retail storefront platform that came from Demandware, built for high-volume consumer sites, promotions and multi-market selling. B2B Commerce runs on the core Salesforce platform and is built around accounts, contract pricing, bulk ordering and buyer permissions. Many businesses run both; the right split depends on how your buyers actually purchase."
  },
  {
    "q": "Should we move to composable / headless?",
    "a": "Sometimes. A composable storefront can improve performance and release speed, but it is a replatforming project with real cost, and a well-tuned SFRA site often has more life in it than vendors suggest. We assess your current storefront's performance, release bottlenecks and roadmap before recommending either way."
  },
  {
    "q": "Can you take over an instance another integrator built?",
    "a": "Yes. Onboarding is an audit of edition and licence usage, cartridges, custom code, integrations, jobs, tracking and SEO configuration, with a documented list of what we inherited. You get that document regardless of what happens next."
  },
  {
    "q": "How do releases work without breaking trading?",
    "a": "Code and data move through sandbox and staging instances with regression checks on the paths that earn money, then replicate to production in an agreed window. Merchandising changes that can go through Page Designer bypass code releases entirely, which is how campaign lead times shrink."
  },
  {
    "q": "Can you migrate us to or from Commerce Cloud?",
    "a": "Both directions. Migrations are scoped as projects with catalog, customer and order data planning, URL mapping and redirects, integration rebuilds and a rankings-protection plan agreed before anything moves. At enterprise scale the data and integration work is usually the critical path, not the storefront."
  },
  {
    "q": "Do we need the other Salesforce clouds?",
    "a": "Not automatically. Marketing Cloud, Service Cloud, Order Management and Data Cloud each solve real problems, and each adds licence cost. We map what you already own against what is actually switched on before recommending anything new — duplicated capability is the most common find in our audits."
  },
  {
    "q": "Who owns the instance and the accounts?",
    "a": "You do, always. The Commerce Cloud instance, the domain, the ad accounts, the email platform. We work under our own logins with governed permissions. If the relationship ends, we remove our access and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-globe",
    "value": "14",
    "label": "Markets live"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+33%",
    "label": "Conversion rate"
  },
  {
    "icon": "fa-solid fa-seedling",
    "value": "+47%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "99.99%",
    "label": "Uptime"
  }
];

const heroChecks = [
  "B2C and B2B storefronts run on one plan, whether SFRA, composable or headless",
  "Einstein, Page Designer and promotions used as growth tools, not shelfware",
  "Reporting on revenue, contribution margin and repeat rate — not licence utilisation"
];

type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-percent",
    "title": "A GMV fee nobody interrogates",
    "body": "A percentage of everything you sell, negotiated once and renewed on autopilot, while the edition's features sit half switched on."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Cartridges piled on cartridges",
    "body": "Years of Link integrations and custom code layered over SFRA until every release is a regression-testing expedition."
  },
  {
    "icon": "fa-solid fa-rocket",
    "title": "Releases that take a quarter",
    "body": "A simple landing page queuing behind code replication windows, staging approvals and three vendors' diaries."
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Einstein bought, never tuned",
    "body": "AI search, recommendations and sort rules licensed at enterprise prices and left on factory settings since go-live."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Markets cloned, not localised",
    "body": "Twelve storefronts sharing one catalog, one currency logic and translated copy nobody in-market has ever read."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotions nobody can predict",
    "body": "A promotion engine powerful enough to do anything, configured so nobody can say what a given basket will actually cost."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO treated as an afterthought",
    "body": "Faceted navigation generating crawl waste, duplicate category URLs and product pages search engines struggle to index."
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "A mobile experience from 2019",
    "body": "An SFRA storefront that was never revisited while most of the traffic quietly moved to phones."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "Integrations held together manually",
    "body": "ERP, OMS, PIM and CRM connected by nightly jobs and spreadsheets, with stock and prices disagreeing by morning."
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Data in four different clouds",
    "body": "Commerce, Marketing, Service and Data Cloud each holding a version of the customer, none of them complete."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors, no owner",
    "body": "A systems integrator, a media agency and a support contract, with nobody accountable for whether revenue grows."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Performance nobody measures",
    "body": "Third-party tags and cartridge scripts dragging mobile LCP down while dashboards report green."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Salesforce Commerce Cloud Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and operational management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Salesforce Commerce Cloud Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Salesforce Commerce Cloud SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category, product and content optimization across every site and locale in the instance."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Salesforce Commerce Cloud PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off a product feed that is actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Salesforce Commerce Cloud CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, navigation, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Salesforce Commerce Cloud Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation that makes the second order cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Salesforce Commerce Cloud Development",
    "href": "/ecommerce-development/",
    "body": "SFRA and composable storefronts, cartridges, APIs, integrations and the release discipline enterprise commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Salesforce Commerce Cloud Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and performance creative, plus editorial content planned around the catalog."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };
const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "items": [
      "Product updates, launches and end-of-life handling",
      "Catalogs, categories and price books governed per site",
      "Merchandising — sorting rules, slots and Einstein recommendations",
      "Attributes standardised so search, filtering and feeds behave"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "items": [
      "Business Manager administration, sites and locales",
      "Promotions, coupons and campaign landing pages via Page Designer",
      "Content updates — pages, banners and navigation per market"
    ]
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Releases & Optimization",
    "items": [
      "Code and data replication through staging with regression checks",
      "Cartridge and integration health, job monitoring and alerting",
      "Core Web Vitals, tag governance and search relevance tuning"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "items": [
      "Sales by site, channel, category and product with period comparison",
      "Store performance — conversion rate, AOV, sessions and repeat rate",
      "Growth opportunities sized by likely impact and effort"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string };
const lanes: Lane[] = [
  {
    "labels": [
      "SEO",
      "Google Ads",
      "Meta Ads",
      "Content"
    ],
    "title": "Traffic",
    "body": "Qualified sessions per market and locale, with content and category pages planned as one architecture across every site."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "body": "More of that traffic buying, from research-led work on search, category pages, PDPs, cart and checkout — tested per market."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "body": "Second and third orders won without paying for the click again, powered by the customer data already sitting in your clouds."
  }
];

const buildItemsA = [
  "B2C and B2B storefront builds — SFRA, composable and headless",
  "Storefront redesign with existing analytics and conversion data as the brief",
  "Migrations to and from Adobe Commerce, Shopify Plus and custom stacks",
  "Page Designer components that let merchandisers ship without developers",
  "Multi-site, multi-currency and multi-language architecture"
];
const buildItemsB = [
  "Cartridge audit, consolidation and custom development done properly",
  "API and system integrations — ERP, OMS, PIM, CRM and 3PL",
  "Einstein search, recommendations and sort-rule configuration",
  "Performance optimization — tags, scripts and Core Web Vitals",
  "Sandbox, staging and release process with regression coverage"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and menu structure per locale",
      "Site search, Einstein tuning and faceted filtering",
      "Category page layout, sorting and content"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Imagery, variant selection and stock messaging",
      "Trust elements — reviews, guarantees, delivery promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart page or drawer, and the continue-shopping path",
      "Recommendations that help rather than interrupt"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, wallets, address lookup and shipping clarity",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout across sites, monitoring and documentation"
    ]
  }
];

const stackCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Marketing Cloud and email & SMS",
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
      "Order Management and fulfilment",
      "Shipping, rates and labels",
      "Inventory across stores and warehouses"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Einstein search and recommendations",
      "Personalization and Data Cloud segments",
      "Service Cloud, helpdesk and returns"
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
    "body": "Storefront, catalog, SEO, paid media, CRO, retention, plus edition, cartridges, integrations and performance. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort, so sequencing is argued on evidence rather than preference."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with code moving through sandbox and staging replication before it reaches production."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV, repeat rate and channel contribution, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget and effort into what proved out, cut what did not, and add channels or markets once the store can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch or replatform a storefront",
    "fit": "Design & development — SFRA or composable build, catalog and price book setup, launch checklist and hypercare."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Commerce Cloud SEO — technical foundation, faceted navigation control, category and product optimization per locale."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Commerce Cloud CRO — research, prioritised hypotheses and testing across search, category, PDP, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation joined up with Marketing Cloud and Data Cloud."
  },
  {
    "goal": "Speed up merchandising",
    "fit": "Page Designer enablement — components, templates and governance so campaigns ship in days, not release cycles."
  },
  {
    "goal": "Manage day-to-day operations",
    "fit": "Commerce Cloud management — catalog, promotions, content, releases, monitoring and reporting."
  },
  {
    "goal": "Scale internationally",
    "fit": "Integrated growth strategy — new sites and locales on one plan, one forecast and one owner."
  }
];

const whyUs: OpsCard[] = [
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
    "icon": "fa-solid fa-percent",
    "title": "We Interrogate the Licence",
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
    "title": "Proper Release Practice",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  }
];
const whyUsBodies = [
  "We are not a systems integrator that also does marketing. Every client sells products online, so the pattern library is specific to commerce.",
  "On Commerce Cloud these three are inseparable. Here they sit in one team, so the cartridge fix and the campaign change happen in the same release.",
  "Edition, GMV rate and duplicated capability reviewed against what you actually use — before renewal, not after.",
  "We report contribution after ad spend and COGS, not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so GA4, Commerce Cloud and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Sandbox, staging, code replication and regression coverage. No changes reaching production untested.",
  "You own the instance and every account. Reporting shows what we did, what it cost and what moved — including failures."
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};
const cases: CaseStudy[] = [
  {
    "name": "Meridian Supply",
    "sub": "Salesforce B2B Commerce — industrial supplies, US",
    "img": "/images/ecommerce-development-northline-desktop.webp",
    "alt": "Desktop monitor showing a B2B bulk product listing with contract pricing in a warehouse office",
    "challenge": "A B2B storefront where contract pricing, bulk lists and reordering existed but buyers still phoned orders in because the experience fought them.",
    "services": "Commerce Cloud development, management and CRO.",
    "strategy": "Make the digital channel easier than the phone: account pricing clarity, fast reorder and search that understands part numbers.",
    "execution": "Catalog and price book restructure, search tuning, reorder flows, Page Designer components for the merchandising team.",
    "result": "Online order share up from 31% to 58% in a year, with average order value up 19%.",
    "metrics": [
      {
        "value": "58%",
        "label": "Online order share"
      },
      {
        "value": "+19%",
        "label": "AOV"
      },
      {
        "value": "-42%",
        "label": "Phone orders"
      }
    ]
  },
  {
    "name": "Hartwell Home",
    "sub": "Salesforce B2C Commerce — furniture, EU",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Desktop monitor showing a furniture storefront homepage on a styled desk",
    "challenge": "Fourteen markets on one instance, cloned rather than localised, with Einstein licensed and left on default settings.",
    "services": "Commerce Cloud SEO, CRO and management.",
    "strategy": "Localise properly market by market, and tune the AI capability already being paid for before buying anything new.",
    "execution": "Locale content programme, faceted navigation cleanup, Einstein search and recommendation tuning, per-market checkout testing.",
    "result": "Organic revenue up 47% across the fourteen markets, conversion rate up 33% on mobile.",
    "metrics": [
      {
        "value": "+47%",
        "label": "Organic revenue"
      },
      {
        "value": "+33%",
        "label": "Mobile conversion"
      },
      {
        "value": "14",
        "label": "Markets live"
      }
    ]
  },
  {
    "name": "ProKitchen Direct",
    "sub": "Salesforce B2C Commerce — cookware, UK",
    "img": "/images/ecommerce-development-kitchenary-desktop.webp",
    "alt": "Laptop showing a cookware storefront on a kitchen counter with copper pans",
    "challenge": "A cartridge-heavy SFRA storefront where every campaign waited on a release window and mobile LCP sat above five seconds.",
    "services": "Development, PPC and email & retention.",
    "strategy": "Rationalise the stack, free the merchandisers with Page Designer, then spend the recovered speed on paid and lifecycle growth.",
    "execution": "Cartridge audit removing nine integrations, tag governance, component library, feed restructure and lifecycle flows in Marketing Cloud.",
    "result": "Mobile LCP to 2.2s, campaign lead time from three weeks to three days, repeat purchase rate up 29%.",
    "metrics": [
      {
        "value": "2.2s",
        "label": "Mobile LCP"
      },
      {
        "value": "3 days",
        "label": "Campaign lead time"
      },
      {
        "value": "+29%",
        "label": "Repeat rate"
      }
    ]
  }
];

type StripImg = { src: string; alt: string };
const serviceImgs: StripImg[] = [
  {
    "src": "/images/ecommerce-marketing-hero.webp",
    "alt": "Marketing team planning campaigns around a wall of sticky notes"
  },
  {
    "src": "/images/ecommerce-ppc-hero.webp",
    "alt": "Laptop showing a paid media performance dashboard with a rising chart"
  },
  {
    "src": "/images/ecommerce-audit-hero.webp",
    "alt": "Consultant presenting a bar chart during an ecommerce audit meeting"
  }
];
const opsImgs: StripImg[] = [
  {
    "src": "/images/b2b-hero.webp",
    "alt": "Forklift moving pallets in a large distribution warehouse aisle"
  },
  {
    "src": "/images/how-we-work-hero.webp",
    "alt": "Team reviewing performance charts together around a table with laptops"
  }
];
const buildImgs: StripImg[] = [
  {
    "src": "/images/our-technology-stack-hero.webp",
    "alt": "Monitor displaying analytics charts and data tables on an office desk"
  },
  {
    "src": "/images/platforms-hero.webp",
    "alt": "Developers collaborating on laptops in a wood-panelled office"
  }
];
const convImg: StripImg = {
  "src": "/images/international-ecommerce-expansion-hero.webp",
  "alt": "Container port at sunset with cranes and stacked shipping containers"
};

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
    <div className="sfc-card-head">
      <span className="sfc-tile sfc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ImgStrip({ imgs }: { imgs: StripImg[] }) {
  return (
    <div className="sfc-img-strip">
      {imgs.map((im) => (
        <figure className="sfc-img-fig" key={im.src}>
          <Image src={im.src} alt={im.alt} width={1920} height={1280} />
        </figure>
      ))}
    </div>
  );
}

export default function SalesforceCommerceCloudAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sfc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-chart-simple">Salesforce Commerce Cloud Agency</Pill>
              <h1>A Salesforce Commerce Cloud Agency That Earns Its Percentage of GMV</h1>
              <p className="lead">Management, marketing, development and creative for Salesforce Commerce Cloud storefronts — from a team that treats the licence, the release cycle and the conversion rate as one connected commercial problem.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sfc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Commerce Cloud audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sfc-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/ecommerce-development-hero.webp" alt="Laptop showing lines of code for an enterprise commerce build" width={1920} height={1280} priority />
              </div>
              <div className="sfc-hero-stats">
                {heroStats.map((s) => (
                  <div className="sfc-hero-stat" key={s.label}>
                    <span className="sfc-hero-stat-icon">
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
      <section className="section sfc-page">
        <div className="container">
          <div className="sfc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Salesforce Commerce Cloud challenges we solve</h2>
            <p className="lead">Commerce Cloud is enterprise software with an enterprise bill. Most of what goes wrong is capability that was bought, implemented and then never actually used to sell anything.</p>
          </div>
          <div className="sfc-prob-grid">
            {problems.map((p) => (
              <article className="sfc-prob-card" key={p.title}>
                <span className="sfc-tile sfc-tile-orange sfc-tile-lg">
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
      <section className="section section-soft sfc-page">
        <div className="container">
          <div className="sfc-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our Salesforce Commerce Cloud services</h2>
            <p className="lead">Eight services across the whole storefront. Each links to the specialist page where the method lives — this page is about how they behave on Commerce Cloud specifically.</p>
          </div>
          <div className="sfc-services-grid">
            {services.map((s) => (
              <article className="sfc-service-card" key={s.num}>
                <p className="sfc-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <ImgStrip imgs={serviceImgs} />
          <p className="sfc-closing">Not sure where the money is leaking? A <a href="/contact/">Commerce Cloud audit</a> covers all eight plus your edition, cartridges and integrations. Package detail is on the <a href="/pricing/">pricing page</a>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft sfc-page">
        <div className="container">
          <div className="sfc-head">
            <Pill icon="fa-solid fa-compass" center>Operations</Pill>
            <h2>Salesforce Commerce Cloud store management</h2>
            <p className="lead">Everything that has to happen every week whether or not anyone has time for it. Documented, scheduled, and visible to you on a shared board.</p>
          </div>
          <div className="sfc-ops-grid">
            {opsCards.map((c) => (
              <article className="sfc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <ImgStrip imgs={opsImgs} />
          <p className="sfc-closing">Same operating model as our <a href="/ecommerce-management/">eCommerce management</a> service, with the release and governance discipline Commerce Cloud requires.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section sfc-page">
        <div className="container">
          <div className="sfc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>Growth Model</Pill>
            <h2>Salesforce Commerce Cloud marketing & growth</h2>
            <p className="lead">Three lanes, three outcomes. On Commerce Cloud the advantage is depth: the same customer data can power the storefront, the email programme and the service desk — if someone joins it up.</p>
          </div>
          <div className="sfc-lanes-grid">
            {lanes.map((lane) => (
              <article className="sfc-lane-card" key={lane.title}>
                <div className="sfc-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="sfc-lane-label-item">
                      <h4 className="sfc-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i className="fa-solid fa-arrow-right sfc-lane-arrow" aria-hidden="true" />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down sfc-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="sfc-closing">Detail on each lane lives on <a href="/ecommerce-marketing/">eCommerce marketing</a>, <a href="/conversion-rate-optimization/">CRO</a> and <a href="/email-retention-marketing/">email &amp; retention</a>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft sfc-page">
        <div className="container">
          <div className="sfc-head">
            <Pill icon="fa-solid fa-code" center>Build</Pill>
            <h2>Salesforce Commerce Cloud development & technology</h2>
            <p className="lead">Commerce Cloud rewards architecture and punishes improvisation. Whether you are on SFRA or moving composable, the build has to be planned around merchandising speed, not just go-live.</p>
          </div>
          <p className="sfc-build-intro">Ten areas we work in on Commerce Cloud. Cartridge rationalisation and Page Designer enablement are where most engagements start, because they decide how fast marketing can move.</p>
          <div className="sfc-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <ImgStrip imgs={buildImgs} />
          <p className="sfc-closing">The full engineering process, stack and QA approach sits on our <a href="/ecommerce-development/">eCommerce development &amp; technology</a> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section sfc-page sfc-navy">
        <div className="container">
          <div className="sfc-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">Conversion</Pill>
            <h2>Salesforce Commerce Cloud CRO & customer experience</h2>
            <p className="lead">Every step leaks, and at enterprise traffic volumes small leaks are large money. We measure which step leaks most, per market, before changing anything.</p>
          </div>
          <div className="sfc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sfc-journey-item">
                <h4 className="sfc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sfc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sfc-conv-grid">
            {conversionCards.map((c) => (
              <article className="sfc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sfc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <figure className="sfc-img-fig sfc-conv-img">
            <Image src={convImg.src} alt={convImg.alt} width={1920} height={1280} />
          </figure>
          <p className="sfc-closing sfc-closing-navy">Commerce Cloud checkout can be reshaped, but every change carries release cost. We prioritise by revenue per release, using the method on the <a href="/conversion-rate-optimization/">CRO page</a>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section sfc-page">
        <div className="container">
          <div className="sfc-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>Stack</Pill>
            <h2>Salesforce Commerce Cloud apps & integrations</h2>
            <p className="lead">We are vendor-neutral. Between Link cartridges, AppExchange and the wider Salesforce clouds, the risk is not too little capability — it is paying for the same capability twice.</p>
          </div>
          <div className="sfc-stack-grid">
            {stackCards.map((c) => (
              <article className="sfc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sfc-closing">Every engagement starts with a cartridge and licence audit. Across the instances we have taken on, the average find is a paid capability duplicated by another paid capability.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft sfc-page">
        <div className="container">
          <div className="sfc-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our Salesforce Commerce Cloud growth process</h2>
            <p className="lead">Six steps. On Commerce Cloud the audit has to cover edition, cartridges and integrations as well as marketing, because the release cycle is often the thing capping growth.</p>
          </div>
          <div className="sfc-steps-grid">
            {steps.map((s) => (
              <article className="sfc-step-card" key={s.num}>
                <p className="sfc-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sfc-closing">The audit covers store, SEO, paid media, CRO, retention <em>and</em> technology together. On Commerce Cloud the constraint is the release process roughly half the time.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section sfc-page">
        <div className="container">
          <div className="sfc-head">
            <Pill icon="fa-solid fa-bullseye" center>Fit</Pill>
            <h2>Salesforce Commerce Cloud services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most storefronts need two of these, not all eight.</p>
          </div>
          <div className="sfc-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sfc-compare-row${i % 2 === 1 ? " sfc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft sfc-page">
        <div className="container">
          <div className="sfc-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us as your Salesforce Commerce Cloud agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="sfc-why-grid">
            {whyUs.map((w, i) => (
              <article className="sfc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section sfc-page">
        <div className="container">
          <div className="sfc-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Salesforce Commerce Cloud results & case studies</h2>
            <p className="lead">Three Commerce Cloud engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="sfc-case-grid">
            {cases.map((c) => (
              <article className="sfc-case-card" key={c.name}>
                <figure className="sfc-case-img">
                  <Image src={c.img} alt={c.alt} width={1920} height={1280} />
                </figure>
                <h3>{c.name}</h3>
                <p className="sfc-case-sub">{c.sub}</p>
                <div>
                  <p className="sfc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sfc-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sfc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sfc-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="sfc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sfc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sfc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sfc-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. FAQs */}
      <section className="section sfc-page">
        <div className="container">
          <div className="sfc-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Salesforce Commerce Cloud FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Commerce Cloud conversations. More on <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section sfc-page final-cta-blue sfc-cta">
        <div className="container">
          <h2>Find out what your Commerce Cloud licence should be earning</h2>
          <p className="lead">Book a Commerce Cloud audit. We will review the storefront, edition, cartridges, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sfc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Commerce Cloud audit
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
