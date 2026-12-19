import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Weebly Agency | Weebly Store Management, SEO & Growth",
  description: "Weebly agency for Square-powered Weebly stores: management, SEO, PPC, CRO and retention, with honest advice on builder limits, plans and when to migrate.",
  alternates: { canonical: "https://dazzlecommerce.com/weebly-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/weebly-agency/",
    siteName: "Dazzle Commerce",
    title: "Weebly Agency | Weebly Store Management, SEO & Growth",
    description: "Weebly agency for Square-powered Weebly stores: management, SEO, PPC, CRO and retention, with honest advice on builder limits, plans and when to migrate.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Weebly Agency | Weebly Store Management, SEO & Growth",
    description: "Weebly agency for Square-powered Weebly stores: management, SEO, PPC, CRO and retention, with honest advice on builder limits, plans and when to migrate.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Weebly cost?",
    "a": "Weebly plans are generally low-cost monthly subscriptions, with Square payment processing on top, and the plan you need depends on features like custom domain, item limits in practice and advanced commerce tools. Pricing changes over time, so check the current plan page before committing. The honest total also includes apps, photography and marketing — usually more than the subscription itself."
  },
  {
    "q": "Is Weebly good for a serious online store?",
    "a": "For a small catalog, local selling and Square POS integration, yes — it is genuinely capable and cheap to run. For large catalogs, complex variants, advanced promotions, multi-currency or deep integrations, it will frustrate you. We will tell you plainly which side of that line you are on, including when the answer is to migrate."
  },
  {
    "q": "Weebly or Shopify or Wix?",
    "a": "Weebly wins on simplicity and Square POS if you already use Square in person. Shopify is the stronger pure commerce platform with a far larger app ecosystem. Wix sits between them as a builder with broader design freedom. The right choice turns on catalog complexity and growth plans, not on which demo looks nicest."
  },
  {
    "q": "Can you migrate us to or from Weebly?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects, product and customer data checks, Square data handled carefully, and a rankings-protection plan agreed before anything moves. Export limits on builder platforms are real, so we audit what can move before promising timelines."
  },
  {
    "q": "What can you actually customize on Weebly?",
    "a": "Theme settings, page layout, some HTML embeds and app configuration — not deep checkout or platform behaviour. That boundary is a feature for many small stores: less to break. We work within it creatively and flag early when a request needs a different platform."
  },
  {
    "q": "Does Weebly work with Square POS?",
    "a": "Yes — that is its strongest card. Items, inventory, gift cards and reporting can run across your physical counter and online store. Setup quality decides whether it feels seamless or chaotic, which is why sync is usually our first job."
  },
  {
    "q": "How long does a Weebly build or rebuild take?",
    "a": "Typically weeks, not months, for a small catalog — theme, products, Square setup, shipping and tax, content and launch checks. Photography and copy are usually the long pole, not the platform."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, the data, the domain, the Square account and the ad accounts. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-square",
    "value": "Square",
    "label": "Payments & POS built in"
  },
  {
    "icon": "fa-solid fa-layer-group",
    "value": "Builder",
    "label": "Drag-and-drop editor"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+28%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.1s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Plan and Square setup scoped honestly — what Weebly can and cannot do for your catalog, stated before you spend",
  "Products, categories, coupons and shipping rules kept tidy in the editor instead of patched around",
  "Reporting by channel and margin, including Square POS sales, so online and in-person numbers finally agree"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Paying for the wrong plan",
    "body": "A higher Weebly plan bought for features the store never uses, while the limit that actually bites stays unaddressed."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "App sprawl",
    "body": "Third-party apps bolted on for every gap, slowing pages and overlapping each other."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Square and store out of sync",
    "body": "Items, prices and stock in Square POS disagreeing with the Weebly storefront."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Thin product pages",
    "body": "One photo, two lines of copy and no delivery or returns information where buyers look for it."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in search",
    "body": "Default page titles, missing descriptions and category pages with no copy to rank."
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Mobile afterthought",
    "body": "A theme that looked fine on desktop, with tap targets and menus that fight phone shoppers."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Shipping rules that lose money",
    "body": "Flat rates guessed once, then quietly subsidising heavy or distant orders."
  },
  {
    "icon": "fa-solid fa-ticket",
    "title": "Coupons without a strategy",
    "body": "Discount codes shared everywhere, training customers to never pay full price."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout drop-off",
    "body": "Square checkout is solid, but surprise shipping and forced account steps still leak orders."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "No repeat-purchase engine",
    "body": "Orders fulfilled, then silence — no email capture, flows or reason to come back."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Theme drift",
    "body": "Pages edited by several hands over years until nothing matches and trust suffers."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Nobody owns the numbers",
    "body": "A builder login shared around the team, with no one accountable for revenue."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Weebly Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and Square sync management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Weebly Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and content, sized to a small-store budget."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Weebly SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical basics, category and product optimization within what the Weebly editor allows — no pretending otherwise."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Weebly PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off a product feed that is actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Weebly CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, navigation, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Weebly Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle email and automation so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Weebly Development",
    "href": "/ecommerce-development/",
    "body": "Theme tweaks, app configuration, Square integrations and honest advice on when custom work is not worth it."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Weebly Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product photography direction, campaign pages and content that makes a builder site look like a brand."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "items": [
      "Product, variant and price updates synced with Square",
      "Categories and featured items kept to a simple, shoppable structure",
      "Product photos, descriptions and options checked for quality"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "items": [
      "Shipping, tax and pickup settings reviewed per zone",
      "Coupons, gift cards and sale pricing managed deliberately",
      "Pages, navigation and banners updated for each campaign"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "items": [
      "Orders, payment status and Square POS sales monitored together",
      "Delivery promises and pickup instructions kept accurate",
      "Returns and customer messages handled to a documented standard"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Laptop showing search results for a gardening guide on a wooden desk",
    "items": [
      "Sales by channel — online, POS and social — with period comparison",
      "Conversion rate, AOV, sessions and repeat rate tracked monthly",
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
    "body": "Qualified local and niche sessions, with category and guide content that gives a small catalog more ways to be found."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing a candle and home fragrance category page grid",
    "body": "More of that traffic buying, from clearer product pages, honest delivery messaging and a checkout with no surprises."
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
    "body": "Second orders won with flows and campaigns tied to Square customer data, without paying for the click again."
  }
];

const buildItemsA = [
  "Weebly plan review — features, transaction costs and limits weighed against your catalog",
  "Theme selection and customization within the editor, with mobile checks on real devices",
  "Square payments, POS, gift cards and item sync configured as one operation",
  "Domain, email and analytics setup with tracking verified end to end",
  "Migration planning to Shopify or WooCommerce when the builder ceiling is genuinely reached"
];

const buildItemsB = [
  "App selection and configuration — the smallest set that does the job",
  "Shipping, tax, pickup and local delivery rules set up properly",
  "Product feed setup for Google Shopping and Meta catalogs",
  "Page-speed basics — image compression and app removal where they drag",
  "Embeds and forms for bookings, wholesale enquiries and lead capture"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure a first-time visitor can follow",
      "Site search and featured items that surface bestsellers",
      "Category page copy that helps shoppers and search engines"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure, photos and option order",
      "Stock, pickup and delivery messaging up front",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile menus, tap targets and sticky add-to-cart where the theme allows",
      "Cart totals that show shipping early, not at the last step",
      "Cross-sells that do not interrupt a small basket"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Square checkout settings, express payment options and field clarity",
      "A/B testing with a stated hypothesis and a stop rule",
      "Changes rolled out with monitoring and documentation"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Square Marketing and email platforms",
      "Reviews and social proof",
      "Loyalty, referrals and gift cards"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "Google Analytics and Search Console",
      "Square reporting reconciled with store data",
      "Post-purchase surveys"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "Square inventory and POS",
      "Shipping labels and carrier rates",
      "Local pickup and delivery tools"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Help pages and contact forms",
      "Booking and appointment embeds",
      "Returns information and policies"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "Square customer directory",
      "Accounting sync",
      "Spreadsheets retired where Square already covers it"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, Square setup, SEO, paid media, CRO and retention, plus the app list and plan. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort, including whether Weebly is still the right platform."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with changes checked on mobile before they go live."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and plan a migration only when growth genuinely requires it."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Weebly",
    "fit": "Store setup — plan choice, theme, catalog, Square payments and POS, shipping and tax, launch checklist."
  },
  {
    "goal": "Sell in person and online",
    "fit": "Square sync — one item library, one stock count and reporting that covers both counters."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Weebly SEO — titles, descriptions, category copy and local search basics done properly."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Weebly CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and campaigns built on Square customer data."
  },
  {
    "goal": "Fix apps and sync",
    "fit": "Technical clean-up — app consolidation, item and stock reconciliation, speed basics."
  },
  {
    "goal": "Outgrow the builder",
    "fit": "Migration planning — an honest platform comparison and a move scoped to protect rankings and data."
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
    "title": "Right-Sized Engineering",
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
  "On a small store these are one job. Here they sit in one team, so the shipping fix and the campaign change happen in the same week.",
  "If Weebly is the wrong fit for your catalog or ambitions, we will say so and scope the migration instead of selling workarounds.",
  "We report contribution after ad spend and COGS, across online and POS — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Weebly and Square are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "No custom code where configuration will do, and no app where Square already covers it. Spend follows return.",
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
    "name": "Harbor & Pine",
    "sub": "Weebly — home goods, online + POS",
    "img": "/images/aus-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "challenge": "A busy physical shop whose Weebly store had different prices, stale stock and almost no search visibility.",
    "services": "Weebly management, SEO and Square sync.",
    "strategy": "One item library across POS and online, category copy for local search, and delivery messaging fixed before any ad spend.",
    "execution": "Item and stock reconciliation, category rewrites, shipping table rebuild and Google feed setup.",
    "result": "Online revenue up 28% in six months, with overselling complaints effectively gone.",
    "metrics": [
      {
        "value": "+28%",
        "label": "Organic revenue"
      },
      {
        "value": "1",
        "label": "Item library"
      },
      {
        "value": "2.1s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Marta's Pantry",
    "sub": "Weebly — specialty food, subscriptions",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "challenge": "Loyal in-store customers, but repeat online orders relied on people remembering to come back.",
    "services": "Email & retention, CRO and management.",
    "strategy": "Capture emails at POS and checkout, then lifecycle flows for replenishment and seasonal ranges.",
    "execution": "Square customer sync, four core flows, product page rebuilds with subscription messaging.",
    "result": "Repeat rate up 24% within two quarters and email became the second-largest channel.",
    "metrics": [
      {
        "value": "+24%",
        "label": "Repeat rate"
      },
      {
        "value": "4",
        "label": "Flows live"
      },
      {
        "value": "No. 2",
        "label": "Email channel"
      }
    ]
  },
  {
    "name": "Studio Fern",
    "sub": "Weebly — plants and workshops",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "challenge": "Workshop bookings, gift cards and plant sales split across three tools that never agreed.",
    "services": "Development, PPC and creative.",
    "strategy": "Consolidate onto Square gift cards and booking embeds, then paid search for workshop places.",
    "execution": "App clean-up, booking and gift-card setup, local campaign pages and Shopping feed.",
    "result": "Workshop places sold out two weeks earlier per cohort, with ad spend held flat.",
    "metrics": [
      {
        "value": "-31%",
        "label": "Cost per booking"
      },
      {
        "value": "3→1",
        "label": "Tools consolidated"
      },
      {
        "value": "+19%",
        "label": "Gift-card sales"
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
    <div className="web-card-head">
      <span className="web-tile web-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function WeeblyAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero web-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Weebly Agency</Pill>
              <h1>A Weebly Agency for Small Stores That Want to Sell More Without Rebuilding</h1>
              <p className="lead">Management, marketing, design and creative for Weebly stores on Square — built around what the platform does well: a simple drag-and-drop builder, Square payments and point of sale, and low running costs, run by a team that squeezes real trading performance out of a deliberately simple tool.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row web-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Weebly audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="web-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-web-design-hero.webp"
                  alt="Two people reviewing a design on a desktop screen"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="web-hero-stats">
                {heroStats.map((s) => (
                  <div className="web-hero-stat" key={s.label}>
                    <span className="web-hero-stat-icon">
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
      <section className="section web-page">
        <div className="container">
          <div className="web-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Weebly challenges we solve</h2>
            <p className="lead">Weebly is a website builder with commerce added, now part of Square. That simplicity is the point — and the ceiling. Most problems we see are stores asking a builder to behave like a full commerce platform, or never finishing the basics the builder does support.</p>
          </div>
          <div className="web-prob-grid">
            {problems.map((p) => (
              <article className="web-prob-card" key={p.title}>
                <span className="web-tile web-tile-orange web-tile-lg">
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
      <section className="section section-soft web-page">
        <div className="container">
          <div className="web-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Weebly services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Weebly specifically.</p>
          </div>
          <div className="web-services-grid">
            {services.map((s) => (
              <article className="web-service-card" key={s.num}>
                <p className="web-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="web-closing">
            Not sure where to start? A{" "}
            <Link href="/contact/">Weebly audit</Link> covers all eight plus the platform setup and its limits.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft web-page">
        <div className="container">
          <div className="web-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Weebly store management</h2>
            <p className="lead">Everything that has to happen every week on Weebly, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="web-ops-grid">
            {opsCards.map((c) => (
              <article className="web-ops-card" key={c.title}>
                <Image
                  className="web-card-img"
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
          <p className="web-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Weebly actually behaves — its strengths, its settings and its limits.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section web-page">
        <div className="container">
          <div className="web-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Weebly marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Weebly the order matters: fix the foundation first, then buy traffic, then keep the customers you win.</p>
          </div>
          <div className="web-lanes-grid">
            {lanes.map((lane) => (
              <article className="web-lane-card" key={lane.title}>
                <Image
                  className="web-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="web-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="web-lane-label-item">
                      <h4 className="web-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right web-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down web-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="web-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft web-page">
        <div className="container">
          <div className="web-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Weebly development &amp; technology</h2>
            <p className="lead">Weebly development is configuration, theme work and apps — not custom code at platform scale. We are explicit about that boundary, because money spent fighting the builder is usually better spent on marketing or a planned migration.</p>
          </div>
          <Image
            className="web-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Developer editing code on a laptop screen"
            width={1920}
            height={960}
          />
          <p className="web-build-intro">Ten areas we work in on Weebly. The plan, Square sync and app list are where most engagements start, because they set the ceiling for everything else.</p>
          <div className="web-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="web-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section web-page web-navy">
        <div className="container">
          <div className="web-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Weebly CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a small store a single confusing shipping table can halve checkout completion. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="web-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="web-journey-item">
                <h4 className="web-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right web-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="web-conv-grid">
            {conversionCards.map((c) => (
              <article className="web-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list web-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="web-closing web-closing-navy">
            Weebly pages and checkout are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section web-page">
        <div className="container">
          <div className="web-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Weebly apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. On Weebly the right stack is mostly Square itself, plus the fewest apps that cover real gaps.</p>
          </div>
          <div className="web-stack-grid">
            {stackCards.map((c) => (
              <article className="web-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="web-closing">Every engagement starts with a stack and integration audit. Across recent Weebly setups we have taken on, consolidation typically removes duplicate tools and fragile workarounds with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft web-page">
        <div className="container">
          <div className="web-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Weebly growth process</h2>
            <p className="lead">Six steps. On Weebly the audit has to cover platform setup and integrations as well as marketing, because one wrong setting can cap a whole channel’s conversion rate.</p>
          </div>
          <div className="web-steps-grid">
            {steps.map((s) => (
              <article className="web-step-card" key={s.num}>
                <p className="web-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="web-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On Weebly the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section web-page">
        <div className="container">
          <div className="web-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Weebly services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most Weebly stores need two of these, not all eight.</p>
          </div>
          <div className="web-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`web-compare-row${i % 2 === 1 ? " web-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft web-page">
        <div className="container">
          <div className="web-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Weebly agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them, Weebly included.</p>
          </div>
          <div className="web-why-grid">
            {whyUs.map((w, i) => (
              <article className="web-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section web-page">
        <div className="container">
          <div className="web-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Weebly results &amp; case studies</h2>
            <p className="lead">Three Weebly engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="web-case-grid">
            {cases.map((c) => (
              <article className="web-case-card" key={c.name}>
                <Image
                  className="web-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="web-case-sub">{c.sub}</p>
                <div>
                  <p className="web-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="web-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="web-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="web-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="web-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="web-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="web-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row web-case-btns">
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
      <section className="section web-page">
        <div className="container">
          <div className="web-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Weebly FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Weebly conversations, pricing and limits included. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section web-page final-cta-blue web-cta">
        <div className="container">
          <h2>Find out what your Weebly store is leaving on the table</h2>
          <p className="lead">Book a Weebly audit. We will review the store, Square sync, apps, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row web-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Weebly audit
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
