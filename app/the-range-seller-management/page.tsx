import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "The Range Seller Management UK | Marketplace Agency",
  description: "The Range marketplace management: curated application, UK home and garden ranges, compliance, bulky dispatch, seasonal trading and seller fees.",
  alternates: { canonical: "https://dazzlecommerce.com/the-range-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/the-range-seller-management/",
    siteName: "Dazzle Commerce",
    title: "The Range Seller Management UK | Marketplace Agency",
    description: "The Range marketplace management: curated application, UK home and garden ranges, compliance, bulky dispatch, seasonal trading and seller fees.",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Range Seller Management UK | Marketplace Agency",
    description: "The Range marketplace management: curated application, UK home and garden ranges, compliance, bulky dispatch, seasonal trading and seller fees.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on The Range?",
    "a": "By application, not by opening an account and uploading everything you own. The Range curates marketplace sellers whose home, garden, DIY, craft or seasonal ranges complement its own stores and website. You present the range, prices, fulfilment and service standards; if accepted, products are listed to its taxonomy and you dispatch to UK customers under its seller terms."
  },
  {
    "q": "Who is eligible for The Range marketplace?",
    "a": "Established businesses, typically UK-registered or able to serve UK customers properly, with compliant products, reliable stock, VAT and returns arrangements and service levels a high-street retailer can put its name beside. A handful of unrelated SKUs rarely makes a curated case."
  },
  {
    "q": "What are The Range seller fees?",
    "a": "Expect commission on sales under your seller agreement, with the rate and any other charges set by category and contract rather than a public tariff we should invent here. Add delivery, returns, packaging and your own service cost; we model the signed terms line by line before you commit range."
  },
  {
    "q": "Who fulfils orders?",
    "a": "Marketplace sellers generally dispatch their own stock to the delivery promises shown on the product page, including the awkward truth about bulky garden furniture and two-person items. If your warehouse cannot keep the promise in May, the listing should not make it."
  },
  {
    "q": "The Range, Dunelm, B&Q or Amazon?",
    "a": "The Range shopper is furnishing a home, sorting a garden or buying seasonal and craft lines at value prices; Dunelm is softer homewares, B&Q is DIY authority, Amazon is everything and a price fight. Curation here means less direct clutter and more expectation that the range belongs."
  },
  {
    "q": "What compliance matters in the UK?",
    "a": "Product safety, labelling, timber and chemical rules where relevant, electrical and toy standards, UK VAT, consumer distance-selling and returns, plus packaging obligations as they apply. We flag the questions; your compliance adviser answers them."
  },
  {
    "q": "Can we list our whole catalogue?",
    "a": "Usually the better application is a coherent range that fills gaps beside The Range's own lines — garden storage, craft, seasonal, pet, home organisation — priced for its customer. Curation rewards fit, not volume."
  },
  {
    "q": "What happens at Christmas and in garden season?",
    "a": "The year bends around spring garden, summer outdoor living, back-to-school and a long Christmas build. Stock, imagery and dispatch capacity are planned months ahead, because a curated shelf space wasted in November does not come back."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-couch",
    "value": "Curated",
    "label": "Application, not upload"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "UK home & garden",
    "label": "Stores and website halo"
  },
  {
    "icon": "fa-solid fa-ruler-combined",
    "value": "Your dispatch",
    "label": "Bulky promises kept"
  },
  {
    "icon": "fa-solid fa-truck-ramp-box",
    "value": "Seasonal",
    "label": "Garden to Christmas"
  }
];

const heroChecks = [
  "A range case, not a catalogue dump: lines that complement The Range's own home, garden and seasonal shelves at its price points",
  "Signed commission, delivery and returns modelled per SKU — bulky furniture and low-value craft fail in different ways",
  "UK compliance, VAT and service levels ready for a retailer putting its name beside your dispatch"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Everything uploaded in spirit",
    "body": "An unrelated catalogue presented to a curated buyer."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Range that duplicates the host",
    "body": "Lines The Range already sells cheaper under its own name."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Amazon prices, retail expectations",
    "body": "Marketplace maths that ignore service and returns here."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Bulky delivery hand-waved",
    "body": "Garden furniture promised like a parcel, May chaos included."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Seasonal stock applied for late",
    "body": "Christmas lines pitched when the shelf was decided in summer."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Compliance file thin",
    "body": "Safety, labelling or timber evidence missing when asked."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Imagery below the store standard",
    "body": "Supplier cut-outs beside a retailer's own photography."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Dimensions and assembly vague",
    "body": "Sofas, sheds and storage bought without the measurements that matter."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Stock shared without discipline",
    "body": "Amazon and your site selling the units The Range shows."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns treated as insult",
    "body": "UK consumer rules met with surprise instead of process."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Value customer misunderstood",
    "body": "Premium pricing in a value home and garden shop."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No seasonal capacity plan",
    "body": "Dispatch that collapses exactly when gardens wake up."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Marketplace Application and Range Case",
    "body": "Category fit, price architecture and service evidence a buyer can approve.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Data to Retail Standard",
    "body": "Taxonomy, dimensions, materials, assembly and care detail complete."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Search and Category Placement",
    "body": "Home, garden and craft terms UK shoppers use on the site.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions Within the Agreement",
    "body": "Seasonal events and price activity the contract actually allows.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Garden and Christmas Planning",
    "body": "Spring, summer, back-to-school and the long festive build."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Room-Set and Garden Photography",
    "body": "Scale, finish and use shown to retail standard.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Service and Returns Discipline",
    "body": "Dispatch promises, bulky delivery and UK consumer care.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "SKU-Level Margin Reporting",
    "body": "Commission, carriage and returns after the season, not before.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Shelf homework",
    "items": [
      "What The Range sells itself, and where gaps sit",
      "Dunelm, B&Q, Argos and Amazon price context",
      "Compliance and category requirements"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product pages",
    "items": [
      "Dimensions, weight, materials and assembly in plain English",
      "Delivery and returns terms a customer can plan around",
      "Safety and care detail where the line needs it",
      "Titles in shopper language, not supplier codes"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range architecture",
    "items": [
      "Coherent collections by room, garden or season",
      "Good, better and best at value price points",
      "Bulky and parcel lines separated operationally",
      "Seasonal lines timed, not left listed all year"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "After launch",
    "items": [
      "Returns reasons fed into product data",
      "Stock accuracy against every channel",
      "Slow lines repriced or retired",
      "Next season pitched from evidence"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Orders and dispatch promises watched daily",
    "Stock reconciled against your site and Amazon",
    "Customer messages answered to retailer standard"
  ],
  [
    "Bulky deliveries booked and tracked",
    "Returns inspected and causes logged",
    "Product data corrections queued"
  ],
  [
    "Seasonal capacity checked before peaks",
    "Commission and carriage reconciled",
    "Weekly SKU margin report"
  ]
];

const organicLists: string[][] = [
  [
    "Room, garden and craft search terms",
    "Correct taxonomy and filters",
    "First image at retail standard"
  ],
  [
    "Dimensions and finish visible early",
    "Reviews protected by accurate promises",
    "Collections shoppers can browse"
  ],
  [
    "Price against Dunelm, Argos and B&Q context",
    "Seasonal lines live before demand",
    "Host range changes watched for gaps"
  ]
];

const paidLists: string[][] = [
  [
    "Seasonal events within your agreement",
    "Price activity on lines with margin",
    "Bundles for rooms, gardens and craft kits"
  ],
  [
    "Garden spring and Christmas timing",
    "New collections launched into demand",
    "Clearance planned, not panicked"
  ],
  [
    "Commission and carriage in every offer",
    "Spend stopped where dispatch is the constraint",
    "Counted after returns, per SKU"
  ]
];

const healthLists: string[][] = [
  [
    "Dispatch and delivery performance",
    "Returns by reason and line",
    "Stock-outs on seasonal heroes"
  ],
  [
    "Customer messages and complaints",
    "Product data or compliance queries",
    "Carriage cost on bulky lines"
  ],
  [
    "Agreement, VAT and rule changes",
    "Weather-driven garden demand",
    "Exceptions with owners weekly"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Curved white seating and a low table in a minimalist living space",
    "title": "Garden furniture sets"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "A moody living room with sofas, timber panelling and framed art",
    "title": "Sheds and storage"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Material swatches in teal, red, stone and fabric textures",
    "title": "Craft and art"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Brightly coloured fabric swatches fanned out in a row",
    "title": "Home organisation"
  },
  {
    "img": "/images/fur-insight-retention.webp",
    "alt": "An orange sofa against tropical-leaf wall panels",
    "title": "Seasonal and Christmas"
  },
  {
    "img": "/images/fur-insight-seo.webp",
    "alt": "A warmly lit living room at dusk with city views",
    "title": "Pet lines"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Boxed furniture being unloaded from a delivery truck on a street",
    "title": "Room sets and scale"
  },
  {
    "img": "/images/uk-journey-discover.webp",
    "alt": "A woman at home browsing a product on her phone",
    "title": "Assembly and delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Room or garden context first",
    "Dimensions and scale reference",
    "Finish and material close-ups",
    "Assembly and fittings shown"
  ],
  [
    "Colour honest in daylight",
    "Seasonal styling without hiding the product",
    "Packaging and bulky delivery explained",
    "Consistent retail-standard sets"
  ]
];

const journeyLabels = [
  "Browse the range",
  "Check dimensions",
  "Delivery promise",
  "Room or garden done"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Fit",
    "items": [
      "Lines that complement the host",
      "Value price points",
      "Coherent collections"
    ]
  },
  {
    "title": "Detail",
    "items": [
      "Centimetres, materials, assembly",
      "Delivery terms plain",
      "Compliance ready"
    ]
  },
  {
    "title": "Service",
    "items": [
      "Dispatch kept in May and November",
      "Bulky delivery managed",
      "Returns without drama"
    ]
  },
  {
    "title": "Seasons",
    "items": [
      "Garden ready in spring",
      "Christmas pitched in summer",
      "Clearance planned"
    ]
  }
];

const campaignTimeline = [
  "Range case",
  "Compliance file",
  "Listings ready",
  "Garden spring",
  "Christmas build",
  "Season review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The UK home year",
    "items": [
      "Spring garden, summer outdoor living, back-to-school, autumn home refresh and Christmas",
      "Bank-holiday DIY and garden surges",
      "Weather watched, not cursed"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price mechanics",
    "items": [
      "Value architecture against host lines",
      "Seasonal offers within agreement",
      "Clearance before stock ages"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Attention",
    "items": [
      "Room sets refreshed for heroes",
      "Seasonal search terms in titles",
      "Collections live early"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the season",
    "items": [
      "Margin after commission, carriage and returns",
      "Returns causes fixed in data",
      "Next range case built from evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Fit and compliance audit",
    "body": "Range gaps, price points, safety files, VAT and dispatch capacity."
  },
  {
    "num": "02",
    "title": "Retail research",
    "body": "Host lines, Dunelm, B&Q and Argos context, seasonal demand."
  },
  {
    "num": "03",
    "title": "Range case",
    "body": "Coherent collections a curated buyer can approve."
  },
  {
    "num": "04",
    "title": "List to standard",
    "body": "Taxonomy, dimensions, imagery and delivery promises."
  },
  {
    "num": "05",
    "title": "Trade the seasons",
    "body": "Garden and Christmas capacity managed live."
  },
  {
    "num": "06",
    "title": "Earn the next shelf",
    "body": "Evidence-led expansion, line by line."
  }
];

const fitRows = [
  {
    "goal": "Get accepted",
    "fit": "Range case, compliance and service evidence."
  },
  {
    "goal": "Fill a real gap",
    "fit": "Lines beside, not against, the host."
  },
  {
    "goal": "Fix bulky delivery",
    "fit": "Promises, carriers and May capacity."
  },
  {
    "goal": "Meet retail imagery",
    "fit": "Room sets, scale and finish."
  },
  {
    "goal": "Win garden season",
    "fit": "Stock and dispatch ready in spring."
  },
  {
    "goal": "Pitch Christmas in time",
    "fit": "Summer decisions, November sales."
  },
  {
    "goal": "Know SKU margin",
    "fit": "Commission, carriage and returns together."
  },
  {
    "goal": "Add Dunelm or B&Q sensibly",
    "fit": "Different shelves, one stock truth."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Curation literacy",
    "body": "Fit beats volume in every application."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Retail standards",
    "body": "Data and imagery a high-street name can host."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Bulky honesty",
    "body": "Sheds are not parcels and we plan so."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Seasonal discipline",
    "body": "Christmas decided in summer."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "UK compliance awareness",
    "body": "Safety and VAT questions raised early."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Value pricing",
    "body": "The Range customer respected."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "SKU-level reporting",
    "body": "Averages hide the losing sofa."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Stock truth",
    "body": "One inventory across channels."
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
    "name": "Illustrative: Garden storage brand",
    "sub": "The Range — outdoor and storage",
    "img": "/images/uk-hero.webp",
    "alt": "Workers walking a tall warehouse aisle stacked with cartons and pallets",
    "gallery": "Spring range case",
    "challenge": "Good sheds pitched as a catalogue, delivery vague.",
    "services": "Range case and operations.",
    "strategy": "Coherent storage collection, dimensions and bulky promises rebuilt.",
    "result": "Illustrative aim: a curated shelf the warehouse can serve.",
    "metrics": [
      {
        "value": "Curated",
        "label": "Collection"
      },
      {
        "value": "Clear",
        "label": "Dimensions"
      },
      {
        "value": "Kept",
        "label": "May dispatch"
      }
    ]
  },
  {
    "name": "Illustrative: Craft supplier",
    "sub": "The Range — art and craft",
    "img": "/images/uk-market.webp",
    "alt": "An aerial view of London and the Thames under dramatic cloud",
    "gallery": "Kits and seasonal collections",
    "challenge": "Thousands of small SKUs, no collections shoppers could browse.",
    "services": "Range architecture and imagery.",
    "strategy": "Kits by hobby and season, value price points.",
    "result": "Illustrative aim: baskets instead of single low-value lines.",
    "metrics": [
      {
        "value": "Bundled",
        "label": "Kits"
      },
      {
        "value": "Seasonal",
        "label": "Collections"
      },
      {
        "value": "Viable",
        "label": "After carriage"
      }
    ]
  },
  {
    "name": "Illustrative: Home organisation range",
    "sub": "The Range — storage and home",
    "img": "/images/uk-land-delivery.webp",
    "alt": "A yellow delivery van on a city street at golden hour",
    "gallery": "Returns-reason rebuild",
    "challenge": "Storage returned because centimetres hid in PDFs.",
    "services": "Product data and photography.",
    "strategy": "Dimensions on images, room sets, assembly plain.",
    "result": "Illustrative aim: fewer avoidable returns.",
    "metrics": [
      {
        "value": "Measured",
        "label": "On the image"
      },
      {
        "value": "Clear",
        "label": "Assembly"
      },
      {
        "value": "Calmer",
        "label": "Returns"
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
    <div className="trg-card-head">
      <span className="trg-tile trg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="trg-list-card">
      <div className="trg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TheRangeSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero trg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">A curated UK shelf</Pill>
              <h1>The Range Seller Management for Home, Garden and Seasonal Brands</h1>
              <p className="lead">The Range is a British home and garden retailer first and a marketplace second. Sellers are curated to sit beside its own stores and website — garden storage, craft, seasonal lines and home organisation at value prices, dispatched by you to UK customers. We build the range case, meet the retail data standard and plan the bulky, seasonal reality behind the listing.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row trg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Assess my range case
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="trg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-home.webp"
                  alt="Grey sofas and shelving in a bright living room with full-height garden windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="trg-hero-stats">
                {heroStats.map((s) => (
                  <div className="trg-hero-stat" key={s.label}>
                    <span className="trg-hero-stat-icon">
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
      <section className="section trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why curated applications stall</h2>
            <p className="lead">Catalogue dumps, lines that duplicate the host, thin compliance files and garden furniture promised like parcels. Twelve reasons buyers say no:</p>
          </div>
          <div className="trg-prob-grid">
            {problems.map((pr) => (
              <article className="trg-prob-card" key={pr.title}>
                <span className="trg-tile trg-tile-orange trg-tile-lg">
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
      <section className="section section-soft trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Range case to seasonal dispatch</h2>
            <p className="lead">Eight services for a curated shelf, from application evidence to SKU margin after returns.</p>
          </div>
          <div className="trg-services-grid">
            {services.map((sv) => (
              <article className="trg-service-card" key={sv.num}>
                <p className="trg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="trg-closing">Comparing The Range with Dunelm, B&Q and Amazon? See <Link href="/platforms/">all platforms we support</Link> for where each collection belongs.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Dispatch promises a retailer can host</h2>
            <p className="lead">Orders, stock truth and bulky deliveries managed daily, especially when gardens wake up.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="trg-closing">The backbone is our <Link href="/ecommerce-management/">eCommerce management</Link> method, held to high-street service standards.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product data with centimetres and assembly</h2>
            <p className="lead">How to sell on The Range is retail discipline: taxonomy, dimensions, materials and delivery terms customers can plan around.</p>
          </div>
          <div className="trg-ops-grid">
            {catalogCards.map((c) => (
              <article className="trg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="trg-closing">Most storage returns were measured by the customer after delivery. Put the centimetres on the image.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Found by room, garden and season</h2>
            <p className="lead">Shoppers browse collections and search plain English. We place lines where a home project actually starts.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="trg-closing">Google is a separate craft, on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Seasonal offers within the agreement</h2>
            <p className="lead">The Range seller fees sit in your contract; promotions must survive commission, carriage and returns. We plan garden spring and Christmas accordingly.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="trg-closing">Wider media buying lives on our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; the curated shelf is worked here.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Room sets, gardens and scale</h2>
            <p className="lead">Eight photograph jobs to retail standard, from shed dimensions to craft kits.</p>
          </div>
          <div className="trg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="trg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="trg-bullets-card">
            <div className="trg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="trg-closing">Studio process on the <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page, pointed at homes and gardens.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section trg-page trg-navy">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From browse to a room finished</h2>
            <p className="lead">Conversion is fit, dimensions, delivery promise and a price the value customer believes.</p>
          </div>
          <div className="trg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="trg-journey-item">
                <h4 className="trg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right trg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="trg-conv-grid">
            {conversionCards.map((c) => (
              <article className="trg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list trg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="trg-closing trg-closing-navy">A smaller coherent range outsells a catalogue the buyer never wanted.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Service levels and seasonal stock</h2>
            <p className="lead">Dispatch, returns, compliance queries and weather-driven demand, watched weekly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Garden spring to Christmas</h2>
            <p className="lead">The UK home year is seasonal and unforgiving. Christmas shelf space is decided while everyone else is selling barbecues.</p>
          </div>
          <div className="trg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="trg-timeline-item">
                <h4 className="trg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right trg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="trg-ops-grid">
            {campaignCards.map((c) => (
              <article className="trg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="trg-closing">Applying with festive stock in October is a plan for next year.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Six stages from fit to next shelf</h2>
            <p className="lead">Compliance and range gaps first; photography once the collection deserves the shelf.</p>
          </div>
          <div className="trg-steps-grid">
            {steps.map((st) => (
              <article className="trg-step-card" key={st.num}>
                <p className="trg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="trg-closing">Curation cannot be gamed with volume. It can be earned with fit.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>What collection are you pitching?</h2>
            <p className="lead">Garden, craft, storage or seasonal — each row is a different buyer conversation.</p>
          </div>
          <div className="trg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`trg-compare-row${i % 2 === 1 ? " trg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why brands trust us with buyers</h2>
            <p className="lead">Honest fit, bulky realism and margin per SKU after the returns arrive.</p>
          </div>
          <div className="trg-why-grid">
            {whyUs.map((w) => (
              <article className="trg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative The Range engagements</h2>
            <p className="lead">Garden storage, craft and home organisation — labelled patterns, no invented sales.</p>
          </div>
          <div className="trg-case-grid">
            {cases.map((c) => (
              <article className="trg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="trg-case-sub">{c.sub}</p>
                <Image className="trg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="trg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="trg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="trg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="trg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="trg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="trg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="trg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row trg-case-btns">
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
      <section className="section trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>The Range fees, eligibility and dispatch</h2>
            <p className="lead">How to sell on The Range, who gets curated and what the agreement costs. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section trg-page final-cta-blue trg-cta">
        <div className="container">
          <h2>Would a buyer curate your range?</h2>
          <p className="lead">Send the collection, prices and dispatch setup. We will check host gaps, compliance, commission maths and seasonal capacity, then tell you how to pitch it — or which shelf fits better.</p>
          <div className="btn-row trg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Assess my range case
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
