import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "AptDeco Seller Management | Secondhand Designer Furniture",
  description: "AptDeco seller management for US secondhand designer furniture: curation and condition grading, local delivery and bulky logistics, pricing against retail, photography and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/aptdeco-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/aptdeco-seller-management/",
    siteName: "Dazzle Commerce",
    title: "AptDeco Seller Management | Secondhand Designer Furniture",
    description: "AptDeco seller management for US secondhand designer furniture: curation and condition grading, local delivery and bulky logistics, pricing against retail, photography and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AptDeco Seller Management | Secondhand Designer Furniture",
    description: "AptDeco seller management for US secondhand designer furniture: curation and condition grading, local delivery and bulky logistics, pricing against retail, photography and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can actually sell on AptDeco?",
    "a": "AptDeco is a curated US marketplace for secondhand designer and quality home furniture, not a general classifieds board. Brands, condition, location and service area decide whether a piece belongs there at all, and acceptance is the platform's call, never ours to promise."
  },
  {
    "q": "How does delivery work for a sofa?",
    "a": "Bulky local delivery is the whole point of the model, but routes, fees, scheduling and who handles pickup vary by market and item. We confirm the current arrangement for your city before pricing, because delivery cost can erase the margin on a mid-priced piece."
  },
  {
    "q": "What does curation mean in practice?",
    "a": "Recognisable brands and makers, sound condition, honest photographs and a price a design buyer sees as a saving against retail. Flat-pack in tired condition, unbranded bulk and damaged upholstery usually belong on local classifieds instead."
  },
  {
    "q": "How should condition be described?",
    "a": "Specifically: sun fade, cushion sag, pet or smoke exposure, scratches, loose joints, repairs and missing hardware, each photographed. A buyer paying designer money for a used piece forgives wear they were shown and nothing they were not."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect a commission-style take on the sale, with delivery and related charges handled under current platform terms. Check the live schedule; we model your net after fees, pickup preparation, cleaning and any return risk before listing."
  },
  {
    "q": "What sells best here?",
    "a": "Named sofas, lounge chairs, dining sets, dressers, lighting and rugs from brands apartment buyers already search for, in cities where delivery is practical. One-off quality beats volume."
  },
  {
    "q": "Can a showroom or estate business use it?",
    "a": "Possibly, subject to the platform's seller rules and curation. Floor samples and estate pieces can fit well, but repeat new stock and dropshipping do not fit a secondhand promise."
  },
  {
    "q": "What about returns and damage?",
    "a": "Used furniture can arrive different from a buyer's imagination, and transit damage happens. Accurate dimensions, condition evidence and careful preparation reduce it; we plan the dispute file before the truck arrives, not after."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-couch",
    "value": "Designer",
    "label": "Secondhand, curated"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Local delivery",
    "label": "Bulky, handled"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Condition",
    "label": "Shown, not softened"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "Vs retail",
    "label": "Saving must be real"
  }
];

const heroChecks = [
  "Curated, not open: brand, condition, city and delivery coverage decide acceptance, and we will tell you which pieces AptDeco is unlikely to want",
  "Bulky logistics priced in from the start — pickup windows, stairs, elevators, disassembly and delivery charges, not discovered after a sale",
  "Condition graded like an inspection report: fade, sag, stains, joints, odours and repairs photographed close, because returns of a sofa are expensive"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Classifieds stock in a curated shop",
    "body": "Unbranded, tired flat-pack submitted as if curation were a formality."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Retail price minus a token",
    "body": "A used sofa priced near a new one on sale, so the saving story collapses."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Condition by adjective",
    "body": "Excellent, like new, barely used — and no photograph of the worn cushion."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Dimensions from memory",
    "body": "A sectional that cannot turn the buyer's hallway corner, sold twice and returned once."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery assumed, not checked",
    "body": "Listed outside practical coverage, or with stairs and no elevator unmentioned."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Brand guessed at",
    "body": "Designer attribution with no label, receipt or construction evidence behind it."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Dark apartment photography",
    "body": "A good walnut dresser shot at night under a yellow bulb, colour unknowable."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Pet and smoke history hidden",
    "body": "The one fact an upholstery buyer needed, learned at the door."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Cleaning skipped",
    "body": "Dust, crumbs and scuffs that an hour of preparation would have removed."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "One price, forever",
    "body": "No planned reduction while similar pieces in the same city sell around it."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Sets split badly",
    "body": "Chairs sold singly until the table is stranded and worth half."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Pickup day chaos",
    "body": "No disassembly tools, no parking plan, no one home for the window."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "AptDeco Seller & Curation Management",
    "body": "Seller setup, city and delivery-coverage checks, and an honest piece-by-piece view of what curation is likely to accept.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Condition Management",
    "body": "Brand, model, materials, dimensions, age, provenance and a defect-by-defect condition report for sofas, chairs, tables, dressers, beds, lighting and rugs."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "AptDeco Search & Discovery",
    "body": "Titles and attributes built on the brands, styles, materials and room words design buyers filter by.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Visibility",
    "body": "Retail-anchored pricing, planned reductions and any paid or featured visibility only where the platform offers it and the piece can carry it.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Moving-Season Timing",
    "body": "Stock timed to lease turnovers, spring moves, summer relocations, back-to-city autumn and January resets."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Actual-Piece Photography",
    "body": "Daylight photographs of the real piece from every side, labels and flaws included — never the manufacturer's render alone.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Offer & Delivery Conversion",
    "body": "Fast, complete answers on size, condition and delivery that turn a saved item into a scheduled truck.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Net proceeds per piece after fees and logistics, and a clear route to classifieds, auction or consignment for what does not fit.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Sold and live comparables by brand, model, city and condition",
      "Current retail and sale price for the same or nearest piece",
      "Delivery coverage, fees and curation rules checked per market"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Brand, collection, materials and dimensions up front",
      "Condition graded with every defect named and photographed",
      "Age, ownership, pet and smoke history stated plainly",
      "What is included — cushions, leaves, hardware, bulbs"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Inventory Structure",
    "items": [
      "Unique pieces listed singly; true sets kept together",
      "Curated, classifieds and consignment stock separated",
      "Bulky, fragile and shippable pieces routed differently",
      "Sold and withdrawn pieces closed promptly"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, saves, questions and offers tracked per piece",
      "Price reductions planned against city comparables",
      "Repeated questions fed back into the listing",
      "Stale pieces rephotographed or rerouted, not left to rot"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller account and curation submissions managed",
    "Listing creation, refresh and sold-piece hygiene",
    "Pricing in US dollars against retail and city comparables"
  ],
  [
    "Buyer questions answered with measurements, not reassurance",
    "Pickup and delivery windows coordinated with building rules",
    "Disassembly, wrapping and access details confirmed in advance"
  ],
  [
    "Fee and delivery charges reconciled per sale",
    "Reporting on net proceeds and days to sell",
    "Exceptions — damage, refusals, failed pickups — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Brand, model and designer names buyers actually search",
    "Style, material, colour and room attributes completed",
    "Dimensions in searchable, consistent form"
  ],
  [
    "First photograph that shows scale and condition honestly",
    "Price positioned as a visible saving against retail",
    "City and delivery practicality made obvious"
  ],
  [
    "Competing pieces tracked in the same market",
    "Seasonal room and style words refreshed",
    "No invented provenance, attribution or retail prices"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility spend only where offered and margin allows",
    "Reductions timed to moving season and paydays",
    "Featured placement tested per piece, not bought by habit"
  ],
  [
    "Campaigns around lease turnovers, spring moves and autumn resets",
    "Photography refreshed before any money is spent",
    "High-value pieces prioritised over slow low-value ones"
  ],
  [
    "Fees, cleaning, preparation and delivery in the margin model",
    "Budget split between AptDeco, classifieds and consignment",
    "Measured on pieces delivered, never on saves alone"
  ]
];

const healthLists: string[][] = [
  [
    "Rejected, flagged or stale listings monitored",
    "Damage and refusal claims logged with photo evidence",
    "Response speed and failed-pickup rate tracked"
  ],
  [
    "Returns analysed by cause — size, condition, colour, access",
    "Attribution and authenticity evidence kept on file",
    "Prohibited, recalled or unsafe pieces never listed"
  ],
  [
    "Sales tax and income reporting handled under current US rules",
    "Platform policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Sofas & lounge"
  },
  {
    "img": "/images/jumia-tile-lifestyle.webp",
    "alt": "Leather armchair and shelving styled in a warm living room",
    "title": "Armchairs"
  },
  {
    "img": "/images/squarespace-case-ora.webp",
    "alt": "Living room with wooden shelving, leather chair and house plants",
    "title": "Shelving & storage"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "title": "Dining & living"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "A table covered with fabric and material samples",
    "title": "Fabric & materials"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Folded fabric swatches in bright colours arranged in rows",
    "title": "Upholstery detail"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Bulky delivery"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "title": "Scale in a room"
  }
];

const creativeLists: string[][] = [
  [
    "The actual piece from every side, in daylight",
    "Flaws, fade and wear photographed close",
    "Labels, maker's marks and joinery detail",
    "Cushions, leaves and hardware in one frame"
  ],
  [
    "A person, doorway or rug for honest scale",
    "Colour kept true across fabric, wood and leather",
    "Drawers, recliners and extensions shown working",
    "No manufacturer render passed off as the used piece"
  ]
];

const journeyLabels = [
  "Brand search",
  "Condition check",
  "Delivery quote",
  "Truck scheduled"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price anchored to real retail and city comparables",
      "Sets kept whole where the set is the value",
      "Reductions planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Daylight photographs with flaws visible",
      "Dimensions, materials and age up front",
      "Scale shown against a room, not implied"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Provenance and labels where they exist",
      "Pet, smoke and repair history declared",
      "Delivery terms stated before checkout"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Questions answered the same day",
      "Pickup windows and access confirmed",
      "Piece prepared, wrapped and ready"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Curation check",
  "Pieces ready",
  "Moving season",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Moving Calendar",
    "items": [
      "Lease turnovers, spring moves, summer relocations, autumn resets",
      "Pieces cleaned and photographed before demand arrives",
      "Pickup capacity planned for peak weeks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Retail-anchored asking prices with evidence",
      "Reduction cadence by days listed and city",
      "Visibility spend only where margin survives"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "City Traffic",
    "items": [
      "Visibility where delivery is genuinely practical",
      "Style and room words refreshed by season",
      "No duplicate listings across markets"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net proceeds after fees, cleaning and logistics",
      "Days to sell by brand and category",
      "Learnings fed into the next move season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Curation fit, city coverage, condition and delivery economics, piece by piece. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Retail anchors and sold comparables, plus a net-proceeds model with fees, preparation and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A moving-season calendar, with AptDeco, classifieds, auction or consignment decided per piece."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Cleaning, photography, condition reports and listings fixed before any visibility is bought."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal timing and selective visibility, inside curation rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Damage, refusals and days to sell monitored weekly, then more cities or categories where the model works."
  }
];

const fitRows = [
  {
    "goal": "Find out what curation will take",
    "fit": "A piece-by-piece review of brand, condition, city and delivery coverage first — acceptance is AptDeco's decision and we never promise it."
  },
  {
    "goal": "Sell a designer sofa well",
    "fit": "Retail-anchored pricing, an inspection-grade condition report and delivery handled properly."
  },
  {
    "goal": "Clear a showroom or estate",
    "fit": "Floor samples and estate pieces triaged across curated, classifieds and consignment routes."
  },
  {
    "goal": "Stop size surprises",
    "fit": "Dimensions, access and disassembly settled before the truck is booked."
  },
  {
    "goal": "Price against retail honestly",
    "fit": "Real current prices, including sales, so the saving is one a buyer can verify."
  },
  {
    "goal": "Reduce returns of bulky pieces",
    "fit": "Fade, sag, odours and repairs shown up front, with photo evidence on file."
  },
  {
    "goal": "Win moving season",
    "fit": "Stock ready for lease turnovers and summer relocations, not photographed during them."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Curated for named design, classifieds for the rest, auction for the genuinely rare."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Furniture-First Thinking",
    "body": "We run AptDeco as curated secondhand design with a truck attached, not as a web shop."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "No promised acceptance, price or delivery coverage; we check first and say so plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Discipline",
    "body": "The defect list is treated as the product description, not an embarrassment."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Damage claims, refusals and failed pickups monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Moving seasons planned while pieces can still be cleaned and shot."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Offers, days to sell and net proceeds drive decisions, not saves."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net after fees, preparation and logistics — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Curated marketplaces, classifieds, auctions and your own store, each used for what it is good at."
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
    "name": "Apartment furniture reseller",
    "sub": "AptDeco — designer sofas",
    "img": "/images/fur-insight-retention.webp",
    "alt": "An orange sectional sofa in a living room with botanical wallpaper",
    "gallery": "Condition as the listing",
    "challenge": "Good sofas sitting while cheaper, worse ones sold.",
    "services": "Curation triage, condition reports and retail-anchored pricing.",
    "strategy": "Fade and cushion wear photographed, dimensions and access stated, reductions planned by days listed.",
    "result": "Fewer questions, firmer offers and cleaner pickups.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Days to sell"
      },
      {
        "value": "Fewer",
        "label": "Refusals"
      },
      {
        "value": "Clearer",
        "label": "Condition"
      }
    ]
  },
  {
    "name": "Showroom floor samples",
    "sub": "AptDeco — floor samples",
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "gallery": "Samples, honestly labelled",
    "challenge": "Floor stock discounted in-store to people already there.",
    "services": "Eligibility check, photography and city-by-city pricing.",
    "strategy": "Sample wear declared piece by piece, sets kept whole, delivery windows coordinated with the showroom.",
    "result": "Space freed without training customers to wait for sales.",
    "metrics": [
      {
        "value": "Better",
        "label": "Net proceeds"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Cleaner",
        "label": "Pickup days"
      }
    ]
  },
  {
    "name": "Estate furniture business",
    "sub": "AptDeco — estate pieces",
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room furnished around a large window",
    "gallery": "Triage before listing",
    "challenge": "Whole estates submitted, curation rejecting most of it.",
    "services": "Piece-by-piece triage across curated, classifieds and auction.",
    "strategy": "Named design to AptDeco with provenance, the rest routed where it actually sells.",
    "result": "Higher acceptance and far less wasted photography.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Acceptance"
      },
      {
        "value": "Less",
        "label": "Wasted prep"
      },
      {
        "value": "Clearer",
        "label": "Routing"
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
    <div className="apt-card-head">
      <span className="apt-tile apt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="apt-list-card">
      <div className="apt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AptDecoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero apt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">AptDeco Seller Management</Pill>
              <h1>AptDeco Seller Management for Secondhand Designer Furniture</h1>
              <p className="lead">AptDeco sells the apartment upgrade without the retail bill: a named sofa, a walnut dresser or a lounge chair someone already wanted, secondhand, curated and delivered locally instead of wrestled into a borrowed SUV. That promise is also the constraint. Curation, condition, city coverage and bulky delivery decide what sells, and a vague listing for an unbranded piece fails politely and completely. We manage AptDeco piece by piece, and route what it will not want somewhere it will actually move.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row apt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a AptDeco audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="apt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-insight-seo.webp"
                  alt="A spacious apartment living room with floor-to-ceiling windows at sunset"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="apt-hero-stats">
                {heroStats.map((s) => (
                  <div className="apt-hero-stat" key={s.label}>
                    <span className="apt-hero-stat-icon">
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
      <section className="section apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>AptDeco seller challenges we solve</h2>
            <p className="lead">Most stalled furniture here has a condition, pricing or logistics problem dressed up as a marketing one. Design buyers comparing against retail will forgive honest wear; they will not forgive a hidden stain on a piece that arrives by truck.</p>
          </div>
          <div className="apt-prob-grid">
            {problems.map((pr) => (
              <article className="apt-prob-card" key={pr.title}>
                <span className="apt-tile apt-tile-orange apt-tile-lg">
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
      <section className="section section-soft apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our AptDeco services</h2>
            <p className="lead">Eight services in the order this channel judges you: curation and coverage, condition-grade listings, then discovery, pricing and delivery that actually happens.</p>
          </div>
          <div className="apt-services-grid">
            {services.map((sv) => (
              <article className="apt-service-card" key={sv.num}>
                <p className="apt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="apt-closing">Selling through classifieds, auctions and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>US secondhand furniture account management</h2>
            <p className="lead">Daily operations for curated secondhand furniture — buyer questions answered with measurements, pickup windows coordinated with buildings, and no improvising when the truck arrives.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="apt-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a curation and delivery gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings, curation &amp; condition optimization</h2>
            <p className="lead">Brand, dimensions, materials and a defect-by-defect condition report are the listing. In used designer furniture, missing detail is not a conversion leak; it is the return, scheduled.</p>
          </div>
          <div className="apt-ops-grid">
            {catalogCards.map((c) => (
              <article className="apt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="apt-closing">On many listings we review, the fade, sag and repairs live only in the seller's head. Putting them in the listing is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>AptDeco search &amp; brand discovery</h2>
            <p className="lead">Discovery is brand search, style and room filters, and city. Words must match how design buyers look, not how an estate inventory names things.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="apt-closing">Curated marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>AptDeco pricing &amp; paid visibility</h2>
            <p className="lead">Paid visibility matters less here than price against retail and the first photograph. Timing a reduction to moving season usually beats spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="apt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, an honest reduction is usually the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Actual-piece photography &amp; creative</h2>
            <p className="lead">Photographs must show the actual piece, flaws included. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="apt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="apt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="apt-bullets-card">
            <div className="apt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="apt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section apt-page apt-navy">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from saved item to delivered sofa</h2>
            <p className="lead">A buyer is committing to a used sofa they have not sat on, so conversion is evidence: condition shown, size proven, delivery made simple and a saving they can verify.</p>
          </div>
          <div className="apt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="apt-journey-item">
                <h4 className="apt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right apt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="apt-conv-grid">
            {conversionCards.map((c) => (
              <article className="apt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list apt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="apt-closing apt-closing-navy">A fairly priced sofa delivered this week is worth more than a proud price and a storage bill. Evidence and easy delivery quietly out-earn visibility spend.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, damage &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Damage claims, refusals, failed pickups and stale pieces affect proceeds far more than view counts.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Moving seasons &amp; city peaks</h2>
            <p className="lead">The calendar runs on lease turnovers, spring moves, summer relocations and autumn resets — planned with pieces cleaned, photographed and pickup capacity ready.</p>
          </div>
          <div className="apt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="apt-timeline-item">
                <h4 className="apt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right apt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="apt-ops-grid">
            {campaignCards.map((c) => (
              <article className="apt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="apt-closing">Moving season is won on pieces cleaned and photographed weeks earlier, not on listings written during the rush.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our AptDeco growth process</h2>
            <p className="lead">Six steps, with curation and coverage deliberately first. Photographing furniture the platform will not accept is money spent in the wrong order.</p>
          </div>
          <div className="apt-steps-grid">
            {steps.map((st) => (
              <article className="apt-step-card" key={st.num}>
                <p className="apt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="apt-closing">Promoting a piece curation will reject only gets it rejected faster. Fit and evidence come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>AptDeco services by business goal</h2>
            <p className="lead">Start from the outcome: one designer sofa sold well, a showroom cleared, or an estate triaged without wasted preparation.</p>
          </div>
          <div className="apt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`apt-compare-row${i % 2 === 1 ? " apt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for AptDeco</h2>
            <p className="lead">Eight reasons you can check. Ask us which of your pieces we would not submit to curation, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="apt-why-grid">
            {whyUs.map((w) => (
              <article className="apt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>AptDeco results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for sofas, chairs, tables, dressers, lighting and rugs in the United States — directional outcomes only, never guaranteed acceptance, prices or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="apt-case-grid">
            {cases.map((c) => (
              <article className="apt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="apt-case-sub">{c.sub}</p>
                <Image className="apt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="apt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="apt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="apt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="apt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="apt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="apt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="apt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row apt-case-btns">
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
      <section className="section apt-page">
        <div className="container">
          <div className="apt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>AptDeco FAQs</h2>
            <p className="lead">Eight questions that come up in most AptDeco conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section apt-page final-cta-blue apt-cta">
        <div className="container">
          <h2>Sell designer furniture to people who know the brands</h2>
          <p className="lead">Book an AptDeco audit. We will review curation fit, city and delivery coverage, condition reporting, pricing against retail, fees and return risk, and tell you which pieces belong here, which belong on classifieds or at auction, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row apt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a AptDeco audit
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
