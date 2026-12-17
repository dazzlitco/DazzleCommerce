import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "Darty Seller Management Agency | France Appliance & Electronics Growth",
  description: "Darty seller management for appliance and electronics brands in France: curated Fnac Darty marketplace onboarding, French catalogue content, service-led operations, promotions and compliance.",
  alternates: { canonical: "https://dazzlecommerce.com/darty-seller-management/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/darty-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Darty Seller Management Agency | France Appliance & Electronics Growth",
    description: "Darty seller management for appliance and electronics brands in France: curated Fnac Darty marketplace onboarding, French catalogue content, service-led operations, promotions and compliance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Darty Seller Management Agency | France Appliance & Electronics Growth",
    description: "Darty seller management for appliance and electronics brands in France: curated Fnac Darty marketplace onboarding, French catalogue content, service-led operations, promotions and compliance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Darty?",
    "a": "No. Darty is a curated French appliance and electronics retailer within the Fnac Darty group, and marketplace acceptance, category access and range fit sit with Darty. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Darty fees work?",
    "a": "Expect category-dependent commission and possible service or fulfilment costs under the terms Darty offers you; rates are agreed per seller and category rather than published as one flat tariff. We model net margin per product on the actual terms before any range is committed."
  },
  {
    "q": "What do we need for France specifically?",
    "a": "Plan for an EU or French VAT setup as applicable, French-language listings and customer care, energy labelling where relevant, and producer-responsibility registrations — WEEE/DEEE for electrical equipment, batteries and packaging EPR. We map them for your range before applying."
  },
  {
    "q": "What categories fit Darty best?",
    "a": "Large and small appliances, TV and audio, computing, phones, smart home and accessories with a clear specification and service story. Lines outside home technology rarely fit; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually specification and trust clarity: missing dimensions, energy class or warranty detail, weak imagery, or delivery terms that lose against established brands. Darty shoppers weigh after-sales service heavily on big-ticket items."
  },
  {
    "q": "Who handles delivery, installation and after-sales?",
    "a": "That depends on the model agreed with Darty, but its service reputation — delivery, installation and repair — sets a high bar for marketplace sellers too. We coordinate operations so the service promised on the listing is the service delivered."
  },
  {
    "q": "Who owns the Darty account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Darty alongside Fnac, Boulanger and Amazon.fr?",
    "a": "Yes. One catalogue and stock pool can serve several French channels, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Seller onboarding"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Fnac Darty",
    "label": "Group reach"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Service-led",
    "label": "Trust & after-sales"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Peak sell-through"
  }
];

const heroChecks = [
  "Honest model first: Darty marketplace access is curated within the Fnac Darty group — category fit and service standards decide acceptance, and Darty makes that call",
  "Catalogue written in French for shoppers comparing specification, energy class and after-sales service, with delivery promises kept honest",
  "Pricing modelled after commission, fulfilment, returns and French EPR costs, so a busy soldes period is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Darty with a generic deck and no category-fit or service case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing energy labels, DEEE registration or French documentation stalling seller setup."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product and specification terms French shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich appliance content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during soldes and Black Friday because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Delivery and installation times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Soldes, rentrée and Christmas arriving with no stock, content or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Bulky appliance returns and failed deliveries unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Warranty and installation questions answered late or in English only."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero models out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "End-of-line models never marked down or re-presented, cash stuck in old stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cables, mounts, filters, warranties and consumables never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Darty Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "French titles, specifications, energy data and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Darty SEO & Discovery",
    "body": "Keyword research for how French shoppers search appliances and specifications.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Soldes and deal events plus sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Soldes, rentrée, Black Friday and Christmas planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery, dimension graphics and content that survives comparison.",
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
    "body": "Sell-through by model and season, plus a route across French retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from French shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, energy-label and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "French titles with brand, model and key specification clear",
      "Full dimensions, capacity, energy class and compatibility detail",
      "Warranty, installation and what's-in-the-box information",
      "Copy written for shoppers comparing across French appliance retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — capacity, colour, size",
      "Category placement matched to Darty's range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core models versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by model, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "End-of-line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across French appliance retail"
  ],
  [
    "Customer service coordination in French within retail response standards",
    "Operational monitoring — dispatch, delivery, installation and ratings",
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
    "Keyword research from French shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable French appliance ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across French marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Deal-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories, warranties and consumables"
  ],
  [
    "Campaign timing built around soldes, rentrée and Black Friday",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Channel-level budget split across Darty and other French channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, delivery and installation performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by model and season",
    "Pricing monitoring across French appliance competitors"
  ],
  [
    "Energy-label, DEEE and product-data maintenance",
    "Soldes and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and speakers on shelves",
    "title": "Audio & TV range"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing cameras and electronics in a store aisle",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones against a yellow background",
    "title": "Headphone hero imagery"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle imagery"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse packed in an organiser case",
    "title": "Cables & accessories"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery truck being unloaded outside a stone building",
    "title": "Large-appliance logistics"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed smart plugs and bulbs in an electronics store",
    "title": "Smart-home range"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and capacity graphics that prevent returns",
    "Energy-class and what's-in-the-box visuals",
    "Lifestyle context for appliance lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Soldes and peak-season campaign creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led models"
  ]
];

const journeyLabels = [
  "Search",
  "Specification check",
  "Service check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable French appliance ranges",
      "Range architecture, core models beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification, dimension and energy clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive French customer care",
      "Delivery and installation promises kept",
      "Warranty and returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges shoppers return for",
      "Filter, accessory and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Soldes peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French Retail Calendar",
    "items": [
      "Soldes, rentrée, Black Friday and Christmas planned ahead",
      "Ranges built around seasonal appliance demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by model, not blanket cuts",
      "Price monitoring across French channels during events"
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
      "Net margin after fees, delivery and returns",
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "French keyword research, competitor range analysis, plus a margin model with fees, delivery and EPR costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the French retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deal events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent French channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, energy data, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Darty SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for soldes and Black Friday."
  },
  {
    "goal": "Protect ratings",
    "fit": "French customer care, delivery discipline and service promises kept."
  },
  {
    "goal": "Clear end-of-line models",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across France",
    "fit": "Multi-channel strategy across Darty, Fnac and Amazon.fr on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "French Appliance Focus",
    "body": "Darty shoppers compare on specification, energy class and after-sales service, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Darty; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates big-ticket buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Soldes Calendar Discipline",
    "body": "Soldes, rentrée and Black Friday planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Darty alongside Fnac and Amazon.fr, with catalogue and pricing kept in harmony."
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
    "name": "Cuisine Claire",
    "sub": "Darty — small kitchen appliances",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "Cuisine Claire specification rebuild",
    "challenge": "Strong product, thin content: no dimension or energy detail and imagery that lost every comparison.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings in French with full specifications and retail-grade imagery, then plan soldes stock a quarter out.",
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
    "name": "Sonore Audio",
    "sub": "Darty — headphones & audio",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop and phone",
    "gallery": "Sonore seasonal range edit",
    "challenge": "Slow variants tying up cash and rentrée moments missed because drops were never ready.",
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
    "name": "Maison Connectée",
    "sub": "Darty — smart home & living",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Maison Connectée deal-event creative",
    "challenge": "Sales only on deal events, with accessories unattached and hero models unavailable in peak.",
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
    <div className="dty-card-head">
      <span className="dty-tile dty-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dty-list-card">
      <div className="dty-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DartySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dty-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Darty Seller Management</Pill>
              <h1>Darty Seller Management for Appliance Brands in France</h1>
              <p className="lead">Darty is France's service-led appliance and electronics retailer, part of the Fnac Darty group, and marketplace access is curated rather than open. Category fit, specification quality and after-sales standards decide who trades, and presentation decides who sells. We prepare brands for that bar and run the catalogue like a French appliance concession, soldes included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dty-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Darty audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dty-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/lon-case-kitchenary.webp"
                  alt="A bright kitchen with red cookware on a gas hob and open shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dty-hero-stats">
                {heroStats.map((s) => (
                  <div className="dty-hero-stat" key={s.label}>
                    <span className="dty-hero-stat-icon">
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
      <section className="section dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Darty seller challenges we solve</h2>
            <p className="lead">Darty rewards brands that fit its home-technology architecture and can match its service reputation. Most stalled sellers have an onboarding, specification or delivery problem long before price is the issue.</p>
          </div>
          <div className="dty-prob-grid">
            {problems.map((pr) => (
              <article className="dty-prob-card" key={pr.title}>
                <span className="dty-tile dty-tile-orange dty-tile-lg">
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
      <section className="section section-soft dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Darty services</h2>
            <p className="lead">Eight services covering the whole French appliance operation. On Darty, acceptance, specification depth and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="dty-services-grid">
            {services.map((sv) => (
              <article className="dty-service-card" key={sv.num}>
                <p className="dty-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="dty-closing">Selling in France elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider French picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and delivery and installation reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dty-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Darty.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and specification-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="dty-ops-grid">
            {catalogCards.map((c) => (
              <article className="dty-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dty-closing">On the last few appliance brands we took on, most listings had no warranty or energy information. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Darty search &amp; organic visibility</h2>
            <p className="lead">Darty discovery mixes site search, category browsing, deal events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dty-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Darty advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Darty centre on soldes, deal events and sponsored visibility where eligible. Timing them to the French retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dty-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in appliance comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="dty-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dty-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dty-bullets-card">
            <div className="dty-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dty-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dty-page dty-navy">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Darty, specification clarity, price and service do much of the selling.</p>
          </div>
          <div className="dty-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dty-journey-item">
                <h4 className="dty-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dty-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dty-conv-grid">
            {conversionCards.map((c) => (
              <article className="dty-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dty-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dty-closing dty-closing-navy">A brand that only trades during soldes quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  dty-page">
        <div className="container">
          <div className="dty-head">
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
      <section className="section dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The French retail calendar concentrates around soldes, rentrée, Black Friday and Christmas. Planning range, stock and delivery capacity around them decides a large share of the year.</p>
          </div>
          <div className="dty-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dty-timeline-item">
                <h4 className="dty-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dty-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dty-ops-grid">
            {campaignCards.map((c) => (
              <article className="dty-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dty-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating soldes as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Darty growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="dty-steps-grid">
            {steps.map((st) => (
              <article className="dty-step-card" key={st.num}>
                <p className="dty-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="dty-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Darty services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="dty-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dty-compare-row${i % 2 === 1 ? " dty-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Darty</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="dty-why-grid">
            {whyUs.map((w) => (
              <article className="dty-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Darty results &amp; case studies</h2>
            <p className="lead">Three appliance brands in France with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="dty-case-grid">
            {cases.map((c) => (
              <article className="dty-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dty-case-sub">{c.sub}</p>
                <Image className="dty-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dty-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dty-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dty-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dty-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dty-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dty-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dty-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dty-case-btns">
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
      <section className="section dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Darty FAQs</h2>
            <p className="lead">Eight questions that come up in most Darty conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dty-page final-cta-blue dty-cta">
        <div className="container">
          <h2>Find out what your brand could do on Darty</h2>
          <p className="lead">Book a Darty audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dty-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Darty audit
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
