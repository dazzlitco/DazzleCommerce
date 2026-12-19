import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ThredUp Seller Management Agency | Resale & Clean Out Growth",
  description: "ThredUp seller management for apparel resale: Clean Out Kit selection, payout-tier modelling, brand and condition screening, and resale-as-a-service readiness.",
  alternates: { canonical: "https://dazzlecommerce.com/thredup-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/thredup-seller-management/",
    siteName: "Dazzle Commerce",
    title: "ThredUp Seller Management Agency | Resale & Clean Out Growth",
    description: "ThredUp seller management for apparel resale: Clean Out Kit selection, payout-tier modelling, brand and condition screening, and resale-as-a-service readiness.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ThredUp Seller Management Agency | Resale & Clean Out Growth",
    description: "ThredUp seller management for apparel resale: Clean Out Kit selection, payout-tier modelling, brand and condition screening, and resale-as-a-service readiness.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How does selling on ThredUp actually work?",
    "a": "The main route is the Clean Out Kit: you order a bag or label, send women\u2019s and kids\u2019 apparel, shoes and accessories, and ThredUp processes, photographs and lists the items it accepts. You earn a payout when accepted items sell. Newer direct-listing options may exist for some sellers, but Clean Out remains the core model to plan around."
  },
  {
    "q": "How is payout calculated?",
    "a": "Payout is a percentage of the selling price, and the percentage generally increases with the item\u2019s selling value \u2014 low-priced items earn a small share, higher-value and designer pieces earn materially more. Processing or return fees can apply depending on the options you choose. We model expected payout per bag on current published tiers before anything ships."
  },
  {
    "q": "What happens to items ThredUp does not accept?",
    "a": "Unaccepted items are typically recycled or donated through its partners unless you choose a return option where available, which can carry a fee. That is the central risk of unsorted bags: good pieces with resale value elsewhere can leave your hands for nothing. Screening before shipping is how we prevent it."
  },
  {
    "q": "What sells best on ThredUp?",
    "a": "Recognisable women\u2019s brands in clean, current, like-new condition \u2014 denim, dresses, activewear, handbags and shoes in popular sizes. Fast-fashion basics, worn items and out-of-season pieces usually earn little after the payout percentage, and we will say so plainly."
  },
  {
    "q": "Is ThredUp right for brands and retailers?",
    "a": "It can be, through resale-as-a-service and take-back programmes rather than consumer Clean Out bags. Brands use it to offer trade-in and recirculation without building sorting and listing operations. We assess fit, economics and brand presentation before recommending that route."
  },
  {
    "q": "How long until I get paid?",
    "a": "Processing takes time after your bag arrives, accepted items then need to sell, and payout follows its schedule once sales complete. Expect a slow cycle measured in weeks to months, not days \u2014 another reason to send pieces with genuine demand rather than everything."
  },
  {
    "q": "Who owns the account and the inventory?",
    "a": "You own your seller account and payout history. Items you send are processed under ThredUp\u2019s terms, including what happens to unaccepted pieces, so the decision point is before the bag is sealed. We keep bag-level records of what was sent and what it earned."
  },
  {
    "q": "Can you run ThredUp alongside other resale channels?",
    "a": "Yes, and that is usually the profitable structure: mid-market branded pieces here for hands-off processing, higher-value items to authenticated consignment, and fast-moving trend pieces to peer-to-peer resale where you control price."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Sorted",
    "label": "Clean Out intake"
  },
  {
    "icon": "fa-solid fa-percent",
    "value": "Tiered",
    "label": "Payout by item value"
  },
  {
    "icon": "fa-solid fa-recycle",
    "value": "Circular",
    "label": "Secondhand-first buyers"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Payout per bag"
  }
];

const heroChecks = [
  "Honest model first: Clean Out is consignment-style — ThredUp accepts, prices and lists what it chooses, many items earn nothing, and payout follows its value tiers",
  "Bag contents screened by brand, category and condition so accepted pieces are the ones with real payout potential",
  "Lower-value stock routed to faster resale or donation deliberately, not shipped on hope"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-bag-shopping",
    "title": "Unsorted bags",
    "body": "Whole closets shipped unscreened, with the best pieces subsidising a bag of items that earn nothing."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Payout-tier surprise",
    "body": "Expecting half the selling price on a low-value item whose payout percentage is a fraction of that."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Condition optimism",
    "body": "Pilling, stains, stretched elastic and missing buttons graded as like-new at home."
  },
  {
    "icon": "fa-solid fa-recycle",
    "title": "Good stock lost",
    "body": "Unaccepted items recycled or donated that would have sold well on another channel."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Fast-fashion filler",
    "body": "Low original prices leaving almost no payout after the percentage is applied."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season sent late",
    "body": "Winter coats arriving for spring processing and swimwear after summer demand."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Size blind spots",
    "body": "Unpopular sizes and fits sent in volume while proven sizes sit in the closet."
  },
  {
    "icon": "fa-solid fa-gem",
    "title": "Designer pieces misrouted",
    "body": "High-value items earning consignment-level prices through a thrift payout structure."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Slow cycle unplanned",
    "body": "Cash expected in days from a processing and selling cycle that takes far longer."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No bag-level view",
    "body": "No record of what each bag contained or earned, so the same losing mix keeps shipping."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Wrong channel allocation",
    "body": "Trend pieces that need price control sent hands-off, basics listed manually at a loss of time."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns option ignored",
    "body": "Return and processing choices made by default instead of by the value of the contents."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "ThredUp Seller Management",
    "body": "Clean Out planning, account rhythm and payout tracking bag by bag.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Intake & Sorting Preparation",
    "body": "Brand, category, size and condition screening before a bag is sealed."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Payout & Tier Analysis",
    "body": "Expected selling price and payout percentage modelled per item group.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion & Sale Timing",
    "body": "Platform sale windows and seasonal demand planned into shipping dates.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Clean Out Planning",
    "body": "Wardrobe rotations timed so processing lands inside the selling season."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Condition & Presentation Prep",
    "body": "Cleaning, steaming and detail checks that raise acceptance rates.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Acceptance & Sell-Through Optimization",
    "body": "Acceptance reasons tracked and fed back into sorting rules.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Resale Expansion",
    "body": "Payout by brand and category, plus resale-as-a-service readiness.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": ["Brand demand research from secondhand search behaviour", "Comparable resale price analysis by category and size", "Payout-tier modelling at expected selling prices"]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Bag Contents Files",
    "items": ["Brand, category, size and material recorded per item group", "Condition notes that match what processing will find", "Original retail price noted where it lifts payout tier", "Flaws disclosed in sorting, never discovered later"]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Sorting Structure",
    "items": ["Items grouped by brand tier and expected payout band", "Designer and premium pieces separated for routing decisions", "Seasonal bags timed to processing plus selling windows", "Donation and recycling routed deliberately, not by default"]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": ["Acceptance tracking by brand, category and condition", "Payout per bag reviewed against contents sent", "Rejection reasons feeding the next sorting rules", "Continuous intake updates on a documented cycle"]
  }
];

const operationsLists: string[][] = [
  [
    "Seller account management — kits, bags, queries and follow-up",
    "Bag-level tracking from shipment to processing to payout",
    "Resale price monitoring across thrift and peer-to-peer channels"
  ],
  [
    "Processing query coordination with contents records ready",
    "Operational monitoring — acceptance, listing and sale status",
    "Unaccepted-item outcomes tracked against routing rules"
  ],
  [
    "Seasonal bag and sale-window planning",
    "Performance reporting on payout per bag, not items sent",
    "Ongoing optimization queued weekly and prioritised by payout impact"
  ]
];

const organicLists: string[][] = [
  [
    "Brand and category keyword research from thrift search behaviour",
    "Brand, style and size terms recorded exactly as buyers filter",
    "Attribute completeness — size, colour, material — feeding discovery"
  ],
  [
    "Category placement matched to how thrift shoppers browse",
    "Condition honesty as an acceptance and conversion factor",
    "Season and trend relevance stated where known"
  ],
  [
    "Price position against comparable secondhand listings",
    "Seasonal intake refreshed ahead of peak demand",
    "Competitor tracking across resale platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event timing judged by payout after percentage, not price",
    "Shipping dates modelled backwards from selling season",
    "Bundle logic for sets and outfits that sell together"
  ],
  [
    "Campaign timing built around wardrobe-refresh and holiday seasons",
    "Premium pieces routed to channels with price control",
    "Launch batches separated from evergreen clean-out flow"
  ],
  [
    "Payout tolerance set per brand tier in advance",
    "Channel-level allocation across thrift, consignment and peer-to-peer",
    "Promotion measured against net payout per bag"
  ]
];

const healthLists: string[][] = [
  [
    "Bag processing and acceptance status monitoring",
    "Listing status — live, sold, expired or unaccepted",
    "Time-to-sale tracking by category and brand"
  ],
  [
    "Payout tracking with tier verification per item",
    "Acceptance-rate monitoring by condition grade",
    "Price monitoring across secondhand competitors"
  ],
  [
    "Contents-file and routing-rule maintenance",
    "Sale-event and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothes packed neatly inside an open cardboard box",
    "title": "Clean Out bag packing"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "A hand holding a phone showing a fashion shopping app",
    "title": "Thrift app browsing"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "A woman filming clothing content beside a sofa and tripod camera",
    "title": "Wardrobe clear-out content"
  },
  {
    "img": "/images/ebay-hero.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Resale operations"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "A smiling seller sitting beside a camera on a tripod at home",
    "title": "Seller preparation"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers looking at a phone and payment card together at a cafe",
    "title": "Secondhand-first shoppers"
  },
  {
    "img": "/images/cs-lumen-hero.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "title": "Curated clothing rail"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A creator filming fashion content with a camera on a tripod",
    "title": "Repeat clean-out rhythm"
  }
];

const creativeLists: string[][] = [
  [
    "Condition checks that document wear honestly before shipping",
    "Stains, pilling and hardware inspected item by item",
    "Cleaning and steaming that lift acceptance grades",
    "Brand labels and size tags verified and recorded"
  ],
  [
    "Outfit and set grouping that raises basket appeal",
    "Seasonal bag presentation planned as a collection",
    "Premium pieces separated for better-paying channels",
    "Contents records that answer processing questions fast"
  ]
];

const journeyLabels = [
  "Clean out",
  "Sort & accept",
  "List & sell",
  "Payout"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": ["Payout expectation set against value tiers", "Brand mix balanced between premium and volume", "Routing rules agreed before bags are sealed"]
  },
  {
    "title": "Presentation",
    "items": ["Condition honesty that survives processing", "Clean, current, complete items only", "Seasonal relevance timed to buyer demand"]
  },
  {
    "title": "Trust",
    "items": ["Acceptance earned first time, not hoped for", "Accurate grading that keeps items listed", "Payout expectations set in net terms"]
  },
  {
    "title": "Retention",
    "items": ["Repeat clean-outs from organised wardrobes", "Seasonal rotations planned as a rhythm", "Best pieces routed to the best channel, every time"]
  }
];

const campaignTimeline = [
  "Plan",
  "Sort & screen",
  "Ship bag",
  "Processing",
  "Selling season",
  "Payout review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Thrift Calendar",
    "items": ["Wardrobe-refresh, back-to-school and holiday seasons planned ahead", "Bags built around seasonal demand", "Shipping early enough for processing to land in season"]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Payout Mechanics",
    "items": ["Payout percentage tracked by value band", "Sale-window participation judged on net payout", "Price monitoring across resale channels during events"]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Visibility",
    "items": ["Premium batches timed into platform sale windows", "Seasonal collections shipped as a story", "New-bag support inside event traffic"]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": ["Net payout per bag after fees", "Acceptance quality by brand tier", "Learnings fed into the next sorting plan"]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Clean Out history, brand mix, condition grading, acceptance outcomes and payout per bag. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Comparable resale prices, payout-tier modelling and a channel-allocation view across resale."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month clean-out plan around the wardrobe calendar, with sorting rules and target payouts."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix selection, condition prep and routing rules before the next bag ships."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal bags timed to demand, scaled into proven brands and categories."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Acceptance, sales and payouts monitored weekly, then scaling \u2014 more categories, or resale-as-a-service."
  }
];

const fitRows = [
  {
    "goal": "Start selling profitably",
    "fit": "Sorting planning \u2014 brand-tier selection, condition screening and contents records."
  },
  {
    "goal": "Stop losing good stock",
    "fit": "Pre-screening \u2014 premium pieces routed to channels that pay for them."
  },
  {
    "goal": "Improve payout per bag",
    "fit": "Tier modelling plus seasonal timing plus channel allocation, in that order."
  },
  {
    "goal": "Raise acceptance rates",
    "fit": "Condition preparation and honest grading before shipping."
  },
  {
    "goal": "Win wardrobe-refresh seasons",
    "fit": "Bag, processing and sale-window planning for peak thrift demand."
  },
  {
    "goal": "Clear a closet or stockroom",
    "fit": "Curated clear-out plan with honest routing of items that belong elsewhere."
  },
  {
    "goal": "Launch brand take-back",
    "fit": "Resale-as-a-service readiness \u2014 economics, logistics and brand presentation."
  },
  {
    "goal": "Expand across resale channels",
    "fit": "Multi-channel strategy across thrift, consignment and peer-to-peer resale on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Apparel Resale Focus",
    "body": "Thrift economics judged on payout per bag and acceptance rate, and we sort to win both."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Clean Out",
    "body": "Acceptance, pricing and unaccepted-item handling sit with ThredUp; we prepare you properly and say so before you ship anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Sorting Discipline",
    "body": "Brand, size and condition files treated as payout protection, not admin."
  },
  {
    "icon": "fa-solid fa-recycle",
    "title": "We Protect Good Stock",
    "body": "Routing rules that keep valuable pieces out of donation-by-default."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar Discipline",
    "body": "Wardrobe-refresh peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Payout per bag, acceptance rate and time to sale drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Payout after percentage and fees \u2014 less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Thrift alongside consignment and peer-to-peer resale, with inventory allocated by expected net."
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
    "name": "Northline Wardrobe Co.",
    "sub": "ThredUp \u2014 women\u2019s branded apparel",
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "A model in a white t-shirt and denim shorts in a photo studio",
    "gallery": "Northline sorting rules",
    "challenge": "Unsorted bags earning pennies while premium denim and dresses disappeared into unaccepted piles.",
    "services": "Sorting planning, tier modelling and channel routing.",
    "strategy": "Brand-tier sorting rules, premium pieces routed out, and bags timed to wardrobe-refresh season.",
    "result": "Higher payout per bag and far fewer valuable items lost.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Payout/bag"
      },
      {
        "value": "Fewer",
        "label": "Lost pieces"
      },
      {
        "value": "Higher",
        "label": "Acceptance"
      }
    ]
  },
  {
    "name": "Fern & Co. Resale",
    "sub": "ThredUp \u2014 dresses & occasion",
    "img": "/images/can-ind-fashion.webp",
    "alt": "A clothing store rail of colourful garments under industrial lighting",
    "gallery": "Fern seasonal bags",
    "challenge": "Occasion dresses shipped after event season, expiring unsold or selling at thrift-clearance prices.",
    "services": "Seasonal planning and condition preparation.",
    "strategy": "Collection-timed bags shipped ahead of processing windows, with condition prep to match.",
    "result": "Steadier sell-through and payouts that arrived inside the season they were planned for.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Sell-through"
      },
      {
        "value": "Faster",
        "label": "Payout cycle"
      },
      {
        "value": "Higher",
        "label": "Acceptance"
      }
    ]
  },
  {
    "name": "Little Acorn Kids Resale",
    "sub": "ThredUp \u2014 kids\u2019 clothing",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "A model seated in a photo studio beside lighting equipment",
    "gallery": "Little Acorn size sorting",
    "challenge": "Kids\u2019 bundles sent by age guesswork, with popular sizes buried under slow ones.",
    "services": "Size and brand sorting, bag-level tracking.",
    "strategy": "Size-led sorting rules and bag contents recorded so every payout could be traced.",
    "result": "Payout per bag up on the same volume of clothing.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Payout/bag"
      },
      {
        "value": "Lower",
        "label": "Waste"
      },
      {
        "value": "More",
        "label": "Repeat bags"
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
    <div className="thd-card-head">
      <span className="thd-tile thd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="thd-list-card">
      <div className="thd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ThredUpSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero thd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-shirt">ThredUp Seller Management</Pill>
              <h1>ThredUp Seller Management for Apparel Resale</h1>
              <p className="lead">ThredUp is online thrift at warehouse scale: the classic route is the Clean Out Kit — you fill a bag with women’s and kids’ clothing, shoes and accessories, ThredUp sorts, photographs, lists and sells what it accepts, and your payout is a share of the selling price that rises with the item’s value. Most of what is sent earns little or nothing, which is exactly why selection matters more than volume. We manage the seller side like a sorting operation: what belongs in the bag, what earns more elsewhere, and how brands and retailers plug into resale-as-a-service instead.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row thd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ThredUp audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="thd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-ind-fashion.webp"
                  alt="A white t-shirt on a rail in front of pinned clothing patterns"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="thd-hero-stats">
                {heroStats.map((s) => (
                  <div className="thd-hero-stat" key={s.label}>
                    <span className="thd-hero-stat-icon">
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
      <section className="section thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>ThredUp seller challenges we solve</h2>
            <p className="lead">ThredUp rewards sellers who send recognisable brands in clean, current condition. Most disappointing payouts start with unsorted bags, long before pricing is the issue.</p>
          </div>
          <div className="thd-prob-grid">
            {problems.map((pr) => (
              <article className="thd-prob-card" key={pr.title}>
                <span className="thd-tile thd-tile-orange thd-tile-lg">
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
      <section className="section section-soft thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our ThredUp services</h2>
            <p className="lead">Eight services covering the whole resale operation. On ThredUp, acceptance, payout tier and seasonal timing decide the return, so that is where the work starts.</p>
          </div>
          <div className="thd-services-grid">
            {services.map((sv) => (
              <article className="thd-service-card" key={sv.num}>
                <p className="thd-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="thd-closing">Selling resale elsewhere too? See <Link href="/the-realreal-seller-management/">The RealReal</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Acceptance rate and payout per bag are the two things that most often decide whether Clean Out is worth it.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="thd-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to ThredUp.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work here is sorting work: the contents file you build before shipping is what processing, pricing and payout all judge.</p>
          </div>
          <div className="thd-ops-grid">
            {catalogCards.map((c) => (
              <article className="thd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="thd-closing">On the last few sellers we took on, most bags had no contents record at all. Building one is usually free payout and fewer lost pieces.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>ThredUp search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes brand search, category browsing, sale events and seasonal collections. Brand, size and condition accuracy address the largest share.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="thd-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>ThredUp advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around ThredUp centre on sale events, seasonal collections and shipping timing. Landing in season matters more than discount depth.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="thd-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is decided at sorting: condition, completeness and brand mix are the storefront. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="thd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="thd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="thd-bullets-card">
            <div className="thd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="thd-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section thd-page thd-navy">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control the listing or checkout, so optimization means everything upstream — and on ThredUp, selection, condition and timing do most of the selling.</p>
          </div>
          <div className="thd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="thd-journey-item">
                <h4 className="thd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right thd-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="thd-conv-grid">
            {conversionCards.map((c) => (
              <article className="thd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list thd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="thd-closing thd-closing-navy">A seller who ships everything trains the payout tiers to do the pricing. Selecting pieces that earn a real percentage is worth more than bigger bags.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Acceptance outcomes, time to sale and payout accuracy affect seller returns directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The thrift calendar concentrates around wardrobe refresh, back-to-school, holiday dressing and sale events. Planning bags around them decides a large share of the year.</p>
          </div>
          <div className="thd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="thd-timeline-item">
                <h4 className="thd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right thd-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="thd-ops-grid">
            {campaignCards.map((c) => (
              <article className="thd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="thd-closing">Peak moments are won on sorting and shipping preparation, not last-minute price cuts. Treating wardrobe-refresh season as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our ThredUp growth process</h2>
            <p className="lead">Six steps. Selection, condition and routing sit at the front, because nothing else can start until items are accepted and listed.</p>
          </div>
          <div className="thd-steps-grid">
            {steps.map((st) => (
              <article className="thd-step-card" key={st.num}>
                <p className="thd-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="thd-closing">Shipping bigger bags harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>ThredUp services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="thd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`thd-compare-row${i % 2 === 1 ? " thd-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for ThredUp</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="thd-why-grid">
            {whyUs.map((w) => (
              <article className="thd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>ThredUp results &amp; case studies</h2>
            <p className="lead">Three sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="thd-case-grid">
            {cases.map((c) => (
              <article className="thd-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="thd-case-sub">{c.sub}</p>
                <Image className="thd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="thd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="thd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="thd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="thd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="thd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="thd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="thd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row thd-case-btns">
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
      <section className="section thd-page">
        <div className="container">
          <div className="thd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ThredUp FAQs</h2>
            <p className="lead">Eight questions that come up in most ThredUp conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section thd-page final-cta-blue thd-cta">
        <div className="container">
          <h2>Find out what your wardrobe could earn on ThredUp</h2>
          <p className="lead">Book a ThredUp audit. We will review brand mix, condition grading, payout-tier expectations, seasonal timing and channel allocation, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row thd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ThredUp audit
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
