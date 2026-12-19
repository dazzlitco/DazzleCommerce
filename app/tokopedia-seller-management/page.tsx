import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tokopedia Seller Management Agency | Indonesia",
  description: "Tokopedia seller management for Indonesia: Official Store operations, Bahasa Indonesia listings, TopAds, WIB and Harbolnas campaigns, shipping programmes and TikTok Shop by Tokopedia growth.",
  alternates: { canonical: "https://dazzlecommerce.com/tokopedia-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tokopedia-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Tokopedia Seller Management Agency | Indonesia",
    description: "Tokopedia seller management for Indonesia: Official Store operations, Bahasa Indonesia listings, TopAds, WIB and Harbolnas campaigns, shipping programmes and TikTok Shop by Tokopedia growth.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tokopedia Seller Management Agency | Indonesia",
    description: "Tokopedia seller management for Indonesia: Official Store operations, Bahasa Indonesia listings, TopAds, WIB and Harbolnas campaigns, shipping programmes and TikTok Shop by Tokopedia growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How does the TikTok Shop integration affect Tokopedia sellers?",
    "a": "Tokopedia and TikTok Shop in Indonesia now operate together as TikTok Shop by Tokopedia, so a seller's shop, products and orders can be exposed to both the Tokopedia marketplace and TikTok's short-video and live-shopping surfaces. That is an opportunity and a workload: content, affiliate offers, live sessions and stock all need planning as one channel, which is how we manage it."
  },
  {
    "q": "Do we need an Official Store to sell well on Tokopedia?",
    "a": "Not to start, but brand owners usually benefit from Official Store status and the trust, branding and campaign access that come with it, provided the brand documentation is in order. Where a brand is not eligible yet, we build the store to the same standard and prepare the application properly rather than rushing it."
  },
  {
    "q": "Should listings be in Bahasa Indonesia or English?",
    "a": "Bahasa Indonesia first. Indonesian shoppers search in Bahasa, often mixing in English product terms, so titles and attributes need to match that behaviour. English-only listings copied from another market routinely underperform, however good the product is."
  },
  {
    "q": "How do Tokopedia fees work?",
    "a": "Fees generally vary by category and seller type, and programme participation, advertising and any shipping subsidy you fund sit on top. Rather than quote a headline rate, we build a contribution model per product covering category fees, programme costs, TopAds spend, vouchers and returns, so pricing rests on real margin."
  },
  {
    "q": "What is WIB and why does it matter?",
    "a": "WIB (Waktu Indonesia Belanja) is Tokopedia's recurring monthly shopping festival, sitting alongside the big double-date events and Harbolnas. Traffic and voucher-driven buying concentrate in these windows, so pricing, stock and TopAds budgets need to be set for the calendar, not spread flat across the month."
  },
  {
    "q": "Why are our products not showing in Tokopedia search?",
    "a": "Usually a mix of titles that miss Bahasa search terms, incomplete attributes, weak shop reputation or response metrics, uncompetitive shipping options, or prices that lose against voucher-stacked competitors. We diagnose which factor is binding before increasing ad spend."
  },
  {
    "q": "Can you manage Tokopedia alongside Shopee and Lazada in Indonesia?",
    "a": "Yes. Indonesian sellers commonly run several marketplaces plus TikTok Shop, and catalog, pricing and campaign calendars work better planned together, with each platform's mechanics respected. See our Shopee and Lazada pages for the neighbouring channels."
  },
  {
    "q": "Who owns the Tokopedia shop?",
    "a": "You do, always. We work under our own user permissions inside your seller account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "value": "+41%",
    "label": "Campaign revenue"
  },
  {
    "icon": "fa-solid fa-video",
    "value": "Live",
    "label": "TikTok Shop ready"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "3.4x",
    "label": "TopAds ROAS"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.9",
    "label": "Shop rating held"
  }
];

const heroChecks = [
  "Bahasa Indonesia listings written for how Indonesian shoppers actually search",
  "Tokopedia and TikTok Shop by Tokopedia managed as one shop, one stock pool",
  "WIB, double dates and Harbolnas planned ahead with vouchers and TopAds paced to match"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "English listings in a Bahasa market",
    "body": "Titles and descriptions copied from a global catalog, missing the Bahasa terms Indonesian shoppers type."
  },
  {
    "icon": "fa-solid fa-video",
    "title": "TikTok Shop treated as separate",
    "body": "Video, live and affiliate activity run apart from the Tokopedia shop, so stock and pricing drift between surfaces."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Incomplete attributes",
    "body": "Required and recommended fields left blank, so products miss filtered browsing and category placement."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping options too narrow",
    "body": "Only one courier or delivery speed offered, losing buyers who filter for instant, same-day or free shipping."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Shop reputation slipping",
    "body": "Slow chat response, late dispatch and unresolved complaints pulling the shop rating and visibility down."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "WIB and Harbolnas missed",
    "body": "Monthly WIB and double-date offers prepared too late to secure vouchers, placement or stock cover."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "TopAds on a flat budget",
    "body": "The same daily spend in a quiet week and during Harbolnas, which is exactly backwards."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without a fee model",
    "body": "Prices set without category fees, programme costs, voucher funding and shipping subsidy in the maths."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock in the wrong island",
    "body": "Inventory concentrated in Java while demand, delivery times and stock-outs happen across the archipelago."
  },
  {
    "icon": "fa-solid fa-ticket",
    "title": "Vouchers stacked blindly",
    "body": "Shop vouchers, platform vouchers and free-shipping support layered without a margin floor."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of true profitability",
    "body": "Fees, ads, vouchers, affiliate commission and returns living outside the reporting."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person running Tokopedia, TikTok Shop and chat alongside another job, so deadlines get noticed too late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Tokopedia Account Management",
    "href": "/ecommerce-management/",
    "body": "Shop operations, Official Store settings, shipping configuration and the weekly rhythm that keeps the store healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Listing Management",
    "body": "Product creation, attributes, variations and catalog hygiene in Bahasa Indonesia."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Tokopedia SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword and attribute research for Tokopedia search behaviour in Indonesia."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "TopAds Management",
    "href": "/ecommerce-ppc/",
    "body": "TopAds structure, targeting and budgets paced around WIB and the double-date calendar."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Promotion Management",
    "body": "WIB, 9.9 to 12.12, Ramadan and Harbolnas planning, vouchers and post-campaign analysis."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content, Video & Live Commerce",
    "href": "/ecommerce-creative-content/",
    "body": "Listing imagery, Bahasa copy, short video, live-shopping and affiliate creative."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Listing quality, shipping promise, voucher presentation and shop-rating trust."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Performance analysis, contribution modelling and expansion planning across Indonesian marketplaces."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in Bahasa Indonesia, including mixed English product terms",
      "Competitor listing, voucher and price-position analysis",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around local search terms",
      "Descriptions and specifications completed in full",
      "Attributes completed to category requirement",
      "Copy written in Bahasa, not machine-translated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Product creation and listing quality management",
      "Category placement and variation structure",
      "Official Store brand presentation",
      "Image compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Search visibility by keyword and product",
      "Conversion rate by product and traffic source",
      "Chat, rating and response-metric tracking",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Shop management — users, settings, notifications and chat response discipline",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing, vouchers and competitor position monitoring"
  ],
  [
    "Official Store presence and brand protection where eligible",
    "Operational monitoring — inactive, out-of-stock and restricted listings",
    "Inventory coordination including campaign stock planning"
  ],
  [
    "Shipping configuration across courier, instant and same-day options",
    "Performance reporting on sales, ad spend, rating and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Bahasa Indonesia search behaviour",
    "Title optimization within character limits and for mobile truncation",
    "Attribute completeness, which feeds relevance and filtered browsing"
  ],
  [
    "Category placement and variation structure",
    "Content quality — images, specifications and description depth",
    "Shop rating, response speed and sales history as visibility inputs"
  ],
  [
    "Price, voucher and shipping-promise effects on placement",
    "Free-shipping and programme participation where the maths works",
    "Competitor visibility tracking by keyword and category"
  ]
];

const paidLists: string[][] = [
  [
    "TopAds campaign structure by product, margin and intent",
    "Keyword and audience targeting for Indonesian shoppers",
    "Budget management by placement and competitive position"
  ],
  [
    "Budget pacing built around WIB, double dates and Harbolnas",
    "Search-term and placement analysis reviewed weekly",
    "Campaign-window budget scaling rather than flat monthly spend"
  ],
  [
    "Voucher and discount interaction with advertising modelled together",
    "TikTok Shop video, live and affiliate spend planned alongside TopAds",
    "Advertising performance measured against contribution after all costs"
  ]
];

const healthLists: string[][] = [
  [
    "Shop rating and response-speed monitoring against thresholds",
    "Listing status — inactive, restricted and quality-flagged items",
    "Dispatch time and courier handover performance"
  ],
  [
    "Complaint, cancellation and return tracking with cause analysis",
    "Inventory and availability monitoring, including campaign stock cover",
    "Pricing and voucher monitoring across competing shops"
  ],
  [
    "Brand and category compliance maintenance",
    "Indonesian tax, invoicing and regulatory awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/shopee-tile-main.webp",
    "alt": "Studio softbox lights and potted plants arranged for a product shoot",
    "title": "Main product image"
  },
  {
    "img": "/images/shopee-tile-spec.webp",
    "alt": "A designer drawing on a tablet beside colour swatches and a laptop",
    "title": "Specification graphics"
  },
  {
    "img": "/images/shopee-tile-decoration.webp",
    "alt": "An open sketchbook beside a hand drawing on a tablet with a stylus",
    "title": "Official Store banners"
  },
  {
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Skincare bottles and amber jars arranged on a wooden bathroom surface",
    "title": "Lifestyle images"
  },
  {
    "img": "/images/shopee-tile-variation.webp",
    "alt": "A circular colour swatch wheel arranged on a grey surface",
    "title": "Variation & colour reference"
  },
  {
    "img": "/images/shopee-tile-campaign.webp",
    "alt": "An illustrator drawing on a tablet at a desk lined with books",
    "title": "Campaign creative"
  },
  {
    "img": "/images/shopee-tile-promo.webp",
    "alt": "A hand holding a mug in front of a laptop showing sales charts",
    "title": "Voucher & promo graphics"
  },
  {
    "img": "/images/shopee-tile-live.webp",
    "alt": "Camera operators filming a stage lit in blue",
    "title": "Live & short video"
  }
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Tokopedia size and background guidelines",
    "Specification graphics that answer the questions causing complaints",
    "Bahasa Indonesia versions of every graphic, written locally",
    "Lifestyle imagery establishing context and use case"
  ],
  [
    "Variation and colour references, a leading cause of returns in fashion and beauty",
    "WIB and Harbolnas creative produced ahead of event deadlines",
    "Short video and live-shopping assets for TikTok Shop by Tokopedia",
    "Affiliate-ready product content and offer packs"
  ]
];

const journeyLabels = [
  "Visibility",
  "Listing",
  "Order placed",
  "Delivered & rated"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price and voucher competitiveness against rival offers",
      "Titles and attributes aligned to Bahasa buying intent",
      "Variation and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Image sequence and thumbnail legibility on mobile",
      "Specification clarity and expectation setting",
      "Shipping speed and free-shipping badge presentation"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Shop rating, reviews and response speed",
      "Official Store and brand presentation",
      "Warranty and returns assurances in Bahasa Indonesia"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Dispatch speed and courier handover reliability",
      "Instant and same-day options where margins allow",
      "Complaint and return cause reduction"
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
    "title": "Indonesian Calendar",
    "items": [
      "WIB, double dates, Ramadan and Harbolnas planning",
      "Category and seasonal event participation",
      "Stock and cash-flow planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Shop vouchers, platform vouchers and bundle construction",
      "Free-shipping programme participation with modelled costs",
      "Price-competitiveness monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "TopAds budget scaling for peak windows",
      "TikTok Shop live sessions and affiliate pushes timed to events",
      "Storefront and campaign asset refresh in Bahasa Indonesia"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution analysis after discount, fees, shipping and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next WIB cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Shop health, rating, listing quality, search visibility, TopAds, campaign history and shipping economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Bahasa keyword research, competitor and voucher analysis, plus a contribution model with fees, programmes and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around WIB, double dates and Harbolnas, with named owners, target metrics and stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix attributes, rebuild content in Bahasa and protect the shop rating before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "TopAds structured and paced to the calendar, with TikTok Shop video, live and affiliate activity layered in."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Rating, returns and contribution monitored weekly, then scaling — more SKUs, wider shipping options, or the next marketplace."
  }
];

const fitRows = [
  {
    "goal": "Launch on Tokopedia",
    "fit": "Shop setup, catalog creation, shipping configuration and an Indonesia launch plan."
  },
  {
    "goal": "Fix invisible listings",
    "fit": "Listing management — attribute completion, Bahasa titles and quality work."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Tokopedia SEO — Bahasa keyword research and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus TopAds plus campaign participation, in that order."
  },
  {
    "goal": "Win WIB and Harbolnas",
    "fit": "Campaign management — calendar planning, vouchers, stock and assets."
  },
  {
    "goal": "Grow on TikTok Shop",
    "fit": "Video, live-shopping and affiliate content run from the same shop and stock."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "TopAds restructure — targeting, budgets and calendar-aware pacing."
  },
  {
    "goal": "Expand across Indonesia",
    "fit": "Multi-marketplace strategy across Tokopedia, Shopee and Lazada on one catalog plan."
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
    "title": "Bahasa Content as Standard",
    "items": []
  },
  {
    "icon": "fa-solid fa-video",
    "title": "TikTok Shop Built In",
    "items": []
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Shop Rating",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Indonesian Calendar Discipline",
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
  "Tokopedia rewards localised listings, fast response and campaign discipline, and we work to how it actually ranks and sells.",
  "Bahasa Indonesia copy written for local search behaviour rather than translated once, because that is how buyers search.",
  "Video, live and affiliate activity planned with the Tokopedia shop, not bolted on afterwards.",
  "Rating, response speed and dispatch are monitored and defended weekly, because they gate visibility.",
  "WIB, double dates, Ramadan and Harbolnas planned well ahead rather than reactively.",
  "Search terms, listing quality and product-level conversion drive decisions rather than category folklore.",
  "Contribution after category fees, programmes, vouchers, advertising and returns — less flattering, more useful.",
  "Tokopedia alongside Shopee, Lazada and your own store, on one catalog strategy."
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
    "name": "Sari Living",
    "sub": "Tokopedia — home & living",
    "img": "/images/shopee-case-kitchenary.webp",
    "alt": "Pans and utensils hanging above a styled kitchen counter",
    "gallery": "Sari Living listing imagery",
    "challenge": "English listings copied from a regional catalog, sitting low in search despite competitive pricing.",
    "services": "Catalog management, shop management and content.",
    "strategy": "Rebuild titles and attributes around Bahasa search terms, complete the catalog data, then widen shipping options.",
    "result": "Search visibility and conversion up across the core range, with campaign revenue up strongly at the next Harbolnas.",
    "metrics": [
      {
        "value": "+41%",
        "label": "Campaign revenue"
      },
      {
        "value": "+26%",
        "label": "Conversion"
      },
      {
        "value": "4.9",
        "label": "Shop rating"
      }
    ]
  },
  {
    "name": "NutraNusa",
    "sub": "Tokopedia & TikTok Shop — supplements",
    "img": "/images/shopee-case-nutriblend.webp",
    "alt": "A white supplement tub surrounded by splashing water",
    "gallery": "NutraNusa video and listing creative",
    "challenge": "Good products with no video or live presence, so TikTok Shop traffic went to competitors.",
    "services": "Content, live commerce and listing management.",
    "strategy": "Build short-video and affiliate content, run scheduled live sessions, and tighten chat response times.",
    "result": "Live and affiliate revenue established from a standing start, with shop rating held through the growth.",
    "metrics": [
      {
        "value": "3.4x",
        "label": "TopAds ROAS"
      },
      {
        "value": "+32%",
        "label": "Live revenue share"
      },
      {
        "value": "4.9",
        "label": "Shop rating"
      }
    ]
  },
  {
    "name": "Aurelia Studio",
    "sub": "Tokopedia — fashion",
    "img": "/images/shopee-case-aurelia.webp",
    "alt": "A model in a silver strapless dress photographed in profile",
    "gallery": "Aurelia campaign creative",
    "challenge": "TopAds running a flat budget all year, so WIB and double dates were under-funded.",
    "services": "TopAds, campaign management and analytics.",
    "strategy": "Make the budget breathe with the Indonesian event calendar and restructure campaigns by margin band.",
    "result": "Advertising return up on similar annual spend, with most of it now deployed inside campaign windows.",
    "metrics": [
      {
        "value": "3.1x",
        "label": "Ads ROAS"
      },
      {
        "value": "58%",
        "label": "Spend in peaks"
      },
      {
        "value": "+29%",
        "label": "Ad revenue"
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
    <div className="tok-card-head">
      <span className="tok-tile tok-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tok-list-card">
      <div className="tok-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TokopediaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tok-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Tokopedia Seller Management</Pill>
              <h1>Tokopedia Seller Management for Indonesia</h1>
              <p className="lead">Official Store operations, Bahasa Indonesia listing quality, TopAds, campaign planning and shipping-programme strategy — managed as one channel across Indonesia, including TikTok Shop by Tokopedia.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tok-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tokopedia audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tok-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/shopee-hero.webp"
                  alt="A crowded night market street in Southeast Asia lined with lit stalls"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tok-hero-stats">
                {heroStats.map((s) => (
                  <div className="tok-hero-stat" key={s.label}>
                    <span className="tok-hero-stat-icon">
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
      <section className="section tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Tokopedia seller challenges we solve</h2>
            <p className="lead">Tokopedia rewards Bahasa listings, complete catalog data, fast response and campaign discipline. Most struggling shops are stuck on one of those before advertising is even relevant.</p>
          </div>
          <div className="tok-prob-grid">
            {problems.map((p) => (
              <article className="tok-prob-card" key={p.title}>
                <span className="tok-tile tok-tile-orange tok-tile-lg">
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

      {/* 3. What We Do - Services */}
      <section className="section section-soft tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Tokopedia services</h2>
            <p className="lead">Eight services covering the whole shop. On Tokopedia, listing quality, shop rating and the campaign calendar gate everything else, so that is where the work starts.</p>
          </div>
          <div className="tok-services-grid">
            {services.map((s) => (
              <article className="tok-service-card" key={s.num}>
                <p className="tok-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tok-closing">Selling on Shopee or Lazada in Indonesia too? Most of our clients do. See <Link href="/shopee-seller-management/">Shopee</Link>, <Link href="/lazada-seller-management/">Lazada</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Listing quality, chat response and shipping configuration are the things that most often hold a Tokopedia shop back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tok-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Tokopedia.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks until the attributes are complete and the copy matches how Indonesian buyers search.</p>
          </div>
          <div className="tok-ops-grid">
            {catalogCards.map((c) => (
              <article className="tok-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tok-closing">On the last few Tokopedia shops we took on, a large share of listings had incomplete attributes. Completing them is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Tokopedia search &amp; organic visibility</h2>
            <p className="lead">Tokopedia search weighs relevance, listing quality, price and voucher competitiveness, shipping promise and shop reputation. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tok-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Tokopedia advertising &amp; paid growth</h2>
            <p className="lead">TopAds budget should breathe with the Indonesian calendar. A flat monthly budget under-funds WIB and Harbolnas and over-funds the weeks that do not matter.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tok-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Bahasa-first by default, and built for both the Tokopedia listing and TikTok Shop video and live. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="tok-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tok-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tok-bullets-card">
            <div className="tok-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tok-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion - navy */}
      <section className="section tok-page tok-navy">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Tokopedia the shipping promise, vouchers and your shop rating do much of the selling.</p>
          </div>
          <div className="tok-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tok-journey-item">
                <h4 className="tok-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right tok-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tok-conv-grid">
            {conversionCards.map((c) => (
              <article className="tok-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tok-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tok-closing tok-closing-navy">A weak shipping offer quietly caps conversion no matter how good the listing is. Fixing delivery options is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Shop rating, response speed and dispatch performance affect placement and programme access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; Indonesian peaks</h2>
            <p className="lead">The Indonesian retail calendar runs on WIB every month, double dates through the year, Ramadan and Harbolnas. Planning starts well before each window.</p>
          </div>
          <div className="tok-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tok-timeline-item">
                <h4 className="tok-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right tok-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tok-ops-grid">
            {campaignCards.map((c) => (
              <article className="tok-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tok-closing">Campaign windows in Indonesia are won on stock, voucher and pricing preparation, not on last-minute discounts. Treating WIB as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works - Process */}
      <section className="section section-soft tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Tokopedia growth process</h2>
            <p className="lead">Six steps. Listing quality and shop rating sit at the front, because nothing else can start until the products are complete, localised and trusted.</p>
          </div>
          <div className="tok-steps-grid">
            {steps.map((s) => (
              <article className="tok-step-card" key={s.num}>
                <p className="tok-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tok-closing">Advertising listings with incomplete attributes and a slipping rating is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit - Services by Business Goal */}
      <section className="section tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Tokopedia services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most shops need two of these, not eight.</p>
          </div>
          <div className="tok-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`tok-compare-row${i % 2 === 1 ? " tok-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Tokopedia</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tok-why-grid">
            {whyUs.map((w, i) => (
              <article className="tok-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof - Results / Case Studies */}
      <section className="section tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Tokopedia results &amp; case studies</h2>
            <p className="lead">Three shops with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="tok-case-grid">
            {cases.map((c) => (
              <article className="tok-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="tok-case-sub">{c.sub}</p>
                <Image
                  className="tok-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="tok-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tok-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tok-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tok-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tok-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tok-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tok-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tok-case-btns">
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
      <section className="section tok-page">
        <div className="container">
          <div className="tok-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Tokopedia FAQs</h2>
            <p className="lead">Eight questions that come up in most Tokopedia conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tok-page final-cta-blue tok-cta">
        <div className="container">
          <h2>Find out what your Tokopedia shop is actually capable of</h2>
          <p className="lead">Book a Tokopedia audit. We will review shop health, rating, Bahasa listing quality, TopAds, campaign history, shipping setup and TikTok Shop readiness, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tok-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tokopedia audit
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
