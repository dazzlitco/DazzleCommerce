import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "Boulanger Seller Management Agency | France Appliance & Electronics Growth",
  description: "Boulanger seller management for appliance and electronics brands in France: curated marketplace onboarding, French catalogue content, energy-label compliance, promotions and service operations.",
  alternates: { canonical: "https://dazzlecommerce.com/boulanger-seller-management/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/boulanger-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Boulanger Seller Management Agency | France Appliance & Electronics Growth",
    description: "Boulanger seller management for appliance and electronics brands in France: curated marketplace onboarding, French catalogue content, energy-label compliance, promotions and service operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Boulanger Seller Management Agency | France Appliance & Electronics Growth",
    description: "Boulanger seller management for appliance and electronics brands in France: curated marketplace onboarding, French catalogue content, energy-label compliance, promotions and service operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Boulanger?",
    "a": "No. Boulanger is a curated French appliance and electronics retailer, and marketplace acceptance, category access and range fit sit with Boulanger. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Boulanger fees work?",
    "a": "Expect category-dependent commission and possible service or fulfilment costs under the terms Boulanger offers you; rates are agreed per seller and category rather than published as one flat tariff. We model net margin per product on the actual terms before any range is committed."
  },
  {
    "q": "What do we need for France specifically?",
    "a": "Plan for an EU or French VAT setup as applicable, French-language listings and customer care, energy labelling where relevant, and producer-responsibility registrations — WEEE/DEEE for electrical equipment, batteries and packaging EPR. We map them for your range before applying."
  },
  {
    "q": "What categories fit Boulanger best?",
    "a": "Large and small appliances, TV and audio, computing, phones, smart home and related accessories with a clear specification and service story. Lines outside home technology rarely fit; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually specification and total-cost clarity: missing dimensions, energy class or compatibility, weak imagery, or delivery and installation terms that lose against established brands. Boulanger shoppers compare carefully on big-ticket items."
  },
  {
    "q": "Who handles delivery, installation and returns?",
    "a": "That depends on the model agreed with Boulanger, but delivery, installation, old-appliance removal and after-sales expectations are high in French appliance retail. We coordinate operations so the service promised on the listing is the service delivered."
  },
  {
    "q": "Who owns the Boulanger account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Boulanger alongside Darty and Amazon.fr?",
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
    "value": "Appliances",
    "label": "French specialism"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Service-led",
    "label": "Delivery & installation"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Peak sell-through"
  }
];

const heroChecks = [
  "Honest model first: Boulanger marketplace access is curated, not open registration — category fit and service capability decide acceptance, and Boulanger makes that call",
  "Catalogue written in French for shoppers comparing specification, energy class and total cost, with delivery and installation promises kept honest",
  "Pricing modelled after commission, fulfilment, returns and French EPR costs, so a busy soldes period is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Boulanger with a generic deck and no category-fit or service case, then hearing nothing back."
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
    "body": "Specification and installation questions answered late or in English only."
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
    "title": "Boulanger Account Management",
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
    "title": "Boulanger SEO & Discovery",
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
      "Category placement matched to Boulanger's range architecture",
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
    "Channel-level budget split across Boulanger and other French channels",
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
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen appliances"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse and stylus on a desk beside a keyboard",
    "title": "Computing & phones"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Audio & TV accessories"
  },
  {
    "img": "/images/fur-insight-retention.webp",
    "alt": "A living room with an orange sofa and a wall-mounted TV",
    "title": "Home entertainment"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop and phone",
    "title": "Audio range presentation"
  },
  {
    "img": "/images/lon-case-vac.webp",
    "alt": "Black over-ear headphones against a yellow background",
    "title": "Headphone hero imagery"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Delivery service"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery truck being unloaded outside a stone building",
    "title": "Large-appliance logistics"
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
  "Delivery / installation check",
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
      "Returns and warranty process explained before purchase"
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
    "fit": "Boulanger SEO plus category placement and attribute completeness."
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
    "fit": "French customer care, delivery discipline and installation promises kept."
  },
  {
    "goal": "Clear end-of-line models",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across France",
    "fit": "Multi-channel strategy across Boulanger, Darty and Amazon.fr on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "French Appliance Focus",
    "body": "Boulanger shoppers compare on specification, energy class and service, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Boulanger; we prepare you properly and say so before you spend anything."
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
    "body": "Boulanger alongside Darty and Amazon.fr, with catalogue and pricing kept in harmony."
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
    "name": "Sonore Audio",
    "sub": "Boulanger — headphones & audio",
    "img": "/images/elc-insight-seo.webp",
    "alt": "A desk with a monitor, keyboard and headphones under pink light",
    "gallery": "Sonore specification rebuild",
    "challenge": "Strong product, thin content: no specification tables and imagery that lost every grid comparison.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings in French with full specifications and retail-grade imagery, then plan Black Friday stock a quarter out.",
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
    "name": "Cuisine Claire",
    "sub": "Boulanger — small kitchen appliances",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "Cuisine Claire seasonal range edit",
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
    "name": "Foyer Connecté",
    "sub": "Boulanger — smart home & accessories",
    "img": "/images/lon-case-kitchenary.webp",
    "alt": "A bright kitchen with red cookware on a gas hob",
    "gallery": "Foyer Connecté deal-event creative",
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
    <div className="blg-card-head">
      <span className="blg-tile blg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="blg-list-card">
      <div className="blg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BoulangerSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero blg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Boulanger Seller Management</Pill>
              <h1>Boulanger Seller Management for Appliance Brands in France</h1>
              <p className="lead">Boulanger is France's appliance and electronics specialist — stores, services and a curated marketplace — and third-party access is selected rather than open. Category fit, specification quality and service capability decide who trades, and presentation decides who sells. We prepare brands for that bar and run the catalogue like a French appliance concession, soldes included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row blg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Boulanger audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="blg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="A retail display of headphones, audio devices and speakers on shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="blg-hero-stats">
                {heroStats.map((s) => (
                  <div className="blg-hero-stat" key={s.label}>
                    <span className="blg-hero-stat-icon">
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
      <section className="section blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Boulanger seller challenges we solve</h2>
            <p className="lead">Boulanger rewards brands that fit its home-technology architecture and can service French shoppers at retail speed. Most stalled sellers have an onboarding, specification or delivery problem long before price is the issue.</p>
          </div>
          <div className="blg-prob-grid">
            {problems.map((pr) => (
              <article className="blg-prob-card" key={pr.title}>
                <span className="blg-tile blg-tile-orange blg-tile-lg">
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
      <section className="section section-soft blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Boulanger services</h2>
            <p className="lead">Eight services covering the whole French appliance operation. On Boulanger, acceptance, specification depth and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="blg-services-grid">
            {services.map((sv) => (
              <article className="blg-service-card" key={sv.num}>
                <p className="blg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="blg-closing">Selling in France elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider French picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and delivery and installation reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="blg-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Boulanger.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and specification-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="blg-ops-grid">
            {catalogCards.map((c) => (
              <article className="blg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="blg-closing">On the last few appliance brands we took on, most listings had no dimension or energy information. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Boulanger search &amp; organic visibility</h2>
            <p className="lead">Boulanger discovery mixes site search, category browsing, deal events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="blg-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Boulanger advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Boulanger centre on soldes, deal events and sponsored visibility where eligible. Timing them to the French retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="blg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in appliance comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="blg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="blg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="blg-bullets-card">
            <div className="blg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="blg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section blg-page blg-navy">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Boulanger, specification clarity, price and service do much of the selling.</p>
          </div>
          <div className="blg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="blg-journey-item">
                <h4 className="blg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right blg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="blg-conv-grid">
            {conversionCards.map((c) => (
              <article className="blg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list blg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="blg-closing blg-closing-navy">A brand that only trades during soldes quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  blg-page">
        <div className="container">
          <div className="blg-head">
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
      <section className="section blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The French retail calendar concentrates around soldes, rentrée, Black Friday and Christmas. Planning range, stock and delivery capacity around them decides a large share of the year.</p>
          </div>
          <div className="blg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="blg-timeline-item">
                <h4 className="blg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right blg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="blg-ops-grid">
            {campaignCards.map((c) => (
              <article className="blg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="blg-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating soldes as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Boulanger growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="blg-steps-grid">
            {steps.map((st) => (
              <article className="blg-step-card" key={st.num}>
                <p className="blg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="blg-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Boulanger services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="blg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`blg-compare-row${i % 2 === 1 ? " blg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Boulanger</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="blg-why-grid">
            {whyUs.map((w) => (
              <article className="blg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Boulanger results &amp; case studies</h2>
            <p className="lead">Three appliance brands in France with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="blg-case-grid">
            {cases.map((c) => (
              <article className="blg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="blg-case-sub">{c.sub}</p>
                <Image className="blg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="blg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="blg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="blg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="blg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="blg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="blg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="blg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row blg-case-btns">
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
      <section className="section blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Boulanger FAQs</h2>
            <p className="lead">Eight questions that come up in most Boulanger conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section blg-page final-cta-blue blg-cta">
        <div className="container">
          <h2>Find out what your brand could do on Boulanger</h2>
          <p className="lead">Book a Boulanger audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row blg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Boulanger audit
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
