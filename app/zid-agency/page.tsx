import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Zid Agency | Saudi Arabia Store and POS Management",
  description: "Zid agency for Saudi retailers: Zid Pay, Zid Ship, ERP, POS and marketplace connectors run as one system. Audit your stock truth and payouts.",
  alternates: { canonical: "https://dazzlecommerce.com/zid-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/zid-agency/",
    siteName: "Dazzle Commerce",
    title: "Zid Agency | Saudi Arabia Store and POS Management",
    description: "Zid agency for Saudi retailers: Zid Pay, Zid Ship, ERP, POS and marketplace connectors run as one system. Audit your stock truth and payouts.",
    modifiedTime: "2026-12-15T23:14:13-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zid Agency | Saudi Arabia Store and POS Management",
    description: "Zid agency for Saudi retailers: Zid Pay, Zid Ship, ERP, POS and marketplace connectors run as one system. Audit your stock truth and payouts.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to start a Zid store in Saudi Arabia?",
    "a": "Pick a plan, complete business documentation, activate Zid Pay and Zid Ship, connect domain, tax and invoicing, then build Arabic catalogue data. How to open a store on Zid is quick; making payouts, stock and marketplaces agree is the craft."
  },
  {
    "q": "What are Zid seller fees and running costs?",
    "a": "Zid seller fees combine subscription by plan with Zid Pay transaction charges, BNPL agreements, apps, shipping and VAT on services. Published rates change, so verify the current card; we model delivered margin and payout timing together."
  },
  {
    "q": "Who can sell on Zid — what is the eligibility?",
    "a": "Saudi companies and eligible freelancers with commercial registration or freelance documents, bank details and tax setup for their activity. Regulated categories need licences, and marketplace connectors have their own approvals."
  },
  {
    "q": "Why choose Zid over Salla?",
    "a": "Zid Pay and Zid Ship under one roof, a strong API, POS and marketplace connectors suit retailers with branches or ERP needs. Salla may suit app-hungry brands better. We recommend from operations, not loyalty."
  },
  {
    "q": "What does Zid Ship actually solve?",
    "a": "Carrier rates, labels and tracking in one workflow instead of five portals. It does not abolish COD refusals or remote-area delays; zones and promises still need tuning by city."
  },
  {
    "q": "Can Zid connect ERP, POS and marketplaces?",
    "a": "Yes — API, webhooks and connectors are a genuine strength, including point-of-sale for physical branches. We scope stock truth carefully, because a bad sync sells the same abaya three times."
  },
  {
    "q": "How do VAT and ZATCA work on Zid?",
    "a": "Tax settings and e-invoicing depend on plan and your registration status. Configure with your accountant before launch and test invoices on real orders."
  },
  {
    "q": "When should we leave Zid?",
    "a": "When checkout control, international complexity or custom logic costs more than migration. We will say so, and move catalogue, customers and URLs cleanly if that day comes."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Zid Pay",
    "label": "Built-in Saudi gateway"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Zid Ship",
    "label": "Carriers in one place"
  },
  {
    "icon": "fa-solid fa-seedling",
    "value": "API",
    "label": "ERP and POS ready"
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "value": "Marketplaces",
    "label": "Connectors available"
  }
];

const heroChecks = [
  "Zid Pay, Zid Ship and marketplace connectors configured, tested and reconciled",
  "Arabic and English storefronts kept in step, not translated as an afterthought",
  "Reporting on revenue, contribution margin and repeat rate — payouts included"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Still on the free plan",
    "body": "Starter takes bank transfer and COD only, so the store looks open while mada and Apple Pay shoppers bounce at checkout."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "BNPL never activated",
    "body": "Tabby and Tamara left unconfigured, so higher baskets convert at half the rate they should."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Shipping left on defaults",
    "body": "Zid Ship rates, zones and COD settings never tuned, so delivery is slower and dearer than it needs to be."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Arabic that reads translated",
    "body": "An English store run through machine translation, with right-to-left layouts nobody checked on a real phone."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "A catalog that fights back",
    "body": "Products added one by one with inconsistent names and categories, so search, filters and marketplace feeds all misbehave."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplaces unconnected",
    "body": "Amazon.sa, Mazeed and other connectors available in Zid but never switched on, so one catalog sells in one place only."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible on Google",
    "body": "Default titles, thin Arabic category copy and no structured data, while competitors take the Arabic search demand."
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Ads without tracking",
    "body": "Snapchat, TikTok and Meta spend running on platform-reported numbers that never reconcile with Zid orders or payouts."
  },
  {
    "icon": "fa-solid fa-palette",
    "title": "A theme left on default",
    "body": "Stock sections and demo content still in place, so the store looks like every other Zid store in the category."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "VAT and invoicing gaps",
    "body": "Tax settings and ZATCA invoicing — which start on the Growth plan — set up late, then unpicked by the accountant."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong first orders from ads, no WhatsApp or email lifecycle behind them, so every order costs full price to win."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A freelancer for the theme, an ads buyer for Snapchat, nobody owning the number when sales dip."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string; img: string; alt: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Zid Operations Management",
    "href": "/ecommerce-management/",
    "body": "Orders, payouts, stock and connectors reconciled weekly for Saudi retailers.",
    "img": "/images/dub-channel-market.webp",
    "alt": "Warehouse worker organising marketplace stock on shelves"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Zid Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Google, Snapchat, TikTok and Meta tied to delivered orders, not platform-reported applause.",
    "img": "/images/dub-commerce-calendar.webp",
    "alt": "Shopping bags with sale tags during a peak retail period"
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Zid SEO",
    "href": "/ecommerce-seo/",
    "body": "Arabic categories and guides within Zid's real controls, English where expat demand exists.",
    "img": "/images/dub-insight-strategy.webp",
    "alt": "Performance charts shown on a tablet beside a laptop"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Paid Media",
    "href": "/ecommerce-ppc/",
    "body": "Feeds synced to stock so ads never sell what the branch just sold.",
    "img": "/images/dub-insight-payments.webp",
    "alt": "Shopper holding a payment card while buying on a phone"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Zid CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, Zid Pay checkout, BNPL and delivery estimates tested on phones.",
    "img": "/images/dub-journey-compare.webp",
    "alt": "Shopper comparing products on a laptop at a desk"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Retention and WhatsApp",
    "href": "/email-retention-marketing/",
    "body": "Branch and online customers in one lifecycle, Arabic first.",
    "img": "/images/dub-insight-retention.webp",
    "alt": "Customer opening a delivered order at home"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "API and Integration Work",
    "href": "/ecommerce-development/",
    "body": "ERP, POS, accounting and marketplace connectors scoped and tested.",
    "img": "/images/noon-tile-spec.webp",
    "alt": "A flat screen monitor in a design workspace"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Creative for Saudi Feeds",
    "href": "/ecommerce-creative-content/",
    "body": "Short video and product imagery for TikTok, Snapchat and the store.",
    "img": "/images/noon-tile-video.webp",
    "alt": "A camera set for a product shoot"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "One Stock Truth",
    "items": [
      "Store, branches and marketplaces synced",
      "Variants and barcodes standardised",
      "Connector errors cleared daily",
      "Bundles that respect real inventory"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Money and Settings",
    "items": [
      "Zid Pay payouts reconciled to orders",
      "VAT, ZATCA and refunds maintained",
      "Promotions with owners and end dates"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Zid Ship Logistics",
    "items": [
      "Carrier zones tuned by city and weight",
      "COD rules by refusal history",
      "Peak cut-offs published in Arabic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "items": [
      "Delivered margin after gateway and shipping",
      "Channel profit: store, branch, marketplace",
      "Payout timing in cash-flow view"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string };

const lanes: Lane[] = [
  {
    "labels": [
      "Google",
      "Snapchat",
      "TikTok",
      "Marketplaces"
    ],
    "title": "Demand",
    "body": "Search and social for the brand, connectors for reach — with stock sync stopping channels colliding."
  },
  {
    "labels": [
      "Product truth",
      "Zid Pay",
      "BNPL"
    ],
    "title": "Conversion",
    "body": "Arabic pages, mada and Apple Pay through Zid Pay, instalments where baskets justify them."
  },
  {
    "labels": [
      "WhatsApp",
      "Branches",
      "Loyalty"
    ],
    "title": "Repeat Trade",
    "body": "Online and in-store customers recognised as one person, invited back in Arabic."
  }
];

const buildItemsA = [
  "Plan and documents matched to branches and turnover",
  "Theme and RTL layout checked on phones",
  "Catalogue rebuilt with barcodes and variants",
  "Migration from Salla, Shopify or spreadsheet chaos",
  "Marketplace connectors chosen by margin, not logos"
];

const buildItemsB = [
  "Zid Pay activation and payout testing",
  "Tabby and Tamara under their agreements",
  "Zid Ship zones, COD and returns configured",
  "ERP, POS and accounting integrations",
  "Tracking reconciled to delivered orders"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Finding Products",
    "items": [
      "Arabic navigation and search",
      "Filters that match stock",
      "Marketplace listings consistent with store"
    ]
  },
  {
    "title": "Deciding",
    "items": [
      "Instalments and delivery early",
      "Branch pickup where real",
      "Reviews and size guidance"
    ]
  },
  {
    "title": "Cart on Mobile",
    "items": [
      "Fast RTL drawer",
      "Thresholds without tricks",
      "WhatsApp help at the right moment"
    ]
  },
  {
    "title": "Paying",
    "items": [
      "mada and Apple Pay prominent",
      "COD priced by refusal risk",
      "Payout and refund status clear"
    ]
  }
];

const stackCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Channels",
    "items": [
      "Marketplace connectors",
      "Social shops",
      "Branch POS"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Data",
    "items": [
      "GA4 and ad events",
      "Channel margin dashboards",
      "Customer surveys"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Logistics",
    "items": [
      "Zid Ship carriers",
      "Warehouse and 3PL",
      "Returns tracking"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Care",
    "items": [
      "Arabic support inbox",
      "Search and recommendations",
      "Loyalty and referrals"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Systems",
    "items": [
      "ERP and inventory",
      "Accounting and ZATCA",
      "API webhooks monitored"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Systems Audit",
    "body": "Store, Zid Pay, shipping, ERP, branches and connectors together."
  },
  {
    "num": "02",
    "title": "Cash Leak Ranking",
    "body": "Refusals, sync errors and gateway costs in riyals."
  },
  {
    "num": "03",
    "title": "Channel Plan",
    "body": "Store, marketplaces and branches given distinct jobs."
  },
  {
    "num": "04",
    "title": "Integrate and Fix",
    "body": "Stock truth first, then pages and campaigns."
  },
  {
    "num": "05",
    "title": "Measure Payouts",
    "body": "Delivered margin and cash timing monthly."
  },
  {
    "num": "06",
    "title": "Scale or Migrate",
    "body": "More channels here, or a clean step up when limits cost money."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Unify branches and online",
    "fit": "POS, stock and customers in one system."
  },
  {
    "goal": "Fix payout confusion",
    "fit": "Zid Pay reconciled order by order."
  },
  {
    "goal": "Sell on marketplaces safely",
    "fit": "Connectors with stock discipline."
  },
  {
    "goal": "Cut COD losses",
    "fit": "Zones, confirmation and prepaid incentives."
  },
  {
    "goal": "Connect the ERP",
    "fit": "API scope, testing and error routines."
  },
  {
    "goal": "Prepare White Friday",
    "fit": "Stock, carriers and creative ahead."
  },
  {
    "goal": "Know channel profit",
    "fit": "Store versus marketplace versus branch."
  },
  {
    "goal": "Decide Zid or Salla",
    "fit": "Operations compared, not brochures."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Systems Thinkers",
    "items": []
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Payout Literacy",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Stock-Truth Obsession",
    "items": []
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Arabic Retail Fluency",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Connector Discipline",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Cash-Flow Reporting",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Branch and Online Together",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Exit Honesty",
    "items": []
  }
];

const whyUsBodies = [
  "ERP, POS and store argued as one operation, because they are.",
  "Gateway fees and payout timing belong in marketing decisions.",
  "A sync error is a refund with extra steps; we hunt them daily.",
  "Copy, RTL and Saudi buying habits planned in from the start.",
  "Marketplaces added for margin, never for logo collections.",
  "Delivered riyals and when they land, reported plainly.",
  "Your branch customer and online customer are one person.",
  "If Zid becomes the ceiling, we will name the day."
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
    "name": "Illustrative: Riyadh retailer with branches",
    "sub": "Zid — store, POS and marketplaces",
    "img": "/images/dub-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "challenge": "Stock sold twice across branch and website, payouts unreconciled, connectors switched off in fear.",
    "services": "API integration, operations and channel pricing.",
    "strategy": "One stock truth before any new channel.",
    "execution": "Barcodes, ERP sync, Zid Pay reconciliation and connector rules.",
    "result": "Illustrative direction: fewer cancellations and calmer peaks, not a promised percentage.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Cancellations"
      },
      {
        "value": "One",
        "label": "Stock truth"
      },
      {
        "value": "Clearer",
        "label": "Payouts"
      }
    ]
  },
  {
    "name": "Illustrative: Dammam home-goods brand",
    "sub": "Zid — furniture and decor",
    "img": "/images/dub-ind-electronics.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "challenge": "High baskets, weak trust, BNPL hidden and delivery estimates invented at checkout.",
    "services": "CRO, Zid Ship tuning and Arabic content.",
    "strategy": "Make the expensive purchase feel safe.",
    "execution": "Instalments early, zones by city, WhatsApp confirmation for large orders.",
    "result": "Illustrative direction: steadier high-basket conversion and fewer refusals.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Big baskets"
      },
      {
        "value": "Honest",
        "label": "Delivery"
      },
      {
        "value": "Fewer",
        "label": "Refusals"
      }
    ]
  },
  {
    "name": "Illustrative: Jeddah beauty seller",
    "sub": "Zid — skincare and gifting",
    "img": "/images/dub-ind-jewelry.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "challenge": "Marketplace sales growing while the store and list stood still.",
    "services": "Channel strategy, retention and creative.",
    "strategy": "Let connectors introduce, let the store keep.",
    "execution": "Exclusive bundles at home, Arabic lifecycle flows, gift calendar.",
    "result": "Illustrative direction: more owned repeat trade beside marketplace reach.",
    "metrics": [
      {
        "value": "Owned",
        "label": "Repeat buyers"
      },
      {
        "value": "Balanced",
        "label": "Channels"
      },
      {
        "value": "Planned",
        "label": "Gifting"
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
    <div className="zid-card-head">
      <span className="zid-tile zid-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function ZidAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero zid-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-chart-simple">Zid Agency</Pill>
              <h1>A Zid Agency That Treats Payments, Shipping and Sales as One Job</h1>
              <p className="lead">Management, marketing, development and creative for Zid stores — from a team that configures Zid Pay and Zid Ship properly, writes Arabic that sells, and reports on the riyals that actually land in your account.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row zid-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  Zid audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="zid-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-journey-discover.webp"
                  alt="Shopper holding a smartphone while browsing online"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="zid-hero-stats">
                {heroStats.map((s) => (
                  <div className="zid-hero-stat" key={s.label}>
                    <span className="zid-hero-stat-icon">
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
      <section className="section zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Zid challenges we solve</h2>
            <p className="lead">Zid gives Saudi retailers payments, shipping, POS and connectors in one place. The failures we see are sync errors, unreconciled payouts, COD refusals and Arabic pages that never earned trust.</p>
          </div>
          <div className="zid-prob-grid">
            {problems.map((p) => (
              <article className="zid-prob-card" key={p.title}>
                <span className="zid-tile zid-tile-orange zid-tile-lg">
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
      <section className="section section-soft zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Zid services</h2>
            <p className="lead">Eight services built around Zid Pay, Zid Ship, API and branches — systems work, not just storefront work.</p>
          </div>
          <div className="zid-services-grid">
            {services.map((s) => (
              <article className="zid-service-card" key={s.num}>
                <div className="zid-service-img">
                  <Image src={s.img} alt={s.alt} width={960} height={640} />
                </div>
                <p className="zid-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="zid-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Zid audit</Link> covers all eight plus your plan,
            payments and shipping setup. Package detail is on the{" "}
            <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Zid store management</h2>
            <p className="lead">Orders, stock, payouts and connector errors, handled weekly before they become refunds.</p>
          </div>
          <div className="zid-ops-grid">
            {opsCards.map((c) => (
              <article className="zid-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zid-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to
            how Saudi shoppers actually pay, ship and return. Selling on marketplaces too? We run noon and Amazon.sa alongside Zid — see our marketplace pages via the platforms menu.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Zid marketing &amp; growth</h2>
            <p className="lead">Demand, conversion and repeat trade across store, marketplaces and physical branches, measured as one business.</p>
          </div>
          <div className="zid-lanes-grid">
            {lanes.map((lane) => (
              <article className="zid-lane-card" key={lane.title}>
                <div className="zid-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="zid-lane-label-item">
                      <h4 className="zid-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right zid-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down zid-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="zid-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Zid development &amp; technology</h2>
            <p className="lead">The build is integration: ERP, POS, accounting, carriers and connectors, tested with real orders.</p>
          </div>
          <p className="zid-build-intro">How to start a Zid store well means stock truth before channels. Zid seller fees are predictable; selling one item three times is not.</p>
          <div className="zid-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="zid-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section zid-page zid-navy">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Zid CRO &amp; customer experience</h2>
            <p className="lead">We test product truth, BNPL placement and delivery estimates before touching the theme.</p>
          </div>
          <div className="zid-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="zid-journey-item">
                <h4 className="zid-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right zid-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zid-conv-grid">
            {conversionCards.map((c) => (
              <article className="zid-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list zid-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="zid-closing zid-closing-navy">Zid Pay removes gateway friction. The pages and promises before it decide whether anyone reaches payment.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Zid apps &amp; integrations</h2>
            <p className="lead">Connectors and apps earn their place by margin and reliability, monitored like staff.</p>
          </div>
          <div className="zid-stack-grid">
            {stackCards.map((c) => (
              <article className="zid-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zid-closing">Each engagement starts with sync, payout and settings audits — quiet fixes, immediate cash.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Zid growth process</h2>
            <p className="lead">Six stages, systems first, because marketing on broken stock is paid cancellation.</p>
          </div>
          <div className="zid-steps-grid">
            {steps.map((s) => (
              <article className="zid-step-card" key={s.num}>
                <p className="zid-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="zid-closing">The constraint is often ERP or COD, not creative. We audit the whole chain.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Zid services by business goal</h2>
            <p className="lead">Branches, payouts, marketplaces or peak — pick the operational constraint.</p>
          </div>
          <div className="zid-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`zid-compare-row${i % 2 === 1 ? " zid-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Zid agency</h2>
            <p className="lead">Eight claims, testable in your first payout cycle.</p>
          </div>
          <div className="zid-why-grid">
            {whyUs.map((w, i) => (
              <article className="zid-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Zid results &amp; case studies</h2>
            <p className="lead">Three illustrative Saudi patterns, directional only. Full write-ups on the case studies page.</p>
          </div>
          <div className="zid-case-grid">
            {cases.map((c) => (
              <article className="zid-case-card" key={c.name}>
                <div className="zid-case-img">
                  <Image src={c.img} alt={c.alt} width={960} height={640} />
                </div>
                <h3>{c.name}</h3>
                <p className="zid-case-sub">{c.sub}</p>
                <div>
                  <p className="zid-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="zid-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="zid-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="zid-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="zid-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="zid-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="zid-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row zid-case-btns">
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
      <section className="section zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Zid FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Zid conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section zid-page final-cta-blue zid-cta">
        <div className="container">
          <h2>Find out what your Zid store is leaving on the table</h2>
          <p className="lead">Book a Zid audit. We will check Zid Pay payouts, Zid Ship zones, stock sync, ERP and POS links, Arabic pages and channel margin, and name the two fixes first — whether or not you hire us.</p>
          <div className="btn-row zid-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Zid
              audit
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
