import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Udaan B2B Agency | Kirana & Retail Trade Growth in India",
  description: "Udaan agency services for Indian brands and distributors: B2B catalogue and case-pack pricing, GST-ready onboarding, kirana and retailer demand, credit-aware trading, fulfilment and collections discipline.",
  alternates: { canonical: "https://dazzlecommerce.com/udaan-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/udaan-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "Udaan B2B Agency | Kirana & Retail Trade Growth in India",
    description: "Udaan agency services for Indian brands and distributors: B2B catalogue and case-pack pricing, GST-ready onboarding, kirana and retailer demand, credit-aware trading, fulfilment and collections discipline.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Udaan B2B Agency | Kirana & Retail Trade Growth in India",
    description: "Udaan agency services for Indian brands and distributors: B2B catalogue and case-pack pricing, GST-ready onboarding, kirana and retailer demand, credit-aware trading, fulfilment and collections discipline.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Udaan and who buys there?",
    "a": "Udaan is an Indian B2B trade platform where kirana stores, retailers, chemists, HoReCa and other small businesses source FMCG, staples and general merchandise from brands, distributors and wholesalers. Buyers are businesses buying to resell, so margin, schemes and reliability beat consumer-style marketing."
  },
  {
    "q": "Is Udaan still operating in our category and city?",
    "a": "That is the first question we check, not an assumption. Udaan has restructured categories, coverage and services over the years, so we verify current serviceability for your products and pincodes, and the terms actually on offer, before any plan is sold to you."
  },
  {
    "q": "How do Udaan fees and margins work?",
    "a": "Plan around category-dependent platform or trade margins under your agreed terms, plus logistics, credit costs where applicable, returns and damage. There is no single published tariff we would quote on Udaan's behalf; we model landed margin per case on your actual terms."
  },
  {
    "q": "What do we need to onboard as a seller?",
    "a": "Expect GSTIN and business verification, bank details, brand authorisation where you distribute others' labels, and category licences such as FSSAI for food. Requirements are set by Udaan and can change, so we assemble the file before applying."
  },
  {
    "q": "How does trade credit work?",
    "a": "Credit to retailers, where offered, is subject to eligibility, limits and the financing arrangements in force at the time — it is not automatic and not free. We plan assortment and limits so credit drives reorder frequency without quietly becoming your bad-debt problem."
  },
  {
    "q": "Why are we listed but retailers do not reorder?",
    "a": "Usually landed price, scheme clarity or service: case packs that do not suit small stores, short expiry, stock-outs on hero SKUs, or deliveries that miss the retailer's day. First orders can be bought with discounts; reorders are earned operationally."
  },
  {
    "q": "Who owns the Udaan account and trade relationships?",
    "a": "Your business owns its brand, catalogue and trading records; what retailer data the platform shares is governed by your agreement. We operate with the access you grant and keep documentation with you."
  },
  {
    "q": "Can Udaan run alongside IndiaMART and general trade?",
    "a": "Yes, with channel discipline. IndiaMART generates inquiries, Udaan transacts with retailers, and your distributors still matter on the ground. Pricing and schemes must be architected so channels do not undercut each other in the same pincode."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Kirana",
    "label": "Retailer demand"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Case packs",
    "label": "Trade ordering"
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "value": "GST",
    "label": "Invoiced trade"
  },
  {
    "icon": "fa-solid fa-hand-holding-dollar",
    "value": "Credit",
    "label": "Where eligible"
  }
];

const heroChecks = [
  "Honest model first: Udaan coverage, categories and credit programmes have changed over time — we verify what is live for your category and pincodes before promising reach",
  "Catalogue and pricing written for the retailer: case packs, MRP and margin, schemes, GST invoicing and expiry discipline up front",
  "Credit-aware trading, because a B2B order is only revenue when it is delivered, accepted and collected"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Assuming yesterday's coverage",
    "body": "Planning national reach on old headlines, without checking live categories and pincodes."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Consumer listings in trade clothes",
    "body": "D2C copy with no case pack, MRP, margin or scheme detail a retailer needs."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles retailers do not search",
    "body": "Internal SKU codes instead of brand, pack size and the terms shopkeepers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Pack shots below trade bar",
    "body": "Lifestyle imagery that never shows the case, inner packs or expiry labelling."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Orders accepted, service missed",
    "body": "Stock-outs and late deliveries teaching retailers to keep a second supplier."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Schemes nobody can decode",
    "body": "Offers so conditional that the retailer cannot work out the landed price."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Festival demand unplanned",
    "body": "Diwali and wedding season arriving with no stock cover or credit headroom."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Expiry and damage returns",
    "body": "Short-dated stock pushed out, then returned at your cost with interest."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Credit without discipline",
    "body": "Limits and collections left vague until receivables become the business."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalogue out of date",
    "body": "Discontinued packs listed, new SKUs and price revisions never updated."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No reorder view",
    "body": "First orders celebrated, repeat rate by pincode never measured."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channels in silos",
    "body": "Udaan, distributors and IndiaMART priced against each other in the same market."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Udaan Account Management",
    "body": "Onboarding, category and pincode planning, and the weekly trading rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "B2B Catalogue & Case-Pack Management",
    "body": "Packs, MRP, margins, schemes and GST detail completed to trade standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Udaan SEO & Retailer Discovery",
    "body": "Keyword research for how shopkeepers search brands, packs and staples.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Schemes, Promotion & Visibility",
    "body": "Trade schemes and platform visibility modelled against collected margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Festival Management",
    "body": "Diwali, wedding, summer and monsoon demand planned with stock and credit ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Case, pack and shelf imagery that lets a retailer judge the product in seconds.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Reorder & Conversion Optimization",
    "body": "Assortment, pack sizes and service levels that turn first orders into habits.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Trade Expansion",
    "body": "Reorder rate by pincode and SKU, plus routes across Indian B2B channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from retailer search behaviour",
      "Landed-price benchmarking against local distributors",
      "GST, HSN and category licence requirements mapped"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product, pack size and case quantity clear",
      "MRP, trade price, margin and scheme stated without riddles",
      "Expiry, storage and damage terms up front",
      "Copy written for a shopkeeper buying to resell"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "SKUs grouped the way retailers replenish categories",
      "Pack sizes matched to kirana, chemist and HoReCa needs",
      "Hero SKUs, range builders and clearance kept distinct",
      "Pincode-level assortment where serviceability differs"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Reorder tracking by SKU, pincode and retailer cohort",
      "Returns and damage analysis feeding pack fixes",
      "Slow SKUs re-priced or retired on a cycle",
      "Continuous updates on a documented cadence"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding, verification and terms",
    "Catalogue and price-revision maintenance included",
    "Distributor and competitor price monitoring"
  ],
  [
    "Order, dispatch and delivery coordination",
    "Stock-out prevention on hero SKUs",
    "Retailer query handling in Hindi and English as needed"
  ],
  [
    "Scheme and promotion maintenance",
    "Reporting on orders, reorders and collections",
    "Weekly optimization queued by margin impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from shopkeeper search terms",
    "Title optimization with brand and pack size up front",
    "Attribute and pack completeness feeding filters"
  ],
  [
    "Category placement done properly",
    "Case and pack imagery as a click-through factor",
    "Availability and service record as ranking inputs"
  ],
  [
    "Landed price against local distributor alternatives",
    "Assortment refreshed ahead of festival demand",
    "Competitor tracking across Indian B2B platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Trade schemes modelled on collected margin, not dispatch",
    "Platform visibility tested by category and pincode",
    "New-SKU trial offers with reorder targets attached"
  ],
  [
    "Campaign timing around Diwali, wedding and summer peaks",
    "Trade-grade creative in the languages retailers read",
    "Launch support separated from evergreen replenishment"
  ],
  [
    "Credit cost counted inside every promotion",
    "Spend split across Udaan, IndiaMART and general trade",
    "Promotion judged on repeat orders, not first orders"
  ]
];

const healthLists: string[][] = [
  [
    "Account, GST and licence status monitoring",
    "Listing status — rejected or incomplete SKUs",
    "Dispatch, delivery and stock-out tracking"
  ],
  [
    "Collections, credit limits and overdue monitoring",
    "Expiry, damage and returns by SKU",
    "Landed-price drift against local trade"
  ],
  [
    "Documentation and compliance maintenance",
    "Festival and season calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ind-ind-food.webp",
    "alt": "Rows of sealed brown food packs on a wooden counter",
    "title": "Staples & FMCG packs"
  },
  {
    "img": "/images/ind-cross-van.webp",
    "alt": "A delivery van loaded with stacked cardboard cartons",
    "title": "Retailer delivery"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cartons, pouches and packaging materials arranged on a pallet",
    "title": "Case-pack presentation"
  },
  {
    "img": "/images/ind-case-nutriblend.webp",
    "alt": "A shopkeeper serving a customer across a stocked store counter",
    "title": "Kirana counter reality"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing and labelling parcels beside a laptop",
    "title": "Order preparation"
  },
  {
    "img": "/images/b2b-demand.webp",
    "alt": "Two businessmen reviewing trade plans over a laptop",
    "title": "Distributor planning"
  },
  {
    "img": "/images/ind-cross-hub.webp",
    "alt": "An aerial view of a logistics hub and parked vehicles",
    "title": "Supply-chain coverage"
  },
  {
    "img": "/images/mic-tile-packaging.webp",
    "alt": "A long warehouse aisle of racked sacks and cartons",
    "title": "Warehouse discipline"
  }
];

const creativeLists: string[][] = [
  [
    "Case, inner-pack and single-unit photography",
    "MRP, margin and scheme graphics retailers can forward",
    "Expiry and labelling close-ups that build trust",
    "Shelf and counter context for new SKUs"
  ],
  [
    "Hindi and regional-language campaign creative where useful",
    "Festival scheme artwork kept readable on small phones",
    "Short product clips for unfamiliar lines",
    "Price lists retailers can download and share"
  ]
];

const journeyLabels = [
  "Retailer search",
  "Margin check",
  "Case order",
  "Delivery & reorder"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Landed price against the local distributor",
      "Pack sizes matched to store size and cash flow",
      "Schemes a shopkeeper can decode in seconds"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Case imagery that survives comparison",
      "MRP, margin and expiry clarity",
      "Availability kept honest on hero SKUs"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "GST invoicing and verified business identity",
      "Deliveries that land on the promised day",
      "Damage and expiry handled without argument"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Reorder rhythm matched to shelf velocity",
      "Credit headroom for retailers who pay",
      "Range extension once trust is earned"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Onboarding & GST",
  "Catalogue ready",
  "Trade launch",
  "Festival peak",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Indian Trade Calendar",
    "items": [
      "Diwali, wedding season, summer and monsoon planned ahead",
      "Assortment refreshed before retailer stocking peaks",
      "Stock and credit headroom planned against demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Schemes with modelled collected margin",
      "Clearance separated from hero-SKU pricing",
      "Local distributor prices monitored through peak"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for stocking windows",
      "Catalogue refresh ahead of festival orders",
      "New-SKU trials inside peak footfall"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Collected margin after credit, damage and returns",
      "Reorder rate from festival-acquired retailers",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Live coverage for your category, catalogue, landed pricing, schemes, service and collections. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Retailer keyword and distributor-price research, plus a margin model with credit and logistics in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around India's trade calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, packs and service levels before buying visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Schemes and visibility timed to stocking seasons, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Reorders, collections and stock-outs weekly, then scaling — more pincodes, or adjacent B2B channels."
  }
];

const fitRows = [
  {
    "goal": "Reach kirana and small retail",
    "fit": "Onboarding and catalogue built to trade standard, pincode by pincode."
  },
  {
    "goal": "Fix SKUs retailers skip",
    "fit": "Case packs, margin clarity, schemes and pack imagery."
  },
  {
    "goal": "Improve retailer discovery",
    "fit": "Udaan SEO plus category placement and availability discipline."
  },
  {
    "goal": "Turn first orders into reorders",
    "fit": "Service levels, pack sizes and credit headroom that reward repeat buying."
  },
  {
    "goal": "Win Diwali stocking",
    "fit": "Stock, schemes and credit ready before the peak."
  },
  {
    "goal": "Control credit and collections",
    "fit": "Limits, ageing and follow-up built into weekly trading."
  },
  {
    "goal": "Reduce expiry and damage",
    "fit": "Stock rotation, pack fixes and honest shelf-life detail."
  },
  {
    "goal": "Expand across Indian B2B",
    "fit": "Udaan alongside IndiaMART and general trade on one price architecture."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Retailer-First Focus",
    "body": "Shopkeepers reorder on margin and reliability; we build catalogues that win that calculation."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Coverage",
    "body": "Udaan's categories and programmes have changed over time; we verify what is live before promising anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Trade-Data Discipline",
    "body": "Case packs, MRP and schemes treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "GST & Collections Rigour",
    "body": "Invoicing, credit limits and ageing monitored weekly, because dispatched is not collected."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Trade Calendar Discipline",
    "body": "Diwali and wedding stocking planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Reorder Data",
    "body": "Repeat rate by pincode and SKU drives decisions, not first-order counts."
  },
  {
    "icon": "fa-solid fa-indian-rupee-sign",
    "title": "Transparent Reporting",
    "body": "Collected margin after credit and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Udaan alongside IndiaMART, TradeIndia and distributors, with one price architecture."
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
    "name": "Malwa Staples Co.",
    "sub": "Udaan — staples & packaged foods",
    "img": "/images/b2b-hero.webp",
    "alt": "A warehouse aisle stacked with cartons on tall racking",
    "gallery": "Malwa case-pack rebuild",
    "challenge": "Good staples listed like consumer packs: no case pricing, vague schemes, short expiry surprises.",
    "services": "Catalogue, pricing and stock discipline.",
    "strategy": "Trade-standard packs with margin and expiry clarity, hero SKUs never stocked out.",
    "result": "Retailer reorders steadier, expiry returns down.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Reorder rate"
      },
      {
        "value": "Fewer",
        "label": "Expiry returns"
      },
      {
        "value": "Steadier",
        "label": "Hero availability"
      }
    ]
  },
  {
    "name": "Deccan Home Essentials",
    "sub": "Udaan — household & personal care",
    "img": "/images/ind-ind-home.webp",
    "alt": "A bright living room with a sofa and large windows",
    "gallery": "Deccan scheme simplification",
    "challenge": "Schemes so conditional that shopkeepers bought from the local distributor instead.",
    "services": "Scheme architecture and festival planning.",
    "strategy": "One-page landed-price offers, Diwali stocking plan and credit headroom for paying retailers.",
    "result": "Festival orders up, with collections kept clean.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Landed price"
      },
      {
        "value": "Higher",
        "label": "Festival orders"
      },
      {
        "value": "Cleaner",
        "label": "Collections"
      }
    ]
  },
  {
    "name": "Awadh Distribution",
    "sub": "Udaan — multi-brand FMCG distribution",
    "img": "/images/ind-insight-festive.webp",
    "alt": "A team reviewing performance charts around a meeting table",
    "gallery": "Awadh pincode programme",
    "challenge": "National ambitions, patchy service: pincodes listed that the warehouse could not actually serve.",
    "services": "Coverage audit, assortment and service levels.",
    "strategy": "Assortment cut to serviceable pincodes, delivery days promised honestly, then expanded on evidence.",
    "result": "Fewer failed deliveries and a repeat rate worth scaling.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Failed deliveries"
      },
      {
        "value": "Higher",
        "label": "Repeat rate"
      },
      {
        "value": "Better",
        "label": "Pincode focus"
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
    <div className="uda-card-head">
      <span className="uda-tile uda-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="uda-list-card">
      <div className="uda-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function UdaanB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero uda-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Udaan B2B Agency</Pill>
              <h1>Udaan Agency for Indian Brands & Distributors</h1>
              <p className="lead">Udaan is an Indian B2B trade platform connecting brands, distributors and wholesalers with kirana stores, retailers and small businesses, built around transparent pricing, ordering in case packs and — where offered and eligible — trade credit and logistics support. It is not a consumer marketplace and it is not a lead directory: retailers compare your landed price, schemes, margins and delivery reliability, then reorder from whoever makes their shelf profitable. We build and run Udaan presences that win that comparison, pincode by pincode.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row uda-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Udaan audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="uda-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-ind-b2b.webp"
                  alt="A forklift moving boxed goods through a tall warehouse aisle"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="uda-hero-stats">
                {heroStats.map((s) => (
                  <div className="uda-hero-stat" key={s.label}>
                    <span className="uda-hero-stat-icon">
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
      <section className="section uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Udaan seller challenges we solve</h2>
            <p className="lead">Udaan rewards trade-standard catalogues, honest landed pricing and service retailers can set their week by. A consumer listing with a case pack bolted on convinces nobody.</p>
          </div>
          <div className="uda-prob-grid">
            {problems.map((pr) => (
              <article className="uda-prob-card" key={pr.title}>
                <span className="uda-tile uda-tile-orange uda-tile-lg">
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
      <section className="section section-soft uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Udaan services</h2>
            <p className="lead">Eight services covering the whole B2B trade operation. Coverage truth, catalogue completeness and collections discipline gate everything else, so that is where the work starts.</p>
          </div>
          <div className="uda-services-grid">
            {services.map((sv) => (
              <article className="uda-service-card" key={sv.num}>
                <p className="uda-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="uda-closing">Selling B2B elsewhere too? See <Link href="/indiamart-b2b-agency/">IndiaMART</Link>, <Link href="/tradeindia-b2b-agency/">TradeIndia</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Hero-SKU availability and delivery reliability are the two things that most often hold a trade seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="uda-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Udaan.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because retailers shortlist suppliers from pack, price and scheme before any conversation starts.</p>
          </div>
          <div className="uda-ops-grid">
            {catalogCards.map((c) => (
              <article className="uda-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="uda-closing">On the last few distributors we took on, listings hid the retailer's margin. Stating it plainly is usually free reorder rate.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Udaan search &amp; organic visibility</h2>
            <p className="lead">Udaan discovery mixes retailer search, category browsing, schemes and service record. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="uda-closing">Platform search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Udaan advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Udaan centre on trade schemes and platform visibility. Timing them to stocking seasons matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="uda-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The case-pack photo is the storefront in trade comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="uda-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="uda-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="uda-bullets-card">
            <div className="uda-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="uda-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section uda-page uda-navy">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control the retailer's cash flow, so optimization means everything upstream — landed price, pack size, credit and service do most of the selling.</p>
          </div>
          <div className="uda-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="uda-journey-item">
                <h4 className="uda-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right uda-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="uda-conv-grid">
            {conversionCards.map((c) => (
              <article className="uda-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list uda-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="uda-closing uda-closing-navy">A seller who only chases first orders buys the same retailers every quarter. Building reorder economics into the catalogue is often worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Stock-outs, collections and expiry affect retailer trust and real margin directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">India's trade calendar concentrates around Diwali, wedding season, summer and monsoon stocking. Planning assortment, stock and credit around them decides a large share of the year.</p>
          </div>
          <div className="uda-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="uda-timeline-item">
                <h4 className="uda-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right uda-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="uda-ops-grid">
            {campaignCards.map((c) => (
              <article className="uda-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="uda-closing">Stocking peaks are won on catalogue and credit preparation, not last-minute schemes. Treating Diwali as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Udaan growth process</h2>
            <p className="lead">Six steps. Coverage truth and catalogue completeness sit at the front, because nothing else can start until retailers can find, price and trust you.</p>
          </div>
          <div className="uda-steps-grid">
            {steps.map((st) => (
              <article className="uda-step-card" key={st.num}>
                <p className="uda-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="uda-closing">Buying visibility for unserviceable pincodes is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Udaan services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands and distributors need two of these, not eight.</p>
          </div>
          <div className="uda-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`uda-compare-row${i % 2 === 1 ? " uda-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Udaan</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="uda-why-grid">
            {whyUs.map((w) => (
              <article className="uda-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Udaan results &amp; case studies</h2>
            <p className="lead">Three Indian trade businesses with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="uda-case-grid">
            {cases.map((c) => (
              <article className="uda-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="uda-case-sub">{c.sub}</p>
                <Image className="uda-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="uda-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="uda-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="uda-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="uda-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="uda-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="uda-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="uda-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row uda-case-btns">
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
      <section className="section uda-page">
        <div className="container">
          <div className="uda-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Udaan FAQs</h2>
            <p className="lead">Eight questions that come up in most Udaan conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section uda-page final-cta-blue uda-cta">
        <div className="container">
          <h2>Find out what your company could do on Udaan</h2>
          <p className="lead">Book a Udaan audit. We will verify live coverage for your category, then review catalogue, landed pricing, schemes, service and collections, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row uda-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Udaan audit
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
