import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Maisons du Monde Seller Management Agency | Furniture & Home Europe",
  description: "Maisons du Monde marketplace seller management for furniture and home brands: French catalogue, bulky delivery, returns, EPR, VAT, GPSR and European seasonal trading.",
  alternates: { canonical: "https://dazzlecommerce.com/maisons-du-monde-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/maisons-du-monde-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Maisons du Monde Seller Management Agency | Furniture & Home Europe",
    description: "Maisons du Monde marketplace seller management for furniture and home brands: French catalogue, bulky delivery, returns, EPR, VAT, GPSR and European seasonal trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maisons du Monde Seller Management Agency | Furniture & Home Europe",
    description: "Maisons du Monde marketplace seller management for furniture and home brands: French catalogue, bulky delivery, returns, EPR, VAT, GPSR and European seasonal trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is the Maisons du Monde marketplace open to everyone?",
    "a": "No. Sellers are selected for home fit, catalogue quality and service. We prepare the case; acceptance, categories and timing are Maisons du Monde's decision and never guaranteed."
  },
  {
    "q": "What is EPR and why does furniture care?",
    "a": "France runs extended-producer-responsibility schemes, including furniture and packaging, with registration and eco-contributions. Duties depend on what you sell and your structure, so we map them before onboarding."
  },
  {
    "q": "Who delivers sofas and wardrobes?",
    "a": "Work to your agreement and plan by delivery class: appointment, two-person, room-of-choice and packaging removal where offered, with access questions asked before dispatch."
  },
  {
    "q": "How are bulky returns handled?",
    "a": "Collection, inspection and a policy for refurbishment, resale or clearance — costed into margin in advance, not discovered per order."
  },
  {
    "q": "What compliance applies?",
    "a": "Typically French VAT, furniture and packaging EPR, GPSR, timber, textile and lighting rules where relevant, labelling and consumer law."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category commission under your terms, plus EPR contributions, freight, damage and returns. Delivered margin per reference is the only honest number."
  },
  {
    "q": "Does content need to be in French?",
    "a": "Yes — native French, centimetres, and room and style language French customers search with. Other European markets follow their own language and EPR rules."
  },
  {
    "q": "Can you run La Redoute or home24 alongside?",
    "a": "Yes, from one governed home catalogue, adapted for each channel's delivery and compliance model."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-couch",
    "value": "Furniture & home",
    "label": "Rooms, not SKUs"
  },
  {
    "icon": "fa-solid fa-truck-ramp-box",
    "value": "Bulky delivery",
    "label": "Staircases considered"
  },
  {
    "icon": "fa-solid fa-recycle",
    "value": "EPR",
    "label": "Furniture & packaging"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "En français",
    "label": "Dimensions in centimetres"
  }
];

const heroChecks = [
  "Honest model first: Maisons du Monde selects marketplace sellers for home fit and service — acceptance and categories are its decision, never guaranteed",
  "Dimensions, materials, assembly and delivery access stated before purchase, because furniture returns are the margin",
  "French VAT, furniture and packaging EPR, GPSR, timber and labelling obligations evidenced up front"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Dimensions missing or buried",
    "body": "Width, depth, height, seat height and packaged size absent until the sofa meets the door."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Parcel thinking for sofas",
    "body": "Two-person, room-of-choice and appointment delivery promised like a shoebox."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Access never asked",
    "body": "Stairs, lifts, door widths and floor protection discovered by the delivery crew."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Materials described as 'wood'",
    "body": "Solid, veneer, species, finish and care left to the customer's imagination."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Assembly surprise",
    "body": "Tools, time, people and wall-fixing needs revealed after delivery."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Colour that lies",
    "body": "Fabric and finish photography shifted so far the room no longer matches."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "EPR and eco-contribution late",
    "body": "French furniture and packaging registrations and fees found at onboarding."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns with no plan",
    "body": "Bulky collection, inspection, refurbishment and resale improvised per order."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Rooms sold as parts",
    "body": "No styling, scale or complete-the-room story beside a lifestyle retailer."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Lead times invented",
    "body": "Made-to-order and import timelines promised on hope, rated on reality."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Damage priced at zero",
    "body": "Packaging, handling and transit damage absent from the margin model."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Seasonal stock backwards",
    "body": "Garden furniture arriving in August, Christmas decoration in December."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Maisons du Monde Account Management",
    "body": "Seller readiness, home-range planning and the weekly rhythm once approved in France and Europe.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "French Listing & Catalog Management",
    "body": "Dimensions, materials, assembly, care and delivery data for furniture, lighting, textiles and decoration."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Maisons du Monde SEO & Discovery",
    "body": "French room, style, material, dimension and colour searches — canapé d'angle, bois massif, petit espace.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Seasonal events and sponsored visibility where eligible, modelled on delivered margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Home Season Management",
    "body": "Spring refresh, garden and outdoor, rentrée desks, autumn cocooning and Christmas decoration stocked early."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Room Photography & Creative",
    "body": "Styled rooms, scale, fabric macro and dimension graphics that prevent returns.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Confidence on size, delivery and assembly, plus complete-the-room attachment.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Delivered margin by reference, plus La Redoute, home24 and your own store on one catalogue.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "French searches by room, style, material, seats, dimensions and small-space intent",
      "Competitor rooms and price architecture inside the marketplace",
      "Compliance map — VAT, furniture and packaging EPR, GPSR, timber, textiles, lighting and consumer law where applicable"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "French titles with type, material, seats or size and style up front",
      "Full dimensions, packaged size, weight, materials and care in centimetres",
      "Assembly, tools, wall fixing, delivery access and returns explained before purchase",
      "Honest lead times for stocked, imported and made-to-order lines"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Fabric, finish and size variants grouped the way rooms are planned",
      "Room, style and occasion placement matched to Maisons du Monde architecture",
      "Core furniture, seasonal outdoor and decoration kept distinct",
      "Delivery class assigned per reference, never per catalogue"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Delivered margin after freight, damage and bulky returns, by reference",
      "Returns and damage reasons fed into packaging and content fixes",
      "End-of-season outdoor and decoration clearance planned",
      "Lead-time accuracy tracked as a rating input"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller file and range commitments maintained",
    "French catalogue, dimensions and lead times kept current",
    "Price and delivery-promise monitoring across home channels"
  ],
  [
    "French customer service for delivery appointments and access questions",
    "Bulky carrier performance — appointments, room-of-choice, packaging removal where offered",
    "Bulky returns collected, inspected, refurbished or cleared by policy"
  ],
  [
    "Seasonal campaign stock and carrier capacity committed",
    "Reporting on delivered margin, damage and returns",
    "Weekly fixes queued by margin and rating impact"
  ]
];

const organicLists: string[][] = [
  [
    "Room, style, material and dimension keywords in French",
    "Titles with seats, size and material up front",
    "Complete attributes: dimensions, colour, fabric, finish, seats"
  ],
  [
    "Room and style placement done properly",
    "Styled room imagery as the click factor",
    "Ratings protected by honest lead times"
  ],
  [
    "Price compared delivered, not ex-warehouse",
    "Garden, rentrée and Christmas content refreshed early",
    "Competitor rooms tracked across French home retail"
  ]
];

const paidLists: string[][] = [
  [
    "Offers built on delivered margin and stock position",
    "Sponsored placements where eligible, tested by room",
    "Room bundles — table with chairs, sofa with textiles — over blunt cuts"
  ],
  [
    "Timing around spring, garden season, rentrée, autumn and Noël",
    "Room-styled creative for every event",
    "New-collection support separated from clearance"
  ],
  [
    "Discount modelled with commission, VAT, EPR, freight, damage and returns",
    "Budget split across Maisons du Monde and adjacent home channels",
    "Promotion judged delivered, not at checkout"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings and delivery-review monitoring",
    "Listing status — missing dimensions, EPR or safety data",
    "Appointment, tracking and bulky-delivery performance"
  ],
  [
    "Damage and returns by reference and carrier",
    "Stock and lead-time accuracy by line",
    "Delivered-price monitoring across competitors"
  ],
  [
    "Compliance: VAT, EPR, GPSR, timber, lighting, labelling, consumer law",
    "Garden and Christmas capacity awareness",
    "Exception list with owners, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A sculptural white sofa and chairs in a bright curtained room",
    "title": "Styled living rooms"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "A moody living room with a beige sofa, armchairs and wall art",
    "title": "Furniture collections"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Concrete, fabric and colour material swatches laid flat",
    "title": "Materials & finishes"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Rows of brightly coloured folded fabric swatches",
    "title": "Fabric & colour honesty"
  },
  {
    "img": "/images/fur-insight-seo.webp",
    "alt": "A double-height living room with a cream sofa at dusk",
    "title": "Scale in real rooms"
  },
  {
    "img": "/images/fur-insight-retention.webp",
    "alt": "A rust-coloured sectional sofa before a botanical wall",
    "title": "Seasonal styling"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery crew unloading boxes from a truck on a city street",
    "title": "Bulky delivery"
  },
  {
    "img": "/images/usa-ind-home.webp",
    "alt": "A grey sofa in a high-rise room overlooking a city",
    "title": "Small-space living"
  }
];

const creativeLists: string[][] = [
  [
    "Styled room heroes with scale a customer can judge",
    "Dimension graphics in centimetres, packaged size included",
    "Fabric, grain, stitching and finish macro detail",
    "Assembly steps, tools and time shown honestly"
  ],
  [
    "Colour-accurate fabric and finish photography",
    "Door, staircase and lift access guidance",
    "Complete-the-room styling and attachment",
    "Short clips for mechanisms, extension and comfort"
  ]
];

const journeyLabels = [
  "Room idea",
  "Style & size",
  "Delivery check",
  "Live with it"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price against comparable rooms",
      "Core, seasonal and decoration architecture",
      "Promotion planned around freight, not against it"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Rooms, scale and dimension clarity",
      "Materials and assembly stated plainly",
      "Lead times kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Access questions asked before dispatch",
      "Damage and returns process visible",
      "French service for appointment changes"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Textiles, lighting and decoration to finish the room",
      "Seasonal refresh customers return for",
      "Care products and spare parts"
    ]
  }
];

const campaignTimeline = [
  "Range plan",
  "EPR & compliance",
  "French catalogue",
  "Season launch",
  "Peak delivery",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Home Calendar",
    "items": [
      "Spring refresh, garden and outdoor, rentrée, autumn cocooning and Noël planned ahead",
      "Outdoor stock committed before the weather, not after",
      "Bulky carrier capacity booked against peak appointments"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers modelled delivered, damage and returns included",
      "Clearance by season and warehouse space",
      "Room bundles before blanket percentage cuts"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for garden and Christmas windows",
      "Room imagery and French titles refreshed early",
      "Delivery cut-offs published plainly"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Delivered margin by reference and carrier",
      "Damage and returns learnings into packaging",
      "Returned stock refurbished or cleared fast"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Home fit, dimensions data, packaging, bulky logistics, EPR and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "French room demand and a delivered-margin model with commission, VAT, EPR, freight, damage and returns."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Twelve months around garden, rentrée and Noël, with carrier capacity and named owners."
  },
  {
    "num": "04",
    "title": "French Catalogue",
    "body": "Rooms, dimensions, materials, assembly and access guidance before promotion."
  },
  {
    "num": "05",
    "title": "Promote & Deliver",
    "body": "Seasonal campaigns scaled only where delivery can keep the promise."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Damage, returns and lead times weekly, then more rooms or European channels."
  }
];

const fitRows = [
  {
    "goal": "Get ready and launch",
    "fit": "Seller case plus VAT, EPR, GPSR and product evidence."
  },
  {
    "goal": "Fix listings that cause returns",
    "fit": "Dimensions, materials, assembly and access data rebuilt."
  },
  {
    "goal": "Improve discovery",
    "fit": "French room, style and dimension search with complete attributes."
  },
  {
    "goal": "Protect delivered margin",
    "fit": "Freight, damage and returns modelled per reference."
  },
  {
    "goal": "Win garden season",
    "fit": "Outdoor stock and carrier capacity committed in winter."
  },
  {
    "goal": "Cut bulky returns",
    "fit": "Scale, colour and access clarity before dispatch."
  },
  {
    "goal": "Clear seasonal stock",
    "fit": "Outdoor and decoration cadence before warehouse pressure."
  },
  {
    "goal": "Expand in Europe",
    "fit": "Maisons du Monde alongside La Redoute, home24 and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Rooms, Not SKUs",
    "body": "Listings built the way French customers furnish, room by room."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Selection and service standards are real; we say so before you spend."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Dimensions as Conversion",
    "body": "Centimetres, packaged size and access treated as selling copy."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Bulky Logistics Fluency",
    "body": "Appointments, staircases, damage and collection planned per reference."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Garden in winter planning, Noël in summer planning."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Delivered-Margin Data",
    "body": "Freight, damage and returns inside every decision."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after commission, VAT, EPR and logistics."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "One French home catalogue across European channels."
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
    "name": "Upholstery brand",
    "sub": "Maisons du Monde — sofas",
    "img": "/images/can-ind-home.webp",
    "alt": "A pale sectional sofa and shelving in a glass-walled room",
    "gallery": "Dimension and access rebuild",
    "challenge": "Good sofas returned at the staircase for want of packaged dimensions.",
    "services": "Catalogue, access guidance and carriers.",
    "strategy": "Dimension graphics, fabric honesty and appointment delivery by class.",
    "result": "Fewer refused deliveries and calmer reviews.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Refused deliveries"
      },
      {
        "value": "Clearer",
        "label": "Dimensions"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Solid-wood furniture maker",
    "sub": "Maisons du Monde — dining",
    "img": "/images/aus-ind-home.webp",
    "alt": "A grey sofa and black coffee table in a garden-facing room",
    "gallery": "Materials story",
    "challenge": "'Wooden table' copy hiding solid timber worth paying for.",
    "services": "French content, compliance and imagery.",
    "strategy": "Species, finish, care and timber evidence, room-styled photography.",
    "result": "Full-price confidence instead of price comparison.",
    "metrics": [
      {
        "value": "Stronger",
        "label": "Materials story"
      },
      {
        "value": "Complete",
        "label": "Evidence"
      },
      {
        "value": "Healthier",
        "label": "Margin"
      }
    ]
  },
  {
    "name": "Outdoor and decoration range",
    "sub": "Maisons du Monde — seasonal",
    "img": "/images/ind-ind-home.webp",
    "alt": "A cream sofa, plants and shelving in a sunlit living room",
    "gallery": "Garden season reset",
    "challenge": "Outdoor lines stocked after the first warm weekend, cleared at a loss.",
    "services": "Forecasting, campaigns and logistics.",
    "strategy": "Winter stock commitment, carrier capacity and honest cut-offs.",
    "result": "Availability when gardens were actually being furnished.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Season readiness"
      },
      {
        "value": "Fewer",
        "label": "Stockouts"
      },
      {
        "value": "Cleaner",
        "label": "Clearance"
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
    <div className="mdn-card-head">
      <span className="mdn-tile mdn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mdn-list-card">
      <div className="mdn-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MaisonsDuMondeSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mdn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Maisons du Monde Seller Management</Pill>
              <h1>Maisons du Monde Seller Management for Furniture &amp; Home Brands</h1>
              <p className="lead">Maisons du Monde sells a room, not a SKU — sofas, tables, lighting, textiles and decoration styled into a French home, online and in stores across Europe. Its marketplace extends that world with selected sellers, and furniture punishes every shortcut: a missing dimension becomes a two-person return, a vague delivery promise becomes a one-star review, and EPR or timber paperwork found late stops onboarding. We build room-led French catalogues and bulky logistics that survive contact with a real staircase.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mdn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Maisons du Monde audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mdn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A calm living room with a grey sofa, shelving and garden windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mdn-hero-stats">
                {heroStats.map((s) => (
                  <div className="mdn-hero-stat" key={s.label}>
                    <span className="mdn-hero-stat-icon">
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
      <section className="section mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Maisons du Monde seller challenges we solve</h2>
            <p className="lead">Furniture fails in the doorway, not the ad account. Dimensions, delivery and EPR decide whether a selected range makes money.</p>
          </div>
          <div className="mdn-prob-grid">
            {problems.map((pr) => (
              <article className="mdn-prob-card" key={pr.title}>
                <span className="mdn-tile mdn-tile-orange mdn-tile-lg">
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
      <section className="section section-soft mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Maisons du Monde services</h2>
            <p className="lead">Eight services from seller readiness to bulky returns — logistics and catalogue first, promotion second.</p>
          </div>
          <div className="mdn-services-grid">
            {services.map((sv) => (
              <article className="mdn-service-card" key={sv.num}>
                <p className="mdn-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mdn-closing">Selling home ranges elsewhere in Europe too? See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; home-range management</h2>
            <p className="lead">Appointments, access questions and honest lead times are the daily work that protects ratings.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mdn-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted for bulky home logistics.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>French listings, dimensions &amp; catalog optimization</h2>
            <p className="lead">Catalogue quality is judged by the marketplace, compliance checks and a customer measuring their staircase.</p>
          </div>
          <div className="mdn-ops-grid">
            {catalogCards.map((c) => (
              <article className="mdn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mdn-closing">Missing packaged dimensions and access guidance cause more furniture loss than weak advertising ever will.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Maisons du Monde search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes room browsing, style edits, dimensions and seasons. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mdn-closing">Marketplace search and web search differ; our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Maisons du Monde advertising &amp; paid growth</h2>
            <p className="lead">Paid visibility only helps where delivered margin and carrier capacity can honour the promise.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mdn-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Room content &amp; marketplace creative</h2>
            <p className="lead">Styled rooms sell; dimension graphics stop the return. Eight asset types, in order.</p>
          </div>
          <div className="mdn-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mdn-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mdn-bullets-card">
            <div className="mdn-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mdn-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mdn-page mdn-navy">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; delivered-margin optimization</h2>
            <p className="lead">You do not control checkout, so optimization is size confidence, delivery clarity and trust upstream.</p>
          </div>
          <div className="mdn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mdn-journey-item">
                <h4 className="mdn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mdn-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mdn-conv-grid">
            {conversionCards.map((c) => (
              <article className="mdn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mdn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mdn-closing mdn-closing-navy">A discounted sofa with a failed delivery is not a sale. Delivered margin and kept appointments build the brand.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Bulky operations &amp; seller performance</h2>
            <p className="lead">Damage, appointments and returns outcomes affect standing directly — monitored weekly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Garden, rentrée, Noël &amp; home peaks</h2>
            <p className="lead">Spring, garden, rentrée, autumn cocooning and Noël concentrate the year and the carrier diary.</p>
          </div>
          <div className="mdn-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mdn-timeline-item">
                <h4 className="mdn-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mdn-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mdn-ops-grid">
            {campaignCards.map((c) => (
              <article className="mdn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mdn-closing">Garden season is won in winter stock commitments and carrier bookings, not May price cuts.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Maisons du Monde growth process</h2>
            <p className="lead">Six steps, with EPR, dimensions and logistics at the front.</p>
          </div>
          <div className="mdn-steps-grid">
            {steps.map((st) => (
              <article className="mdn-step-card" key={st.num}>
                <p className="mdn-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mdn-closing">Promoting furniture whose dimensions are missing simply buys returns faster. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Maisons du Monde services by business goal</h2>
            <p className="lead">Start from the outcome you need this season. Most home brands need two of these, not eight.</p>
          </div>
          <div className="mdn-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mdn-compare-row${i % 2 === 1 ? " mdn-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Maisons du Monde</h2>
            <p className="lead">Eight reasons you can check rather than take on trust.</p>
          </div>
          <div className="mdn-why-grid">
            {whyUs.map((w) => (
              <article className="mdn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Maisons du Monde results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for furniture and home brands in France and Europe — directional outcomes, not guaranteed results.</p>
          </div>
          <div className="mdn-case-grid">
            {cases.map((c) => (
              <article className="mdn-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mdn-case-sub">{c.sub}</p>
                <Image className="mdn-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mdn-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mdn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mdn-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mdn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mdn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mdn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mdn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mdn-case-btns">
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
      <section className="section mdn-page">
        <div className="container">
          <div className="mdn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Maisons du Monde FAQs</h2>
            <p className="lead">Eight questions that come up in most Maisons du Monde conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mdn-page final-cta-blue mdn-cta">
        <div className="container">
          <h2>Find out what your home brand could do on Maisons du Monde</h2>
          <p className="lead">Book a Maisons du Monde audit. We will review home fit, dimensions data, EPR, packaging, bulky delivery and returns, and name the two fixes that matter first.</p>
          <div className="btn-row mdn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Maisons du Monde audit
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
