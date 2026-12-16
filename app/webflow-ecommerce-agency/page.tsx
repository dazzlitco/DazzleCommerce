import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "Webflow Ecommerce Agency | Design, Management & Growth | Dazzle Commerce",
  description: "Webflow ecommerce agency for store design, CMS builds, management, SEO, PPC, CRO and retention. Design-led Webflow stores run end to end by one team.",
  alternates: { canonical: "https://dazzlecommerce.com/webflow-ecommerce-agency/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/webflow-ecommerce-agency/",
    siteName: "Dazzle Commerce",
    title: "Webflow Ecommerce Agency | Design, Management & Growth | Dazzle Commerce",
    description: "Webflow ecommerce agency for store design, CMS builds, management, SEO, PPC, CRO and retention. Design-led Webflow stores run end to end by one team.",
    images: [{ url: "https://dazzlecommerce.com/images/ecommerce-web-design-hero.webp", width: 1920, height: 1280, alt: "Designers building an ecommerce website in a bright studio" }],
    modifiedTime: "2026-12-15T12:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Webflow Ecommerce Agency | Design, Management & Growth | Dazzle Commerce",
    description: "Webflow ecommerce agency for store design, CMS builds, management, SEO, PPC, CRO and retention. Design-led Webflow stores run end to end by one team.",
    images: ["https://dazzlecommerce.com/images/ecommerce-web-design-hero.webp"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What do Webflow ecommerce plans cost?",
    "a": "Webflow sells three ecommerce site plans — Standard, Plus and Advanced — priced per month with lower rates on annual billing, and the CMS is included rather than bought separately. The differences that matter are ecommerce item limits (products, variants and categories counted together), CMS item limits, staff accounts and transaction fees. We model the right tier against your catalog and sales rather than defaulting to the cheapest."
  },
  {
    "q": "Does Webflow charge transaction fees?",
    "a": "On the Standard plan, yes — Webflow adds a 2% transaction fee on each order, on top of Stripe or PayPal processing fees. Plus and Advanced charge no Webflow transaction fee, so past a modest monthly sales level the upgrade usually pays for itself. We will show you the crossover point for your order volume."
  },
  {
    "q": "Is Webflow good for a large catalog?",
    "a": "It depends what large means. Ecommerce item limits run from hundreds on Standard to thousands on Plus and tens of thousands on Advanced, and variants count as items. For a focused catalog it is excellent. For tens of thousands of SKUs, complex B2B pricing or heavy inventory logic, we will usually recommend a platform built for that — and show you why."
  },
  {
    "q": "Can Webflow handle subscriptions?",
    "a": "Not natively in the way Shopify or WooCommerce can. Subscriptions are achievable through integrated third-party tools and Stripe billing, and we have built them, but the experience is assembled rather than built in. If recurring revenue is the core model rather than an add-on, that belongs in the platform decision."
  },
  {
    "q": "Can you take over a Webflow site another studio built?",
    "a": "Yes. Onboarding is an audit of the class system, CMS structure, plan limits, interactions, tracking and SEO configuration, with a documented list of what we inherited. You get that document regardless of what happens next."
  },
  {
    "q": "How is Webflow for SEO?",
    "a": "Better than its reputation. You get clean semantic markup, per-template metadata controls, editable redirects, sitemap control and fast hosting. The gaps are usually in how the CMS templates were set up — duplicate titles, thin category pages, missing schema — all of which are fixable."
  },
  {
    "q": "Can you migrate us to or from Webflow?",
    "a": "Both directions, regularly. Migrations are scoped as projects with URL mapping and redirects, catalog and content transfer, and a rankings-protection plan agreed before anything moves. Note that Webflow ecommerce sites cannot simply be exported and hosted elsewhere, which is worth knowing before you commit."
  },
  {
    "q": "Who owns the site and the accounts?",
    "a": "You do, always. The Webflow workspace, the domain, the ad accounts, the email platform. We work under our own logins. If the relationship ends, we remove our access and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "1.9s",
    "label": "Mobile LCP"
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "value": "+38%",
    "label": "Conversion rate"
  },
  {
    "icon": "fa-solid fa-seedling",
    "value": "+52%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "99.99%",
    "label": "Uptime"
  }
];

const heroChecks = [
  "Pixel-level design control with clean, semantic code underneath — no page-builder bloat",
  "CMS collections and ecommerce planned as one content system, not two disconnected halves",
  "Reporting on revenue, conversion rate and repeat rate — not just how the site looks"
];

type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "A beautiful site that does not sell",
    "body": "Award-worthy interactions wrapped around product pages with no reviews, no delivery promise and no clear reason to buy today."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog limits hit mid-growth",
    "body": "Ecommerce items — products, variants and categories together — counted against a plan ceiling nobody modelled before launch."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "The 2% nobody budgeted for",
    "body": "The Standard plan's transaction fee quietly taking a slice of every order, on top of Stripe or PayPal processing."
  },
  {
    "icon": "fa-solid fa-database",
    "title": "A CMS nobody structured",
    "body": "Collections created ad hoc by three different designers, so filtering, related products and landing pages fight the data model."
  },
  {
    "icon": "fa-solid fa-cart-shopping",
    "title": "Checkout left as an afterthought",
    "body": "A lovingly designed cart flowing into a default checkout with no express wallets surfaced and shipping revealed too late."
  },
  {
    "icon": "fa-solid fa-ticket",
    "title": "Discounts that cannot do the job",
    "body": "Promotion ideas the native discount engine cannot express, worked around with manual codes and spreadsheet apologies."
  },
  {
    "icon": "fa-solid fa-rotate",
    "title": "Subscriptions bolted on badly",
    "body": "Recurring revenue attempted through embeds and workarounds instead of a properly integrated subscription flow."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "One market, one currency",
    "body": "International demand arriving at a store with no localisation plan, no duties messaging and pricing in a foreign currency."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO settings left at default",
    "body": "CMS templates generating duplicate titles, thin category pages and no schema, on a platform that actually gives you the controls."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Interactions eating performance",
    "body": "Scroll animations and oversized hero media pushing mobile LCP past the point where paid traffic can pay for itself."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Design and marketing split",
    "body": "A design studio that shipped and left, and a marketing team who cannot change a landing page without a ticket queue."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Outgrowing the platform",
    "body": "A catalog, B2B model or integration need that Webflow genuinely cannot carry — recognised a year later than it should have been."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Webflow Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and operational management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Webflow Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Webflow SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category, product and content optimization, using the per-template controls Webflow puts in your hands."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Webflow PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off a product feed that is actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Webflow CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, navigation, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Webflow Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation that makes the second order cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Webflow Development",
    "href": "/ecommerce-development/",
    "body": "Visual development, CMS architecture, custom code, integrations and the performance work that keeps it fast."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Webflow Creative & Content",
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
      "Categories and collections kept to a defined taxonomy",
      "Merchandising — featured products, bundles and cross-sells",
      "Variants and options standardised so filtering behaves"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "items": [
      "Orders, tax settings, shipping zones and payment setup",
      "Discount codes, promotions and campaign landing pages",
      "Content updates — pages, journal, banners and navigation"
    ]
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Design & CMS Care",
    "items": [
      "Component and class system kept consistent as pages are added",
      "CMS collections, fields and references governed, not improvised",
      "Interactions and animations audited against performance budgets"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "items": [
      "Sales by channel, category and product with period comparison",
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
    "body": "Qualified sessions from commercial and research intent, with journal content and product pages linked into one CMS-driven architecture."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "body": "More of that traffic buying, from research-led work on category pages, PDPs, cart and a checkout you can actually restyle."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "body": "Second and third orders won without paying for the click again, which is what makes the acquisition maths work."
  }
];

const buildItemsA = [
  "Webflow ecommerce builds — new stores from scoping through launch",
  "Design systems and component libraries your team can actually reuse",
  "CMS architecture — collections, references and dynamic templates planned first",
  "Store redesign with existing analytics and conversion data as the brief",
  "Migrations to and from Shopify, WooCommerce, Squarespace and Wix"
];
const buildItemsB = [
  "Custom code, embeds and API integrations where native features stop",
  "Plan and limits audit — ecommerce items, CMS items, staff seats and fees",
  "Performance optimization — media, interactions and Core Web Vitals",
  "SEO configuration — metadata templates, redirects, sitemap and schema",
  "Localisation, analytics, consent and tracking setup done properly"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and menu structure",
      "Product discovery, search and collection filtering",
      "Category page layout, content and sort logic"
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
      "Cart drawer design and the continue-shopping path",
      "Upsells and cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout styling — fields, wallets and shipping clarity",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout, monitoring and documentation of what changed"
    ]
  }
];

const stackCards: OpsCard[] = [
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
      "Inventory and purchasing",
      "Shipping, rates and labels",
      "Fulfillment and 3PL connections"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Site search and filtering",
      "Personalization and recommendations",
      "Support, helpdesk and returns"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM",
      "ERP",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };
const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, SEO, paid media, CRO, retention, plus CMS structure, plan limits and performance. You keep the document either way."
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
    "body": "Weekly delivery against a shared board, with design changes published through a staging link and reviewed before they go live."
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
    "goal": "Launch a Webflow store",
    "fit": "Design & development — CMS architecture, design system, catalog setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Webflow SEO — technical foundation, category and product optimization, and editorial content that earns non-brand traffic."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Webflow CRO — research, prioritised hypotheses and testing across category, PDP, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows, segmentation, post-purchase and win-back programmes."
  },
  {
    "goal": "Fix plan costs and limits",
    "fit": "Plan audit — Standard vs Plus vs Advanced modelled against your sales, catalog size and the 2% Standard transaction fee."
  },
  {
    "goal": "Manage day-to-day operations",
    "fit": "Webflow management — catalog, promotions, content, design system care and reporting."
  },
  {
    "goal": "Scale an established store",
    "fit": "Integrated growth strategy — every lane running on one plan, one forecast and one owner, with an honest platform-ceiling review."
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
    "title": "Design + Marketing + Technology",
    "items": []
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Design Systems, Not Page Sprawl",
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
    "icon": "fa-solid fa-triangle-exclamation",
    "title": "Honest About the Ceiling",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  }
];
const whyUsBodies = [
  "We are not a design studio that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "On Webflow these three are inseparable. Here they sit in one team, so the landing page and the campaign change in the same week.",
  "A named class system and reusable components, so the fiftieth page is as consistent — and as fast — as the first.",
  "We report contribution after ad spend and COGS, not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so GA4, Webflow and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Where Webflow stops being the right answer — catalog size, B2B logic, subscriptions — we say so, with the migration maths attached.",
  "You own the site, the workspace and every account. Reporting shows what we did, what it cost and what moved — including failures."
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};
const cases: CaseStudy[] = [
  {
    "name": "Fern & Field",
    "sub": "Webflow — home fragrance, UK",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing a candle and home fragrance category page grid",
    "challenge": "A design-led store with beautiful category pages and a 0.9% conversion rate. No reviews, no delivery promise, and variants that confused mobile shoppers.",
    "services": "Webflow CRO, design and management.",
    "strategy": "Keep the brand feel, fix the buying mechanics — trust, clarity and a product template built around how people actually choose a scent.",
    "execution": "Product template rebuild, review integration, scent-finder landing pages from the CMS, sticky add-to-cart and a restyled checkout.",
    "result": "Conversion rate up 38% in ninety days, with average order value up 16% from bundle merchandising.",
    "metrics": [
      {
        "value": "+38%",
        "label": "Conversion rate"
      },
      {
        "value": "+16%",
        "label": "AOV"
      },
      {
        "value": "1.9s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Canvas & Co.",
    "sub": "Webflow — bags & accessories, US",
    "img": "/images/ecommerce-web-design-product-template.webp",
    "alt": "Laptop showing a canvas backpack product page beside a notebook",
    "challenge": "Strong editorial content that ranked, product pages that did not, and a Standard plan quietly taking 2% of every order.",
    "services": "Webflow SEO, plan audit and email & retention.",
    "strategy": "Join the journal and the catalog into one CMS architecture, and move plan before the transaction fee cost more than the upgrade.",
    "execution": "Collection restructure, buying guides mapped to categories, internal linking rebuild, Plus plan migration and nine lifecycle flows.",
    "result": "Non-brand organic revenue up 52% over eight months, and the plan change paid for itself inside the first month.",
    "metrics": [
      {
        "value": "+52%",
        "label": "Organic revenue"
      },
      {
        "value": "0%",
        "label": "Platform fee"
      },
      {
        "value": "+27%",
        "label": "Repeat rate"
      }
    ]
  },
  {
    "name": "Bottleworks",
    "sub": "Webflow — drinkware, EU",
    "img": "/images/ecommerce-web-design-basket-checkout.webp",
    "alt": "Laptop and phone showing an ecommerce checkout beside a cup of coffee",
    "challenge": "Paid traffic landing on slow, animation-heavy pages, with checkout completion well below category benchmarks.",
    "services": "Webflow development, PPC and CRO.",
    "strategy": "Performance first, then landing pages the marketing team could ship without a developer.",
    "execution": "Media and interaction audit, landing page kit built from CMS components, express wallets surfaced and feed-led Shopping restructure.",
    "result": "Mobile LCP from 4.6s to 1.8s, checkout completion up 24%, and blended ROAS up 31%.",
    "metrics": [
      {
        "value": "1.8s",
        "label": "Mobile LCP"
      },
      {
        "value": "+24%",
        "label": "Checkout completion"
      },
      {
        "value": "+31%",
        "label": "Blended ROAS"
      }
    ]
  }
];

type StripImg = { src: string; alt: string };
const serviceImgs: StripImg[] = [
  {
    "src": "/images/ecommerce-web-design-design-system.webp",
    "alt": "Laptop and phone showing a design system with colour and component styles"
  },
  {
    "src": "/images/ecommerce-web-design-wireframes.webp",
    "alt": "Monitor displaying ecommerce page wireframes on a designer's desk"
  },
  {
    "src": "/images/ecommerce-web-design-landing-page-kit.webp",
    "alt": "Monitor showing a product landing page with a reusable bottle hero"
  }
];
const opsImgs: StripImg[] = [
  {
    "src": "/images/ecommerce-management-hero.webp",
    "alt": "Warehouse aisle with tall shelving stacked with boxed stock"
  },
  {
    "src": "/images/email-retention-marketing-hero.webp",
    "alt": "Smartphone screen showing an email app icon with a notification badge"
  }
];
const buildImgs: StripImg[] = [
  {
    "src": "/images/ecommerce-creative-content-hero.webp",
    "alt": "Photographer adjusting a boom light in a product photo studio"
  },
  {
    "src": "/images/ecommerce-seo-hero.webp",
    "alt": "Tablet showing bar charts and growth metrics for channel performance"
  }
];
const convImg: StripImg = {
  "src": "/images/conversion-rate-optimization-hero.webp",
  "alt": "Illustrated mobile checkout screen with cart and payment cards on an orange background"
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
    <div className="wfl-card-head">
      <span className="wfl-tile wfl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ImgStrip({ imgs }: { imgs: StripImg[] }) {
  return (
    <div className="wfl-img-strip">
      {imgs.map((im) => (
        <figure className="wfl-img-fig" key={im.src}>
          <Image src={im.src} alt={im.alt} width={1920} height={1280} />
        </figure>
      ))}
    </div>
  );
}

export default function WebflowEcommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wfl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-chart-simple">Webflow Ecommerce Agency</Pill>
              <h1>A Webflow Ecommerce Agency That Treats Design as a Revenue Lever</h1>
              <p className="lead">Design, build, management and marketing for Webflow stores — from a team that uses Webflow's visual canvas and CMS for what they are genuinely best at, and is honest about where the platform's ceiling sits.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wfl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Webflow audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wfl-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/ecommerce-web-design-hero.webp" alt="Designers building an ecommerce website in a bright studio" width={1920} height={1280} priority />
              </div>
              <div className="wfl-hero-stats">
                {heroStats.map((s) => (
                  <div className="wfl-hero-stat" key={s.label}>
                    <span className="wfl-hero-stat-icon">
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
      <section className="section wfl-page">
        <div className="container">
          <div className="wfl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Webflow ecommerce challenges we solve</h2>
            <p className="lead">Webflow makes beautiful stores easy and scalable stores a planning exercise. Most problems we inherit are limits nobody checked before the design was signed off.</p>
          </div>
          <div className="wfl-prob-grid">
            {problems.map((p) => (
              <article className="wfl-prob-card" key={p.title}>
                <span className="wfl-tile wfl-tile-orange wfl-tile-lg">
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
      <section className="section section-soft wfl-page">
        <div className="container">
          <div className="wfl-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our Webflow ecommerce services</h2>
            <p className="lead">Eight services across the whole store. Each links to the specialist page where the method lives — this page is about how they behave on Webflow specifically.</p>
          </div>
          <div className="wfl-services-grid">
            {services.map((s) => (
              <article className="wfl-service-card" key={s.num}>
                <p className="wfl-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <ImgStrip imgs={serviceImgs} />
          <p className="wfl-closing">Not sure where the money is leaking? A <a href="/contact/">Webflow audit</a> covers all eight plus your plan limits and CMS structure. Package detail is on the <a href="/pricing/">pricing page</a>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft wfl-page">
        <div className="container">
          <div className="wfl-head">
            <Pill icon="fa-solid fa-compass" center>Operations</Pill>
            <h2>Webflow store management</h2>
            <p className="lead">Everything that has to happen every week whether or not anyone has time for it. Documented, scheduled, and visible to you on a shared board.</p>
          </div>
          <div className="wfl-ops-grid">
            {opsCards.map((c) => (
              <article className="wfl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <ImgStrip imgs={opsImgs} />
          <p className="wfl-closing">Same operating model as our <a href="/ecommerce-management/">eCommerce management</a> service, tuned to a platform where design changes ship in hours, not sprints.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section wfl-page">
        <div className="container">
          <div className="wfl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>Growth Model</Pill>
            <h2>Webflow marketing & growth</h2>
            <p className="lead">Three lanes, three outcomes. On Webflow the first lane has a genuine edge: landing pages and editorial content can be designed, published and iterated without a developer in the loop.</p>
          </div>
          <div className="wfl-lanes-grid">
            {lanes.map((lane) => (
              <article className="wfl-lane-card" key={lane.title}>
                <div className="wfl-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="wfl-lane-label-item">
                      <h4 className="wfl-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i className="fa-solid fa-arrow-right wfl-lane-arrow" aria-hidden="true" />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down wfl-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="wfl-closing">Detail on each lane lives on <a href="/ecommerce-marketing/">eCommerce marketing</a>, <a href="/conversion-rate-optimization/">CRO</a> and <a href="/email-retention-marketing/">email &amp; retention</a>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft wfl-page">
        <div className="container">
          <div className="wfl-head">
            <Pill icon="fa-solid fa-code" center>Build</Pill>
            <h2>Webflow development & technology</h2>
            <p className="lead">Webflow is a visual development platform, not a drag-and-drop toy. Built with a class system and a planned CMS, it produces fast, semantic sites. Built page by page, it produces expensive spaghetti.</p>
          </div>
          <p className="wfl-build-intro">Ten areas we work in on Webflow. CMS architecture and the plan-limit audit are where most engagements start, because they decide what the store can become.</p>
          <div className="wfl-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <ImgStrip imgs={buildImgs} />
          <p className="wfl-closing">The full engineering process, stack and QA approach sits on our <a href="/ecommerce-development/">eCommerce development &amp; technology</a> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section wfl-page wfl-navy">
        <div className="container">
          <div className="wfl-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">Conversion</Pill>
            <h2>Webflow CRO & customer experience</h2>
            <p className="lead">Every step leaks. Webflow lets you redesign any of them quickly — which makes it more important, not less, that changes are driven by evidence rather than taste.</p>
          </div>
          <div className="wfl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wfl-journey-item">
                <h4 className="wfl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wfl-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wfl-conv-grid">
            {conversionCards.map((c) => (
              <article className="wfl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wfl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <figure className="wfl-img-fig wfl-conv-img">
            <Image src={convImg.src} alt={convImg.alt} width={1920} height={1280} />
          </figure>
          <p className="wfl-closing wfl-closing-navy">Webflow checkout is designable but not infinitely programmable. We work within that honestly, using the method on the <a href="/conversion-rate-optimization/">CRO page</a>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section wfl-page">
        <div className="container">
          <div className="wfl-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>Stack</Pill>
            <h2>Webflow apps & integrations</h2>
            <p className="lead">We are vendor-neutral. Webflow's native feature set is narrower than Shopify's, so every integration has to earn its place — and its monthly fee.</p>
          </div>
          <div className="wfl-stack-grid">
            {stackCards.map((c) => (
              <article className="wfl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wfl-closing">Every engagement starts with a stack and limits audit. On Webflow the expensive surprises are plan ceilings and transaction fees, not apps — we model both against your growth plan.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft wfl-page">
        <div className="container">
          <div className="wfl-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our Webflow growth process</h2>
            <p className="lead">Six steps. On Webflow the audit has to cover plan limits and CMS structure as well as marketing, because the ceiling you hit next year is set by decisions made this year.</p>
          </div>
          <div className="wfl-steps-grid">
            {steps.map((s) => (
              <article className="wfl-step-card" key={s.num}>
                <p className="wfl-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="wfl-closing">The audit covers store, SEO, paid media, CRO, retention <em>and</em> platform limits together. On Webflow the constraint is as often the plan ceiling as the marketing.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section wfl-page">
        <div className="container">
          <div className="wfl-head">
            <Pill icon="fa-solid fa-bullseye" center>Fit</Pill>
            <h2>Webflow services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="wfl-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`wfl-compare-row${i % 2 === 1 ? " wfl-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft wfl-page">
        <div className="container">
          <div className="wfl-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us as your Webflow ecommerce agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="wfl-why-grid">
            {whyUs.map((w, i) => (
              <article className="wfl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section wfl-page">
        <div className="container">
          <div className="wfl-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Webflow results & case studies</h2>
            <p className="lead">Three Webflow engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="wfl-case-grid">
            {cases.map((c) => (
              <article className="wfl-case-card" key={c.name}>
                <figure className="wfl-case-img">
                  <Image src={c.img} alt={c.alt} width={1920} height={1280} />
                </figure>
                <h3>{c.name}</h3>
                <p className="wfl-case-sub">{c.sub}</p>
                <div>
                  <p className="wfl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wfl-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wfl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wfl-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="wfl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wfl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wfl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wfl-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. FAQs */}
      <section className="section wfl-page">
        <div className="container">
          <div className="wfl-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Webflow ecommerce FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Webflow conversations. More on <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section wfl-page final-cta-blue wfl-cta">
        <div className="container">
          <h2>Find out what your Webflow store could be doing</h2>
          <p className="lead">Book a Webflow audit. We will review the store, CMS structure, plan limits, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row wfl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Webflow audit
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
