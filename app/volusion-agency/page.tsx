import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Volusion Agency | Store Management, SEO & Growth",
  description: "Volusion agency for long-running hosted stores: management, SEO, PPC, CRO and design, with honest advice on plan limits, apps and migrating.",
  alternates: { canonical: "https://dazzlecommerce.com/volusion-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/volusion-agency/",
    siteName: "Dazzle Commerce",
    title: "Volusion Agency | Store Management, SEO & Growth",
    description: "Volusion agency for long-running hosted stores: management, SEO, PPC, CRO and design, with honest advice on plan limits, apps and migrating.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Volusion Agency | Store Management, SEO & Growth",
    description: "Volusion agency for long-running hosted stores: management, SEO, PPC, CRO and design, with honest advice on plan limits, apps and migrating.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Volusion cost?",
    "a": "Volusion is sold on tiered monthly plans, and tiers have historically differed by things like product counts, bandwidth and included features, alongside payment processing and any apps or design services. Plans and limits change, so we check current published terms and model the total against your catalog size and traffic before recommending a tier."
  },
  {
    "q": "Is Volusion still a good platform?",
    "a": "It can be, for the right store. Volusion is a long-running hosted platform with the essentials built in, but its app ecosystem and design flexibility are generally smaller than Shopify's or BigCommerce's. If your store trades well and the limits do not bite, staying can be the smart money. If they do, we will show you the migration maths."
  },
  {
    "q": "Volusion or Shopify or BigCommerce?",
    "a": "Usually the decision turns on ecosystem and headroom. Shopify offers the largest app and partner pool; BigCommerce suits bigger catalogs; Volusion can be perfectly adequate for a focused range with modest customisation needs. We recommend based on your products, integrations and growth plans — not on which generates more billable work."
  },
  {
    "q": "Can you redesign our Volusion store?",
    "a": "Yes, within the platform's theme system. We refresh layout, product pages and mobile experience, and we are explicit about which design ideas Volusion can support and which would need a different platform."
  },
  {
    "q": "Can you take over a Volusion store someone else built?",
    "a": "Yes. Onboarding starts with a documented audit: plan and limits, theme and custom code, catalog structure, payment and shipping settings, tracking and search visibility. You keep that document either way."
  },
  {
    "q": "How good is Volusion for SEO?",
    "a": "The basics are there — editable titles, descriptions and URLs — but older stores often carry thin categories, duplicate pages and stale content. We fix structure and content first; that is where Volusion SEO wins usually are."
  },
  {
    "q": "Can you migrate us off Volusion if we outgrow it?",
    "a": "Yes, and we will tell you when that moment arrives. Migrations are scoped with URL mapping and redirects, catalog and customer data checks, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, domain, data, ad accounts and email platform, subject to your Volusion plan contract. We work under our own logins, and if we part ways our access is removed and everything stays documented with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Hosted",
    "label": "All-in-one platform"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Catalog",
    "label": "Plan limits checked"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+23%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.8s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Plan limits — products, bandwidth and features — checked against where the catalog is actually heading",
  "Theme, checkout and payment settings modernised within what Volusion genuinely allows",
  "A straight answer on stay-versus-migrate, costed both ways, before you renew anything"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Plan limits creeping up",
    "body": "Product counts, bandwidth or feature gates that were fine at launch now forcing awkward workarounds."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "A theme from another era",
    "body": "A dated template that makes a good range look untrustworthy, especially on mobile."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Custom code nobody documented",
    "body": "Scripts and tweaks added over years, with nobody sure what breaks if they are touched."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Catalog structure drift",
    "body": "Categories and options added ad hoc until shoppers and search engines both struggle."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Apps and add-ons overlap",
    "body": "Paid extras duplicating built-in features, renewing quietly every month."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Content that stopped in 2019",
    "body": "Guides and landing pages untouched while competitors publish around you."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow pages, heavy images",
    "body": "Uncompressed media and theme bloat turning a hosted store into a slow shop window."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO basics half-done",
    "body": "Thin categories, duplicate URLs and missing redirects capping organic growth."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment options, shipping rates and account flows that ignore how customers buy now."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Decent first orders, weak repeat. No lifecycle automation worth the name."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "Inventory, marketplaces and storefront drifting apart, so cancellations follow."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Stay-or-migrate drift",
    "body": "Renewing year after year without ever costing the alternative properly."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Volusion Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog and merchandising management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Volusion Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and content, planned around margin and seasonality."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Volusion SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization — structure, redirects and content that earns rankings."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Volusion PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Volusion CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Volusion Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by category and purchase history, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Volusion Development",
    "href": "/ecommerce-development/",
    "body": "Theme customisation, integrations and honest advice on what the platform can and cannot do."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Volusion Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and landing-page content written for buyers, not stuffed for search engines."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/can-ind-beauty.webp",
    "alt": "Beauty products arranged on a vanity display",
    "items": [
      "Product, option and pricing updates within plan limits",
      "Categories and search kept tidy as the range grows",
      "Merchandising — featured lines, cross-sells and accessories",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "items": [
      "Promotions and discount rules checked for margin leaks",
      "Shipping, tax and payment settings reviewed per market",
      "Pages, navigation and landing pages kept current"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Desktop monitor showing a furniture storefront homepage on a styled desk",
    "items": [
      "Order states and payment status monitored",
      "Carrier and delivery-promise configuration",
      "Returns, cancellations and exceptions reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-report.webp",
    "alt": "Laptop showing a cohort retention dashboard with repeat purchase data",
    "items": [
      "Sales by category, product and campaign with period comparison",
      "Conversion rate, AOV, sessions and repeat rate",
      "Stay-versus-migrate signals tracked, not guessed"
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
    "img": "/images/ecommerce-marketing-hero.webp",
    "alt": "Marketing team reviewing strategy at a whiteboard",
    "body": "Qualified sessions from search, shopping ads and content, landing on categories structured the way buyers browse — the fix most older Volusion stores need first."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Folded shirt styled with a phone, watch and sneakers",
    "body": "More of that traffic buying, from research-led work on product pages, mobile layout and a checkout with the payment choices customers now expect."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a fashion shopping app",
    "body": "Second and third orders won by category and purchase history, with proper lifecycle automation — without paying for the click again."
  }
];

const buildItemsA = [
  "Store refresh and relaunch support — plan, theme and phased go-live planning",
  "Theme customisation within platform limits, with performance budgets",
  "Catalog and category architecture that respects plan headroom",
  "Migrations to Volusion, and honest scoping of migrations away from it",
  "Multi-channel selling configuration for marketplaces and social"
];

const buildItemsB = [
  "App and API integrations — shipping, accounting, CRM and email",
  "Custom code audited, documented and kept to a minimum",
  "Performance optimization against Core Web Vitals and real device data",
  "Tracking, feeds and server-side events reconciled with ad platforms",
  "Ongoing admin, security hygiene and platform-change monitoring"
];

const journeyLabels = [
  "Homepage",
  "Category",
  "Product",
  "Cart",
  "Checkout",
  "Purchase"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure shoppers can scan",
      "Search and filtering that stays fast",
      "Category layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Option, stock and delivery messaging",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX and tap targets on older themes",
      "Cart behaviour with promotions applied correctly",
      "Cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, wallet options and delivery clarity",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout, monitoring and documentation of what changed"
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
      "Marketplace channel management"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus plan limits, theme code and apps. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort — including whether the platform itself is the constraint."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with theme and setting changes tested before they touch live trading."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and revisit stay-versus-migrate with real numbers."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Refresh a tired store",
    "fit": "Theme and product-page modernisation within Volusion's limits, with the trade-offs stated up front."
  },
  {
    "goal": "Decide stay or migrate",
    "fit": "A costed comparison — plan, apps, redesign and migration — so renewal is a decision, not a default."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Volusion SEO — structure, redirects and category content in the areas buyers search."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Volusion CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by category and purchase history."
  },
  {
    "goal": "Fix plan and app costs",
    "fit": "Plan-limit and subscription review — total cost modelled against catalog and traffic."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane and channel on one plan, one forecast and one owner."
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
    "title": "Careful Change Management",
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
  "On a hosted platform these three are inseparable. Here they sit in one team, so the theme fix and the campaign change happen in the same week.",
  "If Volusion's limits or ecosystem are holding you back, we will cost the migration instead of selling workarounds. If staying is right, we will say that too.",
  "We report contribution after ad spend, fees and COGS — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, the store and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Settings, promotions and theme changes documented and tested. Nothing edited live on a Friday afternoon.",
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
    "name": "Maple Row Home",
    "sub": "Volusion — furniture and homeware",
    "img": "/images/can-ind-home.webp",
    "alt": "Light sofa and shelving beside large windows",
    "challenge": "A loyal customer base shopping a theme that had not changed in years, with mobile conversion half of desktop.",
    "services": "Volusion management, design refresh and CRO.",
    "strategy": "Modernise within the platform first — theme, product pages, mobile layout — before judging the platform itself.",
    "execution": "Theme refresh, image compression programme and checkout tidy-up.",
    "result": "Mobile conversion gap narrowed sharply and organic revenue rose 23% in seven months.",
    "metrics": [
      {
        "value": "+23%",
        "label": "Organic revenue"
      },
      {
        "value": "2.8s",
        "label": "Mobile LCP"
      },
      {
        "value": "+17%",
        "label": "Mobile conversion"
      }
    ]
  },
  {
    "name": "Kitchenary Direct",
    "sub": "Volusion — cookware, plan review",
    "img": "/images/cs-kit-hero.webp",
    "alt": "Modern stainless steel kitchenware set styled for an online store",
    "challenge": "Catalog growth pressing against plan limits, with paid add-ons duplicating built-in features.",
    "services": "Store operations, SEO and PPC.",
    "strategy": "Cost stay-versus-migrate properly, then invest in the option the numbers supported.",
    "execution": "Plan and app audit, category restructure and margin-based campaign rebuild.",
    "result": "Platform costs cut, rankings protected, and a clear trigger agreed for revisiting migration.",
    "metrics": [
      {
        "value": "-21%",
        "label": "Platform costs"
      },
      {
        "value": "6",
        "label": "Apps removed"
      },
      {
        "value": "+14%",
        "label": "Conversion rate"
      }
    ]
  },
  {
    "name": "Atelier Lumen",
    "sub": "Volusion — fashion, repeat purchase",
    "img": "/images/can-ind-fashion.webp",
    "alt": "Boutique interior with rails of patterned garments",
    "challenge": "Seasonal spikes from paid social, then silence — no lifecycle email between collections.",
    "services": "Email & retention, creative and management.",
    "strategy": "Build flows around collection drops and purchase history rather than generic newsletters.",
    "execution": "Eight automated flows, early-access segments and a monthly content cadence.",
    "result": "Repeat rate up within two seasons and email became a dependable revenue channel.",
    "metrics": [
      {
        "value": "+21%",
        "label": "Repeat rate"
      },
      {
        "value": "8",
        "label": "Flows live"
      },
      {
        "value": "Top 3",
        "label": "Email channel"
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
    <div className="vol-card-head">
      <span className="vol-tile vol-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function VolusionAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero vol-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Volusion Agency</Pill>
              <h1>A Volusion Agency That Will Tell You Honestly Whether to Stay or Migrate</h1>
              <p className="lead">Management, marketing, design and creative for Volusion stores — many of them trading for years on configuration nobody has reviewed since launch — run by a team that improves what you have while costing the alternative honestly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row vol-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Volusion audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="vol-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/wix-hero.webp"
                  alt="Wooden desk with a monitor and keyboard in a design workspace"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="vol-hero-stats">
                {heroStats.map((s) => (
                  <div className="vol-hero-stat" key={s.label}>
                    <span className="vol-hero-stat-icon">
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
      <section className="section vol-page">
        <div className="container">
          <div className="vol-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Volusion challenges we solve</h2>
            <p className="lead">Volusion gives you the essentials in one hosted package, which is exactly why stores drift: plan limits creep up, themes age, add-ons overlap, and renewal becomes a habit rather than a decision. Most of what goes wrong is drift, not disaster.</p>
          </div>
          <div className="vol-prob-grid">
            {problems.map((p) => (
              <article className="vol-prob-card" key={p.title}>
                <span className="vol-tile vol-tile-orange vol-tile-lg">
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
      <section className="section section-soft vol-page">
        <div className="container">
          <div className="vol-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Volusion services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Volusion specifically.</p>
          </div>
          <div className="vol-services-grid">
            {services.map((s) => (
              <article className="vol-service-card" key={s.num}>
                <p className="vol-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="vol-closing">Not sure where the money is leaking? A <Link href="/contact/">Volusion audit</Link> covers all eight plus plan limits and theme condition. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft vol-page">
        <div className="container">
          <div className="vol-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Volusion store management</h2>
            <p className="lead">Everything that has to happen every week — catalog, promotions, orders, content — documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="vol-ops-grid">
            {opsCards.map((c) => (
              <article className="vol-ops-card" key={c.title}>
                <Image
                  className="vol-card-img"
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
          <p className="vol-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Volusion catalogs, orders and plan limits actually behave.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section vol-page">
        <div className="container">
          <div className="vol-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Volusion marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Volusion the fastest wins are usually structural: categories buyers can browse, product pages that answer questions, and lifecycle email that actually exists.</p>
          </div>
          <div className="vol-lanes-grid">
            {lanes.map((lane) => (
              <article className="vol-lane-card" key={lane.title}>
                <Image
                  className="vol-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="vol-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="vol-lane-label-item">
                      <h4 className="vol-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right vol-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down vol-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="vol-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft vol-page">
        <div className="container">
          <div className="vol-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Volusion development &amp; technology</h2>
            <p className="lead">Volusion is hosted, so the work is theme, settings, apps and integrations — planned around what the platform genuinely allows, and explicit about where it stops.</p>
          </div>
          <Image
            className="vol-build-img"
            src="/images/squarespace-hero.webp"
            alt="Two monitors on a wooden desk in a design studio"
            width={1920}
            height={960}
          />
          <p className="vol-build-intro">Ten areas we work in on Volusion. Plan limits, theme age and add-on overlap are where most engagements start, because that is where cost and constraint quietly accumulate.</p>
          <div className="vol-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="vol-closing">The full engineering process and QA approach sits on our <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section vol-page vol-navy">
        <div className="container">
          <div className="vol-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Volusion CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on an older theme mobile usually leaks most. We measure which step leaks before changing anything.</p>
          </div>
          <div className="vol-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="vol-journey-item">
                <h4 className="vol-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right vol-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vol-conv-grid">
            {conversionCards.map((c) => (
              <article className="vol-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list vol-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="vol-closing vol-closing-navy">Volusion themes and checkout settings can help or hurt depending on age and configuration. We change them against evidence, using the method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section vol-page">
        <div className="container">
          <div className="vol-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Volusion apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every add-on is a subscription to renew and a setting that can break.</p>
          </div>
          <div className="vol-stack-grid">
            {stackCards.map((c) => (
              <article className="vol-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vol-closing">Every engagement starts with an app and subscription audit. Across recent Volusion stores we have taken on, consolidation typically removes duplicate add-ons with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft vol-page">
        <div className="container">
          <div className="vol-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Volusion growth process</h2>
            <p className="lead">Six steps. On Volusion the audit has to cover plan limits and theme condition as well as marketing, because the platform itself can be the ceiling on a category's growth.</p>
          </div>
          <div className="vol-steps-grid">
            {steps.map((s) => (
              <article className="vol-step-card" key={s.num}>
                <p className="vol-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="vol-closing">The audit covers store, SEO, paid media, CRO, retention and platform limits together. On Volusion the constraint is as often the plan as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section vol-page">
        <div className="container">
          <div className="vol-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Volusion services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="vol-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`vol-compare-row${i % 2 === 1 ? " vol-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft vol-page">
        <div className="container">
          <div className="vol-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Volusion agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="vol-why-grid">
            {whyUs.map((w, i) => (
              <article className="vol-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section vol-page">
        <div className="container">
          <div className="vol-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Volusion results &amp; case studies</h2>
            <p className="lead">Three Volusion engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="vol-case-grid">
            {cases.map((c) => (
              <article className="vol-case-card" key={c.name}>
                <Image
                  className="vol-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="vol-case-sub">{c.sub}</p>
                <div>
                  <p className="vol-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="vol-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="vol-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="vol-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="vol-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="vol-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="vol-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row vol-case-btns">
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
      <section className="section vol-page">
        <div className="container">
          <div className="vol-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Volusion FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Volusion conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section vol-page final-cta-blue vol-cta">
        <div className="container">
          <h2>Find out whether your Volusion store should stay or move</h2>
          <p className="lead">Book a Volusion audit. We will review the store, plan limits, theme, SEO, paid media, conversion and retention — and cost staying versus migrating — then tell you which two things to fix first, whether or not you hire us.</p>
          <div className="btn-row vol-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Volusion audit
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
