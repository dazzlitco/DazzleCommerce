import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Yahoo! Auctions Japan Seller Management | ヤフオク! Agency",
  description: "ヤフオク! seller and store management: Japanese eligibility, lot evidence, starting prices, closing times, ratings and Yahoo! Auctions fees.",
  alternates: { canonical: "https://dazzlecommerce.com/yahoo-auctions-japan-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/yahoo-auctions-japan-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Yahoo! Auctions Japan Seller Management | ヤフオク! Agency",
    description: "ヤフオク! seller and store management: Japanese eligibility, lot evidence, starting prices, closing times, ratings and Yahoo! Auctions fees.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yahoo! Auctions Japan Seller Management | ヤフオク! Agency",
    description: "ヤフオク! seller and store management: Japanese eligibility, lot evidence, starting prices, closing times, ratings and Yahoo! Auctions fees.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Yahoo! Auctions Japan?",
    "a": "Decide first whether you are an individual seller or a ストア (store), because eligibility, fees and tools differ. A Japan-based seller, Japanese listings, domestic dispatch and local settlement through the platform's payment flow are the practical base. Then the craft begins: starting price, closing day and hour, condition evidence and whether bidding or a fixed price suits the lot."
  },
  {
    "q": "Can a foreign company open a ヤフオク! store?",
    "a": "Store opening generally expects a Japanese business presence and the screening that goes with it. Overseas demand often reaches auctions through proxy-buying services, but a proxy bidder is not a seller foundation. If there is no Japanese entity or partner, we will say so before discussing lots."
  },
  {
    "q": "What are Yahoo! Auctions fees?",
    "a": "Individual and store terms differ, and costs can include listing or store charges, a charge on completed sales, optional emphasis options, payment and delivery costs. They change by category and contract, so we model the current schedule against hammer price rather than publish a percentage here."
  },
  {
    "q": "When is 古物商許可 needed?",
    "a": "A business buying used goods to resell in Japan may need the secondhand dealer licence, with categories such as vehicles, parts, watches and precious items attracting particular attention. It is a question for Japanese professional advice at audit stage, not an assumption."
  },
  {
    "q": "Auction, fixed price, or both?",
    "a": "Scarce, hard-to-value lots earn their price from competing bidders; known parts with a going rate often do better at a fixed price with no wait. Many stores run both, and the split is reviewed from completed lots, not ideology."
  },
  {
    "q": "Why do closing times matter so much?",
    "a": "Bidders gather at particular evenings, and automatic extension can keep a contested lot alive. Ending a hobby lot when its collectors are at work, or a part when workshops are shut, quietly caps the hammer price."
  },
  {
    "q": "What does 'junk' (ジャンク) actually protect?",
    "a": "Less than sellers hope. It signals untested or faulty, but known defects, missing parts and what was not checked still belong in the description. Ratings remember the surprise, not the label."
  },
  {
    "q": "Who are the proxy buyers bidding on my lots?",
    "a": "Services that bid and ship for overseas collectors, which is real demand for Japanese hobbies, parts and fashion. Clear domestic delivery terms and honest condition notes serve them and local bidders alike."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gavel",
    "value": "ヤフオク!",
    "label": "Bidding and fixed price"
  },
  {
    "icon": "fa-solid fa-tag",
    "value": "ストア出店",
    "label": "Store route for businesses"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Sunday evening",
    "label": "Closing time is strategy"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "かんたん決済",
    "label": "Platform payment flow"
  }
];

const heroChecks = [
  "Store or individual decided on eligibility and volume — a Japanese entity, screening and licence categories checked before lots are built",
  "Starting prices and closing hours chosen per category, so collectors and workshops are actually present when the clock runs down",
  "Condition evidence strong enough that bidders compete on the lot, not discount it for what you failed to show"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-passport",
    "title": "No Japanese entity, big plans",
    "body": "A store assumed from abroad, then screening, settlement and dispatch end the conversation."
  },
  {
    "icon": "fa-solid fa-file-shield",
    "title": "Everything auctioned",
    "body": "Common parts waiting a week for a bid when a fixed price would have sold them on Tuesday."
  },
  {
    "icon": "fa-solid fa-gavel",
    "title": "Starting price as a wish",
    "body": "Opening at the hoped-for hammer price, so nobody makes the first bid and the lot looks unwanted."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Closing at the wrong hour",
    "body": "Hobby lots ending on a weekday morning; workshop parts ending on a holiday."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "ジャンク used as a shield",
    "body": "Known faults left unstated behind one word, and ratings paying for it."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Serial numbers hidden",
    "body": "Watch, camera and part buyers asked to bid without the identifiers they value by."
  },
  {
    "icon": "fa-solid fa-circle-exclamation",
    "title": "Compatibility left vague",
    "body": "Part numbers, model years and fitment missing, so the right bidder never finds the lot."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Relisting without learning",
    "body": "The same title, price and photographs sent round again after no bids."
  },
  {
    "icon": "fa-solid fa-user-slash",
    "title": "Ratings treated as decoration",
    "body": "Slow dispatch and terse replies in a market where evaluation history is read before bidding."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping terms as an afterthought",
    "body": "Bulky lots with no size, weight or collection terms until the winner asks."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Proxy demand misunderstood",
    "body": "Overseas collector interest via proxies ignored in titles and condition notes."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "One lot, two channels",
    "body": "A unit under bids here and fixed-priced on Mercari at the same time."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "ヤフオク! Store and Account Setup",
    "body": "Individual versus ストア, screening readiness, categories and the operating rules that follow.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Lot Building and Condition Files",
    "body": "Identifiers, testing notes, defects, accessories and provenance recorded per lot."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Search Titles for Bidders",
    "body": "Part numbers, 型番, katakana and romaji, era and compatibility terms collectors actually type.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Starting Price and Clock Strategy",
    "body": "Opening bids, fixed-price options, duration and closing evenings set by category.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Collector and Seasonal Calendars",
    "body": "Bonus seasons, New Year, Golden Week and category events planned into lot timing."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Macro and Serial Photography",
    "body": "Dials, movements, plates, connectors and flaws shot close enough to bid on.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Bidder Questions and Ratings",
    "body": "Specific Japanese answers during the auction and dispatch that protects evaluation history.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Hammer-Price Analysis",
    "body": "Completed lots, no-bid causes and relist decisions, plus what belongs on Yahoo!フリマ instead.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Completed-lot research",
    "items": [
      "Hammer prices for the same model, grade and completeness",
      "Which evenings and durations drew competing bidders",
      "Licence and restricted-category checks per line"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "The lot description",
    "items": [
      "Model, serial or part number and compatibility up front",
      "What was tested, what was not, and known faults in plain Japanese",
      "Accessories, box, papers and provenance where they exist",
      "Delivery size, cost basis and collection terms before bidding"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue of lots",
    "items": [
      "Scarce pieces auctioned, known-rate stock fixed-priced",
      "Parts grouped by fitment so workshops can browse",
      "One record per physical unit, locked against other channels",
      "Collections released in a sequence, not dumped"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Learning from the clock",
    "items": [
      "No-bid lots diagnosed before any relist",
      "Questions during bidding folded into templates",
      "Starting prices adjusted from evidence, not pride",
      "Ratings comments reviewed for packing and disclosure"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Live lots and bidder questions checked through the day",
    "Closings watched on the evenings that matter",
    "Winners contacted and payment status followed"
  ],
  [
    "Dispatch within the promised window, bulky lots arranged early",
    "Cancellations and non-payment handled under platform rules",
    "Ratings and evaluation comments monitored"
  ],
  [
    "Relist queue decided from no-bid causes",
    "Fixed-price stock kept accurate beside auctions",
    "Weekly hammer-price and fees report in yen"
  ]
];

const organicLists: string[][] = [
  [
    "型番 and part numbers exactly as stamped",
    "Katakana, kanji and romaji for maker and model",
    "Era, size and compatibility words in the title"
  ],
  [
    "Category placement collectors browse, not the nearest guess",
    "First photograph identifying the lot at thumbnail size",
    "Evaluation history that lets bidders bid early"
  ],
  [
    "Closing day matched to the audience",
    "Collections sequenced so lots support each other",
    "Mercari and eBay completed prices watched for drift"
  ]
];

const paidLists: string[][] = [
  [
    "Optional listing emphasis only on lots with proven bidder depth",
    "Fixed-price options for buyers who will not wait",
    "Store campaigns where the contract and category allow"
  ],
  [
    "Bonus-season and holiday timing for discretionary lots",
    "Better macro photographs before any paid emphasis",
    "Rare lots separated from commodity relists"
  ],
  [
    "Fees modelled against expected hammer price",
    "Spend cut when the problem is starting price, not reach",
    "Results counted in yen after charges and delivery"
  ]
];

const healthLists: string[][] = [
  [
    "Evaluation ratings and the comments behind them",
    "Removed or restricted lots and why",
    "Non-payment, cancellations and bidder disputes"
  ],
  [
    "Dispatch speed on closing-heavy weekends",
    "No-bid rate by category and starting price",
    "Hammer prices against Mercari and overseas demand"
  ],
  [
    "Licence categories, store terms and rule changes",
    "Courier congestion around holidays",
    "Exceptions with a named owner each week"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "title": "Watches and dials"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A phone, tablet, mouse, stylus and earbuds case laid out on a desk",
    "title": "Cameras and lenses"
  },
  {
    "img": "/images/can-ind-auto.webp",
    "alt": "Car accessories arranged for an online listing",
    "title": "Parts and fitment"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "A handcrafted product shown in a warm lifestyle setting",
    "title": "Figures and first pressings"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "title": "Vintage clothing"
  },
  {
    "img": "/images/1688-tile-main.webp",
    "alt": "A plain white ceramic bowl photographed on a light background",
    "title": "Audio and connectors"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Bulky lots and collection"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "title": "Papers and provenance"
  }
];

const creativeLists: string[][] = [
  [
    "Serial plates and model stamps legible",
    "Macro defects rather than flattering distance",
    "Movement, lens glass and connector close-ups",
    "Accessories and papers laid out"
  ],
  [
    "Scale reference for small parts",
    "Power-on or test evidence where claimed",
    "Packing shown for fragile lots",
    "No filter that changes the colour bidders judge"
  ]
];

const journeyLabels = [
  "Search the 型番",
  "Inspect the macros",
  "Bid before closing",
  "かんたん決済"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Opening bid",
    "items": [
      "Low enough to start, honest about value",
      "Fixed price where the rate is known",
      "Reserve thinking replaced by evidence"
    ]
  },
  {
    "title": "Evidence",
    "items": [
      "Identifiers and faults before adjectives",
      "Tested and untested separated",
      "Delivery terms visible pre-bid"
    ]
  },
  {
    "title": "The clock",
    "items": [
      "Evenings matched to collectors or workshops",
      "Duration long enough to be found",
      "Automatic extension left to do its work"
    ]
  },
  {
    "title": "After the hammer",
    "items": [
      "Winner contacted promptly",
      "Packed as photographed",
      "Rating earned, then the next lot benefits"
    ]
  }
];

const campaignTimeline = [
  "Research hammers",
  "Build lots",
  "Choose the clock",
  "Bidding week",
  "Closing evening",
  "Relist or retire"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Japan's bidding calendar",
    "items": [
      "Summer and winter bonus seasons, New Year, Golden Week and category events",
      "Collector pay cycles noted for discretionary lots",
      "Workshop holidays avoided for parts"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price mechanics",
    "items": [
      "Starting bids from completed lots",
      "Fixed-price lines reviewed against hammers",
      "Collections sequenced to build bidder lists"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Attention",
    "items": [
      "Macro photography refreshed before peak lots",
      "Titles carrying the numbers bidders search",
      "Store followers told what closes when"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-closing",
    "items": [
      "Yen after store, sales and delivery charges",
      "No-bid causes named honestly",
      "Next season's lot list built from evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Entity and licence audit",
    "body": "Japanese presence, store screening, 古物商許可 categories, ratings and existing lots. No foundation, no false start."
  },
  {
    "num": "02",
    "title": "Hammer research",
    "body": "Completed prices, bidder depth and closing patterns for your exact categories."
  },
  {
    "num": "03",
    "title": "Lot architecture",
    "body": "What auctions, what fixed-prices, what goes to Yahoo!フリマ, and in what sequence."
  },
  {
    "num": "04",
    "title": "Build and list",
    "body": "Condition files, macros, Japanese titles and delivery terms."
  },
  {
    "num": "05",
    "title": "Work the clock",
    "body": "Questions answered live, closings watched, winners dispatched fast."
  },
  {
    "num": "06",
    "title": "Compound the ratings",
    "body": "Evaluation history and bidder lists turn into earlier, braver bids."
  }
];

const fitRows = [
  {
    "goal": "Open a store properly",
    "fit": "Entity, screening, categories and licence advice first."
  },
  {
    "goal": "End no-bid lots",
    "fit": "Starting price, title numbers and closing hour fixed together."
  },
  {
    "goal": "Reach collectors",
    "fit": "型番, era and provenance in searchable Japanese."
  },
  {
    "goal": "Sell parts to workshops",
    "fit": "Fitment, part numbers and fixed prices where waiting helps nobody."
  },
  {
    "goal": "Time bonus season",
    "fit": "Discretionary lots ready when bidders are flush."
  },
  {
    "goal": "Protect evaluation history",
    "fit": "Disclosure, dispatch and replies that earn ratings."
  },
  {
    "goal": "Clear a collection",
    "fit": "Sequenced lots rather than one overwhelming dump."
  },
  {
    "goal": "Add fixed-price apps",
    "fit": "Yahoo!フリマ or Mercari with a strict unit lock."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-rotate",
    "title": "Clock literacy",
    "body": "Closing evenings chosen per audience, not by default."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Evidence over adjectives",
    "body": "Serials, tests and faults bidders can price."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Store-route honesty",
    "body": "Entity and licence questions before lot building."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "No-bid diagnosis",
    "body": "Relists change something material or do not happen."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Japanese bidder service",
    "body": "Questions answered while the auction is live."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Proxy-aware",
    "body": "Overseas collector demand recognised in lot detail."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Yen-after-fees reporting",
    "body": "Hammer price is vanity; settlement is the number."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channel triage",
    "body": "Auctions for scarcity, fixed price for known rates."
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
    "name": "Illustrative: Akihabara audio lots",
    "sub": "ヤフオク! — vintage audio",
    "img": "/images/aus-ind-jewelry.webp",
    "alt": "Delicate necklaces and earrings laid out for display",
    "gallery": "Test notes and connector macros",
    "challenge": "Amplifiers listed as ジャンク with no word on what had been checked.",
    "services": "Condition files and photography.",
    "strategy": "Tested and untested separated, serials shown, closings moved to collector evenings.",
    "result": "Illustrative aim: bidders pricing the unit, not the uncertainty.",
    "metrics": [
      {
        "value": "Clear",
        "label": "Test status"
      },
      {
        "value": "Timed",
        "label": "Closing evening"
      },
      {
        "value": "Priced",
        "label": "By competition"
      }
    ]
  },
  {
    "name": "Illustrative: Osaka parts store",
    "sub": "ヤフオク!ストア — vehicle parts",
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "gallery": "Fitment and fixed-price split",
    "challenge": "Known-rate parts waiting through auctions while workshops needed them now.",
    "services": "Store setup and lot architecture.",
    "strategy": "Part numbers and fitment in titles; scarce parts auctioned, common ones fixed.",
    "result": "Illustrative aim: speed for workshops, competition for rarities.",
    "metrics": [
      {
        "value": "Fixed",
        "label": "Known rates"
      },
      {
        "value": "Auctioned",
        "label": "Scarce parts"
      },
      {
        "value": "Found",
        "label": "By part number"
      }
    ]
  },
  {
    "name": "Illustrative: Kyoto collection sale",
    "sub": "ヤフオク! — hobbies and media",
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic inspecting a car engine in a workshop",
    "gallery": "Sequenced collection lots",
    "challenge": "A lifetime collection dumped in one week, bidders forced to choose.",
    "services": "Sequencing and hammer research.",
    "strategy": "Lots released by theme across bonus season with provenance notes.",
    "result": "Illustrative aim: bidder lists building from lot to lot.",
    "metrics": [
      {
        "value": "Sequenced",
        "label": "By theme"
      },
      {
        "value": "Documented",
        "label": "Provenance"
      },
      {
        "value": "Watched",
        "label": "Closing nights"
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
              <Pill icon="fa-solid fa-store">ヤフオク! lots, worked to the clock</Pill>
              <h1>Yahoo! Auctions Japan Seller Management — Stores, Lots and Closing Times</h1>
              <p className="lead">Yahoo!オークション, universally ヤフオク!, is where Japan bids on watches, cameras, parts, figures and vintage clothing — and where a store can also fix a price and skip the wait. The money is made in the details bidders trust: 型番 in the title, serials in the photographs, faults stated, and a closing evening when collectors are actually watching. We run lots for eligible Japanese sellers and stores, and we are blunt about entity and licence requirements first.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row yau-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit my ヤフオク! lots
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
            <h2>Why lots close with no bids</h2>
            <p className="lead">Usually the opening price, the closing hour or the missing serial number — not a shortage of bidders in Japan. These are the twelve faults we find first.</p>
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
            <h2>Store, lots, clock and ratings</h2>
            <p className="lead">Eight services built around how bidding actually behaves, from ストア screening to the relist decision nobody enjoys.</p>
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
          <p className="yau-closing">Deciding between auctions, fixed-price apps and a mall shop? See <Link href="/platforms/">all platforms we support</Link> before stock is committed to the wrong clock.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Live lots need daily attention</h2>
            <p className="lead">Questions arrive during bidding, winners expect prompt contact, and ratings are written after dispatch. That rhythm is the job.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="yau-closing">Underneath sits our <Link href="/ecommerce-management/">eCommerce management</Link> method, adapted to closing evenings and evaluation history.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Lots bidders can value without guessing</h2>
            <p className="lead">How to sell on Yahoo! Auctions Japan is mostly disclosure: identifiers, tests, faults and delivery terms, in Japanese, before the first bid.</p>
          </div>
          <div className="yau-ops-grid">
            {catalogCards.map((c) => (
              <article className="yau-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="yau-closing">A bidder who cannot see the serial plate discounts the lot. Showing it is the cheapest price increase on the platform.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Found by 型番, part number and era</h2>
            <p className="lead">Collectors and workshops search numbers, not adjectives. Titles and categories are built for those exact strings.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="yau-closing">Google is a separate discipline, covered on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Emphasis options, bonus seasons and restraint</h2>
            <p className="lead">Yahoo! Auctions fees and optional emphasis only pay on lots with bidder depth. Timing a discretionary lot into bonus season usually beats paying to shout in a quiet week.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="yau-closing">Wider paid media sits on our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; the auction clock is handled here.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Macros of dials, plates and connectors</h2>
            <p className="lead">Bidders zoom. Eight kinds of photograph decide whether they bid early or watch cautiously.</p>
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
          <p className="yau-closing">Studio method on the <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page, pointed at serials and defects.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section yau-page yau-navy">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From watcher to competing bidder</h2>
            <p className="lead">You cannot make people bid. You can remove every reason to discount: uncertainty, vague delivery and a closing time nobody attends.</p>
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
          <p className="yau-closing yau-closing-navy">The first bid is psychological. An opening price that invites it often finishes higher than one that defends your pride.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Evaluation history and store standing</h2>
            <p className="lead">Ratings, non-payment, restricted lots and rule changes — monitored because bidders read them before they bid.</p>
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
            <h2>Bonus seasons and collector evenings</h2>
            <p className="lead">Japanese bidding swells when bonuses land and collectors are home. Lots prepared for those windows meet more competition.</p>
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
          <p className="yau-closing">A great lot closing on the wrong morning is a gift to the one bidder who noticed.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Six stages from entity check to ratings</h2>
            <p className="lead">Eligibility and licence first, hammer research second, photography only once the lot deserves it.</p>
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
          <p className="yau-closing">Relisting an unchanged lot is not persistence. It is the same experiment expecting kinder bidders.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section yau-page">
        <div className="container">
          <div className="yau-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>What are you trying to move?</h2>
            <p className="lead">A store opening, a parts catalogue, a collection — each row is a different job.</p>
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
            <h2>Why stores trust us with the clock</h2>
            <p className="lead">We read completed lots, state faults plainly and will tell you when fixed price beats bidding.</p>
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
            <h2>Illustrative ヤフオク! engagements</h2>
            <p className="lead">Audio, parts and a collection sale — labelled patterns, no invented hammer prices.</p>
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
            <h2>Yahoo! Auctions fees, stores and eligibility</h2>
            <p className="lead">How to sell on Yahoo! Auctions Japan, what a store requires and what it costs. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section yau-page final-cta-blue yau-cta">
        <div className="container">
          <h2>What would your lots hammer at, properly built?</h2>
          <p className="lead">Send the categories and where the seller is based. We will check store eligibility, licence exposure, completed prices, titles and closing times, and tell you which lots should auction, which should fix a price and which should not list yet.</p>
          <div className="btn-row yau-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit my ヤフオク! lots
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
