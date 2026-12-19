import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Auction.co.kr Seller Management Agency | Korean Open-Market Growth with Gmarket",
  description: "Auction.co.kr seller management in Korea: Korean listings, ESM operations alongside Gmarket, coupons, Smile Delivery readiness, local registration, compliance and campaign trading.",
  alternates: { canonical: "https://dazzlecommerce.com/auction-korea-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/auction-korea-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Auction.co.kr Seller Management Agency | Korean Open-Market Growth with Gmarket",
    description: "Auction.co.kr seller management in Korea: Korean listings, ESM operations alongside Gmarket, coupons, Smile Delivery readiness, local registration, compliance and campaign trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Auction.co.kr Seller Management Agency | Korean Open-Market Growth with Gmarket",
    description: "Auction.co.kr seller management in Korea: Korean listings, ESM operations alongside Gmarket, coupons, Smile Delivery readiness, local registration, compliance and campaign trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Auction.co.kr today?",
    "a": "One of Korea's original open markets, long run as part of eBay Korea alongside Gmarket and now in the Gmarket family under Shinsegae ownership. Despite the name, most trade is fixed-price marketplace selling across electronics, fashion, beauty, food, home and daily goods, with auction formats a smaller part of the mix."
  },
  {
    "q": "Can a foreign company sell on Auction?",
    "a": "Not casually. Expect Korean business registration or a local partner, Korean bank and tax arrangements, domestic delivery and returns, and Korean-language listings and care. Cross-border routes into Korea exist on some channels, but Auction's shoppers expect local speed and service, and we check your route before promising a launch."
  },
  {
    "q": "Should we sell on Auction or Gmarket?",
    "a": "Usually both. They share heritage and seller tooling, reach overlapping but not identical shoppers, and running one catalogue across the pair costs far less than treating them as separate projects. Coupang and Naver are the other poles of Korean eCommerce and belong in the same plan."
  },
  {
    "q": "How do Auction fees work?",
    "a": "Plan around category-dependent commission, optional advertising and coupon costs, and your own Korean fulfilment and returns. Open-market rates and promotions change, so we model net margin per product on your actual seller terms."
  },
  {
    "q": "How fast does delivery need to be?",
    "a": "Fast by Western standards. Korean shoppers benchmark against Coupang-style speed, and programs such as Smile Delivery raise expectations further. Slow dispatch, vague tracking or difficult returns show up in ratings immediately."
  },
  {
    "q": "What compliance catches importers?",
    "a": "KC certification for electronics and many consumer goods, Korean labelling, cosmetics and food import rules, customs and VAT, and Korean eCommerce consumer-protection requirements. A CE mark is not a KC mark."
  },
  {
    "q": "Who owns the Auction account and catalogue?",
    "a": "Your business or your contracted Korean entity should. If a partner holds registration, we pin down shop, data, settlement and exit terms in writing before launch."
  },
  {
    "q": "Can you run Auction with Coupang and Naver?",
    "a": "Yes — one Korean catalogue, stock pool and care operation, with pricing and coupons planned so open-market deals do not undercut your other channels."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gavel",
    "value": "Auction",
    "label": "Korean open market"
  },
  {
    "icon": "fa-solid fa-layer-group",
    "value": "Gmarket",
    "label": "Same seller family"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Korean",
    "label": "Language & care"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Fast",
    "label": "Domestic delivery"
  }
];

const heroChecks = [
  "Local reality first: Auction is a Korean-language open market in the Gmarket family — formerly eBay Korea — and serious selling generally means Korean registration, domestic delivery and Korean customer care",
  "One operation, two storefronts: Auction and Gmarket managed together through the shared seller tooling where eligible, without duplicate catalogue work",
  "Margin modelled after category commission, coupon and advertising costs, Korean delivery and returns, in a market that compares prices ruthlessly"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No Korean route in",
    "body": "Assuming a foreign registration and English listings will trade in a local open market."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "KC and labelling gaps",
    "body": "Electronics and consumer goods listed without Korean certification or labelling."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles Koreans cannot search",
    "body": "Translated product names instead of Korean keywords, model numbers and use cases."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Detail pages too thin",
    "body": "Short Western listings beside long, image-rich Korean detail pages."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery below the bar",
    "body": "Dispatch and tracking slower than Korean shoppers accept."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Coupon and ad bleed",
    "body": "Open-market promotions and keyword ads bought without margin maths."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peaks improvised",
    "body": "Seollal, Chuseok and big sale events arriving with no stock or gift sets."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns unplanned",
    "body": "Korean consumer returns handled slowly and priced nowhere."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Care in the wrong language",
    "body": "Inquiries and reviews answered late, or not in Korean."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Price comparison lost",
    "body": "Identical items cheaper on Gmarket, Coupang or Naver, unnoticed."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Duplicate Gmarket work",
    "body": "Auction and Gmarket catalogues maintained twice, badly."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No repeat plan",
    "body": "Deal buyers never brought back for consumables or new lines."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Auction.co.kr Account Management",
    "body": "Route-to-market checks, registration or partner setup and daily Korean trading.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Korean titles, options, certification and detail pages completed properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Auction SEO & Discovery",
    "body": "Korean keyword and model-number research for open-market search.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Coupons, keyword advertising and deal placement modelled to margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Peak Management",
    "body": "Seollal, Chuseok and sale events planned with stock and sets ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Long-form Korean detail-page imagery and campaign creative.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery speed, option clarity and review volume that convert.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by channel, plus Gmarket, Coupang and Naver planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Korean keyword, model-number and competitor research",
      "Price comparison across Korean open markets",
      "KC, labelling and import requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Korean titles with brand, model and key specification clear",
      "Long detail pages: use, size, contents, certification",
      "Delivery, returns and warranty explained in Korean",
      "Options priced transparently, no bait configurations"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way Korean shoppers filter",
      "Category placement matched to Auction's architecture",
      "Gift sets beside single items for holidays",
      "One catalogue structured for Auction and Gmarket"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by product and channel",
      "Review and inquiry analysis feeding fixes",
      "Coupon and ad testing against net margin",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — registration file and shop presentation",
    "Catalogue maintenance across Auction and Gmarket",
    "Price monitoring across Korean competitors"
  ],
  [
    "Korean customer service coordination",
    "Dispatch, tracking and delivery-speed monitoring",
    "Returns and exchanges handled by cause"
  ],
  [
    "Coupon, deal and advertising maintenance",
    "Settlement reconciliation with entity or partner",
    "Reporting on sell-through, ratings and net margin"
  ]
];

const organicLists: string[][] = [
  [
    "Korean keywords, model numbers and use cases",
    "Titles with specification terms up front",
    "Attribute completeness for category filters"
  ],
  [
    "Correct category and option structure",
    "Reviews, ratings and delivery speed as ranking inputs",
    "Detail-page depth shoppers actually read"
  ],
  [
    "Price position against Gmarket, Coupang and Naver",
    "Content refreshed ahead of holidays",
    "Competitor tracking across Korean marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Keyword advertising tested by category and margin",
    "Coupons and deal placement with thresholds",
    "Gift-set offers for Seollal and Chuseok"
  ],
  [
    "Campaign timing around the Korean retail calendar",
    "Korean creative and copy for every event",
    "Launch support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against commission and delivery",
    "Budget split across Auction, Gmarket and Coupang",
    "Spend measured on net margin, not clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and inquiry monitoring",
    "Listing status — certification or policy queries",
    "Dispatch and delivery-speed tracking"
  ],
  [
    "Returns and exchanges by cause",
    "Stock monitoring ahead of holidays",
    "Settlement and partner-account reconciliation"
  ],
  [
    "KC, labelling and import-data maintenance",
    "Sale and holiday calendar awareness",
    "Operational reporting with an exception list"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Electronics range imagery"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Specification detail pages"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty presentation"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/fdb-subscription.webp",
    "alt": "A gourmet subscription box packed with pastries, fruit and chocolate",
    "title": "Holiday gift sets"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Fashion detail creative"
  },
  {
    "img": "/images/hlt-acquisition-2.webp",
    "alt": "Labelled supplement bottles arranged on a display shelf",
    "title": "Health range imagery"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Delivery clarity"
  }
];

const creativeLists: string[][] = [
  [
    "Long-form Korean detail pages, not short listings",
    "Specification, contents and certification graphics",
    "Size and compatibility visuals",
    "Use-case lifestyle imagery"
  ],
  [
    "Seollal and Chuseok gift creative",
    "Option and colour imagery for every variant",
    "Delivery and returns information graphics",
    "Short demonstration clips for electronics"
  ]
];

const journeyLabels = [
  "Price comparison",
  "Detail-page check",
  "Fast delivery",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against Korean competitors, delivery included",
      "Honest options, no bait configurations",
      "Coupon depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Detail pages that answer every question",
      "Certification and warranty visible",
      "Stock honesty in holiday peaks"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Korean reviews and fast care",
      "Delivery speed shoppers can believe",
      "Returns made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Consumable and accessory replenishment",
      "Holiday buyers brought back",
      "New lines launched to existing customers"
    ]
  }
];

const campaignTimeline = [
  "Route check",
  "Certification",
  "Catalogue ready",
  "Sale event",
  "Holiday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Retail Calendar",
    "items": [
      "Seollal, Chuseok and big sale events planned ahead",
      "Gift sets and seasonal ranges built early",
      "Stock and Korean courier capacity planned"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Coupon & Ad Mechanics",
    "items": [
      "Coupon and keyword-ad maths by margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across Korean channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Detail-page refresh ahead of peaks",
      "New lines launched into event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, ads and returns",
      "Repeat rate from holiday buyers",
      "Learnings fed into the next peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Route to market, certification, catalogue, pricing, delivery and care. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Korean keyword and competitor research, plus a margin model with coupons, ads and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Korean holidays and sale events, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix Korean detail pages, certification and delivery before buying traffic."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Coupons, deals and keyword ads timed to demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings and delivery watched weekly, then Gmarket, Coupang or Naver on the same operation."
  }
];

const fitRows = [
  {
    "goal": "Get into Korea properly",
    "fit": "Registration, partner, KC and labelling checks first."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Korean detail pages, options and delivery clarity."
  },
  {
    "goal": "Run Auction and Gmarket together",
    "fit": "One catalogue and operation across the pair."
  },
  {
    "goal": "Win holiday peaks",
    "fit": "Gift sets, stock and coupons for Seollal and Chuseok."
  },
  {
    "goal": "Stop ad and coupon bleed",
    "fit": "Margin-led keyword and promotion management."
  },
  {
    "goal": "Protect ratings",
    "fit": "Fast dispatch, Korean care and simple returns."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Sets, deals and channel rotation for aged lines."
  },
  {
    "goal": "Expand across Korea",
    "fit": "Auction, Gmarket, Coupang and Naver on one plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Korean-First Operations",
    "body": "Language, care, delivery and detail pages built for Korean shoppers."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Access",
    "body": "Registration, certification and partner limits stated before you spend."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Two Storefronts, One Team",
    "body": "Auction and Gmarket run together, not duplicated."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch speed and returns monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Holiday Discipline",
    "body": "Seollal and Chuseok planned a quarter ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Price position and sell-through drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, ads, delivery and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Auction alongside Gmarket, Coupang and Naver."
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
    "name": "Han River Audio",
    "sub": "Auction.co.kr — electronics",
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "gallery": "Han River detail-page rebuild",
    "challenge": "Good headphones, thin translated listings and KC information nowhere on the page.",
    "services": "Korean catalogue, certification file and ads.",
    "strategy": "Long detail pages, model-number search and margin-led keyword campaigns.",
    "result": "Higher conversion with lower ad waste.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Lower",
        "label": "Ad waste"
      },
      {
        "value": "Cleaner",
        "label": "Compliance"
      }
    ]
  },
  {
    "name": "Seoul Pantry Co",
    "sub": "Auction.co.kr — food & gifts",
    "img": "/images/fdb-acquisition.webp",
    "alt": "A wooden tray of prepared food styled for photography",
    "gallery": "Seoul Pantry holiday sets",
    "challenge": "Single items in a gift-led market, Chuseok missed two years running.",
    "services": "Sets, campaigns and operations.",
    "strategy": "Holiday gift architecture, coupon thresholds and courier capacity planned early.",
    "result": "Larger baskets and repeat holiday buyers.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      },
      {
        "value": "Steadier",
        "label": "Peak delivery"
      }
    ]
  },
  {
    "name": "Busan Home",
    "sub": "Auction & Gmarket — home goods",
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room furnished around a large window",
    "gallery": "Busan Home dual catalogue",
    "challenge": "Auction and Gmarket maintained twice, prices drifting apart and returns rising.",
    "services": "Catalogue unification and pricing.",
    "strategy": "One catalogue, channel price rules and size-clarity detail pages.",
    "result": "Fewer returns and consistent pricing.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Consistent",
        "label": "Channel pricing"
      },
      {
        "value": "Higher",
        "label": "Sell-through"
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
    <div className="auk-card-head">
      <span className="auk-tile auk-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="auk-list-card">
      <div className="auk-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AuctionKoreaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero auk-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Auction.co.kr Seller Management</Pill>
              <h1>Auction.co.kr Seller Management for Brands Selling in Korea</h1>
              <p className="lead">Auction.co.kr is one of Korea's original open markets — the former eBay Korea business, now in the Gmarket family — where Korean shoppers compare electronics, beauty, fashion, food and home goods on price, detail-page depth and delivery speed. It is not a cross-border shortcut: language, registration, KC certification and domestic service decide who trades. We check the route in first, then run Auction and Gmarket as one Korean operation.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row auk-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Auction audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="auk-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-market-apac.webp"
                  alt="Asia-Pacific marketplace growth imagery for seller management in South Korea"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="auk-hero-stats">
                {heroStats.map((s) => (
                  <div className="auk-hero-stat" key={s.label}>
                    <span className="auk-hero-stat-icon">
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
      <section className="section auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Auction.co.kr seller challenges we solve</h2>
            <p className="lead">Korean open markets reward local service and punish translated listings. Most stalled sellers have a registration, certification or detail-page problem long before demand is the issue.</p>
          </div>
          <div className="auk-prob-grid">
            {problems.map((pr) => (
              <article className="auk-prob-card" key={pr.title}>
                <span className="auk-tile auk-tile-orange auk-tile-lg">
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
      <section className="section section-soft auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Auction.co.kr services</h2>
            <p className="lead">Eight services covering the whole Auction operation. Route to market, Korean catalogue quality and delivery speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="auk-services-grid">
            {services.map((sv) => (
              <article className="auk-service-card" key={sv.num}>
                <p className="auk-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="auk-closing">Selling elsewhere in Korea too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; shop management</h2>
            <p className="lead">The daily operational work. Dispatch speed and price position against Gmarket, Coupang and Naver are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="auk-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Auction.co.kr.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Korean detail pages are long for a reason: shoppers read specifications, certification, contents and reviews before they buy.</p>
          </div>
          <div className="auk-ops-grid">
            {catalogCards.map((c) => (
              <article className="auk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="auk-closing">On the last few importers we took on, listings hid certification and delivery terms Korean shoppers look for first. Surfacing both is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Auction search &amp; organic visibility</h2>
            <p className="lead">Auction discovery mixes Korean search, model numbers, price comparison and deal placement. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="auk-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Auction coupons, advertising &amp; paid growth</h2>
            <p className="lead">Coupons, keyword advertising and deal events can buy volume quickly in Korea — and lose money just as quickly without margin maths.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="auk-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The detail page is the storefront. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="auk-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="auk-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="auk-bullets-card">
            <div className="auk-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="auk-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section auk-page auk-navy">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — price position, detail depth, delivery speed and Korean trust signals.</p>
          </div>
          <div className="auk-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="auk-journey-item">
                <h4 className="auk-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right auk-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="auk-conv-grid">
            {conversionCards.map((c) => (
              <article className="auk-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list auk-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="auk-closing auk-closing-navy">Winning a coupon war against Coupang is rarely a strategy. Detail depth, sets and delivery reliability hold margin better.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch speed and returns affect visibility and buyer trust directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, holidays &amp; Korean peaks</h2>
            <p className="lead">Seollal, Chuseok and big sale events concentrate demand, especially for gift sets. Planning stock, sets and courier capacity around them decides a large share of the year.</p>
          </div>
          <div className="auk-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="auk-timeline-item">
                <h4 className="auk-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right auk-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="auk-ops-grid">
            {campaignCards.map((c) => (
              <article className="auk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="auk-closing">Holiday peaks are won on gift sets and courier capacity, not last-minute price cuts.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Auction.co.kr growth process</h2>
            <p className="lead">Six steps. Registration, certification and Korean catalogue quality sit at the front, because traffic cannot fix a shop that should not be trading yet.</p>
          </div>
          <div className="auk-steps-grid">
            {steps.map((st) => (
              <article className="auk-step-card" key={st.num}>
                <p className="auk-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="auk-closing">Buying keyword ads for thin translated listings is the most common wasted spend here. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Auction.co.kr services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="auk-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`auk-compare-row${i % 2 === 1 ? " auk-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Auction.co.kr</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="auk-why-grid">
            {whyUs.map((w) => (
              <article className="auk-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Auction.co.kr results &amp; case studies</h2>
            <p className="lead">Three electronics, food and home brands in Korea with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="auk-case-grid">
            {cases.map((c) => (
              <article className="auk-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="auk-case-sub">{c.sub}</p>
                <Image className="auk-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="auk-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="auk-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="auk-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="auk-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="auk-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="auk-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="auk-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row auk-case-btns">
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
      <section className="section auk-page">
        <div className="container">
          <div className="auk-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Auction.co.kr FAQs</h2>
            <p className="lead">Eight questions that come up in most Auction.co.kr conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section auk-page final-cta-blue auk-cta">
        <div className="container">
          <h2>Find out what your brand could do on Auction.co.kr</h2>
          <p className="lead">Book an Auction audit. We will review your Korean route to market, certification, catalogue, pricing, delivery and care, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row auk-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Auction audit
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
