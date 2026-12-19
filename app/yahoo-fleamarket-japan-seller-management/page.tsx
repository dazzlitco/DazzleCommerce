import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Yahoo! Fleamarket Japan Seller Management | Yahoo!フリマ Resale Agency",
  description: "Yahoo! Fleamarket Japan (Yahoo!フリマ, formerly PayPay Fleamarket) seller management: local readiness, Japanese listings, PayPay shoppers, coupons, anonymous delivery and C2C limits.",
  alternates: { canonical: "https://dazzlecommerce.com/yahoo-fleamarket-japan-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/yahoo-fleamarket-japan-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Yahoo! Fleamarket Japan Seller Management | Yahoo!フリマ Resale Agency",
    description: "Yahoo! Fleamarket Japan (Yahoo!フリマ, formerly PayPay Fleamarket) seller management: local readiness, Japanese listings, PayPay shoppers, coupons, anonymous delivery and C2C limits.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yahoo! Fleamarket Japan Seller Management | Yahoo!フリマ Resale Agency",
    description: "Yahoo! Fleamarket Japan (Yahoo!フリマ, formerly PayPay Fleamarket) seller management: local readiness, Japanese listings, PayPay shoppers, coupons, anonymous delivery and C2C limits.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Yahoo! Fleamarket, exactly?",
    "a": "It is Yahoo!フリマ, the flea-market app formerly known as PayPay Fleamarket, run within LY Corporation's Yahoo! Japan and PayPay ecosystem. Fixed-price C2C listings sit beside, not inside, Yahoo! Auctions."
  },
  {
    "q": "Can an overseas business sell there?",
    "a": "Not in any practical domestic way. The app assumes a Japanese seller, Japanese-language service, domestic delivery and local settlement. We work with Japan-based sellers and will tell you if that foundation is missing."
  },
  {
    "q": "Is it right for a business seller?",
    "a": "Only within C2C rules and limits. Businesses reselling used goods in Japan may also need a secondhand dealer licence (古物商許可). If you need a proper store, Yahoo! Shopping or an auctions store may fit better, and we will say so."
  },
  {
    "q": "How do fees work on Yahoo!フリマ?",
    "a": "Plan in general terms around a sales commission on completed sales, plus shipping and any optional promotion. Commission and shipping terms change and campaigns vary, so net proceeds are modelled per item on current terms."
  },
  {
    "q": "Why do PayPay and coupons matter?",
    "a": "Buyers arrive with PayPay balance, points and platform coupons, which change the price they feel they are paying. Listing and repricing around campaign windows is a real lever here, not a gimmick."
  },
  {
    "q": "Do listings need to be in Japanese?",
    "a": "Yes, entirely — titles, condition notes, measurements and messages, in a register Japanese buyers trust. English copy on a domestic app is invisible at best."
  },
  {
    "q": "Who owns the account and ratings?",
    "a": "You do, always. The account, listings and ratings sit with your Japan-based seller; we operate with the access you grant and documentation stays with you."
  },
  {
    "q": "Can you run it alongside Yahoo! Auctions and Mercari?",
    "a": "Yes — fixed-price app stock, auction-worthy rarities and Mercari demand can share one graded inventory, with strict locks so unique items never sell twice. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-rotate",
    "value": "Flea market",
    "label": "Yahoo!フリマ C2C resale"
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "PayPay",
    "label": "Balance, points, coupons"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Japan-based",
    "label": "Local seller foundation"
  },
  {
    "icon": "fa-solid fa-box",
    "value": "Anonymous",
    "label": "Delivery without addresses"
  }
];

const heroChecks = [
  "Honest model first: Yahoo!フリマ is a domestic C2C app — a Japanese seller foundation, Japanese service and platform limits decide what a business may realistically do",
  "Fixed prices set for coupon and PayPay-point shoppers, with condition and flaws stated in Japanese before a buyer has to ask",
  "Margin modelled after sales commission, shipping bands and returns, so a coupon-fuelled sale is still worth having"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-passport",
    "title": "No local foundation",
    "body": "Trying to run a domestic Japanese app account from abroad."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "C2C limits ignored",
    "body": "Mall-store behaviour on a flea-market app, until limits or rules bite."
  },
  {
    "icon": "fa-solid fa-file-shield",
    "title": "Licence question unasked",
    "body": "Used-goods business started without checking 古物商許可 requirements."
  },
  {
    "icon": "fa-solid fa-gavel",
    "title": "Wrong Yahoo! channel",
    "body": "Rarities fixed-priced here while Yahoo! Auctions would have found their price."
  },
  {
    "icon": "fa-solid fa-ticket",
    "title": "Coupon-blind pricing",
    "body": "Prices and timing set without PayPay points or campaign coupons in mind."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Unsearchable titles",
    "body": "English shorthand instead of Japanese and romaji brand and size terms."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Flaws left for buyers to find",
    "body": "Scratches and stains undisclosed, ratings paying for it later."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Measurements missing",
    "body": "Size questions and returns doing work the listing should have done."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Catalogue photos",
    "body": "Stock images instead of the actual item, tags and condition."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping bands misjudged",
    "body": "Anonymous-delivery sizes guessed, postage eating the margin."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Unique stock double-sold",
    "body": "One item live on Yahoo!フリマ, Mercari and auctions at once."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Japanese replies",
    "body": "App buyers move on quickly; unanswered questions expire."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Yahoo! Fleamarket Japan Account Management",
    "body": "Local readiness, seller-type and range planning, then the weekly listing and service rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Condition Management",
    "body": "Japanese titles, grading, flaws, measurements and delivery detail completed item by item."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Yahoo! Fleamarket Search & Discovery",
    "body": "Keyword research for brand names in Japanese and romaji, sizes, condition terms and coupon-era price bands.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing, Campaigns & Promotion",
    "body": "Resale comparables, campaign timing and optional promotion where eligible, modelled against net proceeds.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Peak Management",
    "body": "New year clear-outs, spring wardrobe change, golden week, coupon campaigns and year-end ōsōji selling, planned with stock graded and ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Condition Evidence",
    "body": "The actual item, its flaws and its completeness — the photography resale buyers trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Trust Optimization",
    "body": "Condition honesty, ratings and fast answers that turn views into completed sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through, recovery and stock age, plus a route across Yahoo! Auctions, Mercari and Rakuma.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from brand names in Japanese and romaji, sizes, condition terms and coupon-era price bands",
      "Sold-comparable and price analysis by grade, not asking prices",
      "Category, condition and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Japanese titles with brand, model, size and condition clear",
      "Honest disclosure of scratches, stains, completeness, working order and original packaging",
      "Delivery method, charges and timing explained up front",
      "Copy written for Japanese app shoppers, not translated catalogue text"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Unique units kept unique, with inventory locks across channels",
      "Grades and condition bands applied consistently, item after item",
      "Category placement matched to how buyers browse and filter",
      "Seasonal architecture, evergreen stock versus campaign pieces"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through and recovery tracking by category and grade",
      "Questions and returns reasons feeding listing fixes",
      "Repricing cadence as resale values move",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — local readiness, seller type and range presentation",
    "Listing, grading and seasonal refreshes included",
    "Pricing and sold-comparable monitoring across Japan resale"
  ],
  [
    "Japanese customer service within platform response expectations",
    "Operational monitoring — dispatch, tracking, delivery and ratings",
    "Returns and dispute handling with root-cause tracking"
  ],
  [
    "Campaign and seasonal listing maintenance",
    "Performance reporting on sell-through, recovery and net proceeds",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from brand names in Japanese and romaji, sizes, condition terms and coupon-era price bands",
    "Title optimization with brand, model and condition terms up front",
    "Attribute and category completeness, which feeds filtering"
  ],
  [
    "Grade consistency buyers learn to trust",
    "Actual-item photography as a click-through factor",
    "Ratings and completed-sale history as standing visibility inputs"
  ],
  [
    "Price position against sold comparables, delivery included",
    "Seasonal listings refreshed ahead of peak windows",
    "Competitor tracking across Yahoo! Auctions, Mercari and Rakuma"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign and coupon-window timing by margin and stock position",
    "Optional promoted visibility where eligible, tested by category",
    "Bundle and multi-item offers where the rules allow them"
  ],
  [
    "Timing built around coupon campaigns and year-end",
    "Condition-first creative and copy for every campaign",
    "New-stock support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against commission, shipping and returns",
    "Budget split across Yahoo! Fleamarket and adjacent channels",
    "Promotion measured against net recovery, not headline sales"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and message-response monitoring",
    "Listing status — flagged, restricted or non-compliant items",
    "Dispatch, tracking and delivery performance tracking"
  ],
  [
    "Returns and disputes with cause analysis by category",
    "Stock age and sell-through monitoring by grade",
    "Resale price monitoring across Japan competitors"
  ],
  [
    "Licence, category and platform-rule maintenance",
    "Seasonal and campaign calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "title": "Sneakers and streetwear"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones, a closed laptop, a phone and a smartwatch on a desk",
    "title": "Phones and gadgets"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "title": "Luxury detail shots"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "A handcrafted product shown in a warm lifestyle setting",
    "title": "Hobby and collectable finds"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Coloured textile samples laid side by side for close condition checks",
    "title": "Fabric condition close-ups"
  },
  {
    "img": "/images/sft-acquisition-2.webp",
    "alt": "A pair of running shoes on a plain background",
    "title": "Sports and outdoor gear"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Packing and shipping bands"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "title": "Anonymous delivery clarity"
  }
];

const creativeLists: string[][] = [
  [
    "The actual item first, never a catalogue stand-in",
    "Flaw close-ups that prevent disputes",
    "Measurements, tags and completeness visuals",
    "Working-order and accessory evidence"
  ],
  [
    "Colour-accurate light across every category",
    "Seasonal and campaign listing creative",
    "Japanese annotations where they genuinely help",
    "Short clips for function-led items where supported"
  ]
];

const journeyLabels = [
  "App search",
  "Coupon check",
  "Condition check",
  "Anonymous delivery"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against sold comparables by grade, delivery included",
      "Evergreen stock beside seasonal and campaign pieces",
      "Repricing planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Actual-item photography that survives comparison",
      "Condition, measurement and completeness clarity",
      "Availability kept honest for one-off stock"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings built on condition honesty, ratings and fast, polite Japanese replies",
      "Delivery and charges explained before purchase",
      "Returns and dispute process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Followers and repeat buyers in your categories",
      "Fresh graded stock listed on a rhythm buyers learn",
      "Seasonal ranges shoppers return for"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Grade and measure",
  "Listings ready",
  "Coupon campaign",
  "Year-end peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Japanese App Resale Calendar",
    "items": [
      "New year clear-outs, spring wardrobe change, golden week, coupon campaigns and year-end ōsōji selling planned ahead",
      "Ranges built around seasonal resale demand",
      "Grading, packing and courier capacity planned against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Campaign pricing with modelled net recovery",
      "Markdown cadence by stock age, not blanket cuts",
      "Sold-comparable monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for campaign windows",
      "Photography and title refresh ahead of peak",
      "Fresh stock supported inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net recovery after commission, shipping and returns",
      "Sell-through quality by category and grade",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Local foundation, seller type, licences, grading, Japanese listings, pricing, photography and shipping. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Japanese keyword research, sold-comparable analysis, plus a margin model with commission, shipping and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around New Year clear-outs, spring wardrobe change, Golden Week, coupon campaigns and year-end ōsōji selling, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix grading, listings, evidence and shipping before pushing campaigns."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign windows and seasonal demand, scaled into graded, ready stock."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and disputes monitored weekly, then scaling — more categories, or Yahoo! Auctions and Mercari."
  }
];

const fitRows = [
  {
    "goal": "Launch compliantly",
    "fit": "Local readiness — a Japanese seller foundation — residence or entity appropriate to your seller type — Japanese settlement and domestic shipping, licences checked first."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Japanese titles, grading honesty, evidence and delivery clarity."
  },
  {
    "goal": "Improve in-app discovery",
    "fit": "Yahoo! Fleamarket search work plus category and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Condition evidence plus presentation plus campaign timing, in that order."
  },
  {
    "goal": "Win seasonal peaks",
    "fit": "Graded stock, content and pricing ready for coupon campaigns and year-end."
  },
  {
    "goal": "Protect ratings",
    "fit": "Fast Japanese answers, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear ageing stock",
    "fit": "Repricing cadence, re-presentation and bundles for aged units."
  },
  {
    "goal": "Expand across Japan resale",
    "fit": "Multi-channel strategy across Yahoo! Auctions, Mercari and Rakuma, one locked inventory."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-rotate",
    "title": "Resale-First Thinking",
    "body": "Yahoo! Fleamarket buyers judge condition and trust before brand; we build listings for that behaviour."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Local presence, seller-type limits and licences are stated up front, before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Grading Discipline",
    "body": "Condition standards applied item after item, so buyers learn what your grades mean."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, answers and disputes monitored weekly, because ratings are resale capital."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Japan Calendar Discipline",
    "body": "New year clear-outs, spring wardrobe change, golden week, coupon campaigns and year-end ōsōji selling planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, recovery, questions and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net recovery after commission, shipping and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Yahoo! Fleamarket alongside Yahoo! Auctions, Mercari and Rakuma, unique stock locked so nothing sells twice."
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
    "name": "Shimokitazawa Vintage Rail",
    "sub": "Yahoo! Fleamarket — vintage fashion",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "gallery": "Shimokitazawa Japanese listing rebuild",
    "challenge": "Strong vintage stock titled in English, unmeasured and invisible in app search.",
    "services": "Japanese search, measurements and photography.",
    "strategy": "Japanese and romaji titles, measurement templates and flaw close-ups on every piece.",
    "result": "More app discovery and fewer size returns.",
    "metrics": [
      {
        "value": "More",
        "label": "Discovery"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Higher",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Nakano Hobby Exchange",
    "sub": "Yahoo! Fleamarket — hobbies and media",
    "img": "/images/dhg-case-vantail.webp",
    "alt": "A backpack, boots, cameras and folded clothing arranged on a wooden surface",
    "gallery": "Nakano channel split plan",
    "challenge": "Rarities and everyday stock all fixed-priced the same way, in the same place.",
    "services": "Channel strategy and pricing.",
    "strategy": "Everyday stock priced for coupon windows here, rarities routed to auction, one inventory lock across both.",
    "result": "Better recovery per item and no double-sales.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Net recovery"
      },
      {
        "value": "Fewer",
        "label": "Double-sales"
      },
      {
        "value": "Faster",
        "label": "Sell-through"
      }
    ]
  },
  {
    "name": "Kichijoji Home Resale",
    "sub": "Yahoo! Fleamarket — home and family",
    "img": "/images/can-ind-home.webp",
    "alt": "Light sofa and shelving beside large windows",
    "gallery": "Kichijoji seasonal listing calendar",
    "challenge": "Seasonal home goods listed late, shipping bands guessed.",
    "services": "Seasonal planning and operations.",
    "strategy": "Spring and year-end calendars, measured shipping bands and bundle offers.",
    "result": "In-season clearance with postage under control.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Clearance"
      },
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Steadier",
        "label": "Margin"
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
    <div className="yfm-card-head">
      <span className="yfm-tile yfm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="yfm-list-card">
      <div className="yfm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function YahooFleamarketJapanSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero yfm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Yahoo! Fleamarket Seller Management</Pill>
              <h1>Yahoo! Fleamarket Japan (Yahoo!フリマ) Seller Management</h1>
              <p className="lead">Yahoo! Fleamarket (Yahoo!フリマ), formerly PayPay Fleamarket, is LY Corporation's flea-market app, where Japanese shoppers buy pre-owned fashion, hobbies, electronics and everyday goods with PayPay balance, points and coupons close at hand. Like its rivals it is consumer-to-consumer at heart, sitting beside Yahoo! Auctions rather than replacing it: fixed prices, app search and condition honesty decide the sale. We help Japan-based resale sellers work that model properly, and we will say plainly when an auction or mall channel fits better.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row yfm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Yahoo! Fleamarket audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="yfm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-fashion.webp"
                  alt="Colourful clothing rails inside a bright fashion store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="yfm-hero-stats">
                {heroStats.map((s) => (
                  <div className="yfm-hero-stat" key={s.label}>
                    <span className="yfm-hero-stat-icon">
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
      <section className="section yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Yahoo! Fleamarket Japan seller challenges we solve</h2>
            <p className="lead">Yahoo! Fleamarket rewards sellers whose grading, evidence and service buyers can trust. Most stalled accounts have a local-foundation, condition or pricing problem long before traffic is the issue.</p>
          </div>
          <div className="yfm-prob-grid">
            {problems.map((pr) => (
              <article className="yfm-prob-card" key={pr.title}>
                <span className="yfm-tile yfm-tile-orange yfm-tile-lg">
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
      <section className="section section-soft yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Yahoo! Fleamarket Japan services</h2>
            <p className="lead">Eight services covering the whole Japan resale operation. On Yahoo! Fleamarket, local readiness, grading and Japanese listings gate everything else, so that is where the work starts.</p>
          </div>
          <div className="yfm-services-grid">
            {services.map((sv) => (
              <article className="yfm-service-card" key={sv.num}>
                <p className="yfm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="yfm-closing">Selling elsewhere in Japan too? See <Link href="/platforms/">all platforms we support</Link> for the wider Japan picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Honest availability for one-off stock and dispatch reliability are the two things that most often hold a resale seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="yfm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Yahoo! Fleamarket Japan.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is item-by-item here, because every unit has its own condition — scratches, stains, completeness, working order and original packaging — and buyers judge the listing before the price.</p>
          </div>
          <div className="yfm-ops-grid">
            {catalogCards.map((c) => (
              <article className="yfm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="yfm-closing">On the last few resale sellers we took on, most listings never stated the flaws buyers were going to ask about anyway. Fixing that is usually free conversion and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Yahoo! Fleamarket search &amp; organic visibility</h2>
            <p className="lead">Yahoo! Fleamarket discovery mixes in-app search, category browsing, campaigns and seasonal demand across fashion, hobbies, electronics, media and everyday goods. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="yfm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Yahoo! Fleamarket campaigns &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on campaign windows, seasonal demand and optional visibility where eligible. Timing them to coupon campaigns and year-end matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="yfm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when the item is one of one. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="yfm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="yfm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="yfm-bullets-card">
            <div className="yfm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="yfm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section yfm-page yfm-navy">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Yahoo! Fleamarket, condition honesty, ratings and fast, polite Japanese replies do much of the selling.</p>
          </div>
          <div className="yfm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="yfm-journey-item">
                <h4 className="yfm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right yfm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="yfm-conv-grid">
            {conversionCards.map((c) => (
              <article className="yfm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list yfm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="yfm-closing yfm-closing-navy">A seller who only trades on campaign discounts quietly trains buyers to wait. Building trusted, full-price demand is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and dispute outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Japan resale year concentrates around New Year clear-outs, spring wardrobe change, Golden Week, coupon campaigns and year-end ōsōji selling. Planning grading, stock and courier capacity around them decides a large share of the year.</p>
          </div>
          <div className="yfm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="yfm-timeline-item">
                <h4 className="yfm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right yfm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="yfm-ops-grid">
            {campaignCards.map((c) => (
              <article className="yfm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="yfm-closing">Peak moments are won on grading and stock preparation, not last-minute price cuts. Treating coupon campaigns and year-end as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Yahoo! Fleamarket Japan growth process</h2>
            <p className="lead">Six steps. Local foundation, licences and grading sit at the front, because nothing else can start until the seller is compliant and stock is honestly described.</p>
          </div>
          <div className="yfm-steps-grid">
            {steps.map((st) => (
              <article className="yfm-step-card" key={st.num}>
                <p className="yfm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="yfm-closing">Promoting thin, evidence-free listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Yahoo! Fleamarket Japan services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="yfm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`yfm-compare-row${i % 2 === 1 ? " yfm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Yahoo! Fleamarket Japan</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="yfm-why-grid">
            {whyUs.map((w) => (
              <article className="yfm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Yahoo! Fleamarket Japan results &amp; case studies</h2>
            <p className="lead">Three resale sellers in Japan with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="yfm-case-grid">
            {cases.map((c) => (
              <article className="yfm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="yfm-case-sub">{c.sub}</p>
                <Image className="yfm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="yfm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="yfm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="yfm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="yfm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="yfm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="yfm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="yfm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row yfm-case-btns">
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
      <section className="section yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Yahoo! Fleamarket Japan FAQs</h2>
            <p className="lead">Eight questions that come up in most Yahoo! Fleamarket Japan conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section yfm-page final-cta-blue yfm-cta">
        <div className="container">
          <h2>Find out what your stock could do on Yahoo! Fleamarket Japan</h2>
          <p className="lead">Book a Yahoo! Fleamarket audit. We will review your local foundation, seller type, licences, grading, Japanese listings, pricing, photography and shipping, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row yfm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Yahoo! Fleamarket audit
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
