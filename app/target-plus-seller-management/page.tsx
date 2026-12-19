import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Target Plus Seller Management Agency | Invite-Only Marketplace Growth",
  description: "Target Plus seller management for US brands: invite-only onboarding readiness, Target.com catalogue content, search visibility, promotions and drop-ship fulfilment standards.",
  alternates: { canonical: "https://dazzlecommerce.com/target-plus-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/target-plus-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Target Plus Seller Management Agency | Invite-Only Marketplace Growth",
    description: "Target Plus seller management for US brands: invite-only onboarding readiness, Target.com catalogue content, search visibility, promotions and drop-ship fulfilment standards.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Target Plus Seller Management Agency | Invite-Only Marketplace Growth",
    description: "Target Plus seller management for US brands: invite-only onboarding readiness, Target.com catalogue content, search visibility, promotions and drop-ship fulfilment standards.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Target Plus?",
    "a": "No. Target Plus is invite-only: Target's curation team selects brands that complement its own assortment, and a US-based business with the ability to fulfil to Target's standards is the usual starting point. We prepare the brand case, catalogue and operations file so you present credibly, but we cannot guarantee an invitation or a start date."
  },
  {
    "q": "How do Target Plus fees work?",
    "a": "Target Plus generally charges a category-based referral fee on sales rather than a monthly seller subscription, and you carry your own fulfilment and returns costs as the shipper. Exact rates depend on category and agreement, so we model net margin per product on the terms offered before any range is committed."
  },
  {
    "q": "What categories fit Target Plus best?",
    "a": "Lines that extend Target's assortment rather than duplicate it — distinctive home, apparel, beauty, toys, baby and seasonal ranges with a clear design or quality story. If your range simply mirrors what Target already sells under its own brands, we will tell you before you invest in onboarding."
  },
  {
    "q": "Who ships the orders?",
    "a": "In the standard model, you do: Target Plus is a drop-ship marketplace, so orders are fulfilled from your warehouse to Target's dispatch and delivery standards, with approved carriers and Target-compliant packaging and labelling. Service performance is monitored and affects your standing."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and comparison: imagery below Target's house standard, thin titles and attributes, or price and delivery promises that lose against Target's own brands in the same grid. Target shoppers trust the shelf, so listings that look off-brand get skipped."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect US product safety and labelling evidence, category-specific requirements, accurate product data with barcodes, and packaging and shipping compliance to be checked during onboarding. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the Target Plus account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Target Plus alongside Amazon and Walmart?",
    "a": "Yes. One catalogue and stock pool can serve several US channels, with pricing and promotions planned so channels do not undercut each other. See our Walmart and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Invite-only",
    "label": "Curated onboarding"
  },
  {
    "icon": "fa-solid fa-bullseye",
    "value": "Target.com",
    "label": "App & web shelf"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Fast",
    "label": "Drop-ship dispatch"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & service"
  }
];

const heroChecks = [
  "Honest model first: Target Plus is invitation-only — we build the brand, range and operations case, and Target decides who is accepted",
  "Catalogue content written to Target's style bar, so your products sit comfortably beside Target's own brands in search and category grids",
  "Pricing modelled after category referral fees, shipping and returns, so holiday volume is profitable volume"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-envelope",
    "title": "Waiting for an invitation",
    "body": "Hoping Target notices the brand, with no curated range case or integration partner route prepared."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Onboarding file gaps",
    "body": "Missing safety, labelling, barcode or packaging detail stalling approval after an invitation arrives."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot search",
    "body": "Brand jargon instead of the product, size and material terms typed into Target.com."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the Target bar",
    "body": "Lifestyle shots that clash with Target's clean house style, losing grid comparisons to own brands."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during Circle Week and Black Friday because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Drop-ship service misses",
    "body": "Dispatch times and carrier choices that break the delivery promise shown on the listing."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Holiday season missed",
    "body": "Q4 arriving with no stock cover, content refresh or promotion plan for Target's biggest weeks."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Apparel and home returns unplanned in pricing, turning a strong holiday into a thin one."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Questions answered late by marketplace standards, denting ratings with service-led shoppers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never marked down or re-presented, cash stuck in the wrong stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Assortment overlap",
    "body": "Ranges that duplicate Target's own brands instead of extending the shelf, weakening the curation case."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Target Plus Account Management",
    "body": "Onboarding readiness, range planning and the weekly trading rhythm once you are live in the United States.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, specifications, attributes and imagery completed to Target Plus standard in English."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Target Plus SEO & Discovery",
    "body": "Keyword research for the product, material, size and use-case terms US shoppers type into Target.com.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign events and Target's retail media and promotional placements where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Circle week, back-to-school, black friday and the holiday season planned with stock, content and offers ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and content that holds its own beside established US brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Specification clarity, attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across adjacent channels in the United States.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from US shopper search behaviour",
      "Competitor range and price analysis in home, apparel, beauty, toys, baby, electronics and seasonal lines",
      "Category, compliance and attribute requirement mapping for Target Plus"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear in English",
      "Full specifications, compatibility and what's-in-the-box detail",
      "Warranty, care and safety information stated plainly",
      "Copy written for US shoppers on Target.com and the Target app comparing options"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to Target Plus range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation for Target Plus",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across the United States"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — drop-ship dispatch to Target's service standards and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from US shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in the United States",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Target Plus and adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign-event offer construction by margin and stock position",
    "Sponsored placements via Target's retail media and promotional placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around Circle Week, back-to-school, Black Friday and the holiday season",
    "Retail-grade creative and copy in English for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across Target Plus and other channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across competitors in the United States"
  ],
  [
    "Compliance maintenance — US product safety, labelling, Proposition 65 where relevant, and Target's content and packaging requirements",
    "Campaign-event and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Home & living presentation"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Beauty routine imagery"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Apparel flat-lay styling"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & dining lines"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and a resistance band laid out on a wooden surface",
    "title": "Fitness & wellness range"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "A gift box lined with white tissue paper",
    "title": "Gifting and seasonal sets"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Drop-ship packing standards"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Fast doorstep delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for home, apparel, beauty, toys, baby, electronics and seasonal lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and deal-event creative",
    "Brand presentation maintained to Target Plus standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Delivery promise",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in the United States",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification and compatibility clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Delivery promises kept, in full",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal range drops shoppers return for",
      "Accessory and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Invitation case",
  "Catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Retail Calendar",
    "items": [
      "Circle week, back-to-school, black friday and the holiday season planned ahead",
      "Ranges built around seasonal demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels in the United States during events"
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for Target Plus. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "US keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the retail calendar in the United States, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in the United States."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file, noting that acceptance is by invitation and sits entirely with Target."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Target Plus SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Circle Week, back-to-school, Black Friday and the holiday season."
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
    "goal": "Expand across the United States",
    "fit": "Multi-channel strategy across Target Plus, Walmart Marketplace and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "US Retail Focus",
    "body": "Target shoppers compare on design, price and delivery promise, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Entry",
    "body": "We say plainly that acceptance is by invitation and sits entirely with Target, and prepare you properly before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Circle week, back-to-school, black friday and the holiday season planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Target Plus alongside Walmart Marketplace and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Willow & Fern Beauty",
    "sub": "Target Plus — skincare & beauty",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "gallery": "Willow & Fern routine-led content rebuild",
    "challenge": "Strong formulas, generic content: no routine guidance and imagery that sat awkwardly beside Target's beauty edit.",
    "services": "Catalogue, imagery and Circle Week planning.",
    "strategy": "Rebuild listings around routines and skin concerns with Target-grade imagery, then plan promotional stock a quarter out.",
    "result": "Conversion and repeat purchase up, with steadier full-price sales between events.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      }
    ]
  },
  {
    "name": "Hartline Home Co.",
    "sub": "Target Plus — home & living",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Hartline seasonal range edit",
    "challenge": "Slow variants tying up cash and spring home-refresh moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and bundle offers on aged stock.",
    "result": "Aged stock cleared faster and margin per season improved on the same range.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      },
      {
        "value": "More",
        "label": "Basket size"
      }
    ]
  },
  {
    "name": "Strideform Athletics",
    "sub": "Target Plus — fitness & footwear",
    "img": "/images/sft-acquisition-2.webp",
    "alt": "A pair of running shoes on a plain background",
    "gallery": "Strideform fit-guide rebuild",
    "challenge": "Size-related returns and thin fit guidance were suppressing ratings on core footwear lines.",
    "services": "Merchandising, sizing content and promotions.",
    "strategy": "Fit and size guidance on every listing, availability planning for January fitness demand, and promotion timing matched to the Target calendar.",
    "result": "Fewer returns and larger baskets through peak.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Higher",
        "label": "Peak availability"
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
    <div className="tgt-card-head">
      <span className="tgt-tile tgt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tgt-list-card">
      <div className="tgt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TargetPlusSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tgt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Target Plus Seller Management</Pill>
              <h1>Target Plus Seller Management for Curated US Brands</h1>
              <p className="lead">Target Plus is Target's invite-only third-party marketplace, placing a curated set of outside brands inside Target.com and the Target app beside Target's own ranges. There is no open sign-up: Target's merchants choose who trades, and the brands that win are the ones that look, ship and service like Target itself. We prepare brands for that invitation and run the catalogue to Target's retail standard once live.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tgt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Target Plus audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tgt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-home.webp"
                  alt="Bright living room with a grey sofa, shelving and garden views"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tgt-hero-stats">
                {heroStats.map((s) => (
                  <div className="tgt-hero-stat" key={s.label}>
                    <span className="tgt-hero-stat-icon">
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
      <section className="section tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Target Plus seller challenges we solve</h2>
            <p className="lead">Target Plus rewards brands that extend the Target shelf and can ship like Target itself. Most stalled sellers have a curation, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="tgt-prob-grid">
            {problems.map((pr) => (
              <article className="tgt-prob-card" key={pr.title}>
                <span className="tgt-tile tgt-tile-orange tgt-tile-lg">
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
      <section className="section section-soft tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Target Plus services</h2>
            <p className="lead">Eight services covering the whole Target Plus operation. Invitation readiness, catalogue quality and drop-ship service gate everything else, so that is where the work starts.</p>
          </div>
          <div className="tgt-services-grid">
            {services.map((sv) => (
              <article className="tgt-service-card" key={sv.num}>
                <p className="tgt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tgt-closing">Selling on other US marketplaces too? See <Link href="/walmart-marketplace-management/">Walmart Marketplace</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Dispatch speed and availability in peak are the two things that most often hold a Target Plus seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tgt-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Target Plus.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curation and Target's house style judge the listing before the shopper does.</p>
          </div>
          <div className="tgt-ops-grid">
            {catalogCards.map((c) => (
              <article className="tgt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tgt-closing">On the last few brands we took on, most listings had no proper attribute set. Completing one is usually free visibility in Target's filters.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Target Plus search &amp; organic visibility</h2>
            <p className="lead">Discovery on Target.com mixes site search, category browsing, Circle offers and seasonal edits. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tgt-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Target Plus advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Target Plus centre on deal events, Circle Week and sponsored visibility where eligible. Timing them to the US retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tgt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront on a curated shelf. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="tgt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tgt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tgt-bullets-card">
            <div className="tgt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tgt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tgt-page tgt-navy">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Target Plus, imagery, price and delivery promise do much of the selling.</p>
          </div>
          <div className="tgt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tgt-journey-item">
                <h4 className="tgt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tgt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tgt-conv-grid">
            {conversionCards.map((c) => (
              <article className="tgt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tgt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tgt-closing tgt-closing-navy">A brand that only trades on deal events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Target calendar concentrates around Circle Week, back-to-school, Black Friday and the holidays. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="tgt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tgt-timeline-item">
                <h4 className="tgt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tgt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tgt-ops-grid">
            {campaignCards.map((c) => (
              <article className="tgt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tgt-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Target Plus growth process</h2>
            <p className="lead">Six steps. Invitation readiness, range fit and catalogue quality sit at the front, because nothing else can start until the brand is accepted and products are shoppable.</p>
          </div>
          <div className="tgt-steps-grid">
            {steps.map((st) => (
              <article className="tgt-step-card" key={st.num}>
                <p className="tgt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tgt-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Target Plus services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="tgt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tgt-compare-row${i % 2 === 1 ? " tgt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Target Plus</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tgt-why-grid">
            {whyUs.map((w) => (
              <article className="tgt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Target Plus results &amp; case studies</h2>
            <p className="lead">Three US brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="tgt-case-grid">
            {cases.map((c) => (
              <article className="tgt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tgt-case-sub">{c.sub}</p>
                <Image className="tgt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tgt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tgt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tgt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tgt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tgt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tgt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tgt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tgt-case-btns">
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
      <section className="section tgt-page">
        <div className="container">
          <div className="tgt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Target Plus FAQs</h2>
            <p className="lead">Eight questions that come up in most Target Plus conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tgt-page final-cta-blue tgt-cta">
        <div className="container">
          <h2>Find out what your brand could do on Target Plus</h2>
          <p className="lead">Book a Target Plus audit. We will review invitation readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tgt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Target Plus audit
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
