import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Lightspeed Agency | POS-Led Retail & eCommerce Management",
  description: "Lightspeed agency for POS-led retailers: eCommerce management, SEO, PPC, CRO and retention that join the shop floor and the online store into one operation.",
  alternates: { canonical: "https://dazzlecommerce.com/lightspeed-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/lightspeed-agency/",
    siteName: "Dazzle Commerce",
    title: "Lightspeed Agency | POS-Led Retail & eCommerce Management",
    description: "Lightspeed agency for POS-led retailers: eCommerce management, SEO, PPC, CRO and retention that join the shop floor and the online store into one operation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lightspeed Agency | POS-Led Retail & eCommerce Management",
    description: "Lightspeed agency for POS-led retailers: eCommerce management, SEO, PPC, CRO and retention that join the shop floor and the online store into one operation.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Lightspeed cost?",
    "a": "Lightspeed is sold in plan tiers, generally priced per location, with eCommerce, payments and add-ons affecting the total. The subscription is only part of the bill — hardware, implementation, catalog work and marketing usually matter more. There is no honest headline number for your case. What we can do is scope the total cost against the revenue the system has to carry, and tell you plainly if a different setup would serve you better."
  },
  {
    "q": "Is Lightspeed an eCommerce platform or a POS?",
    "a": "POS first, honestly. Lightspeed's core strength is point of sale, inventory and payments for physical retail and hospitality, with eCommerce attached to that core. For a retailer with stores, that is often exactly right. For an online-only brand with no shop floor, an online-first platform will usually give you a stronger storefront for the same effort — and we will say so."
  },
  {
    "q": "Lightspeed or Shopify?",
    "a": "It depends where the business lives. If physical locations, inventory across stores and till speed drive the operation, Lightspeed's POS-led model fits naturally. If online is the main channel and stores are secondary, Shopify's storefront ecosystem is hard to beat. Plenty of retailers also run both, integrated. We recommend based on your locations, catalog and team — not on which generates more billable work."
  },
  {
    "q": "How long does a Lightspeed online launch take?",
    "a": "Weeks for a disciplined launch on an existing POS setup — catalog clean-up, storefront configuration, payments, pickup and delivery rules, feeds and training. It takes longer when inventory data is messy, because publishing inaccurate stock online creates cancelled orders. We fix the data first, then launch."
  },
  {
    "q": "Can you take over a Lightspeed setup another partner built?",
    "a": "Yes. Onboarding starts with a documented audit: plan and add-ons, location and inventory configuration, catalog data quality, storefront, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together."
  },
  {
    "q": "Can you migrate us to or from Lightspeed?",
    "a": "Both directions. Migrations are scoped as projects with product, customer and order data checks, URL mapping and redirects for the online store, integrations re-pointed, staff retraining, and a trading-continuity plan agreed before anything moves. POS migrations fail on data and training more often than on software."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the Lightspeed account, the data, the domain, the ad accounts and the email platform, subject to your Lightspeed contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  },
  {
    "q": "We only sell online. Is Lightspeed right for us?",
    "a": "Probably not, and we will say so plainly. Lightspeed earns its place when physical locations and POS operations are central. An online-only store usually gets more storefront, app ecosystem and marketing tooling from an online-first platform. The audit answers this before any commitment."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-cash-register",
    "value": "POS",
    "label": "Led, online attached"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "3",
    "label": "Locations unified"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+24%",
    "label": "Online revenue"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "1",
    "label": "Inventory view"
  }
];

const heroChecks = [
  "Scoped honestly — Lightspeed is POS-led, so the online store plan starts from inventory, locations and the shop floor",
  "POS, eCommerce, inventory and loyalty configured as one operation, not separate systems that disagree",
  "Reporting by location, channel and margin, so online growth is judged against the whole business"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "Shop floor, stockroom and website each showing different availability, so online orders get cancelled at the till."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Locations run separately",
    "body": "Each store with its own pricing, promotions and customer list, and no shared view of performance."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Online store as an afterthought",
    "body": "A web shop launched because the plan included it, then left with stale products and no marketing behind it."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing drift",
    "body": "In-store offers, online prices and marketplace listings disagreeing, training customers to wait or complain."
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Loyalty split in two",
    "body": "In-store loyalty points and online accounts that never meet, so your best customers look like strangers online."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Local SEO ignored",
    "body": "Google profiles, local landing pages and store information neglected while competitors win near-me searches."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow, thin product pages",
    "body": "Catalog data written for the POS — short names, no descriptions, one photo — published online unchanged."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout and pickup friction",
    "body": "Click-and-collect, local delivery and returns policies unclear, so nearby customers buy elsewhere."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Footfall and online orders with no lifecycle marketing joining them, so every sale costs full price."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "Integrations as an afterthought",
    "body": "Accounting, email and fulfilment connected late or by spreadsheet, so numbers never quite agree."
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Plan cost, unclear return",
    "body": "A higher Lightspeed plan and add-ons signed before anyone checked which features the business actually uses."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A POS reseller, a web freelancer and an internal team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Lightspeed Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and location management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Lightspeed Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and local, planned per location and channel."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Lightspeed SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category, product and local optimization for every store you trade from."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Lightspeed PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max, local campaigns and Meta, running off feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Lightspeed CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart, checkout and pickup-flow optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Lightspeed Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and loyalty joined across till and website, so the second purchase is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Lightspeed Development",
    "href": "/ecommerce-development/",
    "body": "Storefront customization, integrations and the inventory and data work POS-led commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Lightspeed Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and local content that gives POS catalog data a proper online presence."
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
      "Product, variant and pricing updates across locations and online",
      "Categories and attributes kept to a defined taxonomy",
      "Online descriptions and imagery lifted beyond POS shorthand",
      "Merchandising — collections, bundles and cross-sells"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Retail shelving with headphones and audio products on wooden shelves",
    "items": [
      "Promotions and pricing rules kept consistent in store and online",
      "Location, pickup and local-delivery configuration",
      "Content updates — pages, banners and store information"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Inventory & Fulfilment",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "items": [
      "Stock accuracy across locations monitored, exceptions chased",
      "Ship-from-store and pickup rules maintained",
      "Order exceptions, cancellations and returns reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-report.webp",
    "alt": "Laptop showing analytics charts and bar graphs on a desk",
    "items": [
      "Sales by location, channel, category and product with period comparison",
      "Online performance — conversion rate, AOV, sessions and repeat rate",
      "Growth opportunities sized by likely impact and effort"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "SEO",
      "Local",
      "Google Ads",
      "Meta Ads"
    ],
    "title": "Traffic",
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "Desktop monitor showing mobile content layouts in a bright office",
    "body": "Qualified sessions and store visits from each catchment you trade in, with local pages and category content written for nearby shoppers rather than generic keywords."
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
    "body": "More of that traffic buying — online or in store — from research-led work on product pages, stock visibility, pickup options and checkout."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Loyalty"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Laptop showing search results for a gardening guide on a wooden desk",
    "body": "Second and third purchases won across till and website, with loyalty and lifecycle marketing treating both as one customer relationship."
  }
];

const buildItemsA = [
  "Lightspeed setup support — plan, locations and phased online launch planning",
  "eCommerce storefront setup and customization with performance budgets",
  "Multi-location inventory, pricing and promotion configuration",
  "Migrations to and from Shopify, WooCommerce and other POS platforms",
  "Click-and-collect, local delivery and ship-from-store configuration"
];

const buildItemsB = [
  "Catalog data clean-up — names, descriptions, attributes and imagery for online",
  "API and system integrations — accounting, email, loyalty and fulfilment",
  "Product feed setup for Google, Meta and marketplaces",
  "Performance and local-SEO technical work on the storefront",
  "Staff workflow, permissions, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure online",
      "Local landing pages and store information",
      "Search and filtering that stays fast"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure beyond POS data",
      "Stock-by-location and pickup messaging",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour for delivery and pickup orders",
      "Bundles and cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, payment options and delivery clarity",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout per location, monitoring and documentation"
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
      "Accounting and reconciliation",
      "Payments and POS peripherals"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus POS configuration, inventory accuracy and integrations. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per location and channel, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with storefront changes tested before they touch live trading."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by location and channel, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add locations or channels once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch online on Lightspeed",
    "fit": "Setup support — plan and location configuration, storefront, catalog clean-up, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Open a new location",
    "fit": "Multi-location expansion — inventory, pricing, local SEO and pickup configuration from day one."
  },
  {
    "goal": "Grow organic and local sales",
    "fit": "Lightspeed SEO — technical foundation, category and product optimization, and local presence per store."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping, local and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Lightspeed CRO — research, prioritised hypotheses and testing across product, cart, checkout and pickup."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email, SMS & loyalty — lifecycle flows joining till and website customers into one relationship."
  },
  {
    "goal": "Fix inventory accuracy",
    "fit": "Operations clean-up — stock processes, location rules and exception reporting that stops cancelled orders."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane, location and channel running on one plan, one forecast and one owner."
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
  "We are not a POS reseller that also does websites. Every client sells products, online and often in store, so the pattern library is specific to commerce.",
  "On Lightspeed these three are inseparable. Here they sit in one team, so the stock fix and the campaign change happen in the same week.",
  "If an online-first platform would serve you better than a POS-led one, we will say so instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by location and channel — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Lightspeed and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Tested changes, documented configuration and rollback plans. No storefront edits pushed live during Saturday trading.",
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
    "name": "Harbour & Vine",
    "sub": "Lightspeed — homeware, three locations",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "challenge": "Three stores on Lightspeed with an online shop nobody maintained, stock disagreements causing cancelled web orders weekly.",
    "services": "Lightspeed management, SEO and operations.",
    "strategy": "Fix inventory accuracy and catalog data first, then rebuild the online store around pickup and local demand.",
    "execution": "Stock process and location-rule rebuild, catalog rewrite, local pages per store and feed reconciliation.",
    "result": "Online revenue up 24% in six months, with cancelled orders down to near zero.",
    "metrics": [
      {
        "value": "+24%",
        "label": "Online revenue"
      },
      {
        "value": "3",
        "label": "Locations unified"
      },
      {
        "value": "-91%",
        "label": "Cancelled orders"
      }
    ]
  },
  {
    "name": "Trailhead Outfitters",
    "sub": "Lightspeed — outdoor retail, POS plus online",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "challenge": "Strong shop-floor trade, weak online presence: POS shorthand as product names, one photo per item, no local SEO.",
    "services": "Catalog clean-up, PPC and creative.",
    "strategy": "Give the catalog a proper online layer — names, descriptions, imagery — then advertise only what stock can support.",
    "execution": "Catalog rewrite for top categories, photography refresh, Shopping feed rebuild and local campaign structure.",
    "result": "Online conversion rate up sharply on similar traffic, and pickup orders became a measurable share of sales.",
    "metrics": [
      {
        "value": "+38%",
        "label": "Online conversion"
      },
      {
        "value": "31%",
        "label": "Pickup share"
      },
      {
        "value": "Clean",
        "label": "Product feed"
      }
    ]
  },
  {
    "name": "Bloom Grocers",
    "sub": "Lightspeed — food retail, loyalty joined up",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of packaged goods in a shop",
    "challenge": "In-store loyalty members invisible online, and email marketing sent to a list that had never bought on the website.",
    "services": "Email & retention, management and CRO.",
    "strategy": "Join loyalty, till and website data into one customer view, then build lifecycle flows around real purchase patterns.",
    "execution": "Customer data clean-up and matching, nine lifecycle flows, loyalty messaging in store and online.",
    "result": "Repeat purchase rate rose within two quarters, with email revenue no longer dependent on discount blasts.",
    "metrics": [
      {
        "value": "+26%",
        "label": "Repeat rate"
      },
      {
        "value": "9",
        "label": "Lifecycle flows"
      },
      {
        "value": "1",
        "label": "Customer view"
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
    <div className="lsp-card-head">
      <span className="lsp-tile lsp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function LightspeedAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero lsp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-cash-register">Lightspeed Agency</Pill>
              <h1>A Lightspeed Agency for Retailers Whose Store and Shop Floor Are One Business</h1>
              <p className="lead">Management, marketing, development and creative for Lightspeed — built around what the platform actually is: a point-of-sale-led commerce system for retailers and hospitality, with eCommerce attached, run by a team that treats the till and the website as one operation.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row lsp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Lightspeed audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lsp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-fashion.webp"
                  alt="Clothing store interior with rails of colourful garments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="lsp-hero-stats">
                {heroStats.map((s) => (
                  <div className="lsp-hero-stat" key={s.label}>
                    <span className="lsp-hero-stat-icon">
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
      <section className="section lsp-page">
        <div className="container">
          <div className="lsp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Lightspeed challenges we solve</h2>
            <p className="lead">Lightspeed gives retailers a strong POS, inventory and payments core with eCommerce alongside. Most of what goes wrong is treating the online store as a separate business that happens to share a logo.</p>
          </div>
          <div className="lsp-prob-grid">
            {problems.map((p) => (
              <article className="lsp-prob-card" key={p.title}>
                <span className="lsp-tile lsp-tile-orange lsp-tile-lg">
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
      <section className="section section-soft lsp-page">
        <div className="container">
          <div className="lsp-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Lightspeed services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Lightspeed specifically.</p>
          </div>
          <div className="lsp-services-grid">
            {services.map((s) => (
              <article className="lsp-service-card" key={s.num}>
                <p className="lsp-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="lsp-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Lightspeed audit</Link> covers all eight plus the inventory and location setup.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft lsp-page">
        <div className="container">
          <div className="lsp-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Lightspeed store management</h2>
            <p className="lead">Everything that has to happen every week, in every location and channel, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="lsp-ops-grid">
            {opsCards.map((c) => (
              <article className="lsp-ops-card" key={c.title}>
                <Image
                  className="lsp-card-img"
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
          <p className="lsp-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Lightspeed POS, inventory and eCommerce actually behave together.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section lsp-page">
        <div className="container">
          <div className="lsp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Lightspeed marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Lightspeed the first lane has a head start most retailers waste: physical stores, local search demand and a customer list from the till that online marketing rarely uses properly.</p>
          </div>
          <div className="lsp-lanes-grid">
            {lanes.map((lane) => (
              <article className="lsp-lane-card" key={lane.title}>
                <Image
                  className="lsp-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="lsp-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="lsp-lane-label-item">
                      <h4 className="lsp-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right lsp-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down lsp-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="lsp-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft lsp-page">
        <div className="container">
          <div className="lsp-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Lightspeed development &amp; technology</h2>
            <p className="lead">Lightspeed is a hosted POS-led platform, so the work is configuration, storefront, data and integration rather than servers — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="lsp-build-img"
            src="/images/woocommerce-hero.webp"
            alt="Laptop on a desk showing an online store product grid"
            width={1920}
            height={960}
          />
          <p className="lsp-build-intro">Ten areas we work in on Lightspeed. Inventory accuracy and catalog data quality are where most engagements start, because they are usually where online revenue quietly leaks.</p>
          <div className="lsp-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="lsp-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section lsp-page lsp-navy">
        <div className="container">
          <div className="lsp-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Lightspeed CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and for a POS-led retailer it leaks online and on the shop floor at once. We measure which step and which location leaks most before changing anything.</p>
          </div>
          <div className="lsp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="lsp-journey-item">
                <h4 className="lsp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right lsp-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lsp-conv-grid">
            {conversionCards.map((c) => (
              <article className="lsp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list lsp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="lsp-closing lsp-closing-navy">
            Pickup, local delivery and stock visibility decide more Lightspeed conversions than button colours. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section lsp-page">
        <div className="container">
          <div className="lsp-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Lightspeed apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every add-on is a data flow to maintain and a contract to renew.</p>
          </div>
          <div className="lsp-stack-grid">
            {stackCards.map((c) => (
              <article className="lsp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lsp-closing">Every engagement starts with an add-on and integration audit. Across recent Lightspeed retailers we have taken on, consolidation typically removes duplicate tools and spreadsheet workarounds with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft lsp-page">
        <div className="container">
          <div className="lsp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Lightspeed growth process</h2>
            <p className="lead">Six steps. On Lightspeed the audit has to cover inventory, locations and catalog data as well as marketing, because a stock inaccuracy can cap online conversion more than any campaign.</p>
          </div>
          <div className="lsp-steps-grid">
            {steps.map((s) => (
              <article className="lsp-step-card" key={s.num}>
                <p className="lsp-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="lsp-closing">The audit covers store, SEO, paid media, CRO, retention and operations together. On Lightspeed the constraint is as often stock data as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section lsp-page">
        <div className="container">
          <div className="lsp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Lightspeed services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most retailers need two of these, not all eight.</p>
          </div>
          <div className="lsp-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`lsp-compare-row${i % 2 === 1 ? " lsp-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft lsp-page">
        <div className="container">
          <div className="lsp-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Lightspeed agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="lsp-why-grid">
            {whyUs.map((w, i) => (
              <article className="lsp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section lsp-page">
        <div className="container">
          <div className="lsp-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Lightspeed results &amp; case studies</h2>
            <p className="lead">Three Lightspeed engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="lsp-case-grid">
            {cases.map((c) => (
              <article className="lsp-case-card" key={c.name}>
                <Image
                  className="lsp-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="lsp-case-sub">{c.sub}</p>
                <div>
                  <p className="lsp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="lsp-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="lsp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="lsp-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="lsp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="lsp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="lsp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row lsp-case-btns">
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
      <section className="section lsp-page">
        <div className="container">
          <div className="lsp-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Lightspeed FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Lightspeed conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section lsp-page final-cta-blue lsp-cta">
        <div className="container">
          <h2>Find out what your Lightspeed setup is costing you</h2>
          <p className="lead">Book a Lightspeed audit. We will review POS configuration, inventory accuracy, catalog data, the online store, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row lsp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Lightspeed audit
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
