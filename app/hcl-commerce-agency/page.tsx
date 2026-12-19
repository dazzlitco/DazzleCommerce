import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "HCL Commerce Agency | WebSphere Commerce Modernisation",
  description: "HCL Commerce agency for ex-IBM WebSphere estates: V9 upgrades, React storefronts, Solr search, B2B punchout, licensing review and migration.",
  alternates: { canonical: "https://dazzlecommerce.com/hcl-commerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/hcl-commerce-agency/",
    siteName: "Dazzle Commerce",
    title: "HCL Commerce Agency | WebSphere Commerce Modernisation",
    description: "HCL Commerce agency for ex-IBM WebSphere estates: V9 upgrades, React storefronts, Solr search, B2B punchout, licensing review and migration.",
  },
  twitter: {
    card: "summary_large_image",
    title: "HCL Commerce Agency | WebSphere Commerce Modernisation",
    description: "HCL Commerce agency for ex-IBM WebSphere estates: V9 upgrades, React storefronts, Solr search, B2B punchout, licensing review and migration.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What exactly is HCL Commerce?",
    "a": "It is the platform formerly known as IBM WebSphere Commerce, acquired by HCL and developed since by HCLSoftware. Current releases — the V9 line and HCL Commerce+ positioning around it — move the old WebSphere-era estate toward containerised services, APIs and a React storefront, while keeping the deep catalogue, pricing and B2B machinery large retailers built on for decades."
  },
  {
    "q": "How much does HCL Commerce cost?",
    "a": "There is no public price list, and estates arrive with very different histories: IBM-era perpetual licences, HCL subscription arrangements, support tiers and licence metrics defined in your own agreement. Hosting or cloud infrastructure, upgrade projects and scarce specialist skills usually matter as much as the licence. We read the agreement against the deployed estate before renewal, rather than quoting a number invented for a web page."
  },
  {
    "q": "We are on WebSphere Commerce V7 or V8. Must we upgrade?",
    "a": "You must decide with eyes open. Older versions mean ageing Java and WebSphere Application Server stacks, shrinking skills, security patching pain and an Aurora storefront shoppers can feel. Upgrading to V9, replatforming, or running a deliberately contained estate while you exit are all defensible — drifting is not. We inventory customisations first, because they set the price of every option."
  },
  {
    "q": "Aurora or the React storefront?",
    "a": "Aurora, the JSP-era reference storefront, still trades for many retailers, but new investment generally belongs in HCL's React-based headless storefront or your own frontend over the APIs. The sensible path is usually phased: stabilise what trades, rebuild high-value journeys properly, and stop pouring design money into templates you intend to leave."
  },
  {
    "q": "Who is HCL Commerce actually for?",
    "a": "Large, complex retailers and B2B operations already built on it: extended sites, multiple catalogues and currencies, contract pricing, punchout procurement, dynamic kits and promotions of real intricacy. Few businesses should choose it fresh over simpler platforms, and we will say that plainly. The valuable question is usually how to modernise or leave an estate you already own."
  },
  {
    "q": "Can you find people who still know this platform?",
    "a": "That scarcity is the industry's open secret: WebSphere Commerce skills retired, retrained or got expensive. Our model is to document the estate so knowledge lives in the business, automate the routine, and reserve scarce specialists for work that genuinely needs them — instead of renting memory by the day forever."
  },
  {
    "q": "What happens to Solr search and merchandising in a modernisation?",
    "a": "Search based on Solr, with years of relevancy rules, e-spots and precision-marketing logic, is often where trading knowledge hides. We extract and judge those rules before any upgrade or replatform, so merchandisers do not discover after launch that the new shop cannot do what the old one did every Christmas."
  },
  {
    "q": "Can you migrate us away from HCL Commerce?",
    "a": "Yes, and sometimes that is the right answer. Catalogues, contracts, customers, order history, promotions logic and URLs are mapped to the destination, integrations re-pointed, and rankings protected per language. The customisations that made WebSphere Commerce yours are exactly what must be understood before anything moves."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-building",
    "value": "Ex-IBM",
    "label": "WebSphere Commerce lineage"
  },
  {
    "icon": "fa-solid fa-cubes",
    "value": "V9",
    "label": "Containerised, API-first direction"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "React",
    "label": "Storefront beyond Aurora"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "Documented",
    "label": "Knowledge back in the business"
  }
];

const heroChecks = [
  "Customisations inventoried before options are priced — in a WebSphere-era estate, they are the price of upgrading, staying or leaving",
  "Trading knowledge rescued from Solr rules, e-spots and promotions logic before any modernisation touches it",
  "Licence and support read against the deployed estate, whether your paperwork began with IBM or with HCLSoftware"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "V7 habits in a V9 world",
    "body": "An estate several releases behind, where every security patch and browser change becomes a project."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Custom Java without authors",
    "body": "WebSphere-era extensions the business depends on, written by people who left a decade ago."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Aurora showing its age",
    "body": "JSP templates, slow pages and a mobile experience shoppers compare with everyone else."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Management Center as oral tradition",
    "body": "Catalogue and promotion work only two employees know how to do, neither of them documented."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Solr rules nobody dares touch",
    "body": "Years of relevancy and e-spot logic that trades Christmas well and explains itself to no one."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Extended sites, extended drift",
    "body": "Stores, catalogues and currencies multiplied until governance gave up keeping track."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Punchout and contracts by exception",
    "body": "B2B procurement integrations maintained by heroics whenever a key account complains."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "DB2 and infrastructure archaeology",
    "body": "Databases, application servers and batch jobs whose original sizing reasons are lost."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Specialists at scarcity prices",
    "body": "Day rates set by how few WebSphere Commerce people remain, not by the work in hand."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Upgrade quotes without inventories",
    "body": "Vendors pricing a V9 move before anyone has counted the customisations being moved."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Promotions too clever to test",
    "body": "Dynamic kits and stacked offers nobody can fully simulate before a peak weekend."
  },
  {
    "icon": "fa-solid fa-lock",
    "title": "Modernisation as architecture theatre",
    "body": "Container diagrams admired in meetings while the shop trades exactly as before."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "HCL Commerce Trading Management",
    "href": "/ecommerce-management/",
    "body": "Catalogues, contracts, promotions and extended sites run weekly, with the knowledge written down."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing for Complex Ranges",
    "href": "/ecommerce-marketing/",
    "body": "Campaigns across brands, sites and account segments that respect contract pricing and eligibility."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "SEO Through Upgrades",
    "href": "/ecommerce-seo/",
    "body": "URL, canonical and language protection when storefronts change, plus catalogue SEO at scale."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Paid Media off Governed Feeds",
    "href": "/ecommerce-ppc/",
    "body": "Search and Shopping built on catalogue data cleansed of a decade of drift."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "CRO Beyond Aurora",
    "href": "/conversion-rate-optimization/",
    "body": "High-value journeys rebuilt and tested, whether on React or a stabilised existing storefront."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Retention and Reorder",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle and B2B replenishment programmes using contract and order history the estate already holds."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "V9 Upgrades & React Storefronts",
    "href": "/ecommerce-development/",
    "body": "Containerised modernisation, API work and headless frontends, phased around trading."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Content and Catalogue Governance",
    "href": "/ecommerce-creative-content/",
    "body": "Product data, technical content and taxonomy cleaned once and governed thereafter."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalogues & Extended Sites",
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working on a piece at a workbench",
    "items": [
      "Master and sales catalogues kept in deliberate shape",
      "Contracts, price rules and eligibility where the platform can use them",
      "Attributes governed so Solr and filters stay honest",
      "Site and currency drift caught before customers do"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Promotions & Merchandising",
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "items": [
      "E-spots, relevancy rules and campaigns documented, not remembered",
      "Dynamic kits and stacked offers tested before peaks",
      "Management Center work shared beyond two heroes"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Procurement",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing an online store category page with product cards",
    "items": [
      "Punchout, EDI and ERP flows monitored as revenue, not plumbing",
      "Inventory, tax and payment breaks flagged each morning",
      "Batch jobs owned, timed and explained"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting With a Memory",
    "img": "/images/ret-report.webp",
    "alt": "Laptop showing analytics charts and bar graphs on a desk",
    "items": [
      "Revenue by site, catalogue, account and channel",
      "Licence and infrastructure cost beside trading results",
      "An estate register that survives staff changes"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "Catalogue SEO",
      "Feeds",
      "Account demand"
    ],
    "title": "Demand",
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator filming a fashion video on a camera",
    "body": "Decades of catalogue depth and named B2B accounts are assets. Clean data and protected URLs turn them back into search and campaign performance."
  },
  {
    "labels": [
      "React journeys",
      "Solr tuning",
      "Checkout"
    ],
    "title": "Conversion",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "body": "Shoppers judge you against modern storefronts; buyers judge contract accuracy. We rebuild the journeys that matter and tune the search merchandisers rely on."
  },
  {
    "labels": [
      "Reorder",
      "Contracts",
      "Lifecycle"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ret-email.webp",
    "alt": "Hand holding a phone showing an email inbox beside a coffee cup",
    "body": "Punchout buyers, replenishment cycles and contract renewals are the cheapest revenue in the estate — once someone is actually managing them."
  }
];

const buildItemsA = [
  "Customisation and integration inventory across the WebSphere-era estate",
  "V9 upgrade, replatform or contained-run options priced from that inventory",
  "Containerised deployment and environment design with HCLSoftware releases",
  "React headless storefront builds, phased journey by journey",
  "Data migration: catalogues, contracts, customers, promotions logic, URLs"
];

const buildItemsB = [
  "Solr search, relevancy rules and e-spots extracted, judged and rebuilt",
  "ERP, PIM, warehouse, tax, payment and punchout integrations by API",
  "B2B configuration: contracts, approvals, dynamic kits and procurement",
  "Performance work on real devices, not lab machines in the data centre",
  "Upgrade, patching and release discipline with named owners and rollback"
];

const journeyLabels = [
  "Site & catalogue",
  "Solr search",
  "Contract price",
  "Kit or cart",
  "Punchout / checkout",
  "Order in ERP"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Find it in a deep catalogue",
    "items": [
      "Solr relevancy tuned on real queries",
      "Facets that match how buyers specify",
      "E-spots used deliberately, not decoratively"
    ]
  },
  {
    "title": "Trust the price",
    "items": [
      "Contract and promotion maths shown clearly",
      "Dynamic kits that explain themselves",
      "Stock and lead time before commitment"
    ]
  },
  {
    "title": "Buy without archaeology",
    "items": [
      "Modern journeys where Aurora hurts most",
      "Punchout that returns clean carts to procurement",
      "Approvals matched to real authority"
    ]
  },
  {
    "title": "Come back easily",
    "items": [
      "Order history and lists worth reusing",
      "Replenishment and contract renewal prompts",
      "Consumer checkout kept ordinary and fast"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Licence & Support",
    "items": [
      "IBM-era or HCL terms in your own agreement",
      "Metrics, tiers and environments actually deployed",
      "Renewal dates known before they are urgent"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "The Upgrade Question",
    "items": [
      "V7 or V8 to V9 scope set by customisations",
      "React storefront versus Aurora stabilisation",
      "Replatform costed as a real alternative"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Infrastructure",
    "items": [
      "Containers, databases and application servers",
      "Cloud or hosted running costs, honestly loaded",
      "Batch and integration middleware licences"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Scarce Skills",
    "items": [
      "Specialist day rates and key-person risk",
      "Documentation that reduces both",
      "Training so routine work comes home"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Running and Leaving",
    "items": [
      "Patching, releases and peak capacity",
      "Search, reviews and marketing tools around the core",
      "Data extraction understood while you still own the estate"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Estate archaeology",
    "body": "Versions, customisations, Solr rules, integrations, licence and trading performance — documented in one register you keep."
  },
  {
    "num": "02",
    "title": "Upgrade, contain or leave",
    "body": "Each option priced from the inventory, including the answer HCL would not choose for you."
  },
  {
    "num": "03",
    "title": "A phased modernisation plan",
    "body": "Trading protected first, high-value journeys next, with peak season treated as immovable."
  },
  {
    "num": "04",
    "title": "Build in staging, test like peak",
    "body": "Promotions, punchout and contracts simulated before customers and key accounts meet them."
  },
  {
    "num": "05",
    "title": "Measure trading, not diagrams",
    "body": "Conversion, reorder and account revenue beside licence and infrastructure cost."
  },
  {
    "num": "06",
    "title": "Hand knowledge back",
    "body": "Documentation, training and governance so the estate no longer depends on memory."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Upgrade to V9",
    "fit": "Inventory-led scope, containerised deployment and storefront phasing around peak."
  },
  {
    "goal": "Escape Aurora gradually",
    "fit": "React journeys where revenue justifies them, stabilisation where it does not."
  },
  {
    "goal": "Understand what we own",
    "fit": "A customisation, rules and integration register your team can actually use."
  },
  {
    "goal": "Renegotiate licence and support",
    "fit": "Deployed estate versus agreement, assembled before the renewal conversation."
  },
  {
    "goal": "Fix Solr and merchandising",
    "fit": "Relevancy, e-spots and promotion logic tuned and documented."
  },
  {
    "goal": "Make B2B procurement reliable",
    "fit": "Punchout, contracts and approvals monitored as revenue systems."
  },
  {
    "goal": "Cut key-person risk",
    "fit": "Management Center knowledge documented, shared and trained."
  },
  {
    "goal": "Replatform away well",
    "fit": "Data, logic and URL mapping to the destination, rankings and accounts protected."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "We start with archaeology",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No vendor loyalty",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Trading knowledge respected",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Documentation as deliverable",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Peak season is immovable",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "B2B plumbing treated as revenue",
    "items": []
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "Honest about fresh choices",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Costs beside revenue",
    "items": []
  }
];

const whyUsBodies = [
  "In WebSphere-era estates the inventory is the strategy. Options priced without one are fiction.",
  "Upgrade, contain or leave are all answers we are willing to recommend and execute.",
  "Solr rules and e-spots encode years of merchandising. We rescue them before touching architecture.",
  "Knowledge returned to the business, so scarcity stops setting your day rates.",
  "Modernisation phased around Christmas and contract cycles, not vendor quarters.",
  "Punchout and EDI monitored with the seriousness of a checkout.",
  "Few should pick HCL Commerce new. Owning it well, or leaving it well, is the real work.",
  "Licence, infrastructure and skills reported next to trading, every month."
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
    "name": "Illustrative: a department-store estate",
    "sub": "HCL Commerce — V8 estate, peak-dependent",
    "img": "/images/aus-ind-auto.webp",
    "alt": "A car presented for sale in bright light",
    "challenge": "Extended sites, Aurora templates and promotion logic only two employees can operate, with Christmas approaching.",
    "services": "Estate inventory, storefront phasing and knowledge capture.",
    "strategy": "Stabilise trading first, document the rules, and rebuild high-value journeys after peak.",
    "execution": "Customisation register, Solr rule extraction, staging tests and a phased React plan.",
    "result": "An illustrative scenario, not a client result: modernisation that begins by protecting the season that pays for it.",
    "metrics": [
      {
        "value": "Peak first",
        "label": "Sequencing"
      },
      {
        "value": "Rules rescued",
        "label": "Solr and e-spots"
      },
      {
        "value": "Written down",
        "label": "Key-person risk"
      }
    ]
  },
  {
    "name": "Illustrative: a B2B distributor",
    "sub": "HCL Commerce — contracts and punchout",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "challenge": "Key accounts ordering by phone because punchout carts and contract prices cannot be trusted.",
    "services": "B2B configuration, integration monitoring and catalogue governance.",
    "strategy": "Fix contract data at source, monitor procurement flows daily, and retrain buyers on self-service.",
    "execution": "Price-rule audit, punchout testing with real accounts and exception reporting.",
    "result": "Illustrative only: procurement plumbing treated with checkout seriousness.",
    "metrics": [
      {
        "value": "Contract truth",
        "label": "Data first"
      },
      {
        "value": "Daily",
        "label": "Exception watch"
      },
      {
        "value": "Self-service",
        "label": "Buyer goal"
      }
    ]
  },
  {
    "name": "Illustrative: a heritage brand",
    "sub": "HCL Commerce — upgrade or leave",
    "img": "/images/bty-socialproof.webp",
    "alt": "Customer showing her skin after a skincare routine",
    "challenge": "An IBM-era licence, scarce skills and upgrade quotes that arrived before anyone counted the customisations.",
    "services": "Options assessment and migration planning.",
    "strategy": "Inventory everything, then price V9, containment and replatforming from the same evidence.",
    "execution": "Estate archaeology, logic mapping and a board-ready comparison.",
    "result": "An example of method, not measured results: a decision made from an inventory instead of a sales cycle.",
    "metrics": [
      {
        "value": "Three options",
        "label": "Priced fairly"
      },
      {
        "value": "One inventory",
        "label": "Evidence base"
      },
      {
        "value": "No drift",
        "label": "Decision made"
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
    <div className="hcl-card-head">
      <span className="hcl-tile hcl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function HclCommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hcl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">HCL Commerce, ex-IBM</Pill>
              <h1>An HCL Commerce Agency for WebSphere-Era Estates Deciding What Next</h1>
              <p className="lead">HCL Commerce is IBM WebSphere Commerce under HCLSoftware: decades of catalogue, contract and promotion machinery, now pointed toward containerised V9 releases, APIs and React storefronts. The estates are valuable and the knowledge is fragile. We modernise, run or exit them — starting with what you actually own.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hcl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an HCL estate audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  Pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hcl-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A forklift moving pallets through a distribution warehouse"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hcl-hero-stats">
                {heroStats.map((s) => (
                  <div className="hcl-hero-stat" key={s.label}>
                    <span className="hcl-hero-stat-icon">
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
      <section className="section hcl-page">
        <div className="container">
          <div className="hcl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>Where estates age</Pill>
            <h2>How WebSphere-era estates quietly become expensive</h2>
            <p className="lead">Ageing versions, undocumented Java, Solr rules nobody dares touch and specialists at scarcity prices. The licence is seldom the largest cost of standing still.</p>
          </div>
          <div className="hcl-prob-grid">
            {problems.map((p) => (
              <article className="hcl-prob-card" key={p.title}>
                <span className="hcl-tile hcl-tile-orange hcl-tile-lg">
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
      <section className="section section-soft hcl-page">
        <div className="container">
          <div className="hcl-head">
            <Pill icon="fa-solid fa-layer-group" center>The work</Pill>
            <h2>HCL Commerce services, archaeology to React</h2>
            <p className="lead">Eight services in estate order: inventory and trading stability first, architecture once the evidence supports it.</p>
          </div>
          <div className="hcl-services-grid">
            {services.map((s) => (
              <article className="hcl-service-card" key={s.num}>
                <p className="hcl-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="hcl-closing">Not sure whether to upgrade or leave? An <Link href="/contact/">HCL estate audit</Link> prices both from one inventory. Engagement shapes are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft hcl-page">
        <div className="container">
          <div className="hcl-head">
            <Pill icon="fa-solid fa-compass" center>Weekly operation</Pill>
            <h2>Running catalogues, contracts and e-spots weekly</h2>
            <p className="lead">Catalogues, contracts, promotions and punchout, tended weekly and written down — so the estate survives holidays and resignations.</p>
          </div>
          <div className="hcl-ops-grid">
            {opsCards.map((c) => (
              <article className="hcl-ops-card" key={c.title}>
                <Image
                  className="hcl-card-img"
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
          <p className="hcl-closing">It is our <Link href="/ecommerce-management/">eCommerce management</Link> discipline, adapted to extended sites and Management Center realities.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section hcl-page">
        <div className="container">
          <div className="hcl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>Depth to demand</Pill>
            <h2>Growth from catalogue depth you already own</h2>
            <p className="lead">Deep catalogues, named accounts and reorder cycles are already paid for. Clean data and reliable procurement turn them back into growth.</p>
          </div>
          <div className="hcl-lanes-grid">
            {lanes.map((lane) => (
              <article className="hcl-lane-card" key={lane.title}>
                <Image
                  className="hcl-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="hcl-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="hcl-lane-label-item">
                      <h4 className="hcl-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right hcl-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down hcl-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="hcl-closing">Method detail lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft hcl-page">
        <div className="container">
          <div className="hcl-head">
            <Pill icon="fa-solid fa-code" center>Upgrade or leave</Pill>
            <h2>How to build, upgrade or migrate from HCL Commerce</h2>
            <p className="lead">Building on HCL Commerce today usually means upgrading toward V9, replacing Aurora journeys with React, or migrating away well. All three start the same way: count the customisations.</p>
          </div>
          <Image
            className="hcl-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="hcl-build-intro">Ten areas of upgrade and migration work. Architecture appears after archaeology, deliberately.</p>
          <div className="hcl-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="hcl-closing">How we engineer, test and release is set out on our <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section hcl-page hcl-navy">
        <div className="container">
          <div className="hcl-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">Modern journeys</Pill>
            <h2>Conversion when Aurora meets modern expectations</h2>
            <p className="lead">Consumers compare you with modern storefronts; procurement compares your punchout cart with the contract they signed. Both journeys get measured.</p>
          </div>
          <div className="hcl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hcl-journey-item">
                <h4 className="hcl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right hcl-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hcl-conv-grid">
            {conversionCards.map((c) => (
              <article className="hcl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hcl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hcl-closing hcl-closing-navy">Promotion and price logic this intricate must be changed against evidence, using the method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section hcl-page">
        <div className="container">
          <div className="hcl-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>Costs, itemised</Pill>
            <h2>HCL Commerce licensing costs, skills and infrastructure</h2>
            <p className="lead">No public price list exists, and your paperwork may begin with IBM. Licence, infrastructure, scarce skills and the upgrade itself form the real bill — here it is, itemised.</p>
          </div>
          <div className="hcl-stack-grid">
            {stackCards.map((c) => (
              <article className="hcl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hcl-closing">Reading the agreement against the deployed estate routinely finds environments, tiers and tools nobody uses. That is the cheapest modernisation funding available.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft hcl-page">
        <div className="container">
          <div className="hcl-head">
            <Pill icon="fa-solid fa-diagram-project" center>Sequence</Pill>
            <h2>How we would take on your heritage estate</h2>
            <p className="lead">Six stages from archaeology to knowledge handed back, with peak season treated as immovable throughout.</p>
          </div>
          <div className="hcl-steps-grid">
            {steps.map((s) => (
              <article className="hcl-step-card" key={s.num}>
                <p className="hcl-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="hcl-closing">On HCL Commerce the constraint is often memory — who knows how the estate works. The audit writes it down first.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section hcl-page">
        <div className="container">
          <div className="hcl-head">
            <Pill icon="fa-solid fa-bullseye" center>Your situation</Pill>
            <h2>Start from the decision, not the diagram</h2>
            <p className="lead">Pick the decision in front of the board: upgrade, contain, fix B2B, or replatform.</p>
          </div>
          <div className="hcl-compare-head">
            <h4>The decision</h4>
            <h4>What we would do</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`hcl-compare-row${i % 2 === 1 ? " hcl-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft hcl-page">
        <div className="container">
          <div className="hcl-head">
            <Pill icon="fa-solid fa-award" center>Our edge</Pill>
            <h2>Why estates trust us with their history</h2>
            <p className="lead">Eight claims you can test in a first call, starting with our lack of vendor loyalty.</p>
          </div>
          <div className="hcl-why-grid">
            {whyUs.map((w, i) => (
              <article className="hcl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section hcl-page">
        <div className="container">
          <div className="hcl-head">
            <Pill icon="fa-solid fa-chart-line" center>Illustrative scenarios</Pill>
            <h2>What HCL Commerce work looks like in practice</h2>
            <p className="lead">Three labelled illustrations of method; no percentages were invented to decorate them.</p>
          </div>
          <div className="hcl-case-grid">
            {cases.map((c) => (
              <article className="hcl-case-card" key={c.name}>
                <Image
                  className="hcl-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="hcl-case-sub">{c.sub}</p>
                <div>
                  <p className="hcl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hcl-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hcl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hcl-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="hcl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="hcl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hcl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hcl-case-btns">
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
      <section className="section hcl-page">
        <div className="container">
          <div className="hcl-head">
            <Pill icon="fa-solid fa-circle-question" center>Estate questions</Pill>
            <h2>HCL Commerce questions, answered from the estate</h2>
            <p className="lead">Versions, licences, Aurora and exit routes. Broader questions live on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section hcl-page final-cta-blue hcl-cta">
        <div className="container">
          <h2>Inventory the estate before anyone prices its future</h2>
          <p className="lead">Book an HCL estate audit. We will inventory customisations, rules, integrations and licence, test the journeys that matter, and price upgrading, containing or leaving from the same evidence.</p>
          <div className="btn-row hcl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an HCL estate audit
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
