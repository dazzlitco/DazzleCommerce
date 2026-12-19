import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "TCGplayer Seller Management | Trading Card Marketplace",
  description: "TCGplayer seller management for trading cards: condition grading, inventory accuracy, pricing against market, Direct and fulfilment routes where eligible, counterfeits and shipping.",
  alternates: { canonical: "https://dazzlecommerce.com/tcgplayer-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tcgplayer-seller-management/",
    siteName: "Dazzle Commerce",
    title: "TCGplayer Seller Management | Trading Card Marketplace",
    description: "TCGplayer seller management for trading cards: condition grading, inventory accuracy, pricing against market, Direct and fulfilment routes where eligible, counterfeits and shipping.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TCGplayer Seller Management | Trading Card Marketplace",
    description: "TCGplayer seller management for trading cards: condition grading, inventory accuracy, pricing against market, Direct and fulfilment routes where eligible, counterfeits and shipping.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What actually decides success on TCGplayer?",
    "a": "Inventory accuracy, honest condition grading, competitive pricing against a transparent market and fast, well-packed shipping. Buyers compare the same card across many sellers in seconds, so there is nowhere for a sloppy listing to hide."
  },
  {
    "q": "How strict is condition grading?",
    "a": "Strict enough that near mint must mean it. Whitening, scratches, bends, ink and surface wear move a card down grades, and buyers of expensive singles inspect like jewellers. We grade conservatively and photograph high-value cards properly."
  },
  {
    "q": "What is TCGplayer Direct, and can we join?",
    "a": "Direct and related fulfilment routes let eligible sellers have orders consolidated and shipped through the platform's operation, subject to current requirements and performance. Eligibility is the platform's decision; we prepare inventory and metrics, never promise admission."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect marketplace and payment fees under current terms, with economics that differ by seller level and programme. We model net per card including labour, sleeves, postage, refunds and the cost of picking low-value singles."
  },
  {
    "q": "Can low-value commons make money?",
    "a": "Only with ruthless process: accurate inventory, sensible minimums, bulk routes and shipping that does not eat the order. Many stores lose money picking pennies beautifully."
  },
  {
    "q": "How do we avoid counterfeits?",
    "a": "Source discipline, inspection of high-value cards, weight, print and finish checks where appropriate, and refusing suspicious stock. One fake expensive single can end a store's reputation."
  },
  {
    "q": "What about price swings?",
    "a": "Card prices move with tournaments, bans, reprints and new sets. Pricing needs rules and review cadence, not a spreadsheet updated when someone remembers."
  },
  {
    "q": "Should a local game store sell online here?",
    "a": "Often yes, if in-store and online inventory are one truth. The classic failure is selling the same single at the counter and online on the same afternoon."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-layer-group",
    "value": "Singles",
    "label": "Same card, many sellers"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Graded",
    "label": "Near mint means it"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Accurate",
    "label": "Inventory is truth"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Market-priced",
    "label": "Prices move daily"
  }
];

const heroChecks = [
  "Inventory accuracy before growth: one stock truth across counter and online, because cancelling orders you cannot fill is how stores lose standing",
  "Conservative condition grading and counterfeit screening on high-value singles, with photographs that show whitening and surface, not hide them",
  "Direct and fulfilment routes pursued only where eligible and economical — admission is TCGplayer's call, and labour per pick decides whether it pays"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "The same single sold twice",
    "body": "Counter and online inventory disagreeing on a Saturday afternoon."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Near mint by optimism",
    "body": "Whitening and surface wear graded as if buyers own no lights."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Priced from memory",
    "body": "Cards listed at last month's market through a ban or reprint."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Commons picked at a loss",
    "body": "Labour, sleeves and postage exceeding the order, daily."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Counterfeit risk unexamined",
    "body": "Expensive singles bought in without inspection or source records."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Shipping that bends cards",
    "body": "Singles in plain envelopes with no protection or tracking logic."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Set and variant errors",
    "body": "Foils, promos and printings muddled until the wrong card ships."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Inventory counts as fiction",
    "body": "Quantities nobody has verified since the last big event."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow dispatch in a fast market",
    "body": "Tournament buyers who needed the card Friday, shipped Monday."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Refunds without analysis",
    "body": "Condition claims paid and never traced to a grader or a shelf."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "New set chaos",
    "body": "Release weekend spent listing while prices settle without you."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Buylist and sales disconnected",
    "body": "Buying cards the store already cannot sell."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "TCGplayer Store & Programme Management",
    "body": "Seller setup, levels, performance metrics and Direct or fulfilment preparation where eligible.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue & Grading Management",
    "body": "Set, variant, foil, language and condition accuracy for singles, sealed product and supplies across the games you stock."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "TCGplayer Search & Discovery",
    "body": "Exact catalogue matching and attributes, because buyers search the card, not your store.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Market Management",
    "body": "Rule-based pricing against market, with floors, event adjustments and review cadence.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Set Release & Event Timing",
    "body": "Stock timed to new sets, prereleases, tournaments, bans, reprints and holiday gifting."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "High-Value Card Photography",
    "body": "Front, back, edges and surface under honest light for singles where condition is the price.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Cart & Checkout Conversion",
    "body": "Shipping, minimums and inventory depth that make your store the easy cart to complete.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Net per card and per pick, and honest routing between TCGplayer, your store, events and bulk buyers.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Market prices and velocity by game, set and rarity",
      "Release, ban and tournament calendars",
      "Fee, programme and performance requirements, current terms"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Catalogue Content",
    "items": [
      "Exact set, printing, foil and language matching",
      "Condition graded to a written standard",
      "High-value flaws photographed and noted",
      "Sealed product described without hype or guarantees"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Inventory Structure",
    "items": [
      "One stock truth across counter and online",
      "Singles, sealed, bulk and supplies separated",
      "Locations a picker can actually find",
      "Cycle counts where errors actually happen"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, cancellations and claims by category",
      "Pricing rules reviewed as markets move",
      "Dead stock routed to bulk or events",
      "Grader and picker error patterns fixed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Inventory sync and cancellation prevention",
    "Grading, inspection and counterfeit screening routines",
    "Pricing in US dollars against live market"
  ],
  [
    "Pick, pack and dispatch to a shipping standard",
    "Tracking and insurance logic by order value",
    "Claims answered with photographs and records"
  ],
  [
    "Fees, postage and labour reconciled per order",
    "Reporting on net per pick and sell-through",
    "Exceptions — cancellations, fakes, damage — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact catalogue entries, variants and foils",
    "Condition and language attributes complete",
    "Inventory depth buyers can complete a deck from"
  ],
  [
    "Price positioned against the visible market",
    "Shipping terms that win the cart honestly",
    "Fresh stock around releases and events"
  ],
  [
    "Competing sellers tracked card by card",
    "Meta and tournament demand watched",
    "No grade inflation or variant baiting"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility options only where offered and economical",
    "Price moves before promotion, always",
    "Event demand met with stock, not adverts"
  ],
  [
    "Campaigns around new sets, tournaments and holidays",
    "Sealed and supplies attached to singles demand",
    "Slow stock repriced or bulked, not promoted"
  ],
  [
    "Fees, labour, sleeves and postage in the margin model",
    "Budget split between marketplace, store and events",
    "Measured on net per pick, never on orders alone"
  ]
];

const healthLists: string[][] = [
  [
    "Cancellations, late dispatch and claims monitored",
    "Condition disputes logged by grader and category",
    "Counterfeit suspicions quarantined, never relisted"
  ],
  [
    "Refunds analysed by cause, with process fixes",
    "High-value shipments documented before dispatch",
    "Stolen or suspicious collections refused"
  ],
  [
    "Sales tax and reporting under current US rules",
    "Programme and fee changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/jumia-case-lumea.webp",
    "alt": "Pastel colour cards fanned out on a light surface",
    "title": "Singles & grading"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Fans of blue, purple and red fabric swatch cards",
    "title": "Condition under light"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "title": "Sealed & supplies"
  },
  {
    "img": "/images/walmart-case-harvest.webp",
    "alt": "A warehouse aisle with shelves of yellow and brown boxes",
    "title": "Inventory locations"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Seller packing a parcel beside a laptop and checklist",
    "title": "Pick & pack"
  },
  {
    "img": "/images/tba-read.webp",
    "alt": "Hands packing a small parcel beside a laptop showing charts",
    "title": "Pricing the market"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "title": "New set opening"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Tracked shipping"
  }
];

const creativeLists: string[][] = [
  [
    "Front and back of high-value singles",
    "Edges, corners and surface under honest light",
    "Whitening and scratches shown, not angled away",
    "Sealed product photographed as it ships"
  ],
  [
    "Colour and foil finish kept truthful",
    "Scale and packaging for supplies",
    "Condition examples your graders share",
    "No stock image standing in for an expensive single"
  ]
];

const journeyLabels = [
  "Card search",
  "Grade & price",
  "Cart",
  "Protected shipping"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against the live market, with floors",
      "Shipping and minimums that make sense",
      "Depth in the cards decks need"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Exact variant, foil and language",
      "High-value condition photographed",
      "Sealed terms stated plainly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Conservative grades, kept consistently",
      "Counterfeit screening on expensive stock",
      "Claims handled without argument where you erred"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast dispatch before tournament weekends",
      "Cards protected like they matter",
      "Cancellations prevented, not apologised for"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Inventory truth",
  "Stock graded",
  "Set release",
  "Event peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Game Calendar",
    "items": [
      "New sets, prereleases, tournaments, bans, reprints, holidays",
      "Inventory and pricing ready before release weekend",
      "Picking capacity planned for peaks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Rule-based market pricing with floors",
      "Event and ban adjustments made quickly",
      "Bulk routes for cards that stop moving"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Card Traffic",
    "items": [
      "Depth where the meta is moving",
      "Sealed and supplies alongside singles",
      "No variant baiting or phantom stock"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after fees, labour, postage and claims",
      "Sell-through by game and rarity",
      "Learnings fed into the next set"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Inventory accuracy, grading, cancellations and net per pick. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Market velocity and fee economics, plus a model with labour and postage in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A release and event calendar, with marketplace, store, events and bulk decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Stock truth, grading standards and shipping fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Release timing and programme preparation where eligible."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Claims, cancellations and net per pick monitored weekly, then more games where the model works."
  }
];

const fitRows = [
  {
    "goal": "Stop cancelling orders",
    "fit": "One inventory truth across counter and online, with cycle counts where errors live."
  },
  {
    "goal": "Grade like buyers inspect",
    "fit": "Written condition standards and high-value photography."
  },
  {
    "goal": "Price a moving market",
    "fit": "Rules, floors and cadence through bans, reprints and events."
  },
  {
    "goal": "Make commons pay or stop",
    "fit": "Net per pick exposed honestly, bulk routes for the rest."
  },
  {
    "goal": "Prepare for Direct",
    "fit": "Inventory, metrics and process ready where eligible — admission remains TCGplayer's decision."
  },
  {
    "goal": "Keep counterfeits out",
    "fit": "Source records and inspection on expensive singles."
  },
  {
    "goal": "Win release weekend",
    "fit": "Stock, pricing and picking ready before the set lands."
  },
  {
    "goal": "Choose the right channel",
    "fit": "TCGplayer for singles depth, your store and events for community and sealed."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Card-First Thinking",
    "body": "We run TCGplayer as a transparent singles market, not as a general web shop."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Programmes",
    "body": "No promised Direct admission, levels or prices; we prepare and say so plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Grading Discipline",
    "body": "Condition treated as the product, because for singles it is."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Cancellations, claims and late dispatch monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Releases and events planned while stock can still be sorted."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per pick and sell-through drive decisions, not order counts."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after labour, fees and postage — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Marketplace, local store, events and bulk, each used for what it is good at."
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
    "name": "Local game store",
    "sub": "TCGplayer — singles & sealed",
    "img": "/images/ecommerce-management-hero.webp",
    "alt": "Warehouse aisle stacked with boxes and pallets",
    "gallery": "One stock truth",
    "challenge": "The same singles sold at the counter and online.",
    "services": "Inventory sync, grading standards and shipping process.",
    "strategy": "Cycle counts where errors lived, conservative grades, pricing rules against market.",
    "result": "Fewer cancellations and condition claims.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Cancellations"
      },
      {
        "value": "Cleaner",
        "label": "Inventory"
      },
      {
        "value": "Faster",
        "label": "Dispatch"
      }
    ]
  },
  {
    "name": "Singles specialist",
    "sub": "TCGplayer — high-value singles",
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black presentation box on woven fabric",
    "gallery": "Condition photographed",
    "challenge": "Expensive cards listed on stock images and hope.",
    "services": "High-value photography, counterfeit screening and records.",
    "strategy": "Edges and surface shown honestly, suspicious stock quarantined, tracked shipping by value.",
    "result": "Firmer prices and calmer claims.",
    "metrics": [
      {
        "value": "Firmer",
        "label": "Prices"
      },
      {
        "value": "Fewer",
        "label": "Claims"
      },
      {
        "value": "Safer",
        "label": "Sourcing"
      }
    ]
  },
  {
    "name": "Sealed and bulk seller",
    "sub": "TCGplayer — sealed & bulk",
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing parcels at a desk with a laptop and boxes",
    "gallery": "Labour counted",
    "challenge": "Commons picked beautifully at a loss.",
    "services": "Net-per-pick analysis, minimums and bulk routing.",
    "strategy": "Low-value stock bulked, sealed timed to releases, picking reorganised by location.",
    "result": "Better net per order and less dead stock.",
    "metrics": [
      {
        "value": "Better",
        "label": "Net per pick"
      },
      {
        "value": "Less",
        "label": "Dead stock"
      },
      {
        "value": "Clearer",
        "label": "Routing"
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
    <div className="tcg-card-head">
      <span className="tcg-tile tcg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tcg-list-card">
      <div className="tcg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TCGplayerSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tcg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">TCGplayer Seller Management</Pill>
              <h1>TCGplayer Seller Management for Trading Card Stores</h1>
              <p className="lead">TCGplayer is a transparent market in the purest sense: the same card, in the same condition, offered by many sellers, with buyers building decks across whoever is accurate, fairly priced and fast. There is no storytelling premium on a near mint single. Stores win on inventory truth, conservative grading, pricing rules that keep up with bans and reprints, and picking economics that survive low-value orders. We manage TCGplayer like a trading desk with a shipping bench, because that is what it is.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tcg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a TCGplayer audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tcg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jumia-tile-variation.webp"
                  alt="Bright colour cards arranged in a circle on a white surface"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tcg-hero-stats">
                {heroStats.map((s) => (
                  <div className="tcg-hero-stat" key={s.label}>
                    <span className="tcg-hero-stat-icon">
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
      <section className="section tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>TCGplayer seller challenges we solve</h2>
            <p className="lead">Most losses here are accuracy and labour problems dressed up as marketing ones. Buyers who can see every price will pay fairly for a true grade; they will not forgive a cancelled order or whitening sold as near mint.</p>
          </div>
          <div className="tcg-prob-grid">
            {problems.map((pr) => (
              <article className="tcg-prob-card" key={pr.title}>
                <span className="tcg-tile tcg-tile-orange tcg-tile-lg">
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
      <section className="section section-soft tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our TCGplayer services</h2>
            <p className="lead">Eight services in the order this channel judges you: inventory and grading, exact catalogue matching, then pricing, releases and fulfilment where eligible.</p>
          </div>
          <div className="tcg-services-grid">
            {services.map((sv) => (
              <article className="tcg-service-card" key={sv.num}>
                <p className="tcg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tcg-closing">Selling through your own store, events and other marketplaces too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Trading card store management</h2>
            <p className="lead">Daily operations for a card store — stock synced, singles graded and screened, orders picked and protected, and claims answered with records.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tcg-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with an inventory-truth gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogue, grading &amp; inventory optimization</h2>
            <p className="lead">Set, variant, foil, language and condition are the listing. In singles, a small catalogue error is not a conversion leak; it is the wrong card in an envelope.</p>
          </div>
          <div className="tcg-ops-grid">
            {catalogCards.map((c) => (
              <article className="tcg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tcg-closing">On many stores we review, the real condition standard lives in one grader's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>TCGplayer search &amp; card discovery</h2>
            <p className="lead">Discovery is the card itself. Buyers search exact printings and filter by condition, so matching and depth matter more than store copy.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tcg-closing">Catalogue search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>TCGplayer pricing &amp; market visibility</h2>
            <p className="lead">Visibility matters less than price against a visible market and shipping that completes a cart. Correct pricing usually beats spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tcg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, market pricing is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>High-value card photography &amp; creative</h2>
            <p className="lead">Photographs matter most where condition is the price. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="tcg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tcg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tcg-bullets-card">
            <div className="tcg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tcg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tcg-page tcg-navy">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from card search to completed deck</h2>
            <p className="lead">Conversion is being the seller whose stock is real, grade is believed, price is fair and dispatch beats the tournament deadline.</p>
          </div>
          <div className="tcg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tcg-journey-item">
                <h4 className="tcg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tcg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tcg-conv-grid">
            {conversionCards.map((c) => (
              <article className="tcg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tcg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tcg-closing tcg-closing-navy">A true grade shipped fast is worth more than a cheap listing cancelled tomorrow. Accuracy quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, counterfeits &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Cancellations, condition claims, counterfeit risk and late dispatch affect proceeds far more than page views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Set releases &amp; tournament peaks</h2>
            <p className="lead">The calendar runs on new sets, prereleases, tournaments, bans and reprints — planned with inventory sorted and picking capacity ready.</p>
          </div>
          <div className="tcg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tcg-timeline-item">
                <h4 className="tcg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tcg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tcg-ops-grid">
            {campaignCards.map((c) => (
              <article className="tcg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tcg-closing">Release weekend is won on inventory sorted weeks earlier, not on listing done during the prerelease.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our TCGplayer growth process</h2>
            <p className="lead">Six steps, with inventory truth deliberately first. Promoting stock you cannot find is money spent in the wrong order.</p>
          </div>
          <div className="tcg-steps-grid">
            {steps.map((st) => (
              <article className="tcg-step-card" key={st.num}>
                <p className="tcg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tcg-closing">Promoting phantom stock only gets it cancelled faster. Truth and grading come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>TCGplayer services by business goal</h2>
            <p className="lead">Start from the outcome: fewer cancellations, commons that pay, or a store ready for fulfilment programmes where eligible.</p>
          </div>
          <div className="tcg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tcg-compare-row${i % 2 === 1 ? " tcg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for TCGplayer</h2>
            <p className="lead">Eight reasons you can check. Ask us which stock we would bulk rather than list, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="tcg-why-grid">
            {whyUs.map((w) => (
              <article className="tcg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>TCGplayer results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for singles, sealed product, bulk and supplies — directional outcomes only, never guaranteed prices, admission to programmes or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="tcg-case-grid">
            {cases.map((c) => (
              <article className="tcg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tcg-case-sub">{c.sub}</p>
                <Image className="tcg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tcg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tcg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tcg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tcg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tcg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tcg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tcg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tcg-case-btns">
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
      <section className="section tcg-page">
        <div className="container">
          <div className="tcg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>TCGplayer FAQs</h2>
            <p className="lead">Eight questions that come up in most TCGplayer conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tcg-page final-cta-blue tcg-cta">
        <div className="container">
          <h2>Sell cards in a market that sees every price</h2>
          <p className="lead">Book a TCGplayer audit. We will review inventory accuracy, grading, counterfeit screening, pricing rules, fees and net per pick, and tell you which stock belongs here, which belongs in bulk or at events, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tcg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a TCGplayer audit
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
