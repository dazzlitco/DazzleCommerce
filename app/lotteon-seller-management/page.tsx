import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "LotteON Seller Management Agency | Lotte Korea Marketplace Growth",
  description: "LotteON seller management in Korea: Lotte department-store, mart and homeshopping audiences plus open-market sellers, Korean listing content, L.POINT-aware promotions and seasonal campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/lotteon-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/lotteon-seller-management/",
    siteName: "Dazzle Commerce",
    title: "LotteON Seller Management Agency | Lotte Korea Marketplace Growth",
    description: "LotteON seller management in Korea: Lotte department-store, mart and homeshopping audiences plus open-market sellers, Korean listing content, L.POINT-aware promotions and seasonal campaigns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "LotteON Seller Management Agency | Lotte Korea Marketplace Growth",
    description: "LotteON seller management in Korea: Lotte department-store, mart and homeshopping audiences plus open-market sellers, Korean listing content, L.POINT-aware promotions and seasonal campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on LotteON?",
    "a": "It depends on the route. Lotte's department-store and mart channels are selective, while open-market selling has its own registration and standards. We assess which route fits your brand before you spend anything, and acceptance is never guaranteed."
  },
  {
    "q": "Do we need a Korean entity to sell on LotteON?",
    "a": "In practice, selling generally requires Korean business registration, local fulfilment and returns handling, and Korean-language operations. We map the entity or partner structure that fits before any application."
  },
  {
    "q": "What fees does LotteON charge?",
    "a": "Commission and promotional costs generally vary by category, route and seller agreement, with coupon funding, card benefits and delivery economics on top. We model contribution per order from current terms before pricing decisions."
  },
  {
    "q": "What is L.POINT and why does it matter?",
    "a": "L.POINT is Lotte's loyalty programme running across its retail businesses. Points and member benefits influence how Korean shoppers judge value on LotteON, so they belong in pricing and promotion maths, not as an afterthought."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually clarity: benefit terms shoppers cannot decode, missing specification detail, or imagery below Lotte retail standard. Korean shoppers compare the effective price carefully before committing."
  },
  {
    "q": "How important is Korean-language content?",
    "a": "Essential. Titles, specifications, benefit detail and review responses need to read naturally in Korean. Machine-translated listings are visible and quietly suppress conversion."
  },
  {
    "q": "Who owns the LotteON store and listings?",
    "a": "You do, always. The seller presence, reviews and sales history sit with you. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run LotteON alongside other Korean channels?",
    "a": "Yes, provided assortment and pricing are planned so channels complement rather than undercut each other, especially around gift seasons. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Lotte",
    "label": "Retail group reach"
  },
  {
    "icon": "fa-solid fa-basket-shopping",
    "value": "Mart + Dept",
    "label": "Mixed audiences"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Korean",
    "label": "Listing content"
  },
  {
    "icon": "fa-solid fa-gift",
    "value": "L.POINT",
    "label": "Loyalty-aware promos"
  }
];

const heroChecks = [
  "Honest entry advice first: department-store and mart routes are selective while open-market selling has its own standards, so the right route is assessed before any spend",
  "Korean-first listings — titles, specifications and size or capacity detail written for how Korean shoppers compare",
  "Promotion discipline around coupons, card benefits and L.POINT, modelled on contribution rather than headline revenue"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Wrong route chosen",
    "body": "Pitching department-store routes with an open-market offer, or the reverse, and stalling."
  },
  {
    "icon": "fa-solid fa-crown",
    "title": "Listings translated, not localised",
    "body": "Literal translations missing Korean product vocabulary and specification conventions."
  },
  {
    "icon": "fa-solid fa-book-open",
    "title": "Coupon stacking",
    "body": "Coupons, card discounts and points layered until the order loses money."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Benefit terms unclear",
    "body": "Shoppers cannot tell what they actually pay, so they abandon or complain."
  },
  {
    "icon": "fa-solid fa-images",
    "title": "Stock promises that break",
    "body": "Promoted lines selling out mid-event, dragging reviews and seller standing down."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Gift-season unpreparedness",
    "body": "No gift sets, packaging or stock depth ready for Lunar New Year or Chuseok."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Imagery below the bar",
    "body": "Packshots beside Lotte retail presentation and stronger open-market sellers."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Specification detail missing",
    "body": "Size, capacity, origin or compatibility unstated, producing questions and returns."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Reviews left unanswered",
    "body": "Korean questions about delivery and benefits answered late or in English."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "L.POINT ignored",
    "body": "Loyalty mechanics left out of pricing and promotion planning."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Category sprawl",
    "body": "Fashion, grocery and electronics added with one generic content standard."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No Korean operating base",
    "body": "No local entity, partner or returns route worked out before applying."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "LotteON Seller Management",
    "body": "Route selection, onboarding readiness and the weekly store rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Listing Management",
    "body": "Korean titles, specifications, sizing and benefit detail completed to platform standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "LotteON SEO & Discovery",
    "body": "Keyword research for how Korean shoppers search by brand, product and benefit.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising & Promotions",
    "body": "Sale-event, coupon and card-benefit campaigns modelled on contribution after delivery cost.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Season Planning",
    "body": "Gift seasons, Lotte sales and category peaks planned around Korean demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Creative & Content Direction",
    "body": "In-home, on-model and gift-set photography direction across premium and value ranges.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "body": "Bundle, gift-set and basket-building optimization that lifts order value.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sales by category, event and route, plus expansion into adjacent Korean channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Korean department-store, mart and open-market shoppers search behaviour",
      "Competitor and category saturation analysis",
      "Gap mapping across fashion and beauty, grocery, home living, electronics and kids before listing"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product type and key attribute up front, in Korean",
      "Detail built on clear specification and sizing detail, honest stock and delivery dates, and benefit terms stated plainly",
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
    "Stock and availability upkeep across fashion and beauty, grocery, home living, electronics and kids",
    "Title and attribute maintenance as search trends shift"
  ],
  [
    "Customer question coordination to platform response standards",
    "Watch on coupon stacking eroding margin, stock-outs on promoted lines, and reviews mentioning delivery or benefits",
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
    "Keyword research from Korean department-store, mart and open-market shoppers search behaviour",
    "Title optimization with brand, product, size, capacity and benefit terms Korean shoppers type up front",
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
    "Event readiness around Lotte sale events, coupons, card discounts and L.POINT benefits",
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
    "Monitoring of coupon stacking eroding margin, stock-outs on promoted lines, and reviews mentioning delivery or benefits",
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
    "img": "/images/dub-ind-beauty.webp",
    "alt": "White and blue skincare bottles arranged on shelves",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/dub-ind-food.webp",
    "alt": "Brown paper food pouches lined up against a green wall",
    "title": "Grocery & pantry ranges"
  },
  {
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Colourful headphones displayed on a slatted wooden wall",
    "title": "Electronics & appliances"
  },
  {
    "img": "/images/ind-ind-home.webp",
    "alt": "A calm living room with sofas, plants and large windows",
    "title": "Home & living ranges"
  },
  {
    "img": "/images/ecommerce-marketing-hero.webp",
    "alt": "A team reviewing campaign plans around a table in an office",
    "title": "Campaign planning sessions"
  },
  {
    "img": "/images/aliexpress-tile-store.webp",
    "alt": "A monitor showing an online store dashboard",
    "title": "Storefront management"
  },
  {
    "img": "/images/dub-commerce-delivery.webp",
    "alt": "A white delivery van parked on a residential street",
    "title": "Delivery operations"
  },
  {
    "img": "/images/lazada-tile-promo.webp",
    "alt": "Hands holding a printed performance report beside a laptop",
    "title": "Promotion performance reviews"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that proves clear specification and sizing detail, honest stock and delivery dates, and benefit terms stated plainly",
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
      "Trust detail up front: clear specification and sizing detail, honest stock and delivery dates, and benefit terms stated plainly",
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
      "Peaks planned ahead: Lunar New Year and Chuseok gift seasons, Lotte sale periods and seasonal category peaks",
      "Ranges built around seasonal demand",
      "Stock and content deadlines set before demand, not during it"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Mechanics planned across Lotte sale events, coupons, card discounts and L.POINT benefits",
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
    "body": "Fit, assortment, listing quality, pricing and route selection between Lotte retail and open-market selling, plus Korean readiness. You keep the document either way."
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
    "goal": "Choose the right route",
    "fit": "Lotte retail versus open-market selling assessed against your brand and category."
  },
  {
    "goal": "Fix lines that do not convert",
    "fit": "Specification, benefit detail and Korean copy rebuilt around shopper doubts."
  },
  {
    "goal": "Improve discovery",
    "fit": "LotteON SEO plus category, storefront and event-page placement."
  },
  {
    "goal": "Win gift seasons",
    "fit": "Gift sets, packaging and stock depth planned for Lunar New Year and Chuseok."
  },
  {
    "goal": "Stop coupon margin leaks",
    "fit": "Coupon, card and points economics modelled before promotions run."
  },
  {
    "goal": "Protect seller ratings",
    "fit": "Stock accuracy, delivery and Korean review care monitored weekly."
  },
  {
    "goal": "Launch a premium range",
    "fit": "Department-store-standard presentation for higher price points."
  },
  {
    "goal": "Expand across Korea",
    "fit": "Other Korean channels planned alongside LotteON without price conflict."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-handshake",
    "title": "South Korea-Focused Operation",
    "body": "Premium and value shoppers share one basket, and we present sellers for both."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Honest About Entry",
    "body": "Route acceptance sits with Lotte; we assess fit and Korean readiness before you spend anything."
  },
  {
    "icon": "fa-solid fa-calculator",
    "title": "Fee & Returns Maths",
    "body": "Commission, coupons, card benefits and points modelled per order before promotions are agreed."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Stock accuracy, delivery performance and Korean reviews monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Gift seasons and Lotte sale periods planned to the Korean calendar, not reacted to."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sales by category, event and route drive assortment decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Contribution after commission, coupons and delivery — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "LotteON alongside your own store and other Korean channels, kept in harmony."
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
    "name": "Maison Seoul Home",
    "sub": "LotteON — home & living",
    "img": "/images/uk-ind-home.webp",
    "alt": "A modern living room with a grey sofa and garden view",
    "gallery": "Maison Seoul gift range",
    "challenge": "Good home products with no gift offer, so Chuseok passed to competitors.",
    "services": "Gift-set development and Korean content.",
    "strategy": "Build gift sets with packaging, rewrite listings in Korean, and plan stock depth ahead of the season.",
    "result": "Gift-season orders arrived at fuller price with fewer last-minute cuts.",
    "metrics": [
      {
        "value": "New",
        "label": "Gift revenue"
      },
      {
        "value": "Higher",
        "label": "Order value"
      },
      {
        "value": "Fewer",
        "label": "Last-minute cuts"
      }
    ]
  },
  {
    "name": "Glowlab Korea",
    "sub": "LotteON — beauty",
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Skincare bottles and jars arranged on white bathroom shelves",
    "gallery": "Glowlab listing rebuild",
    "challenge": "Premium beauty pricing undermined by thin Korean detail and unanswered reviews.",
    "services": "Korean content, creative direction and review care.",
    "strategy": "Add routine-led Korean copy, reshoot hero lines, and answer Korean reviews weekly.",
    "result": "Conversion and review scores recovered between sale events.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Recovered",
        "label": "Review scores"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "DailyMart Pantry",
    "sub": "LotteON — grocery",
    "img": "/images/uk-ind-food.webp",
    "alt": "Pouches of dried fruit and nuts arranged on a wooden surface",
    "gallery": "DailyMart promotion discipline",
    "challenge": "Coupon stacking on grocery lines erased margin on every promoted basket.",
    "services": "Promotion economics and stock planning.",
    "strategy": "Model coupon, card and points costs per basket and cap discount depth by line.",
    "result": "Promoted baskets turned contribution-positive without losing volume.",
    "metrics": [
      {
        "value": "Positive",
        "label": "Basket contribution"
      },
      {
        "value": "Steadier",
        "label": "Promo volume"
      },
      {
        "value": "Fewer",
        "label": "Stock-outs"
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
    <div className="ltn-card-head">
      <span className="ltn-tile ltn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ltn-list-card">
      <div className="ltn-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LotteonSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ltn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">LotteON Seller Management</Pill>
              <h1>LotteON Seller Management for Brands Selling in Korea</h1>
              <p className="lead">LotteON is Lotte Shopping's integrated online mall in South Korea, uniting Lotte Department Store, Lotte Mart, Lotte Homeshopping and open-market sellers in one storefront, with L.POINT loyalty running through it. That breadth — premium, grocery, home and value shoppers in one basket — rewards sellers who localise properly in Korean and plan promotions around Lotte's retail calendar. We help brands and sellers prepare for LotteON and run the store once live.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ltn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a LotteON audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ltn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-fashion.webp"
                  alt="Colourful garments on rails inside a clothing store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ltn-hero-stats">
                {heroStats.map((s) => (
                  <div className="ltn-hero-stat" key={s.label}>
                    <span className="ltn-hero-stat-icon">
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
      <section className="section ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>LotteON seller challenges we solve</h2>
            <p className="lead">Most sellers stall on route and readiness: they pitch LotteON without deciding between Lotte's own retail channels and open-market selling, localise listings poorly, and stack coupons until margin disappears.</p>
          </div>
          <div className="ltn-prob-grid">
            {problems.map((pr) => (
              <article className="ltn-prob-card" key={pr.title}>
                <span className="ltn-tile ltn-tile-orange ltn-tile-lg">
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
      <section className="section section-soft ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our LotteON services</h2>
            <p className="lead">Eight services covering the whole LotteON operation. Because LotteON mixes selective retail routes with open-market selling, route choice and Korean content come before promotion.</p>
          </div>
          <div className="ltn-services-grid">
            {services.map((sv) => (
              <article className="ltn-service-card" key={sv.num}>
                <p className="ltn-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ltn-closing">Selling in South Korea through other channels too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily work behind a LotteON store: stock accuracy, Korean customer questions, coupon upkeep and review care.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ltn-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to LotteON.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is front-loaded — department-store shoppers judge presentation, mart shoppers judge value and specification, and both judge Korean detail.</p>
          </div>
          <div className="ltn-ops-grid">
            {catalogCards.map((c) => (
              <article className="ltn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ltn-closing">On the last few seller catalogues we reviewed for Korea, benefit and specification detail was missing from half the listings. Adding it is usually free conversion and fewer questions.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>LotteON search &amp; organic visibility</h2>
            <p className="lead">Discovery on LotteON mixes search, category browsing, Lotte retail storefronts and event pages. Keywords alone address only part of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ltn-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>LotteON advertising &amp; paid growth</h2>
            <p className="lead">Promotion centres on Lotte sale events, coupons, card discounts and L.POINT benefits. Spend is modelled after commission, coupon funding and delivery cost, not headline revenue.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ltn-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Imagery has to work for premium and value shoppers at once. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ltn-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ltn-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ltn-bullets-card">
            <div className="ltn-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ltn-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ltn-page ltn-navy">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on LotteON, benefit clarity and trust detail do much of the selling.</p>
          </div>
          <div className="ltn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ltn-journey-item">
                <h4 className="ltn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ltn-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ltn-conv-grid">
            {conversionCards.map((c) => (
              <article className="ltn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ltn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ltn-closing ltn-closing-navy">A seller that only sells during LotteON sale events has a presentation and benefit-clarity problem, not a pricing problem. Everyday credibility is worth more than deeper coupons.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Stock accuracy, delivery performance, benefit terms and Korean reviews affect both conversion and seller standing.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The LotteON calendar concentrates around Lunar New Year and Chuseok gifting, Lotte sale periods and category seasons. Assortment and stock ready ahead of those moments decide a large share of the year.</p>
          </div>
          <div className="ltn-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ltn-timeline-item">
                <h4 className="ltn-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ltn-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ltn-ops-grid">
            {campaignCards.map((c) => (
              <article className="ltn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ltn-closing">Gift seasons are won on assortment, packaging and stock depth prepared weeks ahead, not event-week discounting. Treating Chuseok as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our LotteON growth process</h2>
            <p className="lead">Six steps. Route selection and Korean readiness sit at the front, because nothing else can start until the selling route is right and operable.</p>
          </div>
          <div className="ltn-steps-grid">
            {steps.map((st) => (
              <article className="ltn-step-card" key={st.num}>
                <p className="ltn-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ltn-closing">Promoting a poorly localised catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>LotteON services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="ltn-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ltn-compare-row${i % 2 === 1 ? " ltn-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for LotteON</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ltn-why-grid">
            {whyUs.map((w) => (
              <article className="ltn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>LotteON results &amp; case studies</h2>
            <p className="lead">Three sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ltn-case-grid">
            {cases.map((c) => (
              <article className="ltn-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ltn-case-sub">{c.sub}</p>
                <Image className="ltn-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ltn-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ltn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ltn-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ltn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ltn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ltn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ltn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ltn-case-btns">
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
      <section className="section ltn-page">
        <div className="container">
          <div className="ltn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>LotteON FAQs</h2>
            <p className="lead">Eight questions that come up in most LotteON conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ltn-page final-cta-blue ltn-cta">
        <div className="container">
          <h2>Find out what your brand could do on LotteON</h2>
          <p className="lead">Book a LotteON audit. We will review route fit, assortment, Korean listing quality, promotion economics and delivery readiness, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ltn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a LotteON audit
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
