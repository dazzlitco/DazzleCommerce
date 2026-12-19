import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "M.Video Seller Management Agency | Electronics Retail & Marketplace Growth in Russia",
  description: "M.Video seller management for electronics and appliance brands in Russia: curated marketplace onboarding readiness, Russian-language specifications, EAC compliance, promotions and service standards.",
  alternates: { canonical: "https://dazzlecommerce.com/mvideo-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/mvideo-seller-management/",
    siteName: "Dazzle Commerce",
    title: "M.Video Seller Management Agency | Electronics Retail & Marketplace Growth in Russia",
    description: "M.Video seller management for electronics and appliance brands in Russia: curated marketplace onboarding readiness, Russian-language specifications, EAC compliance, promotions and service standards.",
  },
  twitter: {
    card: "summary_large_image",
    title: "M.Video Seller Management Agency | Electronics Retail & Marketplace Growth in Russia",
    description: "M.Video seller management for electronics and appliance brands in Russia: curated marketplace onboarding readiness, Russian-language specifications, EAC compliance, promotions and service standards.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on M.Video?",
    "a": "No. M.Video is a curated electronics retailer and marketplace, and seller acceptance, category access and range fit sit with M.Video. You will generally need a workable Russian legal entity, tax and payment setup, compliant product documentation and service capability. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do M.Video fees and terms work?",
    "a": "Terms depend on the model and category — commission, delivery, instalment or promotion costs vary by agreement and product type. We model net margin per model on the actual terms offered before any range is committed, rather than quoting generic rates."
  },
  {
    "q": "What categories fit M.Video best?",
    "a": "Consumer electronics, household appliances and related accessories with a clear model, specification and warranty story. If your range does not fit the architecture or cannot be serviced in Russia, we will tell you before you spend on onboarding."
  },
  {
    "q": "Do listings need to be in Russian?",
    "a": "Yes. Shoppers search by model and specification in Russian and read warranty, delivery and instruction detail in Russian. We write titles, specification tables and compatibility notes natively, including the terms buyers actually type."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect EAC conformity for electrical and electronic goods, Russian labelling and instructions, energy and safety documentation where relevant, and warranty arrangements that work for Russian buyers. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "How do sanctions, payments and supply affect selling?",
    "a": "They can be decisive. Banking, payment settlement, component and finished-goods supply, brand authorisation and cross-border shipping restrictions change, and some routes no longer work. We check entity, payment and supply feasibility for your situation first, and say plainly if a compliant route is not currently workable."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually content and comparison: thin specifications, unclear warranty or compatibility, or price and availability that lose against established brands. M.Video shoppers compare models quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "Who owns the M.Video account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tv",
    "value": "Curated",
    "label": "Seller onboarding"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Complete",
    "label": "Specification data"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "EAC-ready",
    "label": "Compliance file"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & service"
  }
];

const heroChecks = [
  "Honest model first: seller onboarding is curated and a workable Russian entity, tax, payment and supply route is a prerequisite under current sanctions and banking restrictions — we test that before promising a launch, and acceptance is never guaranteed",
  "Russian-language listings written for shoppers comparing model, specification, warranty and delivery terms, with compatibility detail that prevents returns",
  "Pricing modelled after commission, delivery, instalment and returns costs, so a busy peak season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching M.Video with a generic deck and no range-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing EAC, labelling or instruction detail stalling seller setup and listings."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Listings not in Russian",
    "body": "Model titles shoppers cannot search and specifications nobody can compare."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich retail content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sale dependence",
    "body": "Sales only on discount events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Dispatch, delivery and installation times that do not match the listing."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "New Year and sale events arriving with no stock, content or promotion plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Electronics returns and warranty cases unplanned in pricing, turning peak into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Compatibility and warranty questions answered late, denting ratings."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero models out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow models never marked down or re-presented, cash stuck in last year's stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cases, cables, mounts and extended services never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "M.Video Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Russian titles, specifications, attributes and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "M.Video SEO & Discovery",
    "body": "Keyword research for how shoppers search models, brands and specifications in Russian.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Sale events and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "New Year, sale events and seasonal appliance peaks planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and specification content beside established brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Specification clarity, accessory attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by model and season, plus a route across Russian retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Russian shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, EAC and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Russian titles with brand, model and key specification clear",
      "Full specifications, compatibility and what's-in-the-box detail",
      "Warranty, service and safety information stated plainly",
      "Copy written for shoppers comparing across Russian retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, capacity, colour",
      "Category placement matched to M.Video range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal range architecture, core versus promotional models"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by model, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow model markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across Russian electronics retail"
  ],
  [
    "Customer service coordination in Russian within retail response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Warranty and returns handling with root-cause tracking by model"
  ],
  [
    "Promotion and sale-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Russian shopper search behaviour",
    "Title optimization with model and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Russian retail ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Russian marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and services"
  ],
  [
    "Campaign timing built around New Year, sales and seasonal peaks",
    "Retail-grade creative and Russian copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and warranty rate",
    "Channel-level budget split across M.Video and other Russian channels",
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
    "Returns and warranty tracking with cause analysis by model",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Russian retail competitors"
  ],
  [
    "EAC, labelling and product-data maintenance",
    "Sale-event and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A phone, tablet, mouse, stylus and earbuds case on a desk",
    "title": "Specification comparison"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Audio category edit"
  },
  {
    "img": "/images/cs-vac-hero.webp",
    "alt": "A woman carrying a white canister vacuum cleaner in a living room",
    "title": "Home appliances in use"
  },
  {
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones and portable speakers on wooden store shelves",
    "title": "Headphones & speakers"
  },
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "An audio store display of headphones and round speakers",
    "title": "Retail audio display"
  },
  {
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Colourful headphones and speakers mounted on a slatted wall",
    "title": "Colour-variant presentation"
  },
  {
    "img": "/images/ind-ind-electronics.webp",
    "alt": "A retail wall display of headphones, speakers and audio accessories",
    "title": "Accessories wall"
  },
  {
    "img": "/images/usa-ind-electronics.webp",
    "alt": "Dark retail shelves lined with headphones and cameras",
    "title": "Premium tech range"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for home and tech lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and sale-event creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led models"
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
      "Price against comparable Russian retail ranges",
      "Range architecture, core models beside promotional heroes",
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
      "Ratings and responsive Russian-language care",
      "Warranty and delivery promises kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal range drops shoppers return for",
      "Accessory and consumable replenishment",
      "Reliability that earns the second purchase"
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
    "title": "Retail Calendar",
    "items": [
      "New Year, sale events and seasonal peaks planned ahead",
      "Ranges built around seasonal appliance demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by model, not blanket cuts",
      "Price monitoring across Russian channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-model support inside event traffic"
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
    "body": "Onboarding readiness, entity and supply feasibility, range fit, catalogue quality, EAC file, pricing, imagery and warranty. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Russian keyword research, competitor range analysis, plus a margin model with commission and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the electronics retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sale events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and warranty monitored weekly, then scaling — more categories, or adjacent Russian channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue, EAC and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — Russian specifications, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "M.Video SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for New Year and sale events."
  },
  {
    "goal": "Protect ratings",
    "fit": "Russian-language care, dispatch discipline and warranty promises kept."
  },
  {
    "goal": "Clear slow models",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Russian retail",
    "fit": "Multi-channel strategy across M.Video, Avito and VK Market on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-tv",
    "title": "Electronics Retail Focus",
    "body": "M.Video shoppers compare on specification, warranty and price, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with M.Video; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Russian product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Compliance Readiness",
    "body": "EAC, labelling and warranty files mapped before onboarding, not during it."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "New Year and sale events planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "M.Video alongside Avito and VK Market, with catalogue and pricing kept in harmony."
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
    "name": "Cadence Audio",
    "sub": "M.Video — headphones & audio",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones, a phone, a smartwatch and a closed laptop on a desk",
    "gallery": "Cadence specification rebuild",
    "challenge": "Strong product, thin content: no Russian specification tables and imagery that lost every grid comparison.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings with full Russian specifications and retail-grade imagery, then plan New Year stock a quarter out.",
    "result": "Conversion and peak sell-through up, with returns down on core models.",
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
    "name": "NordSound",
    "sub": "M.Video — audio & accessories",
    "img": "/images/uk-case-vac.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "gallery": "NordSound seasonal range edit",
    "challenge": "Slow variants tying up cash and seasonal peaks missed because drops were never ready.",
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
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "VoltEdge Accessories",
    "sub": "M.Video — cables, cases & power",
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers, a mouse and power accessories in an organiser case",
    "gallery": "VoltEdge deal-event creative",
    "challenge": "Sales only on sale events, with accessories unattached to main devices and hero lines out of stock in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning, and promotion timing matched to the retail calendar.",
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
    <div className="mvd-card-head">
      <span className="mvd-tile mvd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mvd-list-card">
      <div className="mvd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MVideoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mvd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-tv">M.Video Seller Management</Pill>
              <h1>M.Video Seller Management for Electronics Brands in Russia</h1>
              <p className="lead">M.Video is one of Russia's best-known electronics and household-appliance retailers, with stores, a major online shop and a marketplace for third-party sellers under the same trusted fascia. Shoppers arrive comparing specifications, warranty and instalment terms — and seller routes are curated rather than open. We prepare brands for that bar and run the catalogue like an electronics concession, peak season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mvd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an M.Video audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mvd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="Shelves of headphones, speakers and audio accessories in an electronics store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mvd-hero-stats">
                {heroStats.map((s) => (
                  <div className="mvd-hero-stat" key={s.label}>
                    <span className="mvd-hero-stat-icon">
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
      <section className="section mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>M.Video seller challenges we solve</h2>
            <p className="lead">M.Video rewards brands that fit its electronics architecture and can service shoppers who expect retail-grade warranty and delivery. Most stalled sellers have an onboarding, specification or service problem long before price is the issue.</p>
          </div>
          <div className="mvd-prob-grid">
            {problems.map((pr) => (
              <article className="mvd-prob-card" key={pr.title}>
                <span className="mvd-tile mvd-tile-orange mvd-tile-lg">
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
      <section className="section section-soft mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our M.Video services</h2>
            <p className="lead">Eight services covering the whole electronics operation. On M.Video, seller acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mvd-services-grid">
            {services.map((sv) => (
              <article className="mvd-service-card" key={sv.num}>
                <p className="mvd-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mvd-closing">Selling electronics in Russia elsewhere too? See <Link href="/avito-seller-management/">Avito</Link>, <Link href="/vk-market-seller-management/">VK Market</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and service speed are the two things that most often hold an electronics seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mvd-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to M.Video.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and specification-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="mvd-ops-grid">
            {catalogCards.map((c) => (
              <article className="mvd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mvd-closing">On the last few brands we reviewed, most listings had no proper Russian specification table. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>M.Video search &amp; organic visibility</h2>
            <p className="lead">M.Video discovery mixes site search, category browsing, promotions and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mvd-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>M.Video advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on sale events, seasonal campaigns and sponsored visibility where eligible. Timing them to the retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mvd-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in electronics comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mvd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mvd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mvd-bullets-card">
            <div className="mvd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mvd-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mvd-page mvd-navy">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on M.Video, specification clarity, warranty confidence and availability do much of the selling.</p>
          </div>
          <div className="mvd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mvd-journey-item">
                <h4 className="mvd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mvd-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mvd-conv-grid">
            {conversionCards.map((c) => (
              <article className="mvd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mvd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mvd-closing mvd-closing-navy">A brand that only trades on sale events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and warranty outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The electronics calendar concentrates around New Year, sale events, back-to-school, summer cooling and autumn heating seasons. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="mvd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mvd-timeline-item">
                <h4 className="mvd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mvd-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mvd-ops-grid">
            {campaignCards.map((c) => (
              <article className="mvd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mvd-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating a sale event as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our M.Video growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="mvd-steps-grid">
            {steps.map((st) => (
              <article className="mvd-step-card" key={st.num}>
                <p className="mvd-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mvd-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>M.Video services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="mvd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mvd-compare-row${i % 2 === 1 ? " mvd-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for M.Video</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mvd-why-grid">
            {whyUs.map((w) => (
              <article className="mvd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>M.Video results &amp; case studies</h2>
            <p className="lead">Three electronics brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mvd-case-grid">
            {cases.map((c) => (
              <article className="mvd-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mvd-case-sub">{c.sub}</p>
                <Image className="mvd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mvd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mvd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mvd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mvd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mvd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mvd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mvd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mvd-case-btns">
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
      <section className="section mvd-page">
        <div className="container">
          <div className="mvd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>M.Video FAQs</h2>
            <p className="lead">Eight questions that come up in most M.Video conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mvd-page final-cta-blue mvd-cta">
        <div className="container">
          <h2>Find out what your brand could do on M.Video</h2>
          <p className="lead">Book an M.Video audit. We will review onboarding readiness, range fit, Russian-language catalogue quality, EAC compliance, pricing, imagery, delivery, warranty and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mvd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an M.Video audit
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
