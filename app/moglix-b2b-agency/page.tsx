import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Moglix B2B Agency | Industrial MRO Procurement Growth in India",
  description: "Moglix agency services for Indian industrial suppliers: MRO catalogue and specification listings, GST-ready onboarding, OEM authorisation, bulk and enterprise procurement, SLAs and collections discipline.",
  alternates: { canonical: "https://dazzlecommerce.com/moglix-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/moglix-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "Moglix B2B Agency | Industrial MRO Procurement Growth in India",
    description: "Moglix agency services for Indian industrial suppliers: MRO catalogue and specification listings, GST-ready onboarding, OEM authorisation, bulk and enterprise procurement, SLAs and collections discipline.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moglix B2B Agency | Industrial MRO Procurement Growth in India",
    description: "Moglix agency services for Indian industrial suppliers: MRO catalogue and specification listings, GST-ready onboarding, OEM authorisation, bulk and enterprise procurement, SLAs and collections discipline.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Moglix and who buys there?",
    "a": "Moglix is an Indian B2B platform for industrial, MRO and business supplies — safety equipment, tools, electricals, power transmission, office and housekeeping lines — bought by factories, infrastructure projects, institutions, SMEs and enterprise procurement teams, alongside its own supply and fulfilment operations."
  },
  {
    "q": "Can any supplier start selling on Moglix?",
    "a": "No. Suppliers are onboarded on category fit, stock authenticity, documentation and service capability, and enterprise demand is allocated on performance. We prepare a credible case and catalogue, but acceptance, terms and volume sit entirely with Moglix and are never guaranteed."
  },
  {
    "q": "How do Moglix commercial terms work?",
    "a": "Expect category-dependent margins or commission under your agreed terms, plus freight, packaging, credit-period and returns costs to plan around. There is no single published tariff we would quote on Moglix's behalf; we model net margin per SKU on your actual terms and payment cycle."
  },
  {
    "q": "What do we need to onboard?",
    "a": "Expect GSTIN and business verification, bank details, OEM or brand authorisation where you sell others' labels, and category compliance such as BIS or safety certifications where they apply. Requirements are set by Moglix and can change, so we assemble the file first."
  },
  {
    "q": "Why does authorisation matter so much in MRO?",
    "a": "Because counterfeit bearings, breakers and PPE are a safety and downtime risk, not a bargain. Procurement teams pay for traceable, genuine stock with test certificates and warranty — listings that prove provenance win against cheaper ambiguity."
  },
  {
    "q": "How do bulk and enterprise orders differ?",
    "a": "Catalogue orders reward availability and price; bulk and enterprise procurement adds RFQs, rate contracts, delivery schedules, quality documentation and credit terms. Winning the second kind is an operations and documentation exercise as much as a sales one."
  },
  {
    "q": "Who owns the Moglix account and catalogue?",
    "a": "Your business owns its brand, catalogue content and trading records; what buyer data the platform shares is governed by your agreement. We operate with the access you grant and keep documentation with you."
  },
  {
    "q": "Can Moglix run alongside IndiaMART and direct sales?",
    "a": "Yes, with price architecture. IndiaMART generates inquiries, Moglix transacts procurement, and direct key accounts stay direct. The same SKU priced three ways in public helps nobody, so channels get deliberate roles."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-industry",
    "value": "Industrial",
    "label": "MRO procurement"
  },
  {
    "icon": "fa-solid fa-barcode",
    "value": "SKU-level",
    "label": "Part-number catalogue"
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "value": "GST",
    "label": "Invoiced supply"
  },
  {
    "icon": "fa-solid fa-building",
    "value": "Enterprise",
    "label": "Plant & project buyers"
  }
];

const heroChecks = [
  "Honest model first: Moglix is curated procurement, not an open bazaar — onboarding, categories and enterprise access sit with Moglix, and genuine, documented stock is the entry ticket",
  "Catalogue written for engineers and buyers: part numbers, standards, HSN and GST, pack quantities and lead times up front",
  "Margins modelled after platform terms, freight, credit periods and returns, because an industrial order is only revenue when it is accepted and paid"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching curated procurement with a price list and no authorisation or service case."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Specifications missing",
    "body": "Listings without part numbers, standards, ratings or pack quantities."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Keywords buyers do not search",
    "body": "Internal codes instead of OEM part numbers and the terms plant teams type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos below industrial bar",
    "body": "Blurred carton shots beside competitors' clean product and label imagery."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "RFQs answered late",
    "body": "Bulk quotes sent days later, after procurement has closed the comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Lead times invented",
    "body": "Availability promised from hope, then plant downtime blamed on you."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Certifications unproven",
    "body": "BIS, CE or test claims with no documents uploaded to back them."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Counterfeit ambiguity",
    "body": "Genuine stock listed so vaguely it reads like the grey alternative."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Credit without discipline",
    "body": "Payment cycles and limits left vague until receivables become the business."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalogue out of date",
    "body": "Discontinued part numbers listed, successors and price revisions never added."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No SKU-level margin view",
    "body": "Revenue counted, freight and credit cost never allocated, so range decisions are guesses."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channels in silos",
    "body": "Moglix, IndiaMART and direct sales priced against each other in public."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Moglix Account Management",
    "body": "Onboarding, category planning and the weekly order and RFQ rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "MRO Catalogue & Specification Management",
    "body": "Part numbers, standards, HSN, packs and lead times completed to procurement standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Moglix SEO & Buyer Discovery",
    "body": "Keyword research for how engineers and procurement teams search SKUs.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Visibility, Schemes & Paid Growth",
    "body": "Platform visibility and offers modelled against collected margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Project & Season Management",
    "body": "Plant shutdowns, project cycles and financial year-end planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Product, label and certificate imagery that proves genuine stock.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "RFQ & Conversion Optimization",
    "body": "Quote templates, documentation packs and follow-up that close bulk demand.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Procurement Expansion",
    "body": "Margin by SKU and buyer type, plus routes across Indian B2B channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from engineer and procurement search behaviour",
      "Competitor SKU and price-position analysis",
      "Certification, BIS and documentation requirements by category"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, part number, rating and pack quantity clear",
      "Full specifications, standards, HSN and GST treatment",
      "Authorisation, warranty and test certificates referenced",
      "Copy written for buyers comparing suppliers under time pressure"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "SKUs grouped the way plants replenish categories",
      "Variants by size, rating, grade and pack",
      "OEM, equivalent and own-brand lines kept honestly distinct",
      "Successor part numbers mapped as ranges change"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Order and RFQ tracking by SKU and buyer type",
      "Returns and rejection analysis feeding listing fixes",
      "Slow SKUs re-priced, re-documented or retired on a cycle",
      "Continuous updates on a documented cadence"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding, verification and terms",
    "Catalogue and price-revision maintenance included",
    "Competitor and OEM price monitoring"
  ],
  [
    "Order, dispatch and delivery coordination against SLAs",
    "RFQ inbox coverage within one business day",
    "Buyer communication in professional trade English"
  ],
  [
    "Visibility and scheme maintenance",
    "Reporting on orders, RFQs, rejections and collections",
    "Weekly optimization queued by margin impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from part-number search behaviour",
    "Title optimization with brand and rating up front",
    "Attribute and specification completeness feeding filters"
  ],
  [
    "Category placement done properly",
    "Product and label imagery as a click-through factor",
    "Authorisation and availability as trust inputs"
  ],
  [
    "Landed price against comparable genuine suppliers",
    "Catalogue refreshed ahead of shutdown and project seasons",
    "Competitor tracking across Indian B2B platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Platform visibility tested by category and SKU margin",
    "Bulk and rate-contract offers with volume guardrails",
    "New-range trial pricing with reorder targets attached"
  ],
  [
    "Campaign timing around shutdowns, projects and year-end",
    "Trade-grade creative and documentation for every placement",
    "Launch support separated from evergreen replenishment"
  ],
  [
    "Credit and freight counted inside every promotion",
    "Spend split across Moglix, IndiaMART and direct",
    "Promotion judged on collected margin, not dispatch"
  ]
];

const healthLists: string[][] = [
  [
    "Account, GST and authorisation status monitoring",
    "Listing status — rejected or incomplete SKUs",
    "Dispatch, SLA and stock-out tracking"
  ],
  [
    "Collections, credit periods and overdue monitoring",
    "Rejections, damage and returns by SKU",
    "Price drift against OEM revisions and competitors"
  ],
  [
    "Certification and compliance maintenance",
    "Shutdown, project and year-end calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Workers operating a large green industrial press",
    "title": "Plant & machinery supply"
  },
  {
    "img": "/images/mic-tile-quality.webp",
    "alt": "A worker inspecting finished material at a factory bench",
    "title": "Quality documentation"
  },
  {
    "img": "/images/mic-tile-cert.webp",
    "alt": "A factory worker handling sheet material beside production machinery",
    "title": "Certified production"
  },
  {
    "img": "/images/ind-ind-auto.webp",
    "alt": "A mechanic working under an open car bonnet in a workshop",
    "title": "Maintenance & repair"
  },
  {
    "img": "/images/mic-tile-video.webp",
    "alt": "Warehouse staff in hi-vis vests working with a forklift",
    "title": "Safety & handling"
  },
  {
    "img": "/images/mic-tile-packaging.webp",
    "alt": "A long warehouse aisle of racked sacks and cartons",
    "title": "MRO warehousing"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cartons, pouches and packaging materials arranged on a pallet",
    "title": "Packaging & dispatch"
  },
  {
    "img": "/images/mic-tile-drawings.webp",
    "alt": "A designer reviewing technical marks and symbols on a monitor",
    "title": "Specification content"
  }
];

const creativeLists: string[][] = [
  [
    "Clean product photography with labels readable",
    "Specification and dimension graphics buyers can forward internally",
    "Certificate, authorisation and test-report presentation",
    "Pack quantity and carton imagery that prevents order errors"
  ],
  [
    "Comparison tables for OEM and equivalent lines",
    "Shutdown and project campaign creative",
    "Short product and application clips for technical lines",
    "Catalogue PDFs procurement can download and share"
  ]
];

const journeyLabels = [
  "Part-number search",
  "Specification check",
  "Order / RFQ",
  "Delivery & payment"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Landed price against genuine alternatives",
      "Range depth where plants actually replenish",
      "Rate-contract guardrails decided before the RFQ"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery and labels that survive comparison",
      "Specification, standard and pack clarity",
      "Lead times stated from stock, not hope"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "OEM authorisation and certificates up front",
      "Same-day RFQ responses with documents attached",
      "Rejections and warranty handled without argument"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Replenishment rhythm matched to plant consumption",
      "Shutdown and project pipelines tracked ahead",
      "Reliability that earns the rate contract"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Onboarding & GST",
  "Catalogue ready",
  "Procurement launch",
  "Shutdown / year-end",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Industrial Buying Calendar",
    "items": [
      "Plant shutdowns, project cycles and March year-end planned ahead",
      "Ranges refreshed before maintenance and budget peaks",
      "Stock and credit headroom planned against bulk demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Visibility and schemes with modelled collected margin",
      "Rate contracts tied to proven categories",
      "OEM price revisions monitored through peak"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for shutdown and year-end windows",
      "Catalogue refresh ahead of procurement peaks",
      "New-range support inside project traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Collected margin after freight, credit and rejections",
      "RFQ-to-order rate from campaign demand",
      "Learnings fed into the next cycle plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, catalogue depth, specifications, authorisations, SLAs and collections. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Part-number keyword and competitor research, plus a margin model with freight and credit in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around shutdown, project and year-end cycles, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, documentation and response system before buying visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Visibility and rate-contract effort timed to procurement demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Orders, RFQs, rejections and collections weekly, then scaling — more categories, or adjacent B2B channels."
  }
];

const fitRows = [
  {
    "goal": "Get onboarded as a supplier",
    "fit": "Authorisation, GST and category case prepared to procurement standard."
  },
  {
    "goal": "Fix SKUs buyers skip",
    "fit": "Part numbers, specifications, packs, lead times and imagery."
  },
  {
    "goal": "Improve buyer discovery",
    "fit": "Moglix SEO plus category placement and availability discipline."
  },
  {
    "goal": "Win bulk and enterprise RFQs",
    "fit": "Same-day quotes with documentation packs and guardrails."
  },
  {
    "goal": "Prepare for shutdowns and year-end",
    "fit": "Stock, credit and catalogue ready before the peak."
  },
  {
    "goal": "Prove genuine stock",
    "fit": "OEM authorisation, certificates and traceable labelling."
  },
  {
    "goal": "Control credit and collections",
    "fit": "Payment cycles, ageing and follow-up built into weekly trading."
  },
  {
    "goal": "Expand across Indian B2B",
    "fit": "Moglix alongside IndiaMART and direct sales on one price architecture."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-industry",
    "title": "Procurement Focus",
    "body": "Plant and buying teams shortlist on specification, provenance and lead time; we build catalogues that win that scrutiny."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance and enterprise volume sit with Moglix; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Part numbers and standards treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Fast RFQ Handling",
    "body": "Same-business-day quotes, because the first complete, documented bid often wins."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Industrial Calendar Discipline",
    "body": "Shutdowns, projects and year-end planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "SKU-Level Data",
    "body": "Margin, rejections and reorder rate drive decisions, not dispatch counts."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Collected margin after freight and credit — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Moglix alongside IndiaMART, TradeIndia and direct sales, with one price architecture."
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
    "name": "Pune Power Transmission",
    "sub": "Moglix — bearings & power transmission",
    "img": "/images/mic-case-nordray.webp",
    "alt": "Technicians working on a large green industrial machine",
    "gallery": "Pune part-number catalogue",
    "challenge": "Authorised bearings listed without part numbers or provenance, losing to vaguer, cheaper ambiguity.",
    "services": "Catalogue, documentation and discovery.",
    "strategy": "SKU-level listings with OEM authorisation, certificates and stock-true lead times.",
    "result": "Part-number searches converting into repeat plant orders.",
    "metrics": [
      {
        "value": "More",
        "label": "SKU orders"
      },
      {
        "value": "Faster",
        "label": "RFQ response"
      },
      {
        "value": "Higher",
        "label": "Repeat rate"
      }
    ]
  },
  {
    "name": "Gujarat Safety Systems",
    "sub": "Moglix — PPE & plant safety",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Workers along an industrial assembly line in a factory",
    "gallery": "Gujarat compliance programme",
    "challenge": "Good PPE range, certifications never uploaded and pack quantities that caused order errors.",
    "services": "Compliance content, packs and SLAs.",
    "strategy": "BIS and test documents in every listing, carton clarity and shutdown-season stock planning.",
    "result": "Fewer rejections and steadier enterprise replenishment.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Rejections"
      },
      {
        "value": "Steadier",
        "label": "Replenishment"
      },
      {
        "value": "Cleaner",
        "label": "Documentation"
      }
    ]
  },
  {
    "name": "NCR Electrical Distributors",
    "sub": "Moglix — electricals & switchgear",
    "img": "/images/b2b-conversion.webp",
    "alt": "Business colleagues reviewing documents around a meeting table",
    "gallery": "NCR rate-contract discipline",
    "challenge": "Bulk RFQs answered late and priced without freight or credit cost, so wins lost money.",
    "services": "RFQ system, margin model and collections.",
    "strategy": "Same-day documented quotes, guardrails per category and ageing reviewed weekly.",
    "result": "Better RFQ win rate at margins worth having.",
    "metrics": [
      {
        "value": "Higher",
        "label": "RFQ win rate"
      },
      {
        "value": "Better",
        "label": "Collected margin"
      },
      {
        "value": "Cleaner",
        "label": "Collections"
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
    <div className="mog-card-head">
      <span className="mog-tile mog-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mog-list-card">
      <div className="mog-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MoglixB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mog-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Moglix B2B Agency</Pill>
              <h1>Moglix Agency for Industrial & MRO Suppliers</h1>
              <p className="lead">Moglix is an Indian B2B platform for industrial and MRO procurement — safety, tools, electricals, bearings, office and plant supplies — serving factories, projects, institutions and businesses that need genuine products, GST invoices and delivery they can plan maintenance around. Buyers here are procurement and plant teams comparing specification, brand authorisation, lead time and total cost, not shoppers chasing a coupon. We build and run Moglix presences that survive that scrutiny, from SKU-level catalogue depth to bulk-quote discipline.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mog-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Moglix audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mog-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/mic-tile-factory.webp"
                  alt="An overhead view of an automated industrial production line"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mog-hero-stats">
                {heroStats.map((s) => (
                  <div className="mog-hero-stat" key={s.label}>
                    <span className="mog-hero-stat-icon">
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
      <section className="section mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Moglix seller challenges we solve</h2>
            <p className="lead">Moglix rewards complete, documented, specification-led catalogues; a vague listing with no part number, authorisation or lead time is invisible beside suppliers procurement can defend internally.</p>
          </div>
          <div className="mog-prob-grid">
            {problems.map((pr) => (
              <article className="mog-prob-card" key={pr.title}>
                <span className="mog-tile mog-tile-orange mog-tile-lg">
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
      <section className="section section-soft mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Moglix services</h2>
            <p className="lead">Eight services covering the whole industrial procurement operation. Authorisation, catalogue depth and RFQ handling gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mog-services-grid">
            {services.map((sv) => (
              <article className="mog-service-card" key={sv.num}>
                <p className="mog-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mog-closing">Selling B2B elsewhere too? See <Link href="/indiamart-b2b-agency/">IndiaMART</Link>, <Link href="/tradeindia-b2b-agency/">TradeIndia</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. RFQ response speed and catalogue freshness are the two things that most often hold an industrial supplier back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mog-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Moglix.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because procurement shortlists suppliers from listings and documents before any conversation starts.</p>
          </div>
          <div className="mog-ops-grid">
            {catalogCards.map((c) => (
              <article className="mog-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mog-closing">On the last few MRO suppliers we took on, listings had no part number or pack quantity. Adding both is usually free order quality.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Moglix search &amp; organic visibility</h2>
            <p className="lead">Moglix discovery mixes part-number search, category browsing, brand pages and procurement allocation. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mog-closing">Platform search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Moglix advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Moglix centre on platform visibility, schemes and rate-contract effort. Timing them to shutdown and year-end cycles matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mog-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The label and the certificate are the storefront in industrial comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mog-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mog-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mog-bullets-card">
            <div className="mog-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mog-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mog-page mog-navy">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control the buyer's approval chain, so optimization means everything upstream — specification clarity, provenance and response speed do most of the selling.</p>
          </div>
          <div className="mog-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mog-journey-item">
                <h4 className="mog-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mog-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mog-conv-grid">
            {conversionCards.map((c) => (
              <article className="mog-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mog-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mog-closing mog-closing-navy">A supplier who only chases order volume drowns in unprofitable SKUs and slow receivables. Building margin and credit discipline into the catalogue is often worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Authorisation status, SLAs, rejections and collections affect buyer trust and real margin directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The industrial calendar concentrates around plant shutdowns, project cycles and March financial year-end. Planning catalogue, stock and credit around them decides a large share of the year.</p>
          </div>
          <div className="mog-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mog-timeline-item">
                <h4 className="mog-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mog-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mog-ops-grid">
            {campaignCards.map((c) => (
              <article className="mog-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mog-closing">Procurement peaks are won on catalogue and documentation preparation, not last-minute discounts. Treating year-end as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Moglix growth process</h2>
            <p className="lead">Six steps. Authorisation and catalogue completeness sit at the front, because nothing else can start until buyers can find, specify and trust you.</p>
          </div>
          <div className="mog-steps-grid">
            {steps.map((st) => (
              <article className="mog-step-card" key={st.num}>
                <p className="mog-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mog-closing">Buying visibility for undocumented SKUs is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Moglix services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most suppliers need two of these, not eight.</p>
          </div>
          <div className="mog-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mog-compare-row${i % 2 === 1 ? " mog-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Moglix</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mog-why-grid">
            {whyUs.map((w) => (
              <article className="mog-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Moglix results &amp; case studies</h2>
            <p className="lead">Three Indian industrial suppliers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mog-case-grid">
            {cases.map((c) => (
              <article className="mog-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mog-case-sub">{c.sub}</p>
                <Image className="mog-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mog-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mog-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mog-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mog-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mog-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mog-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mog-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mog-case-btns">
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
      <section className="section mog-page">
        <div className="container">
          <div className="mog-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Moglix FAQs</h2>
            <p className="lead">Eight questions that come up in most Moglix conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mog-page final-cta-blue mog-cta">
        <div className="container">
          <h2>Find out what your company could do on Moglix</h2>
          <p className="lead">Book a Moglix audit. We will review onboarding readiness, catalogue depth, specifications, authorisations, SLAs and collections, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mog-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Moglix audit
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
