import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Bunnings Marketplace Seller Management Agency | Australia & NZ",
  description: "Bunnings marketplace seller management for Australia and New Zealand: curated range applications, DIY catalogue data, safety compliance, bulky delivery and promotions.",
  alternates: { canonical: "https://dazzlecommerce.com/bunnings-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bunnings-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Bunnings Marketplace Seller Management Agency | Australia & NZ",
    description: "Bunnings marketplace seller management for Australia and New Zealand: curated range applications, DIY catalogue data, safety compliance, bulky delivery and promotions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bunnings Marketplace Seller Management Agency | Australia & NZ",
    description: "Bunnings marketplace seller management for Australia and New Zealand: curated range applications, DIY catalogue data, safety compliance, bulky delivery and promotions.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on the Bunnings marketplace?",
    "a": "No. Bunnings curates its third-party range to complement its stores and online assortment. Sellers and products are assessed for fit, quality, compliance and service. We prepare the case properly, but acceptance and timing are Bunnings' decision and never guaranteed."
  },
  {
    "q": "Is this Australia, New Zealand, or both?",
    "a": "Treat them as related but separate operations. Currency, GST, consumer law, some standards, freight networks and range decisions differ. We confirm which market your agreement covers rather than assuming one approval serves both."
  },
  {
    "q": "What compliance matters most?",
    "a": "It depends on the product: electrical safety, plumbing and building standards, chemical and garden labelling, timber and materials claims, warranties and Australian or New Zealand consumer guarantees. Evidence should exist before application, not after a listing is questioned."
  },
  {
    "q": "Who delivers bulky marketplace orders?",
    "a": "Plan on seller-led fulfilment unless your terms say otherwise. For furniture, sheds, benches or materials that means honest lead times, kerbside or attended delivery definitions, regional surcharges where unavoidable, and a damage process that does not strand the customer mid-project."
  },
  {
    "q": "How do Bunnings marketplace fees work?",
    "a": "Expect category-dependent commission under your commercial terms, plus freight, returns, warranty handling and any promotional investment. Bulky freight often matters more than commission, so we model landed net margin by delivery zone."
  },
  {
    "q": "What makes a DIY listing convert?",
    "a": "Exact dimensions, materials, load or capacity limits, compatibility, standards, warranty, assembly requirements and the consumables or fixings the job also needs. Project shoppers abandon listings that leave a measurement to guesswork."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "Your business does — seller relationship, product data, ratings and history. We operate with granted access and document everything for handover."
  },
  {
    "q": "Can you run Bunnings beside other channels?",
    "a": "Yes, with one governed product-data set adapted for Bunnings, Amazon Australia, eBay Australia and your own store, and pricing that respects trade and retail commitments."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Curated",
    "label": "Selected ranges only"
  },
  {
    "icon": "fa-solid fa-house",
    "value": "DIY & trade",
    "label": "Project-led shoppers"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "AU & NZ",
    "label": "Two compliance regimes"
  },
  {
    "icon": "fa-solid fa-truck-ramp-box",
    "value": "Bulky-ready",
    "label": "Delivery planned first"
  }
];

const heroChecks = [
  "Honest model first: Bunnings curates its marketplace range — category fit and standards decide acceptance, and no agency can guarantee a place",
  "Catalogue built for projects: dimensions, materials, compatibility, standards, warranty and what else the job needs, before adjectives",
  "Bulky freight, kerbside versus room-of-choice expectations and damage returns modelled before price is promised"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No curated-range case",
    "body": "Applying with a catalogue dump instead of a gap Bunnings customers actually need filled."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Standards evidence missing",
    "body": "Electrical, safety or labelling documentation unavailable when compliance asks."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Dimensions shoppers must guess",
    "body": "No overall, internal or packed measurements on storage, furniture or materials."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Compatibility silence",
    "body": "Fittings, batteries, blades and refills listed without the models they suit."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Bulky freight underpriced",
    "body": "National delivery promised on capital-city rates, then regional orders lose money."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Delivery scope confusion",
    "body": "Kerbside drop sold in language customers read as installation or room placement."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Damage and returns chaos",
    "body": "No photo, parts or replacement process for large items that cannot simply be posted back."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Imagery without scale",
    "body": "Studio shots with no person, room, ute tray or measurement reference."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Seasonality ignored",
    "body": "Garden and outdoor ranges arriving after spring demand has already peaked."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Warranty vagueness",
    "body": "Guarantee terms buried, so trade and DIY buyers choose the clearer competitor."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Consumables unattached",
    "body": "Blades, filters, fixings and refills never merchandised with the main product."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "AU/NZ treated as one",
    "body": "One price, label and freight promise stretched across two different markets."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Bunnings Marketplace Account Management",
    "body": "Readiness, range planning and the weekly trading rhythm once you are approved and live in Australia and New Zealand.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for tools, garden, outdoor living, storage, lighting and project materials."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Bunnings SEO & Discovery",
    "body": "Keyword research around project, material, dimension and compatibility terms customers use mid-job.",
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
    "body": "Spring garden, summer outdoor living, easter diy, winter heating and christmas planned with stock and capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in front of DIY, garden and trade customers.",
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
    "body": "Sell-through by line and season, plus a route across Amazon Australia, eBay Australia, other home-improvement retail and your own trade store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from project, material, dimension and compatibility terms customers use mid-job",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance mapping: Australian and New Zealand product safety, electrical and labelling standards, warranties and consumer law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key size or specification clear for DIY, garden and trade customers",
      "Full dimensions, materials, compatibility and safety detail where relevant",
      "Bulky delivery scope, lead time and site access explained up front",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack or finish",
      "Category placement matched to Bunnings architecture",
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
    "Pricing and competitor monitoring across Australia and New Zealand"
  ],
  [
    "Customer service coordination within Bunnings response standards",
    "Operational monitoring — seller dispatch including bulky, palletised and regional delivery with clear service levels",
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
    "Keyword research from project, material, dimension and compatibility terms customers use mid-job",
    "Title optimization with product and size terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in Australia and New Zealand, delivery included",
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
    "Campaign timing built around spring garden, summer outdoor living, Easter DIY, winter heating and Christmas",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission, tax, freight and returns",
    "Budget split across Bunnings and adjacent channels",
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
    "Pricing monitoring across Australia and New Zealand competitors"
  ],
  [
    "Compliance maintenance: Australian and New Zealand product safety, electrical and labelling standards, warranties and consumer law",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Bright minimalist living space with curved white seating",
    "title": "Outdoor & living settings"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Material swatches in stone, timber tones, fabric and mesh",
    "title": "Materials & finishes"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Colourful upholstery and outdoor fabric swatches fanned out",
    "title": "Fabric & colour accuracy"
  },
  {
    "img": "/images/aut-hero.webp",
    "alt": "A tradesperson working under an open bonnet in a workshop",
    "title": "Workshop & garage use"
  },
  {
    "img": "/images/aut-fitment.webp",
    "alt": "Detailed engine bay showing fitted components and hoses",
    "title": "Compatibility detail"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "Phone, mouse and stylus on a desk beside a keyboard",
    "title": "Specification graphics"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Boxed furniture being unloaded from a delivery truck",
    "title": "Bulky delivery clarity"
  },
  {
    "img": "/images/aus-market-distance.webp",
    "alt": "A truck crossing a long highway through arid Australian country",
    "title": "Regional freight reality"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and size graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "Lifestyle context for tools, garden, outdoor living, storage, lighting and project materials"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Spring garden and summer outdoor living campaign creative",
    "Brand presentation maintained to Bunnings standard",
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
      "Price against comparable ranges in Australia and New Zealand, delivery included",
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
      "Bulky delivery scope, lead time and site access explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers return for",
      "Consumables, blades, filters, refills and the next project",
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
    "title": "Australia and New Zealand Retail Calendar",
    "items": [
      "Spring garden, summer outdoor living, easter diy, winter heating and christmas planned ahead",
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
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns in Australia and New Zealand. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor range analysis, plus a margin model with commission, tax, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around spring garden, summer outdoor living, Easter DIY, winter heating and Christmas, with named owners and target metrics."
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
    "fit": "Readiness case, catalogue and compliance file: Australian and New Zealand product safety, electrical and labelling standards, warranties and consumer law."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Bunnings SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for spring garden and summer outdoor living."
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
    "goal": "Expand across Australia and New Zealand",
    "fit": "Multi-channel strategy across Bunnings, Amazon Australia, eBay Australia, other home-improvement retail and your own trade store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "Bunnings customers arrive with a specific job in mind; we build listings for DIY, garden and trade customers, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Approval, local structure and standards are real gates on Bunnings Marketplace; we say so before you spend anything."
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
    "body": "Spring garden, summer outdoor living, easter diy, winter heating and christmas planned well ahead rather than reactively."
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
    "body": "Bunnings alongside Amazon Australia, eBay Australia, other home-improvement retail and your own trade store, with catalogue and pricing kept in harmony."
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
    "name": "Outdoor living brand",
    "sub": "Bunnings Marketplace — garden & outdoor",
    "img": "/images/fur-insight-retention.webp",
    "alt": "Living room with an orange sofa and tropical wall panels",
    "gallery": "Spring range rebuild",
    "challenge": "Attractive products with no dimensions, assembly detail or delivery scope, and stock planned after spring began.",
    "services": "Catalogue, imagery and seasonal planning.",
    "strategy": "Measurement graphics, materials and warranty clarity, zone-based freight and stock committed a season ahead.",
    "result": "Fewer pre-purchase questions and stronger spring sell-through.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Earlier",
        "label": "Peak readiness"
      }
    ]
  },
  {
    "name": "Storage and garage seller",
    "sub": "Bunnings Marketplace — storage",
    "img": "/images/aut-catalog.webp",
    "alt": "Warehouse shelving stacked with cartons beside a classic car",
    "gallery": "Compatibility and capacity data",
    "challenge": "Shelving and organisers sold without load limits, internal dimensions or fixing requirements.",
    "services": "Product data, creative and operations.",
    "strategy": "Rebuild attributes around capacity, fit and installation, with fixings and accessories attached.",
    "result": "Larger project baskets and fewer unsuitable purchases.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Higher",
        "label": "Attachment"
      }
    ]
  },
  {
    "name": "Home renovation range",
    "sub": "Bunnings Marketplace — renovation",
    "img": "/images/fur-acquisition.webp",
    "alt": "Moody renovated living room with sofas, timber and stone",
    "gallery": "Bulky delivery reset",
    "challenge": "National free delivery on large items was quietly losing money outside capital cities.",
    "services": "Pricing, fulfilment and promotions.",
    "strategy": "Delivery-zone margin model, honest lead times and promotion depth set by landed cost.",
    "result": "Profitable regional orders instead of volume at a loss.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Clearer",
        "label": "Lead times"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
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
    <div className="bun-card-head">
      <span className="bun-tile bun-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bun-list-card">
      <div className="bun-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BunningsSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bun-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Bunnings Marketplace Seller Management</Pill>
              <h1>Bunnings Marketplace Seller Management for Home Improvement Brands</h1>
              <p className="lead">Bunnings' online marketplace extends Australia and New Zealand's best-known home-improvement range with selected third-party sellers — tools, garden, outdoor living, storage, lighting, bathroom, kitchen and project materials shoppers already trust Bunnings to curate. It is a curated programme, not an open listing site, and project products carry real obligations: safety standards, dimensions, compatibility, warranties and delivery of bulky goods. We build the range case and the catalogue around how a DIY or trade customer actually plans a job.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bun-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bunnings audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bun-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-b2b.webp"
                  alt="Forklift moving wrapped pallets down a tall warehouse aisle of boxed building supplies"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bun-hero-stats">
                {heroStats.map((s) => (
                  <div className="bun-hero-stat" key={s.label}>
                    <span className="bun-hero-stat-icon">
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
      <section className="section bun-page">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Bunnings Marketplace seller challenges we solve</h2>
            <p className="lead">Bunnings rewards brands that fit its customers and can meet its service standards in Australia and New Zealand. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="bun-prob-grid">
            {problems.map((pr) => (
              <article className="bun-prob-card" key={pr.title}>
                <span className="bun-tile bun-tile-orange bun-tile-lg">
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
      <section className="section section-soft bun-page">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Bunnings Marketplace services</h2>
            <p className="lead">Eight services covering the whole Bunnings Marketplace operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="bun-services-grid">
            {services.map((sv) => (
              <article className="bun-service-card" key={sv.num}>
                <p className="bun-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bun-closing">Selling elsewhere in Australia and New Zealand too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bun-page">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bun-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Bunnings Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bun-page">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Bunnings standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="bun-ops-grid">
            {catalogCards.map((c) => (
              <article className="bun-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bun-closing">On many ranges we review, most listings never explain bulky delivery scope, lead time and site access. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bun-page">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Bunnings search &amp; organic visibility</h2>
            <p className="lead">Bunnings discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bun-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bun-page">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Bunnings advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Bunnings Marketplace centre on campaigns, seasonal events and sponsored visibility where eligible. Timing them to the Australia and New Zealand calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bun-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bun-page">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established Bunnings ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="bun-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bun-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bun-bullets-card">
            <div className="bun-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bun-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bun-page bun-navy">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Bunnings, delivery clarity, price and trust do much of the selling.</p>
          </div>
          <div className="bun-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bun-journey-item">
                <h4 className="bun-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bun-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bun-conv-grid">
            {conversionCards.map((c) => (
              <article className="bun-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bun-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bun-closing bun-closing-navy">A brand that only trades on campaigns quietly trains shoppers to wait. Building full-price visibility with DIY, garden and trade customers is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bun-page">
        <div className="container">
          <div className="bun-head">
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
      <section className="section bun-page">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around spring garden, summer outdoor living, Easter DIY, winter heating and Christmas. Planning range, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="bun-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bun-timeline-item">
                <h4 className="bun-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bun-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bun-ops-grid">
            {campaignCards.map((c) => (
              <article className="bun-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bun-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating spring garden and summer outdoor living as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bun-page">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Bunnings Marketplace growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are approved, compliant and shoppable.</p>
          </div>
          <div className="bun-steps-grid">
            {steps.map((st) => (
              <article className="bun-step-card" key={st.num}>
                <p className="bun-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bun-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bun-page">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Bunnings Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="bun-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bun-compare-row${i % 2 === 1 ? " bun-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bun-page">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Bunnings Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bun-why-grid">
            {whyUs.map((w) => (
              <article className="bun-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bun-page">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Bunnings Marketplace results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for tools, garden, outdoor living, storage, lighting and project materials in Australia and New Zealand — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="bun-case-grid">
            {cases.map((c) => (
              <article className="bun-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bun-case-sub">{c.sub}</p>
                <Image className="bun-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bun-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bun-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bun-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bun-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bun-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bun-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bun-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bun-case-btns">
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
      <section className="section bun-page">
        <div className="container">
          <div className="bun-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Bunnings Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Bunnings Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bun-page final-cta-blue bun-cta">
        <div className="container">
          <h2>Find out what your brand could do on Bunnings Marketplace</h2>
          <p className="lead">Book a Bunnings audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bun-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bunnings audit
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
