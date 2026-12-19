import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ePRICE Seller Management | Italian Marketplace Agency",
  description: "ePRICE seller management in Italy: Italian electronics and home listings, EUR pricing, VAT, EPR, WEEE, GPSR, warranty, delivery and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/eprice-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/eprice-seller-management/",
    siteName: "Dazzle Commerce",
    title: "ePRICE Seller Management | Italian Marketplace Agency",
    description: "ePRICE seller management in Italy: Italian electronics and home listings, EUR pricing, VAT, EPR, WEEE, GPSR, warranty, delivery and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ePRICE Seller Management | Italian Marketplace Agency",
    description: "ePRICE seller management in Italy: Italian electronics and home listings, EUR pricing, VAT, EPR, WEEE, GPSR, warranty, delivery and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on ePRICE?",
    "a": "Marketplace participation, category eligibility and seller requirements should be verified against ePRICE's current partner terms before catalogue work. Italian or EU trading, invoicing, warranty handling and service in Italian usually matter more than range size."
  },
  {
    "q": "Is ePRICE only electronics?",
    "a": "Electronics, appliances and IT are its heritage, with home and wider categories around them. We check where your range genuinely fits Italian demand rather than forcing every line onto the platform."
  },
  {
    "q": "Do listings need to be in Italian?",
    "a": "Yes, in practice. Italian specifications, manuals, energy information and customer care are what shoppers compare. Model numbers stay exact; the rest should read naturally, not machine-translated."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category-dependent commission or commercial terms, plus delivery, returns, warranty handling and promotional investment. We model landed margin in EUR rather than quoting headline rates we cannot guarantee."
  },
  {
    "q": "Which compliance duties apply in Italy?",
    "a": "VAT and invoicing, GPSR product-safety information, CE and energy labelling where applicable, packaging EPR and WEEE for electronics, Italian instructions and a named responsible party where required. Check the exact product."
  },
  {
    "q": "How does warranty work?",
    "a": "Italian consumers expect the legal guarantee and a workable service route. Agree who receives faulty units, repair turnaround, spare parts and freight before launch, especially for imported electronics."
  },
  {
    "q": "What about delivery, pickup and returns?",
    "a": "Delivery speed, pickup options where offered, large-appliance logistics and clear withdrawal terms shape conversion. Bulky goods need dimensions, floor delivery and old-unit clarity in the listing."
  },
  {
    "q": "Can you run ePRICE beside Amazon.it and our store?",
    "a": "Yes, from one governed Italian catalogue with channel-specific price and stock rules, so discontinued models and old prices do not survive anywhere."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tv",
    "value": "Electronics-led",
    "label": "IT, appliances and home"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Italian",
    "label": "Listings, manuals and care"
  },
  {
    "icon": "fa-solid fa-euro-sign",
    "value": "EUR",
    "label": "Local pricing and invoicing"
  },
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Warranty",
    "label": "Service route required"
  }
];

const heroChecks = [
  "Italian catalogue built on exact models, specifications, energy class and warranty — the comparison Italian electronics shoppers actually make",
  "EUR margin modelled with fees in general, delivery, returns, repairs, VAT, EPR, WEEE and GPSR costs included, bulky logistics priced honestly",
  "Current partner terms and category eligibility verified first; acceptance and campaign placement are ePRICE's decision, never our promise"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "English spec sheets",
    "body": "Italian shoppers decoding compatibility and warranty alone."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Model suffixes wrong",
    "body": "One letter out and search, filters and chargers all miss."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Energy class missing",
    "body": "Appliances and screens compared without the label that decides."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Stock that is supplier hope",
    "body": "Orders cancelled when availability was never real."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Warranty without a route",
    "body": "Faulty units and no named Italian service answer."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Grey-import boxes",
    "body": "Wrong plugs, missing manuals, labels that fail checks."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Bulky delivery vague",
    "body": "Fridges sold without dimensions, floor or removal detail."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Compatibility guessed",
    "body": "Cases, mounts and parts without exact device fit."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Price without delivery",
    "body": "A sharp headline undone at checkout."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Opened returns ungraded",
    "body": "Electronics piling up with no testing policy."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Black Friday in November",
    "body": "Italian peak stock and couriers decided too late."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "WEEE discovered later",
    "body": "EPR, GPSR and VAT duties found after launch."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "ePRICE Account & Partner Management",
    "body": "Eligibility, documentation, range presentation and weekly trading rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Models, specs, energy labels, compatibility and Italian manuals exact."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "ePRICE SEO & Discovery",
    "body": "Italian search by brand, model, size, capacity and use case.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign options where available, tested against EUR net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Launch Management",
    "body": "Black Friday, school, summer cooling and model launches."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Photography & Creative",
    "body": "Ports, scale, installation and box contents shoppers can trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Right model, honest stock, clear warranty, fitting accessories.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Italian Expansion",
    "body": "Margin and repairs by model, plus Amazon.it and your store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Italian keyword research by model, specification and problem solved",
      "Competitor total-price analysis including delivery and warranty",
      "Regulatory mapping: VAT, GPSR, EPR, WEEE, energy labels and manuals"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, exact model and deciding specification",
      "Full specs, ports, dimensions, installation and box contents",
      "Warranty, service route and exclusions stated plainly",
      "Copy written in Italian for comparison shoppers"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants by storage, size or colour as filters expect",
      "Accessories linked to devices they truly fit",
      "Current, outgoing and refurbished kept separate",
      "Bundles whose saving survives scrutiny"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, cancellations and repairs by model",
      "Return causes feeding spec and setup fixes",
      "Price and stock feeds checked daily at peak",
      "Discontinued models retired everywhere"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — partner file and range presentation",
    "Catalogue, label and stock-feed maintenance",
    "Total-price monitoring across Italian competitors"
  ],
  [
    "Italian customer care with technical answers",
    "Dispatch, bulky delivery and pickup monitoring",
    "Returns and warranty intake with cause tracking"
  ],
  [
    "Promotion and peak maintenance",
    "Reporting on cancellations, repairs and EUR margin",
    "Optimization queued by revenue and risk"
  ]
];

const organicLists: string[][] = [
  [
    "Italian model, spec and use-case terms",
    "Exact model numbers before adjectives",
    "Attribute completeness for category filters"
  ],
  [
    "Category and variant structure done properly",
    "Clear main imagery for comparison pages",
    "Reviews handled within platform rules"
  ],
  [
    "Total price, stock and delivery kept coherent",
    "Seasonal content ahead of cooling and school",
    "Competitor tracking across Italian electronics"
  ]
];

const paidLists: string[][] = [
  [
    "Offers built by margin, stock and repair exposure",
    "Campaign visibility where ePRICE offers it",
    "Accessory and installation bundles that make sense"
  ],
  [
    "Timing around Black Friday, launches and summer",
    "Italian creative checked against exact specs",
    "Launch support separated from clearance"
  ],
  [
    "Discounts modelled against fees, VAT and freight",
    "Budget split across Italian channels",
    "Promotion measured on kept orders"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, complaints and cancellation monitoring",
    "Listing, label and compliance flags",
    "Dispatch, delivery and installation performance"
  ],
  [
    "Returns and warranty claims with cause analysis",
    "Stock accuracy and lead-time monitoring",
    "EUR price monitoring across competitors"
  ],
  [
    "Compliance: GPSR, EPR, WEEE, VAT and labelling",
    "Peak and courier-capacity awareness",
    "Exception reporting, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/tvv-flatlay.webp",
    "alt": "Laptop, phone, tablet and chargers laid out on a white surface",
    "title": "IT & devices"
  },
  {
    "img": "/images/dub-ind-home.webp",
    "alt": "Pale sofa and black coffee table beside tall garden windows",
    "title": "Home ranges"
  },
  {
    "img": "/images/ind-ind-home.webp",
    "alt": "Cream sofa, wooden table and floor lamp in a bright living room",
    "title": "Living at home"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Grey sectional sofa and black table in a window-walled room",
    "title": "Furniture context"
  },
  {
    "img": "/images/aus-ind-sports.webp",
    "alt": "People training with suspension straps and weights in a gym",
    "title": "Fitness & wearables"
  },
  {
    "img": "/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp",
    "alt": "Long warehouse aisle of tall shelving stacked with boxes",
    "title": "Stock & fulfilment"
  },
  {
    "img": "/images/shopee-tile-main.webp",
    "alt": "White photo studio with softbox lights, chair and potted palms",
    "title": "Product photography"
  },
  {
    "img": "/images/dub-journey-delivery.webp",
    "alt": "Courier in red handing a parcel to a woman at her front door",
    "title": "Delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Exact model and colour that ships",
    "Port, dimension and compatibility graphics in Italian",
    "Energy and safety labels legible",
    "Box contents, cables and plugs included"
  ],
  [
    "Scale for televisions and appliances",
    "Black Friday and launch creative",
    "Consistent brand presentation",
    "Setup clips that prevent returns"
  ]
];

const journeyLabels = [
  "Model search",
  "Spec comparison",
  "Warranty check",
  "Delivery in EUR"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Total price against comparable models",
      "Current range beside honest clearance",
      "Promotions with stock behind them"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives comparison",
      "Specs and energy class in plain sight",
      "Real stock and delivery times"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Named Italian warranty route",
      "Correct plugs, manuals and labels",
      "Clear withdrawal and returns terms"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Consumables and parts that fit",
      "Upgrade paths as models change",
      "Service that earns repeat orders"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Compliance",
  "Catalogue ready",
  "Campaign",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Italian Electronics Calendar",
    "items": [
      "Black Friday, back to school, Christmas, summer cooling and launches",
      "Home office, gifting and climate ranges timed early",
      "Courier and installation capacity planned"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with repair and return exposure modelled",
      "Markdown by model age and stock",
      "Price monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility only where stock is real",
      "Italian creative refreshed ahead of peak",
      "New models inside seasonal demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Margin after fees, freight and repairs",
      "Warranty patterns from event orders",
      "Learnings for the next peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, model data, warranty, compliance and delivery. You keep the document."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Italian demand and an EUR model with returns and repairs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Twelve months around Italian peaks, owners named."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, labels and stock feeds fixed first."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns timed to stock and season."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Cancellations, repairs and delivery weekly, then more categories."
  }
];

const fitRows = [
  {
    "goal": "Launch in Italy",
    "fit": "Partner eligibility, Italian catalogue and VAT properly."
  },
  {
    "goal": "Fix rejected listings",
    "fit": "Model data, labels and compliance rebuilt."
  },
  {
    "goal": "Improve discovery",
    "fit": "Italian search, filters and attributes."
  },
  {
    "goal": "Cut cancellations",
    "fit": "Real stock and honest delivery times."
  },
  {
    "goal": "Sell appliances well",
    "fit": "Dimensions, energy class and installation clarity."
  },
  {
    "goal": "Protect standing",
    "fit": "Warranty, returns and delivery monitoring."
  },
  {
    "goal": "Trade electronics lawfully",
    "fit": "GPSR, WEEE, EPR and Italian manuals."
  },
  {
    "goal": "Expand across Italy",
    "fit": "One catalogue across ePRICE, Amazon.it and your store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Specification-First Thinking",
    "body": "Model number first, as shoppers compare."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Acceptance",
    "body": "Terms and placement are ePRICE's call."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Italian, Properly",
    "body": "Listings and care in the customer's language."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Stock, repairs and delivery weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Cooling and Black Friday planned early."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Return and repair causes drive calls."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "EUR margin after freight and repairs."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Italian marketplaces and your store in sync."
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
    "name": "Home office range",
    "sub": "ePRICE — IT",
    "img": "/images/usa-ind-home.webp",
    "alt": "Grey sofa beside floor-to-ceiling windows overlooking a city",
    "gallery": "Setup clarity",
    "challenge": "Monitors and docks listed without ports or compatibility.",
    "services": "Italian catalogue, compatibility and imagery.",
    "strategy": "Exact connections, wattage and desk setups stated.",
    "result": "Fewer wrong-item returns.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Clearer",
        "label": "Compatibility"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Appliance seller",
    "sub": "ePRICE — home",
    "img": "/images/ebay-tile-infographic.webp",
    "alt": "Two designers working at monitors in a bright office",
    "gallery": "Data rebuild",
    "challenge": "Energy labels and dimensions missing across the range.",
    "services": "Product data, labels and delivery content.",
    "strategy": "Italian measurement and installation detail per model.",
    "result": "Fewer failed deliveries and better filters.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Failed deliveries"
      },
      {
        "value": "Better",
        "label": "Filter visibility"
      },
      {
        "value": "Healthier",
        "label": "Margin"
      }
    ]
  },
  {
    "name": "Consumer electronics",
    "sub": "ePRICE — peak",
    "img": "/images/uk-land-delivery.webp",
    "alt": "Yellow delivery van on a European city street",
    "gallery": "Peak logistics",
    "challenge": "Black Friday stock promised on supplier lead times.",
    "services": "Stock feeds, courier planning and promotions.",
    "strategy": "Real availability and realistic promises.",
    "result": "Fewer cancellations at peak.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Cancellations"
      },
      {
        "value": "Earlier",
        "label": "Peak readiness"
      },
      {
        "value": "Steadier",
        "label": "Delivery"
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
    <div className="epr-card-head">
      <span className="epr-tile epr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="epr-list-card">
      <div className="epr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function EpriceSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero epr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">ePRICE Seller Management</Pill>
              <h1>ePRICE Seller Management for Electronics, Appliances &amp; Home in Italy</h1>
              <p className="lead">ePRICE is a long-standing Italian online retailer and marketplace built around electronics, IT, appliances and the home. Its shoppers compare models closely — specification, energy class, warranty, delivery and total price in EUR — and expect Italian manuals and a service route that answers. Exact product data and real stock beat a loud discount here. We build catalogue and operations to that standard.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row epr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ePRICE audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="epr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-electronics.webp"
                  alt="Headphones and small speakers on slatted wooden retail shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="epr-hero-stats">
                {heroStats.map((s) => (
                  <div className="epr-hero-stat" key={s.label}>
                    <span className="epr-hero-stat-icon">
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
      <section className="section epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>ePRICE seller challenges we solve</h2>
            <p className="lead">Most stalled Italian electronics listings have a data, label or stock problem dressed up as a traffic one.</p>
          </div>
          <div className="epr-prob-grid">
            {problems.map((pr) => (
              <article className="epr-prob-card" key={pr.title}>
                <span className="epr-tile epr-tile-orange epr-tile-lg">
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
      <section className="section section-soft epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our ePRICE services</h2>
            <p className="lead">Eight services in comparison order: eligibility and specs, compliant catalogue, then discovery, campaigns and kept orders.</p>
          </div>
          <div className="epr-services-grid">
            {services.map((sv) => (
              <article className="epr-service-card" key={sv.num}>
                <p className="epr-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="epr-closing">Also trading on Amazon.it or Subito? See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Italian marketplace account management</h2>
            <p className="lead">Daily operations under electronics expectations — accurate stock, Italian care, bulky delivery and warranty intake that works.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="epr-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to Italy.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Model, specifications, energy class and warranty are the listing. Missing data creates returns, not just lost clicks.</p>
          </div>
          <div className="epr-ops-grid">
            {catalogCards.map((c) => (
              <article className="epr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="epr-closing">On many ranges we review, installation needs live only in a PDF. Putting them in Italian in the listing prevents failed deliveries.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>ePRICE search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes model search, filters, price sorting and campaigns. Attributes decide whether filters ever show you.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="epr-closing">Marketplace and web search differ. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>ePRICE advertising &amp; paid growth</h2>
            <p className="lead">Promotional levers depend on current partner options. Timing to cooling, school and Black Friday with real stock beats spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="epr-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, modelled in EUR here.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; electronics creative</h2>
            <p className="lead">Exact model, ports, scale and labels. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="epr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="epr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="epr-bullets-card">
            <div className="epr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="epr-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section epr-page epr-navy">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; basket performance optimization</h2>
            <p className="lead">Conversion is upstream: right model, honest stock, clear warranty and a total price that holds.</p>
          </div>
          <div className="epr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="epr-journey-item">
                <h4 className="epr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right epr-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="epr-conv-grid">
            {conversionCards.map((c) => (
              <article className="epr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list epr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="epr-closing epr-closing-navy">A kept appliance delivered first time out-earns a discounted one refused on the stairs.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, warranty &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Cancellations, repairs, delivery and labels affect standing more than stars alone.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons &amp; Italian peaks</h2>
            <p className="lead">Black Friday, school, Christmas, summer cooling and launches — planned while couriers and installers have capacity.</p>
          </div>
          <div className="epr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="epr-timeline-item">
                <h4 className="epr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right epr-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="epr-ops-grid">
            {campaignCards.map((c) => (
              <article className="epr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="epr-closing">Italian summer cooling is won in spring purchase orders, not July discounts.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our ePRICE growth process</h2>
            <p className="lead">Six steps, eligibility and model data first. Photographing wrong specs is money in the wrong order.</p>
          </div>
          <div className="epr-steps-grid">
            {steps.map((st) => (
              <article className="epr-step-card" key={st.num}>
                <p className="epr-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="epr-closing">Promoting inaccurate stock harder only cancels orders faster.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>ePRICE services by business goal</h2>
            <p className="lead">Start from the outcome: a lawful Italian launch, fewer returns, or a peak you are ready for.</p>
          </div>
          <div className="epr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`epr-compare-row${i % 2 === 1 ? " epr-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for ePRICE</h2>
            <p className="lead">Eight reasons you can check. Ask us how we price bulky delivery and repairs — that tells you more than a portfolio.</p>
          </div>
          <div className="epr-why-grid">
            {whyUs.map((w) => (
              <article className="epr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>ePRICE results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for IT, appliances and consumer electronics in Italy — directional outcomes only, never guaranteed results or acceptance. Full write-ups on the case studies page.</p>
          </div>
          <div className="epr-case-grid">
            {cases.map((c) => (
              <article className="epr-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="epr-case-sub">{c.sub}</p>
                <Image className="epr-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="epr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="epr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="epr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="epr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="epr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="epr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="epr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row epr-case-btns">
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
      <section className="section epr-page">
        <div className="container">
          <div className="epr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ePRICE FAQs</h2>
            <p className="lead">Eight questions that come up in most ePRICE conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section epr-page final-cta-blue epr-cta">
        <div className="container">
          <h2>Find out whether your models can win the Italian comparison</h2>
          <p className="lead">Book an ePRICE audit. We will review eligibility, Italian model data, energy labels, warranty, GPSR and WEEE exposure, stock and delivery, and name the two fixes that matter first.</p>
          <div className="btn-row epr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ePRICE audit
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
