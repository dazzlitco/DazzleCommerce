import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tradeling Seller Management Agency | Gulf B2B Wholesale Growth",
  description: "Tradeling seller management for wholesale suppliers in the Gulf: B2B marketplace onboarding, verified business buyers, bulk pricing and RFQ catalogue content, logistics and trade terms.",
  alternates: { canonical: "https://dazzlecommerce.com/tradeling-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tradeling-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Tradeling Seller Management Agency | Gulf B2B Wholesale Growth",
    description: "Tradeling seller management for wholesale suppliers in the Gulf: B2B marketplace onboarding, verified business buyers, bulk pricing and RFQ catalogue content, logistics and trade terms.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tradeling Seller Management Agency | Gulf B2B Wholesale Growth",
    description: "Tradeling seller management for wholesale suppliers in the Gulf: B2B marketplace onboarding, verified business buyers, bulk pricing and RFQ catalogue content, logistics and trade terms.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Tradeling?",
    "a": "Not automatically. Tradeling is a Gulf B2B wholesale platform, and seller verification, category fit and documentation sit with Tradeling. We prepare the supplier case, catalogue and compliance file so you present credibly to verified business buyers, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Tradeling fees work?",
    "a": "Expect category-dependent commission and possible logistics or service costs under the terms Tradeling offers you; rates are agreed per supplier and category rather than published as one flat tariff. We model net margin per bulk tier on the actual terms before any range is committed."
  },
  {
    "q": "Is Tradeling a consumer marketplace?",
    "a": "No. Tradeling is business-to-business: verified trade buyers — retailers, resellers, hospitality, offices and institutions — buying at wholesale prices in bulk. Consumer retail tactics, single-unit pricing and impulse creative do not transfer; pack economics, lead times and credit terms do the selling."
  },
  {
    "q": "What categories fit Tradeling best?",
    "a": "Food and beverage, electronics, beauty and personal care, home and furniture, office supplies and other lines businesses restock in volume. One-off consumer products with no bulk pricing structure rarely fit; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not getting orders?",
    "a": "Usually bulk clarity: no tier pricing, minimum order quantities or lead times stated, weak specification detail, or landed costs that lose against local distributors. Business buyers compare cost per unit delivered, and listings that hide it get skipped."
  },
  {
    "q": "Who handles logistics and delivery?",
    "a": "That depends on the model agreed with Tradeling, which can include warehousing and cross-border logistics support, but stock position and lead-time honesty remain yours. We coordinate operations so the delivery promise on the listing matches what your supply chain can do."
  },
  {
    "q": "Who owns the Tradeling account and catalogue?",
    "a": "You do, always. The account, catalogue, buyer relationships and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Tradeling alongside consumer marketplaces?",
    "a": "Yes, with care. Wholesale tiers on Tradeling and retail pricing on consumer channels must be planned so trade buyers never see retail undercutting their margin. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-handshake",
    "value": "B2B only",
    "label": "Verified trade buyers"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Bulk tiers",
    "label": "Wholesale pricing"
  },
  {
    "icon": "fa-solid fa-warehouse",
    "value": "Gulf",
    "label": "Logistics & fulfilment"
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "value": "Trade terms",
    "label": "Credit-ready offers"
  }
];

const heroChecks = [
  "Honest model first: Tradeling is B2B wholesale, not consumer retail — verified business buyers, bulk tiers and lead times decide orders, and Tradeling controls seller verification",
  "Catalogue built around minimum order quantities, tier pricing, specifications and landed cost, because trade buyers compare cost per unit delivered",
  "Pricing modelled after commission, logistics and credit terms, so a large RFQ win is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No verification strategy",
    "body": "Approaching Tradeling with consumer retail material and no supplier or category case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Documentation gaps",
    "body": "Missing trade licences, product registrations or import paperwork stalling seller setup."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Bulk tiers hidden",
    "body": "Single-unit prices with no minimum order quantity or tier breaks, losing every wholesale comparison."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product, specification and pack terms procurement teams type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below trade bar",
    "body": "Thin image sets beside complete specification content, quietly losing the RFQ shortlist."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Retail pricing habits",
    "body": "Consumer-style discounts instead of structured wholesale tiers and trade terms."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Lead times broken",
    "body": "Delivery promises that do not match stock position or cross-border reality."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak demand missed",
    "body": "Ramadan, back-to-school and year-end procurement arriving with no stock plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns and claims eating margin",
    "body": "Damaged bulk shipments and specification disputes unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow RFQ responses",
    "body": "Buyer enquiries answered days late while competitors quote within hours."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock when a large buyer is ready to order."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Complementary lines unattached",
    "body": "Consumables and companion SKUs never quoted with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Tradeling Account Management",
    "body": "Verification case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Bulk tiers, MOQs, specifications and pack data completed to trade standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Tradeling SEO & Discovery",
    "body": "Keyword research for how Gulf procurement teams search wholesale lines.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Trade Offers",
    "body": "Wholesale offers and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Ramadan, back-to-school and year-end procurement planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Specification and pack imagery that survives buyer comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & RFQ Optimization",
    "body": "Tier clarity, quote speed and availability that win purchase orders.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by tier and buyer type, plus a route across Gulf trade channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from trade buyer search behaviour",
      "Competitor range, tier-price and MOQ analysis",
      "Category and specification requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with product, specification and pack size clear",
      "Tier pricing, MOQ, lead time and shelf-life detail",
      "Certification, origin and compliance information",
      "Copy written for procurement teams comparing landed cost"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way buyers filter — size, pack, specification",
      "Category placement matched to Tradeling range architecture",
      "Imagery and content standards for trade comparison",
      "Core restock lines versus promotional bulk offers"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by tier, pack and buyer type",
      "RFQ loss analysis feeding listing and pricing fixes",
      "Slow-line bulk offer and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — verification file, range and supplier presentation",
    "Catalogue maintenance, tier pricing and seasonal refreshes included",
    "Pricing and competitor monitoring across Gulf wholesale"
  ],
  [
    "RFQ and buyer enquiry coordination within trade response standards",
    "Operational monitoring — stock, dispatch, delivery and ratings",
    "Claims handling and root-cause tracking by shipment"
  ],
  [
    "Trade offer and promotion maintenance",
    "Performance reporting on orders, RFQ win rate and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from trade buyer search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery and specification quality as shortlist factors",
    "Ratings and fulfilment record as standing visibility inputs"
  ],
  [
    "Landed-cost position against comparable wholesale ranges",
    "Seasonal content refreshed ahead of procurement peaks",
    "Competitor tracking across Gulf B2B platforms and distributors"
  ]
];

const paidLists: string[][] = [
  [
    "Bulk offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Tier incentives that lift order size without breaking trade margin"
  ],
  [
    "Campaign timing built around Ramadan and year-end procurement",
    "Trade-grade creative and copy for every offer",
    "New-line support separated from evergreen restock activity"
  ],
  [
    "Discount depth modelled against logistics and credit costs",
    "Channel-level budget split across Tradeling and other trade routes",
    "Promotion measured against net margin, not headline order value"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and buyer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, delivery and lead-time performance tracking"
  ],
  [
    "Claims and returns tracking with cause analysis",
    "Stock and sell-through monitoring by tier and season",
    "Pricing monitoring across Gulf wholesale competitors"
  ],
  [
    "Registration, labelling and product-data maintenance",
    "Procurement calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "title": "Bulk packaging & cases"
  },
  {
    "img": "/images/tvv-warehouse.webp",
    "alt": "Operations worker checking catalogue details against a clipboard beside packed cartons",
    "title": "Stock & catalogue checks"
  },
  {
    "img": "/images/dub-channel-market.webp",
    "alt": "Warehouse worker reaching for boxed stock on tall warehouse shelving",
    "title": "Warehouse fulfilment"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Shelves displaying headphones, speakers and audio devices",
    "title": "Consumer electronics"
  },
  {
    "img": "/images/dub-commerce-market.webp",
    "alt": "Bowls of colourful spices and dry goods at a market stall",
    "title": "Food & beverage wholesale"
  },
  {
    "img": "/images/dub-ind-beauty.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "A table covered with fabric and material samples",
    "title": "Home & materials"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Seller packing marketplace orders beside a laptop showing account performance",
    "title": "Order packing & dispatch"
  }
];

const creativeLists: string[][] = [
  [
    "Case and pallet imagery, not just single-unit packshots",
    "Specification and pack-count graphics that prevent disputes",
    "Certification and compliance visuals",
    "In-context imagery for trade categories"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Ramadan and year-end trade campaign creative",
    "Supplier presentation maintained to trade standard",
    "Short product clips for specification-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Tier & MOQ check",
  "RFQ & quote",
  "Repeat trade order"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Landed cost against comparable wholesale ranges",
      "Tier architecture that rewards larger orders",
      "Trade terms planned, not improvised per RFQ"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery and specifications that survive shortlisting",
      "MOQ, lead time and pack clarity up front",
      "Stock availability kept honest for large orders"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and fast, accurate RFQ responses",
      "Delivery and lead-time promises kept",
      "Claims process explained before the first order"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Restock lines buyers reorder on cycle",
      "Consumable and companion-SKU attachment",
      "Reliability that earns the standing order"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Verification & range",
  "Catalogue ready",
  "Buyer launch",
  "Procurement peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Gulf Procurement Calendar",
    "items": [
      "Ramadan, back-to-school and year-end buying planned ahead",
      "Ranges built around hospitality, retail and office restock cycles",
      "Stock and logistics capacity planned against peak orders"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Trade Offer Mechanics",
    "items": [
      "Bulk offer construction with modelled net margin",
      "Tier incentives by order size, not blanket cuts",
      "Price monitoring across trade channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for procurement windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside buyer traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, logistics and credit costs",
      "RFQ win rate and repeat-order quality",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Verification readiness, range fit, catalogue quality, tier pricing, imagery, logistics and claims. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Trade keyword research, competitor tier and MOQ analysis, plus a margin model with fees, logistics and credit in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Gulf procurement calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, tier data and specification detail before pushing offers."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Trade offers and visibility timed to procurement peaks, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, lead times and RFQ win rate monitored weekly, then scaling — more categories, or adjacent trade channels."
  }
];

const fitRows = [
  {
    "goal": "Get verified and launch",
    "fit": "Verification readiness — supplier case, documentation and trade catalogue."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — tiers, MOQs, specifications and variants."
  },
  {
    "goal": "Improve buyer discovery",
    "fit": "Tradeling SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Win more RFQs",
    "fit": "Catalogue optimization plus quote speed plus tier clarity, in that order."
  },
  {
    "goal": "Win procurement peaks",
    "fit": "Stock, content and offer planning for Ramadan and year-end."
  },
  {
    "goal": "Protect seller ratings",
    "fit": "Fast buyer responses, lead-time discipline and promises kept."
  },
  {
    "goal": "Clear slow bulk stock",
    "fit": "Bulk offers, re-presentation and bundle deals for aged inventory."
  },
  {
    "goal": "Expand Gulf trade routes",
    "fit": "Multi-channel strategy across Tradeling and distributor routes on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-handshake",
    "title": "B2B Wholesale Focus",
    "body": "Trade buyers compare landed cost, tiers and lead times first, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Honest About the Model",
    "body": "Tradeling is verified B2B, not consumer retail; we prepare you for trade buyers and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Tier-Data Discipline",
    "body": "MOQs, tier breaks and specifications treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "RFQ speed, delivery and claims monitored weekly, because trust gates standing orders."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Procurement Calendar Discipline",
    "body": "Ramadan and year-end buying planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "RFQ win rate, tier sell-through and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, logistics and credit costs — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Tradeling alongside consumer channels, with wholesale and retail pricing kept from colliding."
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
    "name": "Sahara Pantry Wholesale",
    "sub": "Tradeling — food & beverage bulk",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "gallery": "Sahara Pantry tier rebuild",
    "challenge": "Good range, retail habits: single-unit prices, no MOQs and no shelf-life detail beside established wholesalers.",
    "services": "Catalogue, tier pricing and peak planning.",
    "strategy": "Rebuild listings around bulk tiers, MOQs and lead times with case imagery, then plan Ramadan stock a quarter out.",
    "result": "RFQ shortlist rate and repeat trade orders up, with fewer pricing disputes.",
    "metrics": [
      {
        "value": "Higher",
        "label": "RFQ win rate"
      },
      {
        "value": "Fewer",
        "label": "Quote disputes"
      },
      {
        "value": "Steadier",
        "label": "Repeat orders"
      }
    ]
  },
  {
    "name": "Gulf Electronics Distribution",
    "sub": "Tradeling — consumer electronics",
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "gallery": "Gulf Electronics seasonal range edit",
    "challenge": "Slow models tying up warehouse cash and year-end procurement missed because stock was never positioned.",
    "services": "Range operations, trade offers and analytics.",
    "strategy": "Model-level bulk offers, seasonal ranges planned ahead, and bundle deals on aged stock.",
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
        "label": "Standing orders"
      }
    ]
  },
  {
    "name": "Mira Beauty Supply",
    "sub": "Tradeling — beauty & personal care",
    "img": "/images/dub-case-nutriblend.webp",
    "alt": "A shopkeeper serving a customer at a counter with shelved goods behind",
    "gallery": "Mira Beauty Supply trade-offer creative",
    "challenge": "Orders only on discount pushes, with consumables unattached and hero lines unavailable at peak.",
    "services": "Merchandising, availability and trade offers.",
    "strategy": "Companion-SKU attachment, peak availability planning, and offer timing matched to the procurement calendar.",
    "result": "Steadier full-price trade orders and larger order values through peak.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Order value"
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
    <div className="tdl-card-head">
      <span className="tdl-tile tdl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tdl-list-card">
      <div className="tdl-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TradelingSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tdl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Tradeling Seller Management</Pill>
              <h1>Tradeling Seller Management for Wholesale Suppliers in the Gulf</h1>
              <p className="lead">Tradeling is the Gulf's B2B wholesale platform, connecting verified business buyers — retailers, resellers, hospitality and offices — with suppliers selling in bulk. This is not consumer retail: tier pricing, minimum order quantities, lead times and trade terms decide who gets the purchase order. We prepare suppliers for verification and run the catalogue around landed cost and RFQ speed.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tdl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tradeling audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tdl-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse aisle with tall racking, stacked boxes and a forklift"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tdl-hero-stats">
                {heroStats.map((s) => (
                  <div className="tdl-hero-stat" key={s.label}>
                    <span className="tdl-hero-stat-icon">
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
      <section className="section tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Tradeling seller challenges we solve</h2>
            <p className="lead">Tradeling rewards suppliers that present wholesale economics clearly and answer buyers fast. Most stalled sellers have a verification, tier-data or lead-time problem long before price is the issue.</p>
          </div>
          <div className="tdl-prob-grid">
            {problems.map((pr) => (
              <article className="tdl-prob-card" key={pr.title}>
                <span className="tdl-tile tdl-tile-orange tdl-tile-lg">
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
      <section className="section section-soft tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Tradeling services</h2>
            <p className="lead">Eight services covering the whole Gulf wholesale operation. On Tradeling, verification, bulk-tier clarity and logistics reliability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="tdl-services-grid">
            {services.map((sv) => (
              <article className="tdl-service-card" key={sv.num}>
                <p className="tdl-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tdl-closing">Selling wholesale elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider trade picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Stock availability for large orders and RFQ response speed are the two things that most often hold a supplier back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tdl-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Tradeling.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because seller verification and procurement shortlisting both judge the listing before the buyer does.</p>
          </div>
          <div className="tdl-ops-grid">
            {catalogCards.map((c) => (
              <article className="tdl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tdl-closing">On the last few wholesale suppliers we took on, most listings had no MOQ or tier breaks. Adding them is usually free shortlist rate and fewer wasted quotes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Tradeling search &amp; organic visibility</h2>
            <p className="lead">Tradeling discovery mixes buyer search, category browsing, RFQs and seasonal procurement. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tdl-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Tradeling advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Tradeling centre on bulk offers, procurement-peak campaigns and sponsored visibility where eligible. Timing them to buyer restock cycles matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tdl-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the shortlist in wholesale comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="tdl-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tdl-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tdl-bullets-card">
            <div className="tdl-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tdl-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tdl-page tdl-navy">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Tradeling, tier clarity, landed cost and quote speed do much of the selling.</p>
          </div>
          <div className="tdl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tdl-journey-item">
                <h4 className="tdl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tdl-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tdl-conv-grid">
            {conversionCards.map((c) => (
              <article className="tdl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tdl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tdl-closing tdl-closing-navy">A supplier that only wins on discount pushes quietly trains buyers to wait for the next cut. Building standing-order reliability is often worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, lead-time performance and claims outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Gulf procurement concentrates around Ramadan, back-to-school and year-end budget cycles. Planning range, stock and logistics capacity around them decides a large share of the year.</p>
          </div>
          <div className="tdl-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tdl-timeline-item">
                <h4 className="tdl-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tdl-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tdl-ops-grid">
            {campaignCards.map((c) => (
              <article className="tdl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tdl-closing">Peak orders are won on catalogue and stock preparation, not last-minute price cuts. Treating Ramadan procurement as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Tradeling growth process</h2>
            <p className="lead">Six steps. Verification, range fit and trade catalogue quality sit at the front, because nothing else can start until the supplier is approved and lines are quotable.</p>
          </div>
          <div className="tdl-steps-grid">
            {steps.map((st) => (
              <article className="tdl-step-card" key={st.num}>
                <p className="tdl-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tdl-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Tradeling services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most suppliers need two of these, not eight.</p>
          </div>
          <div className="tdl-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tdl-compare-row${i % 2 === 1 ? " tdl-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Tradeling</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tdl-why-grid">
            {whyUs.map((w) => (
              <article className="tdl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Tradeling results &amp; case studies</h2>
            <p className="lead">Three wholesale suppliers in the Gulf with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="tdl-case-grid">
            {cases.map((c) => (
              <article className="tdl-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tdl-case-sub">{c.sub}</p>
                <Image className="tdl-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tdl-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tdl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tdl-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tdl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tdl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tdl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tdl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tdl-case-btns">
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
      <section className="section tdl-page">
        <div className="container">
          <div className="tdl-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Tradeling FAQs</h2>
            <p className="lead">Eight questions that come up in most Tradeling conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tdl-page final-cta-blue tdl-cta">
        <div className="container">
          <h2>Find out what your range could do on Tradeling</h2>
          <p className="lead">Book a Tradeling audit. We will review verification readiness, range fit, tier pricing, catalogue quality, imagery, logistics and claims, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tdl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tradeling audit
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
