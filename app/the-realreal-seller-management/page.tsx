import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "The RealReal Seller Management Agency | Luxury Consignment Growth",
  description: "The RealReal consignor management for luxury resale: authentication-ready intake, pricing against commission tiers, markdown timing and sell-through for designer brands.",
  alternates: { canonical: "https://dazzlecommerce.com/the-realreal-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/the-realreal-seller-management/",
    siteName: "Dazzle Commerce",
    title: "The RealReal Seller Management Agency | Luxury Consignment Growth",
    description: "The RealReal consignor management for luxury resale: authentication-ready intake, pricing against commission tiers, markdown timing and sell-through for designer brands.",
  },
  twitter: {
    card: "summary_large_image",
    title: "The RealReal Seller Management Agency | Luxury Consignment Growth",
    description: "The RealReal consignor management for luxury resale: authentication-ready intake, pricing against commission tiers, markdown timing and sell-through for designer brands.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is The RealReal a marketplace I list on myself?",
    "a": "No. It is a consignment model: you send pieces in, The RealReal authenticates, photographs, prices and lists them, and you are paid a share of the selling price after commission. We manage what you consign, how it is prepared and how performance is tracked \u2014 we do not control its listing or authentication decisions."
  },
  {
    "q": "How does commission and payout work?",
    "a": "Commission is tiered: the share you keep generally rises with the selling price of the piece and can vary by category, so high-value items retain a larger percentage than lower-priced ones. Payouts follow its payment schedule after a sale, and unsold or returned items affect timing. We model net payout per piece on the current published tiers before anything is shipped, rather than quoting a single rate."
  },
  {
    "q": "What happens if an item fails authentication?",
    "a": "It is not listed, and it is returned or handled under its policies. Authentication is the platform\u2019s core promise to buyers, so borderline pieces, missing provenance or undisclosed repairs are a real risk. We screen condition, serials, receipts and repairs before intake so fewer pieces make a wasted round trip."
  },
  {
    "q": "Who sets the price, and what about markdowns?",
    "a": "The RealReal prices consigned items using its market data, and prices are typically reduced over time if a piece does not sell. That markdown cadence is exactly why intake timing and piece selection matter: the right item at the right season sells near its opening price, the wrong one discounts its way down."
  },
  {
    "q": "What sells best on The RealReal?",
    "a": "Recognisable luxury brands in strong condition \u2014 handbags, fine jewellery and watches, and designer ready-to-wear with clear size and season relevance. Lower-priced or heavily worn pieces often earn little after commission, and we will tell you when another channel suits them better."
  },
  {
    "q": "Can brands and retailers consign at volume?",
    "a": "Yes, boutiques, stylists, estates and retailers consign in volume, but volume without selection is where margin leaks. We build intake rules by brand tier, condition grade and expected net payout so scale does not mean shipping everything and hoping."
  },
  {
    "q": "Who owns the account and the inventory?",
    "a": "You do. The consignor account, payout history and unsold inventory remain yours; pieces are held on consignment, not bought from you. We operate with the access you grant and keep intake and payout records documented for you."
  },
  {
    "q": "Can you run The RealReal alongside other resale channels?",
    "a": "Yes, and usually should: top-tier authenticated pieces here, faster-moving contemporary stock on peer-to-peer resale, and your own store for repeat buyers. One inventory pool, allocated by expected net payout per channel rather than habit."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Authenticated",
    "label": "Expert-verified luxury"
  },
  {
    "icon": "fa-solid fa-percent",
    "value": "Tiered",
    "label": "Commission by price"
  },
  {
    "icon": "fa-solid fa-tag",
    "value": "Timed",
    "label": "Markdown discipline"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Net payout per piece"
  }
];

const heroChecks = [
  "Honest model first: this is consignment — The RealReal authenticates, prices and sells, acceptance is never guaranteed, and payout follows its commission tiers",
  "Intake planned by brand, category and condition so pieces clear authentication and sell before markdowns erode the payout",
  "Pricing and timing modelled after commission, so a fast sale is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Shipping everything",
    "body": "Sending whole wardrobes or stockrooms unsorted, then watching mid-tier pieces discount to near-nothing after commission."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Authentication failures",
    "body": "Pieces rejected for condition, repairs or provenance gaps that a pre-screen would have caught before shipping."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Commission surprise",
    "body": "Judging a sale by its headline price instead of the tiered payout actually received."
  },
  {
    "icon": "fa-solid fa-tag",
    "title": "Markdown drift",
    "body": "Slow pieces reduced again and again because nobody tracked days-on-market against the markdown cadence."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Condition optimism",
    "body": "Wear, odour, missing dust bags and hardware scratches graded generously at home and harshly at intake."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season missed",
    "body": "Coats consigned in spring and occasion dresses after the event season, selling at clearance logic."
  },
  {
    "icon": "fa-solid fa-gem",
    "title": "Hero pieces buried",
    "body": "High-value bags and watches sent in the same undifferentiated batch as low-value filler."
  },
  {
    "icon": "fa-solid fa-receipt",
    "title": "Provenance missing",
    "body": "Receipts, authenticity cards and service records left in a drawer while authentication asks questions."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns unplanned",
    "body": "Buyer returns and unsold-item handling never factored into payout expectations."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No payout view",
    "body": "No per-piece record of expected versus actual net, so the same losing categories keep being consigned."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Wrong channel allocation",
    "body": "Pieces that would net more on peer-to-peer resale consigned here, and vice versa."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow consignor follow-up",
    "body": "Intake queries and pricing questions answered late, stalling pieces that were ready to sell."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "The RealReal Consignor Management",
    "body": "Intake planning, account rhythm and payout tracking once pieces are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Intake & Catalog Preparation",
    "body": "Brand, model, condition and provenance files prepared before anything ships."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Pricing & Tier Analysis",
    "body": "Expected selling price and commission tier modelled per piece before consignment.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Markdown & Promotion Timing",
    "body": "Sale events and markdown windows planned around seasonality, not panic.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Consignment Planning",
    "body": "Resort, occasion, outerwear and gifting peaks stocked ahead of demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Condition & Presentation Prep",
    "body": "Cleaning, repair decisions and detail photography that support authentication.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Sell-Through Optimization",
    "body": "Days-on-market tracking and reallocation of pieces that are not moving.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Net payout by brand and category, plus allocation across resale channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": ["Brand and model demand research from resale market behaviour", "Comparable sold-price analysis by condition grade", "Commission-tier modelling at expected selling prices"]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Intake Files",
    "items": ["Brand, model, size, material and hardware recorded accurately", "Condition notes that match what authentication will find", "Receipts, cards and service history gathered per piece", "Repairs and alterations disclosed up front, never discovered"]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Consignment Structure",
    "items": ["Pieces grouped by brand tier and expected payout band", "Hero pieces separated from volume filler", "Seasonal batches timed to demand windows", "Hold-back rules for pieces better sold elsewhere"]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": ["Sell-through tracking by brand, category and price band", "Markdown timing reviewed against days on market", "Authentication rejection reasons feeding intake rules", "Continuous intake updates on a documented cycle"]
  }
];

const operationsLists: string[][] = [
  [
    "Consignor account management — intake batches, queries and follow-up",
    "Piece-level tracking from shipment to listing to payout",
    "Pricing and comparable-sale monitoring across luxury resale"
  ],
  [
    "Authentication query coordination with provenance ready to send",
    "Operational monitoring — intake status, listing status and markdowns",
    "Returns and unsold-item handling tracked per piece"
  ],
  [
    "Sale-event and seasonal batch planning",
    "Performance reporting on net payout, not headline prices",
    "Ongoing optimization queued weekly and prioritised by payout impact"
  ]
];

const organicLists: string[][] = [
  [
    "Brand and model keyword research from luxury resale search behaviour",
    "Designer, model and material terms recorded exactly as buyers search",
    "Attribute completeness — size, colour, hardware — feeding filters"
  ],
  [
    "Category placement matched to how collectors browse",
    "Condition grading honesty as a conversion factor",
    "Season and collection relevance stated where known"
  ],
  [
    "Price position against comparable authenticated listings",
    "Seasonal intake refreshed ahead of peak demand",
    "Competitor tracking across luxury resale platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event participation judged by net payout after commission",
    "Markdown depth modelled before a piece is consigned, not after",
    "Bundle logic for sets that sell better together"
  ],
  [
    "Campaign timing built around gifting, occasion and resort seasons",
    "Hero-piece spotlighting inside platform sale windows",
    "Launch batches separated from evergreen consignment flow"
  ],
  [
    "Discount tolerance set per brand tier in advance",
    "Channel-level allocation across consignment and peer-to-peer resale",
    "Promotion measured against net payout, not gross merchandise value"
  ]
];

const healthLists: string[][] = [
  [
    "Intake and authentication status monitoring per piece",
    "Listing status — live, discounted, returned or unsold",
    "Days-on-market tracking against markdown cadence"
  ],
  [
    "Payout tracking with tier verification per sale",
    "Sell-through monitoring by brand and category",
    "Price monitoring across luxury resale competitors"
  ],
  [
    "Provenance and condition-file maintenance",
    "Sale-event and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/jwl-hero.webp",
    "alt": "A necklace and ring photographed in close detail",
    "title": "Fine jewellery consignment"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "title": "Designer ready-to-wear"
  },
  {
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "A necklace and rings in a lit glass display case",
    "title": "Watches & jewellery cases"
  },
  {
    "img": "/images/lazada-case-aurelia.webp",
    "alt": "A model in an embroidered white suit against a grey backdrop",
    "title": "Occasion dressing"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and accessories arranged as a flat lay",
    "title": "Accessories & small leather goods"
  },
  {
    "img": "/images/usa-ind-jewelry.webp",
    "alt": "A pearl necklace on a display bust beside a perfume bottle",
    "title": "Statement pieces"
  },
  {
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "title": "Curated intake rail"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A jeweller working at a bench with tools and materials",
    "title": "Condition & repair checks"
  }
];

const creativeLists: string[][] = [
  [
    "Condition photography that documents wear honestly before shipping",
    "Hardware, lining, corners and serial detail captured per piece",
    "Provenance documents scanned and filed with each item",
    "Cleaning and minor-repair decisions made on payout maths"
  ],
  [
    "Dust bags, boxes and cards matched to pieces where they exist",
    "Seasonal batch presentation planned as a collection",
    "Brand-tier grouping that reads as curation, not clearance",
    "Detail records that answer authentication questions fast"
  ]
];

const journeyLabels = [
  "Consign",
  "Authenticate",
  "List & sell",
  "Payout"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": ["Price expectation set against authenticated comparables", "Brand-tier mix balanced between heroes and volume", "Markdown tolerance agreed before intake"]
  },
  {
    "title": "Presentation",
    "items": ["Condition honesty that survives authentication", "Provenance and completeness stated per piece", "Seasonal relevance timed to buyer demand"]
  },
  {
    "title": "Trust",
    "items": ["Authentication passed first time, not on appeal", "Accurate grading that keeps returns low", "Payout expectations set in net terms"]
  },
  {
    "title": "Retention",
    "items": ["Repeat consignment from satisfied wardrobes and boutiques", "Seasonal clear-outs planned as a rhythm", "Top pieces routed here first, every time"]
  }
];

const campaignTimeline = [
  "Plan",
  "Intake & provenance",
  "Authentication",
  "Season launch",
  "Sale event",
  "Payout review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Luxury Calendar",
    "items": ["Gifting, occasion, resort and outerwear seasons planned ahead", "Batches built around seasonal demand", "Intake shipped early enough to clear authentication"]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Markdown Mechanics",
    "items": ["Markdown cadence tracked per piece, not discovered later", "Sale-event participation by payout band", "Price monitoring across resale channels during events"]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Visibility",
    "items": ["Hero pieces timed into platform sale windows", "Seasonal collections consigned as a story", "New-batch support inside event traffic"]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Event",
    "items": ["Net payout after commission and returns", "Sell-through quality by brand tier", "Learnings fed into the next intake plan"]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Consignment history, brand mix, condition grading, authentication outcomes and net payout per piece. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Comparable sold prices, commission-tier modelling and a channel-allocation view across resale."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month consignment plan around the luxury calendar, with intake rules and target payouts."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix selection, condition prep and provenance files before shipping the next batch."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal batches and sale events timed to demand, scaled into proven categories."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Authentication, markdowns and payouts monitored weekly, then scaling \u2014 more categories, or adjacent resale channels."
  }
];

const fitRows = [
  {
    "goal": "Start consigning profitably",
    "fit": "Intake planning \u2014 brand-tier selection, condition screening and provenance files."
  },
  {
    "goal": "Stop authentication rejections",
    "fit": "Pre-screening \u2014 serials, repairs, condition and documentation checked before shipping."
  },
  {
    "goal": "Improve net payout per piece",
    "fit": "Tier modelling plus markdown timing plus channel allocation, in that order."
  },
  {
    "goal": "Sell faster before markdowns",
    "fit": "Seasonal batch timing and hero-piece separation from volume filler."
  },
  {
    "goal": "Win gifting and occasion seasons",
    "fit": "Stock, intake and sale-event planning for peak luxury demand."
  },
  {
    "goal": "Clear a wardrobe or estate",
    "fit": "Curated clear-out plan with honest routing of pieces that belong elsewhere."
  },
  {
    "goal": "Move slow consigned stock",
    "fit": "Days-on-market review, reallocation and markdown decisions per piece."
  },
  {
    "goal": "Expand across resale channels",
    "fit": "Multi-channel strategy across consignment, peer-to-peer resale and your own store on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-gem",
    "title": "Luxury Resale Focus",
    "body": "Authenticated consignment judged on net payout and sell-through speed, and we plan intake to win both."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Consignment",
    "body": "Authentication, pricing and acceptance sit with The RealReal; we prepare you properly and say so before you ship anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Provenance Discipline",
    "body": "Receipts, serials and condition files treated as payout protection, not admin."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "We Protect Authentication",
    "body": "Pre-screening that keeps rejection rates and wasted shipping low."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar Discipline",
    "body": "Occasion, resort and gifting peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net payout, days on market and rejection reasons drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Payout after commission and returns \u2014 less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Consignment alongside peer-to-peer resale and your own store, with inventory allocated by expected net."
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
    "name": "Maison Archive Resale",
    "sub": "The RealReal \u2014 handbags & small leather goods",
    "img": "/images/shopee-case-aurelia.webp",
    "alt": "A model photographed in a dress",
    "gallery": "Maison intake curation",
    "challenge": "Strong brands shipped unsorted, with mid-tier pieces discounting until commission left almost nothing.",
    "services": "Intake planning, tier modelling and seasonal batches.",
    "strategy": "Brand-tier intake rules, hero pieces separated, and batches timed ahead of gifting season.",
    "result": "Higher net payout per piece and fewer pieces reaching deep markdown.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Net payout"
      },
      {
        "value": "Fewer",
        "label": "Deep markdowns"
      },
      {
        "value": "Faster",
        "label": "Sell-through"
      }
    ]
  },
  {
    "name": "Hartwell Fine Jewellery",
    "sub": "The RealReal \u2014 jewellery & watches",
    "img": "/images/can-ind-jewelry.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "gallery": "Hartwell provenance files",
    "challenge": "Valuable pieces stalling at authentication for want of service records and serial documentation.",
    "services": "Provenance preparation and consignor management.",
    "strategy": "Document files built per piece before shipping, with condition photography to match.",
    "result": "Authentication passed first time on core pieces and payouts became predictable.",
    "metrics": [
      {
        "value": "Higher",
        "label": "First-pass rate"
      },
      {
        "value": "Steadier",
        "label": "Payouts"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      }
    ]
  },
  {
    "name": "Atelier North Wardrobe",
    "sub": "The RealReal \u2014 designer ready-to-wear",
    "img": "/images/dub-ind-fashion.webp",
    "alt": "A model in a silver strapless dress photographed in profile",
    "gallery": "Atelier seasonal batches",
    "challenge": "Occasion pieces consigned after the season, selling at clearance prices or not at all.",
    "services": "Seasonal planning and channel allocation.",
    "strategy": "Collection-timed batches, with off-season pieces routed to faster resale channels instead.",
    "result": "Steadier full-price sell-through and a wardrobe that clears each season.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "More",
        "label": "Repeat consignors"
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
    <div className="trr-card-head">
      <span className="trr-tile trr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="trr-list-card">
      <div className="trr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TheRealRealSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero trr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-gem">The RealReal Seller Management</Pill>
              <h1>The RealReal Seller Management for Luxury Consignment</h1>
              <p className="lead">The RealReal is authenticated luxury consignment, not a listing marketplace you operate yourself: you consign pieces, its experts authenticate, photograph, price and sell them, and your payout depends on the commission tier your item and selling price fall into. That model rewards consignors who send the right pieces, in the right condition, with provenance ready — and punishes bulk shipments of mid-tier stock that discount before they sell. We manage the consignor side like a portfolio: what to send, what to hold, when markdowns help and when they simply give margin away.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row trr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a RealReal audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="trr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jwl-gifting.webp"
                  alt="A diamond necklace displayed on a mannequin bust"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="trr-hero-stats">
                {heroStats.map((s) => (
                  <div className="trr-hero-stat" key={s.label}>
                    <span className="trr-hero-stat-icon">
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
      <section className="section trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>The RealReal seller challenges we solve</h2>
            <p className="lead">The RealReal rewards consignors who send recognisable luxury in honest condition, with provenance ready. Most disappointing payouts start with selection and timing, long before price is the issue.</p>
          </div>
          <div className="trr-prob-grid">
            {problems.map((pr) => (
              <article className="trr-prob-card" key={pr.title}>
                <span className="trr-tile trr-tile-orange trr-tile-lg">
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
      <section className="section section-soft trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our The RealReal services</h2>
            <p className="lead">Eight services covering the whole consignment operation. On The RealReal, authentication, commission tier and markdown timing decide the payout, so that is where the work starts.</p>
          </div>
          <div className="trr-services-grid">
            {services.map((sv) => (
              <article className="trr-service-card" key={sv.num}>
                <p className="trr-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="trr-closing">Selling resale elsewhere too? See <Link href="/depop-seller-management/">Depop</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Authentication pass rate and markdown timing are the two things that most often decide a consignor’s payout.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="trr-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to The RealReal.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work here is intake work: the file you build before shipping is what authentication, pricing and buyers all judge.</p>
          </div>
          <div className="trr-ops-grid">
            {catalogCards.map((c) => (
              <article className="trr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="trr-closing">On the last few consignors we took on, most pieces had no provenance file at all. Building one is usually free payout and fewer rejections.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>The RealReal search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes designer search, category browsing, sale events and seasonal collections. Brand and model accuracy address the largest share.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="trr-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>The RealReal advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around The RealReal centre on sale events, seasonal collections and markdown timing. Timing intake to the luxury calendar matters more than discount depth.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="trr-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is decided at intake: condition, completeness and provenance are the storefront. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="trr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="trr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="trr-bullets-card">
            <div className="trr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="trr-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section trr-page trr-navy">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control the listing or checkout, so optimization means everything upstream — and on The RealReal, selection, condition and timing do most of the selling.</p>
          </div>
          <div className="trr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="trr-journey-item">
                <h4 className="trr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right trr-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="trr-conv-grid">
            {conversionCards.map((c) => (
              <article className="trr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list trr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="trr-closing trr-closing-navy">A consignor who ships everything trains the markdown cadence to do the pricing. Selecting pieces that sell near opening price is worth more than deeper discounts later.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Authentication outcomes, days on market and payout accuracy affect consignor returns directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The luxury calendar concentrates around gifting, occasion dressing, resort, outerwear and sale events. Planning intake around them decides a large share of the year.</p>
          </div>
          <div className="trr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="trr-timeline-item">
                <h4 className="trr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right trr-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="trr-ops-grid">
            {campaignCards.map((c) => (
              <article className="trr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="trr-closing">Peak moments are won on intake and authentication preparation, not last-minute price cuts. Treating gifting season as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our The RealReal growth process</h2>
            <p className="lead">Six steps. Selection, condition and provenance sit at the front, because nothing else can start until pieces clear authentication and list.</p>
          </div>
          <div className="trr-steps-grid">
            {steps.map((st) => (
              <article className="trr-step-card" key={st.num}>
                <p className="trr-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="trr-closing">Shipping more pieces harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>The RealReal services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most consignors need two of these, not eight.</p>
          </div>
          <div className="trr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`trr-compare-row${i % 2 === 1 ? " trr-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for The RealReal</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="trr-why-grid">
            {whyUs.map((w) => (
              <article className="trr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>The RealReal results &amp; case studies</h2>
            <p className="lead">Three consignors with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="trr-case-grid">
            {cases.map((c) => (
              <article className="trr-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="trr-case-sub">{c.sub}</p>
                <Image className="trr-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="trr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="trr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="trr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="trr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="trr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="trr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="trr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row trr-case-btns">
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
      <section className="section trr-page">
        <div className="container">
          <div className="trr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>The RealReal FAQs</h2>
            <p className="lead">Eight questions that come up in most The RealReal conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section trr-page final-cta-blue trr-cta">
        <div className="container">
          <h2>Find out what your pieces could earn on The RealReal</h2>
          <p className="lead">Book a RealReal audit. We will review brand mix, condition grading, provenance, commission-tier expectations, markdown exposure and channel allocation, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row trr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a RealReal audit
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
