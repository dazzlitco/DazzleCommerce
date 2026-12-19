import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Blibli Seller Management Agency | Indonesia Marketplace Growth",
  description: "Blibli seller management for brands entering Indonesia: official store setup, local entity and logistics readiness, catalogue localisation, campaign and flash-sale operations, ratings and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/blibli-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blibli-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Blibli Seller Management Agency | Indonesia Marketplace Growth",
    description: "Blibli seller management for brands entering Indonesia: official store setup, local entity and logistics readiness, catalogue localisation, campaign and flash-sale operations, ratings and growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blibli Seller Management Agency | Indonesia Marketplace Growth",
    description: "Blibli seller management for brands entering Indonesia: official store setup, local entity and logistics readiness, catalogue localisation, campaign and flash-sale operations, ratings and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on Blibli?",
    "a": "Blibli is an Indonesian e-commerce marketplace where local sellers and brands operate stores, with official-store arrangements for brands that can verify their identity and rights. In practice, foreign brands generally need an Indonesian entity, distributor or local partner to sell and fulfil properly. We map the route before any store is promised."
  },
  {
    "q": "How do Blibli fees work?",
    "a": "Sellers generally pay category-based commission on completed sales, with payment, shipping-programme and campaign or advertising costs depending on participation. Rates and terms change, so we model net margin per order — commission, shipping subsidy, vouchers and returns included — before pricing."
  },
  {
    "q": "What is an official store on Blibli?",
    "a": "An official store signals a verified brand presence, which supports trust, brand presentation and campaign access. It requires documentation proving brand ownership or distribution rights, and Blibli decides approval. We prepare the file; we cannot guarantee the badge or its timing."
  },
  {
    "q": "Who handles delivery across Indonesia?",
    "a": "Sellers dispatch orders through Blibli-supported logistics arrangements, with delivery times varying widely between Java and outer islands. Accurate stock, fast dispatch and honest delivery estimates matter more here than in single-city markets."
  },
  {
    "q": "Why is our store listed but not selling?",
    "a": "Usually localisation gaps: English-only content, prices that ignore local competitors, thin imagery, slow chat response in Indonesian hours, or missing campaign participation. Indonesian shoppers compare hard and chat before buying."
  },
  {
    "q": "How important are campaigns and flash sales?",
    "a": "Very. Indonesian marketplace demand concentrates around double-date campaigns, payday moments and platform events, with vouchers and flash sales driving discovery. Stock, pricing and staffing must be ready before the window opens."
  },
  {
    "q": "Who owns the Blibli store and customer relationship?",
    "a": "Your store, catalogue, ratings and sales history sit with the selling entity. If a local partner operates the store, ownership and data access must be contracted clearly from the start — we flag this before launch, not after."
  },
  {
    "q": "Can you run Blibli alongside Shopee and Tokopedia?",
    "a": "Yes, and most Indonesia strategies should. Assortment, pricing, campaigns and stock need one plan across platforms so channels do not undercut each other. See our Shopee, Tokopedia and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "+39%",
    "label": "Store visitors"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "2.3x",
    "label": "Campaign-day sales"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "+30%",
    "label": "Conversion rate"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "<24h",
    "label": "Avg. dispatch time"
  }
];

const heroChecks = [
  "Honest model first: Blibli is an Indonesian marketplace — selling well usually needs a local entity or partner, Indonesian-language operations and logistics that work across an archipelago",
  "Official store built as the brand home: verified presentation, complete catalogue and campaign readiness from day one",
  "Fees, shipping subsidies and campaign discounts modelled together, so flash-sale volume still leaves margin"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-building",
    "title": "No local route to market",
    "body": "Trying to sell into Indonesia with no entity, distributor or partner structure behind the store."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Content not localised",
    "body": "English catalogue copy while competitors answer, describe and promote in Bahasa Indonesia."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Unofficial-looking store",
    "body": "No verified brand presentation, so shoppers buy the same product from a store they trust more."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Prices set from home market",
    "body": "Imported price logic ignoring local competitors, vouchers and shipping expectations."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Logistics underestimated",
    "body": "Dispatch delays and outer-island delivery times discovered through bad ratings."
  },
  {
    "icon": "fa-solid fa-bolt",
    "title": "Campaigns missed",
    "body": "Double-date and flash-sale windows skipped because stock and vouchers were not ready."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Chat answered slowly",
    "body": "Questions in Indonesian hours left waiting while the shopper buys elsewhere."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below local standard",
    "body": "Single pack shot against competitors running banners, videos and rich content."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot find",
    "body": "Missing Indonesian keywords, sizes and attributes that Blibli search and filters match."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stock in the wrong place",
    "body": "Inventory concentrated far from demand, delivery estimates killing conversion."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ratings drifting down",
    "body": "Late dispatch, wrong items and slow refunds reviewed publicly."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No platform-level view",
    "body": "Blibli judged alone while Shopee and Tokopedia quietly take the same demand."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Blibli Store Management",
    "body": "Official store setup, catalogue operations, chat standards and the weekly trading rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Localised titles, attributes, variants and rich content completed for Indonesian shoppers."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Blibli SEO & Discovery",
    "body": "Keyword research for how Indonesian shoppers search in Bahasa Indonesia and English.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Ads, Vouchers & Campaigns",
    "body": "Sponsored placements, vouchers and flash-sale participation modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Peak Management",
    "body": "Double-date, payday and Ramadan peaks planned with stock and staffing ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Product photography, store banners, campaign creative and video that earn the tap.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Store Optimization",
    "body": "Trust signals, price architecture and chat speed that turn visitors into buyers.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Indonesia Strategy",
    "body": "Sales, ratings and margin by category, plus multi-platform Indonesia planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in Bahasa Indonesia and English",
      "Local competitor and price mapping by category",
      "Official-store and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with product, size and benefit clear",
      "Descriptions localised, not machine-translated",
      "Specifications, warranty and authenticity detail",
      "Copy written for shoppers who chat before buying"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Store Structure",
    "items": [
      "Categories and collections shoppers browse",
      "Hero products and bundles up front",
      "Banner, video and rich-content standards",
      "Variant and attribute completeness for filters"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Conversion tracking by product and campaign",
      "Chat-response and rating themes fed into content",
      "Price and voucher position reviewed weekly",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Store management — catalogue, pricing, vouchers and availability",
    "Chat and customer-service standards in Indonesian hours",
    "Pricing and competitor monitoring across platforms"
  ],
  [
    "Ratings and review management with recovery process",
    "Operational monitoring — dispatch time, cancellations and returns",
    "Stock and logistics coordination across regions"
  ],
  [
    "Campaign and flash-sale maintenance",
    "Performance reporting on traffic, conversion and margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Indonesian shopper behaviour",
    "Title optimization with local terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Official-store trust and store-follower growth",
    "Campaign participation as a discovery input",
    "Chat responsiveness as a conversion factor"
  ],
  [
    "Price and voucher position against competitors",
    "Cover-image quality as a click-through factor",
    "Competitor store tracking by category"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored placement structure by category and keyword",
    "Voucher and flash-sale depth modelled against commission",
    "Campaign budget split by event tier"
  ],
  [
    "Double-date and payday timing built into spend",
    "New-store launch support separated from evergreen activity",
    "Creative refresh for campaign placements"
  ],
  [
    "Bundle and free-shipping offers tested by region",
    "Budget split across Blibli, Shopee and Tokopedia",
    "Paid measured on net margin, not gross merchandise value"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and chat-response monitoring",
    "Listing status — removed, flagged or non-compliant items",
    "Dispatch time and delivery-estimate accuracy"
  ],
  [
    "Cancellation, return and refund tracking with cause analysis",
    "Stock availability by region monitoring",
    "Pricing monitoring across Indonesian platforms"
  ],
  [
    "Authenticity, warranty and policy compliance maintenance",
    "Campaign and holiday calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/shopee-hero.webp",
    "alt": "A crowded night market street in Southeast Asia lined with lit stalls",
    "title": "Indonesia market demand"
  },
  {
    "img": "/images/ind-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on a retail wall",
    "title": "Electronics range"
  },
  {
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Rails of colourful clothing in a bright fashion store",
    "title": "Fashion collection rail"
  },
  {
    "img": "/images/ind-ind-beauty.webp",
    "alt": "Shelves of skincare and personal-care products in a bright store",
    "title": "Beauty range shelving"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Home & living edit"
  },
  {
    "img": "/images/shopee-tile-main.webp",
    "alt": "A product photography studio with lighting equipment",
    "title": "Catalogue photography"
  },
  {
    "img": "/images/lazada-tile-campaign.webp",
    "alt": "A desktop monitor showing a design workspace",
    "title": "Campaign creative desk"
  },
  {
    "img": "/images/daraz-tile-voucher.webp",
    "alt": "Two colleagues reviewing work at a desk with monitors",
    "title": "Voucher & campaign planning"
  }
];

const creativeLists: string[][] = [
  [
    "Cover images that read clearly in the feed",
    "Localised banners and campaign artwork",
    "Size, specification and warranty graphics",
    "Authenticity and official-store trust signals"
  ],
  [
    "Consistent lighting and colour across the catalogue",
    "Double-date and seasonal campaign creative",
    "Storefront presentation maintained in Bahasa Indonesia",
    "Short product video where it lifts conversion"
  ]
];

const journeyLabels = [
  "Discovery",
  "Store visit & chat",
  "Campaign purchase",
  "Repeat buyer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Prices and vouchers against local competitors",
      "Hero products anchoring the official store",
      "Free-shipping and bundle value framing"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Localised titles and rich content",
      "Specifications and warranty clarity",
      "Video and banner standards met"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Official-store verification displayed",
      "Ratings answered and recovered",
      "Honest delivery estimates by region"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Store followers updated on campaigns",
      "Repeat-buyer vouchers that reward loyalty",
      "Assortment matched to Indonesian demand"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Stock positioned",
  "Catalogue ready",
  "Campaign warm-up",
  "Double-date peak",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign Calendar",
    "items": [
      "Double-date, payday and Ramadan peaks planned ahead",
      "Flash-sale slots and voucher tiers mapped",
      "Stock and staffing planning against peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Voucher and bundle construction with modelled margin",
      "Shipping-subsidy design by region",
      "Price monitoring across platforms during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Sponsored intensity scaled for campaign windows",
      "Banner and cover-image refresh",
      "New-product support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Net margin after commission, vouchers and shipping",
      "Repeat rate from campaign-acquired buyers",
      "Learnings fed into the next campaign cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Route-to-market readiness, store quality, localisation, pricing, logistics and ratings. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Indonesian keyword and competitor analysis, plus a margin model with commission, vouchers and shipping in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the campaign and holiday calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, localisation and dispatch before pushing campaigns."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Vouchers, flash sales and sponsored placements timed to double dates, scaled into peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, dispatch and margin monitored weekly, then scaling — more categories, more regions, or adjacent Indonesian platforms."
  }
];

const fitRows = [
  {
    "goal": "Enter Indonesia on Blibli",
    "fit": "Route-to-market planning — entity or partner, official store and logistics readiness."
  },
  {
    "goal": "Fix a store that does not convert",
    "fit": "Store management — localisation, imagery, pricing and chat standards."
  },
  {
    "goal": "Improve discovery",
    "fit": "Blibli SEO plus campaign participation and store-follower growth."
  },
  {
    "goal": "Win campaign windows",
    "fit": "Stock, voucher and flash-sale planning, in that order."
  },
  {
    "goal": "Grow repeat buyers",
    "fit": "Follower communication, loyalty vouchers and assortment localisation."
  },
  {
    "goal": "Protect ratings",
    "fit": "Dispatch discipline, honest delivery estimates and review management."
  },
  {
    "goal": "Make promotions profitable",
    "fit": "Voucher modelling against commission and shipping, tested by region."
  },
  {
    "goal": "Expand across Indonesia platforms",
    "fit": "Multi-platform strategy across Blibli, Shopee and Tokopedia on one stock plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Indonesia-Market Focus",
    "body": "Indonesian shoppers chat, compare and buy around campaigns, and we build stores for that behaviour."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Local Setup",
    "body": "Entity, partner and official-store approval are real gates; we map them before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Localisation as the Engine",
    "body": "Bahasa Indonesia content and service treated as conversion work, not translation garnish."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Chat, dispatch and returns monitored weekly, because trust gates campaign access and repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign Calendar Discipline",
    "body": "Double dates and Ramadan planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Conversion, campaign return and regional margin drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, vouchers and shipping — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Blibli alongside Shopee and Tokopedia, with stock and pricing kept in harmony."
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
    "name": "Aurelia Living",
    "sub": "Blibli — home & living official store",
    "img": "/images/can-ind-home.webp",
    "alt": "A living room with bookshelves, a grey sofa and a garden view",
    "gallery": "Aurelia storefront edit",
    "challenge": "Imported catalogue, English-only content and prices set from the home market, so the official store looked unofficial.",
    "services": "Store management, localisation and creative.",
    "strategy": "Rebuild the store in Bahasa Indonesia with local price architecture, rich content and campaign-ready banners.",
    "result": "Store traffic and conversion up, with campaign days carrying the growth.",
    "metrics": [
      {
        "value": "+39%",
        "label": "Store visitors"
      },
      {
        "value": "+30%",
        "label": "Conversion"
      },
      {
        "value": "2.3x",
        "label": "Campaign sales"
      }
    ]
  },
  {
    "name": "Kitchenary Indonesia",
    "sub": "Blibli — kitchen & appliances",
    "img": "/images/lazada-case-kitchenary.webp",
    "alt": "Kitchen shelves with cookware and stored ingredients",
    "gallery": "Kitchenary campaign range",
    "challenge": "Good products, missed windows: stock arrived after double dates and vouchers were set without a margin model.",
    "services": "Campaign operations, pricing and analytics.",
    "strategy": "Campaign calendar planned a quarter out, voucher tiers modelled against commission and shipping by region.",
    "result": "Peak windows captured profitably instead of chased afterwards.",
    "metrics": [
      {
        "value": "+34%",
        "label": "Peak revenue"
      },
      {
        "value": "-21%",
        "label": "Voucher waste"
      },
      {
        "value": "+27%",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "NutriBlend ID",
    "sub": "Blibli — health & beauty",
    "img": "/images/dub-ind-beauty.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "gallery": "NutriBlend local range edit",
    "challenge": "Ratings slipping on slow dispatch and unanswered chat while competitors answered in minutes.",
    "services": "Operations, chat standards and review recovery.",
    "strategy": "Dispatch discipline, Indonesian-hours chat rota and honest delivery estimates by region.",
    "result": "Ratings recovered and chat-led conversion became a strength.",
    "metrics": [
      {
        "value": "4.8",
        "label": "Avg. rating"
      },
      {
        "value": "<24h",
        "label": "Dispatch"
      },
      {
        "value": "+25%",
        "label": "Chat conversion"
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
    <div className="bli-card-head">
      <span className="bli-tile bli-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bli-list-card">
      <div className="bli-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BlibliSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bli-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Blibli Seller Management</Pill>
              <h1>Blibli Seller Management for Indonesia</h1>
              <p className="lead">Blibli is an Indonesian marketplace, not a plug-and-play web store: brands win through verified official stores, localised content, fast chat and campaign execution across an archipelago. Visibility comes from trust, vouchers and double-date moments as much as from search. We run Indonesia marketplace trading like a business, with that local engine worked deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bli-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Blibli audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bli-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/lazada-hero.webp"
                  alt="Shoppers browsing stalls along a busy open-air market street"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bli-hero-stats">
                {heroStats.map((s) => (
                  <div className="bli-hero-stat" key={s.label}>
                    <span className="bli-hero-stat-icon">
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
      <section className="section bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Blibli seller challenges we solve</h2>
            <p className="lead">Blibli rewards localised, campaign-ready stores that dispatch fast and answer chat in Indonesian hours. Most stalled sellers have a localisation or logistics problem long before demand is the issue.</p>
          </div>
          <div className="bli-prob-grid">
            {problems.map((pr) => (
              <article className="bli-prob-card" key={pr.title}>
                <span className="bli-tile bli-tile-orange bli-tile-lg">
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
      <section className="section section-soft bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Blibli services</h2>
            <p className="lead">Eight services covering the whole Indonesia operation. On Blibli, route to market and catalogue localisation gate everything else, so that is where the work starts.</p>
          </div>
          <div className="bli-services-grid">
            {services.map((sv) => (
              <article className="bli-service-card" key={sv.num}>
                <p className="bli-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bli-closing">Selling across Indonesia too? See <Link href="/shopee-seller-management/">Shopee</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Chat speed and dispatch time are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bli-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Blibli.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because an Indonesian listing sells on its localised title, imagery and voucher position.</p>
          </div>
          <div className="bli-ops-grid">
            {catalogCards.map((c) => (
              <article className="bli-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bli-closing">On the last few stores we took on, most listings were untranslated imports. Localising the hero range is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Blibli search &amp; organic visibility</h2>
            <p className="lead">Blibli discovery mixes search, category browse, campaigns and store followers. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bli-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Blibli advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Blibli are sponsored placements, vouchers and flash sales rather than classic ads. Timing them to double dates and paydays matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bli-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The official store is the storefront on Blibli. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="bli-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bli-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bli-bullets-card">
            <div className="bli-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bli-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bli-page bli-navy">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Blibli, chat speed and trust do much of the selling.</p>
          </div>
          <div className="bli-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bli-journey-item">
                <h4 className="bli-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bli-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bli-conv-grid">
            {conversionCards.map((c) => (
              <article className="bli-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bli-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bli-closing bli-closing-navy">A store that misses campaign windows quietly caps its own growth no matter how good the range is. Fixing the calendar is often worth more than new products.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch time and chat response affect buyer trust and store standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Indonesian calendar concentrates around double-date campaigns, payday moments, Ramadan and year-end peaks. Planning stock, vouchers and staffing around them decides a large share of the year.</p>
          </div>
          <div className="bli-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bli-timeline-item">
                <h4 className="bli-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bli-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bli-ops-grid">
            {campaignCards.map((c) => (
              <article className="bli-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bli-closing">Peak moments are won on stock and voucher preparation, not last-minute price cuts. Treating double dates as normal days is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Blibli growth process</h2>
            <p className="lead">Six steps. Route to market and catalogue sit at the front, because nothing else can start until the store can legally sell and locally convince.</p>
          </div>
          <div className="bli-steps-grid">
            {steps.map((st) => (
              <article className="bli-step-card" key={st.num}>
                <p className="bli-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bli-closing">Discounting a weak store harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Blibli services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="bli-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bli-compare-row${i % 2 === 1 ? " bli-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Blibli</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bli-why-grid">
            {whyUs.map((w) => (
              <article className="bli-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Blibli results &amp; case studies</h2>
            <p className="lead">Three Indonesia stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="bli-case-grid">
            {cases.map((c) => (
              <article className="bli-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bli-case-sub">{c.sub}</p>
                <Image className="bli-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bli-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bli-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bli-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bli-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bli-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bli-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bli-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bli-case-btns">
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
      <section className="section bli-page">
        <div className="container">
          <div className="bli-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Blibli FAQs</h2>
            <p className="lead">Eight questions that come up in most Blibli conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bli-page final-cta-blue bli-cta">
        <div className="container">
          <h2>Find out what your Blibli store is actually capable of</h2>
          <p className="lead">Book a Blibli audit. We will review route-to-market readiness, store and catalogue quality, localisation, pricing, logistics and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bli-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Blibli audit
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
