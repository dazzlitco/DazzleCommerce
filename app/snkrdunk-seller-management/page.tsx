import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "SNKRDUNK Seller Management Agency | Japan Sneaker Resale Growth",
  description: "SNKRDUNK seller management for Japan sneaker and streetwear resale: authentication readiness, condition grading, market pricing, size liquidity, shipping and account health.",
  alternates: { canonical: "https://dazzlecommerce.com/snkrdunk-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/snkrdunk-seller-management/",
    siteName: "Dazzle Commerce",
    title: "SNKRDUNK Seller Management Agency | Japan Sneaker Resale Growth",
    description: "SNKRDUNK seller management for Japan sneaker and streetwear resale: authentication readiness, condition grading, market pricing, size liquidity, shipping and account health.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SNKRDUNK Seller Management Agency | Japan Sneaker Resale Growth",
    description: "SNKRDUNK seller management for Japan sneaker and streetwear resale: authentication readiness, condition grading, market pricing, size liquidity, shipping and account health.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is SNKRDUNK, exactly?",
    "a": "A Japanese resale marketplace for sneakers, streetwear, trading cards and collectibles, known for authentication checks before items reach buyers. Liquidity is concentrated in recognised models, sizes and conditions, and prices move like a market rather than a catalogue."
  },
  {
    "q": "Who can sell on SNKRDUNK?",
    "a": "Eligible sellers who meet current registration, identity, address and payout requirements. In practice a Japan base, domestic shipping and Japanese account handling may be needed. We check current terms first; acceptance and category access are SNKRDUNK's call."
  },
  {
    "q": "How does authentication affect sellers?",
    "a": "Items are checked for authenticity and condition against the listing. Mismatched size, undisclosed flaws, missing accessories or suspected counterfeits can fail, delay payout or harm the account. We grade conservatively and keep purchase proof."
  },
  {
    "q": "How do SNKRDUNK fees work?",
    "a": "In general, plan around a seller fee on completed sales plus shipping to authentication or the buyer, packaging and any current service charges. Rates and campaigns change, so margin is modelled per pair on current terms, not a stale percentage."
  },
  {
    "q": "New or used — what sells?",
    "a": "Both, in the right models, but new with box and accessories usually carries the cleanest liquidity. Used pairs need ruthless condition honesty, sole and toe-box photos, and pricing against comparable condition, not deadstock."
  },
  {
    "q": "How should I price by size?",
    "a": "Size is a different market. Core Japan sizes, small sizes and large sizes move at different speeds and prices, so one price across a size run quietly strands capital. We price and reprice by size and recent trades."
  },
  {
    "q": "Who owns the account and stock?",
    "a": "You do. Account, ratings, inventory and purchase records stay yours. We work with granted access and document grading and pricing."
  },
  {
    "q": "Can SNKRDUNK sit beside StockX, eBay and Mercari?",
    "a": "Yes, with one inventory truth and channel-specific fees and timelines. See our platforms page for the wider resale picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shoe-prints",
    "value": "Sneakers",
    "label": "And streetwear"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Authenticated",
    "label": "Checked before buyer"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Market-priced",
    "label": "Size by size"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Japan",
    "label": "Domestic liquidity"
  }
];

const heroChecks = [
  "Honest model first: SNKRDUNK is a Japan-centred resale market with authentication — condition, box, size and market price decide sales, not brand storytelling",
  "Every pair graded and photographed as the actual item, with flaws declared before authentication finds them for you",
  "Prices modelled after seller fees, Japan shipping and price movement by size, so hype does not turn into dead stock"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Authentication failures",
    "body": "Flaws, swapped laces or box damage discovered by the checker, not the seller."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Eligibility assumed",
    "body": "Japan address, payout or identity gaps found after stock is bought."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Model and SKU errors",
    "body": "Colourway, year or region release listed as a different, pricier pair."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Stock photos only",
    "body": "No actual sole, toe box, tag or box condition for buyers to judge."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping deadlines missed",
    "body": "Pairs sent late to authentication and orders cancelled."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "One price per size run",
    "body": "Core sizes underpriced, odd sizes stranded for months."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Hype bought at the top",
    "body": "Release-week prices paid, then the market settles below cost."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Condition optimism",
    "body": "Worn pairs graded kindly and returned expensively."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow repricing",
    "body": "Market moves daily; listings reviewed monthly."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Capital in dead sizes",
    "body": "Cash locked in models Japan does not trade."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No trade history view",
    "body": "Asking prices copied instead of completed sales studied."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories incomplete",
    "body": "Extra laces, cards and box inserts missing without disclosure."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "SNKRDUNK Account Management",
    "body": "Eligibility, account health, inventory lanes and the weekly trading rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Condition Management",
    "body": "Correct SKU, size, condition, accessories and actual-item evidence."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "SNKRDUNK Discovery & Liquidity",
    "body": "Model and size demand research for the Japanese market.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Repricing",
    "body": "Size-level prices from completed trades, fees and stock age.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Authentication Readiness",
    "body": "Grading, proof, packing and deadline discipline before dispatch."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Sneaker Photography & Creative",
    "body": "Sole, toe, tag, box and flaw imagery that survives scrutiny.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Sell-Through Optimization",
    "body": "Price position, condition trust and size liquidity.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Capital turns by model, plus StockX, eBay or Mercari routes.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Completed-trade research by model, size and condition",
      "Japan demand versus global hype analysis",
      "SKU, release year and region verification"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact model, colourway and Japan size",
      "Condition graded conservatively, flaws named",
      "Box, laces, cards and accessories listed",
      "Purchase source and proof kept on file"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Inventory by liquidity lane, not brand pride",
      "New, used and collectible separated",
      "Size runs priced as separate markets",
      "Dead stock flagged by age and trades"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Repricing cycle tied to market movement",
      "Authentication failures feeding grading fixes",
      "Seasonal and retro demand reviews",
      "Exit rules before stock becomes storage"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account, listings and inventory maintenance",
    "Size-level price monitoring",
    "Release and restock calendar tracking"
  ],
  [
    "Buyer and platform messages handled promptly",
    "Authentication dispatch deadlines",
    "Failed-check and return handling"
  ],
  [
    "Drop and seasonal preparation",
    "Reporting on turns, fees and net margin",
    "Weekly priorities by capital at risk"
  ]
];

const organicLists: string[][] = [
  [
    "Correct SKU and model terms buyers search",
    "Size and condition attributes complete",
    "Colourway names in Japanese and common usage"
  ],
  [
    "Category placement matched to trading behaviour",
    "Actual-item photos as trust signal",
    "Ratings and completed sales as visibility"
  ],
  [
    "Price position against recent completed trades",
    "Restock and retro timing",
    "Competing listings tracked by size"
  ]
];

const paidLists: string[][] = [
  [
    "Campaigns or fee promotions where eligible",
    "Price moves timed to demand, not panic",
    "Bundle logic only where the market supports it"
  ],
  [
    "Release, retro and seasonal windows prepared",
    "Core sizes protected from underpricing",
    "Aged stock exited deliberately"
  ],
  [
    "Discount checked against fees and shipping",
    "Capital split across resale channels",
    "Promotion judged on completed net margin"
  ]
];

const healthLists: string[][] = [
  [
    "Authentication pass rate and failure reasons",
    "Cancellations, late dispatch and ratings",
    "Listing accuracy by SKU and size"
  ],
  [
    "Returns and condition disputes",
    "Stock age and capital by model",
    "Fee, shipping and market price drift"
  ],
  [
    "Counterfeit and source-risk checks",
    "Release and restock calendar",
    "Exceptions reported weekly, plainly"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded sweater, sunglasses, cap and sneakers on a pink background",
    "title": "Streetwear styling"
  },
  {
    "img": "/images/ebay-hero.webp",
    "alt": "Rails of second-hand clothing and framed pictures inside a vintage resale shop",
    "title": "Resale rails"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Clothing merchandised on rails in a bright store",
    "title": "Streetwear range"
  },
  {
    "img": "/images/ebay-tile-main.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Actual-item flat lay"
  },
  {
    "img": "/images/ebay-tile-scale.webp",
    "alt": "Yellow tape measure with metal rulers",
    "title": "Size verification"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing packed inside an open cardboard box",
    "title": "Box and packing"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "A shopper browsing fashion on a mobile phone",
    "title": "Mobile market view"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands holding a branded delivery box",
    "title": "Dispatch presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Actual pair from every trading angle",
    "Soles, toe boxes, heels and insoles",
    "Size tag, SKU label and box label",
    "Flaws photographed close, never hidden"
  ],
  [
    "Box condition and accessories laid out",
    "Colour-accurate daylight images",
    "Streetwear measurements and fabric flaws",
    "Packing that protects box corners"
  ]
];

const journeyLabels = [
  "Model search",
  "Size & price",
  "Authentication",
  "Next drop"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Priced from completed trades, by size",
      "Liquidity lanes Japan actually trades",
      "Exit rules for ageing stock"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Actual pair, soles and tags shown",
      "Condition graded conservatively",
      "Accessories and box stated exactly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authentication pass rate protected",
      "Purchase proof on file",
      "Dispatch deadlines kept"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Buyers return for reliable sizes",
      "Release calendar followed, not chased",
      "Capital turned into next liquidity"
    ]
  }
];

const campaignTimeline = [
  "Research",
  "Buy",
  "Grade",
  "List",
  "Authenticate",
  "Reprice"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Release Calendar",
    "items": [
      "Drops, retros, restocks and seasonal demand planned",
      "Japan size demand checked before buying",
      "Capital limits per model set in advance"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Size-level asks from completed trades",
      "Repricing cadence as hype settles",
      "Fees and shipping in every floor price"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Demand Windows",
    "items": [
      "Core sizes listed while liquidity is hot",
      "Used pairs priced against condition peers",
      "Aged stock exited into attention"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Window",
    "items": [
      "Net margin after fees, failures and shipping",
      "Capital turns by model and size",
      "Buying rules updated from evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, authentication history, SKU accuracy, condition, pricing, stock age and capital. You keep it either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Completed trades by model and size, plus fee and shipping margin."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Liquidity lanes, capital limits and a release calendar."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Regrade, reshoot and reprice before buying more."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Drops and demand windows with sizes Japan trades."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Pass rate, turns and stock age weekly; scale capital only where it turns."
  }
];

const fitRows = [
  {
    "goal": "Start selling in Japan",
    "fit": "Eligibility, lanes and authentication readiness."
  },
  {
    "goal": "Stop authentication failures",
    "fit": "Conservative grading and actual-item evidence."
  },
  {
    "goal": "Price by size",
    "fit": "Completed trades, fees and stock age per size."
  },
  {
    "goal": "Move dead stock",
    "fit": "Exit pricing and channel routing."
  },
  {
    "goal": "Win release windows",
    "fit": "Capital limits and Japan size demand first."
  },
  {
    "goal": "Protect account health",
    "fit": "Deadlines, accuracy and prompt handling."
  },
  {
    "goal": "Improve capital turns",
    "fit": "Liquidity lanes and buying rules."
  },
  {
    "goal": "Add resale channels",
    "fit": "One inventory truth across markets."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Market, Not Catalogue",
    "body": "We trade size-level liquidity, not hopeful asking prices."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Authentication",
    "body": "Flaws declared first; checkers should find no surprises."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "SKU Discipline",
    "body": "Colourway, year and region verified before listing."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Capital Protected",
    "body": "Limits per model and exit rules set in advance."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Release Calendar",
    "body": "Drops and retros prepared, hype not chased blindly."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Completed-Trade Data",
    "body": "Decisions from sales that happened."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, failures and shipping."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "SNKRDUNK beside other resale markets, one stock truth."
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
    "name": "Tokyo Sneaker Reseller",
    "sub": "SNKRDUNK — sneakers",
    "img": "/images/uk-ind-sports.webp",
    "alt": "People training with resistance bands under coloured gym lighting",
    "gallery": "Size-level repricing system",
    "challenge": "One price across size runs, core sizes gone cheap and odd sizes stranded.",
    "services": "Pricing, inventory and analytics.",
    "strategy": "Completed-trade pricing by size, repricing cadence and exit rules.",
    "result": "Faster capital turns and less dead stock.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Capital turns"
      },
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Steadier",
        "label": "Margin"
      }
    ]
  },
  {
    "name": "Streetwear Seller",
    "sub": "SNKRDUNK — streetwear",
    "img": "/images/usa-ind-fashion.webp",
    "alt": "A clothing rail of colourful garments in a boutique",
    "gallery": "Condition and measurement standard",
    "challenge": "Kind condition grading and missing measurements causing disputes.",
    "services": "Grading, creative and operations.",
    "strategy": "Conservative grades, flaw photos and measurement templates.",
    "result": "Fewer disputes and a cleaner authentication record.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Higher",
        "label": "Pass rate"
      },
      {
        "value": "Higher",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Collectibles Trader",
    "sub": "SNKRDUNK — sneakers & collectibles",
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed electronics products in a store",
    "gallery": "Boxed inventory control",
    "challenge": "Capital spread across hype models Japan barely traded.",
    "services": "Liquidity research and channel routing.",
    "strategy": "Japan lanes kept, slow stock routed elsewhere, capital limits per model.",
    "result": "Cash recycled into models that actually move.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Liquidity"
      },
      {
        "value": "Lower",
        "label": "Dead stock"
      },
      {
        "value": "More",
        "label": "Completed sales"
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
    <div className="snk-card-head">
      <span className="snk-tile snk-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="snk-list-card">
      <div className="snk-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SnkrdunkSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero snk-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">SNKRDUNK Seller Management</Pill>
              <h1>SNKRDUNK Seller Management for Sneaker & Streetwear Resale in Japan</h1>
              <p className="lead">SNKRDUNK is Japan's authentication-led resale market for sneakers, streetwear and collectibles. It behaves like a trading floor: exact SKU, size, condition, box and recent completed prices decide everything, and authentication punishes optimistic grading. A Japan base and domestic shipping may be needed in practice. We manage liquidity and capital turns, not hype.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row snk-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SNKRDUNK audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="snk-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-insight-conversion.webp"
                  alt="Sneakers, wallet and watch arranged on a dark surface"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="snk-hero-stats">
                {heroStats.map((s) => (
                  <div className="snk-hero-stat" key={s.label}>
                    <span className="snk-hero-stat-icon">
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
      <section className="section snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>SNKRDUNK seller challenges we solve</h2>
            <p className="lead">SNKRDUNK rewards accurate, liquid stock priced by size. Most losses come from authentication failures, wrong SKUs, hype buying and dead sizes.</p>
          </div>
          <div className="snk-prob-grid">
            {problems.map((pr) => (
              <article className="snk-prob-card" key={pr.title}>
                <span className="snk-tile snk-tile-orange snk-tile-lg">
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
      <section className="section section-soft snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our SNKRDUNK services</h2>
            <p className="lead">Eight services for the whole resale operation. Eligibility, grading and liquidity gate everything else.</p>
          </div>
          <div className="snk-services-grid">
            {services.map((sv) => (
              <article className="snk-service-card" key={sv.num}>
                <p className="snk-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="snk-closing">Reselling elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">Daily work: repricing, authentication deadlines, messages and stock-age control.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="snk-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to SNKRDUNK resale.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue means inventory lanes by liquidity, with every size treated as its own market.</p>
          </div>
          <div className="snk-ops-grid">
            {catalogCards.map((c) => (
              <article className="snk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="snk-closing">Most inventories we review price a size run as one product. Splitting sizes is usually the first margin win.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>SNKRDUNK discovery &amp; organic visibility</h2>
            <p className="lead">Discovery is model search, size filtering, price position and trust. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="snk-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>SNKRDUNK pricing &amp; promotional growth</h2>
            <p className="lead">Growth follows releases, retros and demand windows, with capital limits set before hype arrives.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="snk-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Actual-pair evidence is the listing. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="snk-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="snk-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="snk-bullets-card">
            <div className="snk-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="snk-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section snk-page snk-navy">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout or authentication, so accuracy, condition and price do the selling upstream.</p>
          </div>
          <div className="snk-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="snk-journey-item">
                <h4 className="snk-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right snk-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="snk-conv-grid">
            {conversionCards.map((c) => (
              <article className="snk-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list snk-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="snk-closing snk-closing-navy">An asking price is an opinion. Completed trades by size and condition are the market.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">Pass rate, cancellations, stock age and capital, monitored weekly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Drops and retros concentrate liquidity briefly. Buying rules and size demand must be ready before release day.</p>
          </div>
          <div className="snk-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="snk-timeline-item">
                <h4 className="snk-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right snk-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="snk-ops-grid">
            {campaignCards.map((c) => (
              <article className="snk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="snk-closing">Release week is when discipline matters most and feels hardest. Capital limits are set before it.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our SNKRDUNK growth process</h2>
            <p className="lead">Six steps, with grading and liquidity first, because more stock cannot fix a failing account.</p>
          </div>
          <div className="snk-steps-grid">
            {steps.map((st) => (
              <article className="snk-step-card" key={st.num}>
                <p className="snk-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="snk-closing">Buying more hype cannot fix authentication failures. Grading comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>SNKRDUNK services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most resellers need two of these, not eight.</p>
          </div>
          <div className="snk-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`snk-compare-row${i % 2 === 1 ? " snk-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for SNKRDUNK</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="snk-why-grid">
            {whyUs.map((w) => (
              <article className="snk-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>SNKRDUNK results &amp; case studies</h2>
            <p className="lead">Three representative Japan resellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="snk-case-grid">
            {cases.map((c) => (
              <article className="snk-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="snk-case-sub">{c.sub}</p>
                <Image className="snk-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="snk-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="snk-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="snk-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="snk-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="snk-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="snk-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="snk-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row snk-case-btns">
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
      <section className="section snk-page">
        <div className="container">
          <div className="snk-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>SNKRDUNK FAQs</h2>
            <p className="lead">Eight questions that come up in most SNKRDUNK conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section snk-page final-cta-blue snk-cta">
        <div className="container">
          <h2>Find out what your inventory could do on SNKRDUNK</h2>
          <p className="lead">Book a SNKRDUNK audit. We will review eligibility, authentication history, SKU accuracy, condition, size pricing, stock age and capital, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row snk-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SNKRDUNK audit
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
