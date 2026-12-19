import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "SSG.com Seller Management Agency | Shinsegae & E-mart Korea Growth",
  description: "SSG.com seller management in Korea: Shinsegae department-store and E-mart grocery audiences, Korean vendor onboarding readiness, premium listing content, delivery promises and seasonal campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/ssg-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ssg-seller-management/",
    siteName: "Dazzle Commerce",
    title: "SSG.com Seller Management Agency | Shinsegae & E-mart Korea Growth",
    description: "SSG.com seller management in Korea: Shinsegae department-store and E-mart grocery audiences, Korean vendor onboarding readiness, premium listing content, delivery promises and seasonal campaigns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SSG.com Seller Management Agency | Shinsegae & E-mart Korea Growth",
    description: "SSG.com seller management in Korea: Shinsegae department-store and E-mart grocery audiences, Korean vendor onboarding readiness, premium listing content, delivery promises and seasonal campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on SSG.com?",
    "a": "No — SSG.com works with selected vendors by category, reflecting its department-store and grocery heritage. Acceptance sits with SSG.com. We assess category fit and Korean readiness honestly before you spend anything, and we never guarantee acceptance."
  },
  {
    "q": "Do we need a Korean entity to sell on SSG.com?",
    "a": "In practice, vendor arrangements generally require Korean business registration, local fulfilment and returns handling, and Korean-language operations. We map the entity or partner structure that fits before any application."
  },
  {
    "q": "What fees does SSG.com charge?",
    "a": "Commission and promotional costs generally vary by category and vendor agreement, with coupon funding and delivery economics on top. Exact terms are contractual, so we model contribution per basket from current terms before pricing decisions."
  },
  {
    "q": "Is SSG.com grocery or department store?",
    "a": "Both. Shinsegae Department Store and E-mart grocery sit in one integrated mall, so assortment and content need to speak to premium and weekly-basket shoppers without confusing either."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually trust detail: missing origin or specification, imagery below department-store standard, or delivery promises shoppers do not believe. Korean shoppers compare carefully before committing."
  },
  {
    "q": "How important is Korean-language content?",
    "a": "Essential. Titles, specifications, origin detail and review responses need to read naturally in Korean. Machine-translated listings are visible and quietly suppress conversion."
  },
  {
    "q": "Who owns the SSG.com store and listings?",
    "a": "You do, always. The vendor presence, reviews and sales history sit with you. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run SSG.com alongside other Korean channels?",
    "a": "Yes, provided assortment and pricing are planned so channels complement rather than undercut each other, especially around gift seasons. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-building",
    "value": "Shinsegae",
    "label": "Department-store reach"
  },
  {
    "icon": "fa-solid fa-basket-shopping",
    "value": "E-mart",
    "label": "Grocery audience"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Korean",
    "label": "Listing content"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Exact",
    "label": "Delivery promises"
  }
];

const heroChecks = [
  "Honest entry advice first: SSG.com vendor onboarding is selective and category-led, so fit and Korean operating readiness are assessed before any spend",
  "Korean-first product content — specifications, origin, sizing and usage detail written for department-store and grocery shoppers alike",
  "Delivery and stock discipline, because a missed promise on a grocery-led basket damages the whole brand, not one order"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Selective entry underestimated",
    "body": "Pitching without category fit, Korean operations or a fulfilment plan, then stalling at vendor review."
  },
  {
    "icon": "fa-solid fa-crown",
    "title": "Two audiences, one message",
    "body": "Department-store and grocery shoppers addressed with the same generic content."
  },
  {
    "icon": "fa-solid fa-book-open",
    "title": "Listings translated, not localised",
    "body": "Literal translations missing Korean product vocabulary and specification conventions."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Origin and spec detail missing",
    "body": "Shoppers cannot verify provenance, capacity or ingredients, so they buy a competitor."
  },
  {
    "icon": "fa-solid fa-images",
    "title": "Stock promises that break",
    "body": "Promoted lines selling out mid-event, dragging reviews and vendor standing down."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Fresh-food quality gaps",
    "body": "Cold-chain and shelf-life detail unstated, producing complaints on arrival."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Gift-season unpreparedness",
    "body": "No gift sets, packaging or stock depth ready for Lunar New Year or Chuseok."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Coupon economics ignored",
    "body": "Discounts stacked on commission and delivery cost until the basket loses money."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Imagery below department-store bar",
    "body": "Packshots beside competitors' styled, in-home and detail photography."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Reviews left unanswered",
    "body": "Korean questions about delivery, origin and usage answered late or in English."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Membership benefits overlooked",
    "body": "Loyalty and membership mechanics ignored in pricing and promotion planning."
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
    "title": "SSG.com Seller Management",
    "body": "Vendor-fit assessment, onboarding readiness and the weekly store rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Listing Management",
    "body": "Korean titles, specifications, origin and usage detail completed to platform standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "SSG.com SEO & Discovery",
    "body": "Keyword research for how Korean shoppers search by brand, product and occasion.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising & Promotions",
    "body": "Event, coupon and membership campaigns modelled on contribution after delivery cost.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Season Planning",
    "body": "Gift seasons, department-store sales and grocery peaks planned around Korean demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Creative & Content Direction",
    "body": "In-home, detail and gift-set photography direction that meets department-store standards.",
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
    "body": "Sales by category, event and basket role, plus expansion into adjacent Korean channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Korean department-store and grocery shoppers search behaviour",
      "Competitor and category saturation analysis",
      "Gap mapping across premium fashion and beauty, grocery and fresh food, home and living before listing"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product type and key attribute up front, in Korean",
      "Detail built on clear origin and specification detail, honest stock levels and delivery dates that hold",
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
    "Stock and availability upkeep across premium fashion and beauty, grocery and fresh food, home and living",
    "Title and attribute maintenance as search trends shift"
  ],
  [
    "Customer question coordination to platform response standards",
    "Watch on stock-outs on promoted lines, fresh-food quality complaints, and reviews mentioning delivery",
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
    "Keyword research from Korean department-store and grocery shoppers search behaviour",
    "Title optimization with brand, product, origin, capacity and usage terms Korean shoppers type up front",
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
    "Event readiness around seasonal department-store events, grocery promotions, coupons and membership benefits",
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
    "Monitoring of stock-outs on promoted lines, fresh-food quality complaints, and reviews mentioning delivery",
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
    "img": "/images/aus-ind-food.webp",
    "alt": "Rows of brown paper food pouches on wooden shelves",
    "title": "Grocery & pantry ranges"
  },
  {
    "img": "/images/aus-ind-beauty.webp",
    "alt": "Blue and white skincare bottles arranged on white shelves",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones and audio accessories displayed on wooden shelving",
    "title": "Electronics & appliances"
  },
  {
    "img": "/images/ecommerce-creative-content-harvest-table.webp",
    "alt": "Two plain cardboard gift boxes on a white surface",
    "title": "Gift sets & packaging"
  },
  {
    "img": "/images/international-ecommerce-expansion-area-warehouse.webp",
    "alt": "A worker in a high-visibility vest checking boxes in a warehouse aisle",
    "title": "Stock & fulfilment readiness"
  },
  {
    "img": "/images/aus-journey-delivery.webp",
    "alt": "A delivery driver handing a parcel to a customer at her door",
    "title": "Delivery promise imagery"
  },
  {
    "img": "/images/shopee-tile-promo.webp",
    "alt": "A laptop showing charts beside a mug on a desk",
    "title": "Promotion performance reviews"
  },
  {
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Skincare bottles and a reed diffuser styled on a tray",
    "title": "Lifestyle product styling"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that proves clear origin and specification detail, honest stock levels and delivery dates that hold",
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
      "Trust detail up front: clear origin and specification detail, honest stock levels and delivery dates that hold",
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
      "Peaks planned ahead: Lunar New Year and Chuseok gift seasons, department-store sale periods and summer fresh-food demand",
      "Ranges built around seasonal demand",
      "Stock and content deadlines set before demand, not during it"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Mechanics planned across seasonal department-store events, grocery promotions, coupons and membership benefits",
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
    "body": "Fit, assortment, listing quality, pricing and vendor review, category fit and Korean fulfilment readiness. You keep the document either way."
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
    "goal": "Get accepted and launch",
    "fit": "Vendor-fit assessment, assortment plan and Korean onboarding readiness."
  },
  {
    "goal": "Fix lines that do not convert",
    "fit": "Specification, origin detail and Korean copy rebuilt around shopper doubts."
  },
  {
    "goal": "Improve discovery",
    "fit": "SSG.com SEO plus category, storefront and event-page placement."
  },
  {
    "goal": "Win gift seasons",
    "fit": "Gift sets, packaging and stock depth planned for Lunar New Year and Chuseok."
  },
  {
    "goal": "Grow grocery baskets",
    "fit": "Basket-role assortment and promotion planning for weekly shoppers."
  },
  {
    "goal": "Protect delivery ratings",
    "fit": "Stock accuracy and promise management monitored weekly."
  },
  {
    "goal": "Launch a premium range",
    "fit": "Department-store-standard presentation for higher price points."
  },
  {
    "goal": "Expand across Korea",
    "fit": "Other Korean channels planned alongside SSG.com without price conflict."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-handshake",
    "title": "South Korea-Focused Operation",
    "body": "Department-store and grocery shoppers buy trust, and we present vendors accordingly."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Honest About Entry",
    "body": "Acceptance sits with SSG.com; we assess vendor fit and Korean readiness before you spend anything."
  },
  {
    "icon": "fa-solid fa-calculator",
    "title": "Fee & Returns Maths",
    "body": "Commission, coupon funding and delivery cost modelled per basket before promotions are agreed."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Stock accuracy, delivery performance and Korean reviews monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Gift seasons and department-store events planned to the Korean calendar, not reacted to."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sales by category, event and basket role drive assortment decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Contribution after commission, coupons and delivery — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "SSG.com alongside your own store and other Korean channels, kept in harmony."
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
    "name": "Hanok Pantry Co.",
    "sub": "SSG.com — grocery & pantry",
    "img": "/images/can-ind-food.webp",
    "alt": "Rows of pink and white food pouches on a table",
    "gallery": "Hanok Pantry listing rebuild",
    "challenge": "Good products with thin Korean specification detail and frequent promoted-line stock-outs.",
    "services": "Korean listing rebuild and stock planning.",
    "strategy": "Rewrite listings with origin and usage detail, and plan promotion stock depth ahead of events.",
    "result": "Conversion and repeat grocery orders improved on the same range.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "More",
        "label": "Repeat orders"
      },
      {
        "value": "Fewer",
        "label": "Stock-outs"
      }
    ]
  },
  {
    "name": "Pureline Beauty",
    "sub": "SSG.com — beauty",
    "img": "/images/can-ind-beauty.webp",
    "alt": "Blue and white beauty bottles lined up on shelves",
    "gallery": "Pureline department-store presentation",
    "challenge": "Premium pricing with packshot-only imagery that undersold the brand.",
    "services": "Creative direction and Korean content.",
    "strategy": "Reshoot in lifestyle settings, add routine-led Korean copy, and answer reviews in Korean.",
    "result": "Full-price sales steadied between department-store events.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Full-price sales"
      },
      {
        "value": "Higher",
        "label": "Review scores"
      },
      {
        "value": "Larger",
        "label": "Basket value"
      }
    ]
  },
  {
    "name": "Casa Living Korea",
    "sub": "SSG.com — home & living",
    "img": "/images/dub-ind-home.webp",
    "alt": "A modern living room with sofas and floor-to-ceiling windows",
    "gallery": "Casa Living gift-season range",
    "challenge": "No gift offer ready for Chuseok, so the season passed to competitors.",
    "services": "Gift-set development and campaign planning.",
    "strategy": "Build gift sets with packaging, plan stock depth, and merchandise ahead of the season.",
    "result": "Gift-season revenue arrived without deeper discounting.",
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
    <div className="ssg-card-head">
      <span className="ssg-tile ssg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ssg-list-card">
      <div className="ssg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SsgSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ssg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-basket-shopping">SSG.com Seller Management</Pill>
              <h1>SSG.com Seller Management for Brands Selling in Korea</h1>
              <p className="lead">SSG.com is the Shinsegae Group's integrated online mall in South Korea, bringing Shinsegae Department Store, E-mart grocery and affiliated retail brands into one account, one basket and one delivery promise. That mix — premium department-store shoppers beside weekly grocery buyers — rewards brands that present properly in Korean and keep stock and delivery promises exact. We help vendors prepare for SSG.com's standards and run the store once live.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ssg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an SSG.com audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ssg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/can-ind-home.webp"
                  alt="A bright living room with a sofa and large windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ssg-hero-stats">
                {heroStats.map((s) => (
                  <div className="ssg-hero-stat" key={s.label}>
                    <span className="ssg-hero-stat-icon">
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
      <section className="section ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>SSG.com seller challenges we solve</h2>
            <p className="lead">Most vendors stall on fit and follow-through: they pitch SSG.com like an open marketplace, localise listings poorly, and underestimate how exacting grocery and department-store shoppers are about stock and delivery.</p>
          </div>
          <div className="ssg-prob-grid">
            {problems.map((pr) => (
              <article className="ssg-prob-card" key={pr.title}>
                <span className="ssg-tile ssg-tile-orange ssg-tile-lg">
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
      <section className="section section-soft ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our SSG.com services</h2>
            <p className="lead">Eight services covering the whole SSG.com operation. Because entry is selective and trust is the currency, vendor readiness and Korean content come before promotion.</p>
          </div>
          <div className="ssg-services-grid">
            {services.map((sv) => (
              <article className="ssg-service-card" key={sv.num}>
                <p className="ssg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ssg-closing">Selling in South Korea through other channels too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily work behind an SSG.com store: stock accuracy, Korean customer questions, promotion upkeep and review care.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ssg-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to SSG.com.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is front-loaded — department-store shoppers judge presentation, and grocery shoppers judge specification and freshness detail.</p>
          </div>
          <div className="ssg-ops-grid">
            {catalogCards.map((c) => (
              <article className="ssg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ssg-closing">On the last few vendor catalogues we reviewed for Korea, origin and specification detail was missing from half the listings. Adding it is usually free conversion and fewer questions.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>SSG.com search &amp; organic visibility</h2>
            <p className="lead">Discovery on SSG.com mixes search, category browsing, department-store and grocery storefronts, and event pages. Keywords alone address only part of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ssg-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>SSG.com advertising &amp; paid growth</h2>
            <p className="lead">Promotion centres on department-store events, grocery promotions, coupons and membership benefits. Spend is modelled after commission, coupon funding and delivery cost, not headline revenue.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ssg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Imagery carries the department-store standard online. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ssg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ssg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ssg-bullets-card">
            <div className="ssg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ssg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ssg-page ssg-navy">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on SSG.com, trust detail and delivery confidence do much of the selling.</p>
          </div>
          <div className="ssg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ssg-journey-item">
                <h4 className="ssg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ssg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ssg-conv-grid">
            {conversionCards.map((c) => (
              <article className="ssg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ssg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ssg-closing ssg-closing-navy">A vendor that only sells during SSG.com promotions has a trust and presentation problem, not a pricing problem. Everyday credibility is worth more than deeper coupons.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Stock accuracy, delivery performance and Korean reviews affect both conversion and vendor standing.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The SSG.com calendar concentrates around Lunar New Year and Chuseok gifting, department-store sales and seasonal grocery demand. Assortment and stock ready ahead of those moments decide a large share of the year.</p>
          </div>
          <div className="ssg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ssg-timeline-item">
                <h4 className="ssg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ssg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ssg-ops-grid">
            {campaignCards.map((c) => (
              <article className="ssg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ssg-closing">Gift seasons are won on assortment, packaging and stock depth prepared weeks ahead, not event-week discounting. Treating Chuseok as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our SSG.com growth process</h2>
            <p className="lead">Six steps. Vendor-fit assessment and Korean readiness sit at the front, because nothing else can start until the brand is accepted and operable.</p>
          </div>
          <div className="ssg-steps-grid">
            {steps.map((st) => (
              <article className="ssg-step-card" key={st.num}>
                <p className="ssg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ssg-closing">Promoting a poorly localised catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>SSG.com services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="ssg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ssg-compare-row${i % 2 === 1 ? " ssg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for SSG.com</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ssg-why-grid">
            {whyUs.map((w) => (
              <article className="ssg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>SSG.com results &amp; case studies</h2>
            <p className="lead">Three vendors with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ssg-case-grid">
            {cases.map((c) => (
              <article className="ssg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ssg-case-sub">{c.sub}</p>
                <Image className="ssg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ssg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ssg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ssg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ssg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ssg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ssg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ssg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ssg-case-btns">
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
      <section className="section ssg-page">
        <div className="container">
          <div className="ssg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>SSG.com FAQs</h2>
            <p className="lead">Eight questions that come up in most SSG.com conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ssg-page final-cta-blue ssg-cta">
        <div className="container">
          <h2>Find out what your brand could do on SSG.com</h2>
          <p className="lead">Book an SSG.com audit. We will review vendor fit, assortment, Korean listing quality, delivery readiness and unit economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ssg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an SSG.com audit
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
