import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Yahoo! Auctions Japan Seller Management | ヤフオク! Auction Agency",
  description: "Yahoo! Auctions Japan (Yahoo!オークション / ヤフオク!) seller management: Japanese entity readiness, auction and fixed-price strategy, condition evidence, ratings and compliance.",
  alternates: { canonical: "https://dazzlecommerce.com/yahoo-auctions-japan-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/yahoo-auctions-japan-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Yahoo! Auctions Japan Seller Management | ヤフオク! Auction Agency",
    description: "Yahoo! Auctions Japan (Yahoo!オークション / ヤフオク!) seller management: Japanese entity readiness, auction and fixed-price strategy, condition evidence, ratings and compliance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yahoo! Auctions Japan Seller Management | ヤフオク! Auction Agency",
    description: "Yahoo! Auctions Japan (Yahoo!オークション / ヤフオク!) seller management: Japanese entity readiness, auction and fixed-price strategy, condition evidence, ratings and compliance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can an overseas seller trade on Yahoo! Auctions Japan?",
    "a": "Not directly in any practical way. Yahoo!オークション assumes a Japanese seller, Japanese-language service, domestic delivery and local settlement; overseas buyers often arrive through proxies, which is not a seller foundation. We work with Japan-based sellers and stores."
  },
  {
    "q": "Individual account or a store?",
    "a": "It depends on volume and what you sell. A store (ストア出店) suits a real business with a Japanese entity; individual selling has different limits and expectations. We map your stock and volume to the current rules before recommending either."
  },
  {
    "q": "Do we need a secondhand dealer licence?",
    "a": "Quite possibly. Buying and reselling used goods as a business in Japan can require 古物商許可, and categories such as vehicles, parts and luxury add their own rules. It is checked at audit stage with proper advice, never assumed away."
  },
  {
    "q": "Auction or fixed price?",
    "a": "Item by item. Rare, hard-to-price pieces often do better with competitive bidding and a considered start; commodity stock usually belongs at a researched fixed price. End day and time, duration and relisting are planned, not left to defaults."
  },
  {
    "q": "How do Yahoo! Auctions fees work?",
    "a": "Plan in general terms around sales commission, store or optional listing and promotion charges where they apply, plus shipping. Terms differ by seller type and category and change, so net proceeds are modelled on your current terms."
  },
  {
    "q": "How are payment and delivery handled?",
    "a": "Through the platform's payment routes and domestic delivery options, including anonymous delivery where eligible, which is why a Japanese foundation matters. Non-paying bidders and relisting are part of operations, planned for rather than lamented."
  },
  {
    "q": "Who owns the account and rating history?",
    "a": "You do, always. Ratings are hard-won capital on ヤフオク! and they sit with your Japan-based seller. We operate with the access you grant; documentation stays with you."
  },
  {
    "q": "Can you run auctions alongside Yahoo! Fleamarket and eBay?",
    "a": "Yes — rarities to auction, everyday stock to fixed-price apps, export-worthy pieces considered for eBay, all on one locked inventory. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gavel",
    "value": "Auctions",
    "label": "ヤフオク! bidding"
  },
  {
    "icon": "fa-solid fa-tag",
    "value": "Fixed price",
    "label": "Buy-now alongside bids"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Japan-based",
    "label": "Entity or residence"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Ratings",
    "label": "History bidders check"
  }
];

const heroChecks = [
  "Honest model first: Yahoo! Auctions is domestic Japanese trade — residence or a Japanese entity for a store, Japanese service and secondhand-licence questions come before the first listing",
  "Auction or fixed price chosen item by item, with starting prices, end times and condition evidence planned rather than guessed",
  "Returns modelled after sales commission, shipping and non-paying-bidder risk, so a headline hammer price becomes real money"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-passport",
    "title": "No Japan foundation",
    "body": "Proxy-buyer logic applied to selling, with no entity, settlement or shipping."
  },
  {
    "icon": "fa-solid fa-file-shield",
    "title": "Licence question unasked",
    "body": "Used-goods business started without checking 古物商許可 and category rules."
  },
  {
    "icon": "fa-solid fa-gavel",
    "title": "Everything auctioned",
    "body": "Commodity stock starting at one yen, ending where it ends, margin and all."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "End times by default",
    "body": "Auctions closing when collectors are asleep or at work."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Titles collectors cannot search",
    "body": "Missing model numbers, Japanese maker names and era terms."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Evidence-free photos",
    "body": "No serial, movement, dial, port or flaw close-ups for bidders to judge."
  },
  {
    "icon": "fa-solid fa-circle-exclamation",
    "title": "Working order vague",
    "body": "Untested, as-is and junk used loosely, so bidders price in the worst."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ratings left to chance",
    "body": "Slow shipping and terse replies eroding the history bidders check first."
  },
  {
    "icon": "fa-solid fa-user-slash",
    "title": "Non-paying bidders unplanned",
    "body": "No relisting, blocking or second-chance routine when a winner vanishes."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fragile shipping guessed",
    "body": "Cameras, watches and parts packed like clothing, claims included."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Unique stock double-sold",
    "body": "One rarity live at auction and on a flea-market app simultaneously."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Hammer prices never reviewed",
    "body": "No record of what starts, times and evidence actually achieved."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Yahoo! Auctions Japan Account Management",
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
    "title": "Yahoo! Auctions Search & Discovery",
    "body": "Keyword research for model numbers, Japanese and romaji maker names, era and condition terms collectors actually use.",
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
    "body": "New year, golden week, summer and winter bonus seasons, hobby release cycles and year-end collecting, planned with stock graded and ready."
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
    "body": "Sell-through, recovery and stock age, plus a route across Yahoo! Fleamarket, Mercari and eBay for export.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from model numbers, Japanese and romaji maker names, era and condition terms collectors actually use",
      "Sold-comparable and price analysis by grade, not asking prices",
      "Category, condition and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Japanese titles with brand, model, size and condition clear",
      "Honest disclosure of working order, scratches, completeness, provenance, servicing and original box or papers",
      "Delivery method, charges and timing explained up front",
      "Copy written for Japanese bidders and collectors, not translated catalogue text"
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
    "Keyword research from model numbers, Japanese and romaji maker names, era and condition terms collectors actually use",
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
    "Competitor tracking across Yahoo! Fleamarket, Mercari and eBay for export"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign and coupon-window timing by margin and stock position",
    "Optional promoted visibility where eligible, tested by category",
    "Bundle and multi-item offers where the rules allow them"
  ],
  [
    "Timing built around bonus seasons and year-end",
    "Condition-first creative and copy for every campaign",
    "New-stock support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against commission, shipping and returns",
    "Budget split across Yahoo! Auctions and adjacent channels",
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
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "title": "Watches and jewellery"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A phone, tablet, mouse, stylus and earbuds case laid out on a desk",
    "title": "Cameras and electronics"
  },
  {
    "img": "/images/can-ind-auto.webp",
    "alt": "Car accessories arranged for an online listing",
    "title": "Car and motorcycle parts"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "A handcrafted product shown in a warm lifestyle setting",
    "title": "Antiques and collectables"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "title": "Luxury evidence detail"
  },
  {
    "img": "/images/1688-tile-main.webp",
    "alt": "A plain white ceramic bowl photographed on a light background",
    "title": "Ceramics and craft"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Fragile packing and dispatch"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "title": "Delivery and claims clarity"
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
  "Collector search",
  "Evidence check",
  "Bidding",
  "Payment and delivery"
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
      "Ratings built on condition evidence, rating history and precise Japanese answers",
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
  "Grade and evidence",
  "Listings ready",
  "Auction window",
  "Bonus-season peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Japanese Auction Calendar",
    "items": [
      "New year, golden week, summer and winter bonus seasons, hobby release cycles and year-end collecting planned ahead",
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
    "body": "A twelve-month plan around New Year, Golden Week, summer and winter bonus seasons, hobby release cycles and year-end collecting, with named owners and target metrics."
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
    "body": "Ratings, delivery and disputes monitored weekly, then scaling — more categories, or Yahoo! Fleamarket and Mercari."
  }
];

const fitRows = [
  {
    "goal": "Launch compliantly",
    "fit": "Local readiness — Japanese residence for individual selling or a Japanese entity for a store, Japanese settlement and domestic shipping, licences checked first."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Japanese titles, grading honesty, evidence and delivery clarity."
  },
  {
    "goal": "Improve in-app discovery",
    "fit": "Yahoo! Auctions search work plus category and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Condition evidence plus presentation plus campaign timing, in that order."
  },
  {
    "goal": "Win seasonal peaks",
    "fit": "Graded stock, content and pricing ready for bonus seasons and year-end."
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
    "fit": "Multi-channel strategy across Yahoo! Fleamarket, Mercari and eBay for export, one locked inventory."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-rotate",
    "title": "Resale-First Thinking",
    "body": "Yahoo! Auctions buyers judge condition and trust before brand; we build listings for that behaviour."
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
    "body": "New year, golden week, summer and winter bonus seasons, hobby release cycles and year-end collecting planned well ahead rather than reactively."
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
    "body": "Yahoo! Auctions alongside Yahoo! Fleamarket, Mercari and eBay for export, unique stock locked so nothing sells twice."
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
    "name": "Ginza Watch Cabinet",
    "sub": "Yahoo! Auctions — vintage watches",
    "img": "/images/aus-ind-jewelry.webp",
    "alt": "Delicate necklaces and earrings laid out for display",
    "gallery": "Ginza evidence-first auction listings",
    "challenge": "Fine watches, thin evidence: no movement or dial close-ups, servicing unstated, auctions ending at odd hours.",
    "services": "Photography, Japanese listings and auction timing.",
    "strategy": "Evidence templates, honest condition language and end times matched to collector behaviour.",
    "result": "Stronger bidding depth on rare pieces.",
    "metrics": [
      {
        "value": "Deeper",
        "label": "Bidding"
      },
      {
        "value": "Higher",
        "label": "Hammer prices"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      }
    ]
  },
  {
    "name": "Nakano Camera Exchange",
    "sub": "Yahoo! Auctions — cameras and lenses",
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "gallery": "Nakano grading and start-price plan",
    "challenge": "Tested and untested bodies described the same way, so bidders discounted everything.",
    "services": "Grading, pricing and operations.",
    "strategy": "Tested, as-is and parts grades kept separate, fixed price for commodity bodies, auction for rarities.",
    "result": "Better recovery and fewer returns.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Net recovery"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Yokohama Parts Yard",
    "sub": "Yahoo! Auctions — vehicle parts",
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic inspecting a car engine in a workshop",
    "gallery": "Yokohama fitment and shipping rebuild",
    "challenge": "Good parts, missing fitment and model terms, fragile shipping guessed.",
    "services": "Catalogue, search and fulfilment.",
    "strategy": "Model and fitment titles in Japanese, measured shipping and a non-paying-bidder routine.",
    "result": "More qualified bids and fewer claims.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified bids"
      },
      {
        "value": "Fewer",
        "label": "Claims"
      },
      {
        "value": "Faster",
        "label": "Relisting"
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
    <div className="yau-card-head">
      <span className="yau-tile yau-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="yau-list-card">
      <div className="yau-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function YahooAuctionsJapanSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero yau-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Yahoo! Auctions Seller Management</Pill>
              <h1>Yahoo! Auctions Japan (Yahoo!オークション) Seller Management</h1>
              <p className="lead">Yahoo! Auctions (Yahoo!オークション, widely called ヤフオク!) is Japan's long-standing auction marketplace, where collectors, hobbyists and bargain hunters bid on rare media, watches, cameras, car and motorcycle parts, antiques and everyday used goods — alongside plenty of fixed-price listings. Auctions reward evidence and timing: condition proof, starting-price judgement and an unblemished rating history move the final bid more than adjectives do. We help Japan-based sellers and stores run that model deliberately, and we are honest about the local entity, licence and Japanese-service foundation it needs.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row yau-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Yahoo! Auctions audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="yau-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dhg-case-vantail.webp"
                  alt="A backpack, boots, cameras and folded clothing arranged on a wooden surface"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="yau-hero-stats">
                {heroStats.map((s) => (
                  <div className="yau-hero-stat" key={s.label}>
                    <span className="yau-hero-stat-icon">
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
      <section className="section yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Yahoo! Auctions Japan seller challenges we solve</h2>
            <p className="lead">Yahoo! Auctions rewards sellers whose grading, evidence and service buyers can trust. Most stalled accounts have a local-foundation, condition or pricing problem long before traffic is the issue.</p>
          </div>
          <div className="yau-prob-grid">
            {problems.map((pr) => (
              <article className="yau-prob-card" key={pr.title}>
                <span className="yau-tile yau-tile-orange yau-tile-lg">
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
      <section className="section section-soft yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Yahoo! Auctions Japan services</h2>
            <p className="lead">Eight services covering the whole Japan resale operation. On Yahoo! Auctions, local readiness, grading and Japanese listings gate everything else, so that is where the work starts.</p>
          </div>
          <div className="yau-services-grid">
            {services.map((sv) => (
              <article className="yau-service-card" key={sv.num}>
                <p className="yau-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="yau-closing">Selling elsewhere in Japan too? See <Link href="/platforms/">all platforms we support</Link> for the wider Japan picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Honest availability for one-off stock and dispatch reliability are the two things that most often hold a resale seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="yau-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Yahoo! Auctions Japan.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is item-by-item here, because every unit has its own condition — working order, scratches, completeness, provenance, servicing and original box or papers — and buyers judge the listing before the price.</p>
          </div>
          <div className="yau-ops-grid">
            {catalogCards.map((c) => (
              <article className="yau-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="yau-closing">On the last few resale sellers we took on, most listings never stated the flaws buyers were going to ask about anyway. Fixing that is usually free conversion and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Yahoo! Auctions search &amp; organic visibility</h2>
            <p className="lead">Yahoo! Auctions discovery mixes in-app search, category browsing, campaigns and seasonal demand across collectables, watches, cameras, vehicle parts, antiques, media and used goods. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="yau-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Yahoo! Auctions campaigns &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on campaign windows, seasonal demand and optional visibility where eligible. Timing them to bonus seasons and year-end matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="yau-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when the item is one of one. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="yau-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="yau-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="yau-bullets-card">
            <div className="yau-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="yau-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section yau-page yau-navy">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Yahoo! Auctions, condition evidence, rating history and precise Japanese answers do much of the selling.</p>
          </div>
          <div className="yau-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="yau-journey-item">
                <h4 className="yau-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right yau-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="yau-conv-grid">
            {conversionCards.map((c) => (
              <article className="yau-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list yau-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="yau-closing yau-closing-navy">A seller who only trades on campaign discounts quietly trains buyers to wait. Building trusted, full-price demand is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  yau-page">
        <div className="container">
          <div className="yau-head">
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
      <section className="section yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Japan resale year concentrates around New Year, Golden Week, summer and winter bonus seasons, hobby release cycles and year-end collecting. Planning grading, stock and courier capacity around them decides a large share of the year.</p>
          </div>
          <div className="yau-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="yau-timeline-item">
                <h4 className="yau-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right yau-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="yau-ops-grid">
            {campaignCards.map((c) => (
              <article className="yau-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="yau-closing">Peak moments are won on grading and stock preparation, not last-minute price cuts. Treating bonus seasons and year-end as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Yahoo! Auctions Japan growth process</h2>
            <p className="lead">Six steps. Local foundation, licences and grading sit at the front, because nothing else can start until the seller is compliant and stock is honestly described.</p>
          </div>
          <div className="yau-steps-grid">
            {steps.map((st) => (
              <article className="yau-step-card" key={st.num}>
                <p className="yau-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="yau-closing">Promoting thin, evidence-free listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Yahoo! Auctions Japan services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="yau-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`yau-compare-row${i % 2 === 1 ? " yau-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Yahoo! Auctions Japan</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="yau-why-grid">
            {whyUs.map((w) => (
              <article className="yau-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Yahoo! Auctions Japan results &amp; case studies</h2>
            <p className="lead">Three resale sellers in Japan with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="yau-case-grid">
            {cases.map((c) => (
              <article className="yau-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="yau-case-sub">{c.sub}</p>
                <Image className="yau-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="yau-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="yau-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="yau-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="yau-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="yau-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="yau-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="yau-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row yau-case-btns">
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
      <section className="section yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Yahoo! Auctions Japan FAQs</h2>
            <p className="lead">Eight questions that come up in most Yahoo! Auctions Japan conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section yau-page final-cta-blue yau-cta">
        <div className="container">
          <h2>Find out what your stock could do on Yahoo! Auctions Japan</h2>
          <p className="lead">Book a Yahoo! Auctions audit. We will review your local foundation, seller type, licences, grading, Japanese listings, pricing, photography and shipping, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row yau-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Yahoo! Auctions audit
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
