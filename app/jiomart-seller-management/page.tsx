import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "JioMart Seller Management Agency | India Grocery & General Retail",
  description: "JioMart seller management in India: Reliance retail onboarding, grocery and general-merchandise catalog, pricing, fulfilment and compliance for GST-registered sellers.",
  alternates: { canonical: "https://dazzlecommerce.com/jiomart-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/jiomart-seller-management/", siteName: "Dazzle Commerce",
    title: "JioMart Seller Management Agency | India Grocery & General Retail", description: "JioMart seller management in India: Reliance retail onboarding, grocery and general-merchandise catalog, pricing, fulfilment and compliance for GST-registered sellers.",
  },
  twitter: {
    card: "summary_large_image", title: "JioMart Seller Management Agency | India Grocery & General Retail", description: "JioMart seller management in India: Reliance retail onboarding, grocery and general-merchandise catalog, pricing, fulfilment and compliance for GST-registered sellers.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {
    "q": "What is JioMart?",
    "a": "JioMart is Reliance Retail's online shopping platform in India, grown from grocery and daily needs into fashion, electronics, beauty, home and general merchandise. It sits inside the wider Reliance and Jio ecosystem, with a value-led, household-basket character quite different from premium D2C or fashion-first platforms."
  },
  {
    "q": "Can any brand sell on JioMart?",
    "a": "Sellers register through JioMart's seller programme and are onboarded by category and geography; acceptance, category openings and serviceable areas sit with Reliance and are never guaranteed. We prepare a credible application and catalog, and tell you plainly if your category or price point is a poor fit."
  },
  {
    "q": "What do we need as a seller in India?",
    "a": "Expect an Indian business entity, GST registration, PAN and bank details, and category licences where they apply — FSSAI for food, for example — plus compliant labelling, MRP discipline and a workable returns process. Foreign brands generally need a local entity or an Indian distributor or importer of record; we will not pretend otherwise."
  },
  {
    "q": "How do JioMart fees work?",
    "a": "Plan around category-dependent seller fees or commission under your agreement, plus fulfilment, delivery, returns and any promotion funding. Rates are not one flat public tariff for everyone, so we model net margin per product on your actual terms before a range is committed."
  },
  {
    "q": "Who fulfils JioMart orders?",
    "a": "It depends on category and arrangement — Reliance's store and supply network matters greatly in grocery, while general-merchandise sellers may fulfil through agreed logistics routes. Availability by pincode, dispatch discipline and honest delivery promises are core expectations either way."
  },
  {
    "q": "JioMart, Amazon India or Flipkart?",
    "a": "Usually alongside, not instead. JioMart brings a grocery-habit, value-led household audience and Reliance reach; Amazon and Flipkart bring larger general eCommerce demand and mature seller tools. If your product belongs in a weekly basket at a sharp price, JioMart deserves a serious test."
  },
  {
    "q": "Who owns the account and catalog?",
    "a": "You do — the seller account, catalog and trading history sit with your business. We operate with the access you grant and document everything for handover."
  },
  {
    "q": "Can you run JioMart with our other India channels?",
    "a": "Yes. One catalog and stock pool can serve JioMart, Amazon India, Flipkart, ONDC and your own store, with MRP, offers and pincodes planned so channels stay in harmony."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Reliance",
    "label": "Retail ecosystem"
  },
  {
    "icon": "fa-solid fa-basket-shopping",
    "value": "Grocery",
    "label": "Daily-needs habit"
  },
  {
    "icon": "fa-solid fa-earth-asia",
    "value": "India",
    "label": "Cities & pincodes"
  },
  {
    "icon": "fa-solid fa-indian-rupee-sign",
    "value": "Value",
    "label": "Price-led baskets"
  }
];

const heroChecks = [
  "Honest model first: JioMart is Reliance Retail's platform, grocery-led and value-driven — category fit, pincodes and price architecture decide how far a seller gets",
  "Local entity, GST, licences and labelling prepared before onboarding, not discovered during it",
  "Pricing modelled after category fees, fulfilment, delivery and returns, because value shoppers leave no room for surprises"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-credit-card",
    "title": "No onboarding strategy",
    "body": "Applying with a generic catalog and no category-fit or price case."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Entity and GST gaps",
    "body": "Local registration, licences or labelling missing when Reliance asks."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Premium pricing, value audience",
    "body": "D2C price architecture dropped into a grocery basket unchanged."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Pack sizes wrong",
    "body": "Single units where households buy family packs and combos."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Thin catalog data",
    "body": "Missing weights, ingredients and attributes, invisible in filters."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Pincode availability gaps",
    "body": "Hero lines unavailable where demand actually is."
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "MRP and offer confusion",
    "body": "Discounts that contradict other channels or labelling."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Festive peaks missed",
    "body": "Diwali and regional festivals with no stock or offer plan."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Returns eating margin",
    "body": "General-merchandise returns unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Slow customer care",
    "body": "Delivery and refund questions answered late, ratings suffering."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "No sell-through view",
    "body": "Seasonal stock never re-presented, cash stuck after the festival."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Staples unattached",
    "body": "Refills, combos and consumables never merchandised together."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "JioMart Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, packs, imagery and labelling to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "JioMart SEO & Discovery",
    "body": "Keyword research for how Indian households search daily needs.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Growth",
    "body": "Offers and visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Festive & Peak Management",
    "body": "Diwali, regional festivals and sale events planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Photography & Creative",
    "body": "Clean packshots and value-clear content for mobile grids.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Conversion & Basket Optimization",
    "body": "Pack architecture, combos and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and city, plus a route across India channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Household search and basket behaviour",
      "Competitor price and pack analysis",
      "Category, licence and labelling mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Plain titles with brand, product and pack size",
      "Weights, ingredients, dimensions and shelf life",
      "MRP, offer and delivery clarity up front",
      "Copy for weekly-basket shoppers"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Structure",
    "items": [
      "Variants by size, pack count and flavour",
      "Category placement matched to JioMart architecture",
      "Imagery for small mobile grids",
      "Core staples versus festive heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by line, city and price band",
      "Returns-reason listing fixes",
      "Post-festival markdown cycle",
      "Continuous documented updates"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account, range and brand presentation",
    "Catalog maintenance and seasonal refreshes",
    "Pricing and MRP monitoring across channels"
  ],
  [
    "Customer service coordination",
    "Dispatch, delivery and ratings monitoring",
    "Returns handling with root-cause tracking"
  ],
  [
    "Promotion and offer maintenance",
    "Reporting on sell-through and net margin",
    "Weekly optimization by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Indian households",
    "Titles with product and pack terms up front",
    "Attribute completeness for filters"
  ],
  [
    "Category placement and variants done properly",
    "Imagery as a click-through factor",
    "Ratings and availability as visibility inputs"
  ],
  [
    "Price position, delivery included",
    "Festive content refreshed ahead of peaks",
    "Competitor tracking across India retail"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin and stock",
    "Sponsored visibility where eligible",
    "Combo and family-pack pricing"
  ],
  [
    "Campaign timing around festive calendars",
    "Value-clear creative for every event",
    "Launch support versus evergreen trading"
  ],
  [
    "Discount depth modelled after fees and returns",
    "Budget split across India channels",
    "Promotions measured on net margin"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings and customer-care monitoring",
    "Listing, licence and labelling status",
    "Dispatch and delivery performance"
  ],
  [
    "Returns cause analysis by product",
    "Stock by line, city and season",
    "Pricing across India competitors"
  ],
  [
    "Compliance and document maintenance",
    "Festive calendar awareness",
    "Exception reporting, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ind-ind-food.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "title": "Grocery & packaged food"
  },
  {
    "img": "/images/ind-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Home & kitchen"
  },
  {
    "img": "/images/ind-ind-beauty.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/ind-ind-health.webp",
    "alt": "A row of supplement and vitamin bottles on a shelf",
    "title": "Wellness & daily care"
  },
  {
    "img": "/images/ind-ind-electronics.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Electronics range"
  },
  {
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Fashion & apparel"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "Courier delivering packages to a customer at home",
    "title": "Delivery clarity"
  },
  {
    "img": "/images/ind-cross-van.webp",
    "alt": "Delivery van loaded with cardboard boxes for cross-border shipping",
    "title": "Fulfilment & supply"
  }
];

const creativeLists: string[][] = [
  [
    "Clean hero packshots, value legible",
    "Pack-size and combo graphics",
    "Ingredient and usage visuals",
    "Festive gifting presentation"
  ],
  [
    "Colour-accurate variants",
    "Diwali and sale-event creative",
    "Brand standard across categories",
    "Short clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Weekly basket",
  "Discovery",
  "Price check",
  "Repeat order"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable baskets, delivery included",
      "Staples beside promotional heroes",
      "Offer depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives mobile grids",
      "Weight, pack and shelf-life clarity",
      "Availability honest by pincode"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive care",
      "Delivery promise before purchase",
      "Returns simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Staples households reorder weekly",
      "Refill and combo replenishment",
      "Festive ranges shoppers return for"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Onboarding & compliance",
  "Catalog ready",
  "City launch",
  "Festive peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "India Retail Calendar",
    "items": [
      "Diwali, regional festivals and wedding seasons ahead",
      "Ranges around household demand",
      "Stock and logistics checked against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deals with modelled net margin",
      "Markdown cadence by line",
      "MRP and price monitoring across channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery refresh ahead of peak",
      "New lines inside event demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees and returns",
      "Repeat quality from event buyers",
      "Learnings into the next peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, category fit, catalog, pricing, licences and fulfilment. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Household keyword research, competitor packs, and a margin model with fees and returns."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Twelve months around festive calendars and city sequencing, named owners included."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalog, packs and availability before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Offers timed to basket and festive demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns weekly, then more cities or channels."
  }
];

const fitRows = [
  {
    "goal": "Get onboarded and launch",
    "fit": "Entity, GST, licence and catalog file prepared properly."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Attributes, packs, imagery and price clarity."
  },
  {
    "goal": "Improve discovery",
    "fit": "JioMart SEO plus category and attribute completeness."
  },
  {
    "goal": "Grow weekly-basket sales",
    "fit": "Staple architecture, combos and availability."
  },
  {
    "goal": "Win festive season",
    "fit": "Stock, content and offers a quarter out."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive care and delivery promises kept."
  },
  {
    "goal": "Clear seasonal stock",
    "fit": "Markdown cadence and combo offers for aged lines."
  },
  {
    "goal": "Expand across India",
    "fit": "JioMart with Amazon India, Flipkart and ONDC on one plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Basket-First Focus",
    "body": "JioMart shoppers build a household basket; we build ranges for that behaviour."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Honest About Fit",
    "body": "Value-led and grocery-first — we say so if your price point does not belong."
  },
  {
    "icon": "fa-solid fa-earth-asia",
    "title": "Catalog Discipline",
    "body": "Packs, MRP and labelling treated as conversion work."
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "We Protect Ratings",
    "body": "Dispatch, delivery and returns monitored weekly."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Festive Calendar Discipline",
    "body": "Diwali and regional peaks planned ahead."
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Data-Driven Optimization",
    "body": "Sell-through by city and line drives decisions."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, fulfilment and returns."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Multi-Channel Capability",
    "body": "JioMart alongside Amazon India, Flipkart and ONDC."
  }
];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    "name": "Sahyadri Staples",
    "sub": "JioMart — packaged grocery",
    "img": "/images/ind-channel-store.webp",
    "alt": "Online store owner preparing packages beside a laptop",
    "gallery": "Sahyadri pack architecture",
    "challenge": "Good products in single units, invisible beside family packs and combos.",
    "services": "Catalog, packs and pricing.",
    "strategy": "Family-pack and combo architecture, MRP discipline and pincode availability focus.",
    "result": "Weekly-basket repeat up, with fewer stock-outs on heroes.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Baskets"
      },
      {
        "value": "Higher",
        "label": "Repeat rate"
      },
      {
        "value": "Steadier",
        "label": "Availability"
      }
    ]
  },
  {
    "name": "Aravalli Active",
    "sub": "JioMart — sports & general",
    "img": "/images/ind-ind-sports.webp",
    "alt": "A group training together in a gym",
    "gallery": "Aravalli festive range",
    "challenge": "Sales only on sale events, accessories unattached.",
    "services": "Merchandising, offers and analytics.",
    "strategy": "Accessory combos, festive stock planning and evergreen content.",
    "result": "Steadier full-price mix through peak.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Full-price mix"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Lower",
        "label": "Stock age"
      }
    ]
  },
  {
    "name": "Godavari Home",
    "sub": "JioMart — home & kitchen",
    "img": "/images/ind-cross-hub.webp",
    "alt": "Aerial view of a logistics hub handling multi-market eCommerce fulfilment",
    "gallery": "Godavari fulfilment reset",
    "challenge": "Returns from unclear dimensions and delivery promises.",
    "services": "Catalog, operations and returns.",
    "strategy": "Dimension graphics, honest pincodes and returns root-cause fixes.",
    "result": "Returns down and ratings recovered on core lines.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Higher",
        "label": "Ratings"
      },
      {
        "value": "Higher",
        "label": "Conversion"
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
    <div className="jio-card-head">
      <span className="jio-tile jio-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="jio-list-card">
      <div className="jio-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function JiomartSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero jio-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">JioMart Seller Management</Pill>
              <h1>JioMart Seller Management for Indian Grocery and General Retail Brands</h1>
              <p className="lead">JioMart is Reliance Retail&rsquo;s online platform in India — grocery and daily needs at its core, with fashion, electronics, beauty, home and general merchandise around it. The audience is household, habitual and value-led, and sellers need a local entity, GST and category compliance before anything else. We prepare brands for that bar and run the catalog like a proper Indian retail concession.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row jio-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a JioMart audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="jio-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-market-mumbai.webp"
                  alt="Mumbai cityscape with new high-rise development"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="jio-hero-stats">
                {heroStats.map((s) => (
                  <div className="jio-hero-stat" key={s.label}>
                    <span className="jio-hero-stat-icon">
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
      <section className="section jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>JioMart seller challenges we solve</h2>
            <p className="lead">JioMart rewards ranges that belong in a weekly basket at a sharp, honest price. Most stalled sellers have an onboarding, pack-size or pricing problem long before traffic is the issue.</p>
          </div>
          <div className="jio-prob-grid">
            {problems.map((pr) => (
              <article className="jio-prob-card" key={pr.title}>
                <span className="jio-tile jio-tile-orange jio-tile-lg">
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
      <section className="section section-soft jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our JioMart services</h2>
            <p className="lead">Eight services covering the whole operation. Category fit, compliance and catalog depth gate everything else, so that is where the work starts.</p>
          </div>
          <div className="jio-services-grid">
            {services.map((sv) => (
              <article className="jio-service-card" key={sv.num}>
                <p className="jio-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="jio-closing">Selling elsewhere in India too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability by pincode and dispatch reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="jio-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to JioMart.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is front-loaded, because onboarding review and comparison with Reliance&rsquo;s own ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="jio-ops-grid">
            {catalogCards.map((c) => (
              <article className="jio-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jio-closing">On the last few grocery brands we took on, most listings hid pack size and per-unit value. Fixing that is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>JioMart search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes grocery-led search, category browsing, offers and festive campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="jio-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>JioMart advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on offers, sale events and sponsored visibility where eligible. Timing them to basket and festive demand matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="jio-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in small mobile grids beside Reliance ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="jio-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="jio-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="jio-bullets-card">
            <div className="jio-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="jio-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section jio-page jio-navy">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on JioMart, price, packs and trust do much of the selling.</p>
          </div>
          <div className="jio-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="jio-journey-item">
                <h4 className="jio-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right jio-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jio-conv-grid">
            {conversionCards.map((c) => (
              <article className="jio-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list jio-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="jio-closing jio-closing-navy">A brand that only trades on sale events trains households to wait. Building weekly staple demand is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; festive peaks</h2>
            <p className="lead">India&rsquo;s calendar concentrates around Diwali, regional festivals, wedding seasons and sale events. Planning range, stock and logistics around them decides a large share of the year.</p>
          </div>
          <div className="jio-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="jio-timeline-item">
                <h4 className="jio-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right jio-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jio-ops-grid">
            {campaignCards.map((c) => (
              <article className="jio-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jio-closing">Peak moments are won on catalog and stock preparation, not last-minute price cuts.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our JioMart growth process</h2>
            <p className="lead">Six steps. Entity, GST, category fit and catalog quality sit at the front, because nothing else can start until Reliance can onboard you.</p>
          </div>
          <div className="jio-steps-grid">
            {steps.map((st) => (
              <article className="jio-step-card" key={st.num}>
                <p className="jio-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="jio-closing">Promoting a thin catalog harder is the most common wasted effort here. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>JioMart services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="jio-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`jio-compare-row${i % 2 === 1 ? " jio-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for JioMart</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="jio-why-grid">
            {whyUs.map((w) => (
              <article className="jio-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>JioMart results &amp; case studies</h2>
            <p className="lead">Three Indian brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="jio-case-grid">
            {cases.map((c) => (
              <article className="jio-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="jio-case-sub">{c.sub}</p>
                <Image className="jio-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="jio-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="jio-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="jio-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="jio-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="jio-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="jio-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="jio-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row jio-case-btns">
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
      <section className="section jio-page">
        <div className="container">
          <div className="jio-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>JioMart FAQs</h2>
            <p className="lead">Eight questions that come up in most JioMart conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section jio-page final-cta-blue jio-cta">
        <div className="container">
          <h2>Find out what your brand could do on JioMart</h2>
          <p className="lead">Book a JioMart audit. We will review onboarding readiness, category fit, catalog, pricing, licences, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row jio-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a JioMart audit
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
