import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Snapdeal Seller Management Agency | India Value Marketplace Growth",
  description: "Snapdeal seller management for value-led brands in India: seller onboarding readiness, price-and-spec listing content, regional demand, COD and returns discipline, and festival campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/snapdeal-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/snapdeal-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Snapdeal Seller Management Agency | India Value Marketplace Growth",
    description: "Snapdeal seller management for value-led brands in India: seller onboarding readiness, price-and-spec listing content, regional demand, COD and returns discipline, and festival campaigns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Snapdeal Seller Management Agency | India Value Marketplace Growth",
    description: "Snapdeal seller management for value-led brands in India: seller onboarding readiness, price-and-spec listing content, regional demand, COD and returns discipline, and festival campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Snapdeal?",
    "a": "Snapdeal is an open marketplace for Indian sellers who complete registration, tax and dispatch requirements. Category standards still apply, and listings that misstate specifications get penalised. We prepare the operation properly before launch."
  },
  {
    "q": "Do we need an Indian entity to sell on Snapdeal?",
    "a": "In practice, selling requires Indian business registration, GST where applicable, an Indian bank account and local dispatch and returns handling. We map the structure that fits before registration."
  },
  {
    "q": "What fees does Snapdeal charge?",
    "a": "Commission generally varies by category, with logistics, payment and returns costs on top, and COD orders carry their own economics. Exact rates change, so we model contribution per order from current terms before pricing."
  },
  {
    "q": "How big is the COD returns problem?",
    "a": "Significant at value price points if listings are vague. Clear specifications, scale imagery and order confirmation reduce refusals, and the remaining cost belongs in pricing maths from day one."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually specification doubt or price position: shoppers cannot verify size, capacity or material, or a competitor states the same product more clearly for the same money."
  },
  {
    "q": "What language should listings use?",
    "a": "Plain, specification-first English written for mobile comparison, with size and capacity in the title where shoppers filter by them. Regional demand rewards clarity over copywriting flair."
  },
  {
    "q": "Who owns the Snapdeal store and listings?",
    "a": "You do, always. The seller presence, reviews and sales history sit with you. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Snapdeal alongside other Indian marketplaces?",
    "a": "Yes, provided pricing and assortment are planned per channel so value positioning on Snapdeal does not undercut premium channels. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tags",
    "value": "Value-led",
    "label": "Price positioning"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "Beyond metros",
    "label": "Regional demand"
  },
  {
    "icon": "fa-solid fa-money-bill-wave",
    "value": "COD-aware",
    "label": "Returns economics"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Dispatch",
    "label": "Promise discipline"
  }
];

const heroChecks = [
  "Honest economics first: commission, logistics, COD and returns costs are modelled per order before pricing, because value price points leave no room for surprises",
  "Specification-first listings — size, capacity, material and compatibility stated plainly for shoppers comparing on mobile",
  "Regional discipline: assortment, dispatch promises and festival stock planned for demand beyond India's metros"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Pricing without the full cost",
    "body": "Headline prices set before commission, logistics, COD and returns are counted."
  },
  {
    "icon": "fa-solid fa-crown",
    "title": "Specifications too thin",
    "body": "Size, capacity, material or compatibility missing, so shoppers guess and return."
  },
  {
    "icon": "fa-solid fa-book-open",
    "title": "COD returns ignored",
    "body": "Cash-on-delivery refusals treated as bad luck instead of a cost to model and reduce."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Dispatch promises that slip",
    "body": "Orders shipped late during sale events, dragging ratings and visibility down."
  },
  {
    "icon": "fa-solid fa-images",
    "title": "Price wars on identical lines",
    "body": "Matching every competitor cut until the category earns nothing."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Imagery that hides scale",
    "body": "Products photographed with no size reference, producing disappointed buyers."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Festival stock unprepared",
    "body": "Diwali demand met with empty shelves or panicked, expensive replenishment."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Reviews left unanswered",
    "body": "Buyer questions about quality and delivery answered late or not at all."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Metro-only assortment",
    "body": "Ranges planned for metro tastes while regional demand goes unserved."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "MRP framing that misleads",
    "body": "Discount theatre shoppers see through, damaging trust in the store."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "No bundle or pack strategy",
    "body": "Single low-value items shipped alone when packs would carry the logistics cost."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Registration and tax gaps",
    "body": "GST, invoicing or dispatch setup left incomplete until orders arrive."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Snapdeal Seller Management",
    "body": "Seller onboarding readiness, pricing discipline and the weekly store rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Listing Management",
    "body": "Specification-first titles, size and capacity detail completed to platform standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Snapdeal SEO & Discovery",
    "body": "Keyword research for how Indian shoppers search by product, size and price.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising & Promotions",
    "body": "Festival and deal-event campaigns modelled on contribution after COD returns.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Season Planning",
    "body": "Festive, wedding and summer demand planned around the Indian calendar."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Creative & Content Direction",
    "body": "Scale, material and in-use photography direction that prevents returns.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "body": "Pack, bundle and price-ladder optimization that lifts order value profitably.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sales by category, region and price band, plus expansion into adjacent Indian channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from value-conscious Indian shoppers, including tier-2 and tier-3 cities search behaviour",
      "Competitor and category saturation analysis",
      "Gap mapping across value fashion, home and kitchen, electronics accessories and everyday essentials before listing"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product type and key attribute up front, in English, written plainly for mobile shoppers",
      "Detail built on exact specifications, honest MRP and discount framing, and dispatch dates that hold",
      "Specifications, sizing and compatibility stated plainly",
      "Delivery and returns terms explained without small print"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Ranges grouped the way shoppers browse categories and occasions",
      "Hero lines separated from long-tail experiments",
      "Bundles and sets linked to lift basket value",
      "Seasonal lines separated from evergreen ranges"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sales and returns tracking by line and variant",
      "Review and question analysis feeding listing fixes",
      "Underperformers re-shot, re-priced or retired",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Store management — brand page, ranges and featured lines",
    "Stock and availability upkeep across value fashion, home and kitchen, electronics accessories and everyday essentials",
    "Title and attribute maintenance as search trends shift"
  ],
  [
    "Customer question coordination to platform response standards",
    "Watch on COD refusals and returns, price wars on identical lines, and reviews mentioning quality versus price",
    "Listing detail kept current with every range change"
  ],
  [
    "Promotion and event maintenance",
    "Sales reporting by line, variant and event",
    "Optimization queue prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from value-conscious Indian shoppers, including tier-2 and tier-3 cities search behaviour",
    "Title optimization with product, size, capacity, material and price-led terms Indian shoppers type up front",
    "Attribute completeness across size, colour and specification"
  ],
  [
    "Category and storefront placement done properly",
    "Imagery quality as a click-through factor",
    "Ratings and sales history as standing visibility inputs"
  ],
  [
    "Price position against comparable sellers",
    "Seasonal lines refreshed ahead of peak",
    "Competitor tracking across rival channels"
  ]
];

const paidLists: string[][] = [
  [
    "Event readiness around festival sales, price-led promotions and category deal events",
    "Launch campaigns built around new ranges and hero lines",
    "Off-platform traffic timed to event windows"
  ],
  [
    "Campaign creative showing products in real use",
    "Bundle and set offers that raise basket value honestly",
    "Event activity separated from everyday trading"
  ],
  [
    "Discount depth modelled against contribution after fees and returns",
    "Coupon and benefit funding factored into every decision",
    "Promotion measured on contribution, not gross revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Listing status — flagged, suppressed or removed lines",
    "Ratings, reviews and response-time monitoring",
    "Sales and returns reconciliation by line"
  ],
  [
    "Monitoring of COD refusals and returns, price wars on identical lines, and reviews mentioning quality versus price",
    "Search visibility and price-position tracking",
    "Stock accuracy checks ahead of events"
  ],
  [
    "Competitor and counterfeit listing watch with a response process",
    "Event and season calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ind-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on shelves in an electronics store",
    "title": "Electronics accessories"
  },
  {
    "img": "/images/ind-ind-food.webp",
    "alt": "Brown paper pouches of dry goods lined up on a shelf",
    "title": "Pantry & everyday essentials"
  },
  {
    "img": "/images/ecommerce-creative-content-kitchenary-product.webp",
    "alt": "Red kitchen utensils and cookware arranged on a tiled wall",
    "title": "Home & kitchen ranges"
  },
  {
    "img": "/images/ecommerce-creative-content-nutriblend-product.webp",
    "alt": "A white supplement jar tipped beside a small pile of powder",
    "title": "Health & personal care"
  },
  {
    "img": "/images/ind-cross-parcel.webp",
    "alt": "Hands holding a small cardboard parcel with a shipping label",
    "title": "Dispatch & packaging"
  },
  {
    "img": "/images/tvv-warehouse.webp",
    "alt": "A worker checking stock among stacked cardboard boxes in a warehouse",
    "title": "Stock & dispatch readiness"
  },
  {
    "img": "/images/daraz-tile-lifestyle.webp",
    "alt": "Two pump bottles styled beside a plant against a red wall",
    "title": "Lifestyle product styling"
  },
  {
    "img": "/images/daraz-tile-spec.webp",
    "alt": "A person reviewing product specifications on a desktop monitor",
    "title": "Specification content"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that proves exact specifications, honest MRP and discount framing, and dispatch dates that hold",
    "In-use and lifestyle shots for every hero line",
    "Detail close-ups answering specification doubts",
    "Size, scale and comparison graphics where shoppers hesitate"
  ],
  [
    "Event campaign creative for each major window",
    "Social-first crops for off-platform traffic",
    "Brand story content for the storefront",
    "Seasonal refreshes that keep the range looking current"
  ]
];

const journeyLabels = [
  "Search or browse",
  "Product page",
  "Basket & checkout",
  "Delivery & returns"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable sellers",
      "Fees and returns economics modelled",
      "Discounting planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Trust detail up front: exact specifications, honest MRP and discount framing, and dispatch dates that hold",
      "In-use examples proving real quality"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Responsive, helpful answers to questions",
      "Delivery and returns terms stated plainly",
      "Reviews answered, not ignored"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Ranges shoppers return for each season",
      "Bundles that complete the basket",
      "Quality that earns the second order"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Prepare",
  "List & launch",
  "Event window",
  "Peak trading",
  "Review & refine"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Marketplace Calendar",
    "items": [
      "Peaks planned ahead: Diwali and festive season, wedding season, summer essentials and back-to-school demand",
      "Ranges built around seasonal demand",
      "Stock and content deadlines set before demand, not during it"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Mechanics planned across festival sales, price-led promotions and category deal events",
      "Discount cadence by line, not blanket cuts",
      "Price monitoring across rival channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Off-platform traffic scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-range support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Event",
    "items": [
      "Contribution after fees, discounts and returns",
      "Ratings and returns from event cohorts",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Fit, assortment, listing quality, pricing and Indian seller registration, GST and dispatch readiness. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Shopper keyword research, category analysis, plus a contribution model after fees and returns."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month trading and campaign plan with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, imagery and operations before pushing promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Events and campaigns timed to demand, scaled into it."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, returns and visibility monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Launch profitably",
    "fit": "Unit economics, registration and dispatch readiness before the first order."
  },
  {
    "goal": "Fix lines that do not convert",
    "fit": "Specification, scale imagery and price framing rebuilt around buyer doubts."
  },
  {
    "goal": "Improve discovery",
    "fit": "Snapdeal SEO plus category and deal-page placement."
  },
  {
    "goal": "Reduce COD returns",
    "fit": "Clearer listings, confirmation discipline and returns analysis by pin code."
  },
  {
    "goal": "Win festive sales",
    "fit": "Stock depth, dispatch capacity and pricing planned for Diwali windows."
  },
  {
    "goal": "Grow regional demand",
    "fit": "Assortment and price bands tuned for tier-2 and tier-3 shoppers."
  },
  {
    "goal": "Build pack economics",
    "fit": "Bundles and multipacks that carry logistics cost profitably."
  },
  {
    "goal": "Expand across India",
    "fit": "Other Indian marketplaces planned alongside Snapdeal without price conflict."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-handshake",
    "title": "India-Focused Operation",
    "body": "Value shoppers buy clarity and price, and we present sellers accordingly."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Honest About Entry",
    "body": "We model COD, logistics and returns before launch, and say so if a line cannot profit."
  },
  {
    "icon": "fa-solid fa-calculator",
    "title": "Fee & Returns Maths",
    "body": "Commission, logistics and COD returns modelled per order before discounts are agreed."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch times, returns and buyer reviews monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Festive and wedding demand planned to the Indian calendar, not reacted to."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sales by category, region and price band drive assortment decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Contribution after commission, logistics and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Snapdeal alongside other Indian marketplaces, with price architecture kept in harmony."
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
    "name": "ValueKart Home",
    "sub": "Snapdeal — home & kitchen",
    "img": "/images/ind-ind-beauty.webp",
    "alt": "Beauty and home products arranged on wooden shelves in a store",
    "gallery": "ValueKart specification rebuild",
    "challenge": "Thin specifications produced returns that erased the margin on value lines.",
    "services": "Specification rebuild and pack strategy.",
    "strategy": "State capacity and material on every listing, photograph scale, and bundle slow lines into packs.",
    "result": "Returns fell and average order value rose on the same range.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Higher",
        "label": "Order value"
      },
      {
        "value": "Positive",
        "label": "Order contribution"
      }
    ]
  },
  {
    "name": "GlowNest Personal Care",
    "sub": "Snapdeal — personal care",
    "img": "/images/usa-ind-beauty.webp",
    "alt": "Pastel skincare jars and bottles arranged on shelves",
    "gallery": "GlowNest price-ladder rebuild",
    "challenge": "Single low-value items shipped alone, with COD refusals compounding losses.",
    "services": "Price ladder, bundles and COD discipline.",
    "strategy": "Build multipacks, set a profitable price ladder, and tighten order confirmation.",
    "result": "Promoted orders turned contribution-positive without losing volume.",
    "metrics": [
      {
        "value": "Positive",
        "label": "Basket contribution"
      },
      {
        "value": "Fewer",
        "label": "COD refusals"
      },
      {
        "value": "Steadier",
        "label": "Promo volume"
      }
    ]
  },
  {
    "name": "FestiveThreads",
    "sub": "Snapdeal — value fashion",
    "img": "/images/usa-ind-food.webp",
    "alt": "Paper pouches of dry goods arranged on a rustic wooden shelf",
    "gallery": "FestiveThreads Diwali plan",
    "challenge": "Festive demand met with shallow stock and late dispatch every year.",
    "services": "Festival planning and dispatch capacity.",
    "strategy": "Plan Diwali assortment and stock depth early, and roster dispatch for event weeks.",
    "result": "Festive sell-through arrived with ratings intact.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "On-time",
        "label": "Dispatch"
      },
      {
        "value": "Protected",
        "label": "Seller rating"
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
    <div className="sna-card-head">
      <span className="sna-tile sna-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sna-list-card">
      <div className="sna-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SnapdealSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sna-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-tags">Snapdeal Seller Management</Pill>
              <h1>Snapdeal Seller Management for Value Brands in India</h1>
              <p className="lead">Snapdeal is India's value-led online marketplace, serving price-conscious shoppers well beyond the metros across fashion, home, kitchen, electronics accessories and everyday essentials. Winning here is not about premium storytelling; it is about sharp pricing, clear specifications, dependable dispatch and surviving cash-on-delivery returns without losing margin. We help sellers build a Snapdeal operation that stays profitable at value price points.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sna-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Snapdeal audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sna-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-ind-fashion.webp"
                  alt="Rails of brightly coloured garments inside a clothing store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sna-hero-stats">
                {heroStats.map((s) => (
                  <div className="sna-hero-stat" key={s.label}>
                    <span className="sna-hero-stat-icon">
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
      <section className="section sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Snapdeal seller challenges we solve</h2>
            <p className="lead">Most sellers stall on economics: they price for the headline, forget COD returns and logistics, and list specifications so thinly that shoppers return products they never understood.</p>
          </div>
          <div className="sna-prob-grid">
            {problems.map((pr) => (
              <article className="sna-prob-card" key={pr.title}>
                <span className="sna-tile sna-tile-orange sna-tile-lg">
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
      <section className="section section-soft sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Snapdeal services</h2>
            <p className="lead">Eight services covering the whole Snapdeal operation. Because price points are tight, unit economics and specification clarity come before promotion.</p>
          </div>
          <div className="sna-services-grid">
            {services.map((sv) => (
              <article className="sna-service-card" key={sv.num}>
                <p className="sna-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sna-closing">Selling in India through other channels too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily work behind a Snapdeal store: dispatch discipline, stock accuracy, buyer questions and returns analysis.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sna-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Snapdeal.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is about clarity at speed — mobile shoppers comparing near-identical lines on specification and price.</p>
          </div>
          <div className="sna-ops-grid">
            {catalogCards.map((c) => (
              <article className="sna-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sna-closing">On the last few value catalogues we reviewed, capacity and material were missing from half the listings. Adding them is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Snapdeal search &amp; organic visibility</h2>
            <p className="lead">Discovery on Snapdeal mixes search, category browsing and deal pages. Keywords and price position decide most of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sna-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Snapdeal advertising &amp; paid growth</h2>
            <p className="lead">Promotion centres on festival sales, deal events and price-led offers. Spend is modelled after commission, logistics, COD and returns, not headline revenue.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sna-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Imagery has to answer specification questions at a glance. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="sna-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sna-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sna-bullets-card">
            <div className="sna-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sna-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sna-page sna-navy">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Snapdeal, price clarity and specification proof do much of the selling.</p>
          </div>
          <div className="sna-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sna-journey-item">
                <h4 className="sna-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sna-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sna-conv-grid">
            {conversionCards.map((c) => (
              <article className="sna-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sna-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sna-closing sna-closing-navy">A seller that only sells at the deepest discount has a specification and trust problem, not a pricing problem. Clear value beats a race to the bottom.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Dispatch times, COD returns and buyer reviews affect both conversion and seller standing.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Snapdeal calendar concentrates around Diwali and the festive season, wedding demand and summer essentials. Stock and pricing ready ahead of those moments decide a large share of the year.</p>
          </div>
          <div className="sna-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sna-timeline-item">
                <h4 className="sna-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sna-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sna-ops-grid">
            {campaignCards.map((c) => (
              <article className="sna-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sna-closing">Festive sales are won on stock depth, dispatch capacity and pricing prepared weeks ahead, not event-week discounting. Treating Diwali as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Snapdeal growth process</h2>
            <p className="lead">Six steps. Unit economics and dispatch readiness sit at the front, because nothing else can start until orders are profitable and shippable.</p>
          </div>
          <div className="sna-steps-grid">
            {steps.map((st) => (
              <article className="sna-step-card" key={st.num}>
                <p className="sna-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sna-closing">Promoting unprofitable lines harder is the most common wasted effort on this platform. The economics come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Snapdeal services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="sna-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sna-compare-row${i % 2 === 1 ? " sna-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Snapdeal</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="sna-why-grid">
            {whyUs.map((w) => (
              <article className="sna-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Snapdeal results &amp; case studies</h2>
            <p className="lead">Three sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="sna-case-grid">
            {cases.map((c) => (
              <article className="sna-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sna-case-sub">{c.sub}</p>
                <Image className="sna-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sna-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sna-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sna-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sna-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sna-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sna-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sna-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sna-case-btns">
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
      <section className="section sna-page">
        <div className="container">
          <div className="sna-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Snapdeal FAQs</h2>
            <p className="lead">Eight questions that come up in most Snapdeal conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sna-page final-cta-blue sna-cta">
        <div className="container">
          <h2>Find out what your brand could do on Snapdeal</h2>
          <p className="lead">Book a Snapdeal audit. We will review pricing, specification quality, dispatch and returns economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sna-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Snapdeal audit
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
