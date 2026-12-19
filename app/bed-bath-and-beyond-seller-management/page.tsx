import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Bed Bath & Beyond Seller Management | Supplier & Drop-Ship Home",
  description: "Bed Bath & Beyond seller and supplier management: the Overstock-era online brand, supplier-first routes, home catalogue, freight, returns and margin.",
  alternates: { canonical: "https://dazzlecommerce.com/bed-bath-and-beyond-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bed-bath-and-beyond-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Bed Bath & Beyond Seller Management | Supplier & Drop-Ship Home",
    description: "Bed Bath & Beyond seller and supplier management: the Overstock-era online brand, supplier-first routes, home catalogue, freight, returns and margin.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bed Bath & Beyond Seller Management | Supplier & Drop-Ship Home",
    description: "Bed Bath & Beyond seller and supplier management: the Overstock-era online brand, supplier-first routes, home catalogue, freight, returns and margin.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is this the same Bed Bath & Beyond as the old store chain?",
    "a": "No, and the distinction matters. The original US store chain went through bankruptcy and its stores closed; Overstock acquired the brand and rebranded its online home business under the Bed Bath & Beyond name. Brand ownership and store plans have continued to evolve since, so we verify who you would actually be trading with today before any work starts."
  },
  {
    "q": "Can we simply open a marketplace seller account?",
    "a": "Do not assume so. The realistic route has generally been supplier-first — wholesale, drop-ship or partner arrangements with the retailer — rather than an open self-serve marketplace. We confirm the current program, categories and requirements for your range first, and tell you plainly if there is no route."
  },
  {
    "q": "What sells here?",
    "a": "Home, in the broad sense the Overstock business was built on: furniture, bedding, bath, kitchen, decor, storage and outdoor. Value-conscious shoppers, big-ticket items and freight economics shape everything."
  },
  {
    "q": "How do commercial terms generally work?",
    "a": "Supplier models differ from marketplace commission: wholesale cost, drop-ship terms, freight responsibility, returns and damage allowances, promotional funding and payment terms may all be in play. We model the agreement offered, line by line, before you sign it."
  },
  {
    "q": "Who handles delivery of a sofa?",
    "a": "That depends on the arrangement, and it is the question that decides margin. Parcel, freight, room-of-choice and assembly expectations, damage rates and return collection must be explicit — a sofa returned at your cost is not a rounding error."
  },
  {
    "q": "Do the old coupons and registry habits still apply?",
    "a": "Shopper memory of the old brand is real, but programs, coupons and services belong to the current operator and change. We trade on what the site offers now, not nostalgia."
  },
  {
    "q": "Can a non-US brand supply?",
    "a": "Possibly, with US inventory, entity, tax, banking, product compliance and returns arrangements answered. Bulky home goods shipped cross-border parcel by parcel rarely survive the freight bill."
  },
  {
    "q": "What should we fix before approaching them?",
    "a": "Dimensions, materials, weight, packaging, damage rates, image quality and a landed-cost model that includes freight and returns. A home buyer asks about all of them."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-couch",
    "value": "Home first",
    "label": "Furniture to kitchen"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Supplier-led",
    "label": "Route verified first"
  },
  {
    "icon": "fa-solid fa-clock-rotate-left",
    "value": "Rebranded",
    "label": "Overstock-era online brand"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Freight matters",
    "label": "Bulky economics"
  }
];

const heroChecks = [
  "The honest starting point: the original store chain closed after bankruptcy and Overstock rebranded its online business under this name, so we verify the current operator and seller route before promising anything",
  "Supplier-first, not open-marketplace: wholesale, drop-ship or partner terms, freight and returns responsibility confirmed in writing for your categories",
  "Home catalogue discipline — dimensions, materials, weight, assembly and packaging — because in furniture, missing data becomes a freight return"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Pitching the company that no longer exists",
    "body": "A plan built on the old store chain, its coupons and its buyers."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Assuming an open seller account",
    "body": "Weeks spent looking for a self-serve door that may not be there."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Dimensions buried or wrong",
    "body": "Sofas that do not fit the room, the doorway or the listing."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Fabric and material vagueness",
    "body": "Upholstery, fill, wood and finish described in adjectives, not facts."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Freight priced after the agreement",
    "body": "Bulky delivery and damage discovered once terms are signed."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Packaging that loses to carriers",
    "body": "Corners, glass and flat-pack panels arriving as claims."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Assembly treated as a footnote",
    "body": "Tools, time and two-person jobs hidden until the review."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Colour that changes by screen",
    "body": "No swatch logic, no daylight imagery, predictable returns."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Stock accuracy on slow lines",
    "body": "A discontinued finish still taking orders."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Promotional funding unmodelled",
    "body": "Sale events agreed without knowing the net by line."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Returns with no collection plan",
    "body": "A bed frame nobody has arranged to take back."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Small goods traded like furniture",
    "body": "Kitchen and bath lines given freight logic instead of basket logic."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Supplier & Route Management",
    "href": "/ecommerce-management/",
    "body": "Current program, operator and terms verified, then the trading rhythm once a range is accepted."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Dimensions, materials, weight, assembly and imagery for furniture, bedding, kitchen and decor."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Search & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Research built on room, style, material, size and the words value-conscious home shoppers use."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Sale Events",
    "href": "/ecommerce-ppc/",
    "body": "Event offers and funding modelled by line, freight and damage included."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Home Management",
    "body": "Spring refresh, outdoor, back to college, holiday hosting and January organisation."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Home Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Room sets, scale and detail imagery that answers fit before a truck is booked."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Right size, clear materials and sensible room completion without discounting everything."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Home Channel Expansion",
    "href": "/ecommerce-marketing/",
    "body": "Damage, returns and net by line, plus a route across US home retailers and marketplaces."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from room, style, material, finish and dimensions",
      "Competitor assortment and delivered-price analysis, freight included",
      "Compliance mapping: safety, flammability, labelling, Prop 65 and US product rules where they apply"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with style, material, size and finish where they matter",
      "Full dimensions, weight, doorway and assembly detail",
      "Materials, fill, care and what is in the box",
      "Bedding sizes, thread and fill given the same rigour as furniture"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Sizes and finishes grouped under one design the way shoppers filter",
      "Collections and room sets linked without confusing the buy",
      "Single pieces, sets and bundles kept distinct",
      "Seasonal and clearance lines separated from core range"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, damage and returns tracked by line and finish",
      "Return and claim reasons feeding data and packaging fixes",
      "Slow finishes promoted or exited deliberately",
      "Content refreshed ahead of each home season"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Supplier management — program file, range and terms",
    "Catalogue, dimension and finish maintenance included",
    "Delivered-price monitoring across US home competitors"
  ],
  [
    "Customer care coordination on delivery and damage",
    "Dispatch, freight and stock-accuracy monitoring",
    "Returns and collection handling with root-cause tracking"
  ],
  [
    "Sale-event and seasonal maintenance",
    "Reporting on damage, returns and net margin",
    "Optimization queued weekly and prioritised by cost of failure"
  ]
];

const organicLists: string[][] = [
  [
    "Search terms from room, style, material and size",
    "Titles with design and defining material up front",
    "Attribute completeness, which feeds size and finish filters"
  ],
  [
    "Category placement and variant structure done properly",
    "Room-set imagery as a click-through factor",
    "Ratings handled without incentives that break retailer rules"
  ],
  [
    "Delivered price against comparable ranges, freight included",
    "Seasonal content refreshed before outdoor and holiday",
    "Competitor tracking across US home retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin, stock and freight class",
    "Featured or sponsored visibility where the program offers it",
    "Room bundles that lift basket without hiding delivery cost"
  ],
  [
    "Timing built around spring, outdoor, college and holiday events",
    "Creative and copy prepared for every event",
    "New-range launch separated from clearance activity"
  ],
  [
    "Discount and funding modelled against freight, damage and returns",
    "Budget split across this channel and adjacent home retailers",
    "Promotion measured on net margin, not units alone"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, damage complaints and quality-signal monitoring",
    "Listing status — suppressed lines, bad dimensions or missing data",
    "Dispatch, freight and cancellation performance"
  ],
  [
    "Returns and claims tracking by line, with cause analysis",
    "Stock accuracy and discontinued-finish monitoring",
    "Delivered-price monitoring across US home retail"
  ],
  [
    "Compliance maintenance: safety, labelling and tax arrangements",
    "Retail calendar and event-deadline awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-creative-content-kitchenary.webp",
    "alt": "Black frying pans and lidded pots on a pale surface",
    "title": "Kitchen & cookware"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas stove in a bright kitchen",
    "title": "Cooking & hosting"
  },
  {
    "img": "/images/ecommerce-creative-content-kitchenary-product.webp",
    "alt": "Red plates and utensils on a shelf against white tiles",
    "title": "Table & storage"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Grey sectional sofa before tall windows looking onto trees",
    "title": "Living room"
  },
  {
    "img": "/images/can-ind-home.webp",
    "alt": "Pale sofas and shelving in a sunlit open living room",
    "title": "Room sets"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Grey sofa and black coffee table in a modern living room",
    "title": "Furniture scale"
  },
  {
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "A desktop monitor showing a furniture shopping website",
    "title": "Online-first retail"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a white van",
    "title": "Delivery & freight"
  }
];

const creativeLists: string[][] = [
  [
    "Room sets that show scale honestly",
    "Dimension and doorway graphics shoppers can read",
    "Material, stitching and finish close-ups",
    "What's-in-the-box and assembly visuals"
  ],
  [
    "Colour-accurate imagery across every finish",
    "Outdoor, college and holiday campaign creative",
    "Brand presentation held to home-retail standard",
    "Short clips that show assembly, not slogans"
  ]
];

const journeyLabels = [
  "Room or move",
  "Style and size",
  "Delivered price",
  "Delivery day"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price against comparable ranges",
      "Core lines beside seasonal and sale lines",
      "Funding depth planned by line, not panic"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Room imagery that survives comparison",
      "Dimensions, materials and assembly in plain sight",
      "Stock kept honest on slow finishes"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Accurate colour and material description",
      "Clear delivery, damage and returns expectations",
      "Reviews answered, packaging problems fixed"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Collections customers complete room by room",
      "Seasonal reasons to return",
      "Habit built on quality, not only sales"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Route & terms",
  "Catalogue ready",
  "Season launch",
  "Event peak",
  "Clearance"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Home Calendar",
    "items": [
      "Spring refresh, outdoor living, back to college, holiday hosting and January organisation",
      "Ranges built around moves, rooms and occasions",
      "Stock and freight capacity planned against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with modelled net margin and damage exposure",
      "Markdown cadence by line and freight class",
      "Delivered-price monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for accepted categories only",
      "Imagery and copy refreshed ahead of peak",
      "New lines supported inside seasonal traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after freight, damage and returns",
      "Finish and size learnings from event buyers",
      "Clearance planned before bulky stock becomes rent"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Current route, operator, categories, dimensions, packaging and freight. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Demand and delivered-price analysis, plus a landed-cost model with damage and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month home calendar, with assortment and freight owners named."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, dimensions and packaging fixed before any event is pushed."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal events and visibility timed to the home year."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Damage, returns and delivery monitored weekly, then more categories where accepted."
  }
];

const fitRows = [
  {
    "goal": "Find out if a route exists",
    "fit": "Current program and category review before spend, with a plain answer."
  },
  {
    "goal": "Price a supplier agreement",
    "fit": "Freight, damage, returns and funding modelled line by line."
  },
  {
    "goal": "Fix dimensions and damage",
    "fit": "Data, scale imagery and packaging rebuilt for bulky goods."
  },
  {
    "goal": "Improve discovery",
    "fit": "Search, filters and attribute completeness by size and finish."
  },
  {
    "goal": "Win a home season",
    "fit": "Stock and freight ready before outdoor, college or holiday."
  },
  {
    "goal": "Protect service standing",
    "fit": "Dispatch, claims and returns monitoring with escalation."
  },
  {
    "goal": "Enter the US properly",
    "fit": "US stock, compliance, tax and returns arrangements answered first."
  },
  {
    "goal": "Expand across home retail",
    "fit": "One governed catalogue across US home retailers and marketplaces."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Route-First Thinking",
    "body": "We establish who operates the brand and how suppliers trade before building anything."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the History",
    "body": "This is not the old store chain, and we will not sell you a plan that pretends otherwise."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Dimensions and materials treated as freight data, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Damage, claims and delivery monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Seasons planned while bulky stock can still be moved."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net by line after freight and return causes drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after damage and collection — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Home retailers, marketplaces and your own store from one catalogue."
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
    "name": "Furniture supplier",
    "sub": "Bed Bath & Beyond — living",
    "img": "/images/ind-ind-home.webp",
    "alt": "Cream sofas and a round coffee table in a bright living room",
    "gallery": "Dimension rebuild",
    "challenge": "Good sofas listed without doorway, weight or assembly detail.",
    "services": "Catalogue, scale imagery and packaging.",
    "strategy": "Full dimensions, materials and delivery expectations before purchase.",
    "result": "Fewer freight returns and cleaner delivery days.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Freight returns"
      },
      {
        "value": "Clearer",
        "label": "Size choice"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Seasonal home range",
    "sub": "Bed Bath & Beyond — decor",
    "img": "/images/aliexpress-tile-lifestyle.webp",
    "alt": "Wooden chairs and a small stove before tall winter windows",
    "gallery": "Season planning",
    "challenge": "Winter lines planned on average demand and late freight.",
    "services": "Forecasting, freight planning and campaigns.",
    "strategy": "Stock committed ahead of season, finishes edited hard.",
    "result": "Availability when shoppers were actually furnishing.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Stockouts"
      },
      {
        "value": "Earlier",
        "label": "Season readiness"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
      }
    ]
  },
  {
    "name": "Storage brand",
    "sub": "Bed Bath & Beyond — organisation",
    "img": "/images/ecommerce-creative-content-harvest-table.webp",
    "alt": "Cardboard storage boxes with folded white linens",
    "gallery": "Packaging fix",
    "challenge": "Parcel lines damaged in transit and described by capacity alone.",
    "services": "Packaging, dimensions and basket content.",
    "strategy": "Stronger cartons, room-by-room bundles and honest sizes.",
    "result": "Fewer claims and larger organisation baskets.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Damage claims"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Cleaner",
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
    <div className="bbb-card-head">
      <span className="bbb-tile bbb-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bbb-list-card">
      <div className="bbb-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BedBathAndBeyondSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bbb-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Bed Bath &amp; Beyond Seller Management</Pill>
              <h1>Bed Bath &amp; Beyond Seller Management, With the Route Verified First</h1>
              <p className="lead">The name on the site carries decades of US home-shopping memory, but the business behind it changed: the original Bed Bath &amp; Beyond store chain closed after bankruptcy, and Overstock acquired the brand and rebranded its online home operation under it. That makes this a value-led, online-first home retailer — furniture, bedding, kitchen, decor — and usually a supplier or drop-ship conversation rather than an open marketplace signup. We verify the current route first, then build a home range whose freight economics actually work.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bbb-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bed Bath audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bbb-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-seo-luxury-comforts.webp"
                  alt="Cream sofa, wooden tables and a lamp in a bright living room"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bbb-hero-stats">
                {heroStats.map((s) => (
                  <div className="bbb-hero-stat" key={s.label}>
                    <span className="bbb-hero-stat-icon">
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
      <section className="section bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Bed Bath &amp; Beyond challenges we solve</h2>
            <p className="lead">Most wasted effort here comes from trading with a memory: the old chain, its coupons, its buyers. The current operator, program and freight terms are the real starting point.</p>
          </div>
          <div className="bbb-prob-grid">
            {problems.map((pr) => (
              <article className="bbb-prob-card" key={pr.title}>
                <span className="bbb-tile bbb-tile-orange bbb-tile-lg">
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
      <section className="section section-soft bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Bed Bath &amp; Beyond services</h2>
            <p className="lead">Eight services in the order a home buyer will judge you: route and terms, a complete catalogue, then discovery, events and repeat rooms.</p>
          </div>
          <div className="bbb-services-grid">
            {services.map((sv) => (
              <article className="bbb-service-card" key={sv.num}>
                <p className="bbb-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bbb-closing">Supplying other US home retailers and marketplaces too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Supplier &amp; drop-ship account management</h2>
            <p className="lead">Daily operations under home-retail expectations — accurate stock, freight that arrives intact, careful delivery communication and returns with a collection plan.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bbb-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a route check in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Dimensions, materials, weight and assembly are the listing. In furniture, missing data is not a conversion leak; it is a truck coming back.</p>
          </div>
          <div className="bbb-ops-grid">
            {catalogCards.map((c) => (
              <article className="bbb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bbb-closing">On many home ranges we review, the real dimensions live in a factory spec sheet nobody published. Putting them in the listing is cheaper than freight returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes room and style search, size and finish filters and sale events. If dimensions are not structured, filters cannot find you.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bbb-closing">Site search and web search are different disciplines, and size filters bind both. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Sale events &amp; paid growth</h2>
            <p className="lead">Featured levers depend on the program you are in, and sale events do most of the work. Delivered price and timing beat spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bbb-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, always inside the home calendar.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; home creative</h2>
            <p className="lead">Imagery must answer scale, material and colour before a truck is booked. Eight asset types below, in the order they usually matter to a home shopper.</p>
          </div>
          <div className="bbb-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bbb-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bbb-bullets-card">
            <div className="bbb-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bbb-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bbb-page bbb-navy">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; basket performance optimization</h2>
            <p className="lead">You do not control checkout or the retailer's events, so conversion is upstream: the right size, honest materials, a complete room and stock that exists.</p>
          </div>
          <div className="bbb-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bbb-journey-item">
                <h4 className="bbb-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bbb-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bbb-conv-grid">
            {conversionCards.map((c) => (
              <article className="bbb-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bbb-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bbb-closing bbb-closing-navy">A room completed over three orders is worth more than a sale bought once. Accurate scale and intact delivery quietly out-earn deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, freight &amp; supplier performance</h2>
            <p className="lead">The monitoring layer. Damage, claims, freight and stock accuracy affect standing far more than a star rating alone.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons &amp; home peaks</h2>
            <p className="lead">The calendar runs on spring refresh, outdoor, back to college, holiday hosting and January organisation — planned while bulky stock can still move.</p>
          </div>
          <div className="bbb-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bbb-timeline-item">
                <h4 className="bbb-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bbb-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bbb-ops-grid">
            {campaignCards.map((c) => (
              <article className="bbb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bbb-closing">Outdoor, college and holiday are won on stock and freight prepared months earlier, not on discounts invented during the event.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Bed Bath &amp; Beyond growth process</h2>
            <p className="lead">Six steps, with route verification deliberately first. Photographing a range with no supplier door to enter is money spent in the wrong order.</p>
          </div>
          <div className="bbb-steps-grid">
            {steps.map((st) => (
              <article className="bbb-step-card" key={st.num}>
                <p className="bbb-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bbb-closing">Promoting an incomplete catalogue harder only books more return trucks. Route and data come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Services by business goal</h2>
            <p className="lead">Start from the outcome: a confirmed route, a priced agreement, or fewer freight returns.</p>
          </div>
          <div className="bbb-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bbb-compare-row${i % 2 === 1 ? " bbb-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for this channel</h2>
            <p className="lead">Eight reasons you can check. Ask us what a returned sofa does to your margin — that answer tells you more than a portfolio.</p>
          </div>
          <div className="bbb-why-grid">
            {whyUs.map((w) => (
              <article className="bbb-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for furniture, decor and storage in the US — directional outcomes only, never guaranteed results, acceptance or terms. Full write-ups on the case studies page.</p>
          </div>
          <div className="bbb-case-grid">
            {cases.map((c) => (
              <article className="bbb-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bbb-case-sub">{c.sub}</p>
                <Image className="bbb-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bbb-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bbb-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bbb-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bbb-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bbb-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bbb-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bbb-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bbb-case-btns">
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
      <section className="section bbb-page">
        <div className="container">
          <div className="bbb-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Bed Bath &amp; Beyond FAQs</h2>
            <p className="lead">Eight questions that come up in most Bed Bath &amp; Beyond conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bbb-page final-cta-blue bbb-cta">
        <div className="container">
          <h2>Verify the route before you build the range</h2>
          <p className="lead">Book a Bed Bath audit. We will verify the current supplier route and terms, review dimensions, packaging, freight, damage and returns, and tell you which lines belong here, which belong elsewhere and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bbb-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bed Bath audit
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
