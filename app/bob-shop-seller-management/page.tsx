import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Bob Shop Seller Management Agency | South Africa Marketplace Growth",
  description: "Bob Shop seller management for South African sellers: auction and Buy Now listings, ratings, courier-ready fulfilment, promotions and trust on the former bidorbuy marketplace.",
  alternates: { canonical: "https://dazzlecommerce.com/bob-shop-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bob-shop-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Bob Shop Seller Management Agency | South Africa Marketplace Growth",
    description: "Bob Shop seller management for South African sellers: auction and Buy Now listings, ratings, courier-ready fulfilment, promotions and trust on the former bidorbuy marketplace.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bob Shop Seller Management Agency | South Africa Marketplace Growth",
    description: "Bob Shop seller management for South African sellers: auction and Buy Now listings, ratings, courier-ready fulfilment, promotions and trust on the former bidorbuy marketplace.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Bob Shop the same marketplace as bidorbuy?",
    "a": "Yes — Bob Shop is the rebranded bidorbuy, South Africa's long-running auction and marketplace platform. Existing seller history and buyer habits carried over, which is exactly why ratings and presentation still matter so much."
  },
  {
    "q": "How do Bob Shop fees work?",
    "a": "Fees depend on format and category — auction and Buy Now listings, optional enhancements and successful-sale charges differ, and terms change over time. We model net margin per product on current terms before listing, rather than quoting generic rates."
  },
  {
    "q": "Should we use auctions or Buy Now?",
    "a": "Auctions suit scarce, collectable or hard-to-price items where competition finds the price. Buy Now suits repeatable stock where buyers want certainty. Many sellers need both, sequenced deliberately rather than randomly."
  },
  {
    "q": "Why are our listings viewed but not selling?",
    "a": "Usually condition detail, delivery cost, or ratings: thin photos, vague grading, or courier charges that surprise at checkout. Bob Shop buyers compare total landed cost, not headline price."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "Sellers arrange courier or collection and own the returns conversation. We coordinate dispatch times, packaging standards, tracking communication and returns handling so promises made on the listing are kept."
  },
  {
    "q": "How do we avoid scams and non-paying bidders?",
    "a": "Verify payment has cleared before dispatch, be wary of overpayment and off-platform payment requests, and use the platform's processes for non-paying bidders. We build these checks into your order routines."
  },
  {
    "q": "Who owns the Bob Shop account and ratings?",
    "a": "You do, always. The account, listings, ratings and trading history sit with your business. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Bob Shop alongside eBay and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several channels, with auction timing and pricing planned so channels do not undercut each other. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gavel",
    "value": "Auction +",
    "label": "Buy Now formats"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Ratings-led",
    "label": "Seller trust"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Courier-ready",
    "label": "Nationwide delivery"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Steadier",
    "label": "Sell-through"
  }
];

const heroChecks = [
  "Honest model first: auctions reward patience and presentation, Buy Now rewards price and availability — we choose the format per product, not by habit",
  "Listings written for South African buyers comparing condition, delivery cost and seller rating before they commit",
  "Pricing modelled after marketplace fees, courier costs and returns, so a winning bid is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Wrong format chosen",
    "body": "Repeatable stock stuck in slow auctions, collectables given away at fixed prices."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Condition grading vague",
    "body": "'Good condition' with no detail, so buyers bid cautiously or not at all."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Photos below the bar",
    "body": "Dark, thin image sets beside rich listings, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Delivery cost surprises",
    "body": "Courier charges revealed late, killing bids and Buy Now conversions."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Starting prices misjudged",
    "body": "Auctions opened too high to attract bids, or too low to protect margin."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Ratings neglected",
    "body": "Slow dispatch and poor communication denting the score buyers check first."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Non-paying bidders",
    "body": "Winning bids that never pay, tying up stock with no relist routine."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Scam attempts",
    "body": "Overpayment tricks and off-platform payment requests catching busy sellers."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Peak season missed",
    "body": "Black Friday and festive demand arriving with no stock or promotion plan."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns unplanned",
    "body": "Courier returns unpriced, turning a busy month into a loss."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never repriced or reformatted, cash stuck in the wrong stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cases, cables and consumables never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Bob Shop Account Management",
    "body": "Seller setup, format strategy and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, condition grading, attributes and imagery completed to a trust standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Bob Shop SEO & Discovery",
    "body": "Keyword research for how South African buyers search products and collectables.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Auctions, Promotions & Visibility",
    "body": "Auction timing, enhancements and deal visibility modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Black Friday, festive and payday cycles planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest, detailed imagery that holds its own beside established sellers.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Condition clarity, delivery transparency and accessory attachment.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by format and category, plus a route across South African channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from South African buyer behaviour",
      "Competitor listing, format and price analysis in your category",
      "Category, grading and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear",
      "Honest condition grading, faults and what's-included detail",
      "Delivery options, courier cost and collection terms stated plainly",
      "Copy written for buyers comparing total landed cost"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way buyers filter — size, colour, capacity",
      "Auction versus Buy Now placement by product type",
      "Imagery standards for condition comparison",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by format, line and price band",
      "Returns and non-payment analysis feeding listing fixes",
      "Slow line repricing, reformatting and relist cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — seller presentation, format mix and brand consistency",
    "Catalogue maintenance, grading standards and seasonal refreshes included",
    "Pricing and competitor monitoring across South African marketplaces"
  ],
  [
    "Buyer communication within marketplace response standards",
    "Operational monitoring — dispatch, courier tracking and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Auction scheduling and promotion maintenance",
    "Performance reporting on sell-through, fees and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from South African buyer behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price and delivery position against comparable listings",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across South African marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Enhancement selection by margin and conversion history",
    "Auction end-times tested against buyer activity",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around Black Friday, festive and payday cycles",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against fees and courier costs",
    "Channel-level budget split across Bob Shop and other channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and buyer-communication monitoring",
    "Listing status — flagged, ended or non-compliant items",
    "Dispatch time and courier performance tracking"
  ],
  [
    "Returns and non-paying-bidder tracking with cause analysis",
    "Stock and sell-through monitoring by format and season",
    "Pricing monitoring across South African competitors"
  ],
  [
    "Grading, packaging and product-data maintenance",
    "Auction-ending and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ebay-tile-main.webp",
    "alt": "An amber dropper bottle with oil and seeds on a white tray",
    "title": "Main listing photo"
  },
  {
    "img": "/images/ebay-tile-detail.webp",
    "alt": "A plain white cylindrical container on a pale background",
    "title": "Clean product shot"
  },
  {
    "img": "/images/ebay-tile-lifestyle.webp",
    "alt": "Two pump bottles on stacked books beside a vase of blossom",
    "title": "Lifestyle context"
  },
  {
    "img": "/images/ebay-tile-scale.webp",
    "alt": "A yellow tape measure with metal rulers on a white surface",
    "title": "Size & scale reference"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Fanned colour swatch books in green, blue, purple and red",
    "title": "Colour variants"
  },
  {
    "img": "/images/ebay-tile-branding.webp",
    "alt": "Hands working with a laptop, drawing tablet and colour charts",
    "title": "Brand presentation"
  },
  {
    "img": "/images/ebay-tile-promo.webp",
    "alt": "A hand drawing foliage on a tablet with a stylus",
    "title": "Campaign creative"
  },
  {
    "img": "/images/ebay-tile-infographic.webp",
    "alt": "Designers working at dual monitors in a bright studio",
    "title": "Listing infographics"
  }
];

const creativeLists: string[][] = [
  [
    "Honest hero imagery of the actual item, not just packshots",
    "Condition and fault close-ups that prevent disputes",
    "Scale graphics that prevent returns",
    "Lifestyle context for home and fashion lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and deal creative",
    "Brand presentation maintained to marketplace standard",
    "Short product clips for feature-led and collectable lines"
  ]
];

const journeyLabels = [
  "Search",
  "Listing",
  "Bid / Buy Now",
  "Courier delivery"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Format chosen per product — auction or Buy Now",
      "Starting prices that attract bids without giving stock away",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Condition grading and specification clarity",
      "Courier cost and dispatch time kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings protected by fast, polite communication",
      "Payment verified before dispatch, every time",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh drops and auction events buyers return for",
      "Accessory and consumable replenishment",
      "Reliable couriers that earn the second order"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Catalogue ready",
  "Auction calendar",
  "Peak event",
  "Festive push",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "South African Calendar",
    "items": [
      "Black Friday, festive and payday cycles planned ahead",
      "Ranges built around seasonal demand",
      "Stock and courier planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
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
      "Auction endings timed inside peak traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, courier and returns",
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
    "body": "Seller presentation, format mix, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "South African keyword research, competitor analysis, plus a margin model with fees and courier costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the South African retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, grading, imagery and delivery detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Auctions, enhancements and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, dispatch and returns monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Launch or relaunch properly",
    "fit": "Seller setup — format strategy, grading standards and catalogue file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — condition detail, imagery, titles and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Bob Shop SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and auction planning for Black Friday and festive demand."
  },
  {
    "goal": "Protect ratings",
    "fit": "Buyer communication, dispatch discipline and courier promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Repricing, reformatting to auction and bundle offers for aged stock."
  },
  {
    "goal": "Expand across channels",
    "fit": "Multi-channel strategy across Bob Shop, eBay and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "South Africa Focus",
    "body": "Bob Shop buyers compare condition, delivery and ratings, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Formats",
    "body": "Auctions are not always right; we choose format per product and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Grading Discipline",
    "body": "Honest condition detail treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Communication, dispatch and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Black Friday and festive demand planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees and courier costs — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Bob Shop alongside eBay and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Cape Grooming Co.",
    "sub": "Bob Shop — grooming & personal care",
    "img": "/images/ebay-case-grooming.webp",
    "alt": "An amber dropper bottle and black tin on dark leather",
    "gallery": "Condition and detail rebuild",
    "challenge": "Strong product, thin content: no ingredient or usage detail and imagery that lost every grid comparison.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings with full detail and honest imagery, then plan festive stock a quarter out.",
    "result": "Conversion and peak sell-through up, with returns down on core lines.",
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
    "name": "Karoo Kitchenware",
    "sub": "Bob Shop — kitchen & home",
    "img": "/images/ebay-case-kitchenary.webp",
    "alt": "Stainless steel lidded pots on a tray in a dark kitchen",
    "gallery": "Auction and Buy Now mix",
    "challenge": "Slow variants tying up cash and collectable pieces given away at fixed prices.",
    "services": "Format strategy, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, scarce pieces moved to timed auctions, and bundles on aged stock.",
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
    "name": "Durban Beauty Shelf",
    "sub": "Bob Shop — beauty & skincare",
    "img": "/images/ebay-case-vac.webp",
    "alt": "A frosted cosmetic jar on stacked white stones",
    "gallery": "Deal-event creative",
    "challenge": "Sales only on promotions, with accessories unattached and hero lines out of stock in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning, and promotion timing matched to payday cycles.",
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
    <div className="bob-card-head">
      <span className="bob-tile bob-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bob-list-card">
      <div className="bob-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BobShopSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bob-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Bob Shop Seller Management</Pill>
              <h1>Bob Shop Seller Management for South African Marketplace Sellers</h1>
              <p className="lead">Bob Shop — the marketplace South Africans knew for years as bidorbuy — blends auctions with fixed-price Buy Now listings across collectables, electronics, fashion, home goods and more. Buyers compare seller ratings, delivery cost and condition before they bid or buy, and couriers decide whether the experience ends well. We run listings, auctions and fulfilment like a proper South African trading operation, peak season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bob-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bob Shop audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bob-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ebay-hero.webp"
                  alt="Rails of vintage and pre-owned clothing in a characterful shop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bob-hero-stats">
                {heroStats.map((s) => (
                  <div className="bob-hero-stat" key={s.label}>
                    <span className="bob-hero-stat-icon">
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
      <section className="section bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Bob Shop seller challenges we solve</h2>
            <p className="lead">Bob Shop rewards sellers with strong ratings, honest grading and reliable couriers. Most stalled sellers have a presentation or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="bob-prob-grid">
            {problems.map((pr) => (
              <article className="bob-prob-card" key={pr.title}>
                <span className="bob-tile bob-tile-orange bob-tile-lg">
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
      <section className="section section-soft bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Bob Shop services</h2>
            <p className="lead">Eight services covering the whole South African marketplace operation. On Bob Shop, format choice, ratings and courier reliability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="bob-services-grid">
            {services.map((sv) => (
              <article className="bob-service-card" key={sv.num}>
                <p className="bob-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bob-closing">Selling internationally too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Dispatch speed and rating protection are the two things that most often hold a Bob Shop seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bob-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Bob Shop.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because auction bidders and Buy Now shoppers both judge condition and delivery before price.</p>
          </div>
          <div className="bob-ops-grid">
            {catalogCards.map((c) => (
              <article className="bob-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bob-closing">On the last few sellers we took on, most listings never stated courier cost up front. Adding it is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Bob Shop search &amp; organic visibility</h2>
            <p className="lead">Bob Shop discovery mixes search, category browsing, auction endings and promotions. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bob-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Bob Shop advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Bob Shop centre on listing enhancements, auction timing and deal visibility. Timing them to payday and peak cycles matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bob-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in marketplace comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="bob-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bob-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bob-bullets-card">
            <div className="bob-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bob-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bob-page bob-navy">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Bob Shop, condition honesty, ratings and delivery cost do much of the selling.</p>
          </div>
          <div className="bob-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bob-journey-item">
                <h4 className="bob-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bob-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bob-conv-grid">
            {conversionCards.map((c) => (
              <article className="bob-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bob-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bob-closing bob-closing-navy">A seller who only trades on deep discounts quietly trains buyers to wait. Building full-price and auction demand is often worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch performance and non-payment outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The South African calendar concentrates around payday cycles, Black Friday and the festive season. Planning range, auctions and stock around them decides a large share of the year.</p>
          </div>
          <div className="bob-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bob-timeline-item">
                <h4 className="bob-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bob-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bob-ops-grid">
            {campaignCards.map((c) => (
              <article className="bob-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bob-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Bob Shop growth process</h2>
            <p className="lead">Six steps. Format strategy, grading standards and catalogue quality sit at the front, because nothing else can start until listings are trustworthy and shoppable.</p>
          </div>
          <div className="bob-steps-grid">
            {steps.map((st) => (
              <article className="bob-step-card" key={st.num}>
                <p className="bob-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bob-closing">Promoting a weak listing harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Bob Shop services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="bob-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bob-compare-row${i % 2 === 1 ? " bob-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Bob Shop</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bob-why-grid">
            {whyUs.map((w) => (
              <article className="bob-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Bob Shop results &amp; case studies</h2>
            <p className="lead">Three South African sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="bob-case-grid">
            {cases.map((c) => (
              <article className="bob-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bob-case-sub">{c.sub}</p>
                <Image className="bob-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bob-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bob-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bob-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bob-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bob-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bob-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bob-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bob-case-btns">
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
      <section className="section bob-page">
        <div className="container">
          <div className="bob-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Bob Shop FAQs</h2>
            <p className="lead">Eight questions that come up in most Bob Shop conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bob-page final-cta-blue bob-cta">
        <div className="container">
          <h2>Find out what your business could do on Bob Shop</h2>
          <p className="lead">Book a Bob Shop audit. We will review seller presentation, format mix, catalogue quality, pricing, imagery, courier fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bob-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bob Shop audit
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
