import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Jimdo Agency | Jimdo Store Management, SEO & Growth",
  description: "Jimdo agency for Jimdo online stores: management, SEO, PPC, CRO and retention, with honest advice on builder limits, legal texts, plans and migration.",
  alternates: { canonical: "https://dazzlecommerce.com/jimdo-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/jimdo-agency/",
    siteName: "Dazzle Commerce",
    title: "Jimdo Agency | Jimdo Store Management, SEO & Growth",
    description: "Jimdo agency for Jimdo online stores: management, SEO, PPC, CRO and retention, with honest advice on builder limits, legal texts, plans and migration.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jimdo Agency | Jimdo Store Management, SEO & Growth",
    description: "Jimdo agency for Jimdo online stores: management, SEO, PPC, CRO and retention, with honest advice on builder limits, legal texts, plans and migration.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Jimdo cost?",
    "a": "Jimdo plans are generally low-cost monthly subscriptions covering hosting, domain options and store features depending on tier, with payment processing charged by your payment provider. Pricing and plan contents change over time, so check the current plan page before committing. The honest total also includes photography, apps or tools and marketing — usually more than the subscription."
  },
  {
    "q": "Is Jimdo good for a serious online store?",
    "a": "For a small catalog and a business that wants website, store, domain and email in one place, yes. For large catalogs, complex variants, advanced promotions, deep integrations or multi-market selling, it will frustrate you. We will tell you plainly which side of that line you are on, including when the answer is to migrate."
  },
  {
    "q": "Jimdo or Wix or Shopify?",
    "a": "Jimdo wins on guided simplicity and its small-business tooling, including legal-text generation in supported markets. Wix offers broader design freedom. Shopify is the stronger pure commerce platform. The right choice turns on catalog complexity and growth plans, not on the demo."
  },
  {
    "q": "Can you migrate us to or from Jimdo?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects, product and customer data checks, and a rankings-protection plan agreed before anything moves. Export limits on builder platforms are real, so we audit what can move before promising timelines."
  },
  {
    "q": "What can you actually customize on Jimdo?",
    "a": "Design, structure, content and settings inside the builder, plus supported integrations — not deep checkout or platform behaviour. That boundary keeps small stores maintainable. We work within it creatively and flag early when a request needs a different platform."
  },
  {
    "q": "Does Jimdo handle legal texts and compliance?",
    "a": "Jimdo offers legal-text generation tools in supported markets, which is a real help for small businesses — but generated texts still need review when your products, markets or policies change, and they are not a substitute for legal advice. We keep them current as part of store management."
  },
  {
    "q": "How long does a Jimdo build or rebuild take?",
    "a": "Typically weeks, not months, for a small catalog — design, products, payments, shipping, tax, legal pages and launch checks. Photography and copy are usually the long pole, not the platform."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, the data, the domain and the ad accounts, subject to your Jimdo plan contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-layer-group",
    "value": "All-in-one",
    "label": "Site, store & domain"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Legal",
    "label": "Texts & compliance tools"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+26%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.2s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Plan and store setup scoped honestly — what Jimdo can and cannot do for your catalog, stated before you spend",
  "Products, shipping, payment and legal pages kept current instead of set once and forgotten",
  "Reporting by channel and margin, so a small store's marketing budget goes where it returns"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Wrong plan, wasted budget",
    "body": "A plan bought for the domain or email, while store features the business needs sit on another tier."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Legal pages out of date",
    "body": "Imprint, privacy, terms and withdrawal texts generated once, then ignored as the business changed."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalogue of placeholders",
    "body": "Products added quickly with stock photos, thin descriptions and options that confuse buyers."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible locally",
    "body": "No local search setup, thin page copy and titles that say nothing a customer would type."
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Mobile menus that fight back",
    "body": "A design checked only on desktop, while most visitors arrive on a phone."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Shipping guessed once",
    "body": "Delivery zones and rates set at launch, quietly losing money on every heavier parcel."
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Payment options too narrow",
    "body": "Only one way to pay, in markets where buyers expect invoice, wallet or local methods."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "One language, wider ambitions",
    "body": "Selling across borders from a single-language store with local tax and delivery ignored."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout drop-off",
    "body": "Surprise costs and unclear delivery times leaking orders at the final step."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "No repeat-purchase engine",
    "body": "Orders fulfilled, then silence — no email capture, flows or reason to return."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Design drift",
    "body": "Pages edited by several hands until the site no longer looks like one business."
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
    "title": "Jimdo Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and content management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Jimdo Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and content, sized to a small-business budget."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Jimdo SEO",
    "href": "/ecommerce-seo/",
    "body": "Local and organic search basics, category and product optimization within what the Jimdo editor allows."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Jimdo PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off a product feed that is actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Jimdo CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, navigation, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Jimdo Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle email and automation so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Jimdo Development",
    "href": "/ecommerce-development/",
    "body": "Design and structure work inside the builder, integrations where supported, and honest advice on custom-code limits."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Jimdo Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product photography direction, campaign pages and copy that makes a builder site sound like your business."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working on a piece at a workbench",
    "items": [
      "Product, variant and price updates kept accurate",
      "Categories structured the way customers shop, not the way stock arrives",
      "Photos, descriptions and options checked for quality"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "items": [
      "Shipping zones, tax settings and payment methods reviewed",
      "Discounts and sale pricing managed deliberately",
      "Legal texts, pages and navigation kept current"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "items": [
      "Orders and payment status monitored daily",
      "Delivery promises and returns instructions kept accurate",
      "Customer messages answered to a documented standard"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-report.webp",
    "alt": "Laptop showing analytics charts and bar graphs on a desk",
    "items": [
      "Sales by channel and product with period comparison",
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
    "img": "/images/ecommerce-seo-hero.webp",
    "alt": "Search analytics charts on a laptop screen",
    "body": "Qualified local and niche sessions, with service and category content that gives a small catalog more ways to be found."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-web-design-product-template.webp",
    "alt": "Laptop showing a canvas backpack product page beside a notebook",
    "body": "More of that traffic buying, from clearer product pages, honest delivery messaging and a checkout with no surprises."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/email-retention-marketing-hero.webp",
    "alt": "Phone showing unread email notifications",
    "body": "Second orders won with flows and campaigns built on your customer list, without paying for the click again."
  }
];

const buildItemsA = [
  "Jimdo plan review — store features, domain and email weighed against your actual needs",
  "Design and page structure rebuilt inside the editor, checked on real phones",
  "Store setup — products, variants, shipping zones, tax and payment methods",
  "Legal texts, imprint and policy pages generated and then kept current",
  "Migration planning to Shopify or WooCommerce when the builder ceiling is genuinely reached"
];

const buildItemsB = [
  "Booking, contact and enquiry forms configured to actually reach your inbox",
  "Product feed setup for Google Shopping and Meta catalogs",
  "Page-speed basics — image compression and page tidy-up",
  "Multilingual structure assessed honestly against your markets",
  "Analytics, Search Console and tracking verified end to end"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation a first-time visitor can follow without thinking",
      "Featured products and categories that surface bestsellers",
      "Category copy that helps shoppers and search engines"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure, photos and option order",
      "Stock and delivery messaging up front",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile menus, tap targets and readable type sizes",
      "Cart totals that show shipping early, not at the last step",
      "Cross-sells that do not interrupt a small basket"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Payment options matched to how your market actually pays",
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
      "Email platforms and newsletters",
      "Reviews and social proof",
      "Business listings and local profiles"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "Google Analytics and Search Console",
      "Jimdo statistics reconciled with sales",
      "Post-purchase surveys"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "Shipping labels and carrier rates",
      "Stock lists kept honest",
      "Accounting exports"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Contact and booking forms",
      "Help and FAQ pages",
      "Returns information and policies"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "Customer list management",
      "Invoicing and accounting sync",
      "Spreadsheets retired where Jimdo covers it"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, settings, legal pages, SEO, paid media, CRO and retention. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort, including whether Jimdo is still the right platform."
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
    "goal": "Launch on Jimdo",
    "fit": "Store setup — plan choice, design, catalog, payments, shipping, tax and legal pages, launch checklist."
  },
  {
    "goal": "Get found locally",
    "fit": "Local SEO — business listings, location pages and reviews working together."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Jimdo SEO — titles, descriptions, category copy and content done properly."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Jimdo CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and campaigns built on your customer list."
  },
  {
    "goal": "Fix settings and legal pages",
    "fit": "Clean-up — shipping, tax, payment and legal texts brought current and consistent."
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
    "icon": "fa-solid fa-scale-balanced",
    "title": "Compliance-Aware Setup",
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
  "If Jimdo is the wrong fit for your catalog or ambitions, we will say so and scope the migration instead of selling workarounds.",
  "We report contribution after ad spend and COGS — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Jimdo and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Legal texts and policy pages treated as part of trading, reviewed when the business changes — not filed and forgotten.",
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
    "name": "Kleine Werkstatt",
    "sub": "Jimdo — handmade furniture, DE",
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "challenge": "Beautiful products, a store set up in one afternoon, and almost no orders beyond word of mouth.",
    "services": "Jimdo management, SEO and creative.",
    "strategy": "Rebuild product pages properly, fix shipping for bulky items, then local and category search content.",
    "execution": "Catalogue rewrite, delivery-zone rebuild, legal texts refreshed and Google feed setup.",
    "result": "Online revenue up 26% in six months, with delivery-cost losses eliminated.",
    "metrics": [
      {
        "value": "+26%",
        "label": "Organic revenue"
      },
      {
        "value": "0",
        "label": "Delivery losses"
      },
      {
        "value": "2.2s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Blumen & Co.",
    "sub": "Jimdo — florist, local delivery",
    "img": "/images/can-ind-home.webp",
    "alt": "Light sofa and shelving beside large windows",
    "challenge": "Phone orders dominated because the online store never explained delivery areas or cut-off times.",
    "services": "CRO, local SEO and email & retention.",
    "strategy": "Make local delivery the hero of every product page and capture emails for seasonal campaigns.",
    "execution": "Delivery messaging rebuild, listings clean-up, three seasonal flows.",
    "result": "Online orders doubled in peak season while phone interruptions fell sharply.",
    "metrics": [
      {
        "value": "2x",
        "label": "Online orders"
      },
      {
        "value": "-38%",
        "label": "Phone orders"
      },
      {
        "value": "3",
        "label": "Flows live"
      }
    ]
  },
  {
    "name": "Nordlicht Kerzen",
    "sub": "Jimdo — candles, wholesale enquiries",
    "img": "/images/ecommerce-creative-content-kitchenary.webp",
    "alt": "Black pans and pots on a marble surface",
    "challenge": "Retail sales ticking over, wholesale enquiries lost in a generic contact form.",
    "services": "Development, PPC and management.",
    "strategy": "Separate wholesale path with its own form and pricing content, then paid search for gift occasions.",
    "execution": "Enquiry-path rebuild, campaign pages and Shopping feed.",
    "result": "Wholesale enquiries tripled in one quarter, retail conversion held steady.",
    "metrics": [
      {
        "value": "3x",
        "label": "Wholesale enquiries"
      },
      {
        "value": "+17%",
        "label": "Retail AOV"
      },
      {
        "value": "1",
        "label": "Enquiry path"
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
    <div className="jim-card-head">
      <span className="jim-tile jim-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function JimdoAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero jim-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Jimdo Agency</Pill>
              <h1>A Jimdo Agency for Small Businesses That Want Their Store to Actually Sell</h1>
              <p className="lead">Management, marketing, design and creative for Jimdo websites and online stores — built around what the platform does well: an all-in-one builder for small businesses, guided setup, domains, email and legal-text tools, run by a team that turns a tidy website into a trading store.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row jim-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Jimdo audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="jim-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bri-hero.webp"
                  alt="Business owner packing online orders at a desk with a laptop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="jim-hero-stats">
                {heroStats.map((s) => (
                  <div className="jim-hero-stat" key={s.label}>
                    <span className="jim-hero-stat-icon">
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
      <section className="section jim-page">
        <div className="container">
          <div className="jim-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Jimdo challenges we solve</h2>
            <p className="lead">Jimdo is an all-in-one website builder with an online store, aimed squarely at small businesses and freelancers. That focus is its strength and its ceiling. Most problems we see are stores that were set up in an afternoon and never finished, or businesses asking a builder for commerce depth it does not have.</p>
          </div>
          <div className="jim-prob-grid">
            {problems.map((p) => (
              <article className="jim-prob-card" key={p.title}>
                <span className="jim-tile jim-tile-orange jim-tile-lg">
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
      <section className="section section-soft jim-page">
        <div className="container">
          <div className="jim-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Jimdo services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Jimdo specifically.</p>
          </div>
          <div className="jim-services-grid">
            {services.map((s) => (
              <article className="jim-service-card" key={s.num}>
                <p className="jim-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="jim-closing">
            Not sure where to start? A{" "}
            <Link href="/contact/">Jimdo audit</Link> covers all eight plus the platform setup and its limits.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft jim-page">
        <div className="container">
          <div className="jim-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Jimdo store management</h2>
            <p className="lead">Everything that has to happen every week on Jimdo, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="jim-ops-grid">
            {opsCards.map((c) => (
              <article className="jim-ops-card" key={c.title}>
                <Image
                  className="jim-card-img"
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
          <p className="jim-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Jimdo actually behaves — its strengths, its settings and its limits.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section jim-page">
        <div className="container">
          <div className="jim-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Jimdo marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Jimdo the order matters: fix the foundation first, then buy traffic, then keep the customers you win.</p>
          </div>
          <div className="jim-lanes-grid">
            {lanes.map((lane) => (
              <article className="jim-lane-card" key={lane.title}>
                <Image
                  className="jim-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="jim-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="jim-lane-label-item">
                      <h4 className="jim-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right jim-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down jim-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="jim-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft jim-page">
        <div className="container">
          <div className="jim-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Jimdo development &amp; technology</h2>
            <p className="lead">Jimdo development is design, structure and configuration inside the builder — not custom platform code. We are explicit about that boundary, because money spent fighting the builder is usually better spent on marketing or a planned migration.</p>
          </div>
          <Image
            className="jim-build-img"
            src="/images/wix-hero.webp"
            alt="Wooden desk with a monitor and keyboard in a design workspace"
            width={1920}
            height={960}
          />
          <p className="jim-build-intro">Ten areas we work in on Jimdo. The plan, store settings and legal pages are where most engagements start, because they set the ceiling for everything else.</p>
          <div className="jim-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="jim-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section jim-page jim-navy">
        <div className="container">
          <div className="jim-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Jimdo CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a small store one unclear delivery table can halve checkout completion. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="jim-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="jim-journey-item">
                <h4 className="jim-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right jim-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jim-conv-grid">
            {conversionCards.map((c) => (
              <article className="jim-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list jim-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="jim-closing jim-closing-navy">
            Jimdo pages and checkout are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section jim-page">
        <div className="container">
          <div className="jim-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Jimdo apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. On Jimdo the right stack is mostly Jimdo itself, plus the fewest external tools that cover real gaps.</p>
          </div>
          <div className="jim-stack-grid">
            {stackCards.map((c) => (
              <article className="jim-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jim-closing">Every engagement starts with a stack and integration audit. Across recent Jimdo setups we have taken on, consolidation typically removes duplicate tools and fragile workarounds with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft jim-page">
        <div className="container">
          <div className="jim-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Jimdo growth process</h2>
            <p className="lead">Six steps. On Jimdo the audit has to cover platform setup and integrations as well as marketing, because one wrong setting can cap a whole channel’s conversion rate.</p>
          </div>
          <div className="jim-steps-grid">
            {steps.map((s) => (
              <article className="jim-step-card" key={s.num}>
                <p className="jim-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="jim-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On Jimdo the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section jim-page">
        <div className="container">
          <div className="jim-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Jimdo services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most Jimdo stores need two of these, not all eight.</p>
          </div>
          <div className="jim-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`jim-compare-row${i % 2 === 1 ? " jim-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft jim-page">
        <div className="container">
          <div className="jim-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Jimdo agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them, Jimdo included.</p>
          </div>
          <div className="jim-why-grid">
            {whyUs.map((w, i) => (
              <article className="jim-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section jim-page">
        <div className="container">
          <div className="jim-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Jimdo results &amp; case studies</h2>
            <p className="lead">Three Jimdo engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="jim-case-grid">
            {cases.map((c) => (
              <article className="jim-case-card" key={c.name}>
                <Image
                  className="jim-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="jim-case-sub">{c.sub}</p>
                <div>
                  <p className="jim-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="jim-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="jim-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="jim-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="jim-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="jim-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="jim-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row jim-case-btns">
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
      <section className="section jim-page">
        <div className="container">
          <div className="jim-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Jimdo FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Jimdo conversations, pricing and limits included. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section jim-page final-cta-blue jim-cta">
        <div className="container">
          <h2>Find out what your Jimdo store is leaving on the table</h2>
          <p className="lead">Book a Jimdo audit. We will review the store, settings, legal pages, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row jim-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Jimdo audit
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
