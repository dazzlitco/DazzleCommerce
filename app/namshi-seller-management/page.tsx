import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Namshi Seller Management Agency | Gulf Fashion Marketplace",
  description: "Namshi seller management for Gulf fashion: curated brand onboarding, Arabic and English listings, sizing and returns control, campaign planning and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/namshi-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/namshi-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Namshi Seller Management Agency | Gulf Fashion Marketplace",
    description: "Namshi seller management for Gulf fashion: curated brand onboarding, Arabic and English listings, sizing and returns control, campaign planning and growth.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Namshi Seller Management Agency | Gulf Fashion Marketplace",
    description: "Namshi seller management for Gulf fashion: curated brand onboarding, Arabic and English listings, sizing and returns control, campaign planning and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any fashion brand sell on Namshi?",
    "a": "Namshi is a curated fashion destination for the Gulf, so brands are onboarded selectively rather than through open self-registration. Range, brand positioning, pricing and fulfilment capability are assessed first. We prepare the brand case and range plan properly, because a generic submission is the usual reason onboarding stalls."
  },
  {
    "q": "Which markets does Namshi serve?",
    "a": "Namshi focuses on the Gulf, with the UAE and Saudi Arabia at its core and delivery across the wider region. Sizing, seasonality, modest-fashion considerations and Ramadan and Eid demand patterns differ by market, so we plan range and campaigns market by market rather than treating the Gulf as one audience."
  },
  {
    "q": "How do Namshi seller fees work?",
    "a": "Costs generally combine a category-based commission with fulfilment, shipping, returns handling and any promotion you choose to run, and the detail varies by category and arrangement. We build a contribution model per product group before pricing, with fashion return rates in the maths from the start."
  },
  {
    "q": "Do listings need Arabic as well as English?",
    "a": "Yes, for full reach. Gulf shoppers browse in both Arabic and English, so titles, size guidance and service content need proper Arabic alongside English, not machine translation. We write and maintain bilingual listings as standard."
  },
  {
    "q": "Why do sizing and returns matter so much on Namshi?",
    "a": "Fashion returns are driven largely by fit and expectation, and Gulf shoppers often order across sizes where guidance is unclear. Garment-measurement size charts, honest fabric information and imagery that reflects local styling preferences reduce avoidable returns and protect margin."
  },
  {
    "q": "How do promotions and sale events work?",
    "a": "Namshi runs regular promotional moments around Ramadan, Eid, seasonal sales and major retail peaks. Participation needs pricing, stock and creative prepared ahead of deadlines, with discount depth modelled against commission and returns."
  },
  {
    "q": "What fulfilment should we expect?",
    "a": "Shoppers expect fast, reliable delivery with easy returns, so stock and fulfilment arrangements need to serve Gulf demand properly, including cash-on-delivery preferences where they remain relevant. Delivery and returns performance feed both conversion and brand standing."
  },
  {
    "q": "Who owns the Namshi seller account?",
    "a": "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "+30%",
    "label": "Campaign revenue"
  },
  {
    "icon": "fa-solid fa-ruler-combined",
    "value": "-17%",
    "label": "Sizing returns"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "2.6x",
    "label": "Promotion ROAS"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Healthy",
    "label": "Account standing"
  }
];

const heroChecks = [
  "Curated brand onboarding prepared properly — positioning, range and fulfilment case built before submission",
  "Arabic and English listings with sizing guidance that cuts avoidable returns",
  "Ramadan, Eid and seasonal campaigns planned ahead, with discount depth modelled on margin"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A curated door treated as open",
    "body": "Submitting a generic brand case with no Gulf range plan, so onboarding stalls or is declined."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "English-only listings in a bilingual store",
    "body": "Titles and size guidance that Arabic-first shoppers cannot use, narrowing reach across the Gulf."
  },
  {
    "icon": "fa-solid fa-ruler-combined",
    "title": "Size charts buyers cannot trust",
    "body": "Generic size labels with no garment measurements, so shoppers guess, order two sizes and return one — or both."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery that misses local styling",
    "body": "Campaign shots that ignore Gulf styling and modesty preferences, underperforming in the feed."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without a returns model",
    "body": "Prices set on product cost and commission alone, with fashion return rates quietly erasing margin."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock depth in the wrong sizes",
    "body": "Units concentrated in slow sizes while the sizes shoppers want sell out during Ramadan and Eid peaks."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as bad luck",
    "body": "Return reasons never analysed, so the same fit, fabric and expectation issues repeat season after season."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Ramadan and Eid joined too late",
    "body": "Peak campaigns entered at the deadline with no stock cover, weak creative and unmodelled discounting."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion spend on weak listings",
    "body": "Paid visibility driving traffic to listings with poor imagery and unclear sizing."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Incomplete attributes",
    "body": "Colour, material, fit and occasion fields left blank, so products miss filtered browsing."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of true profitability",
    "body": "Commission, shipping, promotion cost and returns living outside the reporting, style by style."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person running the account alongside another job, so peak deadlines and account notices get missed."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Namshi Account Management",
    "href": "/ecommerce-management/",
    "body": "Brand onboarding, account operations, seller settings and the weekly rhythm that keeps the store healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-shirt",
    "title": "Assortment & Listing Management",
    "body": "Gulf range planning, bilingual listing creation, attributes and catalogue hygiene."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Namshi Search & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Arabic and English keyword and attribute research for how Gulf shoppers browse and filter."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Namshi Promotion & Advertising",
    "href": "/ecommerce-ppc/",
    "body": "On-platform promotion and sponsored visibility structured by margin, season and event calendar."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Sale Event Management",
    "body": "Ramadan, Eid and seasonal campaign planning, pricing, stock cover and post-campaign analysis."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "On-model imagery, size and fit graphics, storefront creative and campaign assets in Arabic and English."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Main-image testing, price presentation, fit guidance and review-driven trust."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Style-level performance, returns analysis, contribution modelling and range expansion planning."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Trend, keyword and filter research in Arabic and English",
      "Competitor range and price-position analysis by Gulf market",
      "Category, brand-approval and documentation requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Bilingual titles built around style, fit and occasion terms",
      "Fabric, stretch and care information completed in full",
      "Size charts with garment measurements, not just labels",
      "Attributes completed to category requirement"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Listing creation and quality management",
      "Colour and size variation structure",
      "Category placement and filter matching",
      "Image compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Click-through and conversion by style",
      "Search and filter visibility tracking in both languages",
      "Returns rate by style and size",
      "Continuous refresh on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — users, settings, brand approvals and notifications",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing, promotion and competitor position monitoring"
  ],
  [
    "Storefront and brand presentation where the category supports it",
    "Operational monitoring — paused, out-of-stock and restricted listings",
    "Inventory coordination including size-level stock planning for peaks"
  ],
  [
    "Fulfilment management across Gulf delivery and returns arrangements",
    "Performance reporting on sales, promotion spend, returns and account standing",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from how Gulf shoppers search in Arabic and English",
    "Title optimization within character limits and for mobile truncation",
    "Attribute completeness, which feeds relevance and filtered browsing"
  ],
  [
    "Category placement and occasion-led merchandising fit",
    "Content quality — on-model imagery, fabric detail and fit guidance",
    "Sales velocity and freshness as ranking inputs"
  ],
  [
    "Price position against comparable styles",
    "Dispatch speed, returns rate and account standing as visibility factors",
    "Competitor visibility tracking by category and market"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion structure by style, margin and season stage",
    "Sponsored visibility targeting by category and search intent",
    "Budget management by placement and competitive position"
  ],
  [
    "Budget pacing built around Ramadan, Eid and seasonal sales",
    "Performance analysis reviewed weekly at style level",
    "Campaign-window scaling rather than flat annual spend"
  ],
  [
    "Discount and promotion interaction modelled together",
    "New-season launch support versus proven-style scaling",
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
    "Inventory and size-level availability monitoring",
    "Pricing and promotion monitoring across competing brands"
  ],
  [
    "Product compliance, labelling and image-rights maintenance",
    "Gulf market tax and regulatory awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of a cream shirt, leather wallet, glasses and a suede shoe",
    "title": "Main product image"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Coloured textile samples laid side by side",
    "title": "Fabric & colour detail"
  },
  {
    "img": "/images/aliexpress-tile-sizing.webp",
    "alt": "A blue and yellow tape measure extended across a white surface",
    "title": "Size & fit graphics"
  },
  {
    "img": "/images/lazada-tile-variation.webp",
    "alt": "Colour variants arranged on a wooden table",
    "title": "Colour variations"
  },
  {
    "img": "/images/noon-tile-arabic.webp",
    "alt": "Decorative lanterns for a seasonal campaign",
    "title": "Arabic campaign creative"
  },
  {
    "img": "/images/noon-tile-ramadan.webp",
    "alt": "A glass and metal lantern",
    "title": "Ramadan & Eid creative"
  },
  {
    "img": "/images/dub-commerce-mall.webp",
    "alt": "Interior of a large shopping mall in Dubai",
    "title": "Gulf retail context"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "A woman sitting beside a camera on a tripod in a bright living room",
    "title": "Creator-style content"
  }
];

const creativeLists: string[][] = [
  [
    "On-model imagery meeting platform guidelines and local styling preferences",
    "Size and fit graphics that answer the questions causing returns",
    "Fabric, stretch and detail close-ups for expectation setting",
    "Arabic and English text overlays written for Gulf shoppers"
  ],
  [
    "Colour-true variation imagery so shades match what arrives",
    "Ramadan, Eid and sale-event creative produced ahead of deadlines",
    "Storefront creative maintained across peak windows",
    "Short video and creator-style content where the category supports it"
  ]
];

const journeyLabels = [
  "Discovery",
  "Listing",
  "Order placed",
  "Kept, not returned"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price competitiveness against comparable styles",
      "Bilingual titles and attributes aligned to occasion intent",
      "Bundle and multi-buy presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Main-image legibility in a fast-scrolling feed",
      "Size chart clarity and model fit information",
      "Fabric and detail imagery that sets expectations"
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
      "Dispatch speed and tracking reliability across the Gulf",
      "Payment preferences handled smoothly at checkout",
      "Return-cause reduction style by style"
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
      "Ramadan, Eid and seasonal sale planning by Gulf market",
      "New-season drop and occasion-window timing",
      "Stock and cash-flow planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Sale participation with modelled pricing",
      "Coupons, bundles and multi-buy construction",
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
      "Learnings fed into the next season and event cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Brand-onboarding readiness or account health, listing quality, search visibility, promotion history, returns causes and fulfilment economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Arabic and English keyword research, competitor and price-position analysis, plus a contribution model with commission, shipping and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around seasons, Ramadan and Eid, with named owners, target metrics and size-level stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix attributes, rebuild bilingual size charts and imagery, and protect account standing before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Promotion structured and paced to season and event windows, scaled hard into peaks and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Returns, account health and contribution monitored weekly, then scaling — more styles, new categories, or deeper Gulf coverage."
  }
];

const fitRows = [
  {
    "goal": "Get your brand onto Namshi",
    "fit": "Curated onboarding — brand case, Gulf range plan, pricing evidence and submission preparation."
  },
  {
    "goal": "Fix invisible listings",
    "fit": "Listing management — bilingual attribute completion, occasion-aligned titles and imagery rebuilds."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Namshi search optimization — Arabic and English keyword, filter and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus promotion plus campaign participation, in that order."
  },
  {
    "goal": "Cut sizing returns",
    "fit": "Fit work — garment-measurement size charts, model information and return-cause analysis."
  },
  {
    "goal": "Win Ramadan and Eid",
    "fit": "Campaign management — peak planning, pricing, size-level stock and bilingual assets."
  },
  {
    "goal": "Improve promotion efficiency",
    "fit": "Promotion restructure — targeting, budgets and peak-window pacing."
  },
  {
    "goal": "Expand categories or markets",
    "fit": "Multi-category Gulf strategy across fashion, footwear and accessories on one range plan."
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
    "title": "Brand Onboarding Prepared Properly",
    "items": []
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Bilingual by Default",
    "items": []
  },
  {
    "icon": "fa-solid fa-ruler-combined",
    "title": "We Fix Fit First",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Ramadan & Eid Discipline",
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
  "Namshi is curated Gulf fashion, and we work to how it actually approves, ranks and sells.",
  "Positioning, range and fulfilment case built before submission, because the door is selective.",
  "Arabic and English listings, size guidance and creative written for Gulf shoppers, not translated.",
  "Size charts and fit guidance rebuilt before promotion spend, because returns decide the margin.",
  "Peak campaigns planned well ahead with size-level stock, rather than reactively.",
  "Style-level click-through, conversion and returns drive decisions rather than category folklore.",
  "Contribution after commission, shipping, promotion and returns — less flattering, more useful.",
  "Namshi alongside noon, Amazon Gulf, your own store and other regional channels, on one range strategy."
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
    "name": "Veluna Gulf",
    "sub": "Namshi — womenswear",
    "img": "/images/lazada-case-aurelia.webp",
    "alt": "A studio shot of a white dress",
    "gallery": "Veluna listing imagery",
    "challenge": "A strong range submitted without a Gulf plan, English-only listings and generic size charts.",
    "services": "Brand onboarding, catalogue management and content.",
    "strategy": "Build the brand case, rebuild bilingual listings around occasion terms, and replace size charts with garment measurements.",
    "result": "Approved and launched, with click-through and conversion up across the core range and sizing returns down.",
    "metrics": [
      {
        "value": "+30%",
        "label": "Campaign revenue"
      },
      {
        "value": "-17%",
        "label": "Sizing returns"
      },
      {
        "value": "+22%",
        "label": "Conversion"
      }
    ]
  },
  {
    "name": "Lumen Atelier",
    "sub": "Namshi — occasion & modest fashion",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "gallery": "Lumen Atelier campaign creative",
    "challenge": "Promotion spend driving traffic to listings with imagery that missed local styling preferences.",
    "services": "Conversion optimization, listing management and operations.",
    "strategy": "Rebuild imagery for Gulf styling, complete bilingual attributes, and tighten dispatch and claim handling.",
    "result": "Conversion up, claim rate down, and margin per order improved on the same range.",
    "metrics": [
      {
        "value": "+26%",
        "label": "Conversion"
      },
      {
        "value": "-13%",
        "label": "Claim rate"
      },
      {
        "value": "+14%",
        "label": "Margin/order"
      }
    ]
  },
  {
    "name": "Nordform Studio Gulf",
    "sub": "Namshi — casual apparel & footwear",
    "img": "/images/shopee-case-aurelia.webp",
    "alt": "A model photographed in a dress",
    "gallery": "Nordform seasonal creative",
    "challenge": "A flat promotion budget all year, so Ramadan and Eid were under-funded and fading styles kept spending.",
    "services": "Promotion management, campaign management and analytics.",
    "strategy": "Make the budget follow the Gulf peak calendar and restructure promotion by margin band.",
    "result": "Promotion return up on similar annual spend, with most of it now deployed inside peak windows.",
    "metrics": [
      {
        "value": "2.6x",
        "label": "Promotion ROAS"
      },
      {
        "value": "58%",
        "label": "Spend in peaks"
      },
      {
        "value": "+27%",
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
    <div className="nam-card-head">
      <span className="nam-tile nam-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="nam-list-card">
      <div className="nam-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function NamshiSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero nam-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Namshi Seller Management</Pill>
              <h1>Namshi Seller Management for Fashion Brands in the Gulf</h1>
              <p className="lead">Curated brand onboarding, bilingual listing quality, sizing and returns control, on-platform promotion and campaign planning — managed as one channel for Gulf fashion shoppers.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row nam-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Namshi audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="nam-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-ind-fashion.webp"
                  alt="Rails of colourful garments in a fashion boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="nam-hero-stats">
                {heroStats.map((s) => (
                  <div className="nam-hero-stat" key={s.label}>
                    <span className="nam-hero-stat-icon">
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
      <section className="section nam-page">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Namshi seller challenges we solve</h2>
            <p className="lead">Namshi rewards curated brands, bilingual content and accurate fit information at the right season. Most struggling sellers are stuck on onboarding, sizing or returns before promotion is even relevant.</p>
          </div>
          <div className="nam-prob-grid">
            {problems.map((p) => (
              <article className="nam-prob-card" key={p.title}>
                <span className="nam-tile nam-tile-orange nam-tile-lg">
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
      <section className="section section-soft nam-page">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Namshi services</h2>
            <p className="lead">Eight services covering the whole store. On Namshi, brand approval and fit accuracy gate everything else, so that is where the work starts.</p>
          </div>
          <div className="nam-services-grid">
            {services.map((s) => (
              <article className="nam-service-card" key={s.num}>
                <p className="nam-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="nam-closing">Selling fashion on other Gulf marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/fashion-ecommerce-agency/">fashion eCommerce</Link> page.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft nam-page">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Assortment freshness and dispatch reliability are the two things that most often hold a Namshi store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="nam-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Namshi.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section nam-page">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because nothing converts until bilingual attributes, sizing and imagery match how Gulf shoppers filter and decide.</p>
          </div>
          <div className="nam-ops-grid">
            {catalogCards.map((c) => (
              <article className="nam-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nam-closing">On the last few Gulf fashion accounts we reviewed, a large share of listings had incomplete attributes and English-only size guidance. Fixing both is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft nam-page">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Namshi search &amp; organic visibility</h2>
            <p className="lead">Visibility on Namshi blends relevance, imagery, price competitiveness, sales velocity and account health in two languages. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="nam-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section nam-page">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Namshi advertising &amp; paid growth</h2>
            <p className="lead">Promotion budget should follow seasons and the Ramadan and Eid calendar. A flat budget over-funds fading styles and under-funds the peaks where Gulf shoppers actually buy.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="nam-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft nam-page">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Fit-led and bilingual by default, and campaign-heavy around Ramadan and Eid. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="nam-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="nam-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="nam-bullets-card">
            <div className="nam-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="nam-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section nam-page nam-navy">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Namshi the main image, the price and the size chart do most of the selling.</p>
          </div>
          <div className="nam-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="nam-journey-item">
                <h4 className="nam-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right nam-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nam-conv-grid">
            {conversionCards.map((c) => (
              <article className="nam-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list nam-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="nam-closing nam-closing-navy">A weak size chart quietly caps conversion and inflates returns no matter how good the imagery is. Fixing fit information is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section nam-page">
        <div className="container">
          <div className="nam-head">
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
      <section className="section nam-page">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Fashion retail on Namshi runs on seasons, Ramadan, Eid and sale events. The calendar is concentrated, size curves matter, and planning starts well before each peak.</p>
          </div>
          <div className="nam-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="nam-timeline-item">
                <h4 className="nam-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right nam-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nam-ops-grid">
            {campaignCards.map((c) => (
              <article className="nam-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nam-closing">Peak campaigns are won on stock depth in the right sizes and honest fit information, not on last-minute discounting. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft nam-page">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Namshi growth process</h2>
            <p className="lead">Six steps. Brand onboarding, sizing and bilingual imagery sit at the front, because nothing else can start until the brand is approved and credible.</p>
          </div>
          <div className="nam-steps-grid">
            {steps.map((s) => (
              <article className="nam-step-card" key={s.num}>
                <p className="nam-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="nam-closing">Promoting listings with generic size charts and English-only content is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section nam-page">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Namshi services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="nam-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`nam-compare-row${i % 2 === 1 ? " nam-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft nam-page">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Namshi</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="nam-why-grid">
            {whyUs.map((w, i) => (
              <article className="nam-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section nam-page">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Namshi results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="nam-case-grid">
            {cases.map((c) => (
              <article className="nam-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="nam-case-sub">{c.sub}</p>
                <Image
                  className="nam-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="nam-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="nam-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="nam-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="nam-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="nam-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="nam-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="nam-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row nam-case-btns">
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
      <section className="section nam-page">
        <div className="container">
          <div className="nam-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Namshi FAQs</h2>
            <p className="lead">Eight questions that come up in most Namshi conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section nam-page final-cta-blue nam-cta">
        <div className="container">
          <h2>Find out what your Namshi store is actually capable of</h2>
          <p className="lead">Book a Namshi audit. We will review brand-onboarding readiness or account health, bilingual listing quality, sizing and returns, promotion history and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row nam-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Namshi audit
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
