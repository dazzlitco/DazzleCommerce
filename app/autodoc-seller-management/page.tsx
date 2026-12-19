import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "AUTODOC Seller Management Agency | Auto Parts in Europe",
  description: "AUTODOC seller management for European auto parts brands: retailer and marketplace route checks, OE fitment data, safety compliance, VAT, EPR and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/autodoc-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/autodoc-seller-management/",
    siteName: "Dazzle Commerce",
    title: "AUTODOC Seller Management Agency | Auto Parts in Europe",
    description: "AUTODOC seller management for European auto parts brands: retailer and marketplace route checks, OE fitment data, safety compliance, VAT, EPR and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AUTODOC Seller Management Agency | Auto Parts in Europe",
    description: "AUTODOC seller management for European auto parts brands: retailer and marketplace route checks, OE fitment data, safety compliance, VAT, EPR and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any brand simply open an AUTODOC seller account?",
    "a": "Do not assume so. AUTODOC is primarily a retailer with its own range, and supplier or marketplace-style routes are curated and can vary by category and country. We verify the current route before building anything; acceptance is AUTODOC's decision and never guaranteed."
  },
  {
    "q": "What data does a parts range need?",
    "a": "Structured vehicle applications, engine and build-date limits, OE and cross-reference numbers, dimensions, materials, approvals and clear exclusions. A spreadsheet of titles and prices will not survive a vehicle selector."
  },
  {
    "q": "How are safety-critical parts treated?",
    "a": "Braking, steering, suspension, lighting and similar lines need the approvals, traceability and responsible-person arrangements that apply to them, plus EU general product safety duties. Evidence comes before range is offered, not after a complaint."
  },
  {
    "q": "What about EU VAT, EPR and GPSR?",
    "a": "Cross-border B2C sales raise VAT or OSS questions, packaging and product EPR registrations differ by country, and GPSR expects traceability and safety information. We map what applies to your model and flag where specialist tax or legal advice is needed."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "It depends on whether you supply wholesale, drop-ship or sell through a marketplace route. Heavy, oily, core-exchange and fitted parts each need their own carrier, inspection and restocking rules."
  },
  {
    "q": "How do commercial terms generally work?",
    "a": "Wholesale margin, commission or service fees are negotiated by route and category, on top of freight, returns, warranty and promotional investment. We model delivered margin by country rather than quoting a headline rate."
  },
  {
    "q": "Can accessories sell without fitment data?",
    "a": "Universal lines still need dimensions, voltage, connector and compatibility limits stated precisely. 'Universal' is a claim customers test, and returns punish it."
  },
  {
    "q": "Who owns the catalogue we build?",
    "a": "Your business. Vehicle applications, cross-references and compliance files are documented as your asset, reusable across other European parts channels."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-car",
    "value": "Auto parts",
    "label": "Europe, vehicle-led"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Route verified first"
  },
  {
    "icon": "fa-solid fa-gears",
    "value": "OE data",
    "label": "Fitment & exclusions"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safety",
    "label": "Evidence on file"
  }
];

const heroChecks = [
  "Retailer-first honesty: we verify curated supplier or marketplace routes for your category and country, and never guarantee acceptance",
  "Fitment engineered from vehicle, engine, build-date, OE and cross-reference data — including the cars a part does not fit",
  "Safety-critical evidence, EU VAT, EPR and GPSR obligations worked through before range is offered"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Assuming an open marketplace",
    "body": "Budgeting for self-service listings when the realistic route may be curated supply, or none."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Fitment by model name only",
    "body": "Engine, trim, build date and braking-system variants collapsed into one hopeful line."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "OE numbers missing",
    "body": "The references workshops search by, absent from the feed or buried in PDFs."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Exclusions never encoded",
    "body": "Facelifts and options a part does not suit, discovered on a ramp."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Safety approvals unfiled",
    "body": "Type approvals and test evidence scattered across supplier inboxes."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "One price for Europe",
    "body": "VAT, freight, returns and currency ignored until margin disappears by country."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Core exchange unexplained",
    "body": "Deposits, old-unit return and grading rules sprung on the buyer later."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Heavy parts, parcel promises",
    "body": "Discs, batteries and exhausts promised like phone cases."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Chemicals and batteries mishandled",
    "body": "Hazard, labelling and carrier restrictions found at dispatch."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Fitted-part returns chaos",
    "body": "No inspection standard for parts that have been installed or contaminated."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Seasonality averaged away",
    "body": "Batteries and air-conditioning lines forecast as if weather were flat."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Counterfeit anxiety unanswered",
    "body": "No provenance, batch or brand-authorisation story for safety lines."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "AUTODOC Route & Account Management",
    "body": "Verify supplier or marketplace eligibility, prepare the range case, then run the trading rhythm if accepted.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Fitment & Catalogue Engineering",
    "body": "Vehicle applications, OE cross-references, attributes and exclusions built as governed data."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Vehicle-Led Discovery",
    "body": "Coverage analysis by car parc, part number and category so the right vehicles surface your lines.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions Where Eligible",
    "body": "Agreed campaigns and retail media only where your terms allow, modelled on delivered margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Parts Planning",
    "body": "Service, tyre, touring, air-conditioning and winter demand planned per country."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Technical Photography & Drawings",
    "body": "Dimensioned images, connectors, contents and installation context fitters trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Work",
    "body": "Fitting kits, fluids, sensors and wear parts attached to the main job.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Wrong-part rates and country margin, plus eBay, Amazon and specialist parts channels from one dataset.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Car-parc coverage by make, model, engine and age in each target country",
      "Competitor brand, OE coverage and delivered-price analysis",
      "Compliance mapping: approvals, GPSR, EPR, VAT and labelling by line"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles carrying brand, part type and key specification without keyword stuffing",
      "Dimensions, materials, connectors, torque or coding notes where relevant",
      "Contents, core deposits, fitting difficulty and professional-fit advice up front",
      "Localised terminology — a part name in one market is not always the same in another"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Applications grouped by vehicle system, not by supplier carton",
      "Supersessions and replaced part numbers linked, not duplicated",
      "Left/right, front/rear and axle variants separated unambiguously",
      "Core service lines distinguished from slow, model-specific depth"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Wrong-part returns traced back to the application that caused them",
      "Coverage gaps ranked by parc size and margin",
      "Superseded numbers and dead applications retired on a cycle",
      "Feed quality scored before every range review"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Route and agreement management, range reviews and buyer communication",
    "Availability, lead-time and supersession feeds kept current",
    "Country pricing watched against rival parts retailers"
  ],
  [
    "Technical queries answered with fitment evidence, not guesses",
    "Heavy, hazardous and core-exchange dispatch rules enforced",
    "Returns inspection for fitted, oily or safety-critical parts"
  ],
  [
    "Agreed promotions and seasonal availability maintained",
    "Reporting on coverage, wrong-part rate and net margin by country",
    "Weekly exception list: stockouts on fast service lines first"
  ]
];

const organicLists: string[][] = [
  [
    "Vehicle application coverage as the primary visibility lever",
    "OE, cross-reference and superseded numbers present and searchable",
    "Attributes complete enough to survive every filter"
  ],
  [
    "Correct category and system placement",
    "Dimensioned imagery that earns the click beside known brands",
    "Ratings protected by getting fitment right"
  ],
  [
    "Delivered price position per country, freight included",
    "Seasonal ranges surfaced before weather turns",
    "Rival coverage tracked by vehicle, not just by keyword"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offers built on service jobs, not single SKUs",
    "Sponsored visibility only where agreement and eligibility allow",
    "Bundles attaching kits, fluids and sensors"
  ],
  [
    "Timing around inspection, tyre and winter peaks by country",
    "Creative that shows specification, not lifestyle gloss",
    "New applications launched into existing demand"
  ],
  [
    "Discount depth modelled after freight, VAT, returns and warranty",
    "Budget split between AUTODOC routes and adjacent channels",
    "Promotion judged on kept sales, not shipped sales"
  ]
];

const healthLists: string[][] = [
  [
    "Safety complaints and approval documents monitored together",
    "Rejected or suppressed lines investigated by data cause",
    "Dispatch and carrier performance on heavy parcels"
  ],
  [
    "Wrong-part and damaged-in-transit rates by application",
    "Fast-line availability and slow-depth stock age",
    "Country price and currency drift"
  ],
  [
    "GPSR, EPR and VAT registrations kept current",
    "Weather and inspection-calendar awareness",
    "Exception reporting a parts manager can act on"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aut-fitment.webp",
    "alt": "A polished blue engine with chrome components and blue hoses",
    "title": "Engine & specification"
  },
  {
    "img": "/images/aut-conversion.webp",
    "alt": "A drilled brake disc and caliper behind a removed wheel",
    "title": "Braking systems"
  },
  {
    "img": "/images/aut-insight-seo.webp",
    "alt": "A brake disc and suspension assembly under a raised car",
    "title": "Suspension detail"
  },
  {
    "img": "/images/aut-insight-retain.webp",
    "alt": "A silver alloy wheel with a red brake caliper behind it",
    "title": "Wheels & braking"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "Warehouse shelving of cartons beside a classic silver car",
    "title": "Catalogue depth"
  },
  {
    "img": "/images/aut-acquisition.webp",
    "alt": "A young mechanic working under an open bonnet",
    "title": "Fitting context"
  },
  {
    "img": "/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp",
    "alt": "A long aisle of tall warehouse racking filled with cartons",
    "title": "European fulfilment"
  },
  {
    "img": "/images/tvv-warehouse.webp",
    "alt": "A woman checking stock on a clipboard beside warehouse shelves",
    "title": "Stock accuracy"
  }
];

const creativeLists: string[][] = [
  [
    "Dimensioned technical images, not moody packshots",
    "Connector, thread and mounting-point close-ups",
    "What's-in-the-box and fitting-kit visuals",
    "Left/right and front/rear orientation made obvious"
  ],
  [
    "Brand and packaging provenance for safety lines",
    "Core-exchange and deposit explainers",
    "Installation difficulty shown honestly",
    "Short fitting clips where coding or calibration applies"
  ]
];

const journeyLabels = [
  "Vehicle selected",
  "Part compared",
  "Delivery checked",
  "Next service"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Certainty",
    "items": [
      "Fitment and exclusions a fitter can trust",
      "OE references beside the brand number",
      "Approvals visible on safety lines"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Dimensions and connectors before lifestyle",
      "Contents and quantities unambiguous",
      "Honest availability by country"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Provenance and warranty terms stated",
      "Core and returns rules before purchase",
      "Technical answers, not scripts"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Service intervals anticipated",
      "Kits and consumables attached to jobs",
      "Availability on the next wear part"
    ]
  }
];

const campaignTimeline = [
  "Route check",
  "Data & compliance",
  "Range ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "European Motoring Calendar",
    "items": [
      "Tyre changeovers, touring, air-conditioning, inspections and winter, dated per country",
      "Weather-sensitive lines forecast separately",
      "Carrier capacity for heavy peaks booked early"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer Mechanics",
    "items": [
      "Job-based bundles with modelled margin",
      "Markdown on superseded depth, not core service lines",
      "Cross-border price watching during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Coverage completed before visibility is bought",
      "Technical content refreshed ahead of peak",
      "New applications introduced into demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Kept margin after wrong-part returns",
      "Warranty and core-return quality",
      "Coverage lessons into the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Verify the Route",
    "body": "Supplier, marketplace or not yet — for your category and countries, with the evidence shown to you."
  },
  {
    "num": "02",
    "title": "Audit the Data",
    "body": "Sample applications, OE coverage, approvals and delivered margin. You keep the document either way."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Countries, systems and seasons sequenced by parc and margin, with named owners."
  },
  {
    "num": "04",
    "title": "Engineer the Catalogue",
    "body": "Fitment, exclusions, content and compliance files fixed before range is offered."
  },
  {
    "num": "05",
    "title": "Trade the Seasons",
    "body": "Availability and agreed promotions timed to service and weather demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Wrong-part rates weekly, then more systems, countries or channels."
  }
];

const fitRows = [
  {
    "goal": "Find out if you can sell there",
    "fit": "Route verification and an honest readiness case — acceptance never guaranteed."
  },
  {
    "goal": "Fix wrong-part returns",
    "fit": "Application and exclusion rebuild, traced from return reasons."
  },
  {
    "goal": "Win vehicle-led search",
    "fit": "Parc coverage, OE references and attribute completeness."
  },
  {
    "goal": "Enter more countries",
    "fit": "VAT, EPR, GPSR, language and delivered-margin work per market."
  },
  {
    "goal": "Survive winter peak",
    "fit": "Battery and starting-line forecasting with carrier rules ready."
  },
  {
    "goal": "Protect safety standing",
    "fit": "Approvals, traceability and complaint handling kept audit-ready."
  },
  {
    "goal": "Clear superseded stock",
    "fit": "Supersession linking, bundles and disciplined markdown."
  },
  {
    "goal": "Expand beyond AUTODOC",
    "fit": "One governed dataset across eBay, Amazon, specialists and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Vehicle-First Thinking",
    "body": "We start with the car parc and the ramp, not with marketplace keywords."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Access",
    "body": "If the route is closed for your category, we say so before you spend."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Data Discipline",
    "body": "Applications and cross-references treated as engineering, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Safety Seriousness",
    "body": "Approvals and traceability handled as standing risk."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Country-Level Margin",
    "body": "VAT, freight and returns modelled market by market."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Returns Forensics",
    "body": "Every wrong part traced to the data that caused it."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Kept sales and net margin, less flattering and more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Reusable Catalogue",
    "body": "The dataset works across European parts channels, not one feed."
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
    "name": "Braking range, illustrative",
    "sub": "AUTODOC route — braking",
    "img": "/images/dub-ind-auto.webp",
    "alt": "A mechanic in dark overalls working on an engine bay",
    "gallery": "Application rebuild",
    "challenge": "Pads listed by model name, returned across braking-system variants.",
    "services": "Fitment engineering and technical imagery.",
    "strategy": "Engine, build-date and system limits encoded, exclusions stated.",
    "result": "Fewer wrong parts and steadier ratings in this pattern.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Wrong-part returns"
      },
      {
        "value": "Clearer",
        "label": "Fitment"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Service parts brand, illustrative",
    "sub": "AUTODOC route — service",
    "img": "/images/ind-ind-auto.webp",
    "alt": "A mechanic with glasses servicing an engine in a bright workshop",
    "gallery": "Job-based range",
    "challenge": "Filters sold alone while kits and fluids went elsewhere.",
    "services": "Catalogue, bundles and seasonal planning.",
    "strategy": "Service jobs assembled by vehicle, stocked before peak.",
    "result": "Larger kept baskets in this pattern.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Job baskets"
      },
      {
        "value": "Earlier",
        "label": "Season readiness"
      },
      {
        "value": "Higher",
        "label": "Attachment"
      }
    ]
  },
  {
    "name": "Accessories seller, illustrative",
    "sub": "AUTODOC route — accessories",
    "img": "/images/usa-ind-auto.webp",
    "alt": "A technician in blue overalls working under an open bonnet",
    "gallery": "Universal claims tested",
    "challenge": "'Universal' accessories with no dimensions or voltage limits.",
    "services": "Content, compliance and pricing.",
    "strategy": "Limits stated precisely, GPSR and EPR files completed.",
    "result": "Fewer complaints and cleaner country margin.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Complaints"
      },
      {
        "value": "Clearer",
        "label": "Limits"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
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
    <div className="atd-card-head">
      <span className="atd-tile atd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="atd-list-card">
      <div className="atd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AutodocSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero atd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">AUTODOC Seller Management</Pill>
              <h1>AUTODOC Seller Management for Auto Parts Brands Selling Across Europe</h1>
              <p className="lead">AUTODOC is retailer-first: a large European online auto parts business built on its own range, warehouses and vehicle catalogue, not an open bazaar anyone can list on tomorrow. Curated supplier and any marketplace routes have to be verified for your category and country before a plan is sold to you. We start there, then build the OE cross-references, fitment logic and safety evidence European motorists and workshops actually buy on.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row atd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a AUTODOC audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="atd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aut-insight-cro.webp"
                  alt="A brake disc, caliper and suspension assembly mounted on a workshop rig"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="atd-hero-stats">
                {heroStats.map((s) => (
                  <div className="atd-hero-stat" key={s.label}>
                    <span className="atd-hero-stat-icon">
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
      <section className="section atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>AUTODOC challenges we solve before a single part ships</h2>
            <p className="lead">A brake pad that nearly fits is worse than no sale. Most AUTODOC problems trace back to an unverified route to market, thin vehicle data, or safety paperwork that cannot be produced on request.</p>
          </div>
          <div className="atd-prob-grid">
            {problems.map((pr) => (
              <article className="atd-prob-card" key={pr.title}>
                <span className="atd-tile atd-tile-orange atd-tile-lg">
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
      <section className="section section-soft atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our AUTODOC services</h2>
            <p className="lead">Eight services, sequenced honestly: confirm how your range could be sold, then make the catalogue machine-readable, then trade it country by country.</p>
          </div>
          <div className="atd-services-grid">
            {services.map((sv) => (
              <article className="atd-service-card" key={sv.num}>
                <p className="atd-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="atd-closing">Trading through other European parts channels too? See <Link href="/platforms/">all platforms we support</Link> before duplicating catalogue work.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Supplier &amp; marketplace account management</h2>
            <p className="lead">Purchase orders, availability feeds, dispatch promises and returns grading differ by route. We run whichever model you are actually on, not the one a pitch deck assumed.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="atd-closing">The same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to vehicle data and heavy parcels.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Parts catalogue &amp; fitment-data optimization</h2>
            <p className="lead">In parts, the catalogue is the product. Make, model, engine, build date, OE number and exclusions decide whether a line is ever shown to the right car.</p>
          </div>
          <div className="atd-ops-grid">
            {catalogCards.map((c) => (
              <article className="atd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="atd-closing">If your feed cannot say which engines a part excludes, it is not ready. Exclusions prevent more returns than any photograph.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>AUTODOC search &amp; vehicle-led visibility</h2>
            <p className="lead">Shoppers begin with a registration plate, a vehicle selection or a part number. Keyword copy matters far less than being correctly attached to the vehicle parc.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="atd-closing">Vehicle-led discovery and Google are different disciplines; our web method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>AUTODOC promotions &amp; paid growth</h2>
            <p className="lead">Promotional levers depend on your commercial agreement and eligibility. Where they exist, we time them to service intervals and weather, not to a generic retail calendar.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="atd-closing">Our wider paid methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Technical content &amp; parts creative</h2>
            <p className="lead">A motorist comparing two calipers needs dimensions, connector detail and what is in the box. Eight asset types below, in the order fitters ask for them.</p>
          </div>
          <div className="atd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="atd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="atd-bullets-card">
            <div className="atd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="atd-closing">Technical drawing and packshot standards are covered on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section atd-page atd-navy">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion when the vehicle decides</h2>
            <p className="lead">You do not control the checkout or the vehicle selector, so conversion is won upstream: correct fitment, credible brand, clear delivery and a price that survives cross-border comparison.</p>
          </div>
          <div className="atd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="atd-journey-item">
                <h4 className="atd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right atd-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="atd-conv-grid">
            {conversionCards.map((c) => (
              <article className="atd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list atd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="atd-closing atd-closing-navy">Discounting a part with doubtful fitment only buys returns faster. Certainty, brand trust and a kept delivery date outsell a small price cut.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, safety &amp; seller performance</h2>
            <p className="lead">Wrong-part rates, damaged heavy parcels and safety complaints are standing risks, not customer-service trivia. This is the monitoring layer that catches them early.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasonal motoring peaks across Europe</h2>
            <p className="lead">Tyre changeovers, summer touring, pre-winter batteries and inspection deadlines move demand at different dates in different countries. One European calendar will miss most of them.</p>
          </div>
          <div className="atd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="atd-timeline-item">
                <h4 className="atd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right atd-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="atd-ops-grid">
            {campaignCards.map((c) => (
              <article className="atd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="atd-closing">Cold weather is not a surprise event. Batteries, starters and wipers stocked after the first frost are a forecasting failure.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our AUTODOC growth process</h2>
            <p className="lead">Six steps, with route verification first. Building listings for a channel that will not take your category is the most expensive mistake in this niche.</p>
          </div>
          <div className="atd-steps-grid">
            {steps.map((st) => (
              <article className="atd-step-card" key={st.num}>
                <p className="atd-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="atd-closing">Data first, promotion second. No campaign repairs a catalogue attached to the wrong vehicles.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>AUTODOC services by business goal</h2>
            <p className="lead">Start from the bottleneck: access, data, compliance or margin. Most parts brands need two of these, not eight.</p>
          </div>
          <div className="atd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`atd-compare-row${i % 2 === 1 ? " atd-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for AUTODOC</h2>
            <p className="lead">Eight reasons grounded in parts data rather than marketplace generalities. Ask us to show the working on any of them.</p>
          </div>
          <div className="atd-why-grid">
            {whyUs.map((w) => (
              <article className="atd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>AUTODOC results &amp; case patterns</h2>
            <p className="lead">Three illustrative engagement patterns for braking, service and accessories ranges in Europe — directional outcomes, never guaranteed results or acceptance.</p>
          </div>
          <div className="atd-case-grid">
            {cases.map((c) => (
              <article className="atd-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="atd-case-sub">{c.sub}</p>
                <Image className="atd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="atd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="atd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="atd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="atd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="atd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="atd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="atd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row atd-case-btns">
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
      <section className="section atd-page">
        <div className="container">
          <div className="atd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>AUTODOC FAQs</h2>
            <p className="lead">Eight questions parts brands ask us first. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section atd-page final-cta-blue atd-cta">
        <div className="container">
          <h2>Check your route into AUTODOC</h2>
          <p className="lead">Book an AUTODOC audit. We will verify the plausible route for your range, sample your fitment and OE data, check safety evidence and delivered margin by country, and tell you plainly if another channel should come first.</p>
          <div className="btn-row atd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a AUTODOC audit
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
