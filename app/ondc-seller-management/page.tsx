import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ONDC Seller Management Agency | India Open Network Commerce",
  description: "ONDC seller management in India: seller-app selection and onboarding, catalog, logistics, pricing and compliance on the open network \u2014 honestly, not a single marketplace.",
  alternates: { canonical: "https://dazzlecommerce.com/ondc-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/ondc-seller-management/", siteName: "Dazzle Commerce",
    title: "ONDC Seller Management Agency | India Open Network Commerce", description: "ONDC seller management in India: seller-app selection and onboarding, catalog, logistics, pricing and compliance on the open network \u2014 honestly, not a single marketplace.",
  },
  twitter: {
    card: "summary_large_image", title: "ONDC Seller Management Agency | India Open Network Commerce", description: "ONDC seller management in India: seller-app selection and onboarding, catalog, logistics, pricing and compliance on the open network \u2014 honestly, not a single marketplace.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {
    "q": "What is ONDC, exactly?",
    "a": "The Open Network for Digital Commerce is an Indian government-backed, non-profit initiative building open protocols for eCommerce — a network, not an app or a single marketplace. Buyer apps, seller apps, logistics providers and payment services connect on common specifications, so a seller onboarded once can be discovered by shoppers on many participating buyer apps."
  },
  {
    "q": "How do we start selling on ONDC?",
    "a": "Through a participating seller application (or your own network integration, for larger players). You choose a seller app suited to your category and city, complete KYC and business details, build the catalog, set serviceable areas, logistics and returns, and go live on the network. Choosing the wrong seller app is the most common early mistake, so that is where we start."
  },
  {
    "q": "What does ONDC cost sellers?",
    "a": "Generally far lower headline take than large closed marketplaces, but not free and not one flat rate: expect a combination that can include seller-app charges, buyer-app finder or commission elements, logistics cost, payment and network-related fees, varying by category, app and terms. We model net margin per product on your actual agreements before any range is committed."
  },
  {
    "q": "Who delivers ONDC orders?",
    "a": "Logistics is unbundled: delivery can be arranged through network logistics providers, your seller app's arrangements, or your own fleet, depending on category and geography. Hyperlocal grocery and food behave very differently from national retail shipping, and serviceable pincodes must match what you can genuinely serve."
  },
  {
    "q": "Is ONDC worth it alongside Amazon India and Flipkart?",
    "a": "As a complement, often yes — incremental buyer-app reach, lower fees in many categories, and a channel aligned with kirana, FPO, artisan and D2C sellers. Honestly, demand is still uneven by city and category and smaller than the big closed platforms, so we size your category and pincodes before promising anything."
  },
  {
    "q": "What do we need as an Indian seller?",
    "a": "Expect business and tax details such as GST where applicable, bank and KYC documentation, FSSAI for food and category licences where required, compliant labelling and a workable returns and grievance process. Exact requirements sit with your seller app and category rules, and we check them before onboarding."
  },
  {
    "q": "Who owns the customer and the data?",
    "a": "More of the relationship stays with you than on closed marketplaces, within network and app terms — your catalog, brand and trading history are yours. We operate as your partner with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run ONDC with our other India channels?",
    "a": "Yes. One catalog and stock pool can serve ONDC, Amazon India, Flipkart, Meesho and your own store, with pricing and serviceable areas planned so channels do not undercut or oversell each other."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-network-wired",
    "value": "Open",
    "label": "Network, not an app"
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "Seller app",
    "label": "Your way in"
  },
  {
    "icon": "fa-solid fa-earth-asia",
    "value": "India",
    "label": "Buyer apps nationwide"
  },
  {
    "icon": "fa-solid fa-indian-rupee-sign",
    "value": "UPI",
    "label": "Local payments"
  }
];

const heroChecks = [
  "Honest model first: ONDC is an open protocol and network, not a single marketplace — you join through a seller app and appear across participating buyer apps",
  "Catalog, serviceable pincodes, logistics and returns configured for how network orders actually flow, app by app",
  "Pricing modelled after seller-app, buyer-app, logistics and network costs in your category, so low headline fees stay low in practice"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Wrong seller app chosen",
    "body": "Onboarded where your category and city have no real buyer-app demand."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Expecting a marketplace",
    "body": "Waiting for one dashboard and one algorithm, when orders arrive across many buyer apps."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Catalog not network-ready",
    "body": "Missing attributes, pack sizes and images, so buyer apps cannot present you properly."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Pincodes over-promised",
    "body": "Serviceable areas wider than logistics can serve, cancellations following."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Pricing by headline fee",
    "body": "Seller-app, logistics and returns costs discovered after the first month."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Hyperlocal, national habits",
    "body": "Grocery-speed expectations run with courier-speed operations."
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Compliance gaps",
    "body": "GST, FSSAI or labelling details missing when the seller app asks."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Stock that disagrees",
    "body": "Kirana shelf, own store and network catalog drifting apart."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "No grievance rhythm",
    "body": "Refunds and complaints answered late across apps, ratings suffering."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Festive peaks unplanned",
    "body": "Diwali and regional festivals arriving with no stock or offer plan."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "English-only listings",
    "body": "Copy that ignores how India actually searches, in English and beyond."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "No demand read",
    "body": "Never checking which buyer apps, cities and categories actually convert."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "ONDC Account Management",
    "body": "Seller-app selection, onboarding and the weekly trading rhythm across buyer apps.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Catalog & Network Readiness",
    "body": "Attributes, pack sizes, images and compliance completed to network specification."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "ONDC Discovery & SEO",
    "body": "Titles and attributes for how shoppers search inside buyer apps.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Offers & Paid Growth",
    "body": "Network offers and app-level visibility where eligible, modelled on net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Logistics & Serviceability",
    "body": "Pincodes, delivery partners and returns matched to real capability."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Photography & Creative",
    "body": "Clean packshots and regional content that survive small buyer-app grids.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Conversion Optimization",
    "body": "Price, pack architecture, availability and delivery clarity that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Analytics & Expansion",
    "body": "Demand by app, city and category, plus a route across India channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Buyer-app and city demand in your category",
      "Competitor price and pack-size analysis",
      "Category, licence and labelling requirements"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Plain titles with brand, product and pack size clear",
      "Full weights, ingredients, dimensions and shelf-life detail",
      "Delivery areas, charges and returns explained up front",
      "Copy for first-time network shoppers, not power users"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Structure",
    "items": [
      "Variants grouped by size, pack count and flavour",
      "Category mapping to network taxonomy",
      "Imagery standards for small mobile grids",
      "Core lines versus festive and regional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by app, city and price band",
      "Cancellation and returns-reason fixes",
      "Seasonal re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller-app account and catalog maintenance",
    "Serviceable pincode and logistics configuration",
    "Pricing monitoring across India channels"
  ],
  [
    "Order, dispatch and delivery monitoring",
    "Grievance, refund and returns coordination",
    "Stock accuracy across shelf, store and network"
  ],
  [
    "Offer and campaign maintenance",
    "Reporting on demand, cancellations and net margin",
    "Weekly optimization prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Indian shopper behaviour",
    "Titles with product and pack terms up front",
    "Attribute completeness for buyer-app filters"
  ],
  [
    "Category placement and variant structure",
    "Imagery quality as a click-through factor",
    "Ratings and fulfilment as visibility inputs"
  ],
  [
    "Price position, delivery included",
    "Festive and regional content refreshes",
    "Competitor tracking across apps and marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin and stock",
    "App-level visibility where eligible",
    "Bundle and family-pack pricing"
  ],
  [
    "Campaign timing around festive calendars",
    "Regional creative and language variants",
    "Launch support separated from evergreen trading"
  ],
  [
    "Discount depth modelled after all network costs",
    "Budget split across ONDC and closed marketplaces",
    "Promotions measured on net margin"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, grievances and response monitoring",
    "Listing and compliance status checks",
    "Dispatch and delivery performance"
  ],
  [
    "Cancellation and returns cause analysis",
    "Stock and serviceability monitoring",
    "Pricing across India competitors"
  ],
  [
    "Licence and document expiry tracking",
    "Festive and regional calendar awareness",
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
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Fashion & textiles"
  },
  {
    "img": "/images/ind-ind-beauty.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/ind-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Home & living"
  },
  {
    "img": "/images/ind-ind-electronics.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Electronics & audio"
  },
  {
    "img": "/images/ind-lang-street.webp",
    "alt": "Street art on a wall in Mumbai, India",
    "title": "Regional & artisan ranges"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "Courier delivering packages to a customer at home",
    "title": "Network delivery clarity"
  },
  {
    "img": "/images/ind-channel-market.webp",
    "alt": "Warehouse storage with stacked cardboard boxes ready for marketplace orders",
    "title": "Seller fulfilment"
  }
];

const creativeLists: string[][] = [
  [
    "Clean hero packshots for small grids",
    "Pack-size and weight graphics",
    "Ingredient and usage visuals",
    "Regional language variants where they help"
  ],
  [
    "Festive campaign creative",
    "Colour-accurate variant imagery",
    "Brand presentation across buyer apps",
    "Short clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Buyer app",
  "Discovery",
  "Delivery check",
  "Repeat order"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against closed marketplaces, delivery included",
      "Pack architecture for kirana and family baskets",
      "Offer depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives mobile grids",
      "Weight, size and shelf-life clarity",
      "Availability kept honest by pincode"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and fast grievance handling",
      "Delivery promise explained before purchase",
      "Returns made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Staples households reorder",
      "Festive ranges shoppers return for",
      "Own-store and list building alongside"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Seller app & compliance",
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
      "Diwali, regional festivals and wedding seasons planned ahead",
      "Ranges built around city and category demand",
      "Logistics capacity checked against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer Mechanics",
    "items": [
      "Deals with modelled net margin",
      "Markdown cadence by line",
      "Price monitoring across channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New lines supported inside event demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after all network costs",
      "Repeat quality from event buyers",
      "Learnings into the next city or festival"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Category and city demand, seller-app fit, catalog, compliance, logistics and margin. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Buyer-app demand, competitor packs and prices, plus a full network cost model."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Twelve months around festive calendars and city sequencing, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalog, pincodes and logistics before pushing offers."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Offers and visibility timed to demand, scaled city by city."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, cancellations and delivery weekly, then more cities or channels."
  }
];

const fitRows = [
  {
    "goal": "Join ONDC properly",
    "fit": "Seller-app selection, onboarding, catalog and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Attributes, imagery, packs and delivery clarity."
  },
  {
    "goal": "Reach new cities",
    "fit": "Serviceability and logistics sequenced by real demand."
  },
  {
    "goal": "Lower channel fees",
    "fit": "Incremental network volume modelled against closed-marketplace cost."
  },
  {
    "goal": "Win festive season",
    "fit": "Stock, content and offers planned a quarter out."
  },
  {
    "goal": "Protect ratings",
    "fit": "Fast grievances, honest pincodes and delivery promises kept."
  },
  {
    "goal": "Digitise a kirana or FPO",
    "fit": "Catalog, stock habits and seller-app operations that fit the business."
  },
  {
    "goal": "Expand across India",
    "fit": "ONDC with Amazon India, Flipkart and own store on one plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Network-Native Thinking",
    "body": "We plan for many buyer apps and unbundled logistics, not one marketplace dashboard."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Honest About Demand",
    "body": "Uneven by city and category; we size yours before you spend."
  },
  {
    "icon": "fa-solid fa-earth-asia",
    "title": "Catalog Discipline",
    "body": "Network-spec product data treated as conversion work."
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Serviceability Realism",
    "body": "Pincodes you can serve, promises you can keep."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Festive Calendar Discipline",
    "body": "Diwali and regional peaks planned ahead."
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Data-Driven Optimization",
    "body": "Demand by app and city drives decisions."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Transparent Reporting",
    "body": "Net margin after every network cost."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Multi-Channel Capability",
    "body": "ONDC alongside closed marketplaces and your own store."
  }
];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    "name": "Malabar Pantry",
    "sub": "ONDC — packaged foods",
    "img": "/images/ind-ind-health.webp",
    "alt": "A row of supplement and vitamin bottles on a shelf",
    "gallery": "Malabar catalog rebuild",
    "challenge": "Onboarded on a seller app with thin attributes and pincodes logistics could not serve.",
    "services": "Seller-app review, catalog and serviceability.",
    "strategy": "Rebuild to network spec, shrink pincodes to real coverage, then expand city by city.",
    "result": "Cancellations down and repeat grocery orders up in served cities.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Cancellations"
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
    "name": "Kutch Craft Collective",
    "sub": "ONDC — artisan & home",
    "img": "/images/ind-ind-jewelry.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "gallery": "Kutch festive range edit",
    "challenge": "Beautiful products, English-only thin listings and festive moments missed.",
    "services": "Catalog, creative and campaigns.",
    "strategy": "Regional storytelling, pack and gift architecture, festive stock planned ahead.",
    "result": "Festive sell-through on ranges that previously sat unseen.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Discovery"
      },
      {
        "value": "More",
        "label": "Gift orders"
      },
      {
        "value": "Lower",
        "label": "Stock age"
      }
    ]
  },
  {
    "name": "Deccan Daily Needs",
    "sub": "ONDC — kirana grocery",
    "img": "/images/ind-cross-hub.webp",
    "alt": "Aerial view of a logistics hub handling multi-market eCommerce fulfilment",
    "gallery": "Deccan hyperlocal operations",
    "challenge": "Shelf and network stock disagreeing, hyperlocal orders cancelled daily.",
    "services": "Operations, stock and logistics.",
    "strategy": "Daily stock rhythm, core-range focus and delivery partners matched to radius.",
    "result": "Reliable hyperlocal trading and a neighbourhood repeat base.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Fill rate"
      },
      {
        "value": "Fewer",
        "label": "Refunds"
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
    <div className="ond-card-head">
      <span className="ond-tile ond-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ond-list-card">
      <div className="ond-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function OndcSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ond-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">ONDC Seller Management</Pill>
              <h1>ONDC Seller Management for Indian Brands, Kiranas and D2C Sellers</h1>
              <p className="lead">The Open Network for Digital Commerce is India&rsquo;s open-protocol alternative to closed marketplaces: buyer apps, seller apps and logistics providers connected on common specifications. There is no single ONDC shop or algorithm — you join through a seller app and become discoverable across participating buyer apps. We choose that route properly and run the catalog, pincodes and logistics like the network business it is.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ond-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ONDC audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ond-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-hero.webp"
                  alt="Mumbai skyline, the commercial centre of Indian eCommerce"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ond-hero-stats">
                {heroStats.map((s) => (
                  <div className="ond-hero-stat" key={s.label}>
                    <span className="ond-hero-stat-icon">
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
      <section className="section ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>ONDC seller challenges we solve</h2>
            <p className="lead">ONDC rewards sellers whose catalog, serviceability and fulfilment are genuinely network-ready. Most stalled sellers chose the wrong seller app or over-promised pincodes long before price was the issue.</p>
          </div>
          <div className="ond-prob-grid">
            {problems.map((pr) => (
              <article className="ond-prob-card" key={pr.title}>
                <span className="ond-tile ond-tile-orange ond-tile-lg">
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
      <section className="section section-soft ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our ONDC services</h2>
            <p className="lead">Eight services covering the whole network operation. Seller-app fit, catalog specification and logistics gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ond-services-grid">
            {services.map((sv) => (
              <article className="ond-service-card" key={sv.num}>
                <p className="ond-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ond-closing">Selling elsewhere in India too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Seller-app account &amp; network management</h2>
            <p className="lead">The daily operational work across buyer apps. Stock accuracy and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ond-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to the open network.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is front-loaded, because every buyer app presents what your product data gives it — thin attributes mean invisibility everywhere at once.</p>
          </div>
          <div className="ond-ops-grid">
            {catalogCards.map((c) => (
              <article className="ond-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ond-closing">On the last few sellers we took on, most cancellations traced back to pincodes nobody could serve. Fixing serviceability is usually free rating and revenue.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>ONDC discovery &amp; organic visibility</h2>
            <p className="lead">Discovery happens inside many buyer apps, through search, categories, offers and local relevance. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ond-closing">Buyer-app search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>ONDC offers &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on network offers, festive campaigns and app-level visibility where eligible. Timing and city fit matter more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ond-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; network creative</h2>
            <p className="lead">Presentation is the storefront in small mobile grids. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ond-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ond-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ond-bullets-card">
            <div className="ond-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ond-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ond-page ond-navy">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; network performance optimization</h2>
            <p className="lead">You do not control any buyer app&rsquo;s checkout, so optimization means everything upstream — price, packs, availability and trust.</p>
          </div>
          <div className="ond-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ond-journey-item">
                <h4 className="ond-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ond-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ond-conv-grid">
            {conversionCards.map((c) => (
              <article className="ond-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ond-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ond-closing ond-closing-navy">A seller that only trades on festive offers trains shoppers to wait. Building weekly staple and repeat demand is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Network operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, cancellations and delivery performance affect trust across the network directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; festive peaks</h2>
            <p className="lead">India&rsquo;s calendar concentrates around Diwali, regional festivals and wedding seasons, city by city. Planning range, stock and logistics around them decides a large share of the year.</p>
          </div>
          <div className="ond-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ond-timeline-item">
                <h4 className="ond-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ond-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ond-ops-grid">
            {campaignCards.map((c) => (
              <article className="ond-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ond-closing">Peak moments are won on catalog, stock and logistics preparation, not last-minute price cuts.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our ONDC growth process</h2>
            <p className="lead">Six steps. Seller-app fit, compliance and catalog quality sit at the front, because nothing else can start until the network can actually present and deliver you.</p>
          </div>
          <div className="ond-steps-grid">
            {steps.map((st) => (
              <article className="ond-step-card" key={st.num}>
                <p className="ond-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ond-closing">Promoting a thin catalog harder is the most common wasted effort on this network. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>ONDC services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="ond-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ond-compare-row${i % 2 === 1 ? " ond-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for ONDC</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ond-why-grid">
            {whyUs.map((w) => (
              <article className="ond-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>ONDC results &amp; case studies</h2>
            <p className="lead">Three Indian sellers on the network with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ond-case-grid">
            {cases.map((c) => (
              <article className="ond-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ond-case-sub">{c.sub}</p>
                <Image className="ond-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ond-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ond-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ond-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ond-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ond-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ond-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ond-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ond-case-btns">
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
      <section className="section ond-page">
        <div className="container">
          <div className="ond-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ONDC FAQs</h2>
            <p className="lead">Eight questions that come up in most ONDC conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ond-page final-cta-blue ond-cta">
        <div className="container">
          <h2>Find out what your brand could do on ONDC</h2>
          <p className="lead">Book an ONDC audit. We will review seller-app fit, category and city demand, catalog, compliance, logistics and margin, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ond-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ONDC audit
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
