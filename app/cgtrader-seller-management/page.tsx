import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "CGTrader Seller Management | 3D Model Marketplace",
  description: "CGTrader seller management for 3D artists: royalty levels in general, editorial quality, IP and trademark risk, search, pricing and custom job leads.",
  alternates: { canonical: "https://dazzlecommerce.com/cgtrader-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/cgtrader-seller-management/",
    siteName: "Dazzle Commerce",
    title: "CGTrader Seller Management | 3D Model Marketplace",
    description: "CGTrader seller management for 3D artists: royalty levels in general, editorial quality, IP and trademark risk, search, pricing and custom job leads.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CGTrader Seller Management | 3D Model Marketplace",
    description: "CGTrader seller management for 3D artists: royalty levels in general, editorial quality, IP and trademark risk, search, pricing and custom job leads.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do royalty levels work?",
    "a": "In general terms CGTrader's royalty depends on seller level and sales history under its current terms, so sustained selling improves your share. We model from the terms in force and plan catalogue growth with the level mechanics in mind, without quoting percentages that may move."
  },
  {
    "q": "Can we sell models of branded cars and products?",
    "a": "That is where catalogues get hurt. Trademarks, trade dress and likenesses carry real takedown and legal risk whatever other sellers appear to do. We audit risk model by model and build value on work you actually own."
  },
  {
    "q": "What does editorial quality mean in practice?",
    "a": "Models are checked against current quality expectations — presentation, topology, materials, formats and description accuracy. We prepare to the standard and fix rejections properly rather than resubmitting and hoping."
  },
  {
    "q": "Why do good models not sell?",
    "a": "Usually search and evidence: titles buyers do not type, missing formats, no wireframes, vague poly counts, or a price set against the wrong comparison set. In a huge library, undiscoverable and absent are the same thing."
  },
  {
    "q": "Should we chase sales and discounts?",
    "a": "With maths, not reflexes. Discounts interact with royalty levels and train buyers to wait. We test price and sale participation per category and measure net, not units."
  },
  {
    "q": "What about custom jobs?",
    "a": "A serious second line for many artists: buyers who find your catalogue often need something adjacent made. We set up brief, pricing, revision and rights discipline so custom work pays like a studio, not a favour."
  },
  {
    "q": "Print-ready, real-time or high-poly?",
    "a": "Different buyers, different standards, different support. We choose per model deliberately — watertight print files, game budgets and subdivision hero models are not one product with three tags."
  },
  {
    "q": "Can the same models go to TurboSquid and Fab?",
    "a": "Often, subject to each marketplace's current terms, exclusivity choices and your rights. Each channel wants different packaging and evidence, and we sequence them so quality holds."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-layer-group",
    "value": "Search-led",
    "label": "Buyers arrive with a brief"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Levelled",
    "label": "Royalties reward selling"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Editorial",
    "label": "Quality is checked"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Two lines",
    "label": "Models and custom jobs"
  }
];

const heroChecks = [
  "Royalty levels, fees and sale mechanics modelled from CGTrader's current terms in general — never from a remembered percentage",
  "Trademark and IP risk audited model by model, because a catalogue built on other people's brands is rented, not owned",
  "Topology, formats, UVs, materials and scene evidence documented so a buyer on deadline can say yes without emailing you"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A dumping ground catalogue",
    "body": "Old files uploaded with old standards and no documentation."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Trademarked models as strategy",
    "body": "Revenue rented from brands that can end it with a complaint."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles nobody searches",
    "body": "Artistic names where buyers type object, format and use."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Wireframes withheld",
    "body": "Topology hidden, so serious buyers assume the worst."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Formats that do not open",
    "body": "Exports nobody tested, textures unlinked, scale wrong."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Poly counts by fiction",
    "body": "Budgets that collapse the moment a scene loads."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Royalty levels ignored",
    "body": "Pricing set without the level and sale mechanics in it."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Discounting by reflex",
    "body": "Every sale joined, net never measured."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "One render, no evidence",
    "body": "A beauty shot with no turntable, UVs or scene proof."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Custom jobs priced as favours",
    "body": "Revisions endless, rights vague, deadline yours alone."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Categories and tags stuffed",
    "body": "Visibility chased in ways editorial review punishes."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No catalogue plan",
    "body": "Random models instead of sets buyers complete."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "CGTrader Seller & Editorial Management",
    "body": "Account, levels, submissions, quality fixes and catalogue administration.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Model Packaging & Formats",
    "body": "Tested exports, linked textures, correct scale and honest technical specs."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "CGTrader Search & Discovery",
    "body": "Titles, categories and tags in the language buyers with deadlines use.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing, Royalties & Sales",
    "body": "Prices modelled against royalty levels, discounts and comparison sets.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Catalogue & Set Planning",
    "body": "Sets and series buyers complete, instead of random one-off models."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Renders, Turntables & Evidence",
    "body": "Wireframes, UVs, turntables and scene proof alongside the hero render.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Custom Job Pipeline",
    "body": "Briefs, pricing, revisions and rights for commissioned work.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Net per model and routing between CGTrader, TurboSquid, Fab and direct.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand and comparison sets for vehicles, architecture, furniture, characters, electronics, print-ready and real-time models",
      "Current review, licence and programme terms, read in full",
      "What studios, architects, advertisers, game teams and print buyers complain about in rival reviews"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Catalogue Content",
    "items": [
      "Technical specs a buyer can verify: clean topology, real UVs, honest poly counts, working materials and formats that open as advertised",
      "Known limits stated before purchase, not discovered after",
      "Version, format and dependency information kept current",
      "Licence scope explained in plain language"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Flagship, supporting and long-tail work separated",
      "Sets and series buyers can complete",
      "Retired or risky items removed, not left to define you",
      "One source of truth for files, versions and rights"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Refunds, tickets and reviews traced to causes",
      "Evidence and documentation rebuilt where buyers stall",
      "Prices tested against the real comparison set",
      "Updates shipped on a cadence buyers can see"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "CGTrader's editorial and quality review prepared for, findings fixed at the root",
    "Format requests, scene questions, custom-job briefs and revision expectations handled to a response standard",
    "Files, versions and rights records kept in one place"
  ],
  [
    "Delivery checked: files that open in the stated software with textures linked and scale correct",
    "Enquiries qualified before they consume a week",
    "Reviews read as product research, not insults"
  ],
  [
    "Proceeds reconciled against fees, refunds and labour",
    "Reporting on net per item and support load",
    "Exceptions — IP, breakage, disputes — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Titles built around object, style, format, poly count, rigging, print-readiness and use case",
    "Categories and tags accurate, never stuffed",
    "Series and sets that answer a whole brief"
  ],
  [
    "Evidence that earns the click and the sale",
    "Fresh updates where the platform rewards them",
    "Reviews protected by fixing causes, not arguing"
  ],
  [
    "Rival catalogues tracked category by category",
    "Buyer language harvested from briefs and tickets",
    "No keyword baiting or mislabelled content"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility options only where offered and economical",
    "Price and evidence fixed before promotion, always",
    "Demand from marketplace sales, advertising and game production cycles, and print demand met with ready catalogue"
  ],
  [
    "Sales and discounts joined with margin maths",
    "Flagships promoted, weak items fixed or retired",
    "Direct and community traffic where terms allow"
  ],
  [
    "In the model: royalty levels under current terms, sale discounting, refunds and the labour in updates and custom work",
    "Budget split across channels by net, not habit",
    "Measured on net per item, never downloads alone"
  ]
];

const healthLists: string[][] = [
  [
    "Standing with CGTrader's editorial and quality review monitored",
    "Watched closely: trademarked brands, likenesses, copied designs and textures or HDRIs you cannot redistribute",
    "Licence labels checked against actual rights"
  ],
  [
    "Refunds analysed by cause, with process fixes",
    "Provenance records kept for every element",
    "Suspicious or copied work refused, always"
  ],
  [
    "Tax and payout reporting under current rules",
    "Term and programme changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/tro-analytics.webp",
    "alt": "Desk with monitors showing analytics charts and dashboards",
    "title": "Hero renders"
  },
  {
    "img": "/images/ebay-tile-branding.webp",
    "alt": "Desk with laptop, tablet, colour swatches and a hand sketching",
    "title": "Wireframes & topology"
  },
  {
    "img": "/images/careers-life-creative-work.webp",
    "alt": "Designers collaborating around a table with sketches and laptops",
    "title": "UVs & materials"
  },
  {
    "img": "/images/elc-insight-seo.webp",
    "alt": "A desk with a monitor, keyboard and headphones under pink light",
    "title": "Turntables"
  },
  {
    "img": "/images/ecommerce-creative-content-ad-banners.webp",
    "alt": "A hand holding a stylus over an open illustrated book beside a drawing tablet",
    "title": "Architecture & interiors"
  },
  {
    "img": "/images/daraz-tile-store.webp",
    "alt": "A designer reviewing headphone product graphics on a monitor",
    "title": "Products & vehicles"
  },
  {
    "img": "/images/walmart-tile-lifestyle.webp",
    "alt": "A styled interior corner with a console table and wine shelving",
    "title": "Print-ready proof"
  },
  {
    "img": "/images/ecommerce-web-design-hero.webp",
    "alt": "Two people reviewing a design on a desktop screen",
    "title": "Custom job briefs"
  }
];

const creativeLists: string[][] = [
  [
    "Hero image that survives a thumbnail grid",
    "Technical evidence: wireframes, specs, scale or setup",
    "The work in context, in a real project or scene",
    "Limits and requirements shown, not hidden"
  ],
  [
    "Colour and finish kept truthful",
    "Consistent presentation across a series",
    "Video or turntable where motion is the point",
    "No render promising what the files do not deliver"
  ]
];

const journeyLabels = [
  "Search",
  "Evidence",
  "Licence check",
  "In production"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Priced against the real CGTrader comparison set",
      "Licence scope matched to buyer need",
      "Categories where quality actually pays"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Specs, formats and versions verifiable",
      "Technical evidence beside the hero image",
      "Known limits stated plainly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Clean rights: no trademarked brands, likenesses, copied designs and textures or HDRIs you cannot redistribute",
      "Documentation that answers before tickets",
      "A changelog that proves the catalogue lives"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Support for format requests, scene questions, custom-job briefs and revision expectations",
      "Updates before complaints write the roadmap",
      "Enquiries answered at buyer speed"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Rights check",
  "Catalogue ready",
  "Launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Channel Calendar",
    "items": [
      "Marketplace sales, advertising and game production cycles, and print demand",
      "Catalogue and evidence ready before the window",
      "Support capacity planned for the wave after"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Discounts modelled against current terms",
      "Flagships and long tail treated differently",
      "Prices restored deliberately after events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Buyer Traffic",
    "items": [
      "Sets completed where briefs demand them",
      "Community and direct traffic where terms allow",
      "No mislabelled or bait content"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after fees, refunds and support",
      "Tickets and reviews traced to fixes",
      "Learnings fed into the next release"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Quality, rights, formats, search and net per item on CGTrader. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category demand and current terms, plus a model with support labour in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A release calendar, with channel, licence and price decided per range."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Packaging, evidence and documentation fixed before promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Timing around marketplace sales, advertising and game production cycles, and print demand, within platform rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Standing, tickets and net monitored weekly, then more ranges where the model works."
  }
];

const fitRows = [
  {
    "goal": "Pass the gate properly",
    "fit": "Preparation for CGTrader's editorial and quality review — the decision remains the platform's."
  },
  {
    "goal": "Stop IP risk",
    "fit": "Provenance records and audits covering trademarked brands, likenesses, copied designs and textures or HDRIs you cannot redistribute."
  },
  {
    "goal": "Be found by buyers",
    "fit": "Search built around object, style, format, poly count, rigging, print-readiness and use case."
  },
  {
    "goal": "Price with maths",
    "fit": "Models including royalty levels under current terms, sale discounting, refunds and the labour in updates and custom work."
  },
  {
    "goal": "Cut support load",
    "fit": "Documentation and evidence that answer recurring questions first."
  },
  {
    "goal": "Licence without leaking value",
    "fit": "Cgtrader licence terms and permitted-use rules, matched to what buyers actually do."
  },
  {
    "goal": "Survive updates",
    "fit": "Version and format discipline with an honest cadence."
  },
  {
    "goal": "Choose the right channel",
    "fit": "CGTrader for what it does best, other libraries and direct for the rest."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Catalogue-First Thinking",
    "body": "We run CGTrader as a production-supply business, not a file upload."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Gates",
    "body": "No promised acceptance, certification, featuring or sales; we prepare and say so."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Rights Discipline",
    "body": "Provenance and licences treated as part of the product."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Reviews, refunds and tickets monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Releases planned while files can still be tested."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per item and support load drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after fees, refunds and labour — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Marketplaces, direct and custom work, each used for what it is good at."
  }
];

type CaseStudy = {
  name: string;
  href?: string;
  sub: string;
  img: string;
  alt: string;
  gallery: string;
  challenge: string;
  services: string;
  strategy: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    "name": "Architectural model studio",
    "sub": "CGTrader — architecture & furniture",
    "img": "/images/jumia-tile-spec.webp",
    "alt": "A designer working with a tablet and colour swatches beside a laptop",
    "gallery": "Sets buyers complete",
    "challenge": "Good interiors scattered as unfindable one-offs.",
    "services": "Catalogue planning, search and evidence.",
    "strategy": "Room sets, buyer-language titles, wireframes and tested formats.",
    "result": "Better discovery and larger baskets.",
    "metrics": [
      {
        "value": "Better",
        "label": "Discovery"
      },
      {
        "value": "Larger",
        "label": "Baskets"
      },
      {
        "value": "Fewer",
        "label": "Refunds"
      }
    ]
  },
  {
    "name": "Product modeller",
    "sub": "CGTrader — electronics & products",
    "img": "/images/squarespace-hero.webp",
    "alt": "Two monitors on a wooden desk in a design studio",
    "gallery": "Rights cleaned",
    "challenge": "Revenue leaning on trademarked products and luck.",
    "services": "IP audit, original catalogue and pricing.",
    "strategy": "Risky models retired, unbranded series built, royalty-aware prices.",
    "result": "A catalogue the artist actually owned.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Catalogue"
      },
      {
        "value": "Steadier",
        "label": "Income"
      },
      {
        "value": "Cleaner",
        "label": "Rights"
      }
    ]
  },
  {
    "name": "Print and character artist",
    "sub": "CGTrader — print-ready & custom",
    "img": "/images/marketplace-management-marketing-expansion.webp",
    "alt": "A designer working with a drawing tablet and colour swatches",
    "gallery": "Custom jobs disciplined",
    "challenge": "Print files with errors and commissions priced as favours.",
    "services": "Print standards, brief and revision process.",
    "strategy": "Watertight checks, scale evidence, studio terms for custom work.",
    "result": "Fewer failed prints and paid revisions.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Failures"
      },
      {
        "value": "Better",
        "label": "Custom net"
      },
      {
        "value": "Clearer",
        "label": "Terms"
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
    <div className="cgt-card-head">
      <span className="cgt-tile cgt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cgt-list-card">
      <div className="cgt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CGTraderSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cgt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">CGTrader Seller Management</Pill>
              <h1>CGTrader Seller Management for 3D Model Artists</h1>
              <p className="lead">CGTrader is a vast, search-driven library of 3D models where a buyer with a deadline types what they need and compares topology, formats, price and trust in minutes. That scale is the opportunity and the trap: thousands of near-identical chairs, cars and characters, royalty levels that reward sustained selling, editorial quality bars, and a long tail of trademarked models that can vanish with a complaint. Artists who treat it as a dumping ground for old files earn accordingly. We manage CGTrader as a catalogue business — models built and documented to a standard, rights kept clean, search worked properly, and custom-job enquiries treated as the second revenue line they are.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cgt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a CGTrader audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cgt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/cmpseo-headless.webp"
                  alt="A developer workspace with code and design tools"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cgt-hero-stats">
                {heroStats.map((s) => (
                  <div className="cgt-hero-stat" key={s.label}>
                    <span className="cgt-hero-stat-icon">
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
      <section className="section cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>CGTrader seller challenges we solve</h2>
            <p className="lead">In a library this large, buyers do not investigate vague models; they buy the next result that showed its wireframes, formats and scale.</p>
          </div>
          <div className="cgt-prob-grid">
            {problems.map((pr) => (
              <article className="cgt-prob-card" key={pr.title}>
                <span className="cgt-tile cgt-tile-orange cgt-tile-lg">
                  <i className={pr.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{pr.title}</h3>
                  <p>{pr.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our CGTrader services</h2>
            <p className="lead">Eight services in the order this channel judges you: quality and rights, formats and evidence, then search, pricing and custom work.</p>
          </div>
          <div className="cgt-services-grid">
            {services.map((sv) => (
              <article className="cgt-service-card" key={sv.num}>
                <p className="cgt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cgt-closing">Selling beyond CGTrader too — <Link href="/turbosquid-seller-management/">TurboSquid</Link>, <Link href="/fab-seller-management/">Fab</Link>, <Link href="/superhive-seller-management/">Superhive</Link> and <Link href="/unity-asset-store-seller-management/">Unity Asset Store</Link>? See <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts / 371 consumer / 37 B2B) for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>3D model catalogue management</h2>
            <p className="lead">Daily operations for a model catalogue — enquiries answered, formats fixed, levels watched and custom briefs qualified before they eat a week.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cgt-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a quality and rights gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogue, formats &amp; quality optimization</h2>
            <p className="lead">Topology, UVs, materials, scale and tested exports are the product. A model that opens broken is a refund with a render attached.</p>
          </div>
          <div className="cgt-ops-grid">
            {catalogCards.map((c) => (
              <article className="cgt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cgt-closing">On many catalogues we review, the real standard lives in one artist's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>CGTrader search &amp; buyer discovery</h2>
            <p className="lead">Search is the shopfront. Object, style, format and use case in the buyer's words, with categories and tags kept honest.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cgt-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Pricing, royalty levels &amp; sales</h2>
            <p className="lead">Royalty levels and sales change what a price means. We model net per model under current terms, not headline price.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cgt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, price and evidence are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Renders, evidence &amp; creative</h2>
            <p className="lead">Hero renders earn the click; wireframes, turntables and UVs earn the sale. Eight asset types below — illustrative pool photography, not platform screenshots.</p>
          </div>
          <div className="cgt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cgt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cgt-bullets-card">
            <div className="cgt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cgt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cgt-page cgt-navy">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from search to downloaded model</h2>
            <p className="lead">Conversion is a deadline buyer concluding your model will open, fit and license cleanly — in the time they actually have.</p>
          </div>
          <div className="cgt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cgt-journey-item">
                <h4 className="cgt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cgt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cgt-conv-grid">
            {conversionCards.map((c) => (
              <article className="cgt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cgt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cgt-closing cgt-closing-navy">Verifiable quality shipped with clean rights is worth more than a cheap listing refunded tomorrow. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Editorial quality, IP &amp; seller standing</h2>
            <p className="lead">The monitoring layer. Editorial standing, IP complaints, refund patterns and unanswered enquiries decide whether a catalogue compounds.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Sales events &amp; production cycles</h2>
            <p className="lead">Marketplace sales and production cycles, planned with catalogue and evidence ready before the discount window opens.</p>
          </div>
          <div className="cgt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cgt-timeline-item">
                <h4 className="cgt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cgt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cgt-ops-grid">
            {campaignCards.map((c) => (
              <article className="cgt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cgt-closing">Peak demand is won on catalogue tested weeks earlier, not on uploads done during the event.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our CGTrader growth process</h2>
            <p className="lead">Six steps, with rights and quality first. Promoting trademarked or broken models only gets them removed faster.</p>
          </div>
          <div className="cgt-steps-grid">
            {steps.map((st) => (
              <article className="cgt-step-card" key={st.num}>
                <p className="cgt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cgt-closing">Promoting broken or risky work only gets it refunded faster. Quality and rights come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>CGTrader services by business goal</h2>
            <p className="lead">Start from the outcome: royalty levels climbed honestly, a catalogue cleaned of IP risk, or custom jobs that pay studio rates.</p>
          </div>
          <div className="cgt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cgt-compare-row${i % 2 === 1 ? " cgt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for CGTrader</h2>
            <p className="lead">Eight reasons you can check. Ask us which models we would retire, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="cgt-why-grid">
            {whyUs.map((w) => (
              <article className="cgt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>CGTrader results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for architecture, product and print models — directional outcomes only, never guaranteed levels, editorial outcomes or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="cgt-case-grid">
            {cases.map((c) => (
              <article className="cgt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cgt-case-sub">{c.sub}</p>
                <Image className="cgt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cgt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cgt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cgt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cgt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cgt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cgt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cgt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cgt-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section cgt-page">
        <div className="container">
          <div className="cgt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>CGTrader FAQs</h2>
            <p className="lead">Eight questions that come up in most CGTrader conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cgt-page final-cta-blue cgt-cta">
        <div className="container">
          <h2>Build a 3D catalogue buyers can find and trust</h2>
          <p className="lead">Book a CGTrader audit. We will review editorial quality, IP risk, formats, search, pricing against royalty levels and custom-job economics, and tell you which models belong here, which belong elsewhere, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row cgt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a CGTrader audit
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
