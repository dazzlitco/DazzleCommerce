import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Prom.ua Seller Management Agency | Ukraine Marketplace Growth",
  description: "Prom.ua seller management for brands selling in Ukraine: Ukrainian-language listings, B2B and B2C catalogue, local entity and tax readiness, logistics and promotions.",
  alternates: { canonical: "https://dazzlecommerce.com/prom-ua-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/prom-ua-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Prom.ua Seller Management Agency | Ukraine Marketplace Growth",
    description: "Prom.ua seller management for brands selling in Ukraine: Ukrainian-language listings, B2B and B2C catalogue, local entity and tax readiness, logistics and promotions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prom.ua Seller Management Agency | Ukraine Marketplace Growth",
    description: "Prom.ua seller management for brands selling in Ukraine: Ukrainian-language listings, B2B and B2C catalogue, local entity and tax readiness, logistics and promotions.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign brand sell on Prom.ua directly?",
    "a": "In practice you need a workable local setup — a Ukrainian entity or a local partner/importer, hryvnia pricing, local payment and returns handling, and tax registration where required. We map the route for your situation before building anything, and we cannot guarantee account acceptance or category access, which sit with the platform."
  },
  {
    "q": "How do Prom.ua fees work?",
    "a": "Costs typically combine a subscription or placement model with category-dependent charges and any paid promotion you choose, and they change over time. Rather than quote generic rates, we model net margin per product on the current terms for your category, including delivery, returns and payment costs."
  },
  {
    "q": "Do listings need to be in Ukrainian?",
    "a": "Yes — Ukrainian is the language of the storefront and of most buyer search, and listings are expected to comply with Ukrainian language requirements for consumer information. We write titles and content in Ukrainian first and treat any other language version as secondary."
  },
  {
    "q": "How does delivery work during the war?",
    "a": "Carrier networks still operate across much of Ukraine, but routes, times and service areas change, and some areas cannot be served reliably or at all. We set delivery promises by region, monitor carrier performance, and tell buyers the truth at checkout rather than apologising afterwards."
  },
  {
    "q": "Is Prom.ua B2B or B2C?",
    "a": "Both. Consumers buy home, electronics, clothing and more, while businesses source equipment, auto parts, building materials and supplies — often in quantity and expecting invoices and specification detail. We structure the catalogue so each audience finds its own path."
  },
  {
    "q": "Why are our products listed but not selling?",
    "a": "Usually discoverability and trust: titles missing the Ukrainian search terms buyers use, thin attributes, no delivery or payment clarity, or prices that ignore local competitors. On a broad catalogue marketplace, incomplete listings get buried."
  },
  {
    "q": "Who owns the Prom.ua account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business or your local entity. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run Prom.ua alongside Rozetka or our own store?",
    "a": "Yes. One catalogue and stock pool can serve several Ukrainian channels, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-language",
    "value": "Ukrainian",
    "label": "Listings & search"
  },
  {
    "icon": "fa-solid fa-industry",
    "value": "B2B + B2C",
    "label": "Two buying motions"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Honest",
    "label": "Delivery promises"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Catalogue sell-through"
  }
];

const heroChecks = [
  "Ukrainian-first listings: titles, attributes and descriptions written for how Ukrainian buyers actually search, not machine-translated afterthoughts",
  "B2B and B2C handled as two buying motions — retail presentation for consumers, specification, quantity and invoice readiness for business buyers",
  "Local entity, tax and payment questions mapped before launch, and delivery promises set region by region rather than copied from a peacetime playbook"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "Listings in the wrong language",
    "body": "Titles and descriptions translated word-for-word, missing the Ukrainian terms buyers actually type."
  },
  {
    "icon": "fa-solid fa-building",
    "title": "No local entity plan",
    "body": "Launching before deciding who imports, invoices, pays tax and handles returns in Ukraine."
  },
  {
    "icon": "fa-solid fa-industry",
    "title": "B2B buyers ignored",
    "body": "No quantity pricing, specifications or invoice readiness for the business half of demand."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises copied blindly",
    "body": "Peacetime delivery times promised into regions where routes have changed or stopped."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in catalogue search",
    "body": "Thin attributes and generic titles buried under complete competitor listings."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without local costs",
    "body": "Hryvnia prices set from a foreign price list, ignoring fees, delivery and returns."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the bar",
    "body": "Supplier packshots with no scale, specification or in-use context to build trust."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stock that is not really there",
    "body": "Listings live for products that cannot be replenished or shipped on the stated terms."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow buyer responses",
    "body": "Questions answered late in the wrong language, denting ratings and conversion."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns unplanned",
    "body": "No local returns route or cost allowance, so the first returns erase the margin."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal peaks missed",
    "body": "Back-to-school, heating season and holidays arriving with no stock or content plan."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never repriced or re-presented while cash sits in the wrong stock."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Prom.ua Account Management",
    "body": "Store setup, category placement and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Ukrainian titles, attributes and specifications completed for B2B and B2C buyers."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Prom.ua SEO & Discovery",
    "body": "Keyword research in Ukrainian for how buyers search products, brands and specs.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Paid placement and promotion mechanics where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-building",
    "title": "B2B Sales Readiness",
    "body": "Quantity offers, specification sheets and invoice-ready processes for business buyers."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that builds trust with buyers who cannot inspect the product.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery clarity, payment options and bundles that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and region, plus a route across Ukrainian channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Ukrainian buyer search behaviour",
      "Competitor range and hryvnia price analysis in your category",
      "Category, attribute and documentation requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Ukrainian titles with product, brand and key specification clear",
      "Full specifications, compatibility and quantity options for B2B",
      "Delivery, payment and returns terms stated plainly by region",
      "Copy written for buyers comparing across Ukrainian marketplaces"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way buyers filter — size, capacity, compatibility",
      "Category placement matched to how Prom.ua organises its catalogue",
      "Separate presentation paths for retail and wholesale offers",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and region",
      "Returns-reason analysis feeding listing fixes",
      "Slow line repricing and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — store setup, categories and brand presentation",
    "Catalogue maintenance, Ukrainian content and seasonal refreshes included",
    "Pricing and competitor monitoring across Ukrainian marketplaces"
  ],
  [
    "Buyer service coordination in Ukrainian within response standards",
    "Operational monitoring — dispatch, carrier performance and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and paid-placement maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Ukrainian search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds catalogue filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Ukrainian ranges",
    "Seasonal content refreshed ahead of peak demand",
    "Competitor tracking across Ukrainian marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Paid placement tested by category against net margin",
    "Promotion and discount construction by margin and stock position",
    "Bundle and quantity pricing for business buyers"
  ],
  [
    "Campaign timing built around Ukrainian seasonal demand",
    "Ukrainian creative and copy for every campaign",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Budget split across Prom.ua and other Ukrainian channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and buyer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across local marketplace competitors"
  ],
  [
    "Documentation, labelling and product-data maintenance",
    "Campaign and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cardboard boxes, pouches and packaging materials stacked on pallets",
    "title": "Wholesale & packaging"
  },
  {
    "img": "/images/aut-insight-seo.webp",
    "alt": "A car brake disc and hub assembly in a workshop",
    "title": "Auto parts & fitment"
  },
  {
    "img": "/images/b2b-demand.webp",
    "alt": "Two businessmen discussing a laptop at a meeting table",
    "title": "B2B buyer conversations"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and sculptural armchairs",
    "title": "Home & furniture imagery"
  },
  {
    "img": "/images/ind-cross-hub.webp",
    "alt": "An aerial view of a container terminal and warehouse roofs",
    "title": "Import & logistics planning"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Order packing operations"
  },
  {
    "img": "/images/b2b-conversion.webp",
    "alt": "Three colleagues reviewing documents together in an office",
    "title": "Pricing & terms review"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Last-mile delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that shows the product clearly, not just packshots",
    "Specification and scale graphics that prevent returns",
    "Quantity, packaging and pallet information for B2B lines",
    "Lifestyle context for consumer categories"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal campaign and promotion creative in Ukrainian",
    "Brand presentation maintained across the catalogue",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search in Ukrainian",
  "Product page",
  "Delivery check",
  "Repeat & B2B orders"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Hryvnia price against comparable Ukrainian ranges",
      "Retail and wholesale offers presented without confusion",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives catalogue comparison",
      "Specification and compatibility clarity",
      "Stock availability kept honest by region"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive Ukrainian buyer care",
      "Delivery promises that match carrier reality",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges buyers return for",
      "Consumable and spare-part replenishment",
      "B2B relationships that reorder on schedule"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Entity & tax",
  "Catalogue ready",
  "Store launch",
  "Seasonal peak",
  "Review & expand"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Ukrainian Retail Calendar",
    "items": [
      "Back-to-school, heating season and holidays planned ahead",
      "Ranges built around seasonal and reconstruction demand",
      "Stock and carrier planning against realistic delivery capacity"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount construction with modelled net margin",
      "Quantity pricing that wins business orders profitably",
      "Price monitoring across Ukrainian channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Paid visibility scaled for demand windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside campaign traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Peak",
    "items": [
      "Net margin after fees, delivery and returns",
      "Sell-through quality by region and audience",
      "Learnings fed into the next seasonal plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Entity and tax readiness, catalogue quality, Ukrainian content, pricing, imagery, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Ukrainian keyword research, competitor analysis, plus a margin model with fees, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Ukrainian seasonal demand, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, language and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Paid visibility and promotions timed to demand, scaled into it."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent Ukrainian channels."
  }
];

const fitRows = [
  {
    "goal": "Launch in Ukraine properly",
    "fit": "Entity, tax and catalogue readiness before the store goes live."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — Ukrainian titles, specifications, imagery and variants."
  },
  {
    "goal": "Improve catalogue discovery",
    "fit": "Prom.ua SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Win business buyers",
    "fit": "Quantity offers, specification detail and invoice-ready processes."
  },
  {
    "goal": "Set honest delivery promises",
    "fit": "Region-by-region carrier planning that reflects current routes."
  },
  {
    "goal": "Protect ratings",
    "fit": "Ukrainian buyer care, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Repricing, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Ukraine",
    "fit": "Multi-channel strategy across Prom.ua and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-language",
    "title": "Ukrainian-First Content",
    "body": "Listings written for Ukrainian search and buyers, not translated as an afterthought."
  },
  {
    "icon": "fa-solid fa-industry",
    "title": "B2B + B2C Fluency",
    "body": "We run both buying motions on one catalogue without confusing either audience."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Honest Logistics",
    "body": "Delivery promises set by region against current carrier reality, wartime included."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Entity & Tax Mapped First",
    "body": "Local setup questions answered before launch, not discovered mid-trading."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, especially for business buyers."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Prom.ua alongside other Ukrainian channels, catalogue and pricing in harmony."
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
    "name": "Dnipro Parts Supply",
    "sub": "Prom.ua — auto parts, B2B & B2C",
    "img": "/images/aut-acquisition.webp",
    "alt": "A mechanic working on a car engine in a workshop",
    "gallery": "Fitment catalogue rebuild",
    "challenge": "Thousands of parts listed without fitment data, so workshops could not confirm compatibility and bought elsewhere.",
    "services": "Catalogue, Ukrainian content and B2B readiness.",
    "strategy": "Rebuild listings with vehicle fitment attributes, quantity pricing and invoice-ready ordering for trade buyers.",
    "result": "More trade orders and fewer compatibility returns on core lines.",
    "metrics": [
      {
        "value": "More",
        "label": "Trade orders"
      },
      {
        "value": "Fewer",
        "label": "Fitment returns"
      },
      {
        "value": "Higher",
        "label": "Repeat buying"
      }
    ]
  },
  {
    "name": "Kyiv Sound & Tech",
    "sub": "Prom.ua — consumer electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones, a phone, a smartwatch and a closed laptop on a desk",
    "gallery": "Specification-led relaunch",
    "challenge": "Strong products buried under thin translated listings with no delivery clarity by region.",
    "services": "Ukrainian listings, imagery and delivery planning.",
    "strategy": "Rewrite titles and specifications in Ukrainian, rebuild imagery, and set honest region-by-region delivery terms.",
    "result": "Visibility and conversion up, with delivery complaints down.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Delivery complaints"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Lviv Home Goods",
    "sub": "Prom.ua — kitchen & home",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "gallery": "Seasonal range edit",
    "challenge": "Sales only on discount, with slow variants tying up cash and seasonal demand missed.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level repricing, seasonal ranges planned ahead, and bundle offers on aged stock.",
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
    <div className="prm-card-head">
      <span className="prm-tile prm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="prm-list-card">
      <div className="prm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PromUaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero prm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Prom.ua Seller Management</Pill>
              <h1>Prom.ua Seller Management for Brands Selling in Ukraine</h1>
              <p className="lead">Prom.ua is one of Ukraine's best-known marketplaces, and it works differently from a pure consumer storefront: the same catalogue can serve household buyers and businesses sourcing equipment, parts and supplies in quantity. That breadth is the opportunity and the trap — listings written for one audience, in the wrong language, with delivery promises nobody checked, quietly underperform. We build and run Prom.ua stores in Ukrainian, priced in hryvnia with local costs modelled in, and honest about what wartime logistics can and cannot promise.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row prm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Prom.ua audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="prm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A forklift moving palletised stock down a warehouse aisle lined with shelving"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="prm-hero-stats">
                {heroStats.map((s) => (
                  <div className="prm-hero-stat" key={s.label}>
                    <span className="prm-hero-stat-icon">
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
      <section className="section prm-page">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Prom.ua seller challenges we solve</h2>
            <p className="lead">Prom.ua rewards complete Ukrainian catalogues, honest delivery terms and offers that work for both households and businesses. Most stalled sellers have a language, entity or logistics problem long before price is the issue.</p>
          </div>
          <div className="prm-prob-grid">
            {problems.map((pr) => (
              <article className="prm-prob-card" key={pr.title}>
                <span className="prm-tile prm-tile-orange prm-tile-lg">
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
      <section className="section section-soft prm-page">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Prom.ua services</h2>
            <p className="lead">Eight services covering the whole Ukrainian operation. Local setup, language and delivery realism gate everything else, so that is where the work starts.</p>
          </div>
          <div className="prm-services-grid">
            {services.map((sv) => (
              <article className="prm-service-card" key={sv.num}>
                <p className="prm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="prm-closing">Selling elsewhere in Ukraine too? See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft prm-page">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Ukrainian buyer service and delivery honesty are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="prm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Prom.ua.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section prm-page">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Ukrainian search, attribute filtering and B2B specification needs all judge the listing before the buyer does.</p>
          </div>
          <div className="prm-ops-grid">
            {catalogCards.map((c) => (
              <article className="prm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="prm-closing">On the last few catalogues we took on, most listings were missing the attributes buyers filter by. Completing them is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft prm-page">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Prom.ua search &amp; organic visibility</h2>
            <p className="lead">Prom.ua discovery mixes catalogue search, category browsing, paid placement and seasonal demand. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="prm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  prm-page">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Prom.ua advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Prom.ua centre on placement, promotions and seasonal campaigns. Timing them to Ukrainian demand matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="prm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC & paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft prm-page">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in catalogue comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="prm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="prm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="prm-bullets-card">
            <div className="prm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="prm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section prm-page prm-navy">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Prom.ua, language, specification clarity and delivery honesty do much of the selling.</p>
          </div>
          <div className="prm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="prm-journey-item">
                <h4 className="prm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right prm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="prm-conv-grid">
            {conversionCards.map((c) => (
              <article className="prm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list prm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="prm-closing prm-closing-navy">A store that promises delivery it cannot make trains buyers to distrust every listing. Honest terms convert better than optimistic ones.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  prm-page">
        <div className="container">
          <div className="prm-head">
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
      <section className="section prm-page">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Ukrainian demand concentrates around back-to-school, heating season, holidays and reconstruction needs. Planning range, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="prm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="prm-timeline-item">
                <h4 className="prm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right prm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="prm-ops-grid">
            {campaignCards.map((c) => (
              <article className="prm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="prm-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating heating season as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft prm-page">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Prom.ua growth process</h2>
            <p className="lead">Six steps. Entity readiness, language and catalogue quality sit at the front, because nothing else can start until the store is legal, readable and shoppable.</p>
          </div>
          <div className="prm-steps-grid">
            {steps.map((st) => (
              <article className="prm-step-card" key={st.num}>
                <p className="prm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="prm-closing">Promoting a thin, mistranslated catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section prm-page">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Prom.ua services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="prm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`prm-compare-row${i % 2 === 1 ? " prm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft prm-page">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Prom.ua</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="prm-why-grid">
            {whyUs.map((w) => (
              <article className="prm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section prm-page">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Prom.ua results &amp; case studies</h2>
            <p className="lead">Three Ukrainian sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="prm-case-grid">
            {cases.map((c) => (
              <article className="prm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="prm-case-sub">{c.sub}</p>
                <Image className="prm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="prm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="prm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="prm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="prm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="prm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="prm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="prm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row prm-case-btns">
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
      <section className="section prm-page">
        <div className="container">
          <div className="prm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Prom.ua FAQs</h2>
            <p className="lead">Eight questions that come up in most Prom.ua conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section prm-page final-cta-blue prm-cta">
        <div className="container">
          <h2>Find out what your brand could do on Prom.ua</h2>
          <p className="lead">Book a Prom.ua audit. We will review entity and tax readiness, catalogue quality, Ukrainian content, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row prm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Prom.ua audit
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
