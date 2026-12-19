import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "BrandAlley Seller Management Agency | UK Flash Sales",
  description: "BrandAlley management for UK brands and suppliers: flash and private sale planning, supplier terms, stock commitment, pricing, delivery windows and brand equity.",
  alternates: { canonical: "https://dazzlecommerce.com/brandalley-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_GB",
    url: "https://dazzlecommerce.com/brandalley-seller-management/",
    siteName: "Dazzle Commerce",
    title: "BrandAlley Seller Management Agency | UK Flash Sales",
    description: "BrandAlley management for UK brands and suppliers: flash and private sale planning, supplier terms, stock commitment, pricing, delivery windows and brand equity.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BrandAlley Seller Management Agency | UK Flash Sales",
    description: "BrandAlley management for UK brands and suppliers: flash and private sale planning, supplier terms, stock commitment, pricing, delivery windows and brand equity.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is BrandAlley a normal marketplace?",
    "a": "Not really. It centres on time-limited flash and private sales of recognised brands, so assortment, stock and terms are agreed for an event rather than listed indefinitely. We verify the current model and terms for your category before planning anything."
  },
  {
    "q": "Can any brand run a sale there?",
    "a": "No. The calendar is curated around brand strength, stock depth, price and service. We prepare the case and the numbers, but an event is BrandAlley's decision and never guaranteed."
  },
  {
    "q": "How do BrandAlley commercial terms work?",
    "a": "Expect negotiated supplier terms covering margin or commission, payment, delivery, returns and unsold stock. Those details decide whether a sale is worthwhile, so we model from the written terms, not a headline."
  },
  {
    "q": "Why are delivery times longer?",
    "a": "Flash-sale models often consolidate stock after the event, so lead times can exceed ordinary eCommerce. Stating the window clearly, and keeping it, matters more than promising speed."
  },
  {
    "q": "Will deep discounts hurt our brand?",
    "a": "They can. Season, assortment, depth, frequency and visibility all need guardrails, and current lines should rarely be the clearance offer. Protecting equity is part of the plan, not an afterthought."
  },
  {
    "q": "What about UK pricing and consumer law?",
    "a": "UK VAT, consumer contracts, returns rights and defensible reference pricing all apply. Discount claims need a documented basis and condition and season should be clear."
  },
  {
    "q": "Who owns the relationship and data?",
    "a": "Your business does — supplier relationship, product data and sales history. We work with granted access and document everything for handover."
  },
  {
    "q": "Can you coordinate it with other clearance routes?",
    "a": "Yes, sequencing BrandAlley, your own outlet and other off-price channels so stock, price and timing do not fight each other."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bolt",
    "value": "Flash sales",
    "label": "Time-limited events"
  },
  {
    "icon": "fa-solid fa-file-signature",
    "value": "Terms first",
    "label": "Supplier deal verified"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "Sharp prices",
    "label": "Reductions that stand up"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Brand equity",
    "label": "Discount with limits"
  }
];

const heroChecks = [
  "Honest model first: BrandAlley is a curated flash-sale calendar, not open listing — brand, stock depth and terms decide an event, and none is guaranteed",
  "Supplier terms, stock commitment, delivery windows and returns verified in writing before a sale is built",
  "Discount depth weighed against brand equity and the full-price business, with reference pricing kept defensible"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Terms taken on trust",
    "body": "Commission, payment, returns and unsold-stock terms assumed instead of verified in writing."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Stock not really committed",
    "body": "Units promised to a sale while still selling through other channels."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Brand equity spent cheaply",
    "body": "Current-season lines at clearance depth, in public, with no guardrails."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Reference pricing shaky",
    "body": "Was-prices with no documented basis under UK consumer rules."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery windows vague",
    "body": "Shoppers expecting next-day service from a sale model built on a wait."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Thin size depth",
    "body": "A headline brand with a handful of units, sold out before the email lands."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Content rushed",
    "body": "Supplier data uploaded as-is, with wrong colourways and missing sizes."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns unagreed",
    "body": "Who pays, who grades and where stock goes decided after the event."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Calendar collisions",
    "body": "A flash sale landing on top of your own full-price launch or promotion."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "No margin floor",
    "body": "Discount set by the room, with commission, freight and returns counted later."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Residual stock drift",
    "body": "Unsold units with no agreed exit, relisting or return route."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No post-sale reckoning",
    "body": "Revenue celebrated while net recovery per unit goes unmeasured."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "BrandAlley Account Management",
    "body": "Readiness, range planning and the trading rhythm once you are accepted and live, built around members and shoppers waiting for the next branded sale.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for designer and recognised fashion, footwear, accessories, beauty and homeware."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "BrandAlley SEO & Discovery",
    "body": "Research around brand names, sale categories and size and price filters inside a time-limited event.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and featured visibility where eligible, modelled against net margin rather than headline revenue.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Seasonal sale events, Black Friday, Christmas gifting, January clearance and brand-specific sale windows planned with stock, content and capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in front of members and shoppers waiting for the next branded sale.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Clarity, availability and basket building that complete the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across your own outlet, Secret Sales and other off-price routes, and wholesale clearance.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and browse research from brand names, sale categories and size and price filters inside a time-limited event",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance mapping: UK VAT and consumer law, defensible reference pricing, brand authorisation, product labelling and clear delivery-window information"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles written for members and shoppers waiting for the next branded sale, with the deciding detail up front",
      "Full detail on exact model and size, condition and season, reference price basis, sale end and realistic delivery window",
      "Delivery, returns and timing explained before purchase",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, finish or set",
      "Category placement matched to BrandAlley architecture",
      "Imagery and content standards for direct comparison",
      "Seasonal architecture, core lines versus event heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Seasonal refresh and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — readiness file, range and brand presentation for BrandAlley",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across UK channels"
  ],
  [
    "Customer service coordination within BrandAlley response standards",
    "Operational monitoring — stock committed to a sale window, honest delivery lead times and a returns route agreed before launch",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Research from brand names, sale categories and size and price filters inside a time-limited event",
    "Title optimization with the deciding terms up front",
    "Attribute completeness, which feeds search and filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against other UK flash-sale and outlet routes, delivery and returns included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin and stock position",
    "Featured and campaign placements where eligible, tested by category",
    "Bundles and sets that lift basket value"
  ],
  [
    "Timing built around seasonal sale events, Black Friday, Christmas gifting, January clearance and brand-specific sale windows",
    "Creative and copy prepared for every event window",
    "Launch support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against fees, VAT, fulfilment and returns",
    "Budget split across BrandAlley and adjacent channels",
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
    "Pricing monitoring across UK competitors"
  ],
  [
    "Compliance maintenance: UK VAT and consumer law, defensible reference pricing, brand authorisation, product labelling and clear delivery-window information",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-market.webp",
    "alt": "Aerial view of the Thames, bridges and the London skyline",
    "title": "A UK sale audience"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "Grey sofa and bookshelves in a calm, light-filled living room",
    "title": "Homeware events"
  },
  {
    "img": "/images/bty-insight-seo.webp",
    "alt": "Beauty bottles and tubes on two glass side tables",
    "title": "Beauty sale sets"
  },
  {
    "img": "/images/jwl-insight-seo.webp",
    "alt": "Rings displayed on linen cones in soft light",
    "title": "Jewellery and accessories"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a grid of clothing",
    "title": "Sale shopping on mobile"
  },
  {
    "img": "/images/uk-insight-strategy.webp",
    "alt": "Four colleagues reviewing charts and a laptop at a table",
    "title": "Terms and numbers first"
  },
  {
    "img": "/images/lon-channel-market.webp",
    "alt": "Stacked cartons and shelving in a stock warehouse",
    "title": "Stock committed to the event"
  },
  {
    "img": "/images/uk-exp-inbound.webp",
    "alt": "A container ship loaded with colourful containers at port",
    "title": "Supply and lead times"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that earns the click from members and shoppers waiting for the next branded sale",
    "Scale, size and detail graphics that prevent returns",
    "What's included, set contents and packaging visuals",
    "Context imagery for designer and recognised fashion, footwear, accessories, beauty and homeware"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Campaign creative for Black Friday and January clearance",
    "Brand presentation maintained to BrandAlley standard",
    "Short product clips where movement or finish sells the piece"
  ]
];

const journeyLabels = [
  "Intent",
  "Discovery",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against other UK flash-sale and outlet routes, delivery and returns included",
      "Range architecture, core lines beside event heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Clarity on exact model and size, condition and season, reference price basis, sale end and realistic delivery window",
      "Availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Genuine brands, real reductions and delivery dates that are kept",
      "Delivery and returns explained before purchase",
      "Responsive, human customer care"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "The next brand sale, adjacent labels and gifting events",
      "Seasonal ranges customers return for",
      "Habit built on reliability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The UK Trading Calendar",
    "items": [
      "Seasonal sale events, Black Friday, Christmas gifting, January clearance and brand-specific sale windows planned well ahead",
      "Ranges built around seasonal demand",
      "Stock and capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New lines supported inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, VAT, fulfilment and returns",
      "Sell-through quality, not just quantity",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns for BrandAlley. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword and competitor research, plus a margin model with fees, VAT, fulfilment and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around seasonal sale events, Black Friday, Christmas gifting, January clearance and brand-specific sale windows, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get ready and launch",
    "fit": "Readiness case, catalogue and compliance file: UK VAT and consumer law, defensible reference pricing, brand authorisation, product labelling and clear delivery-window information."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "BrandAlley SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase profitable sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Black Friday and January clearance."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and bundles for aged lines, with guardrails."
  },
  {
    "goal": "Expand across the UK",
    "fit": "Multi-channel strategy across BrandAlley, your own outlet, Secret Sales and other off-price routes, and wholesale clearance on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "BrandAlley customers are members and shoppers waiting for the next branded sale; we build for them, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "This is a curated calendar of brand sales, so brand strength, stock depth and terms decide whether an event happens. We say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because service decides standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Seasonal sale events, Black Friday, Christmas gifting, January clearance and brand-specific sale windows planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, VAT, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "BrandAlley alongside your own outlet, Secret Sales and other off-price routes, and wholesale clearance, with catalogue and pricing kept in harmony."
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
    "name": "Designer homeware supplier",
    "sub": "BrandAlley — homeware sale",
    "img": "/images/fur-insight-retention.webp",
    "alt": "Orange sofa in a living room with tropical wall panels",
    "gallery": "Event assortment rebuild",
    "challenge": "A broad, shallow range with no hero lines and delivery promises nobody had checked.",
    "services": "Assortment, terms and content.",
    "strategy": "Fewer, deeper lines, verified stock and an honest delivery window.",
    "result": "A sale that sold through without a service hangover.",
    "metrics": [
      {
        "value": "Cleaner",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Complaints"
      },
      {
        "value": "Healthier",
        "label": "Recovery"
      }
    ]
  },
  {
    "name": "Beauty brand",
    "sub": "BrandAlley — beauty event",
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact with a mirror",
    "gallery": "Sets and margin floors",
    "challenge": "Single items discounted hard, with commission and returns counted afterwards.",
    "services": "Pricing, sets and calendar.",
    "strategy": "Gift sets, margin floors and timing kept clear of full-price launches.",
    "result": "Better net recovery with less brand damage.",
    "metrics": [
      {
        "value": "Better",
        "label": "Net recovery"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Brand equity"
      }
    ]
  },
  {
    "name": "Accessories label",
    "sub": "BrandAlley — accessories",
    "img": "/images/jwl-acquisition-2.webp",
    "alt": "A large gemstone ring on a dark display cone",
    "gallery": "Guardrailed clearance",
    "challenge": "Current lines reduced in public whenever stock felt heavy.",
    "services": "Clearance policy and event planning.",
    "strategy": "Season and depth guardrails, dated events and a residual-stock exit.",
    "result": "Predictable clearance the full-price business could live with.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Guardrails"
      },
      {
        "value": "Earlier",
        "label": "Exit"
      },
      {
        "value": "Fewer",
        "label": "Price conflicts"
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
    <div className="bra-card-head">
      <span className="bra-tile bra-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bra-list-card">
      <div className="bra-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BrandAlleySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bra-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">BrandAlley Seller Management</Pill>
              <h1>BrandAlley Flash Sale Management for UK Brands and Suppliers</h1>
              <p className="lead">BrandAlley runs time-limited flash and private sales for UK shoppers who expect designer and recognised brands at a sharp reduction, and who accept a sale window and a delivery wait in exchange. That model is not ordinary marketplace listing: ranges are committed for an event, supplier terms and stock positions must be verified before anything is promised, and discount depth has to be weighed against brand equity. We plan the event end to end — assortment, pricing, content, stock and the post-sale reckoning — so clearance is a decision, not an accident.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bra-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a BrandAlley audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bra-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-land-brand.webp"
                  alt="An ornate London boutique storefront with lit display windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bra-hero-stats">
                {heroStats.map((s) => (
                  <div className="bra-hero-stat" key={s.label}>
                    <span className="bra-hero-stat-icon">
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
      <section className="section bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>BrandAlley seller challenges we solve</h2>
            <p className="lead">BrandAlley rewards brands that fit its customers and can meet its service standards. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="bra-prob-grid">
            {problems.map((pr) => (
              <article className="bra-prob-card" key={pr.title}>
                <span className="bra-tile bra-tile-orange bra-tile-lg">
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
      <section className="section section-soft bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our BrandAlley services</h2>
            <p className="lead">Eight services covering the whole BrandAlley operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="bra-services-grid">
            {services.map((sv) => (
              <article className="bra-service-card" key={sv.num}>
                <p className="bra-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bra-closing">Selling elsewhere in the UK too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bra-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to BrandAlley.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because BrandAlley standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="bra-ops-grid">
            {catalogCards.map((c) => (
              <article className="bra-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bra-closing">On many ranges we review, most listings never properly explain exact model and size, condition and season, reference price basis, sale end and realistic delivery window. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>BrandAlley search &amp; organic visibility</h2>
            <p className="lead">BrandAlley discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bra-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>BrandAlley advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on BrandAlley centre on campaigns, seasonal events and featured visibility where eligible. Timing them to the UK calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bra-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established BrandAlley ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="bra-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bra-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bra-bullets-card">
            <div className="bra-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bra-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bra-page bra-navy">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on BrandAlley, clarity, price and trust do much of the selling.</p>
          </div>
          <div className="bra-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bra-journey-item">
                <h4 className="bra-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bra-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bra-conv-grid">
            {conversionCards.map((c) => (
              <article className="bra-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bra-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bra-closing bra-closing-navy">Trust here is specific: genuine brands, real reductions and delivery dates that are kept. Building that into every listing is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bra-page">
        <div className="container">
          <div className="bra-head">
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
      <section className="section bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">The calendar concentrates around seasonal sale events, Black Friday, Christmas gifting, January clearance and brand-specific sale windows. Planning range, stock and capacity around them decides a large share of the year.</p>
          </div>
          <div className="bra-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bra-timeline-item">
                <h4 className="bra-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bra-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bra-ops-grid">
            {campaignCards.map((c) => (
              <article className="bra-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bra-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday and January clearance as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our BrandAlley growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are accepted, compliant and shoppable.</p>
          </div>
          <div className="bra-steps-grid">
            {steps.map((st) => (
              <article className="bra-step-card" key={st.num}>
                <p className="bra-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bra-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>BrandAlley services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="bra-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bra-compare-row${i % 2 === 1 ? " bra-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for BrandAlley</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bra-why-grid">
            {whyUs.map((w) => (
              <article className="bra-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>BrandAlley results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for designer and recognised fashion, footwear, accessories, beauty and homeware in the UK — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="bra-case-grid">
            {cases.map((c) => (
              <article className="bra-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bra-case-sub">{c.sub}</p>
                <Image className="bra-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bra-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bra-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bra-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bra-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bra-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bra-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bra-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bra-case-btns">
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
      <section className="section bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>BrandAlley FAQs</h2>
            <p className="lead">Eight questions that come up in most BrandAlley conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bra-page final-cta-blue bra-cta">
        <div className="container">
          <h2>Find out what your brand could do on BrandAlley</h2>
          <p className="lead">Book a BrandAlley audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bra-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a BrandAlley audit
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
