import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Halfords Marketplace Seller Management Agency | UK Motoring & Cycling",
  description: "Halfords marketplace seller management in the UK: curated motoring and cycling ranges, fitment and compatibility data, safety compliance, VAT and seasonal trading.",
  alternates: { canonical: "https://dazzlecommerce.com/halfords-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/halfords-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Halfords Marketplace Seller Management Agency | UK Motoring & Cycling",
    description: "Halfords marketplace seller management in the UK: curated motoring and cycling ranges, fitment and compatibility data, safety compliance, VAT and seasonal trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Halfords Marketplace Seller Management Agency | UK Motoring & Cycling",
    description: "Halfords marketplace seller management in the UK: curated motoring and cycling ranges, fitment and compatibility data, safety compliance, VAT and seasonal trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Halfords marketplace open to everyone?",
    "a": "No. It is curated around motoring, cycling and related leisure, and sellers are assessed on range fit, safety, data quality and service. We prepare the case; acceptance, categories and timing are Halfords' decision and never guaranteed."
  },
  {
    "q": "Why is fitment data the whole game?",
    "a": "Because the wrong part helps nobody. Structured vehicle, model, year, variant and exclusion data — plus part and cross-reference numbers — drives discovery, conversion and returns all at once."
  },
  {
    "q": "What safety and legal groundwork applies?",
    "a": "It depends on the line: vehicle-parts and general product safety, child-seat and helmet standards, electrical and chemical rules, UK VAT and consumer law including distance-selling and faulty-goods rights. Evidence before listing."
  },
  {
    "q": "Who delivers bikes, batteries and roof boxes?",
    "a": "Work to your agreement and plan by product: weight, hazard and carrier restrictions, two-person or palletised bulky delivery, and returns inspection for fitted or safety items."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category-dependent commission under your commercial terms, plus freight, returns, warranty and promotional investment. Heavy and bulky lines need delivered-margin modelling, not headline rates."
  },
  {
    "q": "What should a listing explain about fitting?",
    "a": "Tools, time, skill, consumables, coding or calibration, and when professional fitting is the sensible answer. Honesty here prevents damage, returns and bad reviews."
  },
  {
    "q": "Who owns the account and fitment data?",
    "a": "Your business — relationship, catalogue and compatibility data included. We document it so it stays an asset."
  },
  {
    "q": "Can you run Amazon and eBay UK alongside?",
    "a": "Yes, from one governed catalogue and fitment set, adapted per channel with consistent safety and pricing discipline."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-car",
    "value": "Motoring & cycling",
    "label": "Right part, first time"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Selected marketplace sellers"
  },
  {
    "icon": "fa-solid fa-gears",
    "value": "Fitment",
    "label": "Compatibility as data"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safety",
    "label": "Standards evidenced"
  }
];

const heroChecks = [
  "Honest model first: Halfords curates its marketplace around motoring and cycling trust — category fit, safety and service decide acceptance, never guaranteed",
  "Fitment and compatibility built as structured data: vehicle, year, variant, wheel size and exclusions, not a paragraph of hope",
  "Safety standards, UK VAT and consumer-law obligations evidenced before a line is listed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Compatibility by paragraph",
    "body": "'Fits most models' instead of structured vehicle, year and variant data."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Exclusions never stated",
    "body": "The trims and years a part does not fit, discovered by the customer."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Safety evidence missing",
    "body": "Child-seat, helmet, brake or electrical standards unavailable on request."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "No fitting story",
    "body": "Tools, time, torque, coding or professional-fitting needs left unsaid."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Part numbers buried",
    "body": "OE and cross-reference numbers absent from titles and attributes."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Bulky bikes, parcel thinking",
    "body": "Bikes, roof boxes and batteries priced and promised like small parcels."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Battery and chemical rules ignored",
    "body": "Hazardous, weight and carrier restrictions found at dispatch."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Winter range in January",
    "body": "De-icer, batteries and lights stocked after the first cold snap."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Cycling sizing silence",
    "body": "Frame, wheel and rider-height guidance missing on bikes."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns of fitted parts",
    "body": "No policy or inspection process for parts that have been installed."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Consumables unattached",
    "body": "Fluids, filters, locks and lights never sold with the main job."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Price without fitting context",
    "body": "Competing on part price while shoppers compare fitted, guaranteed outcomes."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Halfords Account Management",
    "body": "Readiness, range planning and the weekly trading rhythm once you are approved and live in the United Kingdom.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for motoring parts and accessories, cycling, child travel, tools, camping and car care."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Halfords SEO & Discovery",
    "body": "Research built on vehicle, model year, fitment, wheel size, compatibility and job terms.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Spring cycling, summer touring and camping, back to school bikes, winter motoring and Christmas planned with stock and capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery that survives comparison in front of UK motorists and cyclists who need the right part first time.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Clarity, attachment and availability that complete the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across Amazon UK, eBay UK, other motoring and cycling retail and your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from vehicle, model year, fitment, wheel size, compatibility and job terms",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance mapping: UK product and vehicle-parts safety, child-seat and helmet standards where relevant, chemical labelling, VAT and UK consumer law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key size or specification clear for UK motorists and cyclists who need the right part first time",
      "Full dimensions, materials, compatibility and safety detail where relevant",
      "Compatibility, fitting requirements, delivery and returns explained up front",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack or finish",
      "Category placement matched to Halfords architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — readiness file, range and brand presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across the United Kingdom"
  ],
  [
    "Customer service coordination within Halfords response standards",
    "Operational monitoring — fitment-accurate dispatch, bulky bikes and roof boxes, and safety-aware returns with clear service levels",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from vehicle, model year, fitment, wheel size, compatibility and job terms",
    "Title optimization with product and size terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in the United Kingdom, delivery included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around spring cycling, summer touring and camping, back to school bikes, winter motoring and Christmas",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission, tax, freight and returns",
    "Budget split across Halfords and adjacent channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, tracking and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across UK competitors"
  ],
  [
    "Compliance maintenance: UK product and vehicle-parts safety, child-seat and helmet standards where relevant, chemical labelling, VAT and UK consumer law",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aut-fitment.webp",
    "alt": "A polished blue engine with chrome components and hoses",
    "title": "Engine & fitment detail"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "Warehouse shelving of cartons beside a classic silver car",
    "title": "Parts catalogue depth"
  },
  {
    "img": "/images/aut-acquisition.webp",
    "alt": "A mechanic fitting components under an open bonnet",
    "title": "Fitting guidance"
  },
  {
    "img": "/images/aut-conversion.webp",
    "alt": "A close view of a drilled brake disc and caliper",
    "title": "Braking & safety"
  },
  {
    "img": "/images/aut-insight-seo.webp",
    "alt": "A brake disc and suspension assembly in a workshop",
    "title": "Compatibility close-ups"
  },
  {
    "img": "/images/aut-insight-cro.webp",
    "alt": "A brake and suspension unit mounted on a workshop rig",
    "title": "Specification imagery"
  },
  {
    "img": "/images/aut-insight-retain.webp",
    "alt": "An alloy wheel with a red brake caliper behind it",
    "title": "Wheels & tyres"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a white van",
    "title": "Delivery & returns"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and size graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "Lifestyle context for motoring parts and accessories, cycling, child travel, tools, camping and car care"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Summer touring and winter motoring campaign creative",
    "Brand presentation maintained to Halfords standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Intent",
  "Discovery",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in the United Kingdom, delivery included",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, dimension and specification clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Compatibility, fitting requirements, delivery and returns explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers return for",
      "Fitting kits, tools, fluids, locks, lights and service consumables",
      "Habit built on availability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "UK Retail Calendar",
    "items": [
      "Spring cycling, summer touring and camping, back to school bikes, winter motoring and Christmas planned ahead",
      "Ranges built around seasonal demand",
      "Stock and carrier capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, tax, freight and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns in the United Kingdom. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor range analysis, plus a margin model with commission, tax, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around spring cycling, summer touring and camping, back to school bikes, winter motoring and Christmas, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get ready and launch",
    "fit": "Readiness case, catalogue and compliance file: UK product and vehicle-parts safety, child-seat and helmet standards where relevant, chemical labelling, VAT and UK consumer law."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Halfords SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for summer touring and winter motoring."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged lines."
  },
  {
    "goal": "Expand across the United Kingdom",
    "fit": "Multi-channel strategy across Halfords, Amazon UK, eBay UK, other motoring and cycling retail and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "Halfords customers arrive with a specific need; we build listings for UK motorists and cyclists who need the right part first time, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Approval, local structure and standards are real gates on Halfords; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because service standards decide standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Spring cycling, summer touring and camping, back to school bikes, winter motoring and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, tax, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Halfords alongside Amazon UK, eBay UK, other motoring and cycling retail and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Vehicle accessories brand",
    "sub": "Halfords — motoring",
    "img": "/images/uk-ind-auto.webp",
    "alt": "A mechanic in overalls working on an engine in a garage",
    "gallery": "Fitment data rebuild",
    "challenge": "Good accessories returned because compatibility lived in a vague description.",
    "services": "Catalogue, fitment data and imagery.",
    "strategy": "Structured vehicle and year data, exclusions stated and fitting kits attached.",
    "result": "Fewer wrong-part returns and larger job baskets.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Wrong-part returns"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      }
    ]
  },
  {
    "name": "Cycling equipment seller",
    "sub": "Halfords — cycling",
    "img": "/images/aus-ind-auto.webp",
    "alt": "A technician servicing a car engine at a workbench",
    "gallery": "Sizing and season reset",
    "challenge": "Bikes and kit sold without rider-height guidance, stocked after spring.",
    "services": "Product data, seasonal planning and promotions.",
    "strategy": "Size tools, safety detail and stock committed before the cycling season.",
    "result": "Steadier sell-through and fewer size returns.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Earlier",
        "label": "Season readiness"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Winter motoring range",
    "sub": "Halfords — seasonal motoring",
    "img": "/images/can-ind-auto.webp",
    "alt": "A mechanic leaning over an open engine bay in a workshop",
    "gallery": "Cold-snap readiness",
    "challenge": "Batteries and winter lines planned on average demand, then overwhelmed.",
    "services": "Forecasting, fulfilment and campaign planning.",
    "strategy": "Weather-aware stock, carrier rules for heavy lines and honest lead times.",
    "result": "Availability when motorists actually needed it.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Stockouts"
      },
      {
        "value": "Clearer",
        "label": "Lead times"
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
    <div className="hal-card-head">
      <span className="hal-tile hal-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="hal-list-card">
      <div className="hal-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HalfordsSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hal-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Halfords Seller Management</Pill>
              <h1>Halfords Marketplace Seller Management for Motoring & Cycling Brands</h1>
              <p className="lead">Halfords is where UK motorists and cyclists go when the part has to be right — batteries, brakes, roof boxes, bikes, child seats and the tools to fit them — and its marketplace adds selected third-party ranges to that trust. In motoring, a vague listing is not a marketing problem, it is a wrong-part, safety and returns problem. We build fitment data, compliance evidence and seasonal trading around getting it right first time.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hal-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Halfords audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hal-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aut-hero.webp"
                  alt="A mechanic working under an open bonnet in a workshop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hal-hero-stats">
                {heroStats.map((s) => (
                  <div className="hal-hero-stat" key={s.label}>
                    <span className="hal-hero-stat-icon">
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
      <section className="section hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Halfords seller challenges we solve</h2>
            <p className="lead">Halfords rewards brands that fit its customers and can meet its service standards in the United Kingdom. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="hal-prob-grid">
            {problems.map((pr) => (
              <article className="hal-prob-card" key={pr.title}>
                <span className="hal-tile hal-tile-orange hal-tile-lg">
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
      <section className="section section-soft hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Halfords services</h2>
            <p className="lead">Eight services covering the whole Halfords operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="hal-services-grid">
            {services.map((sv) => (
              <article className="hal-service-card" key={sv.num}>
                <p className="hal-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="hal-closing">Selling elsewhere in the United Kingdom too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="hal-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Halfords.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Halfords standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="hal-ops-grid">
            {catalogCards.map((c) => (
              <article className="hal-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hal-closing">On many ranges we review, most listings never explain compatibility, fitting requirements, delivery and returns. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Halfords search &amp; organic visibility</h2>
            <p className="lead">Halfords discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="hal-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Halfords advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Halfords centre on campaigns, seasonal events and sponsored visibility where eligible. Timing them to the the United Kingdom calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="hal-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established Halfords ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="hal-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="hal-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="hal-bullets-card">
            <div className="hal-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="hal-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section hal-page hal-navy">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Halfords, delivery clarity, price and trust do much of the selling.</p>
          </div>
          <div className="hal-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hal-journey-item">
                <h4 className="hal-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hal-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hal-conv-grid">
            {conversionCards.map((c) => (
              <article className="hal-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hal-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hal-closing hal-closing-navy">A brand that only trades on campaigns quietly trains shoppers to wait. Building full-price visibility with UK motorists and cyclists who need the right part first time is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around spring cycling, summer touring and camping, back to school bikes, winter motoring and Christmas. Planning range, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="hal-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="hal-timeline-item">
                <h4 className="hal-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hal-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hal-ops-grid">
            {campaignCards.map((c) => (
              <article className="hal-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hal-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating summer touring and winter motoring as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Halfords growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are approved, compliant and shoppable.</p>
          </div>
          <div className="hal-steps-grid">
            {steps.map((st) => (
              <article className="hal-step-card" key={st.num}>
                <p className="hal-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="hal-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Halfords services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="hal-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`hal-compare-row${i % 2 === 1 ? " hal-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Halfords</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="hal-why-grid">
            {whyUs.map((w) => (
              <article className="hal-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Halfords results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for motoring parts and accessories, cycling, child travel, tools, camping and car care in the United Kingdom — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="hal-case-grid">
            {cases.map((c) => (
              <article className="hal-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="hal-case-sub">{c.sub}</p>
                <Image className="hal-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="hal-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="hal-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hal-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hal-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hal-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="hal-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hal-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hal-case-btns">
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
      <section className="section hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Halfords FAQs</h2>
            <p className="lead">Eight questions that come up in most Halfords conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section hal-page final-cta-blue hal-cta">
        <div className="container">
          <h2>Find out what your brand could do on Halfords</h2>
          <p className="lead">Book a Halfords audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row hal-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Halfords audit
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
