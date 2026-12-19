import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "StockX Seller Management Agency | Resale Market Growth",
  description: "StockX seller management for sneaker, streetwear and collectibles resellers: ask and bid strategy, authentication readiness, pricing against the live market, inventory and payout operations.",
  alternates: { canonical: "https://dazzlecommerce.com/stockx-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/stockx-seller-management/",
    siteName: "Dazzle Commerce",
    title: "StockX Seller Management Agency | Resale Market Growth",
    description: "StockX seller management for sneaker, streetwear and collectibles resellers: ask and bid strategy, authentication readiness, pricing against the live market, inventory and payout operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "StockX Seller Management Agency | Resale Market Growth",
    description: "StockX seller management for sneaker, streetwear and collectibles resellers: ask and bid strategy, authentication readiness, pricing against the live market, inventory and payout operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is StockX a normal marketplace with storefronts?",
    "a": "No. StockX is an anonymous bid/ask exchange for authenticated resale goods — sneakers, streetwear, collectibles and more. Buyers bid, sellers ask, and when prices meet, the item ships to StockX for authentication before reaching the buyer. There is no storefront, no product-page copy to write and no direct buyer contact."
  },
  {
    "q": "How do StockX fees work?",
    "a": "Sellers generally pay a transaction fee that can vary with seller level and volume, plus payment processing and shipping to the authentication centre. Exact rates change and depend on your account, so we model net payout per item with your actual fee tier before pricing anything."
  },
  {
    "q": "Why is our inventory not selling?",
    "a": "Usually ask position: priced above the live bid and lowest competing ask, or concentrated in slow sizes. On an exchange, a stale ask is invisible — repricing against the live market is the fix, not better marketing."
  },
  {
    "q": "What does authentication check?",
    "a": "StockX verifies authenticity and condition against its standards, including box condition and included accessories for many categories. Items that fail can mean cancelled sales and penalties, which is why we grade and document everything before an ask goes live."
  },
  {
    "q": "Should we accept the highest bid or hold our ask?",
    "a": "It depends on spread, velocity and stock age. We set rules per tier: fast sizes hold near the ask, aged inventory meets the bid before the market falls further. Guessing item by item is how capital gets stuck."
  },
  {
    "q": "Who handles shipping and returns?",
    "a": "You ship matched sales to StockX with their label and timeline; StockX authenticates and forwards to the buyer. Buyer returns are limited by the model, but failed authentication comes back to you — another reason grading discipline matters."
  },
  {
    "q": "Who owns the StockX seller account?",
    "a": "You do, always. The account, inventory, sales history and seller standing sit with you. We work as your operating partner with the access you grant, and if the relationship ends everything — pricing history, grading records and documentation — stays with you."
  },
  {
    "q": "Can you manage StockX alongside eBay and direct sales?",
    "a": "Yes, and most resellers need channel harmony: one inventory pool, allocation by net payout per channel, and pricing planned together so channels do not undercut each other. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-arrow-trend-up",
    "value": "+24%",
    "label": "Net payout"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "99%",
    "label": "Auth. pass rate"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "2.8x",
    "label": "Sell-through speed"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "<48h",
    "label": "Avg. time to sale"
  }
];

const heroChecks = [
  "Honest model first: StockX is an anonymous bid/ask exchange — you do not set a storefront, build a brand page or talk to buyers",
  "Pricing worked against live bids and recent sales, not against what the item cost or what it fetched last season",
  "Authentication treated as a pass/fail operation: condition, box and accessories checked before anything ships"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-tag",
    "title": "Asks priced on hope",
    "body": "Listings priced above the live bid for weeks while the market moves on without them."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Authentication failures",
    "body": "Box damage, missing accessories or condition issues discovered only after a sale is matched."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "No market timing",
    "body": "Selling into a dip or holding through a peak because nobody tracked price movement by size."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Dead sizes tying up cash",
    "body": "Slow sizes bought at the same depth as fast ones, with capital stuck in the wrong curve."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Fees modelled wrong",
    "body": "Headline price mistaken for payout, with transaction, payment and shipping costs uncounted."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Slow ship-out",
    "body": "Matched sales shipped late, risking penalties and cancelled orders."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Wrong product matching",
    "body": "Items listed against the wrong style code or size, creating failed sales and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No portfolio view",
    "body": "Each pair judged alone, with no view of exposure by brand, silhouette or release."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Release calendar ignored",
    "body": "Restocks and new drops crashing prices on inventory nobody repositioned in time."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "No buyer relationship to lean on",
    "body": "Anonymous exchange means price and availability are the whole pitch — there is no brand story to save a bad ask."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Cost basis not tracked",
    "body": "True profit per item unknown once sourcing, fees and shipping are honestly added up."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed between other channels",
    "body": "StockX checked occasionally while eBay and direct sales get the attention, so asks go stale."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "StockX Seller Account Management",
    "href": "/ecommerce-management/",
    "body": "Seller operations, ask management, ship-out discipline and the daily market rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Inventory & Catalog Management",
    "body": "Style-code accuracy, size-curve planning and condition grading before anything is listed."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Market Research & Pricing",
    "href": "/ecommerce-seo/",
    "body": "Bid, ask and recent-sale analysis by product and size, refreshed as the market moves."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Bid/Ask & Promotion Strategy",
    "href": "/ecommerce-ppc/",
    "body": "Ask placement, price-drop timing and seller promotions where StockX offers them."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Release & Event Management",
    "body": "Drop calendar, restock risk and seasonal demand planned against your inventory."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Condition & Authentication Readiness",
    "href": "/ecommerce-creative-content/",
    "body": "Inspection, box and accessory checks documented before a sale is matched."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Sell-Through Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Pricing and timing that turn inventory into payout without racing to the bottom."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Resale Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Profit per item, exposure by silhouette and multi-channel resale planning."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Market research from bids, asks and recent sales",
      "Price history by size, not just by product",
      "Release and restock calendar mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Accuracy",
    "items": [
      "Style code and colourway verified per item",
      "Size and condition graded against StockX standards",
      "Box and accessory completeness recorded",
      "Defects flagged before listing, not after sale"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Inventory Structure",
    "items": [
      "Inventory organised by brand and silhouette",
      "Size-curve depth matched to demand",
      "Ask expiry and repricing rules set per tier",
      "New-release intake readiness"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by product and size",
      "Stale ask repricing on a documented cycle",
      "Failed-sale causes fed back into grading",
      "Continuous updates as market prices move"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller account management — settings, payout and standing",
    "Ask publication, repricing and expiry management",
    "Bid and recent-sale monitoring by product and size"
  ],
  [
    "Inventory intake, grading and authentication readiness",
    "Operational monitoring — ship-out time and failed sales",
    "Capital allocation across releases and size curves"
  ],
  [
    "Seller level and fee-tier awareness where applicable",
    "Performance reporting on payout, profit and sell-through",
    "Ongoing repricing queued daily and prioritised by exposure"
  ]
];

const organicLists: string[][] = [
  [
    "Bid depth and spread analysis by size",
    "Ask position relative to lowest ask",
    "Recent-sale velocity as a demand signal"
  ],
  [
    "Size-curve demand mapping",
    "Release hype and restock risk tracking",
    "Seasonal demand patterns by category"
  ],
  [
    "Price position against competing channels",
    "Authentication pass rate as a standing factor",
    "Competitor ask tracking by silhouette"
  ]
];

const paidLists: string[][] = [
  [
    "Ask placement strategy by margin and stock age",
    "Price-drop timing around releases and paydays",
    "Seller promotions where offered, tested by category"
  ],
  [
    "Budget pacing built around drop calendar peaks",
    "Market-movement analysis reviewed daily",
    "New-release positioning separated from aged inventory"
  ],
  [
    "Cross-channel price comparison before every drop",
    "Channel-level allocation across StockX, eBay and direct",
    "Promotion measured against net payout, not sale price"
  ]
];

const healthLists: string[][] = [
  [
    "Authentication pass/fail monitoring with causes",
    "Ask status — expired, stale or mispriced listings",
    "Ship-out time and tracking performance"
  ],
  [
    "Failed-sale and return tracking with cause analysis",
    "Inventory age and exposure monitoring",
    "Market price monitoring across held positions"
  ],
  [
    "Policy and condition-standard compliance maintenance",
    "Release calendar and restock awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/noon-tile-main.webp",
    "alt": "White game controller with coloured buttons",
    "title": "Collectibles inspection"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold jewellery displayed on stands in a boutique",
    "title": "Accessories & completeness"
  },
  {
    "img": "/images/daraz-tile-main.webp",
    "alt": "Eyeglasses arranged on a lit circular display",
    "title": "Condition photography"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "Yellow tape measure extended on white",
    "title": "Size verification"
  },
  {
    "img": "/images/tiktok-tile-hook.webp",
    "alt": "Smartphone mounted on a tripod beside a laptop",
    "title": "Market monitoring"
  },
  {
    "img": "/images/shopee-tile-main.webp",
    "alt": "Photography studio with softbox lights and plants",
    "title": "Inspection setup"
  },
  {
    "img": "/images/lazada-tile-spec.webp",
    "alt": "Person reviewing analytics on a laptop",
    "title": "Pricing dashboard"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of a shirt, wallet, glasses and shoe",
    "title": "Apparel category focus"
  }
];

const creativeLists: string[][] = [
  [
    "Condition photography for internal grading records",
    "Box and label documentation per item",
    "Accessory completeness checklists",
    "Size and style-code verification evidence"
  ],
  [
    "Defect logging that prevents failed authentication",
    "Release-day intake photography standards",
    "Inventory records maintained across peak windows",
    "Short inspection video where the category supports it"
  ]
];

const journeyLabels = [
  "Market price",
  "Your ask",
  "Matched sale",
  "Payout"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Ask against live bid and lowest ask",
      "Size-level pricing, not product-level",
      "Release timing and restock exposure"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Accurate style-code matching",
      "Condition grading honesty",
      "Box and accessory completeness"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authentication pass rate",
      "Ship-out speed and reliability",
      "Seller standing and fee tier"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Capital recycled into faster sizes",
      "Sourcing matched to proven demand",
      "Cross-channel allocation by net payout"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Source",
  "Grade & list",
  "Market push",
  "Release peak",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Release Calendar",
    "items": [
      "Major drops and restocks planned ahead",
      "Inventory positioned before hype peaks",
      "Capital planning against forecast demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Ask and price-drop construction with modelled payout",
      "Size-level pricing during peak windows",
      "Cross-channel price monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Market Timing",
    "items": [
      "Ask intensity scaled for release windows",
      "Aged inventory cleared into event demand",
      "New-release positioning inside peak traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Net payout after all fees and shipping",
      "Sell-through quality by size",
      "Learnings fed into the next release cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Seller standing, ask freshness, authentication history, inventory exposure, pricing and payout. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Bid/ask and recent-sale analysis by size, plus a payout model with transaction, payment and shipping costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the release calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix grading, matching and stale asks before adding inventory."
  },
  {
    "num": "05",
    "title": "Price & Grow",
    "body": "Asks placed and repriced against the live market, scaled into release peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Authentication, ship-out and exposure monitored daily, then scaling — more categories, deeper size curves, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Start selling seriously",
    "fit": "Seller setup — grading standards, pricing rules and ship-out discipline."
  },
  {
    "goal": "Fix failed authentications",
    "fit": "Inspection and condition documentation before listing."
  },
  {
    "goal": "Improve price realization",
    "fit": "Market research and ask strategy by size."
  },
  {
    "goal": "Increase sell-through",
    "fit": "Repricing cadence plus release timing, in that order."
  },
  {
    "goal": "Free up stuck capital",
    "fit": "Aged-inventory clearance priced against live bids."
  },
  {
    "goal": "Protect seller standing",
    "fit": "Ship-out speed, accuracy and policy compliance."
  },
  {
    "goal": "Improve net payout",
    "fit": "Fee-aware pricing and channel allocation by true profit."
  },
  {
    "goal": "Expand across resale",
    "fit": "Multi-channel strategy across StockX, eBay and direct on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-arrow-trend-up",
    "title": "Market-Native Focus",
    "body": "StockX is an exchange, and we run selling like market operations, not like a shop."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Anonymous bid/ask means no brand page and no buyer relationship; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Authentication Discipline",
    "body": "Condition, box and accessories checked before a sale is matched, not after."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "We Protect Standing",
    "body": "Ship-out and accuracy monitored daily, because standing affects fees and completion."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Release Calendar Discipline",
    "body": "Drops and restocks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Pricing",
    "body": "Bids, recent sales and size-level velocity drive every ask."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net payout after every fee and shipping cost — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "StockX alongside eBay and direct sales, with inventory kept in harmony."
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
    "name": "Kickflip Supply",
    "sub": "StockX — sneakers",
    "img": "/images/can-ind-sports.webp",
    "alt": "Athlete training with resistance bands in a dark gym",
    "gallery": "Kickflip grading and intake",
    "challenge": "Strong inventory, stale asks: pairs priced on last season’s market and capital stuck in slow sizes.",
    "services": "Pricing, inventory and analytics.",
    "strategy": "Size-level repricing against live bids, age-based clearance rules, and sourcing matched to proven velocity.",
    "result": "Sell-through speed and net payout up across the core silhouettes.",
    "metrics": [
      {
        "value": "+24%",
        "label": "Net payout"
      },
      {
        "value": "2.8x",
        "label": "Sell-through speed"
      },
      {
        "value": "-35%",
        "label": "Stock age"
      }
    ]
  },
  {
    "name": "Archive Athletics",
    "sub": "StockX — streetwear",
    "img": "/images/dub-ind-sports.webp",
    "alt": "Group training with resistance bands under neon light",
    "gallery": "Archive release positioning",
    "challenge": "Authentication failures from unchecked box condition, eroding seller standing and payout.",
    "services": "Grading, operations and health monitoring.",
    "strategy": "Pre-listing inspection standards, accessory checklists, and ship-out discipline on every matched sale.",
    "result": "Authentication pass rate near 99% and fewer cancelled sales on the same inventory.",
    "metrics": [
      {
        "value": "99%",
        "label": "Auth. pass rate"
      },
      {
        "value": "-60%",
        "label": "Failed sales"
      },
      {
        "value": "<48h",
        "label": "Time to sale"
      }
    ]
  },
  {
    "name": "Vault Collectibles",
    "sub": "StockX — collectibles",
    "img": "/images/portfolio-fitness-gear.webp",
    "alt": "Hands gripping dumbbells in a gym",
    "gallery": "Vault market monitoring",
    "challenge": "Release peaks missed because inventory was positioned after hype had already crested.",
    "services": "Release strategy, pricing and analytics.",
    "strategy": "Drop-calendar planning, pre-positioned asks, and cross-channel allocation by net payout.",
    "result": "Peak-window sales up on similar capital once timing was counted properly.",
    "metrics": [
      {
        "value": "+31%",
        "label": "Peak sales"
      },
      {
        "value": "58%",
        "label": "Sales in peaks"
      },
      {
        "value": "+22%",
        "label": "Profit/item"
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
    <div className="stx-card-head">
      <span className="stx-tile stx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="stx-list-card">
      <div className="stx-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function StockXSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero stx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">StockX Seller Management</Pill>
              <h1>StockX Seller Management for Resellers</h1>
              <p className="lead">StockX is a live resale market, not a conventional marketplace: buyers bid and sellers ask on authenticated sneakers, streetwear and collectibles, and the market price moves whether you are watching or not. We manage selling as market operations — pricing, timing and authentication discipline.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row stx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a StockX audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="stx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-sports.webp"
                  alt="Athletes training with resistance equipment in a gym"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="stx-hero-stats">
                {heroStats.map((s) => (
                  <div className="stx-hero-stat" key={s.label}>
                    <span className="stx-hero-stat-icon">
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
      <section className="section stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>StockX seller challenges we solve</h2>
            <p className="lead">StockX rewards market-aware pricing and flawless authentication readiness. Most resellers lose money on stale asks and failed verification before fees are even relevant.</p>
          </div>
          <div className="stx-prob-grid">
            {problems.map((pr) => (
              <article className="stx-prob-card" key={pr.title}>
                <span className="stx-tile stx-tile-orange stx-tile-lg">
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
      <section className="section section-soft stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our StockX services</h2>
            <p className="lead">Eight services covering the whole selling operation. On StockX, pricing discipline and authentication readiness gate everything else, so that is where the work starts.</p>
          </div>
          <div className="stx-services-grid">
            {services.map((sv) => (
              <article className="stx-service-card" key={sv.num}>
                <p className="stx-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="stx-closing">Selling on eBay too? Most resellers do. See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Ask freshness and ship-out speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="stx-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to StockX.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work means exact product matching: the right style code, size and condition, verified before an ask ever goes live.</p>
          </div>
          <div className="stx-ops-grid">
            {catalogCards.map((c) => (
              <article className="stx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="stx-closing">On the last few seller accounts we took on, most failed sales traced back to box condition nobody checked. Inspecting first is usually free money.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>StockX search &amp; organic visibility</h2>
            <p className="lead">There is no search ranking to win on StockX: visibility is your ask against the live bid. Price position is the whole game.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="stx-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>StockX advertising &amp; paid growth</h2>
            <p className="lead">StockX has no classic advertising auction for most sellers: promotion means pricing, timing and any seller programmes StockX offers. Spend discipline is margin discipline.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="stx-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">There is no storefront creative on StockX, so creative means inspection evidence and condition documentation. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="stx-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="stx-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="stx-bullets-card">
            <div className="stx-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="stx-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section stx-page stx-navy">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control the product page or the buyer, so optimization means price, timing and never failing authentication.</p>
          </div>
          <div className="stx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="stx-journey-item">
                <h4 className="stx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right stx-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="stx-conv-grid">
            {conversionCards.map((c) => (
              <article className="stx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list stx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="stx-closing stx-closing-navy">An ask left stale for a month quietly caps payout no matter how good the inventory is. Repricing discipline is often worth more than new stock.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Authentication outcomes, ship-out speed and seller standing affect fees and sale completion directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The resale calendar concentrates around major releases, restocks and gifting peaks. Positioning inventory around them decides a large share of the year.</p>
          </div>
          <div className="stx-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="stx-timeline-item">
                <h4 className="stx-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right stx-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="stx-ops-grid">
            {campaignCards.map((c) => (
              <article className="stx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="stx-closing">Peak releases are won on positioning and grading preparation, not last-minute price cuts. Treating drops as normal days is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our StockX growth process</h2>
            <p className="lead">Six steps. Grading accuracy and pricing discipline sit at the front, because nothing else can start until inventory is verified and asks are market-true.</p>
          </div>
          <div className="stx-steps-grid">
            {steps.map((st) => (
              <article className="stx-step-card" key={st.num}>
                <p className="stx-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="stx-closing">Buying more inventory while asks sit stale is the most common wasted capital on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>StockX services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="stx-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`stx-compare-row${i % 2 === 1 ? " stx-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for StockX</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="stx-why-grid">
            {whyUs.map((w) => (
              <article className="stx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>StockX results &amp; case studies</h2>
            <p className="lead">Three sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="stx-case-grid">
            {cases.map((c) => (
              <article className="stx-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="stx-case-sub">{c.sub}</p>
                <Image className="stx-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="stx-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="stx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="stx-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="stx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="stx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="stx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="stx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row stx-case-btns">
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
      <section className="section stx-page">
        <div className="container">
          <div className="stx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>StockX FAQs</h2>
            <p className="lead">Eight questions that come up in most StockX conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section stx-page final-cta-blue stx-cta">
        <div className="container">
          <h2>Find out what your StockX inventory is actually capable of</h2>
          <p className="lead">Book a StockX audit. We will review seller standing, ask freshness, authentication history, inventory exposure, pricing and payout, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row stx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a StockX audit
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
