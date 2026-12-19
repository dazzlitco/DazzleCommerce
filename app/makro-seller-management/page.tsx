import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Makro Seller Management Agency | South Africa Wholesale & Retail Growth",
  description: "Makro seller management for brands in South Africa: wholesale and retail marketplace onboarding, local-entity and VAT readiness, bulk-pack catalogue content, promotions and fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/makro-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/makro-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Makro Seller Management Agency | South Africa Wholesale & Retail Growth",
    description: "Makro seller management for brands in South Africa: wholesale and retail marketplace onboarding, local-entity and VAT readiness, bulk-pack catalogue content, promotions and fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Makro Seller Management Agency | South Africa Wholesale & Retail Growth",
    description: "Makro seller management for brands in South Africa: wholesale and retail marketplace onboarding, local-entity and VAT readiness, bulk-pack catalogue content, promotions and fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Makro?",
    "a": "No. Makro is a South African wholesale and retail chain in the Massmart group, and marketplace seller acceptance, category access and range fit sit with Makro. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Makro fees work?",
    "a": "Expect category-dependent commission and possible fulfilment or service costs under the terms Makro offers you; rates are agreed per seller and category rather than published as one flat tariff. We model net margin per pack size on the actual terms before any range is committed."
  },
  {
    "q": "Do we need a South African entity to sell on Makro?",
    "a": "Plan on local readiness: a South African business presence or partner, VAT registration where applicable, local banking and stock held in country for realistic delivery promises. We map the entity, tax and import requirements for your range before you apply, because cross-border parcel shipping rarely survives Makro price expectations."
  },
  {
    "q": "What categories fit Makro best?",
    "a": "Groceries and pantry staples in bulk, homeware, appliances, electronics, DIY and outdoor lines where pack size and unit price tell a clear value story. Premium single-unit lines with no bulk or value angle usually struggle; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually the value maths is unclear: no unit-price or pack-size clarity, weak imagery beside established ranges, or delivery terms that lose against store collection. Makro shoppers compare cost per unit, so listings that hide it lose."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "That depends on the model agreed with Makro, but bulky goods, breakages and failed deliveries need a plan before launch, not after. We coordinate operations so the delivery promise on the listing matches what your warehouse can actually do across provinces."
  },
  {
    "q": "Who owns the Makro account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Makro alongside Takealot and Amazon.co.za?",
    "a": "Yes. One catalogue and stock pool can serve several South African channels, with pack sizes and pricing planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-warehouse",
    "value": "Wholesale",
    "label": "Bulk value retail"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "Massmart",
    "label": "Group reach"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Bulk packs",
    "label": "Unit-price clarity"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Steadier",
    "label": "Month-end sell-through"
  }
];

const heroChecks = [
  "Honest model first: Makro marketplace access is selective and a South African entity, VAT setup and in-country stock are normally part of the conversation — Makro makes the acceptance call",
  "Catalogue built around pack size, unit price and bulk value, because Makro shoppers and small businesses compare cost per unit before brand",
  "Pricing modelled after commission, fulfilment, delivery and returns, so a month-end promotion is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Makro with a generic deck and no category-fit, entity or bulk-value case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-building",
    "title": "No local entity plan",
    "body": "VAT, banking, import and in-country stock questions left until after the application stalls."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Unit price hidden",
    "body": "Pack sizes listed without cost-per-unit clarity, losing every value comparison."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product, size and pack terms South African shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich grocery and homeware content, quietly losing the click."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on deal weekends because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Provincial delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Month-end, Black Friday and festive demand arriving with no stock or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Bulky returns, breakages and failed deliveries unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Delivery and warranty questions answered late, ratings drifting down."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero bulk lines out of stock at month-end while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Basket builders unattached",
    "body": "Refills, accessories and companion lines never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Makro Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Pack-size, unit-price and specification detail completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Makro SEO & Discovery",
    "body": "Keyword research for how South African shoppers search bulk and value lines.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Deal events and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Month-end, Black Friday and festive peaks planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Pack and scale imagery that makes bulk value obvious at a glance.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Unit-price clarity, bundle architecture and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by pack size and season, plus a route across South African channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from South African shopper search behaviour",
      "Competitor range, pack-size and unit-price analysis",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product, size and pack count clear",
      "Unit price, contents and expiry or warranty detail where relevant",
      "Delivery, collection and returns information stated plainly",
      "Copy written for households and small businesses buying in bulk"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, pack count, flavour",
      "Category placement matched to Makro range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by pack size and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow-line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance, pack data and seasonal refreshes included",
    "Pricing and competitor monitoring across South African retail"
  ],
  [
    "Customer service coordination within retail response standards",
    "Operational monitoring — dispatch, delivery and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and deal-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from South African shopper search behaviour",
    "Title optimization with product and pack terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Unit-price position against comparable bulk ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across South African marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Deal-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that lifts basket size without training discount dependence"
  ],
  [
    "Campaign timing built around month-end and Black Friday",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against delivery and returns costs",
    "Channel-level budget split across Makro and other local channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch and delivery performance tracking by province"
  ],
  [
    "Returns and breakage tracking with cause analysis",
    "Stock and sell-through monitoring by pack size and season",
    "Pricing monitoring across South African competitors"
  ],
  [
    "VAT, labelling and product-data maintenance",
    "Month-end and festive calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/dub-commerce-market.webp",
    "alt": "Bowls of colourful spices and dry goods at a market stall",
    "title": "Pantry & bulk groceries"
  },
  {
    "img": "/images/fdb-acquisition.webp",
    "alt": "Fresh produce and packaged groceries laid out on a dark table",
    "title": "Fresh & grocery range"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Shelves displaying headphones, speakers and audio devices",
    "title": "Electronics & audio"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Homeware & furniture"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Rows of coffee bags lined up on warehouse shelving",
    "title": "Bulk pantry staples"
  },
  {
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "title": "Shelf-ready food lines"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed smart plugs and bulbs in an electronics store",
    "title": "Smart home & electrical"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery truck being unloaded outside a stone building",
    "title": "Bulky-goods logistics"
  }
];

const creativeLists: string[][] = [
  [
    "Pack and scale imagery, not just single-unit packshots",
    "Unit-price and contents graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "In-context imagery for homeware and appliance lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Month-end and festive campaign creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Unit-price check",
  "Delivery check",
  "Repeat bulk order"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Unit price against comparable bulk ranges",
      "Range architecture, core packs beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Pack-size, contents and specification clarity",
      "Stock availability kept honest at month-end"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Delivery promises kept across provinces",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Staples shoppers reorder every month",
      "Refill and companion-line replenishment",
      "Value that earns the repeat bulk order"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & entity",
  "Catalogue ready",
  "Season launch",
  "Month-end peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "South African Retail Calendar",
    "items": [
      "Month-end, Black Friday and festive peaks planned ahead",
      "Ranges built around payday and seasonal demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across local channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, delivery and returns",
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
    "body": "Onboarding readiness, entity and VAT position, range fit, catalogue quality, pricing, imagery, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "South African keyword research, competitor pack and unit-price analysis, plus a margin model with fees and delivery in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the local retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, pack data and imagery before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deal events and visibility timed to month-end and peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent South African channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — entity, VAT, range-fit case and catalogue file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — pack data, unit price, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Makro SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for month-end and Black Friday."
  },
  {
    "goal": "Protect ratings",
    "fit": "Customer care, delivery discipline and promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across South Africa",
    "fit": "Multi-channel strategy across Makro, Takealot and Amazon.co.za on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-warehouse",
    "title": "Wholesale Value Focus",
    "body": "Makro shoppers compare unit price and pack value first, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Selectivity",
    "body": "Acceptance sits with Makro; we prepare the entity and range case properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Pack-Data Discipline",
    "body": "Pack size and unit price treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat bulk buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Month-End Calendar Discipline",
    "body": "Payday, Black Friday and festive peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Makro alongside Takealot and Amazon.co.za, with catalogue and pricing kept in harmony."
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
    "name": "Karoo Pantry Co",
    "sub": "Makro — bulk pantry staples",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "Karoo Pantry pack-size rebuild",
    "challenge": "Good product, unclear value: pack counts buried in titles and no unit-price story beside established bulk ranges.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings around pack size and unit price with scale imagery, then plan month-end stock a quarter out.",
    "result": "Conversion and month-end sell-through up, with fewer size-related returns.",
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
    "name": "Veld Homeware",
    "sub": "Makro — cookware & homeware",
    "img": "/images/jumia-case-kanto.webp",
    "alt": "Black frying pans and stacked saucepans on a marble surface",
    "gallery": "Veld Homeware seasonal range edit",
    "challenge": "Slow variants tying up cash and festive moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and bundle offers on aged stock.",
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
    "name": "Cape Audio",
    "sub": "Makro — headphones & electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop, phone and watch",
    "gallery": "Cape Audio deal-event creative",
    "challenge": "Sales only on deal events, with accessories unattached and hero models unavailable at month-end.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning, and promotion timing matched to the retail calendar.",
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
    <div className="mak-card-head">
      <span className="mak-tile mak-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mak-list-card">
      <div className="mak-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MakroSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mak-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Makro Seller Management</Pill>
              <h1>Makro Seller Management for Brands in South Africa</h1>
              <p className="lead">Makro is South Africa's wholesale and retail warehouse chain, part of the Massmart group, selling groceries, homeware, appliances and electronics to households and small businesses who buy on bulk value. Marketplace access is selective rather than open, and local entity, VAT and in-country stock readiness usually decide who can trade at all. We prepare brands for that bar and run the catalogue around pack size, unit price and the month-end rhythm.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mak-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Makro audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mak-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-channel-market.webp"
                  alt="Warehouse worker reaching for boxed stock on tall warehouse shelving"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mak-hero-stats">
                {heroStats.map((s) => (
                  <div className="mak-hero-stat" key={s.label}>
                    <span className="mak-hero-stat-icon">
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
      <section className="section mak-page">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Makro seller challenges we solve</h2>
            <p className="lead">Makro rewards brands that fit its bulk-value architecture and can deliver reliably across provinces. Most stalled sellers have an entity, pack-data or delivery problem long before price is the issue.</p>
          </div>
          <div className="mak-prob-grid">
            {problems.map((pr) => (
              <article className="mak-prob-card" key={pr.title}>
                <span className="mak-tile mak-tile-orange mak-tile-lg">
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
      <section className="section section-soft mak-page">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Makro services</h2>
            <p className="lead">Eight services covering the whole South African operation. On Makro, acceptance, local readiness and unit-price clarity gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mak-services-grid">
            {services.map((sv) => (
              <article className="mak-service-card" key={sv.num}>
                <p className="mak-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mak-closing">Selling in South Africa elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider local picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mak-page">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability at month-end and delivery reliability across provinces are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mak-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Makro.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mak-page">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because selective acceptance and unit-price comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="mak-ops-grid">
            {catalogCards.map((c) => (
              <article className="mak-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mak-closing">On the last few bulk brands we took on, most listings hid the pack count in the title. Surfacing it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mak-page">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Makro search &amp; organic visibility</h2>
            <p className="lead">Makro discovery mixes site search, category browsing, deal events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mak-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mak-page">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Makro advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Makro centre on deal events, month-end offers and sponsored visibility where eligible. Timing them to payday and peak matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mak-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mak-page">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in bulk-value comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mak-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mak-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mak-bullets-card">
            <div className="mak-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mak-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mak-page mak-navy">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Makro, unit price, pack clarity and delivery do much of the selling.</p>
          </div>
          <div className="mak-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mak-journey-item">
                <h4 className="mak-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mak-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mak-conv-grid">
            {conversionCards.map((c) => (
              <article className="mak-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mak-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mak-closing mak-closing-navy">A brand that only trades on deal weekends quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mak-page">
        <div className="container">
          <div className="mak-head">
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
      <section className="section mak-page">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The South African retail calendar concentrates around month-end payday, Black Friday and the festive season. Planning range, stock and delivery capacity around them decides a large share of the year.</p>
          </div>
          <div className="mak-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mak-timeline-item">
                <h4 className="mak-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mak-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mak-ops-grid">
            {campaignCards.map((c) => (
              <article className="mak-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mak-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating month-end as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mak-page">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Makro growth process</h2>
            <p className="lead">Six steps. Acceptance, local readiness and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="mak-steps-grid">
            {steps.map((st) => (
              <article className="mak-step-card" key={st.num}>
                <p className="mak-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mak-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mak-page">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Makro services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="mak-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mak-compare-row${i % 2 === 1 ? " mak-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mak-page">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Makro</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mak-why-grid">
            {whyUs.map((w) => (
              <article className="mak-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mak-page">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Makro results &amp; case studies</h2>
            <p className="lead">Three brands selling into South African bulk retail with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mak-case-grid">
            {cases.map((c) => (
              <article className="mak-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mak-case-sub">{c.sub}</p>
                <Image className="mak-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mak-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mak-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mak-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mak-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mak-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mak-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mak-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mak-case-btns">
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
      <section className="section mak-page">
        <div className="container">
          <div className="mak-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Makro FAQs</h2>
            <p className="lead">Eight questions that come up in most Makro conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mak-page final-cta-blue mak-cta">
        <div className="container">
          <h2>Find out what your brand could do on Makro</h2>
          <p className="lead">Book a Makro audit. We will review onboarding readiness, entity and VAT position, range fit, catalogue quality, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mak-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Makro audit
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
