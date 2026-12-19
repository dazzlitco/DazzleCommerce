import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kogan Marketplace Seller Management Agency | Australia",
  description: "Kogan Marketplace seller management for Australia: curated seller onboarding, electronics and home listings, pricing, promotion, campaign planning and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/kogan-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kogan-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kogan Marketplace Seller Management Agency | Australia",
    description: "Kogan Marketplace seller management for Australia: curated seller onboarding, electronics and home listings, pricing, promotion, campaign planning and growth.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kogan Marketplace Seller Management Agency | Australia",
    description: "Kogan Marketplace seller management for Australia: curated seller onboarding, electronics and home listings, pricing, promotion, campaign planning and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any seller join Kogan Marketplace?",
    "a": "No — Kogan Marketplace is curated rather than open to everyone. Sellers are assessed on range, pricing, fulfilment capability and customer experience before approval, and categories can be selective. We prepare the application and range case properly, because a thin submission is the usual reason for a slow or refused onboarding."
  },
  {
    "q": "How is Kogan different from Amazon Australia or eBay?",
    "a": "Kogan built its name on value electronics and home products for Australian shoppers, and the marketplace sits inside that curated, deal-led storefront. Range fit, sharp pricing and reliable Australian fulfilment matter more than listing everything you sell elsewhere."
  },
  {
    "q": "How do Kogan Marketplace fees work?",
    "a": "Costs generally combine a category-based commission with fulfilment, shipping and any promotion you choose to run, and the detail varies by category and arrangement. We build a contribution model per product group before pricing, including warranty and returns handling under Australian consumer law."
  },
  {
    "q": "What categories suit Kogan?",
    "a": "Electronics, appliances, home and kitchen, health and beauty, sports and general value retail have historically suited Kogan's shopper. The test is whether the product fits a value-conscious Australian audience and can be fulfilled locally at a competitive delivered price."
  },
  {
    "q": "Do we need Australian stock and fulfilment?",
    "a": "In practice, yes for a good experience. Shoppers expect Australian dispatch, clear delivery times and straightforward warranty and returns handling. Overseas dispatch with long waits undermines both conversion and account standing."
  },
  {
    "q": "How do promotions and sale events work?",
    "a": "Kogan runs regular promotional moments and major sale events, including the big Australian retail peaks. Participation needs pricing, stock and creative prepared ahead of deadlines, with discount depth modelled against commission and shipping."
  },
  {
    "q": "What about warranty and Australian consumer law?",
    "a": "Products sold to Australian shoppers carry consumer guarantees that cannot be contracted out of, so warranty information, spare-parts thinking and returns processes need to be right from day one. We build that into listing content and operations rather than treating it as an afterthought."
  },
  {
    "q": "Who owns the Kogan seller account?",
    "a": "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tv",
    "value": "+27%",
    "label": "Campaign revenue"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "-15%",
    "label": "Late dispatch"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "2.5x",
    "label": "Promotion ROAS"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Healthy",
    "label": "Account standing"
  }
];

const heroChecks = [
  "Curated onboarding prepared properly — range, pricing and fulfilment case built before application",
  "Electronics and home listings with specification, warranty and delivery clarity Australian shoppers expect",
  "Sale events planned ahead, with discount depth modelled on margin"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A curated door treated as open",
    "body": "Applying with a thin range case and no fulfilment evidence, so onboarding stalls or is refused."
  },
  {
    "icon": "fa-solid fa-tv",
    "title": "Range that does not fit the shopper",
    "body": "Listing everything sold elsewhere instead of a value-led range matched to Kogan's audience."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification fields left blank",
    "body": "Screen size, capacity, compatibility and warranty details missing, so products miss filtered browsing."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Main images that undersell the product",
    "body": "Flat packshots competing against clean, benefit-led presentation in a deal-led storefront."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without a delivered-cost model",
    "body": "Prices set on product cost and commission alone, with shipping, warranty and returns erasing margin."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Dispatch that misses expectations",
    "body": "Slow or overseas dispatch against Australian delivery promises, dragging ratings down."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns and warranty handled ad hoc",
    "body": "Consumer-guarantee obligations treated as surprises instead of a designed process."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Sale events joined too late",
    "body": "Peak promotions entered at the deadline with no stock cover and unmodelled discounting."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion spend on weak listings",
    "body": "Paid visibility driving traffic to listings with poor imagery and thin specifications."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock depth in the wrong lines",
    "body": "Units concentrated in slow movers while hero products sell out during peak events."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of true profitability",
    "body": "Commission, shipping, promotion cost and returns living outside the reporting, product by product."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person running the account alongside another job, so deadlines and account notices get missed."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kogan Account Management",
    "href": "/ecommerce-management/",
    "body": "Onboarding, account operations, seller settings and the weekly rhythm that keeps the store healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-box-open",
    "title": "Catalogue & Listing Management",
    "body": "Range curation, listing creation, attributes, variations and catalogue hygiene."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Kogan Search & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword and attribute research for how Australian shoppers search and filter."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Kogan Promotion & Advertising",
    "href": "/ecommerce-ppc/",
    "body": "On-platform promotion and sponsored visibility structured by margin and event calendar."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Sale Event Management",
    "body": "Peak-season sales and major event planning, pricing, stock cover and post-campaign analysis."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Product imagery, specification graphics, storefront creative and campaign assets."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Main-image testing, price presentation, warranty clarity and review-driven trust."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Product-level performance, returns analysis, contribution modelling and range expansion planning."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and filter research per category",
      "Competitor range and price-position analysis",
      "Category and onboarding requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around model, size and key specification terms",
      "Warranty, compatibility and in-the-box information in full",
      "Delivery and returns information stated clearly",
      "Attributes completed to category requirement"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Listing creation and quality management",
      "Variation structure for size, colour and bundles",
      "Category placement and filter matching",
      "Image compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Click-through and conversion by product",
      "Search and filter visibility tracking",
      "Returns and warranty-claim rate by product",
      "Continuous refresh on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — users, settings, category approvals and notifications",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing, promotion and competitor position monitoring"
  ],
  [
    "Storefront and brand presentation where the category supports it",
    "Operational monitoring — paused, out-of-stock and restricted listings",
    "Inventory coordination including peak-event stock planning"
  ],
  [
    "Fulfilment management across Australian dispatch arrangements",
    "Performance reporting on sales, promotion spend, returns and account standing",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from how Australian shoppers search",
    "Title optimization within character limits and for mobile truncation",
    "Attribute completeness, which feeds relevance and filtered browsing"
  ],
  [
    "Category placement and deal-led merchandising fit",
    "Content quality — imagery, specification and warranty detail",
    "Sales velocity and account standing as ranking inputs"
  ],
  [
    "Price position against comparable products",
    "Dispatch speed, returns rate and service scores as visibility factors",
    "Competitor visibility tracking by category"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion structure by product, margin and campaign stage",
    "Sponsored visibility targeting by category and search intent",
    "Budget management by placement and competitive position"
  ],
  [
    "Budget pacing built around peak seasons and major events",
    "Performance analysis reviewed weekly at product level",
    "Campaign-window scaling rather than flat annual spend"
  ],
  [
    "Discount and promotion interaction modelled together",
    "New-product launch support versus proven-product scaling",
    "Advertising measured against contribution after returns"
  ]
];

const healthLists: string[][] = [
  [
    "Account standing and performance metric monitoring",
    "Listing status — paused, restricted and quality-flagged items",
    "Dispatch time and tracking performance"
  ],
  [
    "Cancellation, claim and return tracking with cause analysis",
    "Inventory and peak-event availability monitoring",
    "Pricing and promotion monitoring across competing sellers"
  ],
  [
    "Product safety, labelling and warranty-information maintenance",
    "Australian consumer law and regulatory awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-electronics.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Electronics imagery"
  },
  {
    "img": "/images/noon-tile-main.webp",
    "alt": "A close product shot of a games controller",
    "title": "Gaming & accessories"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Home & living images"
  },
  {
    "img": "/images/lazada-tile-main.webp",
    "alt": "A photo studio set dressed for a product shoot",
    "title": "Main product image"
  },
  {
    "img": "/images/ebay-tile-infographic.webp",
    "alt": "Two designers working at monitors showing layout designs in an office",
    "title": "Specification graphics"
  },
  {
    "img": "/images/aliexpress-tile-spec.webp",
    "alt": "Designer reviewing brand artwork on a desktop screen",
    "title": "Comparison graphics"
  },
  {
    "img": "/images/daraz-tile-main.webp",
    "alt": "A cream jar photographed on a tiered display",
    "title": "Health & beauty images"
  },
  {
    "img": "/images/walmart-tile-seasonal.webp",
    "alt": "A flat screen monitor in a design workspace",
    "title": "Seasonal campaign creative"
  }
];

const creativeLists: string[][] = [
  [
    "Clean product imagery meeting platform size and background guidelines",
    "Specification and compatibility graphics that answer pre-purchase questions",
    "Warranty and in-the-box information presented visually",
    "Lifestyle imagery establishing everyday Australian use"
  ],
  [
    "Colour-true variation imagery so finishes match what arrives",
    "Sale-event creative produced ahead of deadlines",
    "Storefront creative maintained across peak windows",
    "Short product video where the category supports it"
  ]
];

const journeyLabels = [
  "Discovery",
  "Listing",
  "Order placed",
  "Delivered & supported"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered-price competitiveness against comparable products",
      "Titles and attributes aligned to specification-led search intent",
      "Bundle and deal presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Main-image legibility in deal-led browsing",
      "Specification, size and compatibility clarity",
      "Warranty and delivery information up front"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Reviews and photo reviews from real buyers",
      "Brand and storefront presentation",
      "Australian warranty and returns assurances stated clearly"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Australian dispatch speed and tracking reliability",
      "Clear delivery estimates by region",
      "Return and warranty-cause reduction product by product"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Peak event",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar",
    "items": [
      "Peak-season and major event planning for Australia",
      "Click Frenzy, Black Friday and Boxing Day timing",
      "Stock and cash-flow planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Sale participation with modelled pricing",
      "Bundles, deals and shipping-support construction",
      "Price-competitiveness monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Promotion budget scaling for peak windows",
      "Campaign and category placement where available",
      "Storefront and campaign asset refresh"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution after discount, commission, shipping and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next peak cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness or account health, listing quality, search visibility, promotion history, returns causes and fulfilment economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor and price-position analysis, plus a contribution model with commission, shipping, warranty and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around peak seasons and sale events, with named owners, target metrics and stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Curate the range, fix attributes, rebuild specifications and imagery, and protect account standing before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Promotion structured and paced to the event calendar, scaled hard into peak events and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Returns, account health and contribution monitored weekly, then scaling — more products, new categories, or deeper peak coverage."
  }
];

const fitRows = [
  {
    "goal": "Get approved on Kogan",
    "fit": "Curated onboarding — range case, pricing evidence, fulfilment proof and application preparation."
  },
  {
    "goal": "Fix invisible listings",
    "fit": "Listing management — attribute completion, specification-led titles and imagery rebuilds."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Kogan search optimization — keyword, filter and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus promotion plus sale-event participation, in that order."
  },
  {
    "goal": "Cut returns and warranty claims",
    "fit": "Fit-for-purpose work — specification clarity, compatibility guidance and claim-cause analysis."
  },
  {
    "goal": "Win the peak events",
    "fit": "Campaign management — event planning, pricing, stock and assets."
  },
  {
    "goal": "Improve promotion efficiency",
    "fit": "Promotion restructure — targeting, budgets and peak-window pacing."
  },
  {
    "goal": "Expand categories",
    "fit": "Multi-category strategy across electronics, home and general retail on one range plan."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplace-Focused Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-door-open",
    "title": "Onboarding Prepared Properly",
    "items": []
  },
  {
    "icon": "fa-solid fa-tv",
    "title": "Electronics & Home Fluency",
    "items": []
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Fulfilment Modelled, Not Assumed",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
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
    "title": "Multi-Marketplace Capability",
    "items": []
  }
];

const whyUsBodies = [
  "Kogan is curated and deal-led, and we work to how it actually approves, ranks and sells.",
  "Range, pricing and fulfilment case built before application, because the door is selective.",
  "Specification, compatibility and warranty content written the way Australian shoppers compare.",
  "Australian dispatch routes decided on contribution maths and delivery promises.",
  "Click Frenzy, Black Friday and Boxing Day planned well ahead rather than reactively.",
  "Product-level click-through, conversion and returns drive decisions rather than category folklore.",
  "Contribution after commission, shipping, promotion and returns — less flattering, more useful.",
  "Kogan alongside Amazon Australia, eBay, your own store and other local channels, on one range strategy."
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
    "name": "Kitchenary Australia",
    "sub": "Kogan — kitchen & homeware",
    "img": "/images/lazada-case-kitchenary.webp",
    "alt": "A cookware set arranged on floating shelves",
    "gallery": "Kitchenary listing imagery",
    "challenge": "A broad range listed without curation, incomplete specifications and pricing that ignored delivered cost.",
    "services": "Catalogue management, account management and content.",
    "strategy": "Curate the range to value-led hero products, complete specifications and warranty detail, and rebuild main imagery.",
    "result": "Click-through and conversion up across the core range, with returns down at the next peak event.",
    "metrics": [
      {
        "value": "+27%",
        "label": "Campaign revenue"
      },
      {
        "value": "-14%",
        "label": "Returns rate"
      },
      {
        "value": "+20%",
        "label": "Conversion"
      }
    ]
  },
  {
    "name": "VacPro Home",
    "sub": "Kogan — appliances",
    "img": "/images/noon-case-kitchenary.webp",
    "alt": "Stainless steel kitchen utensils",
    "gallery": "VacPro specification creative",
    "challenge": "Promotion spend driving traffic to listings with thin compatibility and warranty information.",
    "services": "Conversion optimization, listing management and operations.",
    "strategy": "Rebuild specification graphics and warranty presentation, complete attributes, and tighten dispatch and claim handling.",
    "result": "Conversion up, claim rate down, and margin per order improved on the same range.",
    "metrics": [
      {
        "value": "+24%",
        "label": "Conversion"
      },
      {
        "value": "-15%",
        "label": "Claim rate"
      },
      {
        "value": "+12%",
        "label": "Margin/order"
      }
    ]
  },
  {
    "name": "Nordform Living",
    "sub": "Kogan — home & living",
    "img": "/images/shopee-case-kitchenary.webp",
    "alt": "A frying pan on a hob",
    "gallery": "Nordform peak-event creative",
    "challenge": "A flat promotion budget all year, so peak events were under-funded and slow lines kept spending.",
    "services": "Promotion management, campaign management and analytics.",
    "strategy": "Make the budget follow the Australian peak calendar and restructure promotion by margin band.",
    "result": "Promotion return up on similar annual spend, with most of it now deployed inside peak windows.",
    "metrics": [
      {
        "value": "2.5x",
        "label": "Promotion ROAS"
      },
      {
        "value": "56%",
        "label": "Spend in peaks"
      },
      {
        "value": "+25%",
        "label": "Promo revenue"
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
    <div className="kog-card-head">
      <span className="kog-tile kog-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kog-list-card">
      <div className="kog-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KoganSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kog-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Kogan Marketplace Seller Management</Pill>
              <h1>Kogan Marketplace Seller Management for Australian Retail</h1>
              <p className="lead">Curated onboarding, account operations, electronics and home listing quality, on-platform promotion and campaign planning — managed as one channel for value-conscious Australian shoppers.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kog-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kogan audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kog-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-hero.webp"
                  alt="Business owner packing online orders at a desk with a laptop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kog-hero-stats">
                {heroStats.map((s) => (
                  <div className="kog-hero-stat" key={s.label}>
                    <span className="kog-hero-stat-icon">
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
      <section className="section kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kogan seller challenges we solve</h2>
            <p className="lead">Kogan rewards a curated value range, complete specifications and reliable Australian fulfilment. Most struggling sellers are stuck on onboarding, range fit or delivery before promotion is even relevant.</p>
          </div>
          <div className="kog-prob-grid">
            {problems.map((p) => (
              <article className="kog-prob-card" key={p.title}>
                <span className="kog-tile kog-tile-orange kog-tile-lg">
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
      <section className="section section-soft kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kogan Marketplace services</h2>
            <p className="lead">Eight services covering the whole store. On Kogan, approval and range curation gate everything else, so that is where the work starts.</p>
          </div>
          <div className="kog-services-grid">
            {services.map((s) => (
              <article className="kog-service-card" key={s.num}>
                <p className="kog-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="kog-closing">Selling on other Australian marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/ecommerce-agency-australia/">Australia eCommerce</Link> page.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Range curation and dispatch reliability are the two things that most often hold a Kogan store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kog-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Kogan Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because nothing converts until specifications, warranty detail and imagery match how Australian shoppers compare and decide.</p>
          </div>
          <div className="kog-ops-grid">
            {catalogCards.map((c) => (
              <article className="kog-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kog-closing">On the last few Australian accounts we took on, a large share of listings had incomplete specification attributes. Fixing that is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Kogan search &amp; organic visibility</h2>
            <p className="lead">Visibility on Kogan blends relevance, specification completeness, delivered price, sales velocity and account health. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kog-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Kogan advertising &amp; paid growth</h2>
            <p className="lead">Promotion budget should follow the Australian peak calendar. A flat budget over-funds slow lines and under-funds the events where shoppers actually buy.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kog-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Specification-led by default, and campaign-heavy around peak events. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="kog-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kog-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kog-bullets-card">
            <div className="kog-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kog-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kog-page kog-navy">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Kogan the main image, the delivered price and the warranty clarity do most of the selling.</p>
          </div>
          <div className="kog-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kog-journey-item">
                <h4 className="kog-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right kog-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kog-conv-grid">
            {conversionCards.map((c) => (
              <article className="kog-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kog-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kog-closing kog-closing-navy">Thin specification content quietly caps conversion and inflates returns no matter how sharp the price is. Fixing listings is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Account standing, dispatch performance and returns rates affect placement and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Retail on Kogan runs on peak seasons and deal events. The calendar is concentrated, delivery expectations rise at peaks, and planning starts well before each one.</p>
          </div>
          <div className="kog-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kog-timeline-item">
                <h4 className="kog-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right kog-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kog-ops-grid">
            {campaignCards.map((c) => (
              <article className="kog-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kog-closing">Peak events are won on stock depth in hero lines and honest delivery promises, not on last-minute discounting. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kogan growth process</h2>
            <p className="lead">Six steps. Onboarding, range curation and specifications sit at the front, because nothing else can start until the store is approved and credible.</p>
          </div>
          <div className="kog-steps-grid">
            {steps.map((s) => (
              <article className="kog-step-card" key={s.num}>
                <p className="kog-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="kog-closing">Promoting listings with thin specifications and weak imagery is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kogan services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="kog-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`kog-compare-row${i % 2 === 1 ? " kog-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Kogan Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="kog-why-grid">
            {whyUs.map((w, i) => (
              <article className="kog-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kogan results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="kog-case-grid">
            {cases.map((c) => (
              <article className="kog-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="kog-case-sub">{c.sub}</p>
                <Image
                  className="kog-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="kog-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kog-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kog-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kog-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kog-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kog-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kog-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kog-case-btns">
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
      <section className="section kog-page">
        <div className="container">
          <div className="kog-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kogan Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Kogan conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section kog-page final-cta-blue kog-cta">
        <div className="container">
          <h2>Find out what your Kogan store is actually capable of</h2>
          <p className="lead">Book a Kogan audit. We will review onboarding readiness or account health, listing quality, promotion history and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row kog-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kogan audit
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
