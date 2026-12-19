import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Ankorstore Wholesale Management Agency | Europe",
  description:
    "Ankorstore wholesale management for brands selling to independent retailers across Europe: brand approval, multilingual catalog, wholesale pricing, payment terms, fulfilment and reorders.",
  alternates: { canonical: "https://dazzlecommerce.com/ankorstore-wholesale-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ankorstore-wholesale-management/",
    siteName: "Dazzle Commerce",
    title: "Ankorstore Wholesale Management Agency | Europe",
    description:
      "Ankorstore wholesale management for brands selling to independent retailers across Europe: brand approval, multilingual catalog, wholesale pricing, payment terms, fulfilment and reorders.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ankorstore Wholesale Management Agency | Europe",
    description:
      "Ankorstore wholesale management for brands selling to independent retailers across Europe: brand approval, multilingual catalog, wholesale pricing, payment terms, fulfilment and reorders.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on Ankorstore?",
    "a": "Ankorstore is a wholesale marketplace connecting brands with independent retailers, with its strength in Europe. Brands are reviewed and approved against current criteria covering product fit, wholesale readiness and fulfilment capability; approval is not guaranteed and criteria change. We assess your readiness honestly first, including whether margins survive wholesale pricing and cross-border delivery."
  },
  {
    "q": "How do Ankorstore fees and commission work?",
    "a": "Ankorstore generally charges commission on orders placed through the marketplace, and the rate and any additional costs depend on your arrangement and order type. Terms change, so rather than quote a headline percentage we model contribution from the current rate card: commission, shipping, returns handling and the cost of payment terms included, per market."
  },
  {
    "q": "What payment terms do retailers get?",
    "a": "Eligible retailers may buy on extended payment terms — Ankorstore has long marketed terms of up to 60 days — while brand payout timing follows the platform's current terms. Eligibility and exact timing are set by Ankorstore and can change, so we confirm the current position for your account and build the cash-flow effect into pricing."
  },
  {
    "q": "Do retailers need approval too?",
    "a": "Yes. Retailers are vetted before they can buy, so you are selling to genuine independent stores rather than the general public. That vetting is part of the value, and it also means discovery is competitive: approved retailers choose among many brands in each category."
  },
  {
    "q": "What minimum order should we set?",
    "a": "Ankorstore is built around accessible minimums for independent retailers, and your opening and reorder minimums should let a small store trial you without destroying your margin after commission and shipping. We model minimums and case packs against contribution per market instead of copying a competitor."
  },
  {
    "q": "Which languages and markets should we prioritise?",
    "a": "The markets where your category, price point and delivery times are competitive — not all of Europe at once. Listings need proper localisation, not machine translation, because retailers search and buy in their own language. We sequence markets by likely contribution and expand once reorders prove the model."
  },
  {
    "q": "Can you manage Ankorstore alongside Faire and our own store?",
    "a": "Yes, and pricing architecture matters: wholesale prices across platforms, retail prices and any marketplace prices have to coexist without undermining stockists. We plan the channels together so European wholesale growth does not cannibalise existing accounts."
  },
  {
    "q": "Who owns the Ankorstore account and retailer relationships?",
    "a": "You do, always. We work under our own permissions inside your brand account. If the relationship ends, we remove our access and everything — catalog, creative, campaigns and documentation — stays with you."
  }
];

const heroStats: { icon: string; value: string; label: string }[] = [
  {
    "icon": "fa-solid fa-globe",
    "value": "Europe",
    "label": "Retailers reached"
  },
  {
    "icon": "fa-solid fa-rotate",
    "value": "Reorders",
    "label": "Built into the plan"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "2.7x",
    "label": "Promotion ROAS"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "On time",
    "label": "Delivery protected"
  }
];

const heroChecks: string[] = [
  "Brand approval and wholesale readiness assessed honestly before launch",
  "Commission, minimum orders and payment terms modelled into pricing",
  "Catalog localised per market, not translated once and copied"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-file-circle-question",
    "title": "Approval sought before ready",
    "body": "Brands apply without wholesale pricing, packaging or cross-border fulfilment in place, then stall."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "One language for all of Europe",
    "body": "Listings complete in English and thin everywhere else, so retailers in other markets never find them."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Wholesale pricing without margin maths",
    "body": "Prices set from retail discounts, without commission, shipping and terms costs in the calculation."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Incomplete catalog data",
    "body": "Case packs, lead times, materials and dimensions missing, so retailers pass without asking."
  },
  {
    "icon": "fa-solid fa-arrow-up-wide-narrow",
    "title": "Minimums that block trial orders",
    "body": "Opening minimums set for the brand's convenience, not a small retailer's first-order risk."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal buying windows missed",
    "body": "Holiday ranges listed after European retailers have placed their seasonal orders."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Slow or unreliable cross-border delivery",
    "body": "First orders arriving late or with paperwork problems, quietly ending reorder potential."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion behind incomplete listings",
    "body": "Sponsored placement sending retailers to a storefront that cannot convert them."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Channel price conflict",
    "body": "Direct-to-consumer discounts undercutting the retailers you are asking to stock you."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as bad luck",
    "body": "Return reasons never analysed, so the same packaging or expectation issues repeat."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of true profitability",
    "body": "Commission, shipping, terms costs and returns living outside the reporting, per market."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person handling European wholesale alongside another job, so retailer messages get noticed too late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Ankorstore Account & Storefront Management",
    "body": "Brand approval, storefront presentation, settings and the weekly rhythm that keeps the brand orderable.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Wholesale Catalog & Pricing Management",
    "body": "Listings, case packs, minimums, lead times and wholesale price architecture per market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Ankorstore SEO & Retailer Discovery",
    "body": "Keyword, category and attribute research in each market's language.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Ankorstore Advertising & Promotions",
    "body": "Sponsored placement and promotional offers structured around retailer margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Trade Campaign Management",
    "body": "Trade fair moments, seasonal buying windows and holiday range planning."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Brand Content & Creative",
    "body": "Product, lifestyle and display imagery with localised copy per market.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Reorder Optimization",
    "body": "Minimums, delivery times, packaging and the reorder path for existing stockists.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Wholesale Strategy",
    "body": "Contribution modelling by market, retailer cohort analysis and expansion planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Retailer search and category demand by market",
      "Competitor wholesale price-position analysis",
      "Values and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around local retailer search terms",
      "Materials, dimensions and care completed in full",
      "Wholesale and suggested retail pricing shown clearly",
      "Copy localised per market, not machine-translated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Listing creation and completeness management",
      "Case packs, variants and minimums structured",
      "Category placement and attribute accuracy",
      "Image compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Discovery and click tracking by market",
      "Order conversion by retailer type",
      "Reorder rate by cohort and season",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Brand account management — users, settings and notifications",
    "Order acceptance, retailer messaging and issue resolution",
    "Pricing, minimums and lead-time monitoring per market"
  ],
  [
    "Storefront and brand presentation management",
    "Operational monitoring — paused, out-of-stock and incomplete listings",
    "Inventory coordination including seasonal stock planning"
  ],
  [
    "Fulfilment management — packing standards and delivery discipline",
    "Performance reporting on orders, reorders, ratings and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from retailer search behaviour in each language",
    "Titles and attributes aligned to category browsing",
    "Brand values and certifications completed where they apply"
  ],
  [
    "Category placement and collection curation",
    "Content quality — imagery, specifications and brand story depth",
    "New-arrival and seasonal range presentation per market"
  ],
  [
    "Price position and minimums as discovery factors",
    "Retailer ratings and delivery record as visibility factors",
    "Competitor visibility tracking by category, market and season"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored placement structured by product, margin and intent",
    "Targeting by retailer category, market and buying season",
    "Budget management by placement and competitive position"
  ],
  [
    "Budget pacing built around seasonal buying windows and trade moments",
    "Placement and search-term analysis reviewed weekly",
    "Campaign-window budget scaling rather than flat annual spend"
  ],
  [
    "Promotional offers modelled with commission and shipping together",
    "Market-level budget split across countries",
    "Advertising performance measured against contribution after all costs"
  ]
];

const healthLists: string[][] = [
  [
    "Order acceptance and delivery monitoring against thresholds",
    "Listing status — paused, incomplete and out-of-stock items",
    "Retailer message response time and rating tracking"
  ],
  [
    "Cancellation, return and damage tracking with cause analysis",
    "Inventory and availability monitoring, including seasonal cover",
    "Pricing and minimum monitoring across competing brands"
  ],
  [
    "Wholesale terms, tax and invoicing documentation awareness",
    "Cross-border delivery and paperwork compliance",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Ankorstore size and background guidelines",
    "Display and shelf-styling shots retailers can picture in store",
    "Specification graphics covering dimensions, materials and case packs",
    "Localised versions of every graphic, written per market"
  ],
  [
    "Seasonal range creative produced ahead of buying windows",
    "Trade fair and collection presentation assets",
    "Packaging photography that sets fulfilment expectations",
    "Short brand video where the category supports it"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aliexpress-tile-main.webp",
    "alt": "A skincare benefit board showing a dropper bottle, texture and ingredients",
    "title": "Specification graphics"
  },
  {
    "img": "/images/aliexpress-tile-lifestyle.webp",
    "alt": "A cabin living room with leather chairs and a wood-burning stove",
    "title": "Lifestyle & shelf styling"
  },
  {
    "img": "/images/daraz-tile-lifestyle.webp",
    "alt": "Pump bottles and a dropper bottle styled against a deep red wall",
    "title": "Main product image"
  },
  {
    "img": "/images/aliexpress-tile-variation.webp",
    "alt": "Fanned colour test strips in rows of bright squares",
    "title": "Colour & variant range"
  },
  {
    "img": "/images/aliexpress-tile-scale.webp",
    "alt": "A coiled measuring tape on a pink background",
    "title": "Size & scale reference"
  },
  {
    "img": "/images/aliexpress-tile-store.webp",
    "alt": "A monitor showing a storefront design interface on a desk",
    "title": "Brand storefront design"
  },
  {
    "img": "/images/b2b-acquisition.webp",
    "alt": "Four businesspeople discussing documents around a meeting table",
    "title": "Retailer relationship content"
  },
  {
    "img": "/images/walmart-case-harvest.webp",
    "alt": "A warehouse aisle with shelves of yellow and brown boxes",
    "title": "Wholesale fulfilment"
  }
];

const journeyLabels: string[] = [
  "Discovery",
  "Trial order",
  "Delivered well",
  "Reorder"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Wholesale margin left for the retailer",
      "Minimums that allow a low-risk trial",
      "Case packs matched to how retailers stock"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that sells product and display",
      "Complete specifications in the retailer's language",
      "Brand story and values stated plainly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Retailer ratings and delivery record",
      "Clear returns and damage handling",
      "Consistent pricing across channels and markets"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Cross-border delivery reliability",
      "Packaging that survives wholesale transit",
      "Reorder path kept frictionless"
    ]
  }
];

const campaignTimeline: string[] = [
  "Plan",
  "Range & pricing",
  "Assets due",
  "Retailer outreach",
  "Buying window",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Wholesale Calendar",
    "items": [
      "Seasonal buying windows and trade fair planning",
      "Holiday and spring range deadlines worked backwards",
      "Stock and cash-flow planning against forecast orders"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Promotional offers with modelled wholesale pricing",
      "Opening-order incentives and reorder offers",
      "Price-competitiveness monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Sponsored placement scaled for buying windows",
      "Existing retailer invitations and outreach",
      "Storefront and collection refresh per season and market"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Contribution analysis after commission, shipping and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next buying cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Brand approval readiness or storefront health, catalog completeness by language, wholesale pricing, discovery, delivery and reorder performance. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Retailer demand and competitor analysis per market, plus a contribution model with commission, shipping, terms and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around seasonal buying windows and priority markets, with named owners and stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Complete and localise the catalog, fix pricing and minimums, and protect delivery before chasing discovery."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Promotion and outreach paced to the wholesale calendar, scaled into buying windows and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, reorders and contribution monitored weekly, then scaling — more retailers, more ranges, more markets."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch wholesale on Ankorstore",
    "fit": "Brand approval support, storefront setup, catalog creation and a launch plan."
  },
  {
    "goal": "Fix invisible listings",
    "fit": "Catalog management — attribute completion, localisation and presentation."
  },
  {
    "goal": "Improve retailer discovery",
    "fit": "Ankorstore SEO — retailer keyword research per language and category."
  },
  {
    "goal": "Increase first orders",
    "fit": "Catalog optimization plus minimums plus promotion, in that order."
  },
  {
    "goal": "Win the seasonal windows",
    "fit": "Campaign management — range, pricing, stock and assets ready ahead."
  },
  {
    "goal": "Grow reorders",
    "fit": "Operations work — delivery reliability, messaging and reorder offers."
  },
  {
    "goal": "Improve promotion efficiency",
    "fit": "Advertising restructure — targeting, budgets and calendar-aware pacing."
  },
  {
    "goal": "Expand across Europe",
    "fit": "Multi-market wholesale strategy sequenced by contribution, not ambition."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Wholesale-Focused Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-circle-check",
    "title": "Readiness Honesty First",
    "items": []
  },
  {
    "icon": "fa-solid fa-calculator",
    "title": "Terms Modelled, Not Assumed",
    "items": []
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Localised Content as Standard",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Wholesale Calendar Discipline",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "items": []
  }
];

const whyUsBodies: string[] = [
  "Ankorstore behaves differently from a consumer marketplace, and we work to how independent retailers actually discover and reorder.",
  "We tell you whether margins and delivery survive European wholesale before selling you a launch plan.",
  "Commission, minimum orders, payment terms, shipping and returns in the pricing maths from day one.",
  "Catalog copy written per market rather than translated once, because that is how retailers search.",
  "Seasonal buying windows and trade moments planned months ahead rather than reacted to.",
  "Discovery, conversion and reorder cohorts by market drive decisions rather than category folklore.",
  "Contribution after commission, shipping, terms costs and returns, per market — less flattering, more useful.",
  "Ankorstore alongside Faire, your own store and direct wholesale accounts, on one pricing architecture."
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
    "name": "Casalumo Homeware",
    "sub": "Ankorstore — homeware brand, France & Germany",
    "img": "/images/aliexpress-case-casalumo.webp",
    "alt": "A tape measure and metal rulers laid out on a white surface",
    "gallery": "Casalumo dimension graphics",
    "challenge": "Listings complete in English only, with dimensions retailers needed for shelving buried or missing.",
    "services": "Catalog management, localisation and creative.",
    "strategy": "Rebuild listings in French and German, add dimension graphics, and restructure case packs for small stores.",
    "result": "Retailer orders up across both markets, with fewer pre-order questions and stronger reorders.",
    "metrics": [
      {
        "value": "+58%",
        "label": "Retailer orders"
      },
      {
        "value": "34%",
        "label": "Reorder rate"
      },
      {
        "value": "-22%",
        "label": "Pre-order queries"
      }
    ]
  },
  {
    "name": "Nordvelt Skincare",
    "sub": "Ankorstore — skincare brand, Northern Europe",
    "img": "/images/aliexpress-case-nordvelt.webp",
    "alt": "A plain white skincare bottle on a light background",
    "gallery": "Nordvelt shelf range",
    "challenge": "Good discovery, weak conversion: wholesale margin unclear and minimums set above a trial order.",
    "services": "Conversion optimization, pricing and listing management.",
    "strategy": "Clarify wholesale and suggested retail pricing, lower the trial barrier, and model terms into the price architecture.",
    "result": "Order conversion up on similar traffic, with first orders converting into seasonal reorders.",
    "metrics": [
      {
        "value": "+29%",
        "label": "Order conversion"
      },
      {
        "value": "+15%",
        "label": "First-order value"
      },
      {
        "value": "2.7x",
        "label": "Promotion ROAS"
      }
    ]
  },
  {
    "name": "Ridgeline Goods",
    "sub": "Ankorstore — lifestyle goods, multi-market",
    "img": "/images/aliexpress-case-ridgeline.webp",
    "alt": "A team working at computers in a bright office",
    "gallery": "Ridgeline wholesale operations",
    "challenge": "Seasonal ranges launched late in every market and delivery performance slipping under peak orders.",
    "services": "Campaign management, operations and analytics.",
    "strategy": "Move the range calendar ahead of buying windows, localise assets early and tighten fulfilment discipline.",
    "result": "Seasonal orders secured inside the window across three markets, with delivery ratings recovered.",
    "metrics": [
      {
        "value": "+49%",
        "label": "Seasonal orders"
      },
      {
        "value": "On time",
        "label": "Delivery restored"
      },
      {
        "value": "3",
        "label": "Markets scaled"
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
    <div className="ank-card-head">
      <span className="ank-tile ank-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ank-list-card">
      <div className="ank-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AnkorstoreWholesaleManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ank-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Ankorstore Wholesale Management</Pill>
              <h1>Ankorstore Wholesale Management for Brands Selling Across Europe</h1>
              <p className="lead">Brand storefront, multilingual wholesale catalog, retailer discovery and reorders across European markets — with commission, minimum orders and payment terms modelled honestly before volume is chased.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ank-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Ankorstore wholesale audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ank-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse aisle with tall shelving stacked with cardboard boxes"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ank-hero-stats">
                {heroStats.map((s) => (
                  <div className="ank-hero-stat" key={s.label}>
                    <span className="ank-hero-stat-icon">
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
      <section className="section ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Ankorstore wholesale challenges we solve</h2>
            <p className="lead">Ankorstore connects brands with independent retailers across Europe, which means languages, currencies and delivery expectations multiply. Most struggling brands stall on one of those before discovery is relevant.</p>
          </div>
          <div className="ank-prob-grid">
            {problems.map((p) => (
              <article className="ank-prob-card" key={p.title}>
                <span className="ank-tile ank-tile-orange ank-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Ankorstore wholesale services</h2>
            <p className="lead">Eight services covering the whole brand storefront. On Ankorstore, wholesale terms and catalog completeness in each market gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ank-services-grid">
            {services.map((s) => (
              <article className="ank-service-card" key={s.num}>
                <p className="ank-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ank-closing">Also selling direct to consumers? Plan wholesale and retail together — see <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Brand storefront &amp;amp; account management</h2>
            <p className="lead">The weekly operational work across markets: storefront presentation, order handling and the retailer relationships that turn first orders into reorders.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ank-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Ankorstore wholesale.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Wholesale catalog &amp;amp; pricing optimization</h2>
            <p className="lead">Retailers in each country buy on margin, minimums and confidence. Catalog work is front-loaded, because incomplete data in one language quietly removes you from that market.</p>
          </div>
          <div className="ank-ops-grid">
            {catalogCards.map((c) => (
              <article className="ank-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ank-closing">On the last few Ankorstore brands we audited, listings were complete in one language and thin in the rest. Completing them market by market is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Ankorstore search &amp;amp; retailer discovery</h2>
            <p className="lead">Retailers search by category, values and terms in their own language. Titles, attributes and brand story decide whether you surface; pricing and minimums decide whether they order.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ank-closing">Wholesale discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Ankorstore advertising &amp;amp; paid growth</h2>
            <p className="lead">Sponsored placement and promotions work best once the catalog converts in each market. Paying to send retailers to incomplete listings is the most common way this channel loses money.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ank-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Brand content &amp;amp; wholesale creative</h2>
            <p className="lead">Retailers are buying for their shelves, in their language, so imagery and copy have to sell the product and the display. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ank-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ank-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ank-bullets-card">
            <div className="ank-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ank-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ank-page ank-navy">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp;amp; reorder optimization</h2>
            <p className="lead">You do not control retailer approval or payment terms, so optimization means everything around them — minimums, delivery times, packaging and reorder friction.</p>
          </div>
          <div className="ank-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ank-journey-item">
                <h4 className="ank-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ank-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ank-conv-grid">
            {conversionCards.map((c) => (
              <article className="ank-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ank-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ank-closing ank-closing-navy">A first order that arrives late, damaged or with the wrong paperwork quietly ends the relationship. Cross-border fulfilment reliability is a conversion lever, not housekeeping.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Wholesale operations &amp;amp; account performance</h2>
            <p className="lead">The monitoring layer. Order acceptance, delivery performance and retailer ratings affect discovery and repeat business in every market.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, trade shows &amp;amp; seasonal peaks</h2>
            <p className="lead">European wholesale buying is seasonal and planned ahead, and trade fairs still shape retailer ranges. Ankorstore campaigns and seasonal windows decide a large share of the year.</p>
          </div>
          <div className="ank-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ank-timeline-item">
                <h4 className="ank-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ank-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ank-ops-grid">
            {campaignCards.map((c) => (
              <article className="ank-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ank-closing">Wholesale peaks are won on preparation — catalog, pricing and stock ready in each language before retailers place seasonal orders, not during them.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Ankorstore wholesale growth process</h2>
            <p className="lead">Six steps. Brand approval, terms and multilingual catalog completeness sit at the front, because retailer outreach cannot convert until the storefront can.</p>
          </div>
          <div className="ank-steps-grid">
            {steps.map((s) => (
              <article className="ank-step-card" key={s.num}>
                <p className="ank-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ank-closing">Chasing retailer volume across Europe before commission, terms and delivery economics are modelled is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Ankorstore wholesale services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="ank-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`ank-compare-row${i % 2 === 1 ? " ank-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Ankorstore</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ank-why-grid">
            {whyUs.map((w, i) => (
              <article className="ank-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Ankorstore wholesale results &amp;amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ank-case-grid">
            {cases.map((c) => (
              <article className="ank-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="ank-case-sub">{c.sub}</p>
                <Image
                  className="ank-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="ank-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ank-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ank-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ank-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ank-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ank-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ank-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ank-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section ank-page">
        <div className="container">
          <div className="ank-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Ankorstore wholesale FAQs</h2>
            <p className="lead">Eight questions that come up in most Ankorstore conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ank-page final-cta-blue ank-cta">
        <div className="container">
          <h2>Find out what your brand could actually sell wholesale across Europe</h2>
          <p className="lead">Book an Ankorstore wholesale audit. We will review your brand approval readiness or storefront, multilingual catalog and wholesale pricing, commission and terms economics, retailer discovery and reorder performance, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ank-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Ankorstore wholesale audit
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
