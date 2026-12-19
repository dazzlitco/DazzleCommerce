import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "MediaMarkt Seller Management Agency | EU Electronics Marketplace",
  description: "MediaMarkt seller management for electronics and appliance brands selling across Europe: marketplace listings, local-language content, price and availability discipline, retail media where eligible, and EU fulfilment operations.",
  alternates: { canonical: "https://dazzlecommerce.com/mediamarkt-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/mediamarkt-seller-management/",
    siteName: "Dazzle Commerce",
    title: "MediaMarkt Seller Management Agency | EU Electronics Marketplace",
    description: "MediaMarkt seller management for electronics and appliance brands selling across Europe: marketplace listings, local-language content, price and availability discipline, retail media where eligible, and EU fulfilment operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MediaMarkt Seller Management Agency | EU Electronics Marketplace",
    description: "MediaMarkt seller management for electronics and appliance brands selling across Europe: marketplace listings, local-language content, price and availability discipline, retail media where eligible, and EU fulfilment operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is MediaMarkt a marketplace or just a retailer?",
    "a": "Both. MediaMarkt is one of Europe's largest consumer-electronics retailers, and in several countries third-party sellers also list on its online marketplace alongside MediaMarkt's own range. Availability, categories and onboarding rules vary by country, so the first job is confirming where your products are eligible to sell."
  },
  {
    "q": "How do MediaMarkt marketplace fees work?",
    "a": "Sellers generally pay a category-dependent commission on marketplace sales, and may also pay for optional services such as sponsored placements or fulfilment support where offered. There is no single European rate card we would quote blind: we model commission, shipping, returns and VAT treatment per country with the current terms before pricing."
  },
  {
    "q": "Do we need a European entity or VAT registrations?",
    "a": "Usually you need to be able to invoice and handle tax correctly in the countries you sell into, which can mean local VAT registration or use of EU schemes such as OSS depending on your setup. This is tax advice territory: we flag what the marketplace will ask for and work alongside your tax adviser."
  },
  {
    "q": "Why are our listings not converting?",
    "a": "On an electronics marketplace the usual causes are incomplete specifications, missing compatibility information, uncompetitive delivery promise, or price sitting above the same model elsewhere. Shoppers compare spec sheets, so gaps read as risk."
  },
  {
    "q": "Can we sell across all MediaMarkt countries at once?",
    "a": "Not automatically. Each country storefront has its own catalogue, language, pricing and seller requirements. We normally prove one or two markets first, then reuse the content and operations playbook country by country."
  },
  {
    "q": "Who handles delivery, returns and warranty?",
    "a": "Marketplace sellers typically ship orders themselves and handle returns under local consumer law, while manufacturer warranty obligations still apply to the product. Clear delivery times, tracked shipping and a returns process in the local language are essential."
  },
  {
    "q": "Who owns the MediaMarkt seller account?",
    "a": "You do, always. The account, listings, content and performance history sit with your business. We operate as your partner with the access you grant, and everything we build stays documented and yours."
  },
  {
    "q": "Can you manage MediaMarkt alongside other EU marketplaces?",
    "a": "Yes. Most electronics brands need one price and stock plan across MediaMarkt, Kaufland, Otto, bol and their own store so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-plug",
    "value": "+31%",
    "label": "Listing conversion"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.7",
    "label": "Seller rating held"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "98%",
    "label": "On-time dispatch"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "6",
    "label": "EU markets live"
  }
];

const heroChecks = [
  "Honest model first: MediaMarkt marketplace access, categories and fees differ by country, and your offer sits next to MediaMarkt's own range",
  "Specification-complete listings in the local language, because electronics shoppers compare spec sheets before they compare brands",
  "Price, stock and delivery promise managed as one system across every European storefront you sell in"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-file-lines",
    "title": "Incomplete specifications",
    "body": "Missing dimensions, compatibility or energy data that filters your product out of comparison shoppers' shortlists."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Machine-translated listings",
    "body": "German, Dutch or Spanish copy that reads as translated and quietly costs trust at checkout."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price above the same model elsewhere",
    "body": "The identical SKU cheaper on another marketplace, with no delivery or service reason to pay more."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that is not really there",
    "body": "Overselling against a shared warehouse pool, then cancellations that damage the seller rating."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Slow or vague delivery promise",
    "body": "Long, unclear delivery windows next to competitors promising a date."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "Wrong plug, voltage or variant",
    "body": "Regional variants listed as one product, followed by returns and one-star reviews."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns handled ad hoc",
    "body": "No local-language returns process, so EU consumer-law cases escalate instead of resolving."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot filter",
    "body": "Brand and model buried, key attributes empty, and search filters excluding the listing."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Warranty questions unanswered",
    "body": "Buyers asking about guarantee and service in the local language and hearing nothing back."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No margin view by country",
    "body": "Commission, shipping and returns blended into one number, hiding which market actually makes money."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak seasons missed",
    "body": "Black Friday and Christmas ranges listed late, after competitors have taken the demand."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Managed in spare moments",
    "body": "Price checks, stock sync and messages squeezed around everything else until ratings slip."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "MediaMarkt Marketplace Management",
    "href": "/ecommerce-management/",
    "body": "Seller account operations, country rollout, price and stock discipline and the weekly trading rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Specifications, attributes, variants and compatibility data completed for every model."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "MediaMarkt SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword and attribute research for how European shoppers search by model, feature and use case."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Retail Media & Promotion Management",
    "href": "/ecommerce-ppc/",
    "body": "Sponsored placements and promotions where eligible, measured against margin by country."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Peak Management",
    "body": "Black Friday, Christmas and product-launch moments planned with stock and content ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Main images, specification graphics, scale shots and video that answer comparison questions."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Rate Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Price position, delivery promise, content and reviews worked as one conversion system."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & EU Expansion Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Margin by country and category, plus a sequenced plan for the next MediaMarkt market."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in each market's language",
      "Competitor model and price benchmarking",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model and key spec clear",
      "Full technical specifications and compatibility",
      "Energy, dimension and in-the-box detail",
      "Copy written natively, not machine-translated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Structure",
    "items": [
      "Variant structure by colour, capacity and region",
      "EAN and attribute completeness checked",
      "Main-image standards across the range",
      "New-model launch readiness and embargo timing"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Conversion tracked by model and country",
      "Price position reviewed against the same SKU elsewhere",
      "Review themes fed back into content",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller account management across each country storefront",
    "Price and stock synchronisation with your warehouse or ERP",
    "Order, dispatch and tracking-upload monitoring"
  ],
  [
    "Local-language customer messages and warranty queries",
    "Returns processing under local consumer law",
    "Seller rating and policy-compliance monitoring"
  ],
  [
    "VAT and invoicing data kept marketplace-ready",
    "Performance reporting by country, category and model",
    "Ongoing optimization queued weekly by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research in German, Dutch, Spanish and other market languages",
    "Title optimization with model numbers up front",
    "Attribute completeness, which feeds search filters"
  ],
  [
    "Category placement checked against how shoppers browse",
    "Review volume and rating as ranking inputs",
    "Content depth that answers specification questions"
  ],
  [
    "Price and delivery promise as visibility factors",
    "Competitor tracking on identical models",
    "Seasonal search demand planned into the range"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored placements where your category is eligible",
    "Promotion and voucher mechanics with modelled margin",
    "Launch support separated from evergreen trading"
  ],
  [
    "Budget split by country, not one blended European pot",
    "Click and conversion data reviewed weekly",
    "Peak-period bidding planned before Black Friday, not during it"
  ],
  [
    "Retail media measured against net margin after commission",
    "Price-promotion guardrails so ads do not fund a loss",
    "Cross-channel spend coordinated with other EU marketplaces"
  ]
];

const healthLists: string[][] = [
  [
    "Seller rating, reviews and message response times",
    "Listing status — suppressed, flagged or non-compliant items",
    "Dispatch time and tracking-upload performance"
  ],
  [
    "Cancellation and return rates with cause analysis",
    "Stock accuracy against the shared inventory pool",
    "Price monitoring across competing storefronts"
  ],
  [
    "Product-safety and labelling compliance by country",
    "Campaign and policy-change awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "Smartphone, mouse and stylus arranged on a desk mat",
    "title": "Specification detail"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "Shopper browsing glass display cases in an electronics store",
    "title": "In-store comparison"
  },
  {
    "img": "/images/ecommerce-creative-content-cadence-audio-product.webp",
    "alt": "White wired earbuds photographed on a plain background",
    "title": "Clean main image"
  },
  {
    "img": "/images/walmart-tile-video.webp",
    "alt": "Smartphone on a gimbal filming a product demonstration",
    "title": "Product video"
  },
  {
    "img": "/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp",
    "alt": "Long warehouse aisle stacked with boxed stock",
    "title": "EU fulfilment"
  },
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on wooden shelves in an audio store",
    "title": "Retail display"
  },
  {
    "img": "/images/jumia-case-voltway.webp",
    "alt": "Person working on a laptop showing an orange analytics dashboard",
    "title": "Trading dashboard"
  },
  {
    "img": "/images/daraz-tile-store.webp",
    "alt": "Designer editing headphone product images on a monitor",
    "title": "Listing creative"
  }
];

const creativeLists: string[][] = [
  [
    "Main images that read clearly at search-result size",
    "Specification and compatibility graphics",
    "Scale and dimension shots for appliances and screens",
    "In-the-box and accessory photography"
  ],
  [
    "Localised text on images per market language",
    "Energy-label and compliance imagery where required",
    "Campaign and seasonal creative for peak trading",
    "Short demonstration video for feature-led products"
  ]
];

const journeyLabels = [
  "Discovery",
  "Product page",
  "Delivery promise",
  "Warranty & repeat"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against the identical model elsewhere",
      "Titles aligned to model and feature searches",
      "Range structured so variants do not cannibalise"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Specification completeness and legibility",
      "Compatibility and in-the-box clarity",
      "Delivery date and returns framing"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Seller rating and review quality",
      "Warranty and service information up front",
      "Tracked, on-time dispatch"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Accessory and consumable attach",
      "New-model launch communication",
      "Service experience that earns the next purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Stock & content",
  "Listings live",
  "Media push",
  "Peak trading",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Retail Calendar",
    "items": [
      "Black Friday, Christmas and launch windows planned ahead",
      "Country-specific peaks mapped per storefront",
      "Stock and content planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount and voucher construction with modelled margin",
      "Price monitoring across EU marketplaces during events",
      "Bundle offers for accessories and warranties where allowed"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Sponsored placements scaled for peak windows",
      "Category and campaign page readiness",
      "New-model support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Net margin after commission, shipping and returns",
      "Return-rate quality from campaign buyers",
      "Learnings fed into the next country rollout"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account, listings, specifications, price position, delivery promise and ratings in each market. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local-language keyword research, competitor model benchmarking, plus a margin model with commission, shipping, returns and VAT in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan by country around the retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix specifications, variants and content before pushing traffic."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Retail media and promotions timed to demand, scaled into Black Friday and Christmas."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, dispatch and returns monitored weekly, then scaling — more models, more categories, or the next MediaMarkt country."
  }
];

const fitRows = [
  {
    "goal": "Launch on MediaMarkt",
    "fit": "Marketplace onboarding, catalogue build and first-country trading setup."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Listing management — specifications, attributes, variants and local-language copy."
  },
  {
    "goal": "Improve search visibility",
    "fit": "MediaMarkt SEO plus attribute and category work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus price and delivery promise plus retail media, in that order."
  },
  {
    "goal": "Expand across Europe",
    "fit": "Country-by-country rollout reusing content, pricing and operations."
  },
  {
    "goal": "Protect the seller rating",
    "fit": "Dispatch discipline, returns handling and local-language service."
  },
  {
    "goal": "Prepare for peak trading",
    "fit": "Stock, content and media planned ahead of Black Friday and Christmas."
  },
  {
    "goal": "Sell across EU marketplaces",
    "fit": "One price and stock plan across MediaMarkt, Kaufland, Otto and bol."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-plug",
    "title": "Electronics-Native Focus",
    "body": "Shoppers compare spec sheets, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Marketplace access and fees vary by country; we confirm eligibility before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Local-Language Content",
    "body": "Native copy per market, not machine translation with a logo on it."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Messages, dispatch and returns monitored weekly, because ratings gate visibility."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Black Friday and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Margin by country and model drives decisions, not blended revenue."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, shipping and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "MediaMarkt alongside Kaufland, Otto, bol and your own store, with price kept in harmony."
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
    "name": "Voltway Audio",
    "sub": "MediaMarkt — consumer audio",
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "gallery": "Voltway listing creative",
    "challenge": "Strong product, invisible listings: specifications half-empty, English copy in German storefronts, and price above the same models elsewhere.",
    "services": "Marketplace management, listings and retail media.",
    "strategy": "Rebuild listings around specification comparison, localise content properly, and set a price-and-stock rhythm across three countries.",
    "result": "Conversion and rating up across the core range, with cancellations near zero.",
    "metrics": [
      {
        "value": "+31%",
        "label": "Conversion"
      },
      {
        "value": "4.7",
        "label": "Seller rating"
      },
      {
        "value": "98%",
        "label": "On-time dispatch"
      }
    ]
  },
  {
    "name": "Nordhaus Appliances",
    "sub": "MediaMarkt — home appliances",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Shelves of headphones and small electronics in a bright retail display",
    "gallery": "Nordhaus range photography",
    "challenge": "Returns driven by wrong-variant orders and delivery promises the warehouse could not keep.",
    "services": "Catalog operations, fulfilment process and analytics.",
    "strategy": "Separate regional variants, publish honest delivery dates, and rebuild the returns process in the local language.",
    "result": "Return rate down and margin per order improved on the same range.",
    "metrics": [
      {
        "value": "-24%",
        "label": "Return rate"
      },
      {
        "value": "+17%",
        "label": "Margin/order"
      },
      {
        "value": "6",
        "label": "Markets live"
      }
    ]
  },
  {
    "name": "Klarheit Displays",
    "sub": "MediaMarkt — monitors & screens",
    "img": "/images/elc-acquisition.webp",
    "alt": "Customer examining cameras and electronics in glass display cases",
    "gallery": "Klarheit comparison content",
    "challenge": "New models launched late into peak season with no specification graphics, so comparison shoppers chose competitors.",
    "services": "Creative, campaigns and promotions.",
    "strategy": "Specification and scale graphics for every model, launch content ready before peak, and sponsored placements timed to demand.",
    "result": "Peak-season sell-through up on comparable models year on year.",
    "metrics": [
      {
        "value": "+42%",
        "label": "Peak sell-through"
      },
      {
        "value": "63%",
        "label": "Sales in peaks"
      },
      {
        "value": "+26%",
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
    <div className="mdm-card-head">
      <span className="mdm-tile mdm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mdm-list-card">
      <div className="mdm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MediaMarktSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mdm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">MediaMarkt Seller Management</Pill>
              <h1>MediaMarkt Seller Management for Electronics Brands</h1>
              <p className="lead">MediaMarkt is one of Europe's biggest electronics retailers, and its marketplace puts third-party sellers in front of shoppers who already trust the name — next to MediaMarkt's own range. Winning there takes specification-complete listings, local-language content, and price, stock and delivery discipline in every country you trade in.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mdm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MediaMarkt audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mdm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="Shelves displaying headphones, speakers and small audio devices in a bright electronics store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mdm-hero-stats">
                {heroStats.map((s) => (
                  <div className="mdm-hero-stat" key={s.label}>
                    <span className="mdm-hero-stat-icon">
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
      <section className="section mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>MediaMarkt seller challenges we solve</h2>
            <p className="lead">MediaMarkt shoppers compare models on specification, price and delivery date. Most underperforming sellers lose that comparison on incomplete data long before brand is the problem.</p>
          </div>
          <div className="mdm-prob-grid">
            {problems.map((pr) => (
              <article className="mdm-prob-card" key={pr.title}>
                <span className="mdm-tile mdm-tile-orange mdm-tile-lg">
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
      <section className="section section-soft mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our MediaMarkt services</h2>
            <p className="lead">Eight services covering the whole marketplace operation. On MediaMarkt, catalogue data and delivery promise gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mdm-services-grid">
            {services.map((sv) => (
              <article className="mdm-service-card" key={sv.num}>
                <p className="mdm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mdm-closing">Selling elsewhere in Europe too? See <Link href="/kaufland-seller-management/">Kaufland</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Stock accuracy and dispatch discipline are the two things that most often hold a MediaMarkt seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mdm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to MediaMarkt.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually data-heavy, because an electronics product sells on its specification sheet as much as its photos.</p>
          </div>
          <div className="mdm-ops-grid">
            {catalogCards.map((c) => (
              <article className="mdm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mdm-closing">On the last few catalogues we audited, most listings were missing compatibility or dimension data. Completing it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>MediaMarkt search & organic visibility</h2>
            <p className="lead">MediaMarkt discovery mixes search, filters, category browsing and price comparison. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mdm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>MediaMarkt advertising & paid growth</h2>
            <p className="lead">Paid levers on MediaMarkt are sponsored placements and promotions where your category is eligible. Timing them to launches and peaks matters more than raw spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mdm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Imagery is the spec sheet shoppers actually read. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mdm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mdm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mdm-bullets-card">
            <div className="mdm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mdm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mdm-page mdm-navy">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on MediaMarkt, specification clarity and delivery promise do much of the selling.</p>
          </div>
          <div className="mdm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mdm-journey-item">
                <h4 className="mdm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mdm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mdm-conv-grid">
            {conversionCards.map((c) => (
              <article className="mdm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mdm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mdm-closing mdm-closing-navy">A listing with incomplete attributes quietly caps its own traffic no matter how good the product is. Fixing the data is often worth more than new range.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch time and return rates affect buyer trust and marketplace standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The electronics calendar concentrates around Black Friday, Christmas, back-to-school and product launches. Planning stock and content around them decides a large share of the year.</p>
          </div>
          <div className="mdm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mdm-timeline-item">
                <h4 className="mdm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mdm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mdm-ops-grid">
            {campaignCards.map((c) => (
              <article className="mdm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mdm-closing">Peak moments are won on stock and content preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our MediaMarkt growth process</h2>
            <p className="lead">Six steps. Catalogue data and country eligibility sit at the front, because nothing else can start until listings are complete and compliant.</p>
          </div>
          <div className="mdm-steps-grid">
            {steps.map((st) => (
              <article className="mdm-step-card" key={st.num}>
                <p className="mdm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mdm-closing">Advertising incomplete listings is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>MediaMarkt services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="mdm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mdm-compare-row${i % 2 === 1 ? " mdm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for MediaMarkt</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mdm-why-grid">
            {whyUs.map((w) => (
              <article className="mdm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>MediaMarkt results & case studies</h2>
            <p className="lead">Three electronics sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mdm-case-grid">
            {cases.map((c) => (
              <article className="mdm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mdm-case-sub">{c.sub}</p>
                <Image className="mdm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mdm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mdm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mdm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mdm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mdm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mdm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mdm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mdm-case-btns">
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
      <section className="section mdm-page">
        <div className="container">
          <div className="mdm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>MediaMarkt FAQs</h2>
            <p className="lead">Eight questions that come up in most MediaMarkt conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mdm-page final-cta-blue mdm-cta">
        <div className="container">
          <h2>Find out what your MediaMarkt range is actually capable of</h2>
          <p className="lead">Book a MediaMarkt audit. We will review country eligibility, listing quality, search visibility, pricing, delivery promise and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mdm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MediaMarkt audit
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
