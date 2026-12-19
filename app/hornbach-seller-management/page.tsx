import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Hornbach Seller Management Agency | EU DIY & Garden Marketplace Growth",
  description: "Hornbach seller management for DIY and garden brands: curated marketplace readiness in Germany and Europe, project-led catalogue content, bulky fulfilment, seasonal peaks and margin control.",
  alternates: { canonical: "https://dazzlecommerce.com/hornbach-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/hornbach-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Hornbach Seller Management Agency | EU DIY & Garden Marketplace Growth",
    description: "Hornbach seller management for DIY and garden brands: curated marketplace readiness in Germany and Europe, project-led catalogue content, bulky fulfilment, seasonal peaks and margin control.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hornbach Seller Management Agency | EU DIY & Garden Marketplace Growth",
    description: "Hornbach seller management for DIY and garden brands: curated marketplace readiness in Germany and Europe, project-led catalogue content, bulky fulfilment, seasonal peaks and margin control.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Hornbach?",
    "a": "No — and anyone who tells you otherwise is selling you something. Hornbach is the German DIY and garden chain whose project-led stores anchor markets across Europe, and third-party selling routes are curated by category rather than opened to every trader. Acceptance, category access and range fit sit with Hornbach; we build the case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Hornbach fees and terms work?",
    "a": "Terms are set by category and agreement — commission, fulfilment for bulky goods, returns handling and promotional participation all differ. Anyone quoting a single Hornbach rate is guessing; we model contribution per product, delivery included, before a range is listed."
  },
  {
    "q": "What categories perform best on Hornbach?",
    "a": "Ranges that match why shoppers already come to Hornbach — building materials, tools, garden, bathroom and home improvement — with a clear specification, price and availability story. If your range does not fit that architecture, we will say so before you spend on onboarding, not after."
  },
  {
    "q": "Why are our products listed but not selling?",
    "a": "Usually presentation and comparison, not demand. Thin specifications, weak imagery, unclear sizing or compatibility, or price and availability that lose against established brands. Hornbach shoppers compare quickly, and listings that withhold the deciding detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "It depends on the model agreed with Hornbach, but standards are retail-grade either way: click and collect, bulky-goods delivery and project-sized orders that parcel networks handle badly. We coordinate dispatch, delivery performance, returns and customer-care monitoring so the promise on the listing is the experience delivered."
  },
  {
    "q": "What compliance do we need ready before applying?",
    "a": "Expect EU product safety and CE marking where relevant, German-language labelling and instructions, energy and chemical information, and packaging and EPR obligations by market to be evidenced during onboarding, alongside accurate product data. We map the requirements for your range first, because discovering gaps mid-process is how launches slip a season."
  },
  {
    "q": "Who owns the Hornbach account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history belong to your business. We operate with the access you grant, document what we do, and hand everything back cleanly if the relationship ends."
  },
  {
    "q": "Can you run Hornbach alongside our other channels?",
    "a": "Yes. One catalogue and stock pool can serve Hornbach, other marketplaces and your own store, with pricing and promotions planned so channels do not undercut each other. Start with ManoMano or our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Curated",
    "label": "Category onboarding"
  },
  {
    "icon": "fa-solid fa-helmet-safety",
    "value": "Project",
    "label": "Renovation shoppers"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Spring sell-through"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Bulky",
    "label": "Delivery handled properly"
  }
];

const heroChecks = [
  "Honest model first: routes onto Hornbach are curated — we build the range case and catalogue, and Hornbach decides who is accepted",
  "Catalogue written for project customers — renovators, gardeners and tradespeople — who check measurements, compatibility and stock before they travel or order, with delivery and collection promises kept honest",
  "Pricing modelled after fees, fulfilment and returns, so a busy peak is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No route-to-market case",
    "body": "Approaching Hornbach with a generic deck and no range-fit argument, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance file incomplete",
    "body": "Safety, labelling or product-data gaps stalling onboarding and listing approval."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot find",
    "body": "Brand jargon instead of the product, size and specification terms people actually search."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the retail bar",
    "body": "Thin image sets beside rich retail content, quietly losing every side-by-side comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during events because full-price listings never earned visibility or trust."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised shoppers."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak moments missed",
    "body": "spring garden season arriving with no stock, content or promotion plan in place."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating the margin",
    "body": "Wrong-size, wrong-specification and project-change returns on bulky lines never priced in, turning a busy season into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Questions answered late by shoppers used to retail service, denting ratings that gate future sales."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock at peak while slow variants tie up cash and warehouse space."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never marked down or re-presented, so the range ages in public."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Nothing attached to the basket",
    "body": "Fixings, consumables, tools and the materials that complete the project never merchandised with the main product, leaving basket value behind."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Hornbach Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live on Hornbach.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, specifications, attributes and imagery completed to the standard the category leader sets."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Hornbach SEO & Discovery",
    "body": "Keyword research for how shoppers search building materials, tools, garden, bathroom and home improvement — product, brand and specification terms.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Event participation and sponsored visibility where eligible, modelled against net margin first.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Spring garden season, summer outdoor living, autumn renovation, heating season and Black Friday tools events planned with stock, content and pricing ready ahead of demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and content that holds its own beside established brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Specification clarity, fixings, consumables, tools and the materials that complete the project and honest availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route into adjacent channels beyond Hornbach.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from real Hornbach shopper search behaviour",
      "Competitor range, price and presentation analysis in your category",
      "Category, safety and attribute requirements mapped before listing"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the deciding specification up front",
      "Full specifications, compatibility, sizing and what-is-included detail",
      "Guarantee, care and safety information stated plainly",
      "Copy written for shoppers comparing across retailers, not just within one"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity, finish",
      "Category placement matched to how Hornbach organises the range",
      "Imagery and content standards benchmarked against category leaders",
      "Seasonal architecture: core lines separated from promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracked by line, variant and price band",
      "Returns-reason analysis feeding listing fixes every week",
      "Slow-line markdown and re-presentation cycle",
      "Continuous updates on a documented, prioritised cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range case and brand presentation for Hornbach",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across comparable retailers"
  ],
  [
    "Customer-service coordination within retail response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns handling with root-cause tracking by product"
  ],
  [
    "Promotion and event participation maintained to deadline",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly, prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from shopper search behaviour, not brand vocabulary",
    "Title optimization with product and specification terms first",
    "Attribute completeness, because filters are a search surface too"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality treated as a click-through factor in grids",
    "Ratings and review volume managed as standing visibility inputs"
  ],
  [
    "Price position checked against comparable EU retail ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across marketplaces and direct retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested category by category",
    "Bundle pricing that attaches fixings, consumables, tools and the materials that complete the project"
  ],
  [
    "Campaign timing built around spring garden season, summer outdoor living, autumn renovation, heating season and Black Friday tools events",
    "Retail-grade creative and copy for every event window",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against the returns rate",
    "Budget split across channels so events do not cannibalise each other",
    "Promotion judged on net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery-performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across retail competitors"
  ],
  [
    "Safety, labelling and product-data maintenance",
    "Event and peak-calendar awareness, with deadlines owned",
    "Operational reporting as an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cardboard boxes and packaging supplies stacked in a warehouse",
    "title": "Project materials & packaging"
  },
  {
    "img": "/images/ecommerce-management-hero.webp",
    "alt": "Warehouse aisle stacked with boxes and pallets",
    "title": "Bulky-goods warehousing"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Finished-room inspiration"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "title": "Kitchen renovation edit"
  },
  {
    "img": "/images/noon-case-kitchenary.webp",
    "alt": "Stainless steel kitchen utensils",
    "title": "Kitchen project edit"
  },
  {
    "img": "/images/squarespace-case-ora.webp",
    "alt": "Living room with wooden shelving, leather chair and house plants",
    "title": "Home improvement results"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Bulky home delivery"
  },
  {
    "img": "/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp",
    "alt": "A warehouse of boxes and pallets",
    "title": "EU fulfilment operations"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification, scale and sizing graphics that prevent returns",
    "What-is-included and compatibility visuals",
    "Lifestyle context that shows the product in use"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and event creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Availability check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable EU retail ranges",
      "Range architecture — core lines beside promotional heroes",
      "Promotion depth planned in advance, not panicked into"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification, sizing and compatibility clarity",
      "Stock availability kept honest through peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings protected by responsive customer care",
      "Delivery and collection promises actually kept",
      "Returns process explained before purchase, not after"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal range drops shoppers return for",
      "Fixings, consumables, tools and the materials that complete the project replenishment and attachment",
      "Quality and service that earn the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "EU Retail Calendar",
    "items": [
      "Spring garden season, summer outdoor living, autumn renovation, heating season and Black Friday tools events planned well ahead",
      "Ranges built around seasonal demand, not last year's leftovers",
      "Stock and fulfilment planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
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
      "Net margin after fees, fulfilment and returns",
      "Sell-through quality, not just event revenue",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for Hornbach. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword and competitor-range research, plus a margin model with fees, fulfilment and returns inside it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around spring garden season, summer outdoor living, autumn renovation, heating season and Black Friday tools events, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before spending on promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Events and visibility timed to peak demand, scaled into it rather than against it."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling into more categories or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file for Hornbach."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variant structure."
  },
  {
    "goal": "Improve on-site discovery",
    "fit": "Hornbach SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Grow full-price sales",
    "fit": "Catalogue optimization and presentation first, promotions second — in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for spring garden season and the moments after it."
  },
  {
    "goal": "Protect ratings",
    "fit": "Customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand beyond Hornbach",
    "fit": "Multi-channel strategy across Hornbach, ManoMano and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "EU Retail Focus",
    "body": "Hornbach shoppers are project customers — renovators, gardeners and tradespeople — who check measurements, compatibility and stock before they travel or order; we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Hornbach. We prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, not admin to be rushed at upload."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Spring garden season, summer outdoor living, autumn renovation, heating season and Black Friday tools events planned ahead rather than reacted to."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive the decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Hornbach alongside ManoMano and your own store, catalogue and pricing kept in harmony."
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
    "name": "Baukraft Tools",
    "sub": "Hornbach — power tools",
    "img": "/images/tvv-warehouse.webp",
    "alt": "Operations worker checking catalogue details against a clipboard beside packed cartons",
    "gallery": "Baukraft specification rebuild",
    "challenge": "Professional-grade tools listed without torque, battery-platform or compatibility detail, so project customers chose brands that answered their questions.",
    "services": "Catalogue, compatibility content and search.",
    "strategy": "Battery-platform grouping, full technical tables and accessory attachment on every hero tool.",
    "result": "Conversion and accessory attachment rose together.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "More",
        "label": "Accessory sales"
      },
      {
        "value": "Fewer",
        "label": "Spec returns"
      }
    ]
  },
  {
    "name": "Gartenhaus Living",
    "sub": "Hornbach — garden & outdoor",
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "gallery": "Gartenhaus spring range plan",
    "challenge": "Spring garden ranges listed after the season had started, with dimensions and assembly detail missing on bulky items.",
    "services": "Seasonal planning, listings and fulfilment.",
    "strategy": "Range, content and stock ready before spring, with dimensions, assembly time and delivery options stated plainly.",
    "result": "Earlier sell-through and fewer bulky returns.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Bulky returns"
      },
      {
        "value": "Higher",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Sanitaer Pro",
    "sub": "Hornbach — bathroom",
    "img": "/images/etsy-case-grooming.webp",
    "alt": "Black bathroom fittings and a pump bottle against white tiles",
    "gallery": "Sanitaer project bundles",
    "challenge": "Fittings sold singly while customers needed complete project kits, and compatibility questions flooded support.",
    "services": "Merchandising, content and operations.",
    "strategy": "Project bundles with fixings and seals included, plus compatibility tables by installation type.",
    "result": "Basket size grew and compatibility questions fell.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Fewer",
        "label": "Questions"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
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
    <div className="hor-card-head">
      <span className="hor-tile hor-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="hor-list-card">
      <div className="hor-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HornbachSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hor-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Hornbach Seller Management</Pill>
              <h1>Hornbach Seller Management for EU Retail Brands</h1>
              <p className="lead">Hornbach is the German DIY and garden chain whose project-led stores anchor markets across Europe, and third-party selling routes are curated by category rather than opened to every trader. That selectivity is the opportunity: shoppers arrive trusting the range, and presentation, availability and service decide who earns the sale. We prepare brands for that bar and run the Hornbach catalogue like a retail concession — building materials, tools, garden, bathroom and home improvement, peak season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hor-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Hornbach audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hor-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A forklift moving pallets through a distribution warehouse"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hor-hero-stats">
                {heroStats.map((s) => (
                  <div className="hor-hero-stat" key={s.label}>
                    <span className="hor-hero-stat-icon">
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
      <section className="section hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Hornbach seller challenges we solve</h2>
            <p className="lead">Hornbach rewards brands that fit its range architecture and can serve project customers — renovators, gardeners and tradespeople — who check measurements, compatibility and stock before they travel or order at retail speed. Most stalled sellers have an onboarding, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="hor-prob-grid">
            {problems.map((pr) => (
              <article className="hor-prob-card" key={pr.title}>
                <span className="hor-tile hor-tile-orange hor-tile-lg">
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
      <section className="section section-soft hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Hornbach services</h2>
            <p className="lead">Eight services covering the whole Hornbach operation. Acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="hor-services-grid">
            {services.map((sv) => (
              <article className="hor-service-card" key={sv.num}>
                <p className="hor-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="hor-closing">Selling elsewhere too? See <Link href="/manomano-seller-management/">ManoMano</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Hornbach account &amp; store management</h2>
            <p className="lead">The daily operational work behind Hornbach trading. Availability at peak and service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="hor-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Hornbach.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Hornbach listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded on Hornbach, because curated acceptance and specification-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="hor-ops-grid">
            {catalogCards.map((c) => (
              <article className="hor-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hor-closing">On the last few brands we took on, most listings were missing the detail shoppers compare on. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Hornbach search &amp; organic visibility</h2>
            <p className="lead">Hornbach discovery mixes site search, category browsing, events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="hor-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Hornbach advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Hornbach centre on events, seasonal campaigns and sponsored visibility where eligible. Timing them to spring garden season, summer outdoor living, autumn renovation, heating season and Black Friday tools events matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="hor-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in Hornbach comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="hor-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="hor-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="hor-bullets-card">
            <div className="hor-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="hor-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section hor-page hor-navy">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Hornbach, specification clarity, price and availability do much of the selling.</p>
          </div>
          <div className="hor-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hor-journey-item">
                <h4 className="hor-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hor-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hor-conv-grid">
            {conversionCards.map((c) => (
              <article className="hor-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hor-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hor-closing hor-closing-navy">A brand that only trades during events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. On Hornbach, ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Hornbach year concentrates around spring garden season, summer outdoor living, autumn renovation, heating season and Black Friday tools events. Planning range and stock around those moments decides a large share of the year.</p>
          </div>
          <div className="hor-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="hor-timeline-item">
                <h4 className="hor-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hor-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hor-ops-grid">
            {campaignCards.map((c) => (
              <article className="hor-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hor-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Hornbach growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else on Hornbach can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="hor-steps-grid">
            {steps.map((st) => (
              <article className="hor-step-card" key={st.num}>
                <p className="hor-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="hor-closing">Promoting a thin catalogue harder is the most common wasted effort on Hornbach. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Hornbach services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="hor-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`hor-compare-row${i % 2 === 1 ? " hor-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Hornbach</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="hor-why-grid">
            {whyUs.map((w) => (
              <article className="hor-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Hornbach results &amp; case studies</h2>
            <p className="lead">Three EU brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="hor-case-grid">
            {cases.map((c) => (
              <article className="hor-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="hor-case-sub">{c.sub}</p>
                <Image className="hor-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="hor-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="hor-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hor-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hor-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hor-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="hor-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hor-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hor-case-btns">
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
      <section className="section hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Hornbach FAQs</h2>
            <p className="lead">Eight questions that come up in most Hornbach conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section hor-page final-cta-blue hor-cta">
        <div className="container">
          <h2>Find out what your brand could do on Hornbach</h2>
          <p className="lead">Book a Hornbach audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row hor-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Hornbach audit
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
