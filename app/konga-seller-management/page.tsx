import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Konga Seller Management Agency | Nigeria Marketplace Growth",
  description: "Konga seller management for brands and retailers selling in Nigeria: marketplace listings, pricing in naira, Konga logistics and fulfilment readiness, promotions where eligible, and seller operations.",
  alternates: { canonical: "https://dazzlecommerce.com/konga-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/konga-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Konga Seller Management Agency | Nigeria Marketplace Growth",
    description: "Konga seller management for brands and retailers selling in Nigeria: marketplace listings, pricing in naira, Konga logistics and fulfilment readiness, promotions where eligible, and seller operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Konga Seller Management Agency | Nigeria Marketplace Growth",
    description: "Konga seller management for brands and retailers selling in Nigeria: marketplace listings, pricing in naira, Konga logistics and fulfilment readiness, promotions where eligible, and seller operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Konga?",
    "a": "Konga is a Nigerian eCommerce marketplace and retailer selling electronics, phones, home goods, fashion and more to customers across Nigeria, with its own logistics network and pickup options. Third-party sellers list alongside Konga's own range, so trust and delivery reliability decide who wins the order."
  },
  {
    "q": "How do Konga seller fees work?",
    "a": "Sellers generally pay a category-dependent commission on marketplace sales, and may pay for delivery, fulfilment or promotional services depending on the arrangement. We model commission, delivery cost, returns and payment timing in naira with the current seller terms before pricing anything."
  },
  {
    "q": "Do we need to be based in Nigeria?",
    "a": "In practice you need stock, fulfilment and customer service that work for Nigerian delivery realities, whether through your own operation, a local partner, or Konga's logistics services where available. Cross-border shipping into Nigeria is slow and duty-exposed, so local stock usually decides feasibility."
  },
  {
    "q": "Why are our listings not selling?",
    "a": "Usually trust and basics: weak photos, incomplete specifications, prices that ignore naira movements and competitor offers, or delivery promises customers do not believe. Nigerian shoppers compare carefully and read seller ratings before paying."
  },
  {
    "q": "How does delivery work across Nigeria?",
    "a": "Delivery speed and cost vary sharply between Lagos and other states, and pickup points matter where home delivery is difficult. Honest delivery estimates by region, tracked dispatch and packaging that survives the journey are essential."
  },
  {
    "q": "How do payments and returns work?",
    "a": "Customers pay through the platform's payment options, which may include pay-on-delivery arrangements in some cases, and returns follow marketplace policy. Failed deliveries and refused orders are a real cost line in Nigeria and need managing, not ignoring."
  },
  {
    "q": "Who owns the Konga seller account?",
    "a": "You do, always. The account, listings, content and performance history sit with your business. We work as your operating partner with the access you grant, and everything stays documented and yours."
  },
  {
    "q": "Can you manage Konga alongside Jumia?",
    "a": "Yes, and Nigerian shoppers compare across both, so price and stock need one plan across Konga, Jumia and your own store. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "+33%",
    "label": "Listing conversion"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.5",
    "label": "Seller rating held"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "94%",
    "label": "On-time dispatch"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "-19%",
    "label": "Failed deliveries"
  }
];

const heroChecks = [
  "Honest model first: Konga is a Nigerian marketplace where delivery reliability, seller ratings and naira pricing decide who gets the order",
  "Listings built for trust: real photos, complete specifications and honest delivery estimates by region",
  "Price, stock and fulfilment managed as one system across Konga, Jumia and your own Nigerian store"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-camera",
    "title": "Weak or borrowed photos",
    "body": "Supplier images that do not match the delivered product, destroying trust and driving returns."
  },
  {
    "icon": "fa-solid fa-file-lines",
    "title": "Incomplete specifications",
    "body": "Missing model, size or compatibility detail that comparison shoppers need."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing stale in naira terms",
    "body": "Prices set once and left while exchange rates and competitor offers move around them."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises not believed",
    "body": "One national delivery estimate when Lagos and other states are very different realities."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock not synchronised",
    "body": "Overselling against a shared pool, then cancellations that damage the seller rating."
  },
  {
    "icon": "fa-solid fa-money-bill-wave",
    "title": "Failed and refused deliveries",
    "body": "Orders shipped, refused or undeliverable, with the delivery cost landing on the seller."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns handled ad hoc",
    "body": "No clear returns process, so disputes escalate instead of resolving."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot filter",
    "body": "Brand, model and key attributes buried, so search filters exclude the listing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Customer questions unanswered",
    "body": "Questions about authenticity, warranty and delivery sitting for days."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Authenticity doubts unaddressed",
    "body": "No warranty or genuine-product reassurance in categories full of imitations."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Nigerian peaks missed",
    "body": "Yakata, Black Friday and festive-season ranges listed after competitors take the demand."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Managed in spare moments",
    "body": "Price checks, stock sync and messages squeezed around everything else."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Konga Marketplace Management",
    "href": "/ecommerce-management/",
    "body": "Seller account operations, price and stock discipline and the weekly trading rhythm in Nigeria."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Specifications, variants, attributes and category placement completed for every product."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Konga SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword and attribute research for how Nigerian shoppers search by brand, model and need."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Visibility Management",
    "href": "/ecommerce-ppc/",
    "body": "Campaigns and sponsored visibility where eligible, measured against naira margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Peak Management",
    "body": "Yakata, Black Friday and festive peaks planned with stock and content ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Real product photography, specification graphics and campaign creative that build trust."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Rate Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Price, delivery promise, content and ratings worked as one conversion system."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Nigeria Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Margin by category and region, plus expansion planning across Nigerian channels."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Nigerian shopper behaviour",
      "Competitor price benchmarking in naira",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model and key detail clear",
      "Specifications, sizes and compatibility in full",
      "Warranty and authenticity information up front",
      "Delivery estimates honest by region"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Structure",
    "items": [
      "Variant structure by size, colour and capacity",
      "Attribute completeness checked",
      "Main-image standards across the range",
      "New-product launch readiness and timing"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Conversion tracked by category",
      "Price position reviewed as naira rates move",
      "Review themes fed back into content",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller account management and catalogue maintenance",
    "Price and stock synchronisation with your warehouse",
    "Order, dispatch and tracking monitoring"
  ],
  [
    "Customer messages on authenticity, warranty and delivery",
    "Returns and dispute handling under marketplace policy",
    "Seller rating and policy-compliance monitoring"
  ],
  [
    "Failed-delivery and refusal tracking by region",
    "Performance reporting by category and state",
    "Ongoing optimization queued weekly by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Nigerian search behaviour",
    "Title optimization with brand and model up front",
    "Attribute completeness, which feeds search filters"
  ],
  [
    "Category placement checked against how shoppers browse",
    "Seller rating and review volume as ranking inputs",
    "Content depth that answers authenticity questions"
  ],
  [
    "Price position in naira against competitors",
    "Delivery promise and pickup options as visibility factors",
    "Seasonal Nigerian search demand planned into the range"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored visibility where your category is eligible",
    "Campaign and voucher mechanics with modelled margin",
    "Launch support separated from evergreen trading"
  ],
  [
    "Budget planned around Yakata and festive peaks",
    "Click and conversion data reviewed weekly",
    "Peak bidding set before Black Friday, not during it"
  ],
  [
    "Paid spend measured against net margin after commission and delivery",
    "Discount guardrails so promotions do not fund a loss",
    "Spend coordinated across Konga, Jumia and your own store"
  ]
];

const healthLists: string[][] = [
  [
    "Seller rating, reviews and message response times",
    "Listing status — suppressed, flagged or non-compliant items",
    "Dispatch time and tracking-upload performance"
  ],
  [
    "Cancellation, return and failed-delivery rates by region",
    "Stock accuracy against the shared inventory pool",
    "Price monitoring across Nigerian competitors"
  ],
  [
    "Product authenticity and labelling compliance",
    "Campaign and policy-change awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/jumia-tile-main.webp",
    "alt": "Dark bottle with a red label photographed against a black background",
    "title": "Main image"
  },
  {
    "img": "/images/jumia-tile-lifestyle.webp",
    "alt": "Leather armchair and shelving styled in a warm living room",
    "title": "Lifestyle shot"
  },
  {
    "img": "/images/jumia-tile-variation.webp",
    "alt": "Bright colour cards arranged in a circle on a white surface",
    "title": "Colour variants"
  },
  {
    "img": "/images/jumia-tile-size.webp",
    "alt": "Tape measure wrapped around fingers to show scale",
    "title": "Size & scale"
  },
  {
    "img": "/images/jumia-case-kanto.webp",
    "alt": "Black frying pans and stacked saucepans on a marble surface",
    "title": "Home & kitchen"
  },
  {
    "img": "/images/daraz-tile-store.webp",
    "alt": "Designer editing headphone product images on a monitor",
    "title": "Listing creative"
  },
  {
    "img": "/images/daraz-tile-banner.webp",
    "alt": "Monitor showing mobile app screens on a desk with headphones",
    "title": "Storefront banner"
  },
  {
    "img": "/images/jumia-tile-campaign.webp",
    "alt": "Woman drawing on a tablet at a desk in front of bookshelves",
    "title": "Campaign creative"
  }
];

const creativeLists: string[][] = [
  [
    "Real product photos, never borrowed supplier images",
    "Specification and compatibility graphics",
    "Scale and dimension shots for home products",
    "Warranty and authenticity badges where genuine"
  ],
  [
    "Lifestyle imagery matched to Nigerian homes",
    "Campaign creative for Yakata and festive peaks",
    "Price and offer graphics kept current in naira",
    "Short demonstration video for feature-led products"
  ]
];

const journeyLabels = [
  "Discovery",
  "Product page",
  "Delivery promise",
  "Trust & repeat"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price in naira against Nigerian competitors",
      "Titles aligned to shopper search intent",
      "Range structured so variants do not cannibalise"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Real photography and thumbnail legibility",
      "Specification, size and compatibility clarity",
      "Delivery estimate and pickup framing by region"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Seller rating and review quality",
      "Authenticity and warranty information up front",
      "Tracked, on-time dispatch"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Accessory and consumable attach",
      "Festive-season communication to past buyers",
      "Service experience that earns the next order"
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
    "title": "Nigerian Retail Calendar",
    "items": [
      "Yakata, Black Friday and festive season planned ahead",
      "Payday and school-resumption demand mapped",
      "Stock and content planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount construction with modelled naira margin",
      "Price monitoring across Konga and Jumia during events",
      "Bundle offers where marketplace rules allow"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for peak windows",
      "Category and campaign page readiness",
      "New-product support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Net margin after commission, delivery and returns",
      "Failed-delivery quality from campaign orders",
      "Learnings fed into the next Nigerian peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account, listings, pricing, delivery promise, ratings and failed-delivery rates. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Nigerian keyword research, competitor benchmarking, plus a margin model with commission, delivery, returns and refusals in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Nigerian retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix photography, specifications and variants before pushing traffic."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to demand, scaled into Yakata and the festive season."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, dispatch and failed deliveries monitored weekly, then scaling — more categories or adjacent Nigerian channels."
  }
];

const fitRows = [
  {
    "goal": "Launch on Konga",
    "fit": "Marketplace onboarding, catalogue build and Nigerian trading setup."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Listing management — real photos, specifications, variants and pricing."
  },
  {
    "goal": "Improve search visibility",
    "fit": "Konga SEO plus attribute and category work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus price and delivery promise plus visibility, in that order."
  },
  {
    "goal": "Reduce failed deliveries",
    "fit": "Regional delivery estimates, confirmation process and packaging standards."
  },
  {
    "goal": "Protect the seller rating",
    "fit": "Dispatch discipline, dispute handling and message response times."
  },
  {
    "goal": "Prepare for Nigerian peaks",
    "fit": "Stock, content and campaigns planned ahead of Yakata and Christmas."
  },
  {
    "goal": "Sell across Nigeria",
    "fit": "One price and stock plan across Konga, Jumia and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Nigeria-Native Focus",
    "body": "Regional delivery, naira pricing and trust signals handled as trading inputs."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Failed deliveries and refusal costs explained before you spend anything."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Real Photography",
    "body": "Your actual product, photographed properly — never borrowed supplier images."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Messages, dispatch and disputes monitored weekly, because ratings gate orders."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Yakata and the festive season planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Margin by category and region drives decisions, not blended revenue."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Konga alongside Jumia and your own store, with price kept in harmony."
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
    "name": "Voltway Nigeria",
    "sub": "Konga — phones & electronics",
    "img": "/images/jumia-case-voltway.webp",
    "alt": "Person working on a laptop showing an orange analytics dashboard",
    "gallery": "Voltway listing creative",
    "challenge": "Genuine products losing to cheaper listings because authenticity and warranty were never stated, and photos were borrowed supplier shots.",
    "services": "Marketplace management, photography and pricing.",
    "strategy": "Reshoot the range, publish warranty terms on every listing, and set a weekly naira price-review rhythm.",
    "result": "Conversion and rating up across the core range, with disputes down.",
    "metrics": [
      {
        "value": "+33%",
        "label": "Conversion"
      },
      {
        "value": "4.5",
        "label": "Seller rating"
      },
      {
        "value": "94%",
        "label": "On-time dispatch"
      }
    ]
  },
  {
    "name": "Kanto Home",
    "sub": "Konga — home & kitchen",
    "img": "/images/jumia-case-kanto.webp",
    "alt": "Black frying pans and stacked saucepans on a marble surface",
    "gallery": "Kanto range photography",
    "challenge": "Failed deliveries eating margin: one national delivery promise, weak packaging, and no order-confirmation step.",
    "services": "Fulfilment process, listings and analytics.",
    "strategy": "Regional delivery estimates, packaging standards for the journey, and confirmation before dispatch on high-risk orders.",
    "result": "Failed deliveries down and margin per order improved on the same range.",
    "metrics": [
      {
        "value": "-19%",
        "label": "Failed deliveries"
      },
      {
        "value": "+15%",
        "label": "Margin/order"
      },
      {
        "value": "+21%",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Lumea Beauty",
    "sub": "Konga — beauty & personal care",
    "img": "/images/jumia-case-lumea.webp",
    "alt": "Pastel colour cards fanned out on a light surface",
    "gallery": "Lumea campaign creative",
    "challenge": "Festive-season demand missed because campaign stock and content were ready weeks late.",
    "services": "Campaigns, creative and promotions.",
    "strategy": "Yakata and festive ranges planned a season ahead, content ready before peaks, and visibility timed to demand.",
    "result": "Peak-season sell-through up on comparable products year on year.",
    "metrics": [
      {
        "value": "+39%",
        "label": "Peak sell-through"
      },
      {
        "value": "58%",
        "label": "Sales in peaks"
      },
      {
        "value": "+25%",
        "label": "New-product sales"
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
    <div className="kng-card-head">
      <span className="kng-tile kng-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kng-list-card">
      <div className="kng-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KongaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kng-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Konga Seller Management</Pill>
              <h1>Konga Seller Management for Brands Selling in Nigeria</h1>
              <p className="lead">Konga is one of Nigeria's best-known online marketplaces, where third-party sellers sit next to Konga's own range and shoppers judge you on price in naira, delivery reliability and seller rating. Winning there takes real photography, complete listings, and fulfilment that survives Nigerian delivery realities.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kng-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Konga audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kng-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jumia-hero.webp"
                  alt="Traders selling fruit and vegetables at an open-air African market"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kng-hero-stats">
                {heroStats.map((s) => (
                  <div className="kng-hero-stat" key={s.label}>
                    <span className="kng-hero-stat-icon">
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
      <section className="section kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Konga seller challenges we solve</h2>
            <p className="lead">Konga shoppers compare carefully and read ratings before paying. Most underperforming sellers lose on trust, stale naira pricing and delivery promises long before range is the problem.</p>
          </div>
          <div className="kng-prob-grid">
            {problems.map((pr) => (
              <article className="kng-prob-card" key={pr.title}>
                <span className="kng-tile kng-tile-orange kng-tile-lg">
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
      <section className="section section-soft kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Konga services</h2>
            <p className="lead">Eight services covering the whole marketplace operation. On Konga, trust signals and delivery discipline gate everything else, so that is where the work starts.</p>
          </div>
          <div className="kng-services-grid">
            {services.map((sv) => (
              <article className="kng-service-card" key={sv.num}>
                <p className="kng-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="kng-closing">Selling elsewhere in Nigeria too? See <Link href="/jumia-seller-management/">Jumia</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Dispatch discipline and failed-delivery control are the two things that most often hold a Konga seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kng-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Konga.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually trust-sensitive, because a Nigerian shopper has seen borrowed photos and imitation products before.</p>
          </div>
          <div className="kng-ops-grid">
            {catalogCards.map((c) => (
              <article className="kng-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kng-closing">On the last few catalogues we audited, most listings used supplier photos with no warranty information. Fixing both is usually free conversion and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Konga search & organic visibility</h2>
            <p className="lead">Konga discovery mixes search, filters, category browsing and price comparison. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kng-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Konga advertising & paid growth</h2>
            <p className="lead">Paid levers on Konga are campaigns and sponsored visibility where your category is eligible. Timing them to Nigerian peaks matters more than raw spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kng-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photography is the trust signal shoppers read first. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="kng-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kng-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kng-bullets-card">
            <div className="kng-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kng-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kng-page kng-navy">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Konga, trust, price and delivery promise do much of the selling.</p>
          </div>
          <div className="kng-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kng-journey-item">
                <h4 className="kng-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kng-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kng-conv-grid">
            {conversionCards.map((c) => (
              <article className="kng-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kng-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kng-closing kng-closing-navy">A listing with borrowed photos quietly caps its own conversion no matter how good the product is. Fixing trust is often worth more than new range.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch time and failed-delivery rates affect buyer trust and marketplace standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Nigerian calendar concentrates around Yakata, Black Friday, payday and the festive season. Planning stock and content around them decides a large share of the year.</p>
          </div>
          <div className="kng-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kng-timeline-item">
                <h4 className="kng-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kng-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kng-ops-grid">
            {campaignCards.map((c) => (
              <article className="kng-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kng-closing">Peak moments are won on stock and content preparation, not last-minute price cuts. Treating Yakata as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Konga growth process</h2>
            <p className="lead">Six steps. Trust signals and fulfilment sit at the front, because nothing else can start until listings are credible and deliverable.</p>
          </div>
          <div className="kng-steps-grid">
            {steps.map((st) => (
              <article className="kng-step-card" key={st.num}>
                <p className="kng-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="kng-closing">Promoting untrusted listings is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Konga services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="kng-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`kng-compare-row${i % 2 === 1 ? " kng-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Konga</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="kng-why-grid">
            {whyUs.map((w) => (
              <article className="kng-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Konga results & case studies</h2>
            <p className="lead">Three Konga sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="kng-case-grid">
            {cases.map((c) => (
              <article className="kng-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="kng-case-sub">{c.sub}</p>
                <Image className="kng-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="kng-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kng-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kng-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kng-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kng-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kng-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kng-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kng-case-btns">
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
      <section className="section kng-page">
        <div className="container">
          <div className="kng-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Konga FAQs</h2>
            <p className="lead">Eight questions that come up in most Konga conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section kng-page final-cta-blue kng-cta">
        <div className="container">
          <h2>Find out what your Konga range is actually capable of</h2>
          <p className="lead">Book a Konga audit. We will review listing quality, search visibility, naira pricing, delivery promise, ratings and failed deliveries, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row kng-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Konga audit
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
