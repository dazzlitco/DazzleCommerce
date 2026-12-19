import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "KREAM Seller Management Agency | Korean Sneaker & Luxury Resale",
  description: "KREAM seller management in Korea: authenticated sneaker, streetwear and luxury resale, bid and ask pricing, inspection readiness, Korean operations and local-entity guidance.",
  alternates: { canonical: "https://dazzlecommerce.com/kream-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kream-seller-management/",
    siteName: "Dazzle Commerce",
    title: "KREAM Seller Management Agency | Korean Sneaker & Luxury Resale",
    description: "KREAM seller management in Korea: authenticated sneaker, streetwear and luxury resale, bid and ask pricing, inspection readiness, Korean operations and local-entity guidance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "KREAM Seller Management Agency | Korean Sneaker & Luxury Resale",
    description: "KREAM seller management in Korea: authenticated sneaker, streetwear and luxury resale, bid and ask pricing, inspection readiness, Korean operations and local-entity guidance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign reseller sell on KREAM directly?",
    "a": "In practice, a Korean footing is normally required: account and identity, local settlement, Korean-language operations and domestic shipping to inspection within deadlines. Professional volume also raises Korean business registration and tax duties. We map the entity or partner route before stock moves."
  },
  {
    "q": "What is KREAM, exactly?",
    "a": "KREAM is a South Korean resale platform, originally from the Naver ecosystem, for limited sneakers, streetwear, luxury, watches and collectibles. Prices form through bids and asks, and traded items are inspected for authenticity and condition before delivery."
  },
  {
    "q": "Is KREAM right for ordinary retail stock?",
    "a": "No. Demand concentrates on limited, branded and collectible product buyers verify by model and size. Unbranded or plentiful ranges belong on Coupang, Naver or Bunjang; KREAM rewards scarce, authentic, complete items."
  },
  {
    "q": "How do KREAM fees work?",
    "a": "In general terms, plan around selling fees that can vary by category, price or seller programme, plus shipping to inspection and any failure or return costs under current rules. We model net margin per pair or piece on your actual terms, never a headline rate."
  },
  {
    "q": "What happens if inspection fails?",
    "a": "The trade can be cancelled and costs or penalties may follow under KREAM rules, alongside account-standing damage. That is why sourcing, completeness checks, box and accessory control and honest condition selection happen before listing, not after a sale."
  },
  {
    "q": "New or used — what can we sell?",
    "a": "KREAM categories and condition routes change, and much of the market expects new or clearly defined condition. We check your stock against current category and condition rules item by item rather than assuming everything qualifies."
  },
  {
    "q": "Who owns the KREAM account and trading history?",
    "a": "The Korean account holder — partner contracts should protect your stock, data and exit clearly. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run KREAM alongside Bunjang and global resale?",
    "a": "Yes, with single-unit inventory control and market-by-market pricing, so a pair sold in Seoul is never promised in London. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shoe-prints",
    "value": "Sneakers+",
    "label": "Streetwear & luxury"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Inspected",
    "label": "Authentication gate"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Bid / ask",
    "label": "Transparent prices"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Korean",
    "label": "Market & operations"
  }
];

const heroChecks = [
  "Honest model first: KREAM is Korean and Korean-language — a Korean account, local settlement and domestic shipping to inspection are normally needed, and professional volume means Korean business registration and tax handling",
  "Authentication is the gate: genuine, correctly described, complete product only, packed and documented so inspection passes first time",
  "Margin modelled after platform fees, shipping, inspection failures and price movement, so a hot drop is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No Korean footing",
    "body": "No account route, settlement or way to ship to inspection on deadline."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Ordinary stock, scarce market",
    "body": "Plentiful retail lines listed where buyers want limited product."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Asks priced by hope",
    "body": "Prices set from cost plus wish, ignoring live bids and recent trades."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Inspection failures",
    "body": "Missing accessories, damaged boxes or doubtful sourcing found at inspection."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Size and model errors",
    "body": "Wrong Korean size conversion or model code, cancelling trades."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Holding through the peak",
    "body": "Drop heat fading while stock waits for a price that already passed."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Drop calendar missed",
    "body": "Releases, restocks and collaborations arriving with no stock plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Failure costs unplanned",
    "body": "Returns, penalties and shipping never priced into margin."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow dispatch",
    "body": "Inspection deadlines missed because stock was not where the system said."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Double-selling unique stock",
    "body": "The same pair promised on KREAM, Bunjang and overseas at once."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No ageing view",
    "body": "Dead sizes never repriced, cash stuck in boxes."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No market discipline",
    "body": "Buying on hype with no bid depth, size curve or exit price."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "KREAM Account Management",
    "body": "Professional selling through your Korean entity or partner and the daily market rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Inventory Management",
    "body": "Model, size and condition accuracy with single-unit, delist-everywhere control."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "KREAM Market & Price Intelligence",
    "body": "Bid, ask and recent-trade research by model, size and condition.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Offer Management",
    "body": "Ask strategy, bid acceptance rules and repricing cadence against live demand.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Drop & Season Management",
    "body": "Releases, collaborations, fashion seasons and year-end peaks planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Inspection Readiness & Creative",
    "body": "Completeness, box, tag and condition checks with evidence photography.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Trust Optimization",
    "body": "Accurate selection and fast dispatch that keep trades and standing intact.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Turnover by model and size, plus a route across Korean and global resale.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Bid, ask and recent-trade research by size",
      "Competitor seller and depth analysis in your categories",
      "Category, condition and inspection-rule mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact model, colourway and Korean size selection",
      "Condition, completeness and accessories stated truthfully",
      "Shipping-to-inspection deadlines built into operations",
      "Internal records in Korean and English, item by item"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "One record per physical unit, always",
      "Category and condition routes matched to KREAM rules",
      "Evidence photography for box, tags and accessories",
      "Range architecture, heat versus steady sellers"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Turnover tracking by model, size and age",
      "Inspection-failure analysis feeding sourcing fixes",
      "Repricing cycle as bids and trades move",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — entity file, standing and programmes",
    "Single-unit inventory and delisting control included",
    "Live bid, ask and trade monitoring across Korean resale"
  ],
  [
    "Korean operations and customer process coordination",
    "Operational monitoring — dispatch deadlines, inspection",
    "Failures, returns and penalties tracked by cause"
  ],
  [
    "Ask and offer maintenance through the day",
    "Reporting on turnover, failures and net margin",
    "Daily optimization prioritised by stock age and value"
  ]
];

const organicLists: string[][] = [
  [
    "Demand research from bids and recent trades",
    "Exact model and size selection, no keyword games",
    "Condition-route accuracy, which decides eligibility"
  ],
  [
    "Category placement done properly for every unit",
    "Completeness as a trade-completion factor",
    "Seller standing and dispatch speed as trust inputs"
  ],
  [
    "Price position against the live Korean market",
    "Stock positioned ahead of drops and seasons",
    "Competitor tracking across KREAM, Bunjang and global resale"
  ]
];

const paidLists: string[][] = [
  [
    "Ask strategy by margin, depth and age",
    "Bid-acceptance rules agreed before heat moves",
    "No discount theatre — the market price is visible"
  ],
  [
    "Timing built around drops, restocks and year-end",
    "Evidence-grade presentation for high-value pieces",
    "Heat stock separated from steady sellers"
  ],
  [
    "Price moves modelled against fees and failure risk",
    "Capital split across Korean and global resale",
    "Every move measured against net margin, not hype"
  ]
];

const healthLists: string[][] = [
  [
    "Seller standing and trade-completion monitoring",
    "Listing status — ineligible, flagged or cancelled trades",
    "Dispatch-to-inspection deadline tracking"
  ],
  [
    "Inspection failures with cause analysis by supplier",
    "Stock age and size-curve monitoring",
    "Bid and trade monitoring across Korean resale"
  ],
  [
    "Authenticity, sourcing and documentation compliance",
    "Drop and holiday calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of colourful streetwear and clothing in a shop",
    "title": "Streetwear range"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned garments and coats on studio rails",
    "title": "Limited fashion pieces"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold jewellery displayed on stands in a boutique",
    "title": "Luxury & watches context"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and small speakers on wooden shelving",
    "title": "Collectible tech"
  },
  {
    "img": "/images/ebay-tile-scale.webp",
    "alt": "Tape measure and rulers for exact size checking",
    "title": "Size verification"
  },
  {
    "img": "/images/tvv-warehouse.webp",
    "alt": "Worker checking boxed stock against a clipboard",
    "title": "Inspection readiness"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Seller packing a parcel beside a laptop and checklist",
    "title": "Deadline dispatch"
  },
  {
    "img": "/images/tsb-packing.webp",
    "alt": "Hands taping a cardboard parcel securely",
    "title": "Protected shipping"
  }
];

const creativeLists: string[][] = [
  [
    "Evidence photos of the actual unit and box",
    "Tag, label and accessory close-ups",
    "Size and model-code verification shots",
    "Condition detail with nothing hidden"
  ],
  [
    "Completeness checklists per category",
    "Supplier and receipt documentation kept in order",
    "Consistent packing standard for inspection",
    "Short condition clips for high-value pieces"
  ]
];

const journeyLabels = [
  "Market price",
  "Bid or ask",
  "Inspection",
  "Trade completed"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Ask against live bids and recent trades",
      "Heat stock beside steady sellers",
      "Repricing planned by age, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Exact model, size and condition selection",
      "Complete boxes, tags and accessories",
      "Availability kept honest across channels"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authentication passed first time",
      "Dispatch deadlines met every time",
      "Failures analysed, never repeated quietly"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh drops buyers return for",
      "A specialism in models that move",
      "Capital recycled into proven size curves"
    ]
  }
];

const campaignTimeline = [
  "Source",
  "Verify & price",
  "List ask",
  "Drop peak",
  "Year-end",
  "Clear aged sizes"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Drop Calendar",
    "items": [
      "Sneaker releases, collaborations, fashion seasons and year-end planned ahead",
      "Stock sourced around Korean size curves and demand",
      "Dispatch capacity planned against inspection deadlines"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Ask and bid rules with modelled net margin",
      "Ageing cadence by size, not blanket cuts",
      "Trade monitoring during heat spikes"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Stock positioned for drop and holiday windows",
      "Repricing through the peak, not after it",
      "High-value pieces supported inside peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, shipping and failures",
      "Turnover quality from peak trades",
      "Learnings fed into the next sourcing plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account route, stock eligibility, sourcing, pricing, inspection readiness and dispatch. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Korean bid and trade research, size-curve analysis, plus a margin model with fees and failures in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around drops and Korean seasons, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix verification, inventory control and packing before chasing heat."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Asks and bid rules timed to the market, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Standing, failures and turnover monitored weekly, then scaling — more categories, or adjacent resale markets."
  }
];

const fitRows = [
  {
    "goal": "Start professional selling",
    "fit": "Korean account or partner route, verification system and inventory file."
  },
  {
    "goal": "Fix inspection failures",
    "fit": "Sourcing checks, completeness control and evidence photography."
  },
  {
    "goal": "Price to the market",
    "fit": "Bid, ask and trade intelligence by model and size."
  },
  {
    "goal": "Increase turnover",
    "fit": "Pricing plus eligibility plus dispatch, in that order."
  },
  {
    "goal": "Win drop season",
    "fit": "Stock, size curves and dispatch planning for releases."
  },
  {
    "goal": "Protect standing",
    "fit": "Accurate selection and inspection deadlines kept."
  },
  {
    "goal": "Clear aged sizes",
    "fit": "Repricing and channel moves for slow units."
  },
  {
    "goal": "Expand beyond Korea",
    "fit": "Single-unit control across KREAM, Bunjang and global resale."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shoe-prints",
    "title": "Market Focus",
    "body": "KREAM buyers verify model, size and price in seconds; we trade for that behaviour."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Gate",
    "body": "Korean setup and authentication first, before you commit stock or spend."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Inspection Discipline",
    "body": "Genuine, complete, correctly described product only — no exceptions."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Dispatch and failures monitored weekly, because standing is access."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Single-Unit Control",
    "body": "One pair, one record, delisted everywhere the moment it trades."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Pricing",
    "body": "Bids, trades, size curves and age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, shipping and failures — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "KREAM alongside Bunjang and global resale, without double-selling."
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
    "name": "Seongsu Sneaker Desk",
    "sub": "KREAM — limited sneakers",
    "img": "/images/can-ind-fashion.webp",
    "alt": "Colourful clothing and streetwear in a warm boutique",
    "gallery": "Sneaker pricing rebuild",
    "challenge": "Good pairs, hopeful asks and box damage found at inspection.",
    "services": "Pricing intelligence, verification and operations.",
    "strategy": "Live bid-based asks, completeness checks and deadline dispatch.",
    "result": "Turnover up and inspection failures down on core models.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Turnover"
      },
      {
        "value": "Fewer",
        "label": "Failures"
      },
      {
        "value": "Steadier",
        "label": "Net margin"
      }
    ]
  },
  {
    "name": "Cheongdam Luxury Resale",
    "sub": "KREAM — luxury & accessories",
    "img": "/images/dub-ind-jewelry.webp",
    "alt": "Gold necklaces and bracelets on black jewellery stands",
    "gallery": "Luxury verification edit",
    "challenge": "High-value pieces with incomplete sets and thin documentation.",
    "services": "Verification, pricing and analytics.",
    "strategy": "Set completeness, document control and age-based repricing.",
    "result": "Aged pieces cleared faster and margin per trade improved.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/trade"
      },
      {
        "value": "Fewer",
        "label": "Cancellations"
      }
    ]
  },
  {
    "name": "Hongdae Streetwear",
    "sub": "KREAM — streetwear",
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Bright streetwear and dresses on rails in a boutique",
    "gallery": "Streetwear drop operations",
    "challenge": "The same pieces promised across three channels during drops.",
    "services": "Inventory control, availability and pricing.",
    "strategy": "Single-unit control, drop timing and size-curve buying.",
    "result": "Steadier sell-through and no double-sales through peak.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Sell-through"
      },
      {
        "value": "Zero",
        "label": "Double sales"
      },
      {
        "value": "Higher",
        "label": "Standing"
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
    <div className="krm-card-head">
      <span className="krm-tile krm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="krm-list-card">
      <div className="krm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KreamSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero krm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">KREAM Seller Management</Pill>
              <h1>KREAM Seller Management for Resale Sellers in Korea</h1>
              <p className="lead">KREAM is South Korea's authenticated resale platform for sneakers, streetwear, luxury and collectibles, built around transparent market prices: sellers list asks, buyers place bids, and items pass KREAM inspection before they reach the buyer. There is no storytelling your way past a failed inspection or an unrealistic ask. We help professional resellers price to the live market, ship inspection-ready stock, and turn Korean demand for limited product into disciplined margin.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row krm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a KREAM audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="krm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-merchandising.webp"
                  alt="Folded shirt, wallet, glasses, watch and shoe arranged as a flat lay"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="krm-hero-stats">
                {heroStats.map((s) => (
                  <div className="krm-hero-stat" key={s.label}>
                    <span className="krm-hero-stat-icon">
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
      <section className="section krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>KREAM seller challenges we solve</h2>
            <p className="lead">KREAM rewards authentic, complete, correctly priced scarce product shipped on deadline. Most stalled resellers have a sourcing, pricing or inspection problem long before demand is the issue.</p>
          </div>
          <div className="krm-prob-grid">
            {problems.map((pr) => (
              <article className="krm-prob-card" key={pr.title}>
                <span className="krm-tile krm-tile-orange krm-tile-lg">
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
      <section className="section section-soft krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our KREAM services</h2>
            <p className="lead">Eight services covering the whole Korean authenticated-resale operation. On KREAM, local setup, verification and market pricing gate everything else, so that is where the work starts.</p>
          </div>
          <div className="krm-services-grid">
            {services.map((sv) => (
              <article className="krm-service-card" key={sv.num}>
                <p className="krm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="krm-closing">Reselling elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider Korean and global picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Inspection deadlines and live pricing are the two things that most often hold a reseller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="krm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to KREAM.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work means exact model, size, condition and completeness for every unit, because inspection — not copy — decides whether a trade completes.</p>
          </div>
          <div className="krm-ops-grid">
            {catalogCards.map((c) => (
              <article className="krm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="krm-closing">On the last few resellers we took on, most failures were missing accessories and box damage nobody had checked. Fixing that is usually free margin.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>KREAM search &amp; organic visibility</h2>
            <p className="lead">KREAM discovery is a market, not a feed: model pages, sizes, bids and recent trades. Keywords alone address almost none of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="krm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>KREAM advertising &amp; paid growth</h2>
            <p className="lead">There is little advertising theatre on KREAM; ask strategy, bid rules and timing to drops matter more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="krm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Evidence and completeness are the storefront when authentication decides the trade. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="krm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="krm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="krm-bullets-card">
            <div className="krm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="krm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section krm-page krm-navy">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout or inspection, so optimization means everything upstream — and on KREAM, price, eligibility and dispatch do the selling.</p>
          </div>
          <div className="krm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="krm-journey-item">
                <h4 className="krm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right krm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="krm-conv-grid">
            {conversionCards.map((c) => (
              <article className="krm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list krm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="krm-closing krm-closing-navy">A reseller who holds through every peak quietly becomes a museum. Disciplined exits at live prices beat hopeful asks.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Standing, inspection failures and deadlines affect access and margin directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Korean resale concentrates around sneaker drops, collaborations, fashion seasons and year-end. Sourcing, verification and dispatch capacity around them decides a large share of the year.</p>
          </div>
          <div className="krm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="krm-timeline-item">
                <h4 className="krm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right krm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="krm-ops-grid">
            {campaignCards.map((c) => (
              <article className="krm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="krm-closing">Drop moments are won on stock and verification preparation, not last-minute price cuts. Treating release week as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our KREAM growth process</h2>
            <p className="lead">Six steps. Local setup, eligibility and verification sit at the front, because nothing else can start until stock can pass inspection and ship on deadline.</p>
          </div>
          <div className="krm-steps-grid">
            {steps.map((st) => (
              <article className="krm-step-card" key={st.num}>
                <p className="krm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="krm-closing">Listing doubtful stock harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>KREAM services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="krm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`krm-compare-row${i % 2 === 1 ? " krm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for KREAM</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="krm-why-grid">
            {whyUs.map((w) => (
              <article className="krm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>KREAM results &amp; case studies</h2>
            <p className="lead">Three professional resale sellers in Korea with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="krm-case-grid">
            {cases.map((c) => (
              <article className="krm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="krm-case-sub">{c.sub}</p>
                <Image className="krm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="krm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="krm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="krm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="krm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="krm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="krm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="krm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row krm-case-btns">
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
      <section className="section krm-page">
        <div className="container">
          <div className="krm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>KREAM FAQs</h2>
            <p className="lead">Eight questions that come up in most KREAM conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section krm-page final-cta-blue krm-cta">
        <div className="container">
          <h2>Find out what your stock could do on KREAM</h2>
          <p className="lead">Book a KREAM audit. We will review your Korean account route, stock eligibility, sourcing, pricing, inspection readiness and dispatch, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row krm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a KREAM audit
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
