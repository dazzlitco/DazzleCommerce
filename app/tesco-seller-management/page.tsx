import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tesco Marketplace Seller Management Agency | UK General Merchandise Growth",
  description: "Tesco Marketplace seller management for UK brands: curated application support, tesco.com catalogue content, Clubcard-audience trading, seller fulfilment, promotions and compliance.",
  alternates: { canonical: "https://dazzlecommerce.com/tesco-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tesco-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Tesco Marketplace Seller Management Agency | UK General Merchandise Growth",
    description: "Tesco Marketplace seller management for UK brands: curated application support, tesco.com catalogue content, Clubcard-audience trading, seller fulfilment, promotions and compliance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tesco Marketplace Seller Management Agency | UK General Merchandise Growth",
    description: "Tesco Marketplace seller management for UK brands: curated application support, tesco.com catalogue content, Clubcard-audience trading, seller fulfilment, promotions and compliance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Tesco Marketplace?",
    "a": "No. Tesco Marketplace is curated: sellers apply, Tesco reviews the business, range and service standards, and only approved sellers trade on tesco.com and the Tesco app. We prepare a credible application and catalogue, but acceptance and any start date sit entirely with Tesco and are never guaranteed."
  },
  {
    "q": "What is Tesco Marketplace, exactly?",
    "a": "It is the third-party seller programme inside tesco.com, launched in the UK in 2024 on Marketplacer technology and since replatformed as the programme grew. Approved sellers list general merchandise beyond the grocery range — home, garden, toys, pet, baby, DIY, electricals and more — alongside Tesco's own products."
  },
  {
    "q": "Who fulfils Marketplace orders?",
    "a": "You do. Marketplace items are delivered by the seller, by post or courier, separately from the shopper's grocery delivery, and delivery charges and returns need to be clear on the listing. Reliable UK fulfilment, tracking and a workable returns process are core expectations, not optional extras."
  },
  {
    "q": "What do we need as a UK seller?",
    "a": "Expect to evidence a UK-registered business, UK VAT arrangements, delivery coverage across UK postcodes, customer service and product compliance for your category. Requirements are set by Tesco and can change, so we check your position against the current application criteria before you apply."
  },
  {
    "q": "How do Tesco Marketplace fees work?",
    "a": "Plan around category-dependent commission under the terms Tesco offers you, plus your own fulfilment, delivery and returns costs. Rates are not one flat published tariff for everyone, so we model net margin per product on your actual terms before any range is committed."
  },
  {
    "q": "Why does Clubcard matter here?",
    "a": "Marketplace products sit in front of Tesco's large, habitual online grocery audience, and Clubcard members generally collect points on Marketplace purchases too. That loyalty context makes a well-priced, well-presented range feel like part of the weekly shop rather than an unfamiliar website."
  },
  {
    "q": "Who owns the Tesco Marketplace account and catalogue?",
    "a": "You do, always. The seller account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Tesco alongside Amazon UK, Argos and B&Q?",
    "a": "Yes. One catalogue and stock pool can serve several UK channels, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Approved sellers only"
  },
  {
    "icon": "fa-solid fa-id-card",
    "value": "Clubcard",
    "label": "Loyalty audience"
  },
  {
    "icon": "fa-solid fa-basket-shopping",
    "value": "tesco.com",
    "label": "Inside the weekly shop"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Seller-led",
    "label": "UK fulfilment"
  }
];

const heroChecks = [
  "Honest model first: Tesco Marketplace is curated and application-based — category fit, service standards and UK readiness decide acceptance, and Tesco makes that call",
  "Catalogue written for grocery shoppers discovering general merchandise, with delivery charges, timescales and returns kept unmistakably clear",
  "Pricing modelled after category commission, seller fulfilment, delivery and returns, so a busy Christmas is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No application strategy",
    "body": "Applying with a generic range deck and no category-fit or service case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "UK readiness gaps",
    "body": "Company, VAT, compliance or delivery-coverage evidence missing when Tesco asks for it."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot search",
    "body": "Supplier jargon instead of the plain product terms UK households type into tesco.com."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the retail bar",
    "body": "Thin packshots beside Tesco's own polished range, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery confusion",
    "body": "Shoppers expecting items with their groceries, because separate seller delivery was never explained."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on deal events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Black Friday, Christmas and spring garden arriving with no stock, content or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Bulky home and garden returns unplanned in pricing and process."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Delivery and returns questions answered late, damaging ratings Tesco monitors."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Seasonal stock never marked down or re-presented, cash stuck after the season ends."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Refills, covers, batteries and consumables never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Tesco Marketplace Account Management",
    "body": "Application case, range planning and the weekly trading rhythm once you are approved and live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed to Tesco retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Tesco SEO & Discovery",
    "body": "Keyword research for how UK households search inside a grocery-led website and app.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Deal events and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Spring garden, back to school, Black Friday and Christmas planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and content that survives comparison with Tesco's own range.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery clarity, accessory attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across UK marketplace channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from UK household search behaviour",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Plain-English titles with brand, product and key size or specification clear",
      "Full dimensions, materials, compatibility and safety detail",
      "Separate seller delivery, charges and returns explained up front",
      "Copy written for grocery shoppers, not marketplace power users"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack count",
      "Category placement matched to Tesco's general-merchandise architecture",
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
    "Account management — application file, range and brand presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across UK general-merchandise retail"
  ],
  [
    "Customer service coordination within Tesco response standards",
    "Operational monitoring — dispatch, tracking, delivery and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and deal-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from UK household search behaviour",
    "Title optimization with product and size terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable UK ranges, delivery included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across UK marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Deal-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around spring, Black Friday and Christmas",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission, delivery and returns",
    "Channel-level budget split across Tesco and other UK channels",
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
    "Pricing monitoring across UK general-merchandise competitors"
  ],
  [
    "Product compliance and data maintenance",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers displayed on wooden shelving",
    "title": "Electricals & audio range"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Blue and white skincare bottles and jars on bathroom shelves",
    "title": "Health & beauty presentation"
  },
  {
    "img": "/images/uk-ind-health.webp",
    "alt": "A row of supplement bottles with coloured labels on a shelf",
    "title": "Wellness range imagery"
  },
  {
    "img": "/images/uk-ind-sports.webp",
    "alt": "People training with resistance bands in a gym class",
    "title": "Sports & fitness lifestyle"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Rails of patterned clothing in a bright fashion studio",
    "title": "Clothing range presentation"
  },
  {
    "img": "/images/uk-land-peak.webp",
    "alt": "A London shopping street decorated with Christmas garlands",
    "title": "Christmas peak creative"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a white van",
    "title": "Seller delivery clarity"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and size graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "Lifestyle context for home and garden lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Black Friday and Christmas campaign creative",
    "Brand presentation maintained to Tesco retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Weekly shop",
  "Discovery",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable UK ranges, delivery included",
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
      "Separate seller delivery explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges households return for",
      "Refill, accessory and consumable replenishment",
      "Clubcard-context buying that becomes a habit"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Christmas peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "UK Retail Calendar",
    "items": [
      "Spring garden, back to school, Black Friday and Christmas planned ahead",
      "Ranges built around seasonal household demand",
      "Stock and courier capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across UK channels during events"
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
      "Net margin after commission, delivery and returns",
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
    "body": "Application readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "UK keyword research, competitor range analysis, plus a margin model with commission, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the UK retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deal events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent UK channels."
  }
];

const fitRows = [
  {
    "goal": "Get approved and launch",
    "fit": "Application readiness — category-fit case, catalogue and UK compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Tesco SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Black Friday and Christmas."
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
    "goal": "Expand across the UK",
    "fit": "Multi-channel strategy across Tesco, Amazon UK and Argos on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Grocery-Shopper Focus",
    "body": "Tesco shoppers arrive for the weekly shop and discover general merchandise along the way; we build listings for that behaviour."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Tesco; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because Tesco holds sellers to service standards."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "UK Calendar Discipline",
    "body": "Spring garden, back to school, Black Friday and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Tesco alongside Amazon UK, Argos and B&Q, with catalogue and pricing kept in harmony."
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
    "name": "Hearth & Haven",
    "sub": "Tesco Marketplace — home & living",
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a light sofa, shelving and garden windows",
    "gallery": "Hearth & Haven catalogue rebuild",
    "challenge": "Strong home range, thin content: no dimensions, unclear separate delivery and imagery that lost beside Tesco's own lines.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings with full dimensions, retail-grade imagery and delivery clarity, then plan Christmas stock a quarter out.",
    "result": "Conversion and peak sell-through up, with returns down on core lines.",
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
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Fernwood Beauty",
    "sub": "Tesco Marketplace — health & beauty",
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white beauty tubes, pumps and dropper bottles on shelves",
    "gallery": "Fernwood seasonal range edit",
    "challenge": "Slow variants tying up cash and gifting moments missed because seasonal sets were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, gifting ranges planned ahead, and bundle offers on aged stock.",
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
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Northsound Audio",
    "sub": "Tesco Marketplace — electricals",
    "img": "/images/elc-hero.webp",
    "alt": "Headphones, speakers and small audio devices on light wooden shelves",
    "gallery": "Northsound deal-event creative",
    "challenge": "Sales only on deal events, with accessories unattached and hero lines unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning, and promotion timing matched to the UK retail calendar.",
    "result": "Steadier full-price sales and larger baskets through peak.",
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
    <div className="tes-card-head">
      <span className="tes-tile tes-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tes-list-card">
      <div className="tes-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TescoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tes-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Tesco Marketplace Seller Management</Pill>
              <h1>Tesco Marketplace Seller Management for UK Brands</h1>
              <p className="lead">Tesco Marketplace puts approved third-party sellers inside tesco.com and the Tesco app, in front of a large Clubcard audience doing the weekly shop. Launched in the UK in 2024 on Marketplacer technology and since replatformed as it grew, it is curated rather than open: category fit, UK readiness and service standards decide who trades, and presentation decides who sells. We prepare brands for that bar and run the catalogue like a proper UK general-merchandise concession.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tes-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tesco audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tes-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-hero.webp"
                  alt="Workers walking a tall warehouse aisle stacked with boxed general merchandise"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tes-hero-stats">
                {heroStats.map((s) => (
                  <div className="tes-hero-stat" key={s.label}>
                    <span className="tes-hero-stat-icon">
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
      <section className="section tes-page">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Tesco Marketplace seller challenges we solve</h2>
            <p className="lead">Tesco rewards brands that complement its grocery-led range and can match its service standards. Most stalled sellers have an application, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="tes-prob-grid">
            {problems.map((pr) => (
              <article className="tes-prob-card" key={pr.title}>
                <span className="tes-tile tes-tile-orange tes-tile-lg">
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
      <section className="section section-soft tes-page">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Tesco Marketplace services</h2>
            <p className="lead">Eight services covering the whole UK Marketplace operation. On Tesco, approval, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="tes-services-grid">
            {services.map((sv) => (
              <article className="tes-service-card" key={sv.num}>
                <p className="tes-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tes-closing">Selling elsewhere in the UK too? See <Link href="/platforms/">all platforms we support</Link> for the wider UK picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tes-page">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tes-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Tesco Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tes-page">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated approval and comparison with Tesco's own range both judge the listing before the shopper does.</p>
          </div>
          <div className="tes-ops-grid">
            {catalogCards.map((c) => (
              <article className="tes-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tes-closing">On the last few general-merchandise brands we took on, most listings never explained that delivery comes separately from the groceries. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tes-page">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Tesco search &amp; organic visibility</h2>
            <p className="lead">Tesco discovery mixes grocery-led site search, category browsing, deal events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tes-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tes-page">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Tesco advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Tesco Marketplace centre on deal events, seasonal campaigns and sponsored visibility where eligible. Timing them to the UK retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tes-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tes-page">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside Tesco's own range. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="tes-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tes-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tes-bullets-card">
            <div className="tes-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tes-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tes-page tes-navy">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Tesco, delivery clarity, price and trust do much of the selling.</p>
          </div>
          <div className="tes-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tes-journey-item">
                <h4 className="tes-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tes-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tes-conv-grid">
            {conversionCards.map((c) => (
              <article className="tes-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tes-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tes-closing tes-closing-navy">A brand that only trades on deal events quietly trains shoppers to wait. Building full-price visibility inside the weekly shop is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  tes-page">
        <div className="container">
          <div className="tes-head">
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
      <section className="section tes-page">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The UK retail calendar concentrates around spring garden, back to school, Black Friday and Christmas. Planning range, stock and courier capacity around them decides a large share of the year.</p>
          </div>
          <div className="tes-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tes-timeline-item">
                <h4 className="tes-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tes-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tes-ops-grid">
            {campaignCards.map((c) => (
              <article className="tes-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tes-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Christmas as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tes-page">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Tesco Marketplace growth process</h2>
            <p className="lead">Six steps. Approval, category fit and catalogue quality sit at the front, because nothing else can start until Tesco accepts the brand and products are shoppable.</p>
          </div>
          <div className="tes-steps-grid">
            {steps.map((st) => (
              <article className="tes-step-card" key={st.num}>
                <p className="tes-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tes-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tes-page">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Tesco Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="tes-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tes-compare-row${i % 2 === 1 ? " tes-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tes-page">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Tesco Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tes-why-grid">
            {whyUs.map((w) => (
              <article className="tes-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tes-page">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Tesco Marketplace results &amp; case studies</h2>
            <p className="lead">Three general-merchandise brands in the UK with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="tes-case-grid">
            {cases.map((c) => (
              <article className="tes-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tes-case-sub">{c.sub}</p>
                <Image className="tes-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tes-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tes-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tes-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tes-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tes-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tes-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tes-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tes-case-btns">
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
      <section className="section tes-page">
        <div className="container">
          <div className="tes-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Tesco Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Tesco Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tes-page final-cta-blue tes-cta">
        <div className="container">
          <h2>Find out what your brand could do on Tesco Marketplace</h2>
          <p className="lead">Book a Tesco audit. We will review application readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tes-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tesco audit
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
