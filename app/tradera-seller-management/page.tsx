import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tradera Seller Management | Swedish Auction Marketplace Agency",
  description: "Tradera seller management for Sweden: auctions and fixed-price listings, Swedish copy, collectibles and used goods, condition grading, fees, VAT, DAC7, shipping and scam prevention.",
  alternates: { canonical: "https://dazzlecommerce.com/tradera-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tradera-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Tradera Seller Management | Swedish Auction Marketplace Agency",
    description: "Tradera seller management for Sweden: auctions and fixed-price listings, Swedish copy, collectibles and used goods, condition grading, fees, VAT, DAC7, shipping and scam prevention.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tradera Seller Management | Swedish Auction Marketplace Agency",
    description: "Tradera seller management for Sweden: auctions and fixed-price listings, Swedish copy, collectibles and used goods, condition grading, fees, VAT, DAC7, shipping and scam prevention.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Tradera right for a normal retail catalogue?",
    "a": "Often not. Its strength is auctions, collectibles and used or unique goods for Swedish buyers. Identical new stock at full price may do better on a conventional marketplace or your own store; we will say so in the audit."
  },
  {
    "q": "Can a business sell on Tradera?",
    "a": "Business and private selling are treated differently, and account, identity, payout, consumer-law and category requirements must be verified for your setup before volume is planned. Never disguise regular trading as private selling."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect some mix of listing or sales commission, optional visibility upgrades, payment costs and postage, varying by category and seller type. Check current terms and model unpaid bids, packing and relists — not just the hammer price."
  },
  {
    "q": "Auction or fixed price?",
    "a": "Auctions suit scarce items where two interested bidders create the price; fixed price suits known-value goods. Starting price, duration and end time are strategy, not defaults."
  },
  {
    "q": "Do we need Swedish?",
    "a": "Yes, in practice. Titles, condition notes and messages should be in natural Swedish, including maker, material and era terms collectors actually search."
  },
  {
    "q": "What about VAT and DAC7?",
    "a": "Swedish VAT, EU distance-selling and DAC7 platform reporting can all apply depending on status and volume. Take tax advice; a platform payout is not a tax exemption."
  },
  {
    "q": "How do we avoid scams and unpaid bids?",
    "a": "Keep communication and payment on the platform's own routes where available, ignore external payment links, verify addresses, use tracked postage for value, and run a firm non-payment and relist routine."
  },
  {
    "q": "What must we not list?",
    "a": "Counterfeits, stolen or unsafe goods and restricted categories are out, and authenticity claims need evidence. When provenance is unknown, say unknown."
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
    "title": "Tradera Account & Eligibility Management",
    "body": "Private-versus-business status, identity, category rules and the daily rhythm once eligibility in Sweden is confirmed.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Ad Management",
    "body": "Swedish titles, condition, dimensions, defects, location and terms for collectibles, jewellery, ceramics, watches, fashion, media, hobby items and quality used goods."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Tradera Search & Discovery",
    "body": "Research built on Swedish search words, place names, brands, materials and the filters buyers actually use.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boosts & Paid Visibility",
    "body": "Optional boosts, renewals and featured placement only where the item value and local demand justify the fee.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Timing",
    "body": "Stock timed to Christmas gifting, January clear-outs, spring hobby demand, summer holidays and autumn collecting, not to a warehouse clear-out alone."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Actual-Item Photography",
    "body": "The real item, every side, scale and flaws included — the trust currency of used and local trade.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Pricing & Message Conversion",
    "body": "Local price logic, fast replies and clear terms that turn views into viewings and sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Cost per sold item, sell-through by town and category, and an honest route to marketplaces or your own store where they fit better.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Swedish keyword and category research by brand, material, era, size and place",
      "Local price comparison across Stockholm, Gothenburg, Malmö and smaller Swedish towns",
      "Rules mapping: eligibility, prohibited goods, consumer rights, tax and category fees"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Ad Content",
    "items": [
      "Titles in Swedish with item, brand or maker, size and place up front",
      "Condition graded honestly, defects named and photographed",
      "Dimensions, accessories, paperwork and what is not included",
      "Collection, shipping, payment and return terms stated before messages begin"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Stock Structure",
    "items": [
      "Unique items listed singly; low-value goods bundled sensibly",
      "Categories and filters matched to how buyers browse",
      "Local, shippable and bulky stock separated by logistics",
      "Sold items closed promptly, relists deliberate rather than spammy"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, messages, viewings and sales tracked per ad",
      "Price drops and renewals timed, not panicked",
      "Repeated questions fed back into the ad copy",
      "Scam, no-show and dispute patterns reviewed weekly"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — eligibility file and category rules in Sweden",
    "Ad creation, refresh, relist and sold-item hygiene",
    "Pricing in Swedish kronor (SEK) against local comparables"
  ],
  [
    "Swedish message handling with fast, plain replies",
    "Viewing, collection and shipping scheduling",
    "Payment verification and scam screening on every sale"
  ],
  [
    "Boost and renewal spend controlled per item",
    "Reporting on cost per sold item and sell-through",
    "Exceptions — no-shows, disputes, flagged ads — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Swedish search terms, synonyms and place names buyers use",
    "Brand, maker, material and size in the title, not buried",
    "Category and filter completeness"
  ],
  [
    "First photograph that earns the click honestly",
    "Price positioned against the local feed",
    "Freshness, renewal and timing by category"
  ],
  [
    "Competitor ads tracked town by town",
    "Seasonal words added before demand peaks",
    "No keyword stuffing, duplicate ads or misleading attribution"
  ]
];

const paidLists: string[][] = [
  [
    "Boosts reserved for items whose margin can carry them",
    "Renewals timed to payday, weekends and season",
    "Featured placement tested by category, not bought by habit"
  ],
  [
    "Campaigns around Christmas gifting, January clear-outs, spring hobby demand, summer holidays and autumn collecting",
    "Local radius and category chosen before budget",
    "Creative refreshed when an ad goes stale"
  ],
  [
    "Fee, packing, travel and time in the margin model",
    "Budget split between classifieds and proper checkout channels",
    "Measured on sold items, never on views alone"
  ]
];

const healthLists: string[][] = [
  [
    "Flagged, removed or duplicated ads monitored",
    "Scam messages and fake payment attempts logged",
    "Reply speed and no-show rate tracked"
  ],
  [
    "Disputes and returns by cause, with ad fixes",
    "Payment verification before dispatch or handover",
    "Prohibited-goods and authenticity checks before listing"
  ],
  [
    "Compliance: Swedish VAT, EU distance-selling and DAC7 platform reporting for qualifying sellers",
    "Consumer rights for traders kept current",
    "Operational reporting with an exception list, not a data dump"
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
    "The actual item from every side, in daylight",
    "Flaws, wear and repairs photographed close",
    "Scale, labels, marks and serial-safe detail",
    "Accessories and everything included in one frame"
  ],
  [
    "Measurements shown, not merely claimed",
    "Colour kept honest across fabric, wood and finish",
    "Short working-condition clips for electronics and machines",
    "No stock photos passed off as the used item for sale"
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
    "title": "Positioning",
    "items": [
      "Price in Swedish kronor (SEK) against the local feed, fees included",
      "Bundles where single items cannot carry an ad",
      "Price drops planned, not begged in messages"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Actual-item photographs with flaws visible",
      "Dimensions, materials and accessories up front",
      "Location and availability kept current"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Honest grading and attribution",
      "Trader status declared where it applies",
      "Payment and handover rules stated plainly"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast replies in Swedish",
      "Appointments confirmed, no-shows managed",
      "Sold ads closed and buyers thanked"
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
    "title": "Sweden Calendar",
    "items": [
      "Christmas gifting, January clear-outs, spring hobby demand, summer holidays and autumn collecting",
      "Stock photographed and priced before demand arrives",
      "Collection and carrier capacity planned for peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Asking prices with local evidence",
      "Renewal and price-drop cadence by category",
      "Boosts only where margin survives"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Traffic",
    "items": [
      "Visibility by town across Stockholm, Gothenburg, Malmö and smaller Swedish towns",
      "Seasonal words and photographs refreshed",
      "No duplicate-ad spam across regions"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net proceeds after fees, packing, travel and time",
      "Sell-through by category and place",
      "Learnings fed into the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, stock fit, local demand, fees, tax and logistics in Sweden. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local prices and sell-through, plus a margin model with ad fees, boosts, packing, travel and disputes in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month local calendar, with channel choice — classifieds, auction, marketplace or store — decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Swedish ads, actual-item photography and safe-sale routines fixed before any boost is bought."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal timing and selective visibility, inside category rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Scams, no-shows and sell-through monitored weekly, then more towns or categories where the model works."
  }
];

const fitRows = [
  {
    "goal": "Find out if you may sell here",
    "fit": "Eligibility review first: private-versus-business seller status, Swedish account, identity and payout requirements, and category rules must be verified before volume is planned."
  },
  {
    "goal": "Clear bulky or used stock",
    "fit": "Local pricing, collection routines and ads that answer the doorway question."
  },
  {
    "goal": "Stop time-wasting messages",
    "fit": "Dimensions, defects, place and terms in the ad, in Swedish."
  },
  {
    "goal": "Price like the local feed",
    "fit": "Evidence from Stockholm, Gothenburg, Malmö and smaller Swedish towns, in Swedish kronor (SEK)."
  },
  {
    "goal": "Win a season",
    "fit": "Stock ready for Christmas gifting, January clear-outs, spring hobby demand, summer holidays and autumn collecting."
  },
  {
    "goal": "Sell safely",
    "fit": "Payment verification, scam screening and handover rules on every sale."
  },
  {
    "goal": "Stay lawful as a trader",
    "fit": "Swedish VAT, EU distance-selling and DAC7 platform reporting for qualifying sellers, consumer rights and prohibited-goods checks."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Classifieds for local and unique, checkout marketplaces and your store for repeatable new goods."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Classifieds-First Thinking",
    "body": "We run Tradera as a auction and fixed-price consumer-to-consumer marketplace, not as a pretend web shop."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Limits",
    "body": "No guaranteed checkout, escrow or acceptance where none exists; we say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Ad Discipline",
    "body": "Condition, dimensions and defects treated as the product, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Scams, disputes, flagged ads and no-shows monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Local seasons planned while stock can still be photographed."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Messages, viewings and sold items drive decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net proceeds after fees, packing and time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Classifieds, auctions, marketplaces and your own store, each used for what it is good at."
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
            <p className="lead">Most stalled sellers here have a trust or logistics problem dressed up as a marketing one. Collectors and bargain hunters who search in Swedish, compare condition closely and bid late will forgive a plain ad; they will not forgive a hidden defect.</p>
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
            <p className="lead">Eight services in the order this channel judges you: eligibility and rules, honest Swedish ads, then discovery, selective boosts and safe sales.</p>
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
            <p className="lead">Daily operations for a auction and fixed-price consumer-to-consumer marketplace — fast Swedish replies, appointments, payment verification and no improvising when a stranger sends a link.</p>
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
            <h2>Listings, ads &amp; condition optimization</h2>
            <p className="lead">Condition, dimensions, defects, location and terms are the listing. In used and local trade, missing detail is not a conversion leak; it is the dispute, scheduled.</p>
          </div>
          <div className="tdr-ops-grid">
            {catalogCards.map((c) => (
              <article className="tdr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tdr-closing">On many ads we review, the defects and dimensions live only in the seller's head. Putting them in the Swedish ad is safer and better converting.</p>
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
            <p className="lead">Discovery is Swedish search, categories, filters and place. Words must match how buyers in Sweden actually look, not how a catalogue names things.</p>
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
            <p className="lead">Paid visibility here means boosts and renewals, not a media plan. Timing, price and the first photograph usually beat spend.</p>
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
            <h2>Actual-item photography &amp; creative</h2>
            <p className="lead">Photographs must show the actual item, flaws included. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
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
            <p className="lead">You do not control a universal checkout, so conversion is upstream: the right town, an honest price, complete detail and a reply while the buyer still cares.</p>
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
          <p className="tdr-closing tdr-closing-navy">A fairly priced item collected tomorrow is worth more than a proud price and forty messages. Honest detail and fast replies quietly out-earn boosts.</p>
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
            <p className="lead">The monitoring layer. Scams, no-shows, flagged ads and disputes affect proceeds far more than view counts.</p>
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
            <p className="lead">The calendar runs on Christmas gifting, January clear-outs, spring hobby demand, summer holidays and autumn collecting — planned with stock photographed and collection capacity ready.</p>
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
          <p className="tdr-closing">Local peaks are won on stock photographed and priced weeks earlier, not on ads written during the rush in Sweden.</p>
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
            <p className="lead">Six steps, with eligibility and channel fit deliberately first. Photographing stock you may not lawfully sell is money spent in the wrong order.</p>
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
          <p className="tdr-closing">Boosting a vague or unlawful ad only gets it flagged faster. Eligibility and evidence come first.</p>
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
            <p className="lead">Start from the outcome: a lawful launch, cleared bulky stock, or fewer messages that go nowhere.</p>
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
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to list here, and why — that answer tells you more than a portfolio.</p>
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
            <p className="lead">Three illustrative engagement patterns for collectibles, jewellery, ceramics, watches, fashion, media, hobby items and quality used goods in Sweden — directional outcomes only, never guaranteed sales, prices or acceptance. Full write-ups on the case studies page.</p>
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
            <p className="lead">Eight questions that come up in most Tradera conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tdr-page final-cta-blue tdr-cta">
        <div className="container">
          <h2>Put the right lots in front of Swedish bidders</h2>
          <p className="lead">Book a Tradera audit. We will review eligibility, stock fit, Swedish ads, local pricing, fees, tax, shipping and scam exposure, and tell you which lines belong here, which belong on a checkout marketplace and which two things to fix first — whether or not you hire us.</p>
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
