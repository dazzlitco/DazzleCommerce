import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Mountain Warehouse Seller Management Agency | Outdoor Partner Ranges",
  description: "Mountain Warehouse seller and partner-range management: curated outdoor fit, sizing and technical data, seasonality, returns discipline and peak promotions.",
  alternates: { canonical: "https://dazzlecommerce.com/mountain-warehouse-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/mountain-warehouse-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Mountain Warehouse Seller Management Agency | Outdoor Partner Ranges",
    description: "Mountain Warehouse seller and partner-range management: curated outdoor fit, sizing and technical data, seasonality, returns discipline and peak promotions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mountain Warehouse Seller Management Agency | Outdoor Partner Ranges",
    description: "Mountain Warehouse seller and partner-range management: curated outdoor fit, sizing and technical data, seasonality, returns discipline and peak promotions.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any brand sell on Mountain Warehouse?",
    "a": "Do not assume so. Partner and marketplace routes are curated and can change by category and market. We verify the current programme, assess fit honestly and prepare the case — acceptance is Mountain Warehouse's decision and never guaranteed."
  },
  {
    "q": "What kind of range fits?",
    "a": "Accessible outdoor kit for families and everyday walkers, campers and skiers: credible quality, clear value and categories that extend rather than duplicate the core range."
  },
  {
    "q": "How technical should listings be?",
    "a": "Usefully technical. Waterproof and insulation detail, weight, pack size, materials, care and the conditions the product suits — translated into what a first-time buyer should choose."
  },
  {
    "q": "Why do sizing and returns dominate the plan?",
    "a": "Outdoor apparel and footwear return on fit. Body measurements, fit notes, between-sizes advice and an exchange-friendly process protect both margin and ratings."
  },
  {
    "q": "How do commercial terms generally work?",
    "a": "Expect terms set by the programme — commonly commission or wholesale-style economics depending on route — plus freight, returns and promotional investment. We model net margin after returns, not before."
  },
  {
    "q": "How seasonal is the calendar?",
    "a": "Very. Walking, camping, back to school, waterproofs, ski and Christmas each need stock, content and capacity committed well ahead, with weather contingency."
  },
  {
    "q": "Who owns the catalogue and relationship?",
    "a": "Your business does. We work with granted access, document decisions and keep data portable."
  },
  {
    "q": "Can you run other outdoor channels too?",
    "a": "Yes — one governed product-data set adapted for Amazon, eBay, outdoor retail and your own store, with pricing that respects partner commitments."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-mountain",
    "value": "Outdoor",
    "label": "Walking, camping, ski"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Partner fit, not open listing"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "Fit-led",
    "label": "Sizing done properly"
  },
  {
    "icon": "fa-solid fa-cloud-rain",
    "value": "Seasonal",
    "label": "Weather sets the calendar"
  }
];

const heroChecks = [
  "Honest model first: routes in are curated partner or marketplace arrangements that change over time — we verify the current programme and never guarantee acceptance",
  "Technical claims a customer can use: waterproof and insulation detail, weight, pack size and the conditions kit is actually for",
  "Sizing, fit and returns treated as margin work, because outdoor apparel lives or dies on them"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Assuming an open marketplace",
    "body": "Planning a launch before checking what partner route actually exists for your category."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Premium price, value shopper",
    "body": "A range priced for specialists in front of families buying their first kit."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Waterproof claims without detail",
    "body": "'Waterproof' with no rating, seams, care or limits explained."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Size guides copied from a feed",
    "body": "No body measurements, fit notes or between-sizes advice."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Boots with no fit story",
    "body": "Footwear sold without width, use, break-in or sock guidance."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Season missed by weeks",
    "body": "Camping stock in late summer, ski kit after the school holidays."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Weather ignored",
    "body": "One range plan for a wet spring and a heatwave alike."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as failure",
    "body": "No size-exchange thinking, so fit returns become lost sales."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Imagery in a studio void",
    "body": "Kit never shown on a hill, in rain or packed down."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Kids' ranges as small adults",
    "body": "No age, height, growth-room or school-trip guidance."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Care never explained",
    "body": "Waterproofs washed wrong, then blamed on the product."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Socks, base layers and care products missing from the basket."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Mountain Warehouse Account Management",
    "body": "Readiness, range planning and the weekly trading rhythm once you are approved and live in the United Kingdom and its international markets.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for outdoor clothing, footwear, waterproofs, camping, ski, cycling and travel kit."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Mountain Warehouse SEO & Discovery",
    "body": "Research built on activity, weather, waterproof rating, insulation, size and fit terms.",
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
    "body": "Spring walking, summer camping, back to school, autumn waterproofs, ski season and Christmas planned with stock and capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery that survives comparison in front of families and everyday outdoor customers.",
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
    "body": "Sell-through by line and season, plus a route across Amazon, eBay, other outdoor retail and your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from activity, weather, waterproof rating, insulation, size and fit terms",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance mapping: UK and destination-market product safety, fibre-content and care labelling, flammability and chemical rules where relevant, VAT or local taxes and consumer law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key size or specification clear for families and everyday outdoor customers",
      "Full dimensions, materials, compatibility and safety detail where relevant",
      "Sizing, fit guidance, delivery and returns explained up front",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack or finish",
      "Category placement matched to Mountain Warehouse architecture",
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
    "Pricing and competitor monitoring across the United Kingdom and its international markets"
  ],
  [
    "Customer service coordination within Mountain Warehouse response standards",
    "Operational monitoring — size-led fulfilment, peak-season capacity and a returns process built for fit with clear service levels",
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
    "Keyword research from activity, weather, waterproof rating, insulation, size and fit terms",
    "Title optimization with product and size terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in the United Kingdom and its international markets, delivery included",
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
    "Campaign timing built around spring walking, summer camping, back to school, autumn waterproofs, ski season and Christmas",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission, tax, freight and returns",
    "Budget split across Mountain Warehouse and adjacent channels",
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
    "Pricing monitoring across UK and international competitors"
  ],
  [
    "Compliance maintenance: UK and destination-market product safety, fibre-content and care labelling, flammability and chemical rules where relevant, VAT or local taxes and consumer law",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt with wallet, glasses and accessories laid out flat",
    "title": "Layering & accessories"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "A folded top, cap, sunglasses and shoes on a coral background",
    "title": "Kit combinations"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing stacked neatly inside an open cardboard box",
    "title": "Returns & exchanges"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Shoes, folded clothing and accessories on a dark background",
    "title": "Footwear & fit"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a clothing shopping grid",
    "title": "Mobile sizing tools"
  },
  {
    "img": "/images/can-ind-sports.webp",
    "alt": "Athletes training with resistance bands in a dark gym",
    "title": "Active use"
  },
  {
    "img": "/images/usa-ind-sports.webp",
    "alt": "A group fitness class working with resistance bands",
    "title": "Everyday activity"
  },
  {
    "img": "/images/uk-journey-research.webp",
    "alt": "A woman researching a purchase on a laptop at home",
    "title": "Trip planning"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and size graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "Lifestyle context for outdoor clothing, footwear, waterproofs, camping, ski, cycling and travel kit"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Summer camping and ski season campaign creative",
    "Brand presentation maintained to Mountain Warehouse standard",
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
      "Price against comparable ranges in the United Kingdom and its international markets, delivery included",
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
      "Sizing, fit guidance, delivery and returns explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers return for",
      "Socks, base layers, waterproofing care, bags and the next trip's kit",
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
    "title": "UK & International Retail Calendar",
    "items": [
      "Spring walking, summer camping, back to school, autumn waterproofs, ski season and Christmas planned ahead",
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
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns in the United Kingdom and its international markets. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor range analysis, plus a margin model with commission, tax, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around spring walking, summer camping, back to school, autumn waterproofs, ski season and Christmas, with named owners and target metrics."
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
    "fit": "Readiness case, catalogue and compliance file: UK and destination-market product safety, fibre-content and care labelling, flammability and chemical rules where relevant, VAT or local taxes and consumer law."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Mountain Warehouse SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for summer camping and ski season."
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
    "goal": "Expand across the United Kingdom and its international markets",
    "fit": "Multi-channel strategy across Mountain Warehouse, Amazon, eBay, other outdoor retail and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "Mountain Warehouse customers arrive with a specific need; we build listings for families and everyday outdoor customers, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Approval, local structure and standards are real gates on Mountain Warehouse; we say so before you spend anything."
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
    "body": "Spring walking, summer camping, back to school, autumn waterproofs, ski season and Christmas planned well ahead rather than reactively."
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
    "body": "Mountain Warehouse alongside Amazon, eBay, other outdoor retail and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Family waterproof brand",
    "sub": "Mountain Warehouse — waterproofs",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A creator smiling beside a camera on a tripod in a living room",
    "gallery": "Claims and sizing rebuild",
    "challenge": "Strong jackets sold on adjectives, with generic size charts and high fit returns.",
    "services": "Catalogue, imagery and returns analysis.",
    "strategy": "Ratings, conditions and care explained plainly, with body-measurement sizing.",
    "result": "Fewer fit returns and more confident first purchases.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Clearer",
        "label": "Technical claims"
      }
    ]
  },
  {
    "name": "Camping accessories seller",
    "sub": "Mountain Warehouse — camping",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women looking at a phone and payment card over coffee",
    "gallery": "Season and basket reset",
    "challenge": "Useful kit arriving late and sold one item at a time.",
    "services": "Seasonal planning and merchandising.",
    "strategy": "Trip-based sets, pack-size detail and stock committed before summer.",
    "result": "Larger baskets in the weeks that matter.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Earlier",
        "label": "Season readiness"
      },
      {
        "value": "Higher",
        "label": "Attachment"
      }
    ]
  },
  {
    "name": "Kids' outdoor range",
    "sub": "Mountain Warehouse — kids",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails and mannequins in an industrial-style store",
    "gallery": "Age and growth guidance",
    "challenge": "Parents guessing between sizes, then returning both.",
    "services": "Product data, content and promotions.",
    "strategy": "Height-based sizing, school-trip checklists and honest growth-room advice.",
    "result": "Fewer double orders and steadier ratings.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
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
    <div className="mtw-card-head">
      <span className="mtw-tile mtw-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mtw-list-card">
      <div className="mtw-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MountainWarehouseSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mtw-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Mountain Warehouse Seller Management</Pill>
              <h1>Mountain Warehouse Seller Management for Outdoor Brands</h1>
              <p className="lead">Mountain Warehouse built its name on making the outdoors affordable for families — waterproofs, walking boots, camping and ski kit at prices that invite a first trip rather than a second mortgage. Any partner or marketplace range has to respect that promise: curated fit, honest technical claims, sizing people can trust and stock that arrives before the weather does. We check the current route in, then build the catalogue around activity, fit and season.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mtw-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mountain Warehouse audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mtw-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-sports.webp"
                  alt="A group training with resistance bands under coloured gym lighting"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mtw-hero-stats">
                {heroStats.map((s) => (
                  <div className="mtw-hero-stat" key={s.label}>
                    <span className="mtw-hero-stat-icon">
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
      <section className="section mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Mountain Warehouse seller challenges we solve</h2>
            <p className="lead">Mountain Warehouse rewards brands that fit its customers and can meet its service standards in the United Kingdom and its international markets. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="mtw-prob-grid">
            {problems.map((pr) => (
              <article className="mtw-prob-card" key={pr.title}>
                <span className="mtw-tile mtw-tile-orange mtw-tile-lg">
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
      <section className="section section-soft mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Mountain Warehouse services</h2>
            <p className="lead">Eight services covering the whole Mountain Warehouse operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mtw-services-grid">
            {services.map((sv) => (
              <article className="mtw-service-card" key={sv.num}>
                <p className="mtw-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mtw-closing">Selling elsewhere in the United Kingdom and its international markets too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mtw-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Mountain Warehouse.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Mountain Warehouse standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="mtw-ops-grid">
            {catalogCards.map((c) => (
              <article className="mtw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mtw-closing">On many ranges we review, most listings never explain sizing, fit guidance, delivery and returns. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Mountain Warehouse search &amp; organic visibility</h2>
            <p className="lead">Mountain Warehouse discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mtw-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Mountain Warehouse advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Mountain Warehouse centre on campaigns, seasonal events and sponsored visibility where eligible. Timing them to the the United Kingdom and its international markets calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mtw-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established Mountain Warehouse ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mtw-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mtw-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mtw-bullets-card">
            <div className="mtw-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mtw-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mtw-page mtw-navy">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Mountain Warehouse, delivery clarity, price and trust do much of the selling.</p>
          </div>
          <div className="mtw-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mtw-journey-item">
                <h4 className="mtw-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mtw-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mtw-conv-grid">
            {conversionCards.map((c) => (
              <article className="mtw-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mtw-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mtw-closing mtw-closing-navy">A brand that only trades on campaigns quietly trains shoppers to wait. Building full-price visibility with families and everyday outdoor customers is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mtw-page">
        <div className="container">
          <div className="mtw-head">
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
      <section className="section mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around spring walking, summer camping, back to school, autumn waterproofs, ski season and Christmas. Planning range, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="mtw-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mtw-timeline-item">
                <h4 className="mtw-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mtw-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mtw-ops-grid">
            {campaignCards.map((c) => (
              <article className="mtw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mtw-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating summer camping and ski season as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Mountain Warehouse growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are approved, compliant and shoppable.</p>
          </div>
          <div className="mtw-steps-grid">
            {steps.map((st) => (
              <article className="mtw-step-card" key={st.num}>
                <p className="mtw-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mtw-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Mountain Warehouse services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="mtw-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mtw-compare-row${i % 2 === 1 ? " mtw-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Mountain Warehouse</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mtw-why-grid">
            {whyUs.map((w) => (
              <article className="mtw-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Mountain Warehouse results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for outdoor clothing, footwear, waterproofs, camping, ski, cycling and travel kit in the United Kingdom and its international markets — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="mtw-case-grid">
            {cases.map((c) => (
              <article className="mtw-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mtw-case-sub">{c.sub}</p>
                <Image className="mtw-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mtw-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mtw-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mtw-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mtw-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mtw-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mtw-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mtw-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mtw-case-btns">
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
      <section className="section mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Mountain Warehouse FAQs</h2>
            <p className="lead">Eight questions that come up in most Mountain Warehouse conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mtw-page final-cta-blue mtw-cta">
        <div className="container">
          <h2>Find out what your brand could do on Mountain Warehouse</h2>
          <p className="lead">Book a Mountain Warehouse audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mtw-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mountain Warehouse audit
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
