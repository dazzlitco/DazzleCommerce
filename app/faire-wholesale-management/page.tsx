import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Faire Wholesale Management Agency | Brand Growth",
  description:
    "Faire wholesale management for brands: brand application and storefront, wholesale catalog and pricing, retailer outreach, net terms and commission modelling, orders, fulfilment and reorders.",
  alternates: { canonical: "https://dazzlecommerce.com/faire-wholesale-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/faire-wholesale-management/",
    siteName: "Dazzle Commerce",
    title: "Faire Wholesale Management Agency | Brand Growth",
    description:
      "Faire wholesale management for brands: brand application and storefront, wholesale catalog and pricing, retailer outreach, net terms and commission modelling, orders, fulfilment and reorders.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Faire Wholesale Management Agency | Brand Growth",
    description:
      "Faire wholesale management for brands: brand application and storefront, wholesale catalog and pricing, retailer outreach, net terms and commission modelling, orders, fulfilment and reorders.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on Faire?",
    "a": "Faire is a wholesale marketplace connecting brands with independent retailers. Brands apply and are approved against Faire's current criteria, which consider product fit, wholesale readiness and fulfilment capability; approval is not guaranteed and criteria change. We assess your readiness honestly first, including whether your margins survive wholesale pricing at all."
  },
  {
    "q": "How do Faire fees and commission work?",
    "a": "Faire generally charges commission on marketplace orders, with different treatment for orders from retailers you bring to the platform yourself, plus payment-related costs where applicable. Rates and terms change and vary by arrangement, so rather than quote a headline percentage we model your contribution from the current rate card: commission, shipping, returns handling and the cost of payment terms included."
  },
  {
    "q": "What are net payment terms and who carries the risk?",
    "a": "Eligible retailers may buy on extended payment terms, commonly marketed as net 60, while brands are typically paid on a faster schedule under Faire's current terms. Eligibility and exact timing are set by Faire and can change, so we confirm the current position for your account and build the cash-flow effect into pricing rather than discover it later."
  },
  {
    "q": "Do retailers need approval too?",
    "a": "Yes. Retailers are vetted by Faire before they can buy, which is part of the platform's value: you are selling to genuine independent stores rather than the general public. It also means discovery is competitive — approved retailers choose among many brands, so catalog quality and terms matter."
  },
  {
    "q": "What minimums should we set?",
    "a": "Low enough for a small retailer to trial you, high enough to protect margin after commission and shipping. Opening-order and reorder minimums usually differ, and case packs should match how retailers actually stock. We model minimums against contribution instead of copying a competitor."
  },
  {
    "q": "Why are retailers not finding or ordering from us?",
    "a": "Usually a combination of incomplete catalog data, wholesale pricing that leaves retailers no margin, minimums that block trial orders, slow lead times, or weak brand presentation. We diagnose which of those is binding before spending on promotion."
  },
  {
    "q": "Can you manage Faire alongside our direct-to-consumer store?",
    "a": "Yes, and pricing architecture matters: wholesale, retail and any marketplace prices have to coexist without undermining your stockists. We plan the channels together so Faire growth does not cannibalise your own store or your existing retail accounts."
  },
  {
    "q": "Who owns the Faire account and retailer relationships?",
    "a": "You do, always. We work under our own permissions inside your brand account. If the relationship ends, we remove our access and everything — catalog, creative, campaigns and documentation — stays with you."
  }
];

const heroStats: { icon: string; value: string; label: string }[] = [
  {
    "icon": "fa-solid fa-store",
    "value": "+64%",
    "label": "Retailer orders"
  },
  {
    "icon": "fa-solid fa-rotate",
    "value": "Reorders",
    "label": "Built into the plan"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "2.9x",
    "label": "Promotion ROAS"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "On time",
    "label": "Fulfilment protected"
  }
];

const heroChecks: string[] = [
  "Application and wholesale readiness assessed honestly before launch",
  "Commission, net terms and shipping modelled into wholesale pricing",
  "Catalog, minimums and lead times built for retailer trial and reorder"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-file-circle-question",
    "title": "Application made before ready",
    "body": "Brands apply without wholesale pricing, packaging or fulfilment in place, then stall at approval."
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
    "body": "Holiday ranges listed after retailers have already placed their seasonal orders."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Late or poorly packed fulfilment",
    "body": "First orders arriving late or damaged, quietly ending reorder potential."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion behind incomplete listings",
    "body": "Sponsored placement sending retailers to a storefront that cannot convert them."
  },
  {
    "icon": "fa-solid fa-handshake-slash",
    "title": "Existing retailers ignored",
    "body": "Current stockists not invited or recognised, missing the most efficient orders on the platform."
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
    "body": "Commission, shipping subsidies, terms costs and returns living outside the reporting."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person handling wholesale alongside another job, so retailer messages and deadlines get noticed too late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Faire Account & Storefront Management",
    "body": "Application, storefront presentation, settings and the weekly rhythm that keeps the brand orderable.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Wholesale Catalog & Pricing Management",
    "body": "Listings, case packs, minimums, lead times and wholesale price architecture."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Faire SEO & Retailer Discovery",
    "body": "Keyword, category and attribute research for how retailers search Faire.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Faire Advertising & Promotions",
    "body": "Sponsored placement and promotional offers structured around retailer margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Trade Campaign Management",
    "body": "Market events, seasonal buying windows and holiday range planning."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Brand Content & Creative",
    "body": "Product, lifestyle and display imagery that sells to retailers and their shelves.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Reorder Optimization",
    "body": "Minimums, lead times, packaging and the reorder path for existing stockists.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Wholesale Strategy",
    "body": "Contribution modelling, retailer cohort analysis and expansion planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Retailer search and category demand analysis",
      "Competitor wholesale price-position analysis",
      "Values and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around retailer search terms",
      "Materials, dimensions and care completed in full",
      "Wholesale and suggested retail pricing shown clearly",
      "Brand story written for independent retailers"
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
      "Discovery and click tracking by product",
      "Order conversion by retailer type",
      "Reorder rate by cohort and season",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Brand account management — users, settings and notifications",
    "Order acceptance, messaging and issue resolution",
    "Pricing, minimums and lead-time monitoring"
  ],
  [
    "Storefront and brand presentation management",
    "Operational monitoring — paused, out-of-stock and incomplete listings",
    "Inventory coordination including seasonal stock planning"
  ],
  [
    "Fulfilment management — packing standards and ship-on-time discipline",
    "Performance reporting on orders, reorders, ratings and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from retailer search behaviour on Faire",
    "Titles and attributes aligned to category browsing",
    "Brand values and certifications completed where they apply"
  ],
  [
    "Category placement and collection curation",
    "Content quality — imagery, specifications and brand story depth",
    "New-arrival and seasonal range presentation"
  ],
  [
    "Price position and minimums as discovery factors",
    "Retailer ratings and fulfilment record as visibility factors",
    "Competitor visibility tracking by category and season"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored placement structured by product, margin and intent",
    "Targeting by retailer category and buying season",
    "Budget management by placement and competitive position"
  ],
  [
    "Budget pacing built around seasonal buying windows and market events",
    "Placement and search-term analysis reviewed weekly",
    "Campaign-window budget scaling rather than flat annual spend"
  ],
  [
    "Promotional offers modelled with commission and shipping together",
    "Existing-retailer and new-retailer budgets kept separate",
    "Advertising performance measured against contribution after all costs"
  ]
];

const healthLists: string[][] = [
  [
    "Order acceptance and ship-on-time monitoring against thresholds",
    "Listing status — paused, incomplete and out-of-stock items",
    "Retailer message response time and rating tracking"
  ],
  [
    "Cancellation, return and damage tracking with cause analysis",
    "Inventory and availability monitoring, including seasonal cover",
    "Pricing and minimum monitoring across competing brands"
  ],
  [
    "Wholesale terms and policy compliance maintenance",
    "Tax, invoicing and documentation awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Faire size and background guidelines",
    "Display and shelf-styling shots retailers can picture in store",
    "Specification graphics covering dimensions, materials and case packs",
    "Brand story imagery that explains why the range exists"
  ],
  [
    "Seasonal range creative produced ahead of buying windows",
    "Line sheets and collection presentation for trade moments",
    "Packaging photography that sets fulfilment expectations",
    "Short brand video where the category supports it"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-tile-detail.webp",
    "alt": "Hands shaping a clay pot on a pottery wheel",
    "title": "Maker story imagery"
  },
  {
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Skincare bottles and a reed diffuser styled on a wooden surface",
    "title": "Lifestyle & shelf styling"
  },
  {
    "img": "/images/daraz-tile-main.webp",
    "alt": "Eyeglasses arranged on a lit circular display",
    "title": "Main product image"
  },
  {
    "img": "/images/walmart-tile-lifestyle.webp",
    "alt": "A styled interior corner with a console table and wine shelving",
    "title": "In-store display context"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fanned colour swatch chart over a desk",
    "title": "Colour & variant range"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A yellow tape measure extended on a white background",
    "title": "Size & scale reference"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging materials on pallets",
    "title": "Wholesale packaging"
  },
  {
    "img": "/images/shopee-tile-main.webp",
    "alt": "A white studio set with chairs, plants and lighting stands",
    "title": "Brand storefront imagery"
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
      "Complete specifications and lead times",
      "Brand story and values stated plainly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Retailer ratings and fulfilment record",
      "Clear returns and damage handling",
      "Consistent pricing across channels"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Ship-on-time reliability",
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
      "Seasonal buying windows and market event planning",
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
      "Storefront and collection refresh per season"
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
    "body": "Application readiness or storefront health, catalog completeness, wholesale pricing, discovery, fulfilment and reorder performance. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Retailer demand and competitor analysis, plus a contribution model with commission, shipping, terms and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around seasonal buying windows, with named owners, target metrics and stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Complete the catalog, fix pricing and minimums, and protect fulfilment before chasing discovery."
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
    "goal": "Launch wholesale on Faire",
    "fit": "Application support, storefront setup, catalog creation and a launch plan."
  },
  {
    "goal": "Fix invisible listings",
    "fit": "Catalog management — attribute completion, pricing clarity and presentation."
  },
  {
    "goal": "Improve retailer discovery",
    "fit": "Faire SEO — retailer keyword research, categories and brand story."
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
    "fit": "Operations work — fulfilment reliability, messaging and reorder offers."
  },
  {
    "goal": "Improve promotion efficiency",
    "fit": "Advertising restructure — targeting, budgets and calendar-aware pacing."
  },
  {
    "goal": "Expand wholesale overall",
    "fit": "Multi-channel wholesale strategy across Faire, trade shows and direct accounts."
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
    "icon": "fa-solid fa-rotate",
    "title": "Reorders as the Goal",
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
  "Faire behaves differently from a consumer marketplace, and we work to how retailers actually discover and reorder.",
  "We tell you whether your margins and fulfilment survive wholesale before selling you a launch plan.",
  "Commission, net terms, shipping and returns in the pricing maths from day one.",
  "First orders are trials; the plan is built around the second and third order.",
  "Seasonal buying windows planned months ahead rather than reacted to.",
  "Discovery, conversion and reorder cohorts drive decisions rather than category folklore.",
  "Contribution after commission, shipping, terms costs and returns — less flattering, more useful.",
  "Faire alongside your own store, marketplaces and direct wholesale accounts, on one pricing architecture."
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
    "name": "Kiln & Co Ceramics",
    "sub": "Faire — handmade ceramics brand",
    "img": "/images/etsy-case-aurelia.webp",
    "alt": "A pottery workspace with tools, clay and a wheel from above",
    "gallery": "Kiln & Co studio range",
    "challenge": "Beautiful products with incomplete wholesale data — no case packs, vague lead times and minimums that blocked trial orders.",
    "services": "Catalog management, pricing and operations.",
    "strategy": "Complete the wholesale catalog, restructure minimums for trial orders, and model pricing with commission and shipping included.",
    "result": "Retailer orders up strongly across the core range, with reorders following the first seasonal window.",
    "metrics": [
      {
        "value": "+64%",
        "label": "Retailer orders"
      },
      {
        "value": "38%",
        "label": "Reorder rate"
      },
      {
        "value": "On time",
        "label": "Fulfilment"
      }
    ]
  },
  {
    "name": "Harbour Bath Co",
    "sub": "Faire — bath and home brand",
    "img": "/images/etsy-case-grooming.webp",
    "alt": "Black bathroom fittings and a pump bottle against white tiles",
    "gallery": "Harbour Bath Co shelf range",
    "challenge": "Discovery was fine; conversion was not. Retailers viewed the storefront and left without ordering.",
    "services": "Conversion optimization, creative and listing management.",
    "strategy": "Rebuild imagery around shelf display, clarify wholesale margin and lead times, and lower the trial barrier.",
    "result": "Order conversion up on similar traffic, with average first orders holding rather than shrinking.",
    "metrics": [
      {
        "value": "+27%",
        "label": "Order conversion"
      },
      {
        "value": "+12%",
        "label": "First-order value"
      },
      {
        "value": "2.9x",
        "label": "Promotion ROAS"
      }
    ]
  },
  {
    "name": "Paperfield Goods",
    "sub": "Faire — packaged stationery brand",
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black presentation box on woven fabric",
    "gallery": "Paperfield wholesale packaging",
    "challenge": "Seasonal ranges listed after retailers had placed holiday orders, and returns rising from transit damage.",
    "services": "Campaign management, packaging and analytics.",
    "strategy": "Move the range calendar ahead of buying windows and rebuild wholesale packaging standards.",
    "result": "Holiday orders secured inside the buying window, with damage returns down sharply.",
    "metrics": [
      {
        "value": "+52%",
        "label": "Seasonal orders"
      },
      {
        "value": "-31%",
        "label": "Damage returns"
      },
      {
        "value": "61%",
        "label": "Orders in window"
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
    <div className="fai-card-head">
      <span className="fai-tile fai-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fai-list-card">
      <div className="fai-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FaireWholesaleManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fai-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Faire Wholesale Management</Pill>
              <h1>Faire Wholesale Management for Independent Brands</h1>
              <p className="lead">Brand storefront, wholesale catalog and pricing, retailer discovery and reorders — managed as a wholesale channel, with commission, payment terms and retailer approval modelled honestly before volume is chased.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fai-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Faire wholesale audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fai-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="Hands shaping a clay vessel on a pottery wheel in a maker studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fai-hero-stats">
                {heroStats.map((s) => (
                  <div className="fai-hero-stat" key={s.label}>
                    <span className="fai-hero-stat-icon">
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
      <section className="section fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Faire wholesale challenges we solve</h2>
            <p className="lead">Faire rewards brands retailers can trust: complete wholesale pricing, low-friction minimums and reliable fulfilment. Most struggling brands are stuck on one of those before discovery is even relevant.</p>
          </div>
          <div className="fai-prob-grid">
            {problems.map((p) => (
              <article className="fai-prob-card" key={p.title}>
                <span className="fai-tile fai-tile-orange fai-tile-lg">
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
      <section className="section section-soft fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Faire wholesale services</h2>
            <p className="lead">Eight services covering the whole brand storefront. On Faire, wholesale terms and catalog completeness gate everything else, so that is where the work starts.</p>
          </div>
          <div className="fai-services-grid">
            {services.map((s) => (
              <article className="fai-service-card" key={s.num}>
                <p className="fai-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="fai-closing">Also selling direct to consumers? Plan wholesale and retail together — see <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-boxes-stacked" center>
              Operations
            </Pill>
            <h2>Brand storefront &amp;amp; account management</h2>
            <p className="lead">The weekly operational work: storefront presentation, order handling and the retailer relationships that turn first orders into reorders.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fai-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Faire wholesale.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Wholesale catalog &amp;amp; pricing optimization</h2>
            <p className="lead">Retailers buy on margin, minimums and confidence. Catalog work is front-loaded, because incomplete wholesale data quietly removes you from consideration.</p>
          </div>
          <div className="fai-ops-grid">
            {catalogCards.map((c) => (
              <article className="fai-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fai-closing">On the last few Faire brands we audited, a large share of listings lacked complete wholesale pricing, case packs or lead times. Completing them is usually free visibility with retailers.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Faire search &amp;amp; retailer discovery</h2>
            <p className="lead">Retailers search Faire by category, values and terms. Titles, attributes and brand story decide whether you surface; pricing and minimums decide whether they order.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fai-closing">Wholesale discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Faire advertising &amp;amp; paid growth</h2>
            <p className="lead">Sponsored placement and promotions work best once the catalog converts. Paying to send retailers to incomplete listings is the most common way this channel loses money.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fai-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Brand content &amp;amp; wholesale creative</h2>
            <p className="lead">Retailers are buying for their shelves, so imagery has to sell the product and the display. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="fai-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fai-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fai-bullets-card">
            <div className="fai-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fai-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fai-page fai-navy">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp;amp; reorder optimization</h2>
            <p className="lead">You do not control retailer approval or payment terms, so optimization means everything around them — minimums, lead times, packaging and reorder friction.</p>
          </div>
          <div className="fai-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fai-journey-item">
                <h4 className="fai-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right fai-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fai-conv-grid">
            {conversionCards.map((c) => (
              <article className="fai-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fai-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fai-closing fai-closing-navy">A first order that arrives late or badly packed quietly ends the relationship. Fulfilment reliability is a conversion lever, not housekeeping.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Wholesale operations &amp;amp; account performance</h2>
            <p className="lead">The monitoring layer. Order acceptance, ship-on-time performance and retailer ratings affect discovery and repeat business directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, trade shows &amp;amp; seasonal peaks</h2>
            <p className="lead">Wholesale buying is seasonal and planned ahead: retailers stock for spring, summer and the holidays months early. Faire campaigns and market events decide a large share of the year.</p>
          </div>
          <div className="fai-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fai-timeline-item">
                <h4 className="fai-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right fai-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fai-ops-grid">
            {campaignCards.map((c) => (
              <article className="fai-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fai-closing">Wholesale peaks are won on preparation — catalog, pricing and stock ready before retailers place seasonal orders, not during them.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Faire wholesale growth process</h2>
            <p className="lead">Six steps. Application, terms and catalog completeness sit at the front, because retailer outreach cannot start until the storefront can convert it.</p>
          </div>
          <div className="fai-steps-grid">
            {steps.map((s) => (
              <article className="fai-step-card" key={s.num}>
                <p className="fai-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="fai-closing">Chasing retailer volume before commission, terms and fulfilment economics are modelled is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Faire wholesale services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="fai-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`fai-compare-row${i % 2 === 1 ? " fai-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Faire</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="fai-why-grid">
            {whyUs.map((w, i) => (
              <article className="fai-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Faire wholesale results &amp;amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="fai-case-grid">
            {cases.map((c) => (
              <article className="fai-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="fai-case-sub">{c.sub}</p>
                <Image
                  className="fai-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="fai-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fai-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fai-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fai-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fai-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fai-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fai-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fai-case-btns">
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
      <section className="section fai-page">
        <div className="container">
          <div className="fai-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Faire wholesale FAQs</h2>
            <p className="lead">Eight questions that come up in most Faire conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fai-page final-cta-blue fai-cta">
        <div className="container">
          <h2>Find out what your brand could actually sell wholesale on Faire</h2>
          <p className="lead">Book a Faire wholesale audit. We will review your application readiness or storefront, catalog and wholesale pricing, commission and terms economics, retailer discovery and reorder performance, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fai-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Faire wholesale audit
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
