import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Yahoo Shopping Japan Seller Management Agency | Japan Growth",
  description: "Yahoo Shopping Japan store management for brands entering Japan: LY Corporation store setup, Japanese listings, PayPay campaigns, advertising and local operations.",
  alternates: { canonical: "https://dazzlecommerce.com/yahoo-shopping-japan-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/yahoo-shopping-japan-management/",
    siteName: "Dazzle Commerce",
    title: "Yahoo Shopping Japan Seller Management Agency | Japan Growth",
    description: "Yahoo Shopping Japan store management for brands entering Japan: LY Corporation store setup, Japanese listings, PayPay campaigns, advertising and local operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yahoo Shopping Japan Seller Management Agency | Japan Growth",
    description: "Yahoo Shopping Japan store management for brands entering Japan: LY Corporation store setup, Japanese listings, PayPay campaigns, advertising and local operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign brand open a Yahoo Shopping Japan store?",
    "a": "Yahoo Shopping Japan (Yahoo!ショッピング) is operated by LY Corporation and is a store-based mall: each seller runs its own shop inside it. Opening and operating a store generally requires a Japanese business presence or a local agency/partner route, Japanese-language operations and yen settlement. We assess the realistic route for your category before promising a launch date."
  },
  {
    "q": "How do Yahoo Shopping Japan fees work?",
    "a": "Costs generally combine store plan fees, sales-related charges and optional advertising and campaign participation, including PayPay point campaign funding. Structures change, so we model net margin per product — fees, point funding, coupons, shipping and ads included — before any campaign is planned."
  },
  {
    "q": "How is Yahoo Shopping Japan different from Rakuten and Amazon Japan?",
    "a": "Amazon Japan is catalogue-led, Rakuten is a store mall with strong loyalty points, and Yahoo Shopping Japan sits in the LY ecosystem alongside PayPay, so point campaigns and LINE/Yahoo traffic matter. Store design, search quality and campaign timing decide visibility more than warehouse placement."
  },
  {
    "q": "Do we need Japanese-language listings and support?",
    "a": "Yes, in practice. Shoppers search in Japanese, read detailed product pages and expect polite, precise answers in Japanese. Machine translation reads as foreign and converts poorly. We write titles, specifications and store pages natively, including sizing, ingredients and usage detail Japanese buyers check."
  },
  {
    "q": "What is the PayPay connection?",
    "a": "PayPay is Japan's widely used QR payment service within the LY group, and PayPay points are a major promotional currency on Yahoo Shopping Japan. Campaign days that multiply points drive real traffic spikes — if your margin model funds them deliberately rather than by surprise."
  },
  {
    "q": "Who handles shipping and returns in Japan?",
    "a": "You or your local fulfilment partner do. Japanese shoppers expect fast, well-packed domestic delivery and clear returns handling, so most serious sellers hold stock in Japan or work with a local 3PL. We plan dispatch, tracking and returns so store ratings stay protected."
  },
  {
    "q": "Who owns the store and customer data?",
    "a": "You do, always, within the structure you trade through. The store, reviews and sales history sit with your business. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Yahoo Shopping Japan alongside Rakuten and Amazon Japan?",
    "a": "Yes, and most Japan plans should. One Japanese catalogue, one stock pool and channel-specific campaign calendars keep the three from undercutting each other. See our Rakuten and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-magnifying-glass-chart",
    "value": "+34%",
    "label": "Search visibility"
  },
  {
    "icon": "fa-solid fa-coins",
    "value": "2.3x",
    "label": "Campaign-day sales"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "+25%",
    "label": "Conversion rate"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "+41%",
    "label": "Store reviews"
  }
];

const heroChecks = [
  "Honest route first: Yahoo Shopping Japan is run by LY Corporation and trades in Japanese — we map the local entity, agency or cross-border route before any store build",
  "Japanese-language store, listings and customer care built for how Japanese shoppers search, compare and ask questions",
  "PayPay point campaigns, coupons and advertising modelled on net margin after store fees, so a busy campaign day is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-passport",
    "title": "No local trading route",
    "body": "Trying to open a store without a Japanese entity, agency partner or settlement plan, then stalling at review."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Machine-translated store",
    "body": "Listings translated word for word, missing the Japanese keywords and detail shoppers expect."
  },
  {
    "icon": "fa-solid fa-coins",
    "title": "Point campaigns unfunded",
    "body": "PayPay point multipliers joined without a margin model, turning traffic spikes into losses."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in mall search",
    "body": "Titles and attributes incomplete, so products never surface for the searches that matter."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Storefront left bare",
    "body": "No store design, categories or seasonal pages, so the shop reads as temporary."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Slow domestic delivery",
    "body": "Cross-border shipping judged against Japanese domestic expectations, ratings slipping fast."
  },
  {
    "icon": "fa-solid fa-ticket",
    "title": "Coupons stacked blindly",
    "body": "Coupons, points and sale prices layered without anyone owning the total discount."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Unanswered Japanese enquiries",
    "body": "Product questions in Japanese left waiting while conversion quietly leaks away."
  },
  {
    "icon": "fa-solid fa-barcode",
    "title": "JAN codes missing",
    "body": "Products listed without the JAN/barcode data Japanese comparison shopping relies on."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Ad spend unmeasured",
    "body": "Mall advertising running with no view of which keywords return profitable orders."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Campaign days missed",
    "body": "Point-multiplier days and seasonal sales skipped because the calendar was built for another market."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Store rating drifting",
    "body": "Dispatch delays and poor packaging slowly pulling the store rating — and repeat custom — down."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Yahoo Shopping Store Management",
    "body": "Store operations, campaign calendar and the weekly rhythm that keeps a Japanese mall store competitive.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Japanese titles, specifications, JAN data and product pages completed properly before launch."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Mall SEO & Discovery",
    "body": "Keyword research for how Japanese shoppers search brand, category and benefit in the mall.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising & Campaign Management",
    "body": "Mall advertising, coupons and PayPay point campaigns where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Event Management",
    "body": "Point-multiplier days, seasonal sales and Japanese gifting peaks planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Product pages, store design and banners in the detailed, reassuring style Japanese shoppers trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "body": "Price, points and product-page work that turns mall search traffic into orders.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Japan Strategy",
    "body": "Category, keyword and campaign reporting, plus multi-channel Japan planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Japanese keyword research from shopper search behaviour",
      "Competitor store and price analysis by category",
      "Category, labelling and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and benefit clear in Japanese",
      "Specifications, sizing and ingredients in full",
      "JAN/barcode and attribute data completed",
      "Copy written for shoppers comparing carefully"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Store Structure",
    "items": [
      "Store categories organised by shopper intent",
      "Set and bundle options built for basket size",
      "Thumbnail and product-page standards",
      "Seasonal and gift pages refreshed for events"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Search position tracking by core keyword",
      "Price and point-campaign testing by category",
      "Review themes fed back into product pages",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Store management — listings, pricing and campaign calendar",
    "Japanese customer enquiries and review management",
    "Store rating, dispatch and returns monitoring"
  ],
  [
    "Coupon and point-campaign setup and maintenance",
    "Inventory coordination with local fulfilment partners",
    "Competitor price and campaign monitoring"
  ],
  [
    "Advertising maintenance and keyword management",
    "Performance reporting on sales, margin and visibility",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Japanese keyword research from shopper search behaviour",
    "Title optimization with brand and category up front",
    "Attribute and JAN completeness, which feeds comparison"
  ],
  [
    "Sales velocity and review volume as ranking inputs",
    "Campaign participation lifting store visibility",
    "Store follow and repeat-buyer building"
  ],
  [
    "Price position against comparable Japanese listings",
    "Thumbnail quality as a click-through factor",
    "Competitor store tracking by category"
  ]
];

const paidLists: string[][] = [
  [
    "Mall advertising structure by keyword intent",
    "Coupon design that lifts basket size without killing margin",
    "Point-campaign participation planned by category"
  ],
  [
    "Campaign timing built around point-multiplier days",
    "Search-term and placement analysis reviewed weekly",
    "Launch support separated from evergreen store activity"
  ],
  [
    "Point funding modelled against store fees",
    "Channel-level budget split across Yahoo, Rakuten and Amazon Japan",
    "Promotion measured against net margin, not headline sales"
  ]
];

const healthLists: string[][] = [
  [
    "Store rating, reviews and enquiry monitoring",
    "Listing status — blocked, flagged or non-compliant items",
    "Dispatch time and tracking-upload performance"
  ],
  [
    "Return tracking with cause analysis",
    "Inventory age and sell-through monitoring",
    "Pricing monitoring across Japanese competitors"
  ],
  [
    "Labelling and policy compliance maintenance",
    "Campaign calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "A handcrafted product shown in a warm lifestyle setting",
    "title": "Lifestyle product imagery"
  },
  {
    "img": "/images/noon-tile-storefront.webp",
    "alt": "A storefront display arranged to welcome shoppers",
    "title": "Storefront design"
  },
  {
    "img": "/images/walmart-tile-brandpage.webp",
    "alt": "A branded store page layout with featured products",
    "title": "Brand store pages"
  },
  {
    "img": "/images/ebay-tile-detail.webp",
    "alt": "A close-up detail photograph of a product",
    "title": "Specification close-ups"
  },
  {
    "img": "/images/daraz-tile-banner.webp",
    "alt": "A promotional banner designed for a sale event",
    "title": "Campaign banners"
  },
  {
    "img": "/images/shopee-tile-decoration.webp",
    "alt": "A decorated online shop front with seasonal styling",
    "title": "Seasonal store decoration"
  },
  {
    "img": "/images/lazada-tile-decoration.webp",
    "alt": "An online store decorated for a promotional event",
    "title": "Event store pages"
  },
  {
    "img": "/images/jumia-tile-lifestyle.webp",
    "alt": "A product in everyday use in a bright lifestyle scene",
    "title": "In-use photography"
  }
];

const creativeLists: string[][] = [
  [
    "Thumbnails that read clearly at search-result size",
    "Product pages answering specification and sizing questions",
    "Comparison and benefit graphics Japanese shoppers scan for",
    "Origin, authenticity and warranty clarity where relevant"
  ],
  [
    "Colour-accurate imagery under consistent lighting",
    "Campaign and seasonal banner creative in Japanese",
    "Storefront and gift-page presentation maintained",
    "Short product clips for product pages and campaigns"
  ]
];

const journeyLabels = [
  "Mall search",
  "Product page",
  "Points / coupon",
  "Repeat buyer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Japanese listings",
      "Point and coupon framing at the point of decision",
      "Set options that raise basket size"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Product pages that answer before enquiries are needed",
      "Specification and sizing clarity",
      "Review highlights surfaced in content"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Store rating and review quality",
      "Origin and warranty clarity",
      "Fast domestic dispatch promises kept"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Store followers notified of campaigns",
      "Repeat-buyer coupons with margin guardrails",
      "Assortment matched to Japanese seasonal demand"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Stock in Japan",
  "Store ready",
  "Campaign warm-up",
  "Point peak",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Japanese Calendar",
    "items": [
      "New Year, Golden Week and seasonal sales planned ahead",
      "Point-multiplier days built into the trading rhythm",
      "Stock and staffing planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Coupon construction with modelled margin",
      "Point funding and sale-price design",
      "Price monitoring across Japanese channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Advertising intensity scaled for campaign windows",
      "Thumbnail and banner refresh in Japanese",
      "New-product support inside campaign traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Net margin after fees and point funding",
      "Repeat-purchase quality from campaign buyers",
      "Learnings fed into the next campaign cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Trading route, store quality, Japanese content, pricing, fulfilment and store rating. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Japanese keyword research, competitor analysis, plus a margin model with fees and point funding in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Japanese retail and campaign calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, product pages and store design before pushing traffic."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns, coupons and advertising timed to point peaks, scaled into seasonal events."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Rating, dispatch and sell-through monitored weekly, then scaling — more categories or adjacent Japanese channels."
  }
];

const fitRows = [
  {
    "goal": "Enter Japan on Yahoo Shopping",
    "fit": "Trading-route readiness — entity or agency structure, settlement, compliance and fulfilment plan."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Japanese listing and product-page rebuild, specifications and pricing."
  },
  {
    "goal": "Improve mall search visibility",
    "fit": "Mall SEO plus thumbnails, attributes and sales velocity."
  },
  {
    "goal": "Win campaign days",
    "fit": "Catalogue readiness plus coupon and point-campaign planning, in that order."
  },
  {
    "goal": "Grow repeat buyers",
    "fit": "Store-follower strategy, coupons and seasonal assortment."
  },
  {
    "goal": "Protect store rating",
    "fit": "Dispatch discipline, Japanese enquiries and returns management."
  },
  {
    "goal": "Clear stale inventory",
    "fit": "Repricing, bundling and campaign placement for aged stock."
  },
  {
    "goal": "Expand across Japan",
    "fit": "Multi-channel strategy across Yahoo Shopping, Rakuten and Amazon Japan on one catalogue."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-language",
    "title": "Japanese-Native Content",
    "body": "Store and listings written for Japanese shoppers, not translated at them."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Route",
    "body": "Local entity or agency requirements come first; we map them before you spend on a store build."
  },
  {
    "icon": "fa-solid fa-coins",
    "title": "PayPay Campaign Fluency",
    "body": "Point campaigns treated as margin decisions, not traffic reflexes."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Store Rating",
    "body": "Enquiries, returns and dispatch monitored weekly, because rating gates repeat custom."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign Calendar Discipline",
    "body": "Point-multiplier days and seasonal peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Keyword position, sell-through and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees and point funding — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Yahoo Shopping alongside Rakuten and Amazon Japan, with inventory kept in harmony."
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
    "name": "Kyoto Home Goods",
    "sub": "Yahoo Shopping Japan — homeware",
    "img": "/images/can-ind-home.webp",
    "alt": "Homeware arranged in a bright living space",
    "gallery": "Kyoto Home store rebuild",
    "challenge": "Good range, bare store: translated listings, no store design and campaign days missed.",
    "services": "Store rebuild, SEO and campaigns.",
    "strategy": "Native Japanese product pages, seasonal store pages and a funded point-campaign calendar.",
    "result": "Search visibility and conversion up across core lines, with rating held through peak.",
    "metrics": [
      {
        "value": "+34%",
        "label": "Search visibility"
      },
      {
        "value": "+25%",
        "label": "Conversion"
      },
      {
        "value": "2.3x",
        "label": "Campaign-day sales"
      }
    ]
  },
  {
    "name": "Sakura Beauty JP",
    "sub": "Yahoo Shopping Japan — beauty",
    "img": "/images/aus-ind-beauty.webp",
    "alt": "Beauty products arranged on a display",
    "gallery": "Sakura Beauty campaign edit",
    "challenge": "Point campaigns joined blindly, so traffic spikes produced thin or negative margin.",
    "services": "Catalogue, advertising and margin modelling.",
    "strategy": "Rebuild titles around Japanese search terms and fund points only where margin allows.",
    "result": "Campaign sales ahead of plan with margin per order protected.",
    "metrics": [
      {
        "value": "+41%",
        "label": "Store reviews"
      },
      {
        "value": "-16%",
        "label": "Ad cost/sale"
      },
      {
        "value": "+29%",
        "label": "Campaign margin"
      }
    ]
  },
  {
    "name": "Hokkaido Pantry",
    "sub": "Yahoo Shopping Japan — food gifts",
    "img": "/images/dub-ind-food.webp",
    "alt": "Packaged food products arranged for gifting",
    "gallery": "Hokkaido Pantry gift pages",
    "challenge": "Gift seasons missed because set options and gift pages were never ready in time.",
    "services": "Store operations, creative and analytics.",
    "strategy": "Gift-set restructuring, seasonal pages planned a season out, and repeat-buyer coupons.",
    "result": "Gift-season sell-through up and repeat buyers growing on the same range.",
    "metrics": [
      {
        "value": "+37%",
        "label": "Gift-season sales"
      },
      {
        "value": "+19%",
        "label": "Basket size"
      },
      {
        "value": "+31%",
        "label": "Repeat buyers"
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
    <div className="yhj-card-head">
      <span className="yhj-tile yhj-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="yhj-list-card">
      <div className="yhj-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function YahooShoppingJapanPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero yhj-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Yahoo Shopping Japan Management</Pill>
              <h1>Yahoo Shopping Japan Management for Brands</h1>
              <p className="lead">Yahoo Shopping Japan (Yahoo!ショッピング), run by LY Corporation, is a store-based mall inside the PayPay and LINE ecosystem: your shop, your listings, and campaign days that move serious traffic. Japanese shoppers compare carefully and expect flawless service. We run the store like a local business, with that search-and-campaign engine worked deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row yhj-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Yahoo Shopping Japan audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="yhj-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/daraz-tile-store.webp"
                  alt="A welcoming online storefront display arranged for shoppers"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="yhj-hero-stats">
                {heroStats.map((s) => (
                  <div className="yhj-hero-stat" key={s.label}>
                    <span className="yhj-hero-stat-icon">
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
      <section className="section yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Yahoo Shopping Japan seller challenges we solve</h2>
            <p className="lead">Yahoo Shopping Japan rewards native Japanese content, funded point campaigns and fast dispatch. Most stalled foreign sellers have a route or localisation problem long before price is the issue.</p>
          </div>
          <div className="yhj-prob-grid">
            {problems.map((pr) => (
              <article className="yhj-prob-card" key={pr.title}>
                <span className="yhj-tile yhj-tile-orange yhj-tile-lg">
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
      <section className="section section-soft yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Yahoo Shopping Japan services</h2>
            <p className="lead">Eight services covering the whole Japanese store operation. On Yahoo Shopping Japan, the trading route and Japanese catalogue gate everything else, so that is where the work starts.</p>
          </div>
          <div className="yhj-services-grid">
            {services.map((sv) => (
              <article className="yhj-service-card" key={sv.num}>
                <p className="yhj-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="yhj-closing">Selling across Japan too? See <Link href="/rakuten-seller-management/">Rakuten</Link>, <Link href="/mercari-seller-management/">Mercari</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Store account &amp; mall management</h2>
            <p className="lead">The daily operational work. Japanese enquiry speed and dispatch discipline are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="yhj-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Yahoo Shopping Japan.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a Japanese listing sells on its title keywords, specifications and product page.</p>
          </div>
          <div className="yhj-ops-grid">
            {catalogCards.map((c) => (
              <article className="yhj-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="yhj-closing">On the last few Japan entrants we took on, most listings were translations. Native Japanese product pages are usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Yahoo Shopping search &amp; organic visibility</h2>
            <p className="lead">Mall discovery mixes search, campaign placement, points and store rating. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="yhj-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Yahoo Shopping advertising &amp; paid growth</h2>
            <p className="lead">Paid growth here is mall advertising, coupons and PayPay point campaigns working together. Timing them to campaign days matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="yhj-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; store creative</h2>
            <p className="lead">The product page is the salesperson in this mall. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="yhj-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="yhj-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="yhj-bullets-card">
            <div className="yhj-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="yhj-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section yhj-page yhj-navy">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; store performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and here, point framing and trust do much of the selling.</p>
          </div>
          <div className="yhj-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="yhj-journey-item">
                <h4 className="yhj-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right yhj-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="yhj-conv-grid">
            {conversionCards.map((c) => (
              <article className="yhj-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list yhj-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="yhj-closing yhj-closing-navy">A seller who ships slowly in Japan quietly caps their own repeat custom no matter how good the product is. Fixing dispatch is often worth more than new range.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Store operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Store rating, dispatch and return outcomes affect visibility and buyer trust directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">The Japanese calendar concentrates around point-multiplier days, New Year, Golden Week and gifting seasons. Planning stock and points around them decides a large share of the year.</p>
          </div>
          <div className="yhj-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="yhj-timeline-item">
                <h4 className="yhj-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right yhj-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="yhj-ops-grid">
            {campaignCards.map((c) => (
              <article className="yhj-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="yhj-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Golden Week as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Yahoo Shopping Japan growth process</h2>
            <p className="lead">Six steps. Trading route and Japanese catalogue sit at the front, because nothing else can start until the store can trade and listings can be found.</p>
          </div>
          <div className="yhj-steps-grid">
            {steps.map((st) => (
              <article className="yhj-step-card" key={st.num}>
                <p className="yhj-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="yhj-closing">Advertising a translated listing harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Yahoo Shopping Japan services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="yhj-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`yhj-compare-row${i % 2 === 1 ? " yhj-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Yahoo Shopping Japan</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="yhj-why-grid">
            {whyUs.map((w) => (
              <article className="yhj-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Yahoo Shopping Japan results &amp; case studies</h2>
            <p className="lead">Three Japan-market stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="yhj-case-grid">
            {cases.map((c) => (
              <article className="yhj-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="yhj-case-sub">{c.sub}</p>
                <Image className="yhj-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="yhj-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="yhj-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="yhj-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="yhj-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="yhj-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="yhj-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="yhj-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row yhj-case-btns">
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
      <section className="section yhj-page">
        <div className="container">
          <div className="yhj-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Yahoo Shopping Japan FAQs</h2>
            <p className="lead">Eight questions that come up in most Yahoo Shopping Japan conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section yhj-page final-cta-blue yhj-cta">
        <div className="container">
          <h2>Find out what your Yahoo Shopping Japan store is actually capable of</h2>
          <p className="lead">Book a Yahoo Shopping Japan audit. We will review your trading route, Japanese catalogue quality, pricing, campaign planning, fulfilment and store rating, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row yhj-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Yahoo Shopping Japan audit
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
