import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "CEL.ro Seller Management | Romanian Marketplace Agency",
  description: "CEL.ro seller management in Romania: Romanian listings in RON, electronics and home catalogue, VAT, EPR, GPSR, warranty, cash-on-delivery and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/cel-ro-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/cel-ro-seller-management/",
    siteName: "Dazzle Commerce",
    title: "CEL.ro Seller Management | Romanian Marketplace Agency",
    description: "CEL.ro seller management in Romania: Romanian listings in RON, electronics and home catalogue, VAT, EPR, GPSR, warranty, cash-on-delivery and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CEL.ro Seller Management | Romanian Marketplace Agency",
    description: "CEL.ro seller management in Romania: Romanian listings in RON, electronics and home catalogue, VAT, EPR, GPSR, warranty, cash-on-delivery and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on CEL.ro?",
    "a": "Marketplace participation, category eligibility and seller requirements should be verified against CEL.ro's current partner terms before catalogue work. A Romanian or EU trading setup, invoicing, warranty handling and service in Romanian usually matter more than range size."
  },
  {
    "q": "Do listings need to be in Romanian?",
    "a": "Yes, in practice. Romanian titles, specifications, manuals and customer care are what shoppers compare, and machine-translated model data is easy to spot. Model numbers stay exact; everything around them should read naturally."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category-dependent commission or commercial terms, plus delivery, returns, warranty handling and promotional investment. We model the full landed margin in RON rather than quoting a headline rate we cannot guarantee."
  },
  {
    "q": "What about cash on delivery?",
    "a": "Many Romanian shoppers still expect payment on delivery or other familiar options. Refused parcels, cash handling and return freight belong in the margin model, and address and phone confirmation should be disciplined."
  },
  {
    "q": "Which compliance issues arise with electronics?",
    "a": "EU product safety and GPSR information, CE and energy labelling where applicable, Romanian instructions, VAT, packaging EPR and WEEE obligations, plus a named responsible party where required. Check the exact product, not the category in general."
  },
  {
    "q": "How does warranty work in Romania?",
    "a": "Consumers expect a clear legal guarantee and a workable service route. State who receives faulty units, who pays freight and how replacements are handled before the first order, especially for imported electronics."
  },
  {
    "q": "Can we compete on price alone?",
    "a": "Rarely for long. Romanian comparison shoppers check total price, stock, delivery time, warranty and seller reputation together. A cheap listing with vague specs or slow dispatch loses to a clear one."
  },
  {
    "q": "Can you run CEL.ro beside eMAG and our store?",
    "a": "Yes, from one governed Romanian catalogue with channel-specific price, stock and promotion rules, so a discontinued model does not survive on one channel."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-laptop",
    "value": "Electronics-led",
    "label": "IT, phones and home tech"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Romanian",
    "label": "Listings, manuals and care"
  },
  {
    "icon": "fa-solid fa-coins",
    "value": "RON",
    "label": "Local pricing and invoicing"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Delivery trust",
    "label": "Stock and dispatch honesty"
  }
];

const heroChecks = [
  "Romanian catalogue built around exact model numbers, specifications, compatibility and warranty — the fields CEL.ro shoppers actually filter and compare",
  "RON margin modelled with commission or terms in general, delivery, cash-on-delivery refusals, returns, VAT, EPR, WEEE and GPSR costs included",
  "Eligibility and current partner terms verified first; acceptance, category access and promotional placement are CEL.ro's decision, never a promise we make"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "English spec sheets pasted in",
    "body": "Romanian shoppers left to decode compatibility and warranty themselves."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Model numbers nearly right",
    "body": "One suffix wrong and the listing matches the wrong search and the wrong charger."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Price without delivery",
    "body": "A sharp headline price undone by freight and a slow dispatch promise."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Stock that is not stock",
    "body": "Supplier availability presented as warehouse stock until orders cancel."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Warranty left vague",
    "body": "No named service route for a faulty laptop, phone or appliance."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Imported plugs and manuals",
    "body": "EU stock without Romanian instructions or the right plug for the box."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Cash-on-delivery refusals",
    "body": "Unconfirmed orders travelling Romania twice at the seller's expense."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Compatibility guessed",
    "body": "Cases, docks and parts sold without the devices they actually fit."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Old photos, new revision",
    "body": "Ports and accessories changed; the imagery did not."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns treated as surprises",
    "body": "Opened electronics with no testing, grading or resale policy."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Black Friday planned in November",
    "body": "Romanian peak stock and courier capacity decided far too late."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "VAT and EPR after launch",
    "body": "GPSR, packaging and WEEE duties discovered once listings are live."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "CEL.ro Account & Partner Management",
    "body": "Eligibility, documentation, range presentation and the weekly trading rhythm once accepted.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Model data, specifications, compatibility, energy labels and Romanian manuals kept exact."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "CEL.ro SEO & Discovery",
    "body": "Romanian search built on brand, model, screen size, capacity and use case.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign and visibility options where available, tested against RON net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak & Seasonal Management",
    "body": "Black Friday, back to school, gaming launches and summer cooling planned early."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Photography & Creative",
    "body": "Ports, scale, box contents and in-home context a comparison shopper can trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Right model, honest stock, clear warranty and sensible accessories.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Romanian Expansion",
    "body": "Margin and returns by model, plus eMAG, Altex routes and your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Romanian keyword research by brand, model, specification and problem solved",
      "Competitor total-price analysis including delivery and warranty",
      "Regulatory mapping: VAT, GPSR, EPR, WEEE, energy labelling and Romanian instructions"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, exact model and the specification that decides the click",
      "Full specs, ports, dimensions, compatibility and box contents",
      "Warranty, service route and what is not included, stated plainly",
      "Copy written in Romanian, not translated word for word from English"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped by storage, size, colour or configuration as shoppers filter",
      "Accessories linked to the devices they genuinely fit",
      "Current, outgoing and refurbished lines kept unmistakably separate",
      "Bundles priced so the saving survives scrutiny"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, cancellations and returns tracked by model",
      "Return reasons feeding spec and compatibility fixes",
      "Price and stock feeds checked before they embarrass the account",
      "Discontinued models retired everywhere at once"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — partner file, range and brand presentation",
    "Catalogue, price and stock-feed maintenance included",
    "Total-price monitoring against Romanian competitors"
  ],
  [
    "Romanian customer-care coordination with technical answers, not scripts",
    "Dispatch, courier and cash-on-delivery monitoring",
    "Returns and warranty intake with root-cause tracking"
  ],
  [
    "Promotion and peak campaign maintenance",
    "Reporting on cancellations, refusals and net margin in RON",
    "Optimization queued weekly by revenue and risk"
  ]
];

const organicLists: string[][] = [
  [
    "Romanian terms for models, specifications and everyday use cases",
    "Exact model numbers up front, marketing adjectives behind them",
    "Attribute completeness, which feeds category filters"
  ],
  [
    "Category placement and variant structure done properly",
    "Clear main imagery as a click-through factor",
    "Ratings handled without incentives that break platform rules"
  ],
  [
    "Total price, stock and delivery time kept competitive together",
    "Seasonal content refreshed ahead of school and peak",
    "Competitor tracking across Romanian marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin, stock depth and warranty exposure",
    "Sponsored or campaign visibility where CEL.ro offers it",
    "Accessory bundles that attach case, cable or installation sensibly"
  ],
  [
    "Timing around Black Friday, back to school and product launches",
    "Romanian creative for every event, checked for spec accuracy",
    "Launch support separated from clearance activity"
  ],
  [
    "Discount depth modelled against fees, VAT, freight and returns",
    "Budget split across CEL.ro and adjacent Romanian channels",
    "Promotion measured on kept orders, not dispatched ones"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, complaints and cancellation monitoring",
    "Listing status — rejected data, missing labels or compliance flags",
    "Dispatch, tracking and courier performance"
  ],
  [
    "Returns, refusals and warranty claims with cause analysis",
    "Stock accuracy and supplier lead-time monitoring",
    "Price monitoring in RON across competitors"
  ],
  [
    "Compliance maintenance: GPSR, EPR, WEEE, VAT and labelling",
    "Peak and courier-capacity awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "Smartphone, computer mouse, stylus and keyboard on a desk",
    "title": "Phones & peripherals"
  },
  {
    "img": "/images/elc-insight-seo.webp",
    "alt": "Monitor showing a mountain lake above a keyboard on a wooden desk",
    "title": "Monitors & desks"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Open organiser case holding cables, chargers, a mouse and adapters",
    "title": "Cables & accessories"
  },
  {
    "img": "/images/elc-insight-retention.webp",
    "alt": "Four orange braided USB cables against a blue background",
    "title": "Charging, specified"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red pots on a gas hob in a bright white kitchen",
    "title": "Kitchen & home"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Grey sectional sofa and round coffee table beside garden windows",
    "title": "Home ranges"
  },
  {
    "img": "/images/uk-ind-sports.webp",
    "alt": "People training with resistance bands in a dark gym",
    "title": "Sport & fitness"
  },
  {
    "img": "/images/tvv-warehouse.webp",
    "alt": "Warehouse worker with a clipboard among stacked cardboard boxes",
    "title": "Stock & dispatch"
  }
];

const creativeLists: string[][] = [
  [
    "Main images of the exact model and colour that ships",
    "Port, dimension and compatibility graphics in Romanian",
    "What's-in-the-box visuals, charger included or not",
    "Scale shots for televisions, monitors and appliances"
  ],
  [
    "Energy-label and safety information kept legible",
    "Black Friday and back-to-school campaign creative",
    "Brand presentation consistent across the range",
    "Short setup clips that prevent returns"
  ]
];

const journeyLabels = [
  "Model search",
  "Spec comparison",
  "Warranty check",
  "Delivery in RON"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Total price against comparable models, delivery included",
      "Current models beside honest clearance lines",
      "Promotion depth planned around stock, not panic"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Exact imagery that survives side-by-side comparison",
      "Specifications and compatibility in plain sight",
      "Real stock and dispatch times, updated"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Named warranty and service route",
      "Romanian manuals and correct plugs",
      "Clear returns and cash-on-delivery terms"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Accessories and consumables that genuinely fit",
      "Upgrade paths when models change",
      "Reputation built on kept promises"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Compliance",
  "Catalogue ready",
  "Campaign launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Romanian Retail Calendar",
    "items": [
      "Black Friday, back to school, Christmas, gaming launches and summer cooling",
      "Ranges built around school, home office and gifting",
      "Stock and courier capacity planned against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with modelled net margin and refusal exposure",
      "Markdown cadence by model age and stock depth",
      "Price monitoring across Romania during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled only where stock is real",
      "Romanian imagery and copy refreshed ahead of peak",
      "New models supported inside seasonal traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, VAT, freight and returns",
      "Warranty and refusal patterns from event orders",
      "Learnings fed into the next peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, model data, warranty, compliance, stock and delivery. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Romanian demand and competitor analysis, plus a RON margin model with returns and refusals in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Romanian peaks, with compliance owners named."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, specs and stock feeds fixed before promotion is pushed."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to stock and season."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Cancellations, warranty and delivery monitored weekly, then more categories."
  }
];

const fitRows = [
  {
    "goal": "Launch in Romania",
    "fit": "Partner eligibility, Romanian catalogue, VAT and delivery set up properly."
  },
  {
    "goal": "Fix rejected listings",
    "fit": "Model data, labels and compliance fields rebuilt."
  },
  {
    "goal": "Improve discovery",
    "fit": "Romanian search, filters and attribute completeness."
  },
  {
    "goal": "Cut cancellations",
    "fit": "Real stock, confirmed orders and honest dispatch times."
  },
  {
    "goal": "Win Black Friday",
    "fit": "Stock, price and courier capacity ready months early."
  },
  {
    "goal": "Protect standing",
    "fit": "Warranty, returns and delivery monitoring with escalation."
  },
  {
    "goal": "Sell electronics lawfully",
    "fit": "GPSR, WEEE, EPR, energy labels and Romanian manuals."
  },
  {
    "goal": "Expand across Romania",
    "fit": "One catalogue across CEL.ro, other marketplaces and your store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Specification-First Thinking",
    "body": "We start from the model number and work outward, as shoppers do."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Acceptance",
    "body": "Partner terms and placement are CEL.ro's call; we say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Romanian, Properly",
    "body": "Listings and care in the language customers complain in."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Stock, cancellations and warranty monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Black Friday planned while stock can still be bought."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Refusal and return causes drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin in RON after freight and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Romanian marketplaces and your own store from one catalogue."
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
    "name": "IT accessories seller",
    "sub": "CEL.ro — peripherals",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Black headphones, laptop, phone and smartwatch on a white desk",
    "gallery": "Compatibility rebuild",
    "challenge": "Cables and docks listed by supplier title, so buyers guessed what fitted.",
    "services": "Romanian catalogue, compatibility data and imagery.",
    "strategy": "Exact devices, ports and wattage stated; bundles built around real setups.",
    "result": "Fewer wrong-item returns and steadier ratings.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Wrong-item returns"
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
    "name": "Home electronics range",
    "sub": "CEL.ro — delivery",
    "img": "/images/uk-journey-deliver.webp",
    "alt": "Courier handing a parcel to a customer beside a white van",
    "gallery": "Dispatch honesty",
    "challenge": "Supplier stock shown as available, then orders cancelled at peak.",
    "services": "Stock feeds, order confirmation and courier planning.",
    "strategy": "Real availability, cash-on-delivery checks and realistic promises.",
    "result": "Fewer cancellations and refused parcels.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Cancellations"
      },
      {
        "value": "Fewer",
        "label": "Refusals"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
      }
    ]
  },
  {
    "name": "Smart-home brand",
    "sub": "CEL.ro — connected home",
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Store shelves of boxed smart plugs and light bulbs",
    "gallery": "Spec clarity",
    "challenge": "Plugs and bulbs sold without protocol, load or app detail.",
    "services": "Product data, compliance fields and campaign planning.",
    "strategy": "Romanian setup content, GPSR information and honest bundles.",
    "result": "Better conversion on comparable traffic.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Setup returns"
      },
      {
        "value": "Earlier",
        "label": "Peak readiness"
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
    <div className="cel-card-head">
      <span className="cel-tile cel-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cel-list-card">
      <div className="cel-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CelRoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cel-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">CEL.ro Seller Management</Pill>
              <h1>CEL.ro Seller Management for Electronics, IT &amp; Home Brands in Romania</h1>
              <p className="lead">CEL.ro is a long-standing Romanian online retailer and marketplace where shoppers compare electronics, IT, phones, appliances and home ranges model by model. They read specifications closely, check warranty and delivery, and often still expect familiar payment options including cash on delivery. That makes exact Romanian product data, real stock and a workable service route worth more than a loud discount. We build the catalogue and operations to that standard.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cel-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a CEL.ro audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cel-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-acquisition.webp"
                  alt="Shopper in a blue jacket looking into a glass camera counter in an electronics store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cel-hero-stats">
                {heroStats.map((s) => (
                  <div className="cel-hero-stat" key={s.label}>
                    <span className="cel-hero-stat-icon">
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
      <section className="section cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>CEL.ro seller challenges we solve</h2>
            <p className="lead">Most stalled Romanian listings have a data or stock problem dressed up as a traffic one. One wrong model suffix can hide a product from every search that matters.</p>
          </div>
          <div className="cel-prob-grid">
            {problems.map((pr) => (
              <article className="cel-prob-card" key={pr.title}>
                <span className="cel-tile cel-tile-orange cel-tile-lg">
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
      <section className="section section-soft cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our CEL.ro services</h2>
            <p className="lead">Eight services in the order a comparison shopper judges you: eligibility and specs, compliant catalogue, then discovery, campaigns and kept orders.</p>
          </div>
          <div className="cel-services-grid">
            {services.map((sv) => (
              <article className="cel-service-card" key={sv.num}>
                <p className="cel-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cel-closing">Also selling through eMAG or other Romanian channels? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Romanian marketplace account management</h2>
            <p className="lead">Daily operations under comparison-shopping expectations — accurate stock, confirmed orders, Romanian care and warranty intake that actually answers.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cel-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to Romania and RON.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Model number, specifications, compatibility and warranty are the listing. In electronics, missing data does not merely leak conversion; it creates returns.</p>
          </div>
          <div className="cel-ops-grid">
            {catalogCards.map((c) => (
              <article className="cel-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cel-closing">On many ranges we review, compatibility lives only in a supplier PDF. Putting it in the Romanian listing is the cheapest returns reduction available.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>CEL.ro search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes brand and model search, category filters, price sorting and seasonal campaigns. Attribute completeness decides whether filters ever show you.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cel-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>CEL.ro advertising &amp; paid growth</h2>
            <p className="lead">Promotional levers depend on current partner options and category. Timing to Black Friday, school and launches — with real stock — beats raw spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cel-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, modelled in RON here.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; electronics creative</h2>
            <p className="lead">Images must show the exact model, ports and box contents that ship. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="cel-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cel-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cel-bullets-card">
            <div className="cel-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cel-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cel-page cel-navy">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; basket performance optimization</h2>
            <p className="lead">You do not control checkout, so conversion is upstream: the right model, honest stock, clear warranty and a total price that holds up.</p>
          </div>
          <div className="cel-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cel-journey-item">
                <h4 className="cel-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cel-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cel-conv-grid">
            {conversionCards.map((c) => (
              <article className="cel-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cel-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cel-closing cel-closing-navy">A kept order at a fair price out-earns a discounted parcel refused at the door. Confirmation and clarity quietly beat deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, warranty &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Cancellations, refusals, warranty claims and delivery performance affect standing far more than a star rating alone.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons &amp; Romanian peaks</h2>
            <p className="lead">The calendar runs on Black Friday, back to school, Christmas gifting, gaming launches and summer cooling — planned while couriers still have capacity.</p>
          </div>
          <div className="cel-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cel-timeline-item">
                <h4 className="cel-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cel-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cel-ops-grid">
            {campaignCards.map((c) => (
              <article className="cel-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cel-closing">Romanian Black Friday is won on stock and catalogue prepared months earlier, not prices improvised during the peak.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our CEL.ro growth process</h2>
            <p className="lead">Six steps, with eligibility and model data deliberately first. Photographing a range with wrong specs is money spent in the wrong order.</p>
          </div>
          <div className="cel-steps-grid">
            {steps.map((st) => (
              <article className="cel-step-card" key={st.num}>
                <p className="cel-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cel-closing">Promoting inaccurate stock harder only produces cancellations faster. Data and availability come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>CEL.ro services by business goal</h2>
            <p className="lead">Start from the outcome: a lawful Romanian launch, fewer returns, or a peak you are actually ready for.</p>
          </div>
          <div className="cel-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cel-compare-row${i % 2 === 1 ? " cel-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for CEL.ro</h2>
            <p className="lead">Eight reasons you can check. Ask us how we model cash-on-delivery refusals — that answer tells you more than a portfolio.</p>
          </div>
          <div className="cel-why-grid">
            {whyUs.map((w) => (
              <article className="cel-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>CEL.ro results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for peripherals, home electronics and smart home in Romania — directional outcomes only, never guaranteed results or acceptance. Full write-ups on the case studies page.</p>
          </div>
          <div className="cel-case-grid">
            {cases.map((c) => (
              <article className="cel-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cel-case-sub">{c.sub}</p>
                <Image className="cel-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cel-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cel-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cel-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cel-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cel-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cel-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cel-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cel-case-btns">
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
      <section className="section cel-page">
        <div className="container">
          <div className="cel-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>CEL.ro FAQs</h2>
            <p className="lead">Eight questions that come up in most CEL.ro conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cel-page final-cta-blue cel-cta">
        <div className="container">
          <h2>Find out whether your models can win the Romanian comparison</h2>
          <p className="lead">Book a CEL.ro audit. We will review eligibility, Romanian model data, warranty, GPSR and WEEE exposure, stock and delivery, and tell you which lines belong here and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row cel-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a CEL.ro audit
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
