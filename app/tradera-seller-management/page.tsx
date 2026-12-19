import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tradera Seller Management | Swedish Auctions Agency",
  description: "Tradera seller management in Sweden: auction timing, Swedish lot text, condition evidence and fees modelled net. Book an audit of your stock first.",
  alternates: { canonical: "https://dazzlecommerce.com/tradera-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tradera-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Tradera Seller Management | Swedish Auctions Agency",
    description: "Tradera seller management in Sweden: auction timing, Swedish lot text, condition evidence and fees modelled net. Book an audit of your stock first.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tradera Seller Management | Swedish Auctions Agency",
    description: "Tradera seller management in Sweden: auction timing, Swedish lot text, condition evidence and fees modelled net. Book an audit of your stock first.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Tradera, step by step?",
    "a": "Register, verify identity, choose private or business status honestly, then list each object as an auction or fixed-price item with Swedish text, real photographs, postage and payment terms. After the hammer falls, confirm payment through the approved route, pack for the carrier you promised, and keep tracking until delivery is settled."
  },
  {
    "q": "What are Tradera seller fees?",
    "a": "Tradera seller fees generally combine a sales commission with optional listing upgrades, payment costs and your postage and packing; amounts vary by category and seller type. Check the current rate card before pricing, and model relists and unpaid bids too — the hammer price is never the net."
  },
  {
    "q": "Who can sell on Tradera — what is the eligibility?",
    "a": "Swedish private sellers and registered businesses can be eligible, but identity, payout, category and consumer-law requirements differ between them. Regular trading must be declared as business activity; a private account used as a shop invites removal and tax trouble."
  },
  {
    "q": "Auction, Buy Now, or both?",
    "a": "Let scarce Gustavsberg, silver or vinyl find its price between bidders; put known-value, repeatable pieces at a fixed price. Opening bid, duration and Sunday-evening endings are levers we test by category, not defaults we accept."
  },
  {
    "q": "Will English listings reach Swedish collectors?",
    "a": "Poorly. Searchers type Swedish maker, material and era words — allmoge, stengods, mässing, retro — and filter by category. We write titles the way collectors search, then explain condition in plain Swedish."
  },
  {
    "q": "What about moms (VAT) and DAC7 reporting?",
    "a": "A business may owe Swedish VAT, EU distance-selling rules can bite on cross-border parcels, and DAC7 means platforms report qualifying seller income to Skatteverket. Take Swedish tax advice; a payout from Tradera is not a tax exemption."
  },
  {
    "q": "Is there escrow protecting my auction?",
    "a": "Do not assume a universal escrow. Use the payment and buyer-protection routes Tradera currently offers, refuse external payment links in messages, verify the address, and send valuable lots tracked and insured where sensible."
  },
  {
    "q": "Which lots will you refuse?",
    "a": "Counterfeit watches, unmarked precious-metal claims, unsafe electrics, stolen-goods risks and restricted categories. If provenance is unknown we write unknown — an adjective is not authentication."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gavel",
    "value": "Auctions",
    "label": "Bids, not just baskets"
  },
  {
    "icon": "fa-solid fa-gem",
    "value": "Unique stock",
    "label": "Collectibles & used goods"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Swedish",
    "label": "Search words that match"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Condition",
    "label": "Evidence before claims"
  }
];

const heroChecks = [
  "Auction first, shop second: many buyers expect bidding, unique stock and used condition, so identical new goods at full retail price often belong elsewhere",
  "Business eligibility, identity, payout, fee and category rules verified in Sweden before we build volume — a private account is not a shortcut around trader obligations",
  "Condition, provenance, measurements, defects and postage in Swedish, with photographs of the actual item rather than a catalogue image"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Retail catalogue, auction room",
    "body": "Hundreds of identical new lines listed where buyers came for unique finds."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Starting price set by hope",
    "body": "Too high to attract the first bid, or too low without understanding reserve and fee rules."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Auction ending at the wrong hour",
    "body": "Good items closing while the likely bidders are asleep or at work."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Condition called 'fine'",
    "body": "Chips, scratches, missing parts and repairs left for the buyer to discover."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "English titles in Swedish search",
    "body": "Collectors searching Swedish maker, material and era terms never see the lot."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Stock photographs of used goods",
    "body": "The actual patina, hallmark or damage hidden behind a manufacturer image."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Provenance invented by adjective",
    "body": "'Rare', 'antique' and 'authentic' used without marks, receipts or research."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Postage priced after the hammer",
    "body": "Fragile ceramics and heavy lots sold before packing and carrier costs were known."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Unpaid bids treated as revenue",
    "body": "No routine for non-payment, relisting and blocking repeat problems."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Off-platform payment links",
    "body": "Messages steering seller or buyer away from the platform's own payment route."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Prohibited and restricted goods",
    "body": "Counterfeits, unsafe items or restricted categories listed without a rules check."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Tax status ignored",
    "body": "Regular trading run as a hobby while VAT and DAC7 reporting catch up."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Tradera Seller Account and Status",
    "body": "Private-versus-business registration, BankID-era identity checks, payout details and category permissions settled before a single lot is photographed.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Lot Writing in Swedish",
    "body": "Maker, period, material, hallmarks, measurements and defects for ceramics, silver, jewellery, watches, vinyl, stamps, coins and design objects."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Auction Search Research",
    "body": "Completed-price evidence and the Swedish synonyms collectors use for Rörstrand, Orrefors, Svenskt Tenn-style pieces and discontinued parts.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Upgrades and Featured Lots",
    "body": "Paid visibility bought only for lots with enough bidder depth and margin — never sprayed across low-value relists.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Ending-Time Calendar",
    "body": "Durations and closing hours matched to payday, weekends, julklapp hunting and the evenings Swedish hobbyists actually bid."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Condition Photography",
    "body": "Hallmarks, chips, crazing, patina and repairs shot close, because a macro photograph settles arguments a paragraph cannot.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Bidder Conversion",
    "body": "Opening prices low enough to start a contest, postage stated up front, and questions answered before the final hour.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Sell-Through Review",
    "body": "Hammer price versus estimate, unpaid-bid rate and net after fees, with eBay or Bukowskis suggested where a lot deserves a bigger room.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Valuation",
    "items": [
      "Completed Tradera and auction-house prices for comparable maker, condition and size",
      "Bidder depth checked: one enthusiast is not an auction",
      "Reserve, opening bid and fixed-price logic agreed per lot"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "The Lot Text",
    "items": [
      "Swedish title leading with maker, object, material and era",
      "Chips, hairlines, missing parts and restorations named, not softened",
      "Height, weight, ring size or movement details measured properly",
      "What is excluded — box, papers, chain, stand — stated plainly"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Lotting Strategy",
    "items": [
      "Singles for anything collectors compete over",
      "Themed bundles for stamps, postcards and low-value media",
      "Collections split when one hero piece subsidises the rest",
      "Relists re-photographed and re-priced, not endlessly repeated"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "After the Hammer",
    "items": [
      "Watchers, bids and questions reviewed lot by lot",
      "Unpaid winners chased once, then relist or second-chance logic",
      "Recurring questions turned into better standard text",
      "Disputes traced back to the photograph that was missing"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller dashboard checked daily during live auctions",
    "Questions answered in Swedish before endings, not after",
    "Kronor pricing with commission and postage already inside"
  ],
  [
    "Payment confirmed through approved routes before dispatch",
    "Fragile ceramics and glass packed to carrier standards",
    "PostNord or DHL tracking sent to the winning bidder"
  ],
  [
    "Unpaid bids, relists and blocked bidders handled weekly",
    "Upgrade spend reconciled against hammer prices achieved",
    "Monthly net-proceeds note: fees, packing, postage, time"
  ]
];

const organicLists: string[][] = [
  [
    "Swedish synonyms: allmoge, retro, design, samlarobjekt where true",
    "Maker and model first, adjectives last",
    "Correct category and filters so saved searches fire"
  ],
  [
    "First image shows the whole object on a clean ground",
    "Ending hour chosen for bidders, not office convenience",
    "Duration long enough for weekend discovery"
  ],
  [
    "Comparable live lots watched before you list",
    "Seasonal words added for jul, påsk and summer hobbies",
    "No keyword stuffing or borrowed designer names"
  ]
];

const paidLists: string[][] = [
  [
    "Featured upgrades reserved for proven bidder categories",
    "Extra images bought where hallmarks justify them",
    "Bold or gallery options tested, then kept or dropped"
  ],
  [
    "Julklapp, January clear-outs and autumn collecting timed early",
    "Payday weekends used for higher-value endings",
    "Stale lots re-shot before another krona of promotion"
  ],
  [
    "Commission, upgrade and postage in one lot margin",
    "Budget compared honestly with eBay international reach",
    "Judged on net hammer price, never watcher counts"
  ]
];

const healthLists: string[][] = [
  [
    "Removed lots and policy warnings logged with causes",
    "Fake payment emails and off-platform links screened",
    "Unpaid-bid and dispute rates tracked by category"
  ],
  [
    "Authenticity claims evidenced before listing",
    "Precious-metal marks photographed, weights recorded",
    "Address and payment verified on valuable lots"
  ],
  [
    "Swedish VAT, DAC7 reporting and Skatteverket records kept straight",
    "Consumer rights honoured when you trade as a business",
    "Feedback answered calmly; patterns fixed at source"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A woman working on a small jewellery piece at a cluttered bench",
    "title": "Jewellery & making"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a pendant necklace in a dark glass display case",
    "title": "Watches & precious items"
  },
  {
    "img": "/images/etsy-tile-detail.webp",
    "alt": "Clay-covered hands shaping a pot on a pottery wheel",
    "title": "Ceramics & craft"
  },
  {
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "Gold bracelets hanging above cushions with rings",
    "title": "Hallmarks & detail"
  },
  {
    "img": "/images/aus-ind-jewelry.webp",
    "alt": "Gold necklaces and rings arranged on beige cushions under glass",
    "title": "Lots & collections"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A yellow tape measure extended against a white background",
    "title": "Measurements"
  },
  {
    "img": "/images/can-ind-jewelry.webp",
    "alt": "Gold bracelets and necklaces in a wooden tray",
    "title": "Condition evidence"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A pearl necklace on a black bust beside a perfume bottle",
    "title": "Presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Whole object, base, back and interior in daylight",
    "Hallmarks, signatures and factory marks in macro",
    "Chips and crazing shown at the size buyers fear",
    "Ruler or coin for scale on small silver"
  ],
  [
    "True colour for glaze, enamel and textiles",
    "Movement or mechanism photographed where safe",
    "Short clip of a clock or record player working",
    "Never a museum photograph standing in for your piece"
  ]
];

const journeyLabels = [
  "Swedish search",
  "Condition check",
  "Bid",
  "Paid & posted"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Opening Price",
    "items": [
      "Low enough to invite the first bid",
      "Fixed price where value is already known",
      "Postage visible before anyone bids"
    ]
  },
  {
    "title": "Evidence",
    "items": [
      "Defects photographed, not confessed later",
      "Measurements a collector can trust",
      "Provenance only where documents exist"
    ]
  },
  {
    "title": "Timing",
    "items": [
      "Endings when Swedish bidders are awake",
      "Weekend discovery built into duration",
      "Questions cleared before the last hour"
    ]
  },
  {
    "title": "Follow-Through",
    "items": [
      "Payment instructions that match platform rules",
      "Packing worthy of glass and ceramics",
      "Tracking sent without being asked"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Eligibility & rules",
  "Ads ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Swedish Collecting Year",
    "items": [
      "Julklapp hunting, January clear-outs, spring garden and hobby demand",
      "Summer loppis finds catalogued for autumn auctions",
      "Photography done weeks before peak endings"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price Mechanics",
    "items": [
      "Opening bids set from completed evidence",
      "Fixed-price lots for gift buyers in December",
      "Upgrades only where two bidders plausibly exist"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Bidder Reach",
    "items": [
      "Saved-search words in every title",
      "Categories chosen as collectors browse them",
      "No duplicate lots flooding one category"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak Ledger",
    "items": [
      "Net after commission, upgrades, packing and postage",
      "Unpaid bids and disputes counted honestly",
      "Next season lotting changed by the evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Stock Triage",
    "body": "We sort the shelves: auction, fixed price, bundle, or not Tradera at all."
  },
  {
    "num": "02",
    "title": "Valuation",
    "body": "Completed prices and a fee model per category, so expectations are kronor, not hope."
  },
  {
    "num": "03",
    "title": "Lotting Plan",
    "body": "A season of endings mapped around payday, jul and hobby peaks."
  },
  {
    "num": "04",
    "title": "Photograph and Write",
    "body": "Swedish lot text and condition evidence prepared in batches."
  },
  {
    "num": "05",
    "title": "Live Auctions",
    "body": "Questions, endings and unpaid bids managed daily while lots run."
  },
  {
    "num": "06",
    "title": "Learn and Relist",
    "body": "Hammer prices reviewed; the next tranche lotted differently where needed."
  }
];

const fitRows = [
  {
    "goal": "Empty an estate sensibly",
    "fit": "Triage, valuation and staged auctions instead of one chaotic clear-out."
  },
  {
    "goal": "Sell Swedish design well",
    "fit": "Maker-led Swedish titles and marks photographed for collectors."
  },
  {
    "goal": "Stop unpaid bids eating time",
    "fit": "Firm payment routines, relist rules and bidder screening."
  },
  {
    "goal": "Price silver and jewellery",
    "fit": "Weight, hallmarks and completed evidence before the opening bid."
  },
  {
    "goal": "Trade lawfully at volume",
    "fit": "Business status, VAT, DAC7 records and consumer terms in order."
  },
  {
    "goal": "Reach bidders abroad",
    "fit": "Tradera for Swedish demand, eBay or auction houses where the room is bigger."
  },
  {
    "goal": "Clear low-value collections",
    "fit": "Themed bundles whose postage maths still works."
  },
  {
    "goal": "Know what you actually netted",
    "fit": "Commission, upgrades, packing and time in every report."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Auction Logic, Not Shop Logic",
    "body": "Two bidders make a price; everything we do serves that moment."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Limits Stated First",
    "body": "No promised escrow, acceptance or hammer price — ever."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Is the Product",
    "body": "Chips and hallmarks documented like a saleroom would."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Feedback Protected",
    "body": "Disputes prevented in the lot text, not argued afterwards."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Ending-Time Discipline",
    "body": "Swedish evenings and payday weekends, planned ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Completed-Price Evidence",
    "body": "Estimates from sold lots, not asking-price fantasy."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Net-Kronor Reporting",
    "body": "Fees and packing deducted before we call anything a result."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Right Room Advice",
    "body": "Blocket, eBay, Bukowskis or Tradera — chosen per object."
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
    "name": "Ceramics collector-seller",
    "sub": "Tradera — ceramics",
    "img": "/images/etsy-case-aurelia.webp",
    "alt": "Pottery tools, glazes and clay residue spread across a workbench",
    "gallery": "Lot-by-lot rebuild",
    "challenge": "Nice pieces buried under English titles and the word 'vintage'.",
    "services": "Swedish research, condition photography and auction timing.",
    "strategy": "Maker, material, era and measurements in Swedish; chips photographed, endings moved to bidder hours.",
    "result": "Better-matched bidders and fewer condition disputes.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified bids"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Clearer",
        "label": "Condition"
      }
    ]
  },
  {
    "name": "Small used-goods trader",
    "sub": "Tradera — mixed lots",
    "img": "/images/ebay-tile-detail.webp",
    "alt": "A plain white cylindrical bottle photographed on a white background",
    "gallery": "Fees before volume",
    "challenge": "Low-value lots whose packing and postage quietly ate the hammer price.",
    "services": "Eligibility, fee modelling and lot bundling.",
    "strategy": "Sensible bundles, honest starting prices and postage calculated before listing.",
    "result": "Fewer loss-making sales and a cleaner relist rhythm.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Loss lots"
      },
      {
        "value": "Steadier",
        "label": "Sell-through"
      },
      {
        "value": "Cleaner",
        "label": "Relists"
      }
    ]
  },
  {
    "name": "Craft and hobby seller",
    "sub": "Tradera — handmade and hobby",
    "img": "/images/etsy-tile-hero.webp",
    "alt": "Clay-covered hands shaping the rim of a bowl",
    "gallery": "Actual-item photography",
    "challenge": "Catalogue-style images that promised more than each handmade piece delivered.",
    "services": "Photography, Swedish copy and seasonal timing.",
    "strategy": "The actual item from every side, scale shown, flaws named before the bid.",
    "result": "Trust built lot by lot, without overclaiming rarity.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Trust"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Better",
        "label": "Bid quality"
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
    <div className="tdr-card-head">
      <span className="tdr-tile tdr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tdr-list-card">
      <div className="tdr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TraderaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tdr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Tradera Seller Management</Pill>
              <h1>Tradera Seller Management for Swedish Auctions &amp; Collectibles</h1>
              <p className="lead">Tradera is where Swedish collectors hunt for the specific thing: a piece of jewellery, a ceramic, a watch, a record, a discontinued part or a well-kept used item with a story. That makes it an auction house in miniature, not a conventional web shop. Starting prices, end times, condition evidence and Swedish search words decide whether two bidders find each other — and one vague flaw can undo a good sale. We manage Tradera as a C2C auction channel, with its limits stated plainly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tdr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tradera audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tdr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jwl-hero.webp"
                  alt="Gold rings displayed on tall cream stands in a warmly lit jewellery shop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tdr-hero-stats">
                {heroStats.map((s) => (
                  <div className="tdr-hero-stat" key={s.label}>
                    <span className="tdr-hero-stat-icon">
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
      <section className="section tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Tradera seller challenges we solve</h2>
            <p className="lead">A Tradera lot fails for saleroom reasons: the wrong opening bid, an ending at lunchtime on a Tuesday, a chip discovered on delivery, or a title no Swedish collector would type. Traffic is rarely the real problem.</p>
          </div>
          <div className="tdr-prob-grid">
            {problems.map((pr) => (
              <article className="tdr-prob-card" key={pr.title}>
                <span className="tdr-tile tdr-tile-orange tdr-tile-lg">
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
      <section className="section section-soft tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Tradera services</h2>
            <p className="lead">From valuation to the parcel leaving with PostNord — eight pieces of work, sequenced the way an auction actually runs.</p>
          </div>
          <div className="tdr-services-grid">
            {services.map((sv) => (
              <article className="tdr-service-card" key={sv.num}>
                <p className="tdr-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tdr-closing">Selling through checkout marketplaces and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Swedish auction account management</h2>
            <p className="lead">Live auctions need daily attention: bidder questions in Swedish, endings watched, payments verified and fragile lots packed properly. This is that rhythm, run for you.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tdr-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a classifieds safety gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>How to sell on Tradera, run daily</h2>
            <p className="lead">How to sell on Tradera well comes down to the lot itself — maker, marks, measurements and defects. Tradera seller fees are the smaller cost; a returned ceramic is the bigger one.</p>
          </div>
          <div className="tdr-ops-grid">
            {catalogCards.map((c) => (
              <article className="tdr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tdr-closing">Most disputes we audit were visible in the object and absent from the listing. Photographing the flaw is cheaper than refunding the lot.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Tradera search &amp; local visibility</h2>
            <p className="lead">Collectors run saved searches for makers and Swedish material words. If your title misses their vocabulary, the auction happens without them.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tdr-closing">Local classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Tradera boosts &amp; paid visibility</h2>
            <p className="lead">Upgrades can surface a lot, but they cannot create a second bidder for something nobody collects. We spend where bidder depth already exists.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tdr-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, restraint is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Tradera seller fees and paid upgrades, kept in proportion</h2>
            <p className="lead">Eight kinds of evidence photograph, from hallmarks to scale. Illustrative pool photography below — your lots are always shot as themselves.</p>
          </div>
          <div className="tdr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tdr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tdr-bullets-card">
            <div className="tdr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tdr-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tdr-page tdr-navy">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from view to safe sale</h2>
            <p className="lead">Conversion here is a contest: enough of the right Swedes watching, trusting the condition, and free at the closing hour to bid against each other.</p>
          </div>
          <div className="tdr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tdr-journey-item">
                <h4 className="tdr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tdr-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tdr-conv-grid">
            {conversionCards.map((c) => (
              <article className="tdr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tdr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tdr-closing tdr-closing-navy">One honest macro shot of a hairline does more for the final price than any upgrade. Bidders pay for certainty.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, scams &amp; seller performance</h2>
            <p className="lead">Unpaid bids, fake payment messages and removed lots decide your net far more than watcher counts. We monitor all three.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons, towns &amp; local peaks</h2>
            <p className="lead">Julklapp season, January clear-outs, spring hobbies and autumn collecting — with lots photographed long before the evenings that matter.</p>
          </div>
          <div className="tdr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tdr-timeline-item">
                <h4 className="tdr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tdr-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tdr-ops-grid">
            {campaignCards.map((c) => (
              <article className="tdr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tdr-closing">December hammer prices are earned in October, when the lots were catalogued and the endings booked.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Tradera growth process</h2>
            <p className="lead">Six stages, beginning with triage — because deciding what should never be auctioned saves more money than any listing trick.</p>
          </div>
          <div className="tdr-steps-grid">
            {steps.map((st) => (
              <article className="tdr-step-card" key={st.num}>
                <p className="tdr-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tdr-closing">Promoting a vague lot only shows the vagueness to more people. Evidence first, upgrades second.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Tradera services by business goal</h2>
            <p className="lead">Estates, collections, silver, design or a trader going lawful — start from the job the auction must do.</p>
          </div>
          <div className="tdr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tdr-compare-row${i % 2 === 1 ? " tdr-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Tradera</h2>
            <p className="lead">Ask us which of your objects we would send to Bukowskis or eBay instead. That answer shows how we think.</p>
          </div>
          <div className="tdr-why-grid">
            {whyUs.map((w) => (
              <article className="tdr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Tradera results &amp; case studies</h2>
            <p className="lead">Three illustrative patterns from Swedish ceramics, mixed estates and hobby stock — directional only, never a promised hammer price. Full write-ups on the case studies page.</p>
          </div>
          <div className="tdr-case-grid">
            {cases.map((c) => (
              <article className="tdr-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tdr-case-sub">{c.sub}</p>
                <Image className="tdr-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tdr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tdr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tdr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tdr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tdr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tdr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tdr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tdr-case-btns">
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
      <section className="section tdr-page">
        <div className="container">
          <div className="tdr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Tradera FAQs</h2>
            <p className="lead">Fees, eligibility, DAC7 and unpaid bids — the questions Swedish sellers actually ask. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tdr-page final-cta-blue tdr-cta">
        <div className="container">
          <h2>Put the right lots in front of Swedish bidders</h2>
          <p className="lead">Book a Tradera audit. We will value a sample of your stock against completed lots, check seller status, fees, VAT and postage maths, and tell you what to auction, what to fix-price and what belongs in a different room — whether or not you hire us.</p>
          <div className="btn-row tdr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tradera audit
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
