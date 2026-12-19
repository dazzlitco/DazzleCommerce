import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Mighty Ape Seller Management Agency | New Zealand",
  description: "Mighty Ape seller management in New Zealand: curated retailer-first range cases, games, toys, tech and books catalogue, GST, local fulfilment and launches.",
  alternates: { canonical: "https://dazzlecommerce.com/mighty-ape-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/mighty-ape-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Mighty Ape Seller Management Agency | New Zealand",
    description: "Mighty Ape seller management in New Zealand: curated retailer-first range cases, games, toys, tech and books catalogue, GST, local fulfilment and launches.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mighty Ape Seller Management Agency | New Zealand",
    description: "Mighty Ape seller management in New Zealand: curated retailer-first range cases, games, toys, tech and books catalogue, GST, local fulfilment and launches.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Mighty Ape an open marketplace?",
    "a": "No — treat it as a curated New Zealand retailer first. The route for a third-party range varies by category and must be verified before planning. Acceptance is Mighty Ape's decision and never guaranteed."
  },
  {
    "q": "What should we verify before spending anything?",
    "a": "Whether your category is bought, ranged through a seller programme or partnered; who holds stock; who dispatches; and what margin, returns and launch obligations apply. That is step one of our audit."
  },
  {
    "q": "What fees or margin should we model?",
    "a": "It depends on the commercial route — wholesale margin or category-dependent commission — plus GST, NZ freight, returns and promotional investment. We model your actual terms, not an invented rate."
  },
  {
    "q": "What compliance matters in New Zealand?",
    "a": "The Consumer Guarantees and Fair Trading Acts, GST, toy safety and age grading, classification for restricted games and media, electrical standards and clear disclosure for parallel imports."
  },
  {
    "q": "How important are launch dates?",
    "a": "They are the reputation. Pre-orders should only be taken against confirmed stock, with dispatch and rural delivery expectations set honestly."
  },
  {
    "q": "Can Australian stock serve New Zealand?",
    "a": "Sometimes, but fans choose Mighty Ape for fast local dispatch. Cross-Tasman freight, GST and returns usually argue for NZ-held stock on hero lines."
  },
  {
    "q": "What makes a listing convert here?",
    "a": "Exact title, platform, edition, region, age range, compatibility and condition — fans search precisely and return near-enough products."
  },
  {
    "q": "Who owns the catalogue and relationship?",
    "a": "Your business does. We work with granted access or alongside your supply relationship and document everything."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gamepad",
    "value": "Fans",
    "label": "Exact-title search"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "Retailer-first",
    "label": "Terms verified first"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Fast NZ",
    "label": "Dispatch reputation"
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "value": "Launches",
    "label": "Dates are promises"
  }
];

const heroChecks = [
  "Honest model first: Mighty Ape is a curated New Zealand retailer — we verify the seller or supply route for your category before building anything, and acceptance is never guaranteed",
  "Catalogue built for fans: platform, edition, region, age range, compatibility and classification exact, because near-enough listings get returned",
  "GST, NZ consumer guarantees, toy safety and launch-day fulfilment planned before pre-orders are taken"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Assumed marketplace access",
    "body": "A launch plan built before anyone verified how your category is ranged."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Edition confusion",
    "body": "Standard, deluxe and collector editions titled so fans cannot tell them apart."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Platform and region errors",
    "body": "Console, format or region detail missing on games and media."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Launch-date promises broken",
    "body": "Pre-orders taken against stock that was never confirmed."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Toy safety gaps",
    "body": "Age grading and safety evidence missing for kids' products."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Classification overlooked",
    "body": "Age-restricted games or media listed without the right controls."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Parallel imports undisclosed",
    "body": "Imported stock sold without clear origin, warranty or plug detail."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Collectible condition silence",
    "body": "Packaging condition unaddressed for buyers who care most."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Rural delivery vague",
    "body": "Auckland dispatch speed promised as if it were the whole country."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Christmas stock late",
    "body": "Gift lines arriving after NZ courier cut-offs have done their damage."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Compatibility guessing",
    "body": "Accessories listed without the models and platforms they suit."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Australia-first pricing",
    "body": "AUD logic, GST and freight stretched over a New Zealand customer."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Mighty Ape Account Management",
    "body": "Readiness, range planning and the weekly trading rhythm once you are approved and live in New Zealand.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for video games, toys and collectibles, books, movies, tech and accessories, home, pet and gifts."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Mighty Ape SEO & Discovery",
    "body": "Keyword research around title, platform, edition, age range, compatibility and collectible terms fans search exactly.",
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
    "body": "Game and collectible launch dates, school holidays, Father's Day, Black Friday, Christmas and Boxing Day planned with stock and carrier capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in front of New Zealand fans and families buying games, toys, tech and gifts.",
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
    "body": "Sell-through by line and season, plus a route across Amazon Australia shipping to NZ, Trade Me, The Warehouse-style retail and your own NZ store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from title, platform, edition, age range, compatibility and collectible terms fans search exactly",
      "Competitor range and delivered-price analysis in your category",
      "Category, attribute and compliance mapping: New Zealand Consumer Guarantees and Fair Trading Acts, GST, product safety for toys, classification and age restrictions where relevant, electrical standards and parallel-import disclosure"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the key size, shade, edition or specification clear for New Zealand fans and families buying games, toys, tech and gifts",
      "Full dimensions, materials, compatibility and safety detail where relevant",
      "Dispatch speed, pre-order dates and rural delivery explained up front",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack, shade or edition",
      "Category placement matched to Mighty Ape architecture",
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
    "Pricing and competitor monitoring across New Zealand"
  ],
  [
    "Customer service coordination within Mighty Ape response standards",
    "Operational monitoring — fast New Zealand dispatch, with launch-day and pre-order promises kept exactly",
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
    "Keyword research from title, platform, edition, age range, compatibility and collectible terms fans search exactly",
    "Title optimization with product and variant terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in New Zealand, delivery included",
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
    "Campaign timing built around game and collectible launch dates, school holidays, Father's Day, Black Friday, Christmas and Boxing Day",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission or margin, tax, freight and returns",
    "Budget split across Mighty Ape and adjacent channels",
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
    "Pricing monitoring across New Zealand competitors"
  ],
  [
    "Compliance maintenance: New Zealand Consumer Guarantees and Fair Trading Acts, GST, product safety for toys, classification and age restrictions where relevant, electrical standards and parallel-import disclosure",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/portfolio-vac-vacuums.webp",
    "alt": "Black over-ear headphones against a yellow background",
    "title": "Audio and gaming gear"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Timber shelves displaying headphones and small tech",
    "title": "Tech range presentation"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "Phone, mouse and stylus on a desk beside a keyboard",
    "title": "Specification detail"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Organiser case with cables, chargers and a mouse",
    "title": "Accessories and cables"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Headphones, laptop, phone and watch on a desk",
    "title": "Everyday tech"
  },
  {
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones displayed on timber shelving in a store",
    "title": "Retail-grade display"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Store shelves stacked with boxed electronics",
    "title": "Stock depth and range"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "Hands shaping clay on a pottery wheel",
    "title": "Hobbies and crafts"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Size, shade, dimension or edition graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "Lifestyle context for video games, toys and collectibles, books, movies, tech and accessories, home, pet and gifts"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Launch dates and Christmas campaign creative",
    "Brand presentation maintained to Mighty Ape standard",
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
      "Price against comparable ranges in New Zealand, delivery included",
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
      "Dispatch speed, pre-order dates and rural delivery explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers return for",
      "Sequels, expansions, collectible waves and gift occasions",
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
    "title": "New Zealand Retail Calendar",
    "items": [
      "Game and collectible launch dates, school holidays, Father's Day, Black Friday, Christmas and Boxing Day planned ahead",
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
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns in New Zealand. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor range analysis, plus a margin model with commission or wholesale margin, tax, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around game and collectible launch dates, school holidays, Father's Day, Black Friday, Christmas and Boxing Day, with named owners and target metrics."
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
    "fit": "Readiness case, catalogue and compliance file: New Zealand Consumer Guarantees and Fair Trading Acts, GST, product safety for toys, classification and age restrictions where relevant, electrical standards and parallel-import disclosure."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Mighty Ape SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for launch dates and Christmas."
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
    "goal": "Expand across New Zealand",
    "fit": "Multi-channel strategy across Mighty Ape, Amazon Australia shipping to NZ, Trade Me, The Warehouse-style retail and your own NZ store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "Mighty Ape customers arrive with a specific need in mind; we build listings for New Zealand fans and families buying games, toys, tech and gifts, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "This is a curated, retailer-first range decision — Mighty Ape is first a New Zealand retailer, so seller or supply terms must be verified for your category before any launch plan; we say so before you spend anything."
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
    "body": "Game and collectible launch dates, school holidays, Father's Day, Black Friday, Christmas and Boxing Day planned well ahead rather than reactively."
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
    "body": "Mighty Ape alongside Amazon Australia shipping to NZ, Trade Me, The Warehouse-style retail and your own NZ store, with catalogue and pricing kept in harmony."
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
    "name": "Games accessories brand",
    "sub": "Mighty Ape — gaming",
    "img": "/images/elc-acquisition.webp",
    "alt": "Shopper browsing glass counters in an electronics store",
    "gallery": "Compatibility data",
    "challenge": "Controllers and accessories listed without platform or model compatibility.",
    "services": "Catalogue and creative.",
    "strategy": "Exact compatibility tables, edition clarity and launch-window stock planning.",
    "result": "Fewer wrong-platform returns.",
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
        "value": "Clearer",
        "label": "Compatibility"
      }
    ]
  },
  {
    "name": "Toys and collectibles seller",
    "sub": "Mighty Ape — toys",
    "img": "/images/aus-hero.webp",
    "alt": "Person packing cartons beside a laptop",
    "gallery": "Christmas readiness",
    "challenge": "Gift lines stocked on Australian timing, missing NZ courier reality.",
    "services": "Range, stock and fulfilment.",
    "strategy": "Age-graded catalogue, gift heroes and stock committed ahead of December cut-offs.",
    "result": "Peak demand met without broken promises.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Peak readiness"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      },
      {
        "value": "Higher",
        "label": "Basket size"
      }
    ]
  },
  {
    "name": "Tech range",
    "sub": "Mighty Ape — tech",
    "img": "/images/syd-delivery-experience.webp",
    "alt": "Cardboard parcel on a doorstep in front of a grey door",
    "gallery": "NZ economics",
    "challenge": "Imported tech priced off AUD logic with warranty and plug detail buried.",
    "services": "Pricing, compliance and service.",
    "strategy": "NZD margin model, clear warranty and origin disclosure, honest rural lead times.",
    "result": "Trust kept and margin understood.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Clearer",
        "label": "Warranty"
      },
      {
        "value": "Fewer",
        "label": "Complaints"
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
    <div className="mga-card-head">
      <span className="mga-tile mga-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mga-list-card">
      <div className="mga-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MightyApeSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mga-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Mighty Ape Seller Management</Pill>
              <h1>Mighty Ape Seller Management for New Zealand Brands</h1>
              <p className="lead">Mighty Ape earned New Zealand's loyalty the hard way: games, toys, books, movies and tech, dispatched fast from New Zealand, with launch dates honoured and service that fans actually praise. It is a retailer first, not an open marketplace, so how a third-party range gets listed — supply, marketplace or partnership terms — must be verified category by category before anyone promises you a storefront. We build that honest case first, then the catalogue fans search by exact title, platform and edition.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mga-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mighty Ape audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mga-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/walmart-tile-main.webp"
                  alt="Close-up of a white game controller with coloured buttons"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mga-hero-stats">
                {heroStats.map((s) => (
                  <div className="mga-hero-stat" key={s.label}>
                    <span className="mga-hero-stat-icon">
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
      <section className="section mga-page">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Mighty Ape seller challenges we solve</h2>
            <p className="lead">Mighty Ape rewards brands that fit its customers and can meet its service standards in New Zealand. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="mga-prob-grid">
            {problems.map((pr) => (
              <article className="mga-prob-card" key={pr.title}>
                <span className="mga-tile mga-tile-orange mga-tile-lg">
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
      <section className="section section-soft mga-page">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Mighty Ape services</h2>
            <p className="lead">Eight services covering the whole Mighty Ape operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mga-services-grid">
            {services.map((sv) => (
              <article className="mga-service-card" key={sv.num}>
                <p className="mga-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mga-closing">Selling elsewhere in New Zealand too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mga-page">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mga-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Mighty Ape.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mga-page">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Mighty Ape standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="mga-ops-grid">
            {catalogCards.map((c) => (
              <article className="mga-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mga-closing">On many ranges we review, most listings never explain dispatch speed, pre-order dates and rural delivery. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mga-page">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Mighty Ape search &amp; organic visibility</h2>
            <p className="lead">Mighty Ape discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mga-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mga-page">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Mighty Ape advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Mighty Ape centre on campaigns, seasonal events and sponsored visibility where eligible. Timing them to the New Zealand calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mga-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mga-page">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established Mighty Ape ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mga-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mga-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mga-bullets-card">
            <div className="mga-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mga-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mga-page mga-navy">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Mighty Ape, delivery clarity, price and trust do much of the selling.</p>
          </div>
          <div className="mga-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mga-journey-item">
                <h4 className="mga-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mga-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mga-conv-grid">
            {conversionCards.map((c) => (
              <article className="mga-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mga-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mga-closing mga-closing-navy">A brand that only trades on campaigns quietly trains shoppers to wait. Building full-price visibility with New Zealand fans and families buying games, toys, tech and gifts is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mga-page">
        <div className="container">
          <div className="mga-head">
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
      <section className="section mga-page">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around game and collectible launch dates, school holidays, Father's Day, Black Friday, Christmas and Boxing Day. Planning range, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="mga-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mga-timeline-item">
                <h4 className="mga-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mga-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mga-ops-grid">
            {campaignCards.map((c) => (
              <article className="mga-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mga-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating launch dates and Christmas as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mga-page">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Mighty Ape growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are approved, compliant and shoppable.</p>
          </div>
          <div className="mga-steps-grid">
            {steps.map((st) => (
              <article className="mga-step-card" key={st.num}>
                <p className="mga-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mga-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mga-page">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Mighty Ape services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="mga-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mga-compare-row${i % 2 === 1 ? " mga-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mga-page">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Mighty Ape</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mga-why-grid">
            {whyUs.map((w) => (
              <article className="mga-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mga-page">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Mighty Ape results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for video games, toys and collectibles, books, movies, tech and accessories, home, pet and gifts in New Zealand — directional outcomes, not claimed client results and not guarantees. Full write-ups on the case studies page.</p>
          </div>
          <div className="mga-case-grid">
            {cases.map((c) => (
              <article className="mga-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mga-case-sub">{c.sub}</p>
                <Image className="mga-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mga-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mga-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mga-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mga-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mga-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mga-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mga-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mga-case-btns">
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
      <section className="section mga-page">
        <div className="container">
          <div className="mga-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Mighty Ape FAQs</h2>
            <p className="lead">Eight questions that come up in most Mighty Ape conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mga-page final-cta-blue mga-cta">
        <div className="container">
          <h2>Find out what your brand could do on Mighty Ape</h2>
          <p className="lead">Book a Mighty Ape audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mga-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mighty Ape audit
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
