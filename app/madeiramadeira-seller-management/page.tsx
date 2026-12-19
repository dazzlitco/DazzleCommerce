import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "MadeiraMadeira Seller Management Agency | Brazil Home & Furniture",
  description: "MadeiraMadeira marketplace seller management in Brazil: Portuguese furniture catalogue, CNPJ and nota fiscal readiness, bulky logistics, assembly clarity and campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/madeiramadeira-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/madeiramadeira-seller-management/",
    siteName: "Dazzle Commerce",
    title: "MadeiraMadeira Seller Management Agency | Brazil Home & Furniture",
    description: "MadeiraMadeira marketplace seller management in Brazil: Portuguese furniture catalogue, CNPJ and nota fiscal readiness, bulky logistics, assembly clarity and campaigns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MadeiraMadeira Seller Management Agency | Brazil Home & Furniture",
    description: "MadeiraMadeira marketplace seller management in Brazil: Portuguese furniture catalogue, CNPJ and nota fiscal readiness, bulky logistics, assembly clarity and campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Do we need a Brazilian company to sell on MadeiraMadeira?",
    "a": "Plan on a local structure: CNPJ, tax registrations, nota fiscal capability, Brazilian banking and stock held or manufactured locally. Exact onboarding terms are MadeiraMadeira's to confirm; we would not build a furniture plan on an unconfirmed cross-border route."
  },
  {
    "q": "Why is bulky logistics the central question?",
    "a": "A wardrobe is not a parcel. Freight cost and lead time vary enormously across Brazil, damage rates follow packaging quality, and returns of assembled furniture are expensive. Delivery zones, packaging and damage process belong in pricing from day one."
  },
  {
    "q": "What must a furniture listing state clearly?",
    "a": "Exact dimensions in centimetres, materials and finish, weight, assembly requirements and whether assembly is included, what is in the box, warranty, and honest colour imagery. Most furniture disappointment is a measurement or expectation the listing could have prevented."
  },
  {
    "q": "How do nota fiscal, ICMS and instalments affect margin?",
    "a": "Correct invoicing is mandatory, ICMS can vary by origin, destination and classification, and Brazilian furniture shoppers commonly pay in instalments or by Pix. We model net received with local accounting input, not headline ticket price."
  },
  {
    "q": "How do MadeiraMadeira fees work?",
    "a": "Expect category-dependent commission under your seller terms, plus freight, returns, damage and campaign investment. There is no universal rate worth quoting; your actual terms and delivery footprint decide margin."
  },
  {
    "q": "Who handles assembly and damage?",
    "a": "Whatever your agreement says, the listing must say it plainly. We set up photo-based damage triage, spare-parts routes and assembly guidance so a chipped panel does not become a full return."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "Your Brazilian business does — account, catalogue, ratings and history. We operate with granted access and document the operation for handover."
  },
  {
    "q": "Can you run MadeiraMadeira beside Mercado Livre?",
    "a": "Yes, with one governed Portuguese catalogue, shared stock discipline and campaign pricing planned across channels so Black Friday does not cannibalise itself."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-couch",
    "value": "Home-first",
    "label": "Furniture shoppers"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "Brazil",
    "label": "Portuguese catalogue"
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "value": "CNPJ-ready",
    "label": "Nota fiscal & ICMS"
  },
  {
    "icon": "fa-solid fa-truck-ramp-box",
    "value": "Bulky-ready",
    "label": "Freight planned first"
  }
];

const heroChecks = [
  "Honest model first: local entity, CNPJ, nota fiscal, tax advice and Brazilian stock are foundations — bulky furniture does not work as a cross-border afterthought",
  "Portuguese listings with exact dimensions, materials, finish, assembly and what is and is not included, room by room",
  "Freight, damage, returns and instalment economics modelled by region before a national price is promised"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No Brazilian foundation",
    "body": "Range planned before CNPJ, nota fiscal, tax and local stock exist."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Dimensions in the wrong units",
    "body": "Inches, vague sizes or no packed dimensions on room-defining furniture."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Assembly ambiguity",
    "body": "Customers discovering at delivery that assembly was never included."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Materials overstated",
    "body": "Finish and board descriptions that photographs and reviews then contradict."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "National freight fantasy",
    "body": "One delivery promise from São Paulo to Manaus, priced for neither."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Packaging underbuilt",
    "body": "Corners, panels and mirrors travelling thousands of kilometres in parcel-grade boxes."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Damage equals full return",
    "body": "No spare parts or panel replacement, so small faults reverse whole orders."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Colour disappointment",
    "body": "Studio lighting that makes finishes unrecognisable in a Brazilian living room."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Instalment economics ignored",
    "body": "Ticket price set without parcelamento, Pix and campaign mechanics."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Black Friday stock gamble",
    "body": "Hero pieces discounted deeply with no production or freight capacity behind them."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Room logic missing",
    "body": "Sofas, racks and tables listed alone instead of as a room a household can finish."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Slow Portuguese support",
    "body": "Delivery and assembly questions answered after the customer has already complained."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "MadeiraMadeira Marketplace Account Management",
    "body": "Readiness, range planning and the weekly trading rhythm once you are approved and live in Brazil.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for sofas, wardrobes, beds, kitchens, office furniture, décor and appliances."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "MadeiraMadeira SEO & Discovery",
    "body": "Keyword research around Portuguese room, material, dimension and finish terms.",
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
    "body": "January home refresh, dia das mães, winter, black friday and christmas planned with stock and capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in front of Brazilian households furnishing room by room.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery clarity, attachment and availability that complete the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across Mercado Livre, Amazon Brazil, Magalu and your own Brazilian store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Portuguese room, material, dimension and finish terms",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance mapping: CNPJ, nota fiscal, ICMS and state tax treatment, Portuguese labelling, warranty and Brazilian consumer law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key size or specification clear for Brazilian households furnishing room by room",
      "Full dimensions, materials, compatibility and safety detail where relevant",
      "Bulky freight lead time, delivery scope and assembly responsibility explained up front",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack or finish",
      "Category placement matched to MadeiraMadeira architecture",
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
    "Pricing and competitor monitoring across Brazil"
  ],
  [
    "Customer service coordination within MadeiraMadeira response standards",
    "Operational monitoring — Brazilian bulky dispatch with scheduled, tracked delivery and a workable damage and returns process",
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
    "Keyword research from Portuguese room, material, dimension and finish terms",
    "Title optimization with product and size terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in Brazil, delivery included",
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
    "Campaign timing built around January home refresh, Dia das Mães, winter, Black Friday and Christmas",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission, tax, freight and returns",
    "Budget split across MadeiraMadeira and adjacent channels",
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
    "Pricing monitoring across Brazil competitors"
  ],
  [
    "Compliance maintenance: CNPJ, nota fiscal, ICMS and state tax treatment, Portuguese labelling, warranty and Brazilian consumer law",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Bright minimalist living space with curved white seating",
    "title": "Living-room settings"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "Moody living room with sofas, timber and stone finishes",
    "title": "Premium finish imagery"
  },
  {
    "img": "/images/fur-insight-retention.webp",
    "alt": "Living room with an orange sofa and tropical wall panels",
    "title": "Colour in real rooms"
  },
  {
    "img": "/images/fur-insight-seo.webp",
    "alt": "Large lounge with sofas and sunset windows",
    "title": "Scale & room context"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Material swatches in stone, fabric, mesh and board",
    "title": "Materials & finishes"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Colourful upholstery fabric swatches fanned out",
    "title": "Upholstery accuracy"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Boxed furniture being unloaded from a delivery truck",
    "title": "Bulky delivery clarity"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Sunlit living room with a grey sofa and garden windows",
    "title": "Everyday home settings"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and size graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "Lifestyle context for sofas, wardrobes, beds, kitchens, office furniture, décor and appliances"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Black friday and christmas campaign creative",
    "Brand presentation maintained to MadeiraMadeira standard",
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
      "Price against comparable ranges in Brazil, delivery included",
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
      "Bulky freight lead time, delivery scope and assembly responsibility explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers return for",
      "The next room, matching pieces, décor and replacement parts",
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
    "title": "Brazil Retail Calendar",
    "items": [
      "January home refresh, dia das mães, winter, black friday and christmas planned ahead",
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
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns in Brazil. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor range analysis, plus a margin model with commission, tax, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around January home refresh, Dia das Mães, winter, Black Friday and Christmas, with named owners and target metrics."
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
    "fit": "Readiness case, catalogue and compliance file: CNPJ, nota fiscal, ICMS and state tax treatment, Portuguese labelling, warranty and Brazilian consumer law."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "MadeiraMadeira SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Black Friday and Christmas."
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
    "goal": "Expand across Brazil",
    "fit": "Multi-channel strategy across MadeiraMadeira, Mercado Livre, Amazon Brazil, Magalu and your own Brazilian store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "MadeiraMadeira customers arrive with a specific job in mind; we build listings for Brazilian households furnishing room by room, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Approval, local structure and standards are real gates on MadeiraMadeira Marketplace; we say so before you spend anything."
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
    "body": "January home refresh, dia das mães, winter, black friday and christmas planned well ahead rather than reactively."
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
    "body": "MadeiraMadeira alongside Mercado Livre, Amazon Brazil, Magalu and your own Brazilian store, with catalogue and pricing kept in harmony."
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
    "name": "Wardrobe and bedroom maker",
    "sub": "MadeiraMadeira Marketplace — bedroom",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Timber shelving with neatly arranged home products",
    "gallery": "Dimensions and assembly rebuild",
    "challenge": "Good furniture returned over size, finish and assembly expectations the listings never set.",
    "services": "Portuguese catalogue, imagery and operations.",
    "strategy": "Centimetre dimension graphics, materials honesty, assembly scope and packed-size detail on every piece.",
    "result": "Fewer expectation returns and calmer reviews.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Sofa and living-room brand",
    "sub": "MadeiraMadeira Marketplace — living room",
    "img": "/images/mel-delivery-promise.webp",
    "alt": "A courier loading stacked cartons into a delivery van",
    "gallery": "Freight-zone margin reset",
    "challenge": "National delivery pricing that lost money far from the factory and hid it in volume.",
    "services": "Pricing, logistics and promotions.",
    "strategy": "Regional freight model, packaging upgrade, damage triage with spare parts and campaign depth by zone.",
    "result": "Profitable distant orders instead of impressive losses.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Fewer",
        "label": "Damage returns"
      },
      {
        "value": "Clearer",
        "label": "Lead times"
      }
    ]
  },
  {
    "name": "Home office and décor seller",
    "sub": "MadeiraMadeira Marketplace — office & décor",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A creator filming home content in a bright living room",
    "gallery": "Room-based merchandising",
    "challenge": "Desks, chairs and décor listed as isolated SKUs with no finished-room story.",
    "services": "Creative, merchandising and campaigns.",
    "strategy": "Room bundles, matching-piece recommendations and Black Friday stock planned by size and finish.",
    "result": "Larger baskets and steadier sales outside campaign peaks.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "More",
        "label": "Repeat rooms"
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
    <div className="mad-card-head">
      <span className="mad-tile mad-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mad-list-card">
      <div className="mad-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MadeiraMadeiraSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mad-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">MadeiraMadeira Marketplace Seller Management</Pill>
              <h1>MadeiraMadeira Seller Management for Home and Furniture Brands in Brazil</h1>
              <p className="lead">MadeiraMadeira is one of Brazil's best-known online destinations for home and furniture — sofas, wardrobes, beds, kitchens, office, décor and appliances bought room by room, often in instalments. The catalogue is only half the job: a Brazilian entity and CNPJ, nota fiscal and ICMS-aware pricing, Portuguese dimensions and materials, assembly expectations, and bulky freight across Brazil decide whether an order is profit or a complaint. We run MadeiraMadeira as a furniture operation first and a marketplace listing second.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mad-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MadeiraMadeira audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mad-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="Calm living room with a light sofa, shelving and large garden windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mad-hero-stats">
                {heroStats.map((s) => (
                  <div className="mad-hero-stat" key={s.label}>
                    <span className="mad-hero-stat-icon">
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
      <section className="section mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>MadeiraMadeira Marketplace seller challenges we solve</h2>
            <p className="lead">MadeiraMadeira rewards brands that fit its customers and can meet its service standards in Brazil. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="mad-prob-grid">
            {problems.map((pr) => (
              <article className="mad-prob-card" key={pr.title}>
                <span className="mad-tile mad-tile-orange mad-tile-lg">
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
      <section className="section section-soft mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our MadeiraMadeira Marketplace services</h2>
            <p className="lead">Eight services covering the whole MadeiraMadeira Marketplace operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mad-services-grid">
            {services.map((sv) => (
              <article className="mad-service-card" key={sv.num}>
                <p className="mad-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mad-closing">Selling elsewhere in Brazil too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mad-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to MadeiraMadeira Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because MadeiraMadeira standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="mad-ops-grid">
            {catalogCards.map((c) => (
              <article className="mad-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mad-closing">On many ranges we review, most listings never explain bulky freight lead time, delivery scope and assembly responsibility. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>MadeiraMadeira search &amp; organic visibility</h2>
            <p className="lead">MadeiraMadeira discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mad-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>MadeiraMadeira advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on MadeiraMadeira Marketplace centre on campaigns, seasonal events and sponsored visibility where eligible. Timing them to the Brazil calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mad-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established MadeiraMadeira ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mad-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mad-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mad-bullets-card">
            <div className="mad-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mad-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mad-page mad-navy">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on MadeiraMadeira, delivery clarity, price and trust do much of the selling.</p>
          </div>
          <div className="mad-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mad-journey-item">
                <h4 className="mad-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mad-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mad-conv-grid">
            {conversionCards.map((c) => (
              <article className="mad-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mad-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mad-closing mad-closing-navy">A brand that only trades on campaigns quietly trains shoppers to wait. Building full-price visibility with Brazilian households furnishing room by room is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mad-page">
        <div className="container">
          <div className="mad-head">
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
      <section className="section mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around January home refresh, Dia das Mães, winter, Black Friday and Christmas. Planning range, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="mad-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mad-timeline-item">
                <h4 className="mad-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mad-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mad-ops-grid">
            {campaignCards.map((c) => (
              <article className="mad-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mad-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday and Christmas as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our MadeiraMadeira Marketplace growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are approved, compliant and shoppable.</p>
          </div>
          <div className="mad-steps-grid">
            {steps.map((st) => (
              <article className="mad-step-card" key={st.num}>
                <p className="mad-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mad-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>MadeiraMadeira Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="mad-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mad-compare-row${i % 2 === 1 ? " mad-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for MadeiraMadeira Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mad-why-grid">
            {whyUs.map((w) => (
              <article className="mad-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>MadeiraMadeira Marketplace results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for sofas, wardrobes, beds, kitchens, office furniture, décor and appliances in Brazil — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="mad-case-grid">
            {cases.map((c) => (
              <article className="mad-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mad-case-sub">{c.sub}</p>
                <Image className="mad-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mad-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mad-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mad-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mad-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mad-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mad-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mad-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mad-case-btns">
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
      <section className="section mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>MadeiraMadeira Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most MadeiraMadeira Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mad-page final-cta-blue mad-cta">
        <div className="container">
          <h2>Find out what your brand could do on MadeiraMadeira Marketplace</h2>
          <p className="lead">Book a MadeiraMadeira audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mad-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MadeiraMadeira audit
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
