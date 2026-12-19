import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "THE ICONIC Marketplace Seller Management | Australia & NZ",
  description: "THE ICONIC marketplace seller management for approved fashion, footwear, beauty and sport brands in Australia and New Zealand: sizing, returns, content and drops.",
  alternates: { canonical: "https://dazzlecommerce.com/the-iconic-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/the-iconic-seller-management/",
    siteName: "Dazzle Commerce",
    title: "THE ICONIC Marketplace Seller Management | Australia & NZ",
    description: "THE ICONIC marketplace seller management for approved fashion, footwear, beauty and sport brands in Australia and New Zealand: sizing, returns, content and drops.",
  },
  twitter: {
    card: "summary_large_image",
    title: "THE ICONIC Marketplace Seller Management | Australia & NZ",
    description: "THE ICONIC marketplace seller management for approved fashion, footwear, beauty and sport brands in Australia and New Zealand: sizing, returns, content and drops.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any fashion label sell on THE ICONIC?",
    "a": "No. Brands are approved for fit with its Australia and New Zealand customer, content standard and service capability. We prepare the case, but acceptance and timing are THE ICONIC's decision and never guaranteed."
  },
  {
    "q": "How should we think about returns?",
    "a": "As a planned cost of fashion, not a surprise. Accurate sizing, fit notes and colour reduce avoidable returns; the margin model should still be built on kept orders."
  },
  {
    "q": "What fees should we model?",
    "a": "Category-dependent commission under your terms, plus GST handling in each market, freight, returns processing and promotional investment. We will not quote an invented single rate."
  },
  {
    "q": "Australia and New Zealand — one operation?",
    "a": "One catalogue discipline, two operations. Currency, GST, consumer law, freight and returns routing differ, and NZ needs its own margin model."
  },
  {
    "q": "Who fulfils orders?",
    "a": "That depends on your agreement — seller dispatch or platform fulfilment where available. Either way, stock accuracy and cut-off discipline decide whether the fast-delivery promise holds."
  },
  {
    "q": "What content standard is expected?",
    "a": "Fashion-first imagery, accurate colour, complete size and fabric data and titles shoppers can filter. Supplier packshots rarely survive the grid."
  },
  {
    "q": "When do drops matter most?",
    "a": "New-season and event windows concentrate demand. Content, stock and size curves need to be ready before the trend search peaks, not during it."
  },
  {
    "q": "Who owns the account and data?",
    "a": "Your brand does. We operate with granted access and document range, pricing and returns learnings for handover."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Fashion",
    "label": "Approved brands"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "Sizing",
    "label": "Fit decides returns"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Fast",
    "label": "Delivery expectation"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "AU & NZ",
    "label": "Two tax regimes"
  }
];

const heroChecks = [
  "Honest model first: THE ICONIC approves brands for its customer — label fit, content standard and service decide acceptance, never guaranteed",
  "Size, fit and fabric data treated as margin work, because bracketing and returns are built into AU/NZ fashion shopping",
  "GST, consumer law and freight planned separately for Australia and New Zealand before a drop is priced"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Unapproved-brand assumptions",
    "body": "Planning launch dates before the label and range have been accepted."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Sizing translated badly",
    "body": "US or EU sizes mapped loosely to Australian sizing, then returns spike."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Fit silence",
    "body": "No model size, garment measurements or 'runs small' honesty."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery off-standard",
    "body": "Supplier photos that fail a fashion-first grid and content review."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shallow size curves",
    "body": "Hero styles stocked deep in the wrong sizes and sold out in the right ones."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Returns unpriced",
    "body": "Margin modelled on gross orders, not kept orders after returns."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Drop timing missed",
    "body": "New season arriving after competitors have taken the trend search."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "NZ treated as a suburb",
    "body": "One price, GST treatment and delivery promise for two countries."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Discount addiction",
    "body": "Every style trained into sale, so full-price drops stop working."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Colour inaccuracy",
    "body": "Studio colour that does not match the garment at the door."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Fabric and care gaps",
    "body": "Composition and care detail missing where shoppers and compliance look."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Stock data lag",
    "body": "Sizes showing available after they have gone, in the channel that punishes it most."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "THE ICONIC Marketplace Account Management",
    "body": "Readiness, range planning and the weekly trading rhythm once you are approved and live in Australia and New Zealand.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for womenswear, menswear, footwear, sport, beauty, accessories and kids' fashion."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "THE ICONIC SEO & Discovery",
    "body": "Keyword research around brand, fit, size, colour, occasion, fabric and trend terms fashion shoppers filter by.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and sponsored visibility where eligible, modelled against kept-order net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "New-season drops, mid-season sales, Click Frenzy-style events, Black Friday, Christmas, Boxing Day and end-of-season clearance planned with stock and carrier capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in front of mobile-first fashion shoppers who expect fast delivery and easy returns.",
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
    "body": "Sell-through by line and season, plus a route across Myer, Amazon Australia, ASOS-style fashion retail and your own AU/NZ store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from brand, fit, size, colour, occasion, fabric and trend terms fashion shoppers filter by",
      "Competitor range and delivered-price analysis in your category",
      "Category, attribute and compliance mapping: Australian and New Zealand consumer law, GST in both markets, textile, care and country-of-origin labelling, cosmetics rules and accurate discount claims"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the key size, shade, edition or specification clear for mobile-first fashion shoppers who expect fast delivery and easy returns",
      "Full dimensions, materials, compatibility and safety detail where relevant",
      "Delivery speed, cut-offs and the returns window explained up front",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack, shade or edition",
      "Category placement matched to THE ICONIC architecture",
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
    "Customer service coordination within THE ICONIC response standards",
    "Operational monitoring — fast local dispatch, or platform fulfilment where your agreement provides it, with returns treated as part of the product",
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
    "Keyword research from brand, fit, size, colour, occasion, fabric and trend terms fashion shoppers filter by",
    "Title optimization with product and variant terms up front",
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
    "Bundle pricing that attaches accessories and complements"
  ],
  [
    "Campaign timing built around new-season drops, mid-season sales, Click Frenzy-style events, Black Friday, Christmas, Boxing Day and end-of-season clearance",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission or margin, tax, freight and returns",
    "Budget split across THE ICONIC and adjacent channels",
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
    "Compliance maintenance: Australian and New Zealand consumer law, GST in both markets, textile, care and country-of-origin labelling, cosmetics rules and accurate discount claims",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded teal knit with cap, sunglasses and shoes on coral",
    "title": "New-season colour stories"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Shoes, wallet, sunglasses and folded tee on a dark surface",
    "title": "Menswear flat lays"
  },
  {
    "img": "/images/aus-ind-sports.webp",
    "alt": "People training with weights in a gym",
    "title": "Sport and active"
  },
  {
    "img": "/images/sft-acquisition.webp",
    "alt": "Close-up of a running shoe on a road",
    "title": "Footwear in motion"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women looking at a phone together in a cafe",
    "title": "Mobile fashion shopping"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "Hand holding a phone showing a grid of clothing",
    "title": "Grid-first discovery"
  },
  {
    "img": "/images/sft-community.webp",
    "alt": "Group of women lifting dumbbells in a gym",
    "title": "Active communities"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Woman on a sofa in front of a camera on a tripod",
    "title": "Creator-led content"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Size, shade, dimension or edition graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "Lifestyle context for womenswear, menswear, footwear, sport, beauty, accessories and kids' fashion"
  ],
  [
    "Colour-accurate imagery across every variant",
    "New-season drops and Black Friday campaign creative",
    "Brand presentation maintained to THE ICONIC standard",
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
      "Size, shade, edition and specification clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Delivery speed, cut-offs and the returns window explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers return for",
      "New drops, size availability and brands shoppers follow",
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
      "New-season drops, mid-season sales, Click Frenzy-style events, Black Friday, Christmas, Boxing Day and end-of-season clearance planned ahead",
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
      "Net margin after commission or margin, tax, freight and returns",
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
    "body": "Keyword research, competitor range analysis, plus a margin model with commission or wholesale margin, tax, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around new-season drops, mid-season sales, Click Frenzy-style events, Black Friday, Christmas, Boxing Day and end-of-season clearance, with named owners and target metrics."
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
    "fit": "Readiness case, catalogue and compliance file: Australian and New Zealand consumer law, GST in both markets, textile, care and country-of-origin labelling, cosmetics rules and accurate discount claims."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "THE ICONIC SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for new-season drops and Black Friday."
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
    "fit": "Multi-channel strategy across THE ICONIC, Myer, Amazon Australia, ASOS-style fashion retail and your own AU/NZ store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "THE ICONIC customers arrive with a specific need in mind; we build listings for mobile-first fashion shoppers who expect fast delivery and easy returns, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "This is an approved-brand fashion decision — THE ICONIC selects labels for its AU/NZ customer, it is not an open listing site; we say so before you spend anything."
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
    "body": "New-season drops, mid-season sales, Click Frenzy-style events, Black Friday, Christmas, Boxing Day and end-of-season clearance planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission or margin, tax, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "THE ICONIC alongside Myer, Amazon Australia, ASOS-style fashion retail and your own AU/NZ store, with catalogue and pricing kept in harmony."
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
    "name": "Womenswear label",
    "sub": "THE ICONIC Marketplace — fashion",
    "img": "/images/syd-channel-store.webp",
    "alt": "Woman packing shoes beside laptops and cartons",
    "gallery": "Fit data rebuild",
    "challenge": "Strong styles with converted sizing, no garment measurements and heavy bracketing.",
    "services": "Catalogue, sizing and returns analysis.",
    "strategy": "Australian size mapping, fit notes per style and returns reasons fed back into listings.",
    "result": "More kept orders from the same traffic.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Higher",
        "label": "Kept sales"
      },
      {
        "value": "Clearer",
        "label": "Sizing"
      }
    ]
  },
  {
    "name": "Footwear brand",
    "sub": "THE ICONIC Marketplace — footwear",
    "img": "/images/mel-channel-store.webp",
    "alt": "Woman packing cartons beside a laptop in a stock room",
    "gallery": "Size-curve planning",
    "challenge": "Hero shoes sold out in core sizes while fringe sizes went to clearance.",
    "services": "Range, stock and drop planning.",
    "strategy": "Size curves by style, replenishment triggers and drop timing ahead of peak.",
    "result": "Fuller size availability when demand arrived.",
    "metrics": [
      {
        "value": "Better",
        "label": "Size availability"
      },
      {
        "value": "Higher",
        "label": "Full-price mix"
      },
      {
        "value": "Less",
        "label": "Clearance"
      }
    ]
  },
  {
    "name": "Activewear range",
    "sub": "THE ICONIC Marketplace — sport",
    "img": "/images/portfolio-fitness-gear.webp",
    "alt": "Hands gripping dumbbells in a gym",
    "gallery": "AU/NZ economics",
    "challenge": "One delivered price for both countries, with NZ returns quietly losing money.",
    "services": "Pricing, tax and fulfilment.",
    "strategy": "Separate AU and NZ margin models, honest delivery promises and returns routing.",
    "result": "NZ growth that did not subsidise itself.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Clearer",
        "label": "NZ pricing"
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
    <div className="tic-card-head">
      <span className="tic-tile tic-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tic-list-card">
      <div className="tic-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TheIconicSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tic-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">THE ICONIC Marketplace Seller Management</Pill>
              <h1>THE ICONIC Marketplace Seller Management for Fashion Brands</h1>
              <p className="lead">THE ICONIC taught Australia and New Zealand to expect fashion online to be fast, visual and returnable. Its marketplace extends that promise to approved brands, which means your label is judged on imagery, sizing accuracy, stock depth and delivery speed beside some of the best-presented fashion retail in the region. Returns are not a failure mode here; they are part of how people shop. We build the drop calendar, size curve and content so full-price sell-through survives that reality.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tic-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a THE ICONIC audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tic-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Industrial clothing store with rails of colourful fashion"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tic-hero-stats">
                {heroStats.map((s) => (
                  <div className="tic-hero-stat" key={s.label}>
                    <span className="tic-hero-stat-icon">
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
      <section className="section tic-page">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>THE ICONIC Marketplace seller challenges we solve</h2>
            <p className="lead">THE ICONIC rewards brands that fit its customers and can meet its service standards in Australia and New Zealand. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="tic-prob-grid">
            {problems.map((pr) => (
              <article className="tic-prob-card" key={pr.title}>
                <span className="tic-tile tic-tile-orange tic-tile-lg">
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
      <section className="section section-soft tic-page">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our THE ICONIC Marketplace services</h2>
            <p className="lead">Eight services covering the whole THE ICONIC Marketplace operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="tic-services-grid">
            {services.map((sv) => (
              <article className="tic-service-card" key={sv.num}>
                <p className="tic-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tic-closing">Selling elsewhere in Australia and New Zealand too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tic-page">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tic-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to THE ICONIC Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tic-page">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because THE ICONIC standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="tic-ops-grid">
            {catalogCards.map((c) => (
              <article className="tic-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tic-closing">On many ranges we review, most listings never explain delivery speed, cut-offs and the returns window. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tic-page">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>THE ICONIC search &amp; organic visibility</h2>
            <p className="lead">THE ICONIC discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tic-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tic-page">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>THE ICONIC advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on THE ICONIC Marketplace centre on campaigns, seasonal events and sponsored visibility where eligible. Timing them to the Australia and New Zealand calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tic-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tic-page">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established THE ICONIC ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="tic-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tic-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tic-bullets-card">
            <div className="tic-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tic-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tic-page tic-navy">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on THE ICONIC, delivery clarity, price and trust do much of the selling.</p>
          </div>
          <div className="tic-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tic-journey-item">
                <h4 className="tic-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tic-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tic-conv-grid">
            {conversionCards.map((c) => (
              <article className="tic-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tic-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tic-closing tic-closing-navy">A brand that only trades on campaigns quietly trains shoppers to wait. Building full-price visibility with mobile-first fashion shoppers who expect fast delivery and easy returns is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  tic-page">
        <div className="container">
          <div className="tic-head">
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
      <section className="section tic-page">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around new-season drops, mid-season sales, Click Frenzy-style events, Black Friday, Christmas, Boxing Day and end-of-season clearance. Planning range, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="tic-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tic-timeline-item">
                <h4 className="tic-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tic-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tic-ops-grid">
            {campaignCards.map((c) => (
              <article className="tic-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tic-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating new-season drops and Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tic-page">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our THE ICONIC Marketplace growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are approved, compliant and shoppable.</p>
          </div>
          <div className="tic-steps-grid">
            {steps.map((st) => (
              <article className="tic-step-card" key={st.num}>
                <p className="tic-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tic-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tic-page">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>THE ICONIC Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="tic-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tic-compare-row${i % 2 === 1 ? " tic-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tic-page">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for THE ICONIC Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tic-why-grid">
            {whyUs.map((w) => (
              <article className="tic-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tic-page">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>THE ICONIC Marketplace results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for womenswear, menswear, footwear, sport, beauty, accessories and kids' fashion in Australia and New Zealand — directional outcomes, not claimed client results and not guarantees. Full write-ups on the case studies page.</p>
          </div>
          <div className="tic-case-grid">
            {cases.map((c) => (
              <article className="tic-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tic-case-sub">{c.sub}</p>
                <Image className="tic-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tic-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tic-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tic-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tic-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tic-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tic-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tic-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tic-case-btns">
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
      <section className="section tic-page">
        <div className="container">
          <div className="tic-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>THE ICONIC Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most THE ICONIC Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tic-page final-cta-blue tic-cta">
        <div className="container">
          <h2>Find out what your brand could do on THE ICONIC Marketplace</h2>
          <p className="lead">Book a THE ICONIC audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tic-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a THE ICONIC audit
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
