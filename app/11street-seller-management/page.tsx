import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "11Street Seller Management Agency | Korea Marketplace Growth",
  description: "11Street seller management for brands entering South Korea: local seller readiness, Korean listings, deal campaigns, advertising, fulfilment and open-market operations.",
  alternates: { canonical: "https://dazzlecommerce.com/11street-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/11street-seller-management/",
    siteName: "Dazzle Commerce",
    title: "11Street Seller Management Agency | Korea Marketplace Growth",
    description: "11Street seller management for brands entering South Korea: local seller readiness, Korean listings, deal campaigns, advertising, fulfilment and open-market operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "11Street Seller Management Agency | Korea Marketplace Growth",
    description: "11Street seller management for brands entering South Korea: local seller readiness, Korean listings, deal campaigns, advertising, fulfilment and open-market operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign brand sell on 11Street?",
    "a": "11Street is South Korea's long-running open market, born inside SK Planet and now run by 11Street Co. Selling at scale generally means meeting local seller requirements — Korean business registration or a local partner structure, a Korean bank account for settlement, and Korean-language customer service. Cross-border routes exist for some categories, but we assess the realistic route for your products before promising a launch date."
  },
  {
    "q": "How do 11Street fees work?",
    "a": "11Street generally charges a category-based sales commission, with optional advertising, coupon and deal-placement costs on top. Rates vary by category and change over time, so we model net margin per product — commission, shipping, coupon funding and ad spend included — before any campaign is planned."
  },
  {
    "q": "How is 11Street different from Coupang and Gmarket?",
    "a": "Coupang is built around its own fulfilment and membership model, while 11Street and Gmarket are open markets where sellers run their own stores and shipping. On 11Street, deal events, coupons and search placement do much of the selling, so store operations and promotion planning matter more than warehouse placement."
  },
  {
    "q": "Do we need Korean-language listings?",
    "a": "Yes, in practice. Korean shoppers search in Korean, compare detail pages in Korean and expect answers in Korean. Machine-translated listings read as foreign and convert poorly. We write titles, options and detail pages natively, including the size, specification and certification information Korean buyers check."
  },
  {
    "q": "What sells well on 11Street?",
    "a": "Fashion, beauty, electronics, home goods and everyday consumables all trade strongly, and the platform is known for deal-led shopping. Categories needing Korean certification — cosmetics, food, electronics and children's products among them — need compliance work before listing, not after."
  },
  {
    "q": "Who handles shipping and returns in Korea?",
    "a": "You or your local fulfilment partner do. Korean shoppers expect fast domestic delivery and easy returns, so most serious sellers hold stock in Korea or work with a local 3PL. We plan the dispatch, tracking and returns flow so seller ratings stay protected."
  },
  {
    "q": "Who owns the 11Street store and data?",
    "a": "You do, always. The seller account, store, reviews and sales history sit with your business or your agreed local structure. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run 11Street alongside Gmarket and Naver Shopping?",
    "a": "Yes, and most Korea plans should. One Korean catalogue, one stock pool and channel-specific promotion calendars keep the three from undercutting each other. See our Gmarket and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-magnifying-glass-chart",
    "value": "+38%",
    "label": "Search visibility"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "2.1x",
    "label": "Deal-day sales"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "+27%",
    "label": "Conversion rate"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "<24h",
    "label": "Avg. dispatch"
  }
];

const heroChecks = [
  "Honest route first: 11Street is a Korean open market with local seller requirements — we map the entity, banking and fulfilment route before any listing work",
  "Korean-language listings, detail pages and customer service built for how Korean shoppers actually search and compare",
  "Deal, coupon and advertising spend modelled on net margin after category commission, so a busy deal day is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-passport",
    "title": "No local seller route",
    "body": "Trying to open a store without Korean registration, banking or a partner structure, then stalling at verification."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Machine-translated listings",
    "body": "Titles and detail pages translated word for word, missing the Korean keywords shoppers actually type."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Deal days unplanned",
    "body": "Shocking Deal and seasonal events arriving with no stock, coupon or price plan behind them."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in search",
    "body": "Listings with incomplete attributes and options, filtered out before a shopper ever sees them."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Certification surprises",
    "body": "Cosmetics, electronics or food listings blocked because Korean certification was checked too late."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Slow domestic delivery",
    "body": "Cross-border shipping times judged against Korean next-day expectations, ratings slipping fast."
  },
  {
    "icon": "fa-solid fa-ticket",
    "title": "Coupons eating margin",
    "body": "Stacked coupons and deal discounts funded without a net-margin model underneath."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Unanswered Korean Q&A",
    "body": "Product questions and reviews in Korean left waiting while conversion quietly leaks away."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Options set up wrong",
    "body": "Size, colour and bundle options structured so the best-selling variant is hardest to buy."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Ad spend unmeasured",
    "body": "Click advertising running with no view of which keywords return profitable orders."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Korean peaks missed",
    "body": "Seollal, Chuseok, Singles Day and summer sales skipped because the calendar was built for another market."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Seller grade drifting",
    "body": "Dispatch delays and return handling slowly pulling the store grade — and visibility — down."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "11Street Store Management",
    "body": "Store operations, promotion calendar and the weekly rhythm that keeps a Korean open-market store competitive.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Korean titles, options, attributes and detail pages completed properly before launch, not patched after."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "11Street SEO & Discovery",
    "body": "Keyword research for how Korean shoppers search brand, category and benefit on 11Street.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising & Deal Management",
    "body": "Click advertising, coupons and deal placements where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Event Management",
    "body": "Shocking Deal, seasonal and Korean holiday events planned with stock and pricing ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Detail-page design, thumbnails and banners in the dense, information-rich style Korean shoppers expect.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "body": "Price, coupon and detail-page work that turns Korean search traffic into orders.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Korea Strategy",
    "body": "Category, keyword and promotion reporting, plus multi-channel Korea planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Korean keyword research from shopper search behaviour",
      "Competitor listing and price analysis by category",
      "Certification and category requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and benefit clear in Korean",
      "Options and attributes completed for filtering",
      "Specification, sizing and usage detail in full",
      "Copy written for shoppers comparing side by side"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Store Structure",
    "items": [
      "Category and exhibition pages organised by shopper intent",
      "Bundle and set options built for basket size",
      "Thumbnail and detail-page standards",
      "Storefront sections refreshed for events"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Search position tracking by core keyword",
      "Price and coupon testing by category",
      "Review themes fed back into detail pages",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Store management — listings, pricing and promotion calendar",
    "Korean customer Q&A and review management",
    "Seller grade, dispatch and returns monitoring"
  ],
  [
    "Deal and coupon campaign setup and maintenance",
    "Inventory coordination with local fulfilment partners",
    "Competitor price and promotion monitoring"
  ],
  [
    "Advertising maintenance and keyword management",
    "Performance reporting on sales, margin and visibility",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Korean keyword research from shopper search behaviour",
    "Title optimization with brand and category up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Sales velocity and review volume as ranking inputs",
    "Deal participation lifting store visibility",
    "Store follow and repeat-buyer building"
  ],
  [
    "Price position against comparable Korean listings",
    "Thumbnail quality as a click-through factor",
    "Competitor store tracking by category"
  ]
];

const paidLists: string[][] = [
  [
    "Click advertising structure by keyword intent",
    "Coupon design that lifts basket size without killing margin",
    "Deal placement planning where eligible, tested by category"
  ],
  [
    "Event timing built around Korean shopping peaks",
    "Search-term and placement analysis reviewed weekly",
    "Launch support separated from evergreen store activity"
  ],
  [
    "Discount funding modelled against commission",
    "Channel-level budget split across 11Street, Gmarket and Naver",
    "Promotion measured against net margin, not headline sales"
  ]
];

const healthLists: string[][] = [
  [
    "Seller grade, reviews and Q&A monitoring",
    "Listing status — blocked, flagged or non-compliant items",
    "Dispatch time and tracking-upload performance"
  ],
  [
    "Return and exchange tracking with cause analysis",
    "Inventory age and sell-through monitoring",
    "Pricing monitoring across Korean competitors"
  ],
  [
    "Certification and policy compliance maintenance",
    "Event and promotion calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Beauty products arranged for a merchandising display",
    "title": "Beauty detail pages"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Fashion option imagery"
  },
  {
    "img": "/images/daraz-tile-main.webp",
    "alt": "A product photographed against a clean background for a listing",
    "title": "Main thumbnail standards"
  },
  {
    "img": "/images/shopee-tile-campaign.webp",
    "alt": "A colourful campaign visual designed for a sale event",
    "title": "Deal campaign banners"
  },
  {
    "img": "/images/lazada-tile-live.webp",
    "alt": "A camera capturing a live shopping broadcast",
    "title": "Live commerce support"
  },
  {
    "img": "/images/ebay-tile-lifestyle.webp",
    "alt": "A product shown in an everyday lifestyle setting",
    "title": "Lifestyle imagery"
  },
  {
    "img": "/images/aliexpress-tile-lifestyle.webp",
    "alt": "A shopper using a product in a bright lifestyle scene",
    "title": "In-use photography"
  },
  {
    "img": "/images/jumia-tile-store.webp",
    "alt": "A storefront display arranged to welcome shoppers",
    "title": "Storefront design"
  }
];

const creativeLists: string[][] = [
  [
    "Thumbnails that read clearly at search-result size",
    "Detail pages answering specification and sizing questions",
    "Comparison and benefit graphics Korean shoppers scan for",
    "Certification and authenticity marks shown where relevant"
  ],
  [
    "Colour-accurate imagery under consistent lighting",
    "Event and seasonal banner creative in Korean",
    "Storefront and exhibition-page presentation maintained",
    "Short product clips for detail pages and live sessions"
  ]
];

const journeyLabels = [
  "Search",
  "Listing page",
  "Coupon / deal",
  "Repeat buyer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Korean listings",
      "Coupon and deal framing at the point of decision",
      "Bundle options that raise basket size"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Detail pages that answer before Q&A is needed",
      "Option structure with the best seller first",
      "Review highlights surfaced in content"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Seller grade and review quality",
      "Certification and origin clarity",
      "Fast domestic dispatch promises kept"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Store followers notified of new deals",
      "Repeat-buyer coupons with margin guardrails",
      "Assortment matched to Korean seasonal demand"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Stock in Korea",
  "Catalogue ready",
  "Deal warm-up",
  "Event peak",
  "Post-event"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Calendar",
    "items": [
      "Seollal, Chuseok and seasonal sales planned ahead",
      "Deal events built around category moments",
      "Stock and staffing planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Coupon construction with modelled margin",
      "Deal price and funding design",
      "Price monitoring across Korean channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Advertising intensity scaled for event windows",
      "Thumbnail and banner refresh in Korean",
      "New-product support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Event",
    "items": [
      "Net margin after commission and coupon funding",
      "Repeat-purchase quality from event buyers",
      "Learnings fed into the next event cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Seller route, catalogue quality, Korean content, pricing, fulfilment and seller grade. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Korean keyword research, competitor analysis, plus a margin model with commission and coupon funding in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Korean retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, detail pages and options before pushing traffic."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deals, coupons and advertising timed to Korean peaks, scaled into events."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Grade, dispatch and sell-through monitored weekly, then scaling — more categories or adjacent Korean channels."
  }
];

const fitRows = [
  {
    "goal": "Enter Korea on 11Street",
    "fit": "Seller-route readiness — entity or partner structure, banking, certification and fulfilment plan."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Korean listing and detail-page rebuild, options and pricing."
  },
  {
    "goal": "Improve search visibility",
    "fit": "11Street SEO plus thumbnails, attributes and sales velocity."
  },
  {
    "goal": "Win deal events",
    "fit": "Catalogue readiness plus coupon and deal planning, in that order."
  },
  {
    "goal": "Grow repeat buyers",
    "fit": "Store-follower strategy, coupons and seasonal assortment."
  },
  {
    "goal": "Protect seller grade",
    "fit": "Dispatch discipline, Korean Q&A and returns management."
  },
  {
    "goal": "Clear stale inventory",
    "fit": "Repricing, bundling and deal placement for aged stock."
  },
  {
    "goal": "Expand across Korea",
    "fit": "Multi-channel strategy across 11Street, Gmarket and Naver Shopping on one catalogue."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-language",
    "title": "Korean-Native Content",
    "body": "Listings written for Korean shoppers, not translated at them."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Route",
    "body": "Local seller requirements come first; we map them before you spend on listings."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Deal-Led Growth",
    "body": "Coupons and events treated as margin decisions, not discount reflexes."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Seller Grade",
    "body": "Q&A, returns and dispatch monitored weekly, because grade gates visibility."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Calendar Discipline",
    "body": "Seollal, Chuseok and deal events planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Keyword position, sell-through and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission and coupon funding — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "11Street alongside Gmarket and Naver Shopping, with inventory kept in harmony."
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
    "name": "Seoul Glow Beauty",
    "sub": "11Street — K-beauty adjacent skincare",
    "img": "/images/can-ind-beauty.webp",
    "alt": "Beauty products arranged on a vanity display",
    "gallery": "Seoul Glow detail-page rebuild",
    "challenge": "Strong product, weak Korean presence: translated listings and no certification marks shown.",
    "services": "Listing rebuild, SEO and deal management.",
    "strategy": "Rewrite titles and detail pages natively, surface certification, and time coupons to deal events.",
    "result": "Search visibility and conversion up across core lines, with seller grade held through peak.",
    "metrics": [
      {
        "value": "+38%",
        "label": "Search visibility"
      },
      {
        "value": "+27%",
        "label": "Conversion"
      },
      {
        "value": "2.1x",
        "label": "Deal-day sales"
      }
    ]
  },
  {
    "name": "Han River Electronics",
    "sub": "11Street — consumer electronics",
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Consumer electronics displayed in a retail setting",
    "gallery": "Han River event campaign",
    "challenge": "Price-competitive range invisible in search and missing every major deal event.",
    "services": "Catalogue, advertising and events.",
    "strategy": "Attribute completion, keyword-led titles and a stocked, funded deal calendar.",
    "result": "Core models ranking on page one for target keywords and event sales ahead of plan.",
    "metrics": [
      {
        "value": "+44%",
        "label": "Organic sales"
      },
      {
        "value": "-18%",
        "label": "Ad cost/sale"
      },
      {
        "value": "+31%",
        "label": "Event revenue"
      }
    ]
  },
  {
    "name": "Northline Apparel KR",
    "sub": "11Street — fashion",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Rails of clothing in a fashion retail space",
    "gallery": "Northline seasonal edit",
    "challenge": "Stale seasonal stock and options structured so best sizes sold out first.",
    "services": "Inventory operations, creative and analytics.",
    "strategy": "Age-based repricing, option restructuring and seasonal exhibition pages.",
    "result": "Aged stock cleared faster and margin per order improved on the same range.",
    "metrics": [
      {
        "value": "-26%",
        "label": "Stock age"
      },
      {
        "value": "+17%",
        "label": "Margin/order"
      },
      {
        "value": "+33%",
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
    <div className="elv-card-head">
      <span className="elv-tile elv-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="elv-list-card">
      <div className="elv-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ElevenStreetSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero elv-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">11Street Seller Management</Pill>
              <h1>11Street Seller Management for South Korea</h1>
              <p className="lead">11Street (11번가) is one of South Korea's established open markets, born inside SK Planet: independent sellers run their own stores while deal events, coupons and search decide who gets seen. Korean shoppers compare hard and expect fast domestic delivery. We run 11Street like a local business, with that deal-and-search engine worked deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row elv-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a 11Street audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="elv-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aliexpress-tile-store.webp"
                  alt="A bright online storefront display with products arranged for shoppers"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="elv-hero-stats">
                {heroStats.map((s) => (
                  <div className="elv-hero-stat" key={s.label}>
                    <span className="elv-hero-stat-icon">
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
      <section className="section elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>11Street seller challenges we solve</h2>
            <p className="lead">11Street rewards native Korean content, sharp deal planning and fast dispatch. Most stalled foreign sellers have a route or localisation problem long before price is the issue.</p>
          </div>
          <div className="elv-prob-grid">
            {problems.map((pr) => (
              <article className="elv-prob-card" key={pr.title}>
                <span className="elv-tile elv-tile-orange elv-tile-lg">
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
      <section className="section section-soft elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our 11Street services</h2>
            <p className="lead">Eight services covering the whole Korean store operation. On 11Street, the seller route and Korean catalogue gate everything else, so that is where the work starts.</p>
          </div>
          <div className="elv-services-grid">
            {services.map((sv) => (
              <article className="elv-service-card" key={sv.num}>
                <p className="elv-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="elv-closing">Selling across Korea too? See <Link href="/gmarket-seller-management/">Gmarket</Link>, <Link href="/naver-shopping-seller-management/">Naver Shopping</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Korean Q&A speed and dispatch discipline are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="elv-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to 11Street.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a Korean listing sells on its title keywords, options and detail page.</p>
          </div>
          <div className="elv-ops-grid">
            {catalogCards.map((c) => (
              <article className="elv-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="elv-closing">On the last few Korea entrants we took on, most listings were translations. Native Korean detail pages are usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>11Street search &amp; organic visibility</h2>
            <p className="lead">11Street discovery mixes search, deal placement, coupons and seller grade. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="elv-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>11Street advertising &amp; paid growth</h2>
            <p className="lead">Paid growth on 11Street is click advertising, coupons and deal placement working together. Timing them to Korean peaks matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="elv-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The detail page is the salesperson on 11Street. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="elv-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="elv-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="elv-bullets-card">
            <div className="elv-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="elv-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section elv-page elv-navy">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on 11Street, coupon framing and trust do much of the selling.</p>
          </div>
          <div className="elv-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="elv-journey-item">
                <h4 className="elv-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right elv-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="elv-conv-grid">
            {conversionCards.map((c) => (
              <article className="elv-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list elv-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="elv-closing elv-closing-navy">A seller who ships slowly in Korea quietly caps their own visibility no matter how good the product is. Fixing dispatch is often worth more than new range.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Seller grade, dispatch and return outcomes affect visibility and buyer trust directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Korean calendar concentrates around Seollal, Chuseok, deal events and seasonal sales. Planning stock and coupons around them decides a large share of the year.</p>
          </div>
          <div className="elv-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="elv-timeline-item">
                <h4 className="elv-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right elv-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="elv-ops-grid">
            {campaignCards.map((c) => (
              <article className="elv-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="elv-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Chuseok as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our 11Street growth process</h2>
            <p className="lead">Six steps. Seller route and Korean catalogue sit at the front, because nothing else can start until the store can trade and listings can be found.</p>
          </div>
          <div className="elv-steps-grid">
            {steps.map((st) => (
              <article className="elv-step-card" key={st.num}>
                <p className="elv-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="elv-closing">Advertising a translated listing harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>11Street services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="elv-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`elv-compare-row${i % 2 === 1 ? " elv-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for 11Street</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="elv-why-grid">
            {whyUs.map((w) => (
              <article className="elv-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>11Street results &amp; case studies</h2>
            <p className="lead">Three Korean-market sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="elv-case-grid">
            {cases.map((c) => (
              <article className="elv-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="elv-case-sub">{c.sub}</p>
                <Image className="elv-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="elv-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="elv-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="elv-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="elv-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="elv-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="elv-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="elv-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row elv-case-btns">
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
      <section className="section elv-page">
        <div className="container">
          <div className="elv-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>11Street FAQs</h2>
            <p className="lead">Eight questions that come up in most 11Street conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section elv-page final-cta-blue elv-cta">
        <div className="container">
          <h2>Find out what your 11Street store is actually capable of</h2>
          <p className="lead">Book an 11Street audit. We will review your seller route, Korean catalogue quality, pricing, deal planning, fulfilment and seller grade, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row elv-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a 11Street audit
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
