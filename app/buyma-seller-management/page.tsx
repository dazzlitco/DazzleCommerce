import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "BUYMA Seller Management Agency | Personal Shopper Fashion Growth",
  description: "BUYMA seller management for personal shoppers and fashion sellers: authentic sourcing, Japanese listings, size and duty clarity, cross-border shipping, pricing and trust.",
  alternates: { canonical: "https://dazzlecommerce.com/buyma-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/buyma-seller-management/",
    siteName: "Dazzle Commerce",
    title: "BUYMA Seller Management Agency | Personal Shopper Fashion Growth",
    description: "BUYMA seller management for personal shoppers and fashion sellers: authentic sourcing, Japanese listings, size and duty clarity, cross-border shipping, pricing and trust.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BUYMA Seller Management Agency | Personal Shopper Fashion Growth",
    description: "BUYMA seller management for personal shoppers and fashion sellers: authentic sourcing, Japanese listings, size and duty clarity, cross-border shipping, pricing and trust.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is BUYMA, exactly?",
    "a": "A fashion marketplace founded in Japan where buyers order branded and hard-to-find items from personal shoppers and sellers in many countries. Many items are bought after the order rather than held in stock, which makes availability, timing and communication the whole business."
  },
  {
    "q": "Who can sell on BUYMA?",
    "a": "Personal shoppers and eligible sellers who meet BUYMA's current registration, identity, country and payout requirements. Rules differ by location and change, so we check eligibility and category restrictions before building listings. Approval is BUYMA's call."
  },
  {
    "q": "Do I need Japanese?",
    "a": "For Japanese buyers, effectively yes. Sizing, condition, duties and delivery questions arrive in Japanese, and slow or vague answers lose orders and invite disputes. Listings and replies need natural Japanese."
  },
  {
    "q": "How do BUYMA fees work?",
    "a": "In general, plan around a sales commission and any buyer-protection or payment arrangements under current terms, plus purchase price, exchange rate, international shipping, duties and taxes. We model landed margin per item rather than quoting a stale percentage."
  },
  {
    "q": "How should duties and taxes be handled?",
    "a": "Decide per route whether the price includes them or the buyer may pay on arrival, state it unmistakably, and never under-declare customs value. Surprise duty bills are a leading cause of refusals and bad reviews."
  },
  {
    "q": "What proof of authenticity do buyers expect?",
    "a": "Buy from authorised or reputable sources, keep receipts and tags where available, photograph the actual item and serial or style details, and never list what you cannot verify. Suspected counterfeits risk removal and account loss."
  },
  {
    "q": "Who owns the BUYMA account?",
    "a": "You do. Ratings, followers and order history sit with your shopper account. We work with granted access and document sourcing and pricing."
  },
  {
    "q": "Can BUYMA sit beside eBay and Vestiaire-style channels?",
    "a": "Yes, if stock and sourcing promises stay honest per channel. See our platforms page for the wider fashion picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "Shopper-led",
    "label": "Personal shopping"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Cross-border",
    "label": "Global sourcing"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Authentic",
    "label": "Proof matters"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Japanese",
    "label": "Buyer audience"
  }
];

const heroChecks = [
  "Honest model first: BUYMA connects mainly Japanese buyers with personal shoppers worldwide — you are selling sourcing, authenticity and communication, not just a product",
  "Counterfeits, grey claims and stock you cannot actually buy have no place here; receipts, availability checks and honest timelines protect the account",
  "Prices modelled after commission, exchange rates, international shipping, duties and taxes, so a currency move does not erase the order"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Stock that does not exist",
    "body": "Listings copied from boutiques with no availability check, then cancellations after orders."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Authenticity unproven",
    "body": "No receipts, tags or actual-item photos for high-value branded goods."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Japanese sizing confusion",
    "body": "EU, US and Japan sizes mixed up on shoes and apparel."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Boutique photos only",
    "body": "Glossy campaign images and nothing showing the item you will ship."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Duties as a surprise",
    "body": "Buyers meeting a customs bill nobody mentioned at checkout."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Exchange-rate drift",
    "body": "Prices set once, then currency moves turn orders into losses."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Sale seasons missed",
    "body": "Outlet, sale and new-drop windows listed after sizes disappear."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Cancellations and refusals",
    "body": "Unavailable sizes and duty shocks damaging ratings."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Japanese replies",
    "body": "Size and stock questions answered after the buyer chose another shopper."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Timelines overpromised",
    "body": "Buying, inspection and international delivery squeezed into a fantasy date."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No margin by route",
    "body": "Country, carrier and duty costs blended into one hopeful average."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Followers never updated",
    "body": "New drops and restocks posted silently to nobody."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "BUYMA Personal Shopper Management",
    "body": "Eligibility, shopper profile, sourcing lanes and the weekly order rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Japanese Listing Management",
    "body": "Brand, model, size conversion, condition, duties and timelines in natural Japanese."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "BUYMA SEO & Discovery",
    "body": "Search terms Japanese buyers use for brands, models, colours and sizes.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Drops, Sales & Promotions",
    "body": "New-season, sale and outlet windows priced with landed margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Sourcing & Availability Operations",
    "body": "Boutique checks, purchase proof and cancellation prevention."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Fashion Photography & Creative",
    "body": "Actual-item, detail, tag and scale imagery buyers can trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Trust Optimization",
    "body": "Duty clarity, timelines, reviews and follower updates that win comparison.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Margin by brand and route, plus adjacent fashion channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Japanese brand, model and size keyword research",
      "Competing shopper price and timeline analysis",
      "Category, brand and restriction mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model, colour and size clear",
      "Japan size conversion and exact measurements",
      "Condition, inclusions and authenticity proof",
      "Buying time, shipping and duty treatment up front"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Lanes by country and source, not one vague catalogue",
      "In-stock separated from buy-after-order",
      "Sizes and colours only where genuinely obtainable",
      "Core brands beside seasonal drops"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Availability rechecked on a documented cycle",
      "Cancellations feeding listing and source fixes",
      "Prices refreshed with exchange rates",
      "Sold-out heroes retired promptly"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Shopper profile, lanes and listing maintenance",
    "Availability and price checks by source",
    "Exchange-rate and competitor monitoring"
  ],
  [
    "Japanese buyer messages answered promptly",
    "Purchase, inspection and dispatch tracking",
    "Customs, delivery and refusal handling"
  ],
  [
    "Drop and sale-window preparation",
    "Reporting on cancellations, ratings and landed margin",
    "Weekly priorities by margin and risk"
  ]
];

const organicLists: string[][] = [
  [
    "Japanese search terms for brand and model",
    "Size and colour terms in titles where useful",
    "Attributes completed for filtering"
  ],
  [
    "Category and brand placement done properly",
    "Actual-item first image as trust signal",
    "Ratings and followers as standing visibility"
  ],
  [
    "Price compared landed, duties included or stated",
    "New drops listed while sizes exist",
    "Competing shopper tracking by lane"
  ]
];

const paidLists: string[][] = [
  [
    "Sale and outlet offers with real availability",
    "Campaigns or coupons where eligible",
    "Bundles only where sourcing allows"
  ],
  [
    "Drop timing built around brand calendars",
    "Follower updates for restocks",
    "Seasonal gift lanes prepared early"
  ],
  [
    "Discount checked against FX, shipping and duties",
    "Budget split by country lane",
    "Promotion judged on completed, kept orders"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, cancellations and response times",
    "Listing removals and authenticity flags",
    "Purchase and dispatch deadline tracking"
  ],
  [
    "Customs delays, refusals and returns by route",
    "Availability accuracy by source",
    "FX and carrier cost monitoring"
  ],
  [
    "Brand restriction and compliance checks",
    "Sale, drop and gift calendar",
    "Exceptions reported weekly, plainly"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Clothing merchandised on rails in a bright store",
    "title": "Boutique sourcing"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails with patterned garments in a boutique with a staircase",
    "title": "Seasonal rails"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold rings displayed on stands in a jewellery shop",
    "title": "Accessories detail"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Sneakers, wallet and watch arranged on a dark surface",
    "title": "Branded accessories"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded sweater, sunglasses, cap and sneakers on a pink background",
    "title": "Styled drop"
  },
  {
    "img": "/images/ebay-tile-main.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Actual-item flat lay"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "A shopper browsing fashion on a mobile phone",
    "title": "Mobile buyer view"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing packed inside an open cardboard box",
    "title": "Packing and shipping"
  }
];

const creativeLists: string[][] = [
  [
    "Actual item, not only campaign imagery",
    "Tags, labels, hardware and stitching close-ups",
    "Size label and measurement graphics",
    "Inclusions — box, dust bag, receipt where available"
  ],
  [
    "Colour-accurate daylight photography",
    "Condition flaws shown, never hidden",
    "Scale on body or beside a known object",
    "Packing and dispatch proof for trust"
  ]
];

const journeyLabels = [
  "Brand search",
  "Shopper comparison",
  "Duty & date check",
  "Follow for drops"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Landed price buyers can compare fairly",
      "Lanes you can source reliably",
      "In-stock heroes beside buy-to-order"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Actual-item photos and measurements",
      "Japan sizes converted correctly",
      "Timeline broken into buying and delivery"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Receipts, tags and honest condition",
      "Duties stated before purchase",
      "Prompt Japanese communication"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Followers told about drops and sales",
      "Brands buyers return to you for",
      "Requests handled within clear limits"
    ]
  }
];

const campaignTimeline = [
  "Source",
  "Verify",
  "List",
  "Drop or sale",
  "Ship",
  "Review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Fashion Calendar",
    "items": [
      "New season, sales, outlet and gift windows planned ahead",
      "Sizes secured while they exist",
      "Carrier cut-offs for Christmas worked backwards"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer Mechanics",
    "items": [
      "Sale prices with FX and duties modelled",
      "No listing sizes you cannot buy",
      "Price refresh cycle during volatile FX"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Follower updates around drops",
      "Hero listings rechecked before promotion",
      "Gift lanes with honest delivery dates"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Window",
    "items": [
      "Completed margin after cancellations and refusals",
      "Sources that failed availability",
      "Lanes to expand or drop"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, sourcing lanes, authenticity proof, Japanese listings, pricing, duties and ratings. You keep it either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Japanese brand search, competing shoppers and landed margin by route."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Lanes, brands and a calendar around drops, sales and gift seasons."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix availability, sizes, duty copy and imagery before promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Drops and sale windows with stock you can actually obtain."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Cancellations, FX and ratings weekly; scale reliable lanes only."
  }
];

const fitRows = [
  {
    "goal": "Start as a personal shopper",
    "fit": "Eligibility, lanes and a focused brand edit."
  },
  {
    "goal": "Stop cancellations",
    "fit": "Availability cycles and honest buy-to-order promises."
  },
  {
    "goal": "Be found by Japanese buyers",
    "fit": "Brand, model, size and colour search terms."
  },
  {
    "goal": "Prove authenticity",
    "fit": "Receipts, tags and actual-item imagery."
  },
  {
    "goal": "Win sale windows",
    "fit": "Sizes, FX and timelines prepared early."
  },
  {
    "goal": "Protect ratings",
    "fit": "Duty clarity and prompt Japanese replies."
  },
  {
    "goal": "Fix landed margin",
    "fit": "Commission, FX, shipping and duties per item."
  },
  {
    "goal": "Expand fashion channels",
    "fit": "One sourcing truth across every channel."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Shopper-Model Focus",
    "body": "We sell sourcing and trust, because that is what BUYMA buyers compare."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Availability",
    "body": "No fantasy stock; cancellations cost more than a shorter catalogue."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Japanese Communication",
    "body": "Listings and size questions handled naturally."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Authenticity Discipline",
    "body": "Verified sources, proof kept, counterfeits never touched."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Drop Calendar",
    "body": "Sales and new seasons prepared while sizes exist."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Route-Level Data",
    "body": "Margin by country, carrier and brand."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Completed margin after FX, duties and refusals."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "BUYMA beside other fashion channels, promises kept per channel."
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
    "name": "European Boutique Shopper",
    "sub": "BUYMA — designer apparel",
    "img": "/images/can-ind-fashion.webp",
    "alt": "Boutique rails of patterned garments under warm lighting",
    "gallery": "Boutique lane rebuild",
    "challenge": "Huge copied catalogue, frequent unavailable sizes and duty surprises.",
    "services": "Lanes, Japanese listings and pricing.",
    "strategy": "Fewer verified sources, availability cycles and landed prices with duties stated.",
    "result": "Cancellations down and ratings recovering on a smaller catalogue.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Cancellations"
      },
      {
        "value": "Higher",
        "label": "Ratings"
      },
      {
        "value": "Steadier",
        "label": "Margin"
      }
    ]
  },
  {
    "name": "Accessories Specialist",
    "sub": "BUYMA — bags & accessories",
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a necklace displayed in a lit glass case",
    "gallery": "Accessories proof imagery",
    "challenge": "Campaign photos only, so buyers could not judge authenticity or inclusions.",
    "services": "Creative, trust and conversion.",
    "strategy": "Actual-item, tag and inclusion photography plus receipt process.",
    "result": "Better conversion on high-value pieces and fewer disputes.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "More",
        "label": "Followers"
      }
    ]
  },
  {
    "name": "Streetwear Drop Seller",
    "sub": "BUYMA — sneakers & streetwear",
    "img": "/images/usa-ind-fashion.webp",
    "alt": "A clothing rail of colourful garments in a boutique",
    "gallery": "Drop calendar and sizing",
    "challenge": "Size conversions wrong and drops listed after core sizes sold out.",
    "services": "Sizing, calendar and analytics.",
    "strategy": "Japan size tables, early drop preparation and FX price refreshes.",
    "result": "Faster sell-through with fewer size-related problems.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Size issues"
      },
      {
        "value": "Higher",
        "label": "Kept orders"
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
    <div className="buy-card-head">
      <span className="buy-tile buy-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="buy-list-card">
      <div className="buy-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BuymaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero buy-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">BUYMA Seller Management</Pill>
              <h1>BUYMA Seller Management for Personal Shoppers & Fashion Sellers</h1>
              <p className="lead">BUYMA is not a warehouse marketplace. It connects mainly Japanese fashion buyers with personal shoppers around the world, often buying the item after the order lands. Availability, authenticity, Japanese sizing, duty clarity and exchange rates decide who keeps ratings and margin. We build smaller, verifiable sourcing lanes rather than huge copied catalogues that cancel.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row buy-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a BUYMA audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="buy-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Clothing rails with colourful garments in a loft-style fashion boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="buy-hero-stats">
                {heroStats.map((s) => (
                  <div className="buy-hero-stat" key={s.label}>
                    <span className="buy-hero-stat-icon">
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
      <section className="section buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>BUYMA seller challenges we solve</h2>
            <p className="lead">BUYMA rewards shoppers who can actually obtain what they list and explain the journey in Japanese. Most problems are availability, authenticity proof or landed cost — not demand.</p>
          </div>
          <div className="buy-prob-grid">
            {problems.map((pr) => (
              <article className="buy-prob-card" key={pr.title}>
                <span className="buy-tile buy-tile-orange buy-tile-lg">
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
      <section className="section section-soft buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our BUYMA services</h2>
            <p className="lead">Eight services for the whole personal-shopper operation. Eligibility, sourcing lanes and trust gate everything else.</p>
          </div>
          <div className="buy-services-grid">
            {services.map((sv) => (
              <article className="buy-service-card" key={sv.num}>
                <p className="buy-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="buy-closing">Selling fashion elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">Daily work: availability checks, Japanese messages, purchases, inspection and international dispatch.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="buy-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to BUYMA personal shopping.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue means lanes by country and source, with in-stock and buy-after-order never blurred.</p>
          </div>
          <div className="buy-ops-grid">
            {catalogCards.map((c) => (
              <article className="buy-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="buy-closing">Most BUYMA catalogues we review are too big to be true. Cutting unavailable sizes is usually the fastest ratings fix.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>BUYMA search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes brand search, size filtering, shopper ratings and followers. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="buy-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>BUYMA drops &amp; promotional growth</h2>
            <p className="lead">Growth follows drops, sales and outlet windows — provided sizes exist and landed margin survives FX.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="buy-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Actual-item photography is the trust signal. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="buy-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="buy-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="buy-bullets-card">
            <div className="buy-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="buy-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section buy-page buy-navy">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so authenticity, duty clarity, dates and ratings do the selling upstream.</p>
          </div>
          <div className="buy-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="buy-journey-item">
                <h4 className="buy-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right buy-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="buy-conv-grid">
            {conversionCards.map((c) => (
              <article className="buy-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list buy-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="buy-closing buy-closing-navy">The cheapest listing loses when duty is a surprise. A clear landed price often converts better than a lower headline.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">Cancellations, customs, refusals, FX and ratings, monitored weekly by route.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">New season, sales and Christmas concentrate demand while sizes vanish. Preparation decides the window.</p>
          </div>
          <div className="buy-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="buy-timeline-item">
                <h4 className="buy-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right buy-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="buy-ops-grid">
            {campaignCards.map((c) => (
              <article className="buy-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="buy-closing">Sale windows are won on availability checks, not last-minute listings of sizes already gone.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our BUYMA growth process</h2>
            <p className="lead">Six steps, with sourcing truth first, because promotion of unavailable stock only buys cancellations.</p>
          </div>
          <div className="buy-steps-grid">
            {steps.map((st) => (
              <article className="buy-step-card" key={st.num}>
                <p className="buy-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="buy-closing">Promoting stock you cannot buy is the most expensive habit on BUYMA. Sourcing truth comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>BUYMA services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most shoppers need two of these, not eight.</p>
          </div>
          <div className="buy-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`buy-compare-row${i % 2 === 1 ? " buy-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for BUYMA</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="buy-why-grid">
            {whyUs.map((w) => (
              <article className="buy-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>BUYMA results &amp; case studies</h2>
            <p className="lead">Three representative personal shoppers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="buy-case-grid">
            {cases.map((c) => (
              <article className="buy-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="buy-case-sub">{c.sub}</p>
                <Image className="buy-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="buy-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="buy-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="buy-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="buy-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="buy-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="buy-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="buy-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row buy-case-btns">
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
      <section className="section buy-page">
        <div className="container">
          <div className="buy-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>BUYMA FAQs</h2>
            <p className="lead">Eight questions that come up in most BUYMA conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section buy-page final-cta-blue buy-cta">
        <div className="container">
          <h2>Find out what your sourcing lanes could do on BUYMA</h2>
          <p className="lead">Book a BUYMA audit. We will review eligibility, sourcing lanes, authenticity proof, Japanese listings, duties, FX pricing and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row buy-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a BUYMA audit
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
