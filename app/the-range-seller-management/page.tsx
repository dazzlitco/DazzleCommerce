import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "The Range Marketplace Seller Management Agency | UK Home & Garden",
  description: "The Range marketplace seller management in the UK: curated home and garden ranges, dimensions and imagery, bulky delivery, safety compliance and seasonal promotions.",
  alternates: { canonical: "https://dazzlecommerce.com/the-range-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/the-range-seller-management/",
    siteName: "Dazzle Commerce",
    title: "The Range Marketplace Seller Management Agency | UK Home & Garden",
    description: "The Range marketplace seller management in the UK: curated home and garden ranges, dimensions and imagery, bulky delivery, safety compliance and seasonal promotions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Range Marketplace Seller Management Agency | UK Home & Garden",
    description: "The Range marketplace seller management in the UK: curated home and garden ranges, dimensions and imagery, bulky delivery, safety compliance and seasonal promotions.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is The Range marketplace open to all sellers?",
    "a": "No. It is curated around The Range's home, garden and leisure customer. Range fit, quality, compliance, price and service capability are assessed. We build the application properly, but acceptance and timing are The Range's decision and never guaranteed."
  },
  {
    "q": "Which categories fit best?",
    "a": "Ranges that extend furniture, garden, décor, lighting, storage, DIY, pets and seasonal living without merely copying the core offer — and that can be delivered and supported properly in the UK."
  },
  {
    "q": "What compliance should we prepare?",
    "a": "Depending on product: UK general product safety, furniture and furnishings fire-safety labelling, electrical standards, chemical and garden labelling, materials claims, VAT and UK consumer law. Evidence first, listing second."
  },
  {
    "q": "Who handles bulky delivery?",
    "a": "Work to your agreement, and assume large items need a real plan: two-person or palletised carriers, access checks, lead times, packaging and a damage process. This is where home-category ratings are won."
  },
  {
    "q": "How do marketplace fees work?",
    "a": "Generally category-dependent commission under your commercial terms, plus freight, returns, damage and promotional investment. On bulky lines delivery often matters more than commission, so we model delivered net margin."
  },
  {
    "q": "What makes furniture convert online?",
    "a": "Exact and boxed dimensions, materials, colour honesty, assembly, warranty, delivery scope and imagery with scale. Shoppers abandon listings that leave the doorway question unanswered."
  },
  {
    "q": "Who owns the account and data?",
    "a": "Your business — seller relationship, catalogue, ratings and history. We operate with granted access and document the operation."
  },
  {
    "q": "Can you run The Range beside Amazon UK?",
    "a": "Yes, from one governed catalogue adapted per channel, with delivered pricing and promotions kept consistent enough not to undermine either."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-couch",
    "value": "Home & garden",
    "label": "Whole-home shoppers"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Selected sellers only"
  },
  {
    "icon": "fa-solid fa-ruler-combined",
    "value": "Measured",
    "label": "Dimensions before adjectives"
  },
  {
    "icon": "fa-solid fa-truck-ramp-box",
    "value": "Bulky-ready",
    "label": "Delivery planned first"
  }
];

const heroChecks = [
  "Honest model first: The Range curates its marketplace around its home and garden customer — range fit and service decide acceptance, never an agency promise",
  "Every listing answers the tape-measure questions: overall, internal and boxed dimensions, materials, assembly and what is in the box",
  "Bulky freight, access, damage and returns costed by product before a delivered price is advertised"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No gap in the range",
    "body": "Lines that duplicate The Range's own home and garden offer instead of extending it."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Dimensions left to guesswork",
    "body": "Sofas, wardrobes and garden sets with no boxed size or doorway guidance."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Colour that lies",
    "body": "Studio lighting that turns oak orange and grey blue, then returns follow."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Assembly silence",
    "body": "No time, tools, people-needed or fixings detail on flat-pack furniture."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Bulky delivery underpriced",
    "body": "National two-person delivery promised on parcel-network economics."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Kerbside sold as room-of-choice",
    "body": "Delivery language customers read as placement and packaging removal."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Damage with no playbook",
    "body": "No photo, parts or replacement route for items too large to post back."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Fire and safety gaps",
    "body": "Upholstery and electrical evidence missing when compliance asks."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Garden stock in August",
    "body": "Outdoor ranges landing after the British summer has done its worst."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Scale-free imagery",
    "body": "Furniture photographed with no person, room or measurement reference."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Matching pieces unlinked",
    "body": "Tables, chairs, cushions and covers never merchandised as a set."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Christmas treated as normal",
    "body": "Seasonal décor planned without peak stock, content or carrier capacity."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "The Range Account Management",
    "body": "Readiness, range planning and the weekly trading rhythm once you are approved and live in the United Kingdom.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for furniture, garden, home décor, lighting, storage, DIY, pets and seasonal living."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "The Range SEO & Discovery",
    "body": "Research built on room, material, colour, dimension, style and garden-project terms.",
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
    "body": "Spring garden, summer outdoor living, autumn home refresh, Halloween and Christmas planned with stock and capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery that survives comparison in front of UK home and garden shoppers furnishing on a budget.",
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
    "body": "Sell-through by line and season, plus a route across Amazon UK, eBay UK, other UK home retailers and your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from room, material, colour, dimension, style and garden-project terms",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance mapping: UK product safety, furniture fire-safety labelling where relevant, electrical standards, timber and materials claims, VAT and UK consumer law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key size or specification clear for UK home and garden shoppers furnishing on a budget",
      "Full dimensions, materials, compatibility and safety detail where relevant",
      "Bulky delivery scope, lead time, access requirements and damage process explained up front",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack or finish",
      "Category placement matched to The Range architecture",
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
    "Customer service coordination within The Range response standards",
    "Operational monitoring — bulky two-person and palletised delivery, room-of-choice expectations and damage returns with clear service levels",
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
    "Keyword research from room, material, colour, dimension, style and garden-project terms",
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
    "Campaign timing built around spring garden, summer outdoor living, autumn home refresh, Halloween and Christmas",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission, tax, freight and returns",
    "Budget split across The Range and adjacent channels",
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
    "Compliance maintenance: UK product safety, furniture fire-safety labelling where relevant, electrical standards, timber and materials claims, VAT and UK consumer law",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Curved white seating and a low table in a minimalist living space",
    "title": "Room settings"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "A moody living room with sofas, timber panelling and framed art",
    "title": "Style & décor"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Material swatches in teal, red, stone and fabric textures",
    "title": "Materials & finishes"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Brightly coloured fabric swatches fanned out in a row",
    "title": "Colour accuracy"
  },
  {
    "img": "/images/fur-insight-retention.webp",
    "alt": "An orange sofa against tropical-leaf wall panels",
    "title": "Seasonal living"
  },
  {
    "img": "/images/fur-insight-seo.webp",
    "alt": "A warmly lit living room at dusk with city views",
    "title": "Lighting & ambience"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Boxed furniture being unloaded from a delivery truck on a street",
    "title": "Bulky delivery"
  },
  {
    "img": "/images/uk-journey-discover.webp",
    "alt": "A woman at home browsing a product on her phone",
    "title": "Mobile room planning"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and size graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "Lifestyle context for furniture, garden, home décor, lighting, storage, DIY, pets and seasonal living"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Spring garden and Christmas campaign creative",
    "Brand presentation maintained to The Range standard",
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
      "Bulky delivery scope, lead time, access requirements and damage process explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers return for",
      "Cushions, covers, fixings, bulbs, care products and matching pieces",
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
      "Spring garden, summer outdoor living, autumn home refresh, Halloween and Christmas planned ahead",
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
    "body": "A twelve-month plan around spring garden, summer outdoor living, autumn home refresh, Halloween and Christmas, with named owners and target metrics."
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
    "fit": "Readiness case, catalogue and compliance file: UK product safety, furniture fire-safety labelling where relevant, electrical standards, timber and materials claims, VAT and UK consumer law."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "The Range SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for spring garden and Christmas."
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
    "fit": "Multi-channel strategy across The Range, Amazon UK, eBay UK, other UK home retailers and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "The Range customers arrive with a specific need; we build listings for UK home and garden shoppers furnishing on a budget, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Approval, local structure and standards are real gates on The Range; we say so before you spend anything."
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
    "body": "Spring garden, summer outdoor living, autumn home refresh, Halloween and Christmas planned well ahead rather than reactively."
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
    "body": "The Range alongside Amazon UK, eBay UK, other UK home retailers and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Garden furniture brand",
    "sub": "The Range — garden",
    "img": "/images/uk-hero.webp",
    "alt": "Workers walking a tall warehouse aisle stacked with cartons and pallets",
    "gallery": "Spring range rebuild",
    "challenge": "Attractive sets with no boxed dimensions, cushion detail or delivery scope, stocked too late.",
    "services": "Catalogue, imagery and seasonal planning.",
    "strategy": "Measurement graphics, materials and care clarity, and stock committed before spring.",
    "result": "Fewer pre-purchase questions and stronger in-season sell-through.",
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
        "label": "Spring readiness"
      }
    ]
  },
  {
    "name": "Home décor seller",
    "sub": "The Range — décor",
    "img": "/images/uk-market.webp",
    "alt": "An aerial view of London and the Thames under dramatic cloud",
    "gallery": "Colour and set merchandising",
    "challenge": "Single items, drifting colour and no links between matching pieces.",
    "services": "Product data, creative and promotions.",
    "strategy": "Colour-accurate imagery, room sets and accessories attached to hero lines.",
    "result": "Larger baskets and fewer colour complaints.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Fewer",
        "label": "Colour returns"
      },
      {
        "value": "Higher",
        "label": "Attachment"
      }
    ]
  },
  {
    "name": "Flat-pack storage range",
    "sub": "The Range — storage",
    "img": "/images/uk-land-delivery.webp",
    "alt": "A yellow delivery van on a city street at golden hour",
    "gallery": "Delivery and assembly reset",
    "challenge": "Free national delivery and vague assembly detail quietly losing money and ratings.",
    "services": "Pricing, fulfilment and content.",
    "strategy": "Delivered-cost pricing by size, honest lead times and assembly guidance on every line.",
    "result": "Profitable large-item orders instead of volume at a loss.",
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
              <Pill icon="fa-solid fa-store">The Range Seller Management</Pill>
              <h1>The Range Marketplace Seller Management for Home & Garden Brands</h1>
              <p className="lead">The Range sells the whole home — furniture, garden, décor, lighting and seasonal living — to UK shoppers who want the look without the department-store price, and its marketplace extends that range through selected third-party sellers. Home and garden online is won or lost on measurements, colour honesty and what happens when a sofa or garden set meets a narrow hallway. We build listings and delivery promises that survive that reality.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row trg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Range marketplace audit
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
            <h2>The Range seller challenges we solve</h2>
            <p className="lead">The Range rewards brands that fit its customers and can meet its service standards in the United Kingdom. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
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
            <h2>Our The Range services</h2>
            <p className="lead">Eight services covering the whole The Range operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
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
          <p className="trg-closing">Selling elsewhere in the United Kingdom too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="trg-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to The Range.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because The Range standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="trg-ops-grid">
            {catalogCards.map((c) => (
              <article className="trg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="trg-closing">On many ranges we review, most listings never explain bulky delivery scope, lead time, access requirements and damage process. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>The Range search &amp; organic visibility</h2>
            <p className="lead">The Range discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="trg-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>The Range advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on The Range centre on campaigns, seasonal events and sponsored visibility where eligible. Timing them to the the United Kingdom calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="trg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established The Range ranges. Eight asset types below, in the order they usually matter.</p>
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
          <p className="trg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section trg-page trg-navy">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on The Range, delivery clarity, price and trust do much of the selling.</p>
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
          <p className="trg-closing trg-closing-navy">A brand that only trades on campaigns quietly trains shoppers to wait. Building full-price visibility with UK home and garden shoppers furnishing on a budget is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  trg-page">
        <div className="container">
          <div className="trg-head">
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
      <section className="section trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around spring garden, summer outdoor living, autumn home refresh, Halloween and Christmas. Planning range, stock and carrier capacity around them decides a large share of the year.</p>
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
          <p className="trg-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating spring garden and Christmas as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our The Range growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are approved, compliant and shoppable.</p>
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
          <p className="trg-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section trg-page">
        <div className="container">
          <div className="trg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>The Range services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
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
            <h2>Why choose us for The Range</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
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
            <h2>The Range results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for furniture, garden, home décor, lighting, storage, DIY, pets and seasonal living in the United Kingdom — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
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
            <h2>The Range FAQs</h2>
            <p className="lead">Eight questions that come up in most The Range conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section trg-page final-cta-blue trg-cta">
        <div className="container">
          <h2>Find out what your brand could do on The Range</h2>
          <p className="lead">Book a Range marketplace audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row trg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Range marketplace audit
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
