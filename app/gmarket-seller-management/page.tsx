import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Gmarket Seller Management Agency | South Korea Marketplace",
  description: "Gmarket seller management for South Korea: seller setup, Korean listings, ESM Plus operations, advertising, coupons, Smile Club promotions and local fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/gmarket-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/gmarket-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Gmarket Seller Management Agency | South Korea Marketplace",
    description: "Gmarket seller management for South Korea: seller setup, Korean listings, ESM Plus operations, advertising, coupons, Smile Club promotions and local fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gmarket Seller Management Agency | South Korea Marketplace",
    description: "Gmarket seller management for South Korea: seller setup, Korean listings, ESM Plus operations, advertising, coupons, Smile Club promotions and local fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign company sell on Gmarket?",
    "a": "It depends on your structure, and this is the first thing to establish. Selling domestically on Gmarket generally requires Korean business registration and the ability to handle Korean tax invoicing, local delivery and Korean-language customer service. Foreign brands typically enter through a Korean entity, a local distributor or partner, or cross-border routes where available for their category. We map which route applies to you before any listing work, because building a store you cannot legally or operationally run is wasted money."
  },
  {
    "q": "Do listings really need to be in Korean?",
    "a": "Yes. Gmarket buyers search, compare and ask questions in Korean, and product detail pages in Korea carry dense specification, sizing and usage information that buyers expect. Machine-translated listings read as foreign and untrustworthy, and they miss the search terms that drive visibility. We write and maintain Korean titles, detail pages and answers to buyer questions."
  },
  {
    "q": "How do Gmarket fees work?",
    "a": "Fees vary by category and seller arrangement, and advertising, coupon funding and delivery costs sit on top. Korean marketplaces also run frequent coupon and promotion mechanics where the funding split matters to margin. Rather than quote a headline rate, we build a contribution model for your category covering sale fees, advertising, coupons, delivery and returns."
  },
  {
    "q": "What is ESM Plus?",
    "a": "ESM Plus is the seller management system used for Gmarket and its sister marketplace Auction, where listings, orders, pricing, promotions and settlement are handled. It is a Korean-language operational environment, which is one reason foreign sellers struggle to run the channel casually. We operate it as part of day-to-day management."
  },
  {
    "q": "How important is delivery speed in Korea?",
    "a": "Very. Korean eCommerce has set high expectations for fast, tracked domestic delivery and easy returns, and delivery promise affects both conversion and seller evaluation. Cross-border shipping with long lead times is a hard sell in most categories, so local stock or a local fulfilment partner is usually part of a serious plan."
  },
  {
    "q": "Are there product regulations we need to worry about?",
    "a": "Often. Depending on category, Korea requires certifications and labelling — KC certification for many electrical and consumer products, and specific rules for cosmetics, food, health products and children's goods. Import and customs requirements apply on top. We flag the regulatory path for your category during the audit; selling first and checking later risks delisting and seized stock."
  },
  {
    "q": "Can you run Gmarket alongside Coupang or Naver?",
    "a": "Yes, and many brands do, because each Korean channel reaches shoppers differently. Catalog, pricing and promotion calendars benefit from being planned together, with each platform's mechanics respected. See our platforms page for the wider picture."
  },
  {
    "q": "Who owns the Gmarket seller account?",
    "a": "The registered seller does — which is why the entity and partner structure matters so much at setup. We work under agreed permissions, document listings and campaigns, and make sure ownership and settlement arrangements are clear before launch, not after."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-language",
    "value": "KR",
    "label": "Korean listings"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Local",
    "label": "Delivery modelled"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "+36%",
    "label": "Campaign revenue"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Managed",
    "label": "Seller grade"
  }
];

const heroChecks = [
  "Seller requirements checked first — Korean business registration, tax and category rules decide the route in",
  "Listings written in Korean for Korean search, not machine-translated from English",
  "Delivery, returns and customer service planned to Korean expectations before launch"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-building",
    "title": "No route to a seller account",
    "body": "Trying to open a store before establishing Korean business registration, tax and settlement arrangements."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Machine-translated listings",
    "body": "English copy run through a translator, missing Korean search terms and reading as untrustworthy."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Thin detail pages",
    "body": "Sparse specifications where Korean buyers expect dense product information, sizing and usage detail."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Cross-border delivery promises",
    "body": "Long international lead times competing against domestic sellers delivering in a day or two."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Certification discovered late",
    "body": "KC or category certification requirements found after stock has shipped, not before."
  },
  {
    "icon": "fa-solid fa-ticket",
    "title": "Coupon economics ignored",
    "body": "Joining promotions without modelling who funds the discount and what margin remains."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "No Korean customer service",
    "body": "Buyer questions and claims unanswered in Korean, damaging seller evaluation and conversion."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising without structure",
    "body": "Spending on placement before listings, price position and delivery promise can convert the click."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without a fee model",
    "body": "Prices set from home-market margins without category fees, coupons, delivery and returns in the maths."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock in the wrong country",
    "body": "Inventory held overseas while Korean demand, and stock-outs, happen in Korea."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as an afterthought",
    "body": "No local returns process, so every return becomes a dispute and a cost surprise."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person running a Korean marketplace alongside another job, in a language they may not read."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Gmarket Account Management",
    "href": "/ecommerce-management/",
    "body": "Seller setup route, ESM Plus operations, store settings and the weekly rhythm that keeps the account healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Listing Management",
    "body": "Korean listing creation, attributes, options and detail-page content maintained to local standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Gmarket SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Korean keyword research and listing optimization for Gmarket search and category browsing."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Gmarket Advertising Management",
    "href": "/ecommerce-ppc/",
    "body": "Paid placement structure, targeting and budgets paced around Korean promotion periods."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Promotion Management",
    "body": "Coupon, sale-event and seasonal promotion planning with funding modelled before participation."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Korean detail-page creative, specification graphics and campaign assets."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Detail-page quality, delivery promise, price presentation and seller trust."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Performance analysis, contribution modelling and expansion planning across Korean channels."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Korean keyword research from buyer search behaviour",
      "Competitor listing and price-position analysis in Korea",
      "Category, attribute and certification requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around Korean search terms",
      "Detail pages with full specifications and usage information",
      "Options and variations structured the Korean way",
      "Copy written in Korean, not machine-translated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Listing creation and quality management in ESM Plus",
      "Category placement and attribute completeness",
      "Image and detail-page compliance with platform guidelines",
      "Pricing and coupon configuration checked before events"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Search visibility by Korean keyword and product",
      "Conversion rate by product and traffic source",
      "Buyer question themes fed back into detail pages",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management in ESM Plus — users, settings and notifications",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing, coupon and competitor position monitoring"
  ],
  [
    "Korean-language buyer questions and claim handling",
    "Operational monitoring — paused, out-of-stock and restricted listings",
    "Inventory coordination including promotion-period stock planning"
  ],
  [
    "Delivery and returns workflow with local partners where needed",
    "Performance reporting on sales, ad spend, seller grade and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Korean search behaviour",
    "Title optimization within platform conventions",
    "Attribute and category completeness for filtered browsing"
  ],
  [
    "Detail-page depth as a conversion and trust factor",
    "Review volume and rating as visibility inputs",
    "Seller grade and service levels as ranking factors"
  ],
  [
    "Price position and delivery promise effects on placement",
    "Coupon and promotion participation effects on exposure",
    "Competitor visibility tracking by keyword and category"
  ]
];

const paidLists: string[][] = [
  [
    "Paid placement structure by product, margin and intent",
    "Korean keyword targeting matched to listing content",
    "Budget management by placement and competitive position"
  ],
  [
    "Budget pacing built around Korean sale and promotion periods",
    "Search-term and placement analysis reviewed weekly",
    "Campaign-window scaling rather than flat annual spend"
  ],
  [
    "Coupon funding and advertising modelled together",
    "New-product launch support where visibility is the constraint",
    "Advertising measured against contribution after all costs"
  ]
];

const healthLists: string[][] = [
  [
    "Seller grade and evaluation monitoring against thresholds",
    "Listing status — paused, restricted and quality-flagged items",
    "Dispatch and delivery performance against promise"
  ],
  [
    "Cancellation, claim and return tracking with cause analysis",
    "Inventory and availability monitoring, including promotion cover",
    "Pricing and coupon monitoring across competing sellers"
  ],
  [
    "Category certification and labelling compliance maintenance",
    "Korean tax, invoicing and regulatory awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-beauty.webp",
    "alt": "Shelves of blue and white skincare products in a bright store",
    "title": "Beauty detail pages"
  },
  {
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones and audio products displayed on wooden retail shelves",
    "title": "Electronics listings"
  },
  {
    "img": "/images/daraz-tile-spec.webp",
    "alt": "A designer reviewing product graphics on a desktop screen",
    "title": "Specification graphics"
  },
  {
    "img": "/images/daraz-tile-lifestyle.webp",
    "alt": "Bath products styled on a wooden stool against a deep red wall",
    "title": "Lifestyle images"
  },
  {
    "img": "/images/daraz-tile-scale.webp",
    "alt": "An assortment of colourful tape measures",
    "title": "Size & scale reference"
  },
  {
    "img": "/images/daraz-tile-voucher.webp",
    "alt": "Two people reviewing a design together on a desktop screen",
    "title": "Coupon & campaign creative"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "title": "Fashion presentation"
  },
  {
    "img": "/images/daraz-tile-video.webp",
    "alt": "A smartphone on a tripod set up to film outdoors",
    "title": "Product video"
  }
];

const creativeLists: string[][] = [
  [
    "Detail-page imagery meeting Gmarket guidelines",
    "Specification graphics answering the questions causing claims",
    "Korean versions of every graphic, written locally",
    "Lifestyle imagery establishing context and use case"
  ],
  [
    "Size and scale references, a leading cause of returns",
    "Promotion and coupon creative produced ahead of deadlines",
    "Seasonal campaign assets in Korean",
    "Short product video where the category supports it"
  ]
];

const journeyLabels = [
  "Visibility",
  "Detail page",
  "Order placed",
  "Delivered fast",
  "Review"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price competitiveness against Korean sellers",
      "Titles and attributes aligned to Korean buying intent",
      "Option and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Detail-page depth and specification clarity",
      "Image sequence and thumbnail legibility",
      "Delivery promise presentation"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Seller grade and review history",
      "Certification and labelling shown clearly",
      "Korean customer service responsiveness"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Domestic dispatch speed and tracking",
      "Local returns process that actually works",
      "Claim and return cause reduction"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Sale event",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Calendar",
    "items": [
      "Major sale periods and seasonal events planned ahead",
      "Category promotion participation assessed on margin",
      "Stock and cash-flow planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-ticket",
    "title": "Promotion Mechanics",
    "items": [
      "Coupon participation with funding split modelled",
      "Seller-funded discounts and bundle construction",
      "Price-competitiveness monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Advertising budget scaling for peak windows",
      "Campaign and category placement where available",
      "Detail-page and campaign asset refresh in Korean"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution analysis after discount, fees, delivery and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next event cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Seller route and requirements, category regulation, competitor position, listing quality, advertising and delivery economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Korean keyword research, competitor and price analysis, plus a contribution model with fees, coupons, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around the Korean promotion calendar, with named owners, target metrics and stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix the seller setup, Korean content and delivery promise before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Paid placement structured and paced to the calendar, scaled into promotion periods and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Seller grade, returns and contribution monitored weekly, then scaling — more SKUs, local stock, or additional Korean channels."
  }
];

const fitRows = [
  {
    "goal": "Launch on Gmarket",
    "fit": "Seller-route planning, account setup, Korean catalog creation and a launch plan."
  },
  {
    "goal": "Fix invisible listings",
    "fit": "Listing management — Korean titles, attributes and detail-page depth."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Gmarket SEO — Korean keyword research and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus advertising plus promotion participation, in that order."
  },
  {
    "goal": "Win promotion periods",
    "fit": "Campaign management — coupon planning, pricing, stock and assets."
  },
  {
    "goal": "Protect seller grade",
    "fit": "Operations work — dispatch discipline, Korean service and claim handling."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Advertising restructure — targeting, budgets and calendar-aware pacing."
  },
  {
    "goal": "Expand in Korea",
    "fit": "Multi-channel strategy across Gmarket, Auction and other Korean platforms on one plan."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplace-Focused Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Korean Content as Standard",
    "items": []
  },
  {
    "icon": "fa-solid fa-building",
    "title": "Seller Route Checked First",
    "items": []
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Delivery Modelled, Not Assumed",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Calendar Discipline",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Marketplace Capability",
    "items": []
  }
];

const whyUsBodies = [
  "Gmarket behaves differently from Western marketplaces, and we work to how it actually ranks and sells in Korea.",
  "Korean copy written for Korean buyers rather than translated, because that is how they search and decide.",
  "Entity, tax, certification and settlement requirements mapped before launch, not discovered after.",
  "Local stock versus cross-border decided on contribution maths and delivery expectations, product by product.",
  "Sale periods and coupon mechanics planned well ahead rather than reactively.",
  "Search terms, detail-page quality and product-level conversion drive decisions rather than category folklore.",
  "Contribution after sale fees, coupons, advertising, delivery and returns — less flattering, more useful.",
  "Gmarket alongside Auction, Coupang, Naver and your own store, on one catalog strategy."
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
    "name": "Seoul Glow",
    "sub": "Gmarket — K-beauty skincare",
    "img": "/images/bty-hero.webp",
    "alt": "Shelves of skincare tubes and bottles in a bright store",
    "challenge": "Listings translated from English with thin detail pages, sitting low in search despite a product Korean buyers wanted.",
    "services": "Catalog management, account management and Korean content.",
    "strategy": "Rebuild titles and detail pages around Korean search terms, complete attributes, then support with structured advertising.",
    "result": "Search visibility and conversion up across the core range, with campaign revenue up strongly at the next sale period.",
    "metrics": [
      {
        "value": "+36%",
        "label": "Campaign revenue"
      },
      {
        "value": "+22%",
        "label": "Conversion"
      },
      {
        "value": "Managed",
        "label": "Seller grade"
      }
    ],
    "gallery": "Seoul Glow detail pages"
  },
  {
    "name": "Han River Audio",
    "sub": "Gmarket — consumer electronics",
    "img": "/images/daraz-tile-store.webp",
    "alt": "A designer reviewing headphone product graphics on a monitor",
    "challenge": "Cross-border delivery times and unclear certification information suppressing conversion against domestic sellers.",
    "services": "Conversion optimization, listing management and operations.",
    "strategy": "Move best sellers to local stock, show KC certification clearly on detail pages, and tighten Korean buyer-question handling.",
    "result": "Delivery promise became competitive, claim rate fell, and margin per order improved on the same range.",
    "metrics": [
      {
        "value": "-19%",
        "label": "Claim rate"
      },
      {
        "value": "+15%",
        "label": "Margin/order"
      },
      {
        "value": "Local",
        "label": "Fulfilment"
      }
    ],
    "gallery": "Han River Audio listings"
  },
  {
    "name": "Atelier Nord",
    "sub": "Gmarket — fashion accessories",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "challenge": "Advertising running a flat budget all year, so promotion periods were under-funded and quiet weeks over-funded.",
    "services": "Advertising, campaign management and analytics.",
    "strategy": "Make the budget breathe with the Korean promotion calendar and restructure campaigns by margin band, coupons modelled in.",
    "result": "Advertising return up on similar annual spend, with most of it now deployed inside promotion windows.",
    "metrics": [
      {
        "value": "3.0x",
        "label": "Ads ROAS"
      },
      {
        "value": "58%",
        "label": "Spend in peaks"
      },
      {
        "value": "+26%",
        "label": "Ad revenue"
      }
    ],
    "gallery": "Atelier Nord campaign creative"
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
    <div className="gmk-card-head">
      <span className="gmk-tile gmk-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="gmk-list-card">
      <div className="gmk-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function GmarketSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero gmk-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Gmarket Seller Management</Pill>
              <h1>Gmarket Seller Management for Selling Into South Korea Properly</h1>
              <p className="lead">Gmarket is one of South Korea's major open marketplaces, and it is a Korean-language, Korean-operations channel — seller registration, listings, customer service and delivery expectations are all local. We manage setup, Korean content, advertising, promotions and operations so the channel works on Korean terms, not translated ones.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row gmk-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Gmarket audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="gmk-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/international-ecommerce-expansion-hero.webp" alt="Container port at sunset representing cross-border eCommerce trade into South Korea" width={1920} height={1280} priority />
              </div>
              <div className="gmk-hero-stats">
                {heroStats.map((s) => (
                  <div className="gmk-hero-stat" key={s.label}>
                    <span className="gmk-hero-stat-icon">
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
      <section className="section gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Gmarket seller challenges we solve</h2>
            <p className="lead">Gmarket rewards Korean-language listings, complete detail pages and fast domestic delivery. Most struggling sellers are stuck on setup, language or delivery before advertising is even relevant.</p>
          </div>
          <div className="gmk-prob-grid">
            {problems.map((p) => (
              <article className="gmk-prob-card" key={p.title}>
                <span className="gmk-tile gmk-tile-orange gmk-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do */}
      <section className="section section-soft gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Gmarket services</h2>
            <p className="lead">Eight services covering the whole store. On Gmarket, seller setup and Korean content gate everything else, so that is where the work starts.</p>
          </div>
          <div className="gmk-services-grid">
            {services.map((s) => (
              <article className="gmk-service-card" key={s.num}>
                <p className="gmk-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="gmk-closing">Selling on other Korean channels too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account & store management</h2>
            <p className="lead">The weekly operational work in ESM Plus. Korean service quality and delivery performance are the two things that most often hold a store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="gmk-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Gmarket.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings & catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks until the Korean content is complete and certification is in order.</p>
          </div>
          <div className="gmk-ops-grid">
            {catalogCards.map((c) => (
              <article className="gmk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="gmk-closing">On the last few Gmarket accounts we took on, a large share of listings were translated rather than written. Rewriting them is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Gmarket search & organic visibility</h2>
            <p className="lead">Gmarket search weighs relevance, detail-page quality, price competitiveness, delivery promise and seller grade. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="gmk-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Gmarket advertising & paid growth</h2>
            <p className="lead">Advertising budget should breathe with the Korean promotion calendar. A flat annual budget under-funds the events that matter.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="gmk-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content & marketplace creative</h2>
            <p className="lead">Korean by default, and detail-page heavy. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="gmk-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="gmk-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="gmk-bullets-card">
            <div className="gmk-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="gmk-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion */}
      <section className="section gmk-page gmk-navy">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion & marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Gmarket the delivery promise and detail-page depth do much of the selling.</p>
          </div>
          <div className="gmk-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="gmk-journey-item">
                <h4 className="gmk-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right gmk-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="gmk-conv-grid">
            {conversionCards.map((c) => (
              <article className="gmk-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list gmk-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="gmk-closing gmk-closing-navy">A slow delivery promise quietly caps conversion no matter how good the listing is. Fixing fulfilment is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations & seller performance</h2>
            <p className="lead">The monitoring layer. Seller grade and delivery performance affect placement and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, coupons & Korean peaks</h2>
            <p className="lead">The Korean retail calendar is concentrated around major sale and promotion periods, with coupon mechanics throughout. Planning starts months before each peak.</p>
          </div>
          <div className="gmk-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="gmk-timeline-item">
                <h4 className="gmk-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right gmk-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="gmk-ops-grid">
            {campaignCards.map((c) => (
              <article className="gmk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="gmk-closing">Promotion periods in Korea are won on stock, pricing and coupon preparation, not on last-minute discounts.</p>
        </div>
      </section>

      {/* 12. How It Works */}
      <section className="section section-soft gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Gmarket growth process</h2>
            <p className="lead">Six steps. Seller setup and Korean content sit at the front, because nothing else can start until the store can legally and operationally trade.</p>
          </div>
          <div className="gmk-steps-grid">
            {steps.map((s) => (
              <article className="gmk-step-card" key={s.num}>
                <p className="gmk-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="gmk-closing">Advertising listings with translated copy and slow delivery is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit */}
      <section className="section gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Gmarket services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="gmk-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`gmk-compare-row${i % 2 === 1 ? " gmk-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Gmarket</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="gmk-why-grid">
            {whyUs.map((w, i) => (
              <article className="gmk-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof */}
      <section className="section gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Gmarket results & case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="gmk-case-grid">
            {cases.map((c) => (
              <article className="gmk-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="gmk-case-sub">{c.sub}</p>
                <Image className="gmk-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="gmk-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="gmk-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="gmk-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="gmk-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="gmk-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="gmk-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="gmk-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row gmk-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section gmk-page">
        <div className="container">
          <div className="gmk-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Gmarket FAQs</h2>
            <p className="lead">Eight questions that come up in most Gmarket conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section gmk-page final-cta-blue gmk-cta">
        <div className="container">
          <h2>Find out what your Gmarket store is actually capable of</h2>
          <p className="lead">Book a Gmarket audit. We will review seller setup, Korean listing quality, advertising, promotion history and delivery economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row gmk-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Gmarket audit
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
