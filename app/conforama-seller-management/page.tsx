import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Conforama Marketplace Seller Management Agency | Furniture & Home France",
  description: "Conforama seller management in France: curated furniture and home ranges, dimensions and fabric data, bulky two-person delivery, French content, VAT, EPR and GPSR.",
  alternates: { canonical: "https://dazzlecommerce.com/conforama-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/conforama-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Conforama Marketplace Seller Management Agency | Furniture & Home France",
    description: "Conforama seller management in France: curated furniture and home ranges, dimensions and fabric data, bulky two-person delivery, French content, VAT, EPR and GPSR.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Conforama Marketplace Seller Management Agency | Furniture & Home France",
    description: "Conforama seller management in France: curated furniture and home ranges, dimensions and fabric data, bulky two-person delivery, French content, VAT, EPR and GPSR.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Conforama's marketplace open to everyone?",
    "a": "No. It is curated around furniture and the home, and sellers are assessed on range fit, quality, data and delivery capability. We prepare the case; acceptance and timing are Conforama's decision and never guaranteed."
  },
  {
    "q": "What makes furniture listings convert?",
    "a": "Assembled and packaged dimensions, honest fabric colour, room scale, assembly detail and a delivery promise that says exactly what is included."
  },
  {
    "q": "Who handles bulky delivery and returns?",
    "a": "Work to your agreement, but plan for two-person delivery, appointments, access checks, damage inspection and returns collection. Those costs belong in the margin before launch, not after."
  },
  {
    "q": "What compliance applies in France?",
    "a": "GPSR and an EU responsible person where required, furniture and textile EPR/REP registration and identifiers, labelling and material information, French VAT and consumer law including withdrawal rights."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category-dependent commission under your commercial terms, plus bulky freight, damage, returns and promotional investment. We model delivered margin rather than headline rates."
  },
  {
    "q": "Do we need French content?",
    "a": "Yes. Room, fabric and assembly vocabulary has to be right, and customer questions about access and delivery will arrive in French."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "Your business — relationship, catalogue and imagery included. We document it so it stays an asset."
  },
  {
    "q": "Can you run Amazon France and Cdiscount alongside?",
    "a": "Yes, from one governed catalogue, with delivery promises adapted honestly per channel."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-couch",
    "value": "Furniture & home",
    "label": "Rooms, not SKUs"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Selected marketplace sellers"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "Dimensions",
    "label": "Will it fit, answered"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Bulky delivery",
    "label": "Two-person, planned"
  }
];

const heroChecks = [
  "Honest model first: Conforama curates its marketplace around furniture and the home — range fit, quality and delivery capability decide acceptance, never guaranteed",
  "Dimensions, materials and room context built into every listing, in French, before a sofa is ever promoted",
  "Bulky delivery, returns collection, French VAT, EPR/REP and GPSR obligations costed into the margin from day one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Dimensions without depth",
    "body": "Width in the title, depth, height and packaged size nowhere."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Fabric colour that lies",
    "body": "Studio lighting that turns greige beige and starts a return."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Parcel thinking for sofas",
    "body": "Two-person delivery, access and appointments priced like a box."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Assembly left vague",
    "body": "Tools, time, people needed and wall fixing never stated."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "No room context",
    "body": "A floating product shot with no scale, rug or doorway."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Damage discovered late",
    "body": "Packaging and inspection rules set after the first scratched wardrobe."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Returns collection uncosted",
    "body": "The journey back from a fourth-floor flat missing from the margin."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "English feed, French homes",
    "body": "Copy that cannot tell a canapé d'angle from a banquette."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Materials by adjective",
    "body": "'Premium wood' where shoppers want solid, veneer or board."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Lead times that drift",
    "body": "Made-to-order promises updated after the customer complains."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Access never asked",
    "body": "Lift size, stair turns and door widths found on delivery day."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cushions, care kits, felt pads and lighting never sold with the room."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Conforama Account Management",
    "body": "Readiness case, range planning by room and the weekly trading rhythm once Conforama approves you — acceptance is its decision, never guaranteed.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Dimensions, materials, fabrics, assembly and delivery detail completed in French for sofas, beds, storage, tables, lighting and décor."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Conforama SEO & Discovery",
    "body": "Research built on room, style, size, material, colour and French home vocabulary.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Sales-period campaigns and sponsored visibility where eligible, modelled after bulky freight and returns.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "January and summer sales, renovation, moving season, autumn and Christmas planned with production and delivery capacity booked."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Room sets, fabric close-ups and dimension graphics that do the showroom's job.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Fit confidence, delivery clarity and room attachment that finish the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by room and season, plus a route across Amazon France, Cdiscount, other home retail and your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "French keyword research by room, style, size, material and colour",
      "Competitor range and price analysis in French furniture retail",
      "Compliance mapping: GPSR, furniture and textile EPR/REP, labelling and origin, French VAT and consumer law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with piece, room, size and material clear in French",
      "Full assembled and packaged dimensions, weight and materials",
      "Assembly time, tools, delivery scope and returns collection up front",
      "Copy written for a home being furnished, not a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped as shoppers filter — size, fabric, finish, orientation",
      "Category placement matched to Conforama room architecture",
      "Core ranges separated from sales-period heroes",
      "Collections kept together so rooms can be bought whole"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by room, size and fabric",
      "Damage and returns reasons feeding packaging and listing fixes",
      "End-of-season markdown and re-presentation",
      "Lead-time accuracy reviewed as a catalogue field"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — readiness file, range by room, brand presentation",
    "Catalogue maintenance as fabrics and finishes change",
    "Pricing monitoring across French home retail"
  ],
  [
    "Customer questions in French, access and assembly included",
    "Two-person delivery, appointments, access checks and packaging removal where offered",
    "Damage claims and returns collection tracked by product"
  ],
  [
    "Promotion maintenance around sales and moving season",
    "Reporting on sell-through, damage and net margin after freight",
    "Weekly optimisation queue, expensive returns first"
  ]
];

const organicLists: string[][] = [
  [
    "French terms for rooms, pieces, styles and materials",
    "Size and material in titles, where filtering starts",
    "Attribute completeness across dimensions, fabric and finish"
  ],
  [
    "Room and category placement done properly",
    "Room-set imagery as a click-through factor",
    "Reviews written after delivery day"
  ],
  [
    "Delivered price, delivery and assembly included in the comparison",
    "Content refreshed ahead of sales and moving season",
    "Competitor tracking across French home channels"
  ]
];

const paidLists: string[][] = [
  [
    "Offers built by margin, fabric stock and delivery capacity",
    "Sponsored placements where eligible, tested by room",
    "Room bundles: sofa with cushions, table with chairs, bed with storage"
  ],
  [
    "Timing to sales periods, renovation, moving season and Christmas",
    "Room-set creative for every event",
    "New collections separated from evergreen core ranges"
  ],
  [
    "Discount depth modelled with commission, VAT, bulky freight and returns",
    "Budget split across Conforama and adjacent channels",
    "Promotion judged after damage and collection costs"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, damage reports and delivery complaints weekly",
    "Rejected or non-compliant listings cleared fast",
    "Appointment keeping and lead-time accuracy"
  ],
  [
    "Returns by cause: size, colour, damage, access, changed mind",
    "Stock and fabric cover by season",
    "Delivered-price position in France"
  ],
  [
    "Compliance upkeep: GPSR, EPR/REP, labelling, VAT and consumer law",
    "Sales and moving calendar awareness",
    "Exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "A beige sofa and curved wooden armchairs beneath a framed portrait",
    "title": "Living room sets"
  },
  {
    "img": "/images/fur-insight-retention.webp",
    "alt": "A rust-orange corner sofa in a living room with palm-print wallpaper",
    "title": "Colour in context"
  },
  {
    "img": "/images/fur-insight-seo.webp",
    "alt": "A cream sofa in a double-height living room at sunset",
    "title": "Scale and light"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A white sculptural sofa and armchairs in a pale minimalist room",
    "title": "Statement pieces"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Fanned fabric swatches in bright colours and natural weaves",
    "title": "Fabric honesty"
  },
  {
    "img": "/images/ecommerce-seo-luxury-comforts.webp",
    "alt": "A cream sofa with cushions beside a wooden side table and lamp",
    "title": "Styled rooms"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A man unloading boxed furniture from a truck on a city street",
    "title": "Bulky delivery"
  },
  {
    "img": "/images/walmart-tile-lifestyle.webp",
    "alt": "A white console table with a vase against wood slats and wine shelving",
    "title": "Storage & décor"
  }
];

const creativeLists: string[][] = [
  [
    "Room sets with human scale, not floating product shots",
    "Dimension graphics, assembled and packaged",
    "Fabric and finish close-ups in honest light",
    "Doorway, lift and stair guidance visuals"
  ],
  [
    "Colour-accurate imagery across every fabric",
    "Assembly sequences and what's-in-the-box",
    "French annotations on technical graphics",
    "Seasonal room creative for sales and Christmas"
  ]
];

const journeyLabels = [
  "Measure the room",
  "Compare fabric",
  "Delivery day",
  "Finish the room"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price against comparable French ranges",
      "Core pieces beside sales heroes, roles kept clear",
      "Promotion depth planned with delivery capacity"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Room imagery that survives comparison",
      "Dimensions, materials and assembly clarity",
      "Lead times kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Damage and warranty process stated plainly",
      "Delivery scope explained before purchase",
      "Returns collection made visible, not discovered"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Rooms customers come back to finish",
      "Cushions, lighting, care kits and storage attached",
      "Trust built on delivery day, not discounts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Sales launch",
  "Moving peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French Home Calendar",
    "items": [
      "January and summer sales, renovation, moving season, autumn, Christmas",
      "Ranges and fabrics committed ahead of demand",
      "Two-person delivery capacity booked against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with modelled margin after bulky freight",
      "Markdown by collection and fabric, not blanket cuts",
      "Delivered-price monitoring during sales"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Room imagery and titles refreshed before peak",
      "New collections supported inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, VAT, freight, damage and returns",
      "Damage and access-failure rates by product",
      "Learnings fed into the next production plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Category fit, dimensions data, French content, delivery model, pricing and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "French home search research, competitor analysis and a margin model with bulky freight, damage and collection in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around sales, renovation, moving season and Christmas, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix dimensions, fabric imagery and delivery information before promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns timed to the home calendar, within real delivery capacity."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Damage, appointments and returns watched weekly, then more rooms or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Readiness case and compliance file: GPSR, furniture EPR/REP, labelling, French VAT. Acceptance never guaranteed."
  },
  {
    "goal": "Stop size returns",
    "fit": "Assembled and packaged dimensions, access guidance and room scale."
  },
  {
    "goal": "Be found by room and size",
    "fit": "Conforama SEO plus complete filter attributes in French."
  },
  {
    "goal": "Sell the room",
    "fit": "Collections, cushions, lighting and care attached."
  },
  {
    "goal": "Win sales periods",
    "fit": "Stock, fabric and delivery slots booked early."
  },
  {
    "goal": "Protect ratings",
    "fit": "Appointments kept, damage handled fast and fairly."
  },
  {
    "goal": "Clear old collections",
    "fit": "Fabric-level markdowns and re-presentation."
  },
  {
    "goal": "Expand in France",
    "fit": "Conforama alongside Amazon France, Cdiscount, home retail and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Rooms, Not SKUs",
    "body": "Conforama shoppers furnish a home; we build listings around the room and the tape measure."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Curated acceptance and bulky delivery are real gates; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Dimensions Discipline",
    "body": "Measurements, materials and assembly treated as conversion work."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Damage and missed appointments are monitored like sales."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Sales, renovation and moving season planned with capacity, not hope."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, damage and return causes drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after freight, damage and collection — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "One governed home catalogue adapted per French channel."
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
    "name": "Sofa and seating brand",
    "sub": "Conforama — living room",
    "img": "/images/uk-ind-home.webp",
    "alt": "A grey sectional sofa facing garden windows beside dark bookshelves",
    "gallery": "Dimensions and fabric rebuild",
    "challenge": "Good sofas returned over depth, colour and lift access.",
    "services": "Catalogue, imagery and delivery model.",
    "strategy": "Full dimensions, honest fabric shots and access checks before dispatch.",
    "result": "Fewer size and colour returns, calmer delivery days.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Clearer",
        "label": "Delivery scope"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      }
    ]
  },
  {
    "name": "Storage and bedroom seller",
    "sub": "Conforama — bedroom & storage",
    "img": "/images/can-ind-home.webp",
    "alt": "A pale sectional sofa and round wooden table in a glass-walled living room",
    "gallery": "Assembly clarity reset",
    "challenge": "Assembly time and wall fixing left to the customer's imagination.",
    "services": "Product data, French content and packaging review.",
    "strategy": "Assembly sequences, packaged sizes and damage-proofed corners.",
    "result": "Fewer damage claims and better reviews.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Damage claims"
      },
      {
        "value": "Clearer",
        "label": "Assembly"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Home accessories range",
    "sub": "Conforama — décor & lighting",
    "img": "/images/squarespace-case-ora.webp",
    "alt": "Wooden shelving with plants and a tan leather armchair in a bright room",
    "gallery": "Room attachment",
    "challenge": "Accessories listed alone while furniture baskets left unfinished.",
    "services": "Merchandising, bundles and seasonal planning.",
    "strategy": "Room collections and care items attached to core pieces.",
    "result": "Larger baskets without deeper discounts.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Baskets"
      },
      {
        "value": "Steadier",
        "label": "Sell-through"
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
    <div className="cnf-card-head">
      <span className="cnf-tile cnf-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cnf-list-card">
      <div className="cnf-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ConforamaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cnf-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Conforama Seller Management</Pill>
              <h1>Conforama Marketplace Seller Management for Furniture &amp; Home Brands</h1>
              <p className="lead">A sofa is not an impulse buy, and Conforama shoppers know it. They measure the wall, check the stairwell, compare fabrics and ask who carries it in and takes the packaging away. Selling furniture through a French home specialist means answering all of that on the listing, then delivering a bulky, damage-prone object to a flat with a small lift. We build the room-ready catalogue, the delivery model behind it and the seasonal trading around moving, renovating and settling in.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cnf-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Conforama audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cnf-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A pale grey sectional sofa in a bright living room with garden-facing glass walls"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cnf-hero-stats">
                {heroStats.map((s) => (
                  <div className="cnf-hero-stat" key={s.label}>
                    <span className="cnf-hero-stat-icon">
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
      <section className="section cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Conforama seller challenges we solve</h2>
            <p className="lead">Most furniture sellers do not lose on style. They lose on a missing depth measurement, a fabric colour that lied on screen, or a delivery promise a parcel carrier was never going to keep.</p>
          </div>
          <div className="cnf-prob-grid">
            {problems.map((pr) => (
              <article className="cnf-prob-card" key={pr.title}>
                <span className="cnf-tile cnf-tile-orange cnf-tile-lg">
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
      <section className="section section-soft cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Conforama services</h2>
            <p className="lead">Eight services for considered home purchases: acceptance, dimensions and materials data, bulky fulfilment and the French home calendar.</p>
          </div>
          <div className="cnf-services-grid">
            {services.map((sv) => (
              <article className="cnf-service-card" key={sv.num}>
                <p className="cnf-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cnf-closing">Selling elsewhere in France too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">Operations here are appointments, access checks and damage rates. A tidy dashboard means little if the wardrobe arrives scratched or does not fit the lift.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cnf-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Conforama.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is front-loaded because Conforama standards and a shopper with a tape measure both judge the listing before price enters the conversation.</p>
          </div>
          <div className="cnf-ops-grid">
            {catalogCards.map((c) => (
              <article className="cnf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cnf-closing">On many home ranges we review, listings never state packaged dimensions, assembly time or what delivery actually includes. Fixing that prevents the most expensive returns in retail.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Conforama search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes room, style, size, material and colour filters with French search terms. Keywords alone will not put a corner sofa in front of someone filtering by width.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cnf-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Conforama advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on sales periods, home events and sponsored visibility where eligible. Timing them to moving and renovation season matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cnf-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The listing has to do the showroom's job: scale, fabric, finish and how the piece lives in a real room. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="cnf-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cnf-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cnf-bullets-card">
            <div className="cnf-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cnf-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cnf-page cnf-navy">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so conversion is removing reasons to hesitate — fit, fabric, delivery date, assembly and what happens if it arrives damaged.</p>
          </div>
          <div className="cnf-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cnf-journey-item">
                <h4 className="cnf-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cnf-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cnf-conv-grid">
            {conversionCards.map((c) => (
              <article className="cnf-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cnf-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cnf-closing cnf-closing-navy">A furniture brand that only trades in sales periods trains France to wait for January. Being measurable, available and deliverable all year is worth more than a deeper cut on a sofa nobody can size up.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">Ratings in furniture are written after delivery day, not after checkout. We watch damage, missed appointments and returns collection as closely as sell-through.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar runs through January and summer sales, spring renovation, student and moving season, autumn settling-in and Christmas hosting. Stock, fabric and delivery capacity have to be booked around them.</p>
          </div>
          <div className="cnf-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cnf-timeline-item">
                <h4 className="cnf-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cnf-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cnf-ops-grid">
            {campaignCards.map((c) => (
              <article className="cnf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cnf-closing">Peak is won on production slots and two-person delivery capacity, not last-minute discounts. Treating moving season as a normal month is the expensive mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Conforama growth process</h2>
            <p className="lead">Six steps, with acceptance, dimensions data and bulky delivery first — nothing should trade until the piece can be measured, delivered and collected again if needed.</p>
          </div>
          <div className="cnf-steps-grid">
            {steps.map((st) => (
              <article className="cnf-step-card" key={st.num}>
                <p className="cnf-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cnf-closing">Promoting furniture shoppers cannot measure is buying returns. Dimensions, fabric honesty and delivery come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Conforama services by business goal</h2>
            <p className="lead">Start from the outcome: fewer damage claims, a credible launch, or a sales period with delivery slots still available.</p>
          </div>
          <div className="cnf-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cnf-compare-row${i % 2 === 1 ? " cnf-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Conforama</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with whether we cost returns collection before launch.</p>
          </div>
          <div className="cnf-why-grid">
            {whyUs.map((w) => (
              <article className="cnf-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Conforama results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for sofas, storage and home accessories in France — directional outcomes, not guaranteed results, and not named client claims. Full write-ups on the case studies page.</p>
          </div>
          <div className="cnf-case-grid">
            {cases.map((c) => (
              <article className="cnf-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cnf-case-sub">{c.sub}</p>
                <Image className="cnf-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cnf-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cnf-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cnf-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cnf-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cnf-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cnf-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cnf-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cnf-case-btns">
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
      <section className="section cnf-page">
        <div className="container">
          <div className="cnf-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Conforama FAQs</h2>
            <p className="lead">Eight questions that come up in most Conforama conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cnf-page final-cta-blue cnf-cta">
        <div className="container">
          <h2>Find out what your brand could do on Conforama</h2>
          <p className="lead">Book a Conforama audit. We will review category fit, dimensions and materials data, French content, bulky delivery, pricing and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row cnf-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Conforama audit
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
