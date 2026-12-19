import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tiki Seller Management Agency | Vietnam Marketplace Growth",
  description: "Tiki seller management for Vietnam: account operations, Vietnamese listings, TikiNOW fulfilment, on-platform promotion, campaign planning and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/tiki-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tiki-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Tiki Seller Management Agency | Vietnam Marketplace Growth",
    description: "Tiki seller management for Vietnam: account operations, Vietnamese listings, TikiNOW fulfilment, on-platform promotion, campaign planning and growth.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tiki Seller Management Agency | Vietnam Marketplace Growth",
    description: "Tiki seller management for Vietnam: account operations, Vietnamese listings, TikiNOW fulfilment, on-platform promotion, campaign planning and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on Tiki?",
    "a": "Tiki is a Vietnam marketplace, so sellers generally need a Vietnamese business presence or a local partner arrangement, with category documentation where the product requires it. We check eligibility, category rules and paperwork for your range before planning a launch."
  },
  {
    "q": "How is Tiki different from Shopee or Lazada in Vietnam?",
    "a": "Tiki has built its name on genuine products, books and a more curated, quality-led offer, with fast delivery through TikiNOW in major cities. Shoppers tend to arrive with higher trust expectations, so authenticity signals, accurate listings and delivery speed matter more than being the cheapest listing."
  },
  {
    "q": "How do Tiki seller fees work?",
    "a": "Costs generally combine a category-based commission with fulfilment, shipping support and any promotion or advertising you choose to run, and the detail varies by category and fulfilment route. We build a contribution model per product group before pricing, so campaign prices are never set without delivery and returns in the maths."
  },
  {
    "q": "What is TikiNOW and should we use it?",
    "a": "TikiNOW is Tiki's fast-delivery programme, with stock held closer to shoppers in major cities for rapid dispatch. It can lift conversion where shoppers value speed, but it ties up stock and adds fulfilment cost, so we model it category by category rather than assuming it."
  },
  {
    "q": "Do listings need to be in Vietnamese?",
    "a": "Yes, effectively. Vietnamese shoppers search and decide in Vietnamese, so titles, specifications and service messages need proper Vietnamese, not machine-translated English. We write and maintain listings in Vietnamese as standard."
  },
  {
    "q": "How do promotions and sale events work?",
    "a": "Tiki runs regular promotional moments and major sale events through the year. Participation needs pricing, stock and creative prepared ahead of deadlines, with discount depth modelled against commission and fulfilment so a campaign does not buy revenue at a loss."
  },
  {
    "q": "What categories perform well on Tiki?",
    "a": "Books, electronics, home goods, beauty, mother and baby, and genuine branded products across general categories have historically suited Tiki's trust-led positioning. Category approval and authenticity documentation matter, especially for branded goods."
  },
  {
    "q": "Who owns the Tiki seller account?",
    "a": "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "+29%",
    "label": "Campaign revenue"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.9",
    "label": "Shop rating focus"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "2.7x",
    "label": "Promotion ROAS"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Healthy",
    "label": "Account standing"
  }
];

const heroChecks = [
  "Vietnamese listings and service built for trust-led, quality-conscious shoppers",
  "TikiNOW and seller-fulfilment routes modelled on contribution, not assumed",
  "Sale events planned ahead, with discount depth modelled on margin"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "English listings in a Vietnamese store",
    "body": "Titles and specifications machine-translated or left in English, so shoppers cannot find or trust the product."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Weak authenticity signals",
    "body": "Branded goods listed without the documentation and presentation Tiki shoppers expect, inviting doubt and returns."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Delivery promises that slip",
    "body": "Dispatch and delivery times that miss Tiki's fast-delivery expectations in major cities."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Main images that do not build trust",
    "body": "Flat, poorly lit product shots competing against clean, genuine-product presentation."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without a fulfilment model",
    "body": "Prices set on product cost and commission alone, with TikiNOW, shipping and returns quietly erasing margin."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock in the wrong place",
    "body": "Units held far from demand while fast-delivery listings stock out during campaign peaks."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as bad luck",
    "body": "Return reasons never analysed, so the same expectation and description issues repeat."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Sale events joined too late",
    "body": "Promotions entered at the deadline with no stock cover, weak creative and unmodelled discounting."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion spend on weak listings",
    "body": "Paid visibility driving traffic to listings with poor imagery and thin Vietnamese content."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Incomplete attributes",
    "body": "Specification, warranty and origin fields left blank, so products miss filtered browsing."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of true profitability",
    "body": "Commission, fulfilment, promotion cost and returns living outside the reporting, product by product."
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
    "title": "Tiki Account Management",
    "href": "/ecommerce-management/",
    "body": "Account operations, seller settings, fulfilment configuration and the weekly rhythm that keeps the store healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-box-open",
    "title": "Catalogue & Listing Management",
    "body": "Vietnamese listing creation, attributes, variations and catalogue hygiene."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Tiki Search & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword and attribute research for how Vietnamese shoppers search and filter."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Tiki Promotion & Advertising",
    "href": "/ecommerce-ppc/",
    "body": "On-platform promotion and sponsored visibility structured by margin and event calendar."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Sale Event Management",
    "body": "Seasonal sales and major event planning, pricing, stock cover and post-campaign analysis."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Product imagery, specification graphics, storefront creative and campaign assets in Vietnamese."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Main-image testing, price presentation, trust signals and review-driven confidence."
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
      "Keyword and filter research in Vietnamese per category",
      "Competitor range and price-position analysis",
      "Category, authenticity and documentation requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around Vietnamese search terms",
      "Specification, warranty and origin information in full",
      "Usage and care information shoppers actually ask about",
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
      "Returns rate by product and reason",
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
    "Inventory coordination including TikiNOW stock planning"
  ],
  [
    "Fulfilment management across seller dispatch and TikiNOW routes",
    "Performance reporting on sales, promotion spend, returns and account standing",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from how Vietnamese shoppers search",
    "Title optimization within character limits and for mobile truncation",
    "Attribute completeness, which feeds relevance and filtered browsing"
  ],
  [
    "Category placement and genuine-product trust signals",
    "Content quality — imagery, specification and warranty detail",
    "Sales velocity and shop rating as ranking inputs"
  ],
  [
    "Price position against comparable genuine products",
    "Dispatch speed, returns rate and account standing as visibility factors",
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
    "Budget pacing built around seasonal sales and major events",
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
    "Inventory and TikiNOW availability monitoring",
    "Pricing and promotion monitoring across competing sellers"
  ],
  [
    "Product authenticity, labelling and documentation maintenance",
    "Vietnam tax and regulatory awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/shopee-tile-main.webp",
    "alt": "A product styling set with studio lighting",
    "title": "Main product image"
  },
  {
    "img": "/images/shopee-tile-spec.webp",
    "alt": "A designer working with a drawing tablet and colour swatches",
    "title": "Specification graphics"
  },
  {
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Skincare products arranged on a wooden table",
    "title": "Lifestyle images"
  },
  {
    "img": "/images/shopee-tile-variation.webp",
    "alt": "A circle of colour samples arranged on a table",
    "title": "Colour variations"
  },
  {
    "img": "/images/shopee-tile-decoration.webp",
    "alt": "Design books open beside a tablet and stylus",
    "title": "Storefront decoration"
  },
  {
    "img": "/images/shopee-tile-campaign.webp",
    "alt": "An artist working on a digital tablet in a studio",
    "title": "Campaign creative"
  },
  {
    "img": "/images/shopee-tile-promo.webp",
    "alt": "Working on a laptop beside a cup of coffee",
    "title": "Promotion banners"
  },
  {
    "img": "/images/shopee-tile-live.webp",
    "alt": "A group presenting in front of a camera",
    "title": "Livestream content"
  }
];

const creativeLists: string[][] = [
  [
    "Clean product imagery meeting platform size and background guidelines",
    "Specification and warranty graphics that answer trust questions",
    "Vietnamese text overlays written for local shoppers, not translated",
    "Lifestyle imagery establishing genuine, everyday use"
  ],
  [
    "Colour-true variation imagery so shades match what arrives",
    "Sale-event creative produced ahead of deadlines",
    "Storefront creative maintained across peak windows",
    "Short video and livestream content where the category supports it"
  ]
];

const journeyLabels = [
  "Discovery",
  "Listing",
  "Order placed",
  "Fast delivery"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price competitiveness against comparable genuine products",
      "Titles and attributes aligned to Vietnamese search intent",
      "Bundle and voucher presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Main-image legibility in mobile browsing",
      "Specification and warranty clarity",
      "Authenticity and origin information up front"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Reviews and photo reviews from real buyers",
      "Brand and storefront presentation",
      "Returns and delivery assurances stated clearly"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "TikiNOW speed where the category supports it",
      "Dispatch reliability and tracking quality",
      "Return-cause reduction product by product"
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
      "Seasonal sale and major event planning for Vietnam",
      "Tet and back-to-school demand timing",
      "Stock and cash-flow planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Sale participation with modelled pricing",
      "Vouchers, bundles and shipping-support construction",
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
      "Contribution after discount, commission, fulfilment and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next event cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account health, listing quality, search visibility, promotion history, returns causes and fulfilment economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Vietnamese keyword research, competitor and price-position analysis, plus a contribution model with commission, fulfilment and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around seasons and sale events, with named owners, target metrics and TikiNOW stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix attributes, rebuild Vietnamese listings and imagery, and protect account standing before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Promotion structured and paced to the event calendar, scaled hard into sale events and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Returns, account health and contribution monitored weekly, then scaling — more products, new categories, or deeper TikiNOW coverage."
  }
];

const fitRows = [
  {
    "goal": "Launch on Tiki",
    "fit": "Account setup, category approval, Vietnamese catalogue creation and a launch plan."
  },
  {
    "goal": "Fix invisible listings",
    "fit": "Listing management — attribute completion, Vietnamese titles and imagery rebuilds."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Tiki search optimization — keyword, filter and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus promotion plus sale-event participation, in that order."
  },
  {
    "goal": "Speed up delivery",
    "fit": "Fulfilment work — TikiNOW modelling, stock placement and dispatch discipline."
  },
  {
    "goal": "Win the sale events",
    "fit": "Campaign management — event planning, pricing, stock and assets."
  },
  {
    "goal": "Improve promotion efficiency",
    "fit": "Promotion restructure — targeting, budgets and event-window pacing."
  },
  {
    "goal": "Expand categories",
    "fit": "Multi-category strategy across general retail on one range plan."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplace-Focused Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Vietnamese-Native Listings",
    "items": []
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Trust and Authenticity First",
    "items": []
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Fulfilment Modelled, Not Assumed",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Sale Calendar Discipline",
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
  "Tiki behaves differently from discount-led marketplaces, and we work to how it actually ranks and sells.",
  "Titles, specifications and service written in Vietnamese for local shoppers, not translated.",
  "Documentation and presentation rebuilt before promotion spend, because trust decides conversion here.",
  "TikiNOW versus seller dispatch decided on contribution maths, category by category.",
  "Seasonal sales and major events planned well ahead rather than reactively.",
  "Product-level click-through, conversion and returns drive decisions rather than category folklore.",
  "Contribution after commission, fulfilment, promotion and returns — less flattering, more useful.",
  "Tiki alongside Shopee, Lazada, your own store and other Vietnam channels, on one range strategy."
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
    "name": "Aurelia Living",
    "sub": "Tiki — home & lifestyle",
    "img": "/images/shopee-case-aurelia.webp",
    "alt": "A model photographed in a dress",
    "gallery": "Aurelia Living listing imagery",
    "challenge": "English listings with incomplete attributes, sitting low in filtered browsing despite genuine products.",
    "services": "Catalogue management, account management and content.",
    "strategy": "Rebuild listings in Vietnamese around local search terms, complete attributes, and refresh main imagery with trust signals.",
    "result": "Click-through and conversion up across the core range, with returns down at the next sale event.",
    "metrics": [
      {
        "value": "+29%",
        "label": "Campaign revenue"
      },
      {
        "value": "-16%",
        "label": "Returns rate"
      },
      {
        "value": "+23%",
        "label": "Conversion"
      }
    ]
  },
  {
    "name": "NutriBlend VN",
    "sub": "Tiki — health & supplements",
    "img": "/images/shopee-case-nutriblend.webp",
    "alt": "A supplement container photographed with water splashes",
    "gallery": "NutriBlend campaign creative",
    "challenge": "Promotion spend driving traffic to listings with weak imagery and thin authenticity documentation.",
    "services": "Conversion optimization, listing management and operations.",
    "strategy": "Rebuild imagery and product information, complete documentation, and tighten dispatch and claim handling.",
    "result": "Conversion up, claim rate down, and margin per order improved on the same range.",
    "metrics": [
      {
        "value": "+25%",
        "label": "Conversion"
      },
      {
        "value": "-14%",
        "label": "Claim rate"
      },
      {
        "value": "+13%",
        "label": "Margin/order"
      }
    ]
  },
  {
    "name": "Kitchenary Vietnam",
    "sub": "Tiki — kitchen & homeware",
    "img": "/images/shopee-case-kitchenary.webp",
    "alt": "A frying pan on a hob",
    "gallery": "Kitchenary TikiNOW creative",
    "challenge": "A flat promotion budget all year, so sale events were under-funded and slow lines kept spending.",
    "services": "Promotion management, campaign management and analytics.",
    "strategy": "Make the budget follow the event calendar, model TikiNOW for hero products, and restructure promotion by margin band.",
    "result": "Promotion return up on similar annual spend, with most of it now deployed inside peak windows.",
    "metrics": [
      {
        "value": "2.7x",
        "label": "Promotion ROAS"
      },
      {
        "value": "57%",
        "label": "Spend in peaks"
      },
      {
        "value": "+26%",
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
    <div className="tki-card-head">
      <span className="tki-tile tki-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tki-list-card">
      <div className="tki-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TikiSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tki-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Tiki Seller Management</Pill>
              <h1>Tiki Seller Management for Brands Selling in Vietnam</h1>
              <p className="lead">Account operations, Vietnamese listing quality, TikiNOW fulfilment, on-platform promotion and campaign planning — managed as one channel for Vietnam's trust-led marketplace.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tki-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tiki audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tki-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/shopee-hero.webp"
                  alt="Busy Southeast Asian night market lined with stalls"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tki-hero-stats">
                {heroStats.map((s) => (
                  <div className="tki-hero-stat" key={s.label}>
                    <span className="tki-hero-stat-icon">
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
      <section className="section tki-page">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Tiki seller challenges we solve</h2>
            <p className="lead">Tiki rewards genuine products, Vietnamese content and fast, reliable delivery. Most struggling sellers are stuck on listings, trust signals or fulfilment before promotion is even relevant.</p>
          </div>
          <div className="tki-prob-grid">
            {problems.map((p) => (
              <article className="tki-prob-card" key={p.title}>
                <span className="tki-tile tki-tile-orange tki-tile-lg">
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
      <section className="section section-soft tki-page">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Tiki services</h2>
            <p className="lead">Eight services covering the whole store. On Tiki, Vietnamese listing quality and delivery speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="tki-services-grid">
            {services.map((s) => (
              <article className="tki-service-card" key={s.num}>
                <p className="tki-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tki-closing">Selling on other Vietnam marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/shopee-seller-management/">Shopee</Link> page.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tki-page">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Listing quality and dispatch reliability are the two things that most often hold a Tiki store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tki-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Tiki.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tki-page">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because nothing converts until Vietnamese content, attributes and trust signals match how local shoppers filter and decide.</p>
          </div>
          <div className="tki-ops-grid">
            {catalogCards.map((c) => (
              <article className="tki-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tki-closing">On the last few Vietnam accounts we took on, a large share of listings had incomplete attributes and translated titles. Fixing both is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tki-page">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Tiki search &amp; organic visibility</h2>
            <p className="lead">Visibility on Tiki blends relevance, trust signals, price competitiveness, sales velocity and account health. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tki-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section tki-page">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Tiki advertising &amp; paid growth</h2>
            <p className="lead">Promotion budget should follow the sale calendar. A flat budget over-funds slow lines and under-funds the events where Vietnamese shoppers actually buy.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tki-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tki-page">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Trust-led by default, and campaign-heavy around sale events. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="tki-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tki-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tki-bullets-card">
            <div className="tki-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tki-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tki-page tki-navy">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Tiki the main image, the authenticity signals and the delivery promise do most of the selling.</p>
          </div>
          <div className="tki-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tki-journey-item">
                <h4 className="tki-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right tki-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tki-conv-grid">
            {conversionCards.map((c) => (
              <article className="tki-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tki-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tki-closing tki-closing-navy">Thin Vietnamese content quietly caps conversion and inflates returns no matter how good the product is. Fixing listings is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section tki-page">
        <div className="container">
          <div className="tki-head">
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
      <section className="section tki-page">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Retail on Tiki runs on seasons, Tet and sale events. The calendar is concentrated, delivery expectations rise at peaks, and planning starts well before each one.</p>
          </div>
          <div className="tki-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tki-timeline-item">
                <h4 className="tki-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right tki-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tki-ops-grid">
            {campaignCards.map((c) => (
              <article className="tki-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tki-closing">Sale events are won on stock depth in the right place and honest delivery promises, not on last-minute discounting. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tki-page">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Tiki growth process</h2>
            <p className="lead">Six steps. Vietnamese listings, trust signals and imagery sit at the front, because nothing else can start until the products are complete and credible.</p>
          </div>
          <div className="tki-steps-grid">
            {steps.map((s) => (
              <article className="tki-step-card" key={s.num}>
                <p className="tki-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tki-closing">Promoting listings with translated titles and weak trust signals is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tki-page">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Tiki services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="tki-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`tki-compare-row${i % 2 === 1 ? " tki-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tki-page">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Tiki</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tki-why-grid">
            {whyUs.map((w, i) => (
              <article className="tki-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tki-page">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Tiki results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="tki-case-grid">
            {cases.map((c) => (
              <article className="tki-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="tki-case-sub">{c.sub}</p>
                <Image
                  className="tki-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="tki-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tki-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tki-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tki-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tki-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tki-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tki-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tki-case-btns">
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
      <section className="section tki-page">
        <div className="container">
          <div className="tki-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Tiki FAQs</h2>
            <p className="lead">Eight questions that come up in most Tiki conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tki-page final-cta-blue tki-cta">
        <div className="container">
          <h2>Find out what your Tiki store is actually capable of</h2>
          <p className="lead">Book a Tiki audit. We will review account health, Vietnamese listing quality, promotion history and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tki-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tiki audit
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
