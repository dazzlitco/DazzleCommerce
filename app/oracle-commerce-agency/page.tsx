import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Oracle Commerce Agency | CX Commerce, ATG Migration",
  description: "Oracle CX Commerce agency: OSF storefronts, B2B accounts and price groups, Fusion and CPQ integration, ATG migration and subscription review.",
  alternates: { canonical: "https://dazzlecommerce.com/oracle-commerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/oracle-commerce-agency/",
    siteName: "Dazzle Commerce",
    title: "Oracle Commerce Agency | CX Commerce, ATG Migration",
    description: "Oracle CX Commerce agency: OSF storefronts, B2B accounts and price groups, Fusion and CPQ integration, ATG migration and subscription review.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oracle Commerce Agency | CX Commerce, ATG Migration",
    description: "Oracle CX Commerce agency: OSF storefronts, B2B accounts and price groups, Fusion and CPQ integration, ATG migration and subscription review.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Oracle CX Commerce cost?",
    "a": "There is no public price list to quote from. Oracle CX Commerce is sold as an enterprise cloud subscription under an order document, with the meter and capacity — historically measures such as page views or orders — plus environments and term set in your agreement. Implementation, integration and partner support routinely outweigh the subscription. We read the order document against actual usage before renewal, because that is where the money is."
  },
  {
    "q": "We are still on ATG. Must we move to CX Commerce?",
    "a": "You must decide, which is different. On-premise Oracle Commerce (the ATG lineage, often with Endeca search) gives deep control and deep obligations: Java skills, patching, hosting and customisations only their authors understand. CX Commerce trades some of that control for Oracle-run SaaS. Sometimes the honest answer is CX Commerce, sometimes another platform entirely — we assess the estate before recommending the destination."
  },
  {
    "q": "Classic storefront or Open Storefront Framework?",
    "a": "Storefront Classic, the Knockout-based widget storefront, still runs many estates perfectly well. OSF is Oracle's React-based, headless-leaning path and where new investment generally belongs if you have the frontend team to own it. Rebuilding a working Classic storefront purely for fashion is hard to justify; building new on Classic without a reason is equally hard."
  },
  {
    "q": "How long does an Oracle Commerce implementation take?",
    "a": "Months, and the calendar is set by integrations and B2B rules rather than page design. Catalogues, price groups, accounts, approvals, Fusion ERP or other order systems, CPQ, tax and payments each carry decisions. Phasing — a trading core first, exotic legacy behaviour later or never — is what keeps programmes honest."
  },
  {
    "q": "Who is Oracle CX Commerce actually for?",
    "a": "Organisations already invested in Oracle — Fusion ERP, CPQ, CX Sales, Eloqua or Responsys — running B2B and B2C together, with contract pricing, delegated account administration and complex catalogues. A straightforward direct-to-consumer brand will usually be better served by a simpler platform, and we will say so before a subscription is signed."
  },
  {
    "q": "Can you take over an estate another integrator built?",
    "a": "Yes, starting with evidence: subscription and environment inventory, server-side extensions, widgets or OSF applications, catalogue and price-group configuration, integration map and tracking reconciliation. Undocumented server-side extensions are the usual surprise. You keep the audit whichever way the relationship goes."
  },
  {
    "q": "What happens to our data if we leave Oracle?",
    "a": "That is governed by your cloud services agreement, and exit and data-retrieval terms deserve reading at signature, not at termination. Practically, catalogues, customers, accounts and order history can be extracted through APIs and exports if the work is planned while the subscription is live. We plan it that way."
  },
  {
    "q": "Do we need Oracle's whole CX suite to make commerce work?",
    "a": "No. CX Commerce integrates happily with non-Oracle email, search, reviews and analytics through its APIs and extensions. Suite deals can be commercially attractive and architecturally lazy at the same time; each module should earn its place against the alternative you already own."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-building",
    "value": "OSF",
    "label": "React storefront path"
  },
  {
    "icon": "fa-solid fa-plug",
    "value": "SSEs",
    "label": "Server-side extensions, inventoried"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "B2B + B2C",
    "label": "Accounts and consumers together"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "Order doc",
    "label": "Where the real price lives"
  }
];

const heroChecks = [
  "Subscription read before it is renewed: meters, environments and unused capacity in your order document, checked against how the business actually trades",
  "Price groups, accounts, approvals and catalogues configured as one B2B-and-B2C operation, not two stores sharing a contract",
  "ATG heritage handled honestly — customisations inventoried and judged, whether the destination is CX Commerce or somewhere else"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "A subscription nobody has reread",
    "body": "Capacity, environments and modules renewed on last year's assumptions while trading moved on."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Server-side extensions as folklore",
    "body": "Node.js extensions doing critical pricing or order work, documented nowhere, feared by everyone."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "ATG customisations without authors",
    "body": "Java-era behaviour the business depends on and no current employee can fully explain."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Classic storefront, OSF ambitions",
    "body": "A Knockout widget estate and a React roadmap, with no funded path between them."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Contract pricing in spreadsheets",
    "body": "Price groups exist in the platform; the real deals live in a sales team's workbook."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Approvals that buyers route around",
    "body": "B2B approval chains so rigid that account managers take orders by phone instead."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Fusion integration by batch and hope",
    "body": "Orders, stock and customer data drifting between commerce and ERP until someone reconciles by hand."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Endeca-era search expectations",
    "body": "Merchandisers missing the control they had, shoppers meeting search nobody has tuned since launch."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Design Studio pages gone stale",
    "body": "Campaign pages built for a launch three reorganisations ago, still receiving paid traffic."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Suite modules bought, not used",
    "body": "Eloqua, Responsys or service tools in the contract while the team works in something else."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Release fear",
    "body": "Oracle's update cadence met with crossed fingers because preview testing is nobody's named job."
  },
  {
    "icon": "fa-solid fa-lock",
    "title": "Integrator, agency, IT — no owner",
    "body": "Three parties each holding a slice of commerce and none accountable for revenue."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Oracle Commerce Trading Management",
    "href": "/ecommerce-management/",
    "body": "Catalogues, price groups, promotions and accounts run weekly, across B2B and B2C, on a visible board."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Account-Based & Consumer Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Campaigns that know the difference between a procurement manager and a Saturday shopper."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "SEO for Deep Catalogues",
    "href": "/ecommerce-seo/",
    "body": "Technical structure, faceted navigation, language sites and product content at enterprise catalogue scale."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Paid Media off Clean Feeds",
    "href": "/ecommerce-ppc/",
    "body": "Search and Shopping built on catalogue data that reflects real stock, price groups and eligibility."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "CRO for Two Kinds of Buyer",
    "href": "/conversion-rate-optimization/",
    "body": "Consumer checkout and B2B reorder, quote and approval flows tested separately, because they fail separately."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Lifecycle & Reorder Retention",
    "href": "/email-retention-marketing/",
    "body": "Replenishment, contract renewal and consumer lifecycle programmes using the account data Oracle already holds."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "OSF, Widgets & Extensions",
    "href": "/ecommerce-development/",
    "body": "Open Storefront Framework builds, Classic widget work and server-side extensions with documentation attached."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Content Buyers Can Use",
    "href": "/ecommerce-creative-content/",
    "body": "Product, technical and campaign content localised properly, not machine-translated at the deadline."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalogues & Price Groups",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and accessories arranged as a flat lay",
    "items": [
      "Products, variants and assortments per catalogue and site",
      "Price groups and contract terms kept where the platform can use them",
      "Attributes governed, so search and filters stay trustworthy",
      "Media and technical documents versioned, not duplicated"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Accounts & Approvals",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle arranged on striped linen",
    "items": [
      "B2B accounts, delegated administrators and buyer roles",
      "Approval rules, budgets and spending limits that match policy",
      "Quotes and scheduled reorders configured, not improvised"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & the Oracle Estate",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing an online store category page with product cards",
    "items": [
      "Order flow into Fusion ERP or your order system, monitored",
      "Stock, tax and payment exceptions surfaced daily",
      "Returns and cancellations reconciled, not accumulated"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting That Settles Arguments",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "items": [
      "Revenue by account, site, catalogue and channel",
      "Subscription usage against the meter you pay for",
      "Conversion and reorder rates split by buyer type"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "Catalogue SEO",
      "Paid search",
      "Account campaigns"
    ],
    "title": "Demand",
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "Desktop monitor showing mobile content layouts in a bright office",
    "body": "Deep catalogues and named accounts are an advantage most Oracle estates underuse: technical content for search, and campaigns aimed at accounts you can actually list."
  },
  {
    "labels": [
      "OSF experience",
      "Search tuning",
      "Checkout"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Desktop monitor showing a furniture store product page with fabric options",
    "body": "Consumers need speed and clarity; buyers need contract prices, stock truth and approvals that do not humiliate them. We optimise both journeys, separately."
  },
  {
    "labels": [
      "Reorder",
      "Lifecycle",
      "Contracts"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Laptop showing search results for a gardening guide on a wooden desk",
    "body": "Scheduled orders, replenishment reminders and renewal moments turn an enterprise subscription from a cost line into the cheapest revenue you own."
  }
];

const buildItemsA = [
  "Discovery that inventories ATG customisations before anyone promises to replicate them",
  "Subscription, environments and site structure set up against the order document",
  "OSF storefront builds, or Classic stabilisation where that is the honest call",
  "Catalogue, price-group and account migration with data checks at each gate",
  "URL mapping and redirects per language, so rankings survive the move"
];

const buildItemsB = [
  "Server-side extensions written, documented and owned — never folklore",
  "Fusion ERP, CPQ, CRM, warehouse, tax and payment integrations via API",
  "B2B configuration: approvals, budgets, quotes and delegated administration",
  "Search tuning and merchandising rules merchandisers can actually operate",
  "Preview-environment testing against Oracle's release cadence, with rollback plans"
];

const journeyLabels = [
  "Site & catalogue",
  "Search",
  "Product & price",
  "Cart or quote",
  "Approval",
  "Order in ERP"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Find it",
    "items": [
      "Search relevance tuned on real queries",
      "Facets that reflect how buyers specify",
      "Category content for deep, technical ranges"
    ]
  },
  {
    "title": "Price it truthfully",
    "items": [
      "Contract price shown to the account entitled to it",
      "Stock and lead time before the cart, not after",
      "Quote paths that do not dead-end in an inbox"
    ]
  },
  {
    "title": "Approve it without theatre",
    "items": [
      "Approval chains matched to real authority",
      "Budgets visible to buyers before checkout",
      "Delegated administration that removes tickets"
    ]
  },
  {
    "title": "Reorder it easily",
    "items": [
      "Order history and lists buyers can reuse",
      "Scheduled and replenishment orders",
      "Consumer checkout kept fast and ordinary"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "The Subscription",
    "items": [
      "Meter and capacity in your order document",
      "Environments, sites and modules actually used",
      "Renewal and uplift terms, read early"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Implementation & Partners",
    "items": [
      "Integrator scope, rates and scarce Oracle skills",
      "OSF or Classic decisions and their team cost",
      "Documentation you will own at the end"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Integrations",
    "items": [
      "Fusion ERP, CPQ, CRM and warehouse systems",
      "Tax, payments, search and reviews",
      "Middleware licences hiding in the architecture"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "The CX Suite Question",
    "items": [
      "Eloqua, Responsys and service modules judged singly",
      "Non-Oracle tools you already own, kept where better",
      "Suite discounts weighed against shelfware"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Running It",
    "items": [
      "Preview testing for every Oracle release",
      "Extension and widget maintenance",
      "Exit and data-extraction terms, understood now"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Estate and contract audit",
    "body": "Storefront, extensions, catalogues, integrations, marketing — and the order document. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Keep, fix or leave",
    "body": "Each customisation and module judged on revenue and risk, including the option that Oracle is no longer the answer."
  },
  {
    "num": "03",
    "title": "A phased plan",
    "body": "Twelve months with a detailed first quarter, named owners, and the subscription renewal date marked in red."
  },
  {
    "num": "04",
    "title": "Build and configure in preview",
    "body": "OSF, widgets, extensions and price groups tested before they touch live trading or a key account."
  },
  {
    "num": "05",
    "title": "Measure by buyer type",
    "body": "Consumer conversion and B2B reorder reported separately, with subscription usage beside them."
  },
  {
    "num": "06",
    "title": "Scale what proved out",
    "body": "New sites, catalogues or account segments added once the operation — and the contract — can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Migrate off ATG",
    "fit": "Customisation inventory, destination assessment, phased move with rankings and accounts protected."
  },
  {
    "goal": "Build on OSF",
    "fit": "React storefront with performance budgets and a team model you can staff after launch."
  },
  {
    "goal": "Renegotiate the subscription",
    "fit": "Usage evidence, unused modules and environment sprawl assembled before Oracle's renewal call."
  },
  {
    "goal": "Make B2B self-service real",
    "fit": "Price groups, approvals, quotes and reorder configured so buyers stop phoning account managers."
  },
  {
    "goal": "Fix search and catalogue SEO",
    "fit": "Relevance tuning, facets and technical structure for deep ranges."
  },
  {
    "goal": "Connect Fusion properly",
    "fit": "Orders, stock and customers flowing by API, exceptions visible daily."
  },
  {
    "goal": "Grow consumer revenue",
    "fit": "Feeds, paid media, CRO and lifecycle on the B2C side of the same estate."
  },
  {
    "goal": "Leave Oracle well",
    "fit": "Data extraction, URL mapping and a migration plan executed while the subscription is live."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "We read order documents",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "ATG and CX Commerce, both",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Willing to recommend leaving",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "B2B taken seriously",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Extensions with documentation",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Trading, not just technology",
    "items": []
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "Release discipline",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Reporting by account and margin",
    "items": []
  }
];

const whyUsBodies = [
  "Enterprise commerce cost hides in meters, environments and modules. We start where the money is, not where the homepage is.",
  "Heritage estates and SaaS storefronts in one team, so migration advice is not a sales funnel.",
  "If a simpler platform fits your scale, we will say so and plan the exit properly.",
  "Approvals, budgets and contract pricing treated as revenue features, not configuration chores.",
  "Server-side code you can hand to the next team without a séance.",
  "Catalogues, campaigns and conversion run by the people who understand the platform beneath them.",
  "Preview testing against Oracle's cadence, named owners, rollback plans.",
  "Subscription usage beside revenue, so renewal conversations start from evidence."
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
    "name": "Illustrative: a manufacturer",
    "sub": "Oracle CX Commerce — B2B and D2C together",
    "img": "/images/aus-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "challenge": "Contract pricing in spreadsheets, approvals buyers route around, and a renewal approaching unread.",
    "services": "Contract review, B2B configuration and catalogue governance.",
    "strategy": "Move real deals into price groups, simplify approvals to match authority, and audit the subscription first.",
    "execution": "Order-document analysis, account workshops, preview-tested configuration and buyer training.",
    "result": "An illustrative scenario, not a client result: self-service buyers can use, and a renewal negotiated from usage.",
    "metrics": [
      {
        "value": "Price groups",
        "label": "Where deals belong"
      },
      {
        "value": "Preview first",
        "label": "Change discipline"
      },
      {
        "value": "Usage",
        "label": "Renewal evidence"
      }
    ]
  },
  {
    "name": "Illustrative: an ATG estate",
    "sub": "Oracle Commerce — heritage, decided",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "challenge": "Java customisations nobody fully documents, Endeca-era search habits and upgrades deferred for years.",
    "services": "Customisation inventory and destination assessment.",
    "strategy": "Judge every customisation on revenue and risk; replicate what earns, retire what merely exists.",
    "execution": "Estate audit, data and URL mapping, phased migration planning to the chosen platform.",
    "result": "Illustrative only: a decision made from an inventory, rather than another year of deferral.",
    "metrics": [
      {
        "value": "Inventoried",
        "label": "Every customisation"
      },
      {
        "value": "Phased",
        "label": "Trading continues"
      },
      {
        "value": "Chosen",
        "label": "Not assumed, destination"
      }
    ]
  },
  {
    "name": "Illustrative: a retail group",
    "sub": "Oracle CX Commerce — Classic to OSF",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "challenge": "A working Knockout storefront, a React-hungry team and no funded path between the two.",
    "services": "Storefront strategy, performance and lifecycle marketing.",
    "strategy": "Stabilise Classic where it trades well; build new experiences on OSF with a staffable team model.",
    "execution": "Performance budgets, component standards and lifecycle flows on real account data.",
    "result": "An example of method, not measured results: modernisation sequenced around trading, not fashion.",
    "metrics": [
      {
        "value": "OSF",
        "label": "For new investment"
      },
      {
        "value": "Classic",
        "label": "Kept where it earns"
      },
      {
        "value": "Staffable",
        "label": "Team model"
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
    <div className="orc-card-head">
      <span className="orc-tile orc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function OracleCommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero orc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Oracle CX Commerce</Pill>
              <h1>An Oracle Commerce Agency for CX Commerce and the ATG Estates Behind It</h1>
              <p className="lead">Oracle CX Commerce is the SaaS successor to the ATG-era platform, sitting beside Fusion ERP, CPQ and the wider CX suite. It can run contract-priced B2B and consumer retail on one estate — or it can become an expensive subscription with folklore for documentation. We manage the trading, the technology and the contract together.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row orc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Oracle estate audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  Pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="orc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/adobe-commerce-hero.webp"
                  alt="Interior of a large modern department store with merchandise displays"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="orc-hero-stats">
                {heroStats.map((s) => (
                  <div className="orc-hero-stat" key={s.label}>
                    <span className="orc-hero-stat-icon">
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
      <section className="section orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>Where estates stall</Pill>
            <h2>Where Oracle estates quietly lose money</h2>
            <p className="lead">The platform is rarely the whole problem. Unread order documents, undocumented server-side extensions and approvals buyers route around do more damage than any missing feature.</p>
          </div>
          <div className="orc-prob-grid">
            {problems.map((p) => (
              <article className="orc-prob-card" key={p.title}>
                <span className="orc-tile orc-tile-orange orc-tile-lg">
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
      <section className="section section-soft orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-layer-group" center>The work</Pill>
            <h2>Oracle Commerce services, contract to catalogue</h2>
            <p className="lead">Eight services, ordered the way estates actually heal: contract and configuration first, campaigns once prices and stock can be trusted.</p>
          </div>
          <div className="orc-services-grid">
            {services.map((s) => (
              <article className="orc-service-card" key={s.num}>
                <p className="orc-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="orc-closing">Unsure which layer is leaking? An <Link href="/contact/">Oracle estate audit</Link> covers all eight plus the subscription. Engagement shapes are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-compass" center>Weekly operation</Pill>
            <h2>Running catalogues, accounts and price groups weekly</h2>
            <p className="lead">Catalogues, price groups, accounts and integrations, tended weekly — because B2B buyers notice a wrong contract price faster than any analytics tool.</p>
          </div>
          <div className="orc-ops-grid">
            {opsCards.map((c) => (
              <article className="orc-ops-card" key={c.title}>
                <Image
                  className="orc-card-img"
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
          <p className="orc-closing">It is our <Link href="/ecommerce-management/">eCommerce management</Link> discipline, adapted to sites, catalogues and delegated administrators.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>Demand to reorder</Pill>
            <h2>Growth when half your buyers have procurement jobs</h2>
            <p className="lead">Named accounts, deep catalogues and reorder cycles give Oracle estates growth levers pure consumer brands would envy. Most are left idle.</p>
          </div>
          <div className="orc-lanes-grid">
            {lanes.map((lane) => (
              <article className="orc-lane-card" key={lane.title}>
                <Image
                  className="orc-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="orc-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="orc-lane-label-item">
                      <h4 className="orc-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right orc-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down orc-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="orc-closing">The methods behind each lane live on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-code" center>Build or migrate</Pill>
            <h2>How to build or migrate to Oracle CX Commerce</h2>
            <p className="lead">Whether you are implementing CX Commerce fresh, leaving ATG, or moving a Classic storefront toward OSF, the sequence matters more than the slideware: inventory, decide, phase, test in preview.</p>
          </div>
          <Image
            className="orc-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="orc-build-intro">Ten areas of build and migration work. Note what comes first — the customisation inventory and the order document, not the homepage design.</p>
          <div className="orc-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="orc-closing">Engineering process and QA in full sit on our <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section orc-page orc-navy">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">Two buyer types</Pill>
            <h2>Conversion for shoppers and approval chains alike</h2>
            <p className="lead">A consumer abandons a slow checkout; a buyer abandons an approval chain and phones your account manager. Both are conversion problems, measured separately.</p>
          </div>
          <div className="orc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="orc-journey-item">
                <h4 className="orc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right orc-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="orc-conv-grid">
            {conversionCards.map((c) => (
              <article className="orc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list orc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="orc-closing orc-closing-navy">Price groups and approvals are configurable enough to help or to humiliate. We change them against evidence, using the method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>Costs, itemised</Pill>
            <h2>Oracle Commerce licensing costs, and everything around them</h2>
            <p className="lead">Oracle does not publish a CX Commerce price list, and the subscription is only the first line. Here is the full cost stack we model before anyone signs or renews anything.</p>
          </div>
          <div className="orc-stack-grid">
            {stackCards.map((c) => (
              <article className="orc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="orc-closing">Every engagement starts by reading the order document against usage. Unused modules and environment sprawl are the closest thing enterprise commerce has to free money.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-diagram-project" center>Sequence</Pill>
            <h2>How we would take on your Oracle estate</h2>
            <p className="lead">Six stages, with the contract audit inside the first one — because a renewal date can matter more than a roadmap.</p>
          </div>
          <div className="orc-steps-grid">
            {steps.map((s) => (
              <article className="orc-step-card" key={s.num}>
                <p className="orc-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="orc-closing">On Oracle, the constraint is as often configuration or contract as traffic. The audit refuses to choose in advance.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-bullseye" center>Your situation</Pill>
            <h2>Start from the decision in front of you</h2>
            <p className="lead">Pick the decision actually in front of you: migrate, renegotiate, fix B2B, or leave well.</p>
          </div>
          <div className="orc-compare-head">
            <h4>The decision</h4>
            <h4>What we would do</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`orc-compare-row${i % 2 === 1 ? " orc-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-award" center>Our edge</Pill>
            <h2>Why enterprises hand us the Oracle contract too</h2>
            <p className="lead">Eight claims you can test in a first call, starting with our willingness to recommend a simpler platform.</p>
          </div>
          <div className="orc-why-grid">
            {whyUs.map((w, i) => (
              <article className="orc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-chart-line" center>Illustrative scenarios</Pill>
            <h2>What Oracle Commerce work looks like in practice</h2>
            <p className="lead">Three illustrative scenarios, clearly labelled — method instead of invented percentages.</p>
          </div>
          <div className="orc-case-grid">
            {cases.map((c) => (
              <article className="orc-case-card" key={c.name}>
                <Image
                  className="orc-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="orc-case-sub">{c.sub}</p>
                <div>
                  <p className="orc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="orc-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="orc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="orc-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="orc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="orc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="orc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row orc-case-btns">
            <Link className="btn" href="/case-studies/">
              Read our case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              Browse the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. FAQs */}
      <section className="section orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-circle-question" center>Contract questions</Pill>
            <h2>Oracle Commerce questions, answered from the order document</h2>
            <p className="lead">Subscriptions, ATG, OSF and exit terms. Broader questions live on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section orc-page final-cta-blue orc-cta">
        <div className="container">
          <h2>Read your Oracle estate before Oracle renews it</h2>
          <p className="lead">Book an Oracle estate audit. We will read the order document, inventory extensions and integrations, test B2B and consumer journeys, and name the two fixes worth funding first.</p>
          <div className="btn-row orc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Oracle estate audit
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See engagement pricing{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
