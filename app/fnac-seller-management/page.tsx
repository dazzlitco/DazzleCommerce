import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Fnac Seller Management Agency | France Marketplace Growth",
  description: "Fnac seller management for brands selling on the Fnac marketplace in France: French-language listings, catalogue and attribute quality, price and delivery discipline, promotions where eligible, and marketplace operations.",
  alternates: { canonical: "https://dazzlecommerce.com/fnac-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/fnac-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Fnac Seller Management Agency | France Marketplace Growth",
    description: "Fnac seller management for brands selling on the Fnac marketplace in France: French-language listings, catalogue and attribute quality, price and delivery discipline, promotions where eligible, and marketplace operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fnac Seller Management Agency | France Marketplace Growth",
    description: "Fnac seller management for brands selling on the Fnac marketplace in France: French-language listings, catalogue and attribute quality, price and delivery discipline, promotions where eligible, and marketplace operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is the Fnac marketplace?",
    "a": "Fnac is a long-established French retailer of culture, technology and home products, and fnac.com also hosts third-party marketplace sellers alongside Fnac's own range. Shoppers arrive expecting French-language service and reliable delivery, and your offer is judged against that standard."
  },
  {
    "q": "How do Fnac marketplace fees work?",
    "a": "Marketplace sellers generally pay a commission that varies by category, and may pay for optional visibility or services where offered. We would not quote a single rate without your category: we model commission, shipping, returns and VAT with the current seller terms before pricing anything."
  },
  {
    "q": "Do we need French-language content and service?",
    "a": "In practice, yes. Listings, delivery information, returns handling and customer messages need to work in French for a French customer base. Machine-translated copy is one of the fastest ways to lose trust and conversion on Fnac."
  },
  {
    "q": "What sells well on Fnac?",
    "a": "Fnac's heritage is books, music, film and gaming, and today technology, appliances, home and leisure categories sit alongside that cultural core. Category eligibility and competition vary, so we check where your range genuinely fits before building listings."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "Marketplace sellers typically ship orders themselves and manage returns under French and EU consumer law, including distance-selling withdrawal rights. Clear delivery times, tracked shipping and a French returns process are essential."
  },
  {
    "q": "Can we sell from outside France?",
    "a": "Often yes, provided you can meet tax, invoicing, delivery-time and customer-service expectations for French shoppers. Cross-border delivery that takes two weeks will struggle next to domestic offers, so logistics usually decides feasibility."
  },
  {
    "q": "Who owns the Fnac seller account?",
    "a": "You do, always. The account, listings, content and performance history sit with your business. We work as your operating partner with the access you grant, and everything stays documented and yours."
  },
  {
    "q": "Can you manage Fnac alongside Cdiscount and other French channels?",
    "a": "Yes, and French shoppers compare across them, so price and stock need one plan across Fnac, Cdiscount and your own store. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-language",
    "value": "+29%",
    "label": "Listing conversion"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.8",
    "label": "Seller rating held"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "97%",
    "label": "On-time dispatch"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "-21%",
    "label": "Return rate"
  }
];

const heroChecks = [
  "Honest model first: Fnac shoppers expect French-language listings, service and returns, and your offer sits next to Fnac's own range",
  "Catalogue quality treated as the ranking input it is: attributes, categories and content completed in French, not translated as an afterthought",
  "Price, stock and delivery promise managed as one system across Fnac and your other French channels"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "Machine-translated French",
    "body": "Listings that read as translated, costing trust with shoppers who have a domestic alternative."
  },
  {
    "icon": "fa-solid fa-file-lines",
    "title": "Incomplete attributes",
    "body": "Missing specifications or compatibility data that filters products out of comparison shortlists."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price above French competitors",
    "body": "The same product cheaper on Cdiscount or Amazon.fr with no service reason to pay more."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Cross-border delivery too slow",
    "body": "Two-week delivery windows next to domestic sellers promising days."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock not synchronised",
    "body": "Overselling against a shared pool, then cancellations that damage the seller rating."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns process not in French",
    "body": "Withdrawal-rights cases handled slowly, in the wrong language, until they escalate."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot filter",
    "body": "Brand, model and key attributes buried, so search filters exclude the listing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Customer questions unanswered",
    "body": "French messages about delivery, warranty or compatibility sitting for days."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Warranty and service unclear",
    "body": "No clear guarantee information for technology and appliance purchases."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No margin view for France",
    "body": "Commission, cross-border shipping and returns blended so France looks healthier than it is."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "French peaks missed",
    "body": "Soldes, rentrée and Christmas ranges listed after competitors have taken the demand."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Managed in spare moments",
    "body": "Price checks, stock sync and French messages squeezed around everything else."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Fnac Marketplace Management",
    "href": "/ecommerce-management/",
    "body": "Seller account operations, price and stock discipline and the weekly trading rhythm in France."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Attributes, specifications, variants and category placement completed for every product."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Fnac SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "French keyword and attribute research for how shoppers search by brand, model and use case."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion & Visibility Management",
    "href": "/ecommerce-ppc/",
    "body": "Promotions and sponsored visibility where eligible, measured against French margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Peak Management",
    "body": "Soldes, rentrée, Black Friday and Christmas planned with stock and content ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Main images, specification graphics and lifestyle content with French text where needed."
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
    "title": "Analytics & France Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Margin by category in France, plus expansion planning across French channels."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "French keyword research from shopper behaviour",
      "Competitor price benchmarking in France",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model and key detail clear",
      "Specifications and compatibility in full",
      "Delivery and returns information in French",
      "Copy written natively for French shoppers"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Structure",
    "items": [
      "Variant structure by size, colour and capacity",
      "EAN and attribute completeness checked",
      "Main-image standards across the range",
      "New-release launch readiness and timing"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Conversion tracked by category",
      "Price position reviewed against French competitors",
      "Review themes fed back into content",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller account management and catalogue maintenance",
    "Price and stock synchronisation with your warehouse or ERP",
    "Order, dispatch and tracking-upload monitoring"
  ],
  [
    "French-language customer messages and warranty queries",
    "Returns processing under French consumer law",
    "Seller rating and policy-compliance monitoring"
  ],
  [
    "VAT and invoicing data kept marketplace-ready",
    "Performance reporting by category and product",
    "Ongoing optimization queued weekly by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "French keyword research, not translated English terms",
    "Title optimization with brand and model up front",
    "Attribute completeness, which feeds search filters"
  ],
  [
    "Category placement checked against how shoppers browse",
    "Review volume and rating as ranking inputs",
    "Content depth that answers pre-purchase questions"
  ],
  [
    "Price and delivery promise as visibility factors",
    "Competitor tracking on identical products",
    "Seasonal French search demand planned into the range"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored visibility where your category is eligible",
    "Promotion mechanics with modelled French margin",
    "Launch support separated from evergreen trading"
  ],
  [
    "Budget planned around soldes and rentrée peaks",
    "Click and conversion data reviewed weekly",
    "Peak bidding set before Black Friday, not during it"
  ],
  [
    "Paid spend measured against net margin after commission",
    "Price-promotion guardrails so ads do not fund a loss",
    "Spend coordinated across Fnac, Cdiscount and your store"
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
    "Price monitoring across French competitors"
  ],
  [
    "Product-safety and labelling compliance for France",
    "Campaign and policy-change awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/can-lang-french.webp",
    "alt": "Wet cobbled street of stone buildings and shopfronts in a French town",
    "title": "French market"
  },
  {
    "img": "/images/ecommerce-creative-content-cadence-audio.webp",
    "alt": "White wired earbuds with coiled cable on a plain background",
    "title": "Audio & tech"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Bright minimalist living room with a curved white sofa",
    "title": "Home & living"
  },
  {
    "img": "/images/jumia-tile-lifestyle.webp",
    "alt": "Leather armchair and shelving styled in a warm living room",
    "title": "Lifestyle shot"
  },
  {
    "img": "/images/shopee-tile-campaign.webp",
    "alt": "Woman drawing on a tablet at a desk in front of bookshelves",
    "title": "Culture & media"
  },
  {
    "img": "/images/walmart-tile-brandpage.webp",
    "alt": "Desktop monitor showing a design layout beside a keyboard",
    "title": "Brand content"
  },
  {
    "img": "/images/ebay-tile-lifestyle.webp",
    "alt": "Pump bottles and folded towels beside a vase of blossom",
    "title": "Beauty & care"
  },
  {
    "img": "/images/daraz-tile-banner.webp",
    "alt": "Monitor showing mobile app screens on a desk with headphones",
    "title": "Digital storefront"
  }
];

const creativeLists: string[][] = [
  [
    "Main images that read clearly at search-result size",
    "Specification and compatibility graphics",
    "Lifestyle imagery matched to French homes",
    "French text on images where text is needed"
  ],
  [
    "Scale and dimension shots for home products",
    "Energy-label and compliance imagery where required",
    "Campaign creative for soldes and rentrée",
    "Short demonstration video for feature-led products"
  ]
];

const journeyLabels = [
  "Discovery",
  "Product page",
  "Delivery promise",
  "Service & repeat"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against identical products in France",
      "Titles aligned to French search intent",
      "Range structured so variants do not cannibalise"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "French content quality and legibility",
      "Specification and compatibility clarity",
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
      "Accessory and media attach",
      "New-release communication",
      "Service experience that earns the next purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Stock & content",
  "Listings live",
  "Visibility push",
  "Peak trading",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French Retail Calendar",
    "items": [
      "Soldes, rentrée, Black Friday and Christmas planned ahead",
      "Category peaks mapped to French demand",
      "Stock and content planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount construction with modelled margin",
      "Price monitoring across French channels during events",
      "Bundle offers where marketplace rules allow"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for peak windows",
      "Category and campaign page readiness",
      "New-release support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Net margin after commission, shipping and returns",
      "Return-rate quality from campaign buyers",
      "Learnings fed into the next French peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account, listings, French content quality, price position, delivery promise and ratings. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "French keyword research, competitor benchmarking, plus a margin model with commission, shipping, returns and VAT in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the French retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix content, attributes and variants before pushing traffic."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Promotions and visibility timed to French demand, scaled into soldes and Christmas."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, dispatch and returns monitored weekly, then scaling — more categories or adjacent French channels."
  }
];

const fitRows = [
  {
    "goal": "Launch on Fnac",
    "fit": "Marketplace onboarding, catalogue build and French trading setup."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Listing management — French copy, attributes, specifications and variants."
  },
  {
    "goal": "Improve search visibility",
    "fit": "Fnac SEO plus attribute and category work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus price and delivery promise plus visibility, in that order."
  },
  {
    "goal": "Sell into France from abroad",
    "fit": "Cross-border logistics, tax readiness and French service setup."
  },
  {
    "goal": "Protect the seller rating",
    "fit": "Dispatch discipline, French returns handling and message response times."
  },
  {
    "goal": "Prepare for French peaks",
    "fit": "Stock, content and promotions planned ahead of soldes and Christmas."
  },
  {
    "goal": "Sell across French channels",
    "fit": "One price and stock plan across Fnac, Cdiscount and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-language",
    "title": "French-Native Content",
    "body": "Listings and service written for French shoppers, not machine-translated."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Your offer sits next to Fnac's own range; we say what that means before you spend."
  },
  {
    "icon": "fa-solid fa-book-open",
    "title": "Culture & Tech Fluency",
    "body": "From media and gaming to appliances and home, categories handled on their own terms."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Messages, dispatch and returns monitored weekly, because ratings gate visibility."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French Calendar Discipline",
    "body": "Soldes, rentrée and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "French margin by category drives decisions, not blended revenue."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, shipping and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Fnac alongside Cdiscount and your own store, with price kept in harmony."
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
    "name": "Maison Sonore",
    "sub": "Fnac — audio & technology",
    "img": "/images/elc-hero.webp",
    "alt": "Shelves displaying headphones, speakers and small audio devices",
    "gallery": "Maison Sonore listing creative",
    "challenge": "Good products, weak French listings: translated copy, missing specifications, and delivery promises slower than domestic sellers.",
    "services": "Marketplace management, French content and promotions.",
    "strategy": "Rewrite listings natively in French, complete attributes, and reset delivery promises the warehouse could actually keep.",
    "result": "Conversion and rating up across the core range within one quarter.",
    "metrics": [
      {
        "value": "+29%",
        "label": "Conversion"
      },
      {
        "value": "4.8",
        "label": "Seller rating"
      },
      {
        "value": "97%",
        "label": "On-time dispatch"
      }
    ]
  },
  {
    "name": "Atelier Maison",
    "sub": "Fnac — home & living",
    "img": "/images/fur-hero.webp",
    "alt": "Modern living room with grey sofas and floor-to-ceiling windows",
    "gallery": "Atelier Maison lifestyle content",
    "challenge": "Returns driven by size confusion and a returns process French customers could not follow.",
    "services": "Catalog operations, creative and returns process.",
    "strategy": "Dimension graphics on every listing, honest scale photography, and a French returns journey end to end.",
    "result": "Return rate down and margin per order improved on the same range.",
    "metrics": [
      {
        "value": "-21%",
        "label": "Return rate"
      },
      {
        "value": "+16%",
        "label": "Margin/order"
      },
      {
        "value": "+24%",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Librairie Moderne",
    "sub": "Fnac — media & leisure",
    "img": "/images/can-ind-home.webp",
    "alt": "Living room with bookshelves, grey sofa and garden view",
    "gallery": "Librairie Moderne seasonal edit",
    "challenge": "Seasonal releases listed late into rentrée and Christmas, after competitors had taken the demand.",
    "services": "Campaigns, listings and analytics.",
    "strategy": "Release calendar planned a season ahead, content ready before peaks, and visibility timed to demand.",
    "result": "Peak-season sell-through up on comparable releases year on year.",
    "metrics": [
      {
        "value": "+38%",
        "label": "Peak sell-through"
      },
      {
        "value": "61%",
        "label": "Sales in peaks"
      },
      {
        "value": "+22%",
        "label": "New-release sales"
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
    <div className="fnc-card-head">
      <span className="fnc-tile fnc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fnc-list-card">
      <div className="fnc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FnacSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fnc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Fnac Seller Management</Pill>
              <h1>Fnac Seller Management for Brands Selling in France</h1>
              <p className="lead">Fnac is where France buys culture, technology and home products, and its marketplace puts third-party sellers in front of that trusted audience — next to Fnac's own range. Winning there takes native French content, complete catalogue data, and price, stock and delivery discipline.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fnc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fnac audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fnc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-marketplace-europe-shop-night.webp"
                  alt="Traditional European shopfront glowing on a cobbled street at dusk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fnc-hero-stats">
                {heroStats.map((s) => (
                  <div className="fnc-hero-stat" key={s.label}>
                    <span className="fnc-hero-stat-icon">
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
      <section className="section fnc-page">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Fnac seller challenges we solve</h2>
            <p className="lead">Fnac shoppers expect French-language service and reliable delivery. Most underperforming sellers lose on translated content and slow delivery long before price is the problem.</p>
          </div>
          <div className="fnc-prob-grid">
            {problems.map((pr) => (
              <article className="fnc-prob-card" key={pr.title}>
                <span className="fnc-tile fnc-tile-orange fnc-tile-lg">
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
      <section className="section section-soft fnc-page">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Fnac services</h2>
            <p className="lead">Eight services covering the whole marketplace operation. On Fnac, French content quality and delivery promise gate everything else, so that is where the work starts.</p>
          </div>
          <div className="fnc-services-grid">
            {services.map((sv) => (
              <article className="fnc-service-card" key={sv.num}>
                <p className="fnc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="fnc-closing">Selling elsewhere in France too? See <Link href="/cdiscount-seller-management/">Cdiscount</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fnc-page">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. French message response and dispatch discipline are the two things that most often hold a Fnac seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fnc-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Fnac.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fnc-page">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually language-sensitive, because a French shopper reads translated copy as a warning sign.</p>
          </div>
          <div className="fnc-ops-grid">
            {catalogCards.map((c) => (
              <article className="fnc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fnc-closing">On the last few catalogues we audited, most listings were machine-translated with empty attributes. Fixing both is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fnc-page">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Fnac search & organic visibility</h2>
            <p className="lead">Fnac discovery mixes search, filters, category browsing and price comparison. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fnc-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  fnc-page">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Fnac advertising & paid growth</h2>
            <p className="lead">Paid levers on Fnac are promotions and sponsored visibility where your category is eligible. Timing them to French peaks matters more than raw spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fnc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fnc-page">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Imagery and French text carry the listing. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="fnc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fnc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fnc-bullets-card">
            <div className="fnc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fnc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fnc-page fnc-navy">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Fnac, French content quality and delivery promise do much of the selling.</p>
          </div>
          <div className="fnc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fnc-journey-item">
                <h4 className="fnc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fnc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fnc-conv-grid">
            {conversionCards.map((c) => (
              <article className="fnc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fnc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fnc-closing fnc-closing-navy">A listing with empty attributes quietly caps its own traffic no matter how good the product is. Fixing the data is often worth more than new range.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  fnc-page">
        <div className="container">
          <div className="fnc-head">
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
      <section className="section fnc-page">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The French calendar concentrates around the soldes, rentrée, Black Friday and Christmas. Planning stock and content around them decides a large share of the year.</p>
          </div>
          <div className="fnc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fnc-timeline-item">
                <h4 className="fnc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fnc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fnc-ops-grid">
            {campaignCards.map((c) => (
              <article className="fnc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fnc-closing">Peak moments are won on stock and content preparation, not last-minute price cuts. Treating the soldes as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fnc-page">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Fnac growth process</h2>
            <p className="lead">Six steps. French content and catalogue data sit at the front, because nothing else can start until listings are complete and credible.</p>
          </div>
          <div className="fnc-steps-grid">
            {steps.map((st) => (
              <article className="fnc-step-card" key={st.num}>
                <p className="fnc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="fnc-closing">Promoting translated listings is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fnc-page">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Fnac services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="fnc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`fnc-compare-row${i % 2 === 1 ? " fnc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fnc-page">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Fnac</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="fnc-why-grid">
            {whyUs.map((w) => (
              <article className="fnc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fnc-page">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Fnac results & case studies</h2>
            <p className="lead">Three Fnac sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="fnc-case-grid">
            {cases.map((c) => (
              <article className="fnc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="fnc-case-sub">{c.sub}</p>
                <Image className="fnc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="fnc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fnc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fnc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fnc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fnc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fnc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fnc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fnc-case-btns">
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
      <section className="section fnc-page">
        <div className="container">
          <div className="fnc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Fnac FAQs</h2>
            <p className="lead">Eight questions that come up in most Fnac conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fnc-page final-cta-blue fnc-cta">
        <div className="container">
          <h2>Find out what your Fnac range is actually capable of</h2>
          <p className="lead">Book a Fnac audit. We will review French content quality, listing completeness, search visibility, pricing, delivery promise and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fnc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fnac audit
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
