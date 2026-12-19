import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Takealot Seller Management Agency | South Africa",
  description: "Takealot seller management for South Africa: Seller Portal operations, listings and leadtime management, fulfilment and warehousing, Takealot advertising, Blue Dot Sale and Black Friday campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/takealot-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/takealot-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Takealot Seller Management Agency | South Africa",
    description: "Takealot seller management for South Africa: Seller Portal operations, listings and leadtime management, fulfilment and warehousing, Takealot advertising, Blue Dot Sale and Black Friday campaigns.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Takealot Seller Management Agency | South Africa",
    description: "Takealot seller management for South Africa: Seller Portal operations, listings and leadtime management, fulfilment and warehousing, Takealot advertising, Blue Dot Sale and Black Friday campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How does selling on Takealot work for marketplace sellers?",
    "a": "Marketplace sellers list through the Seller Portal, set their own prices and leadtimes, and either hold stock in Takealot's distribution centres or dispatch from their own premises. Visibility depends on price competitiveness, leadtime, stock availability and seller performance, so operations and merchandising have to be managed together."
  },
  {
    "q": "Should we hold stock in Takealot's warehouses or dispatch ourselves?",
    "a": "It depends on product size, velocity, storage profile and the delivery promise you need in the major metros. Stock held with Takealot generally supports faster, more reliable delivery promises; self-dispatch keeps control but puts leadtime performance on you. We model both routes on contribution before recommending either."
  },
  {
    "q": "How do Takealot fees work?",
    "a": "Marketplace costs generally include a recurring seller subscription, category-based success fees on sales, and fulfilment, storage and delivery charges where you use Takealot's warehousing. Rather than quote a headline rate, we build a per-product contribution model so pricing decisions rest on real margin."
  },
  {
    "q": "Why are our listings not winning sales?",
    "a": "Usually price position against competing offers, a leadtime that looks slow next to in-stock rivals, thin product content, or stock-outs at the moment demand arrives. Takealot shoppers compare offers side by side, so small gaps in price or leadtime lose the sale."
  },
  {
    "q": "What is the Blue Dot Sale and why does it matter?",
    "a": "The Blue Dot Sale is Takealot's flagship annual sale event, sitting alongside Black Friday and the festive season. Traffic concentrates heavily in these windows, and stock, pricing and advertising need to be committed well ahead rather than improvised."
  },
  {
    "q": "How much does leadtime affect performance?",
    "a": "A great deal. A short, honest leadtime with stock actually available converts; an optimistic leadtime that slips damages ratings and repeat visibility. We manage leadtime settings against real stock and dispatch capacity, not hope."
  },
  {
    "q": "Can you manage Takealot alongside our own online store?",
    "a": "Yes, and many South African brands run both. Catalog, pricing and campaign calendars benefit from being planned together, with each channel's mechanics respected. See our platforms page for the wider picture."
  },
  {
    "q": "Who owns the Takealot seller account?",
    "a": "You do, always. We work under our own user permissions inside your Seller Portal account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "value": "+36%",
    "label": "Sale-event revenue"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "In stock",
    "label": "Leadtime protected"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "3.2x",
    "label": "Ads ROAS"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.8",
    "label": "Seller rating held"
  }
];

const heroChecks = [
  "Listings, pricing and leadtimes managed against competing offers, daily",
  "Warehousing versus self-dispatch modelled on margin and delivery promise",
  "Blue Dot Sale, Black Friday and festive season planned well ahead"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced without the fee model",
    "body": "Prices set from retail margins without success fees, fulfilment, storage and delivery costs in the maths."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Leadtimes that lose the sale",
    "body": "Slow or unrealistic leadtimes sitting next to in-stock competing offers, so shoppers choose the rival."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Thin product content",
    "body": "Missing specifications, weak images and incomplete attributes, so products miss filtered browsing."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock-outs at peak",
    "body": "Blue Dot Sale and Black Friday demand arriving after the stock has run out."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Seller rating slipping",
    "body": "Late dispatch, cancellations and unresolved returns pulling ratings and visibility down."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Sale events missed",
    "body": "Blue Dot Sale and festive offers prepared too late to secure placement, stock or budget."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising on a flat budget",
    "body": "The same daily spend in a quiet week and during Black Friday, which is exactly backwards."
  },
  {
    "icon": "fa-solid fa-warehouse",
    "title": "Fulfilment chosen on instinct",
    "body": "Warehousing adopted or avoided without modelling storage, delivery promise and conversion effect."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promise uncompetitive",
    "body": "Major-metro shoppers expecting fast delivery while the offer promises the slowest option."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as bad luck",
    "body": "Return reasons never analysed, so the same sizing, quality or expectation issues repeat."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of true profitability",
    "body": "Success fees, storage, advertising and returns living outside the reporting."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person running Takealot alongside the warehouse and the web store, so deadlines get noticed too late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Takealot Account Management",
    "href": "/ecommerce-management/",
    "body": "Seller Portal operations, pricing and leadtime settings, and the weekly rhythm that keeps the account healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Listing Management",
    "body": "Product creation, attributes, variations and catalog hygiene for Takealot search and filters."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Takealot SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword and attribute research for how South African shoppers search on Takealot."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Takealot Advertising Management",
    "href": "/ecommerce-ppc/",
    "body": "Sponsored product structure, targeting and budgets paced around the sale-event calendar."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Promotion Management",
    "body": "Blue Dot Sale, Black Friday, festive and daily-deal planning, pricing and post-campaign analysis."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Listing imagery, specifications, comparison graphics and campaign assets."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Offer competitiveness, leadtime presentation, content quality and rating-driven trust."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Performance analysis, contribution modelling and range expansion planning."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from South African search behaviour",
      "Competitor offer, price and leadtime analysis",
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
      "Copy written for Takealot shoppers, not copied from a supplier sheet"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Product creation and listing quality management",
      "Category placement and variation structure",
      "Barcode and product-data accuracy",
      "Image compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Search visibility by keyword and product",
      "Conversion rate by product and traffic source",
      "Offer position against competing sellers",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller Portal management — users, settings and notifications",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing, leadtime and competitor-offer monitoring"
  ],
  [
    "Brand and storefront presence management where eligible",
    "Operational monitoring — inactive, out-of-stock and restricted listings",
    "Inventory coordination including sale-event stock planning"
  ],
  [
    "Fulfilment management across warehousing and self-dispatch",
    "Performance reporting on sales, ad spend, rating and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from local search behaviour",
    "Title optimization within character limits and for mobile truncation",
    "Attribute completeness, which feeds relevance and filtered browsing"
  ],
  [
    "Category placement and product-data accuracy",
    "Content quality — images, specifications and description depth",
    "Sales history and rating as visibility inputs"
  ],
  [
    "Price position and leadtime effects on placement",
    "Stock availability in the right distribution centre",
    "Competitor visibility tracking by keyword and category"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored product campaign structure by product, margin and intent",
    "Keyword and category targeting for South African shoppers",
    "Budget management by placement and competitive position"
  ],
  [
    "Budget pacing built around Blue Dot Sale, Black Friday and festive",
    "Search-term and placement analysis reviewed weekly",
    "Campaign-window budget scaling rather than flat annual spend"
  ],
  [
    "Deal and discount interaction with advertising modelled together",
    "Daily-deal and app-only promotion support where eligible",
    "Advertising performance measured against contribution after all costs"
  ]
];

const healthLists: string[][] = [
  [
    "Seller rating monitoring against thresholds",
    "Listing status — inactive, restricted and quality-flagged items",
    "Dispatch time and warehouse handover performance"
  ],
  [
    "Cancellation and return tracking with cause analysis",
    "Inventory and availability monitoring, including sale-event stock cover",
    "Pricing and leadtime monitoring across competing offers"
  ],
  [
    "Brand and category compliance maintenance",
    "South African tax, invoicing and regulatory awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/jumia-tile-main.webp",
    "alt": "A dark bottle with a red label photographed against a black background",
    "title": "Main product image"
  },
  {
    "img": "/images/jumia-tile-spec.webp",
    "alt": "A designer working with a tablet and colour swatches beside a laptop",
    "title": "Specification graphics"
  },
  {
    "img": "/images/jumia-tile-store.webp",
    "alt": "An open sketchbook of icons beside a hand drawing on a tablet",
    "title": "Storefront banners"
  },
  {
    "img": "/images/jumia-tile-lifestyle.webp",
    "alt": "A leather armchair and shelving styled in a bright living room",
    "title": "Lifestyle images"
  },
  {
    "img": "/images/jumia-tile-variation.webp",
    "alt": "Bright colour cards arranged in a circle on a white surface",
    "title": "Variation & colour reference"
  },
  {
    "img": "/images/jumia-tile-campaign.webp",
    "alt": "A woman drawing on a tablet at a desk in front of bookshelves",
    "title": "Campaign creative"
  },
  {
    "img": "/images/jumia-tile-thumbs.webp",
    "alt": "A laptop showing a rising graph on a desk at night",
    "title": "Thumbnail testing"
  },
  {
    "img": "/images/jumia-tile-size.webp",
    "alt": "A tape measure wrapped around fingers to show scale",
    "title": "Size & scale reference"
  }
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Takealot size and background guidelines",
    "Specification graphics that answer the questions causing returns",
    "Comparison graphics against the offers shoppers see beside yours",
    "Lifestyle imagery establishing context and use case"
  ],
  [
    "Size and scale references, a leading cause of returns in homeware and apparel",
    "Blue Dot Sale and Black Friday creative produced ahead of deadlines",
    "Storefront creative maintained across peak windows",
    "Short product video where the category supports it"
  ]
];

const journeyLabels = [
  "Visibility",
  "Listing",
  "Order placed",
  "Delivered on time"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price competitiveness against competing offers",
      "Titles and attributes aligned to buying intent",
      "Variation and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Image sequence and thumbnail legibility",
      "Specification clarity and expectation setting",
      "Leadtime and delivery-promise presentation"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Seller rating and product reviews",
      "Brand and storefront presentation",
      "Warranty and returns assurances stated clearly"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Dispatch speed and handover reliability",
      "Warehouse stock placement for faster promises",
      "Return cause reduction"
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
    "title": "South African Calendar",
    "items": [
      "Blue Dot Sale, Black Friday and festive planning",
      "Daily deals and category event participation",
      "Stock and cash-flow planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal participation with modelled pricing",
      "Seller-funded discounts and bundle construction",
      "Price-competitiveness monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Advertising budget scaling for peak windows",
      "Campaign and category placement where available",
      "Storefront and campaign asset refresh ahead of deadlines"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution analysis after discount, fees, fulfilment and returns",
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
    "body": "Account health, rating, listing quality, offer competitiveness, advertising, campaign history and fulfilment economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor offer and leadtime analysis, plus a contribution model with fees, fulfilment and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around Blue Dot Sale, Black Friday and festive, with named owners, target metrics and stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix attributes, rebuild content and protect leadtime performance before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Advertising structured and paced to the calendar, scaled hard into sale events and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Rating, returns and contribution monitored weekly, then scaling — more SKUs, warehouse stock, or the next channel."
  }
];

const fitRows = [
  {
    "goal": "Launch on Takealot",
    "fit": "Seller onboarding, catalog creation, fulfilment configuration and a launch plan."
  },
  {
    "goal": "Fix invisible listings",
    "fit": "Listing management — attribute completion, titles and quality work."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Takealot SEO — keyword research and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus advertising plus deal participation, in that order."
  },
  {
    "goal": "Win the sale events",
    "fit": "Campaign management — Blue Dot Sale and Black Friday planning, pricing, stock and assets."
  },
  {
    "goal": "Protect seller rating",
    "fit": "Operations work — dispatch discipline, leadtime honesty and returns handling."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Advertising restructure — targeting, budgets and calendar-aware pacing."
  },
  {
    "goal": "Expand the range",
    "fit": "Range and category expansion planning on one catalog and pricing strategy."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplace-Focused Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Leadtime Discipline",
    "items": []
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Rating",
    "items": []
  },
  {
    "icon": "fa-solid fa-warehouse",
    "title": "Fulfilment Modelled, Not Assumed",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Sale-Event Calendar Discipline",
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

const whyUsBodies = [
  "Takealot shoppers compare offers on price, leadtime and rating, and we work to how it actually ranks and sells.",
  "Leadtimes set against real stock and dispatch capacity, reviewed as both change.",
  "Rating and returns are monitored and defended weekly, because they gate visibility.",
  "Warehousing versus self-dispatch decided on contribution maths, product by product.",
  "Blue Dot Sale, Black Friday and festive planned well ahead rather than reactively.",
  "Search terms, offer position and product-level conversion drive decisions rather than category folklore.",
  "Contribution after success fees, fulfilment, storage, advertising and returns — less flattering, more useful.",
  "Takealot alongside your own store and other marketplaces, on one catalog strategy."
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
    "name": "Kanto Cookware",
    "sub": "Takealot — kitchenware",
    "img": "/images/jumia-case-kanto.webp",
    "alt": "Black frying pans and stacked saucepans on a marble surface",
    "gallery": "Kanto listing imagery",
    "challenge": "Listings with thin specifications and slow leadtimes, losing to in-stock competing offers.",
    "services": "Catalog management, account management and content.",
    "strategy": "Rebuild titles, attributes and specification graphics, then move best sellers into warehouse stock.",
    "result": "Offer position and conversion up across the core range, with sale-event revenue up strongly at Black Friday.",
    "metrics": [
      {
        "value": "+36%",
        "label": "Sale-event revenue"
      },
      {
        "value": "+22%",
        "label": "Conversion"
      },
      {
        "value": "4.8",
        "label": "Seller rating"
      }
    ]
  },
  {
    "name": "Lumea Home",
    "sub": "Takealot — homeware",
    "img": "/images/jumia-case-lumea.webp",
    "alt": "Pastel colour cards fanned out on a light surface",
    "gallery": "Lumea variation graphics",
    "challenge": "Returns rising because colour and size expectations were set by a single main image.",
    "services": "Conversion optimization, listing management and operations.",
    "strategy": "Rebuild variation and scale graphics, clarify specifications, and tighten dispatch and returns handling.",
    "result": "Return rate down, rating recovered, and margin per order improved on the same range.",
    "metrics": [
      {
        "value": "-19%",
        "label": "Return rate"
      },
      {
        "value": "+14%",
        "label": "Margin/order"
      },
      {
        "value": "4.8",
        "label": "Seller rating"
      }
    ]
  },
  {
    "name": "Voltway",
    "sub": "Takealot — electronics accessories",
    "img": "/images/jumia-case-voltway.webp",
    "alt": "A person working on a laptop showing an orange dashboard",
    "gallery": "Voltway campaign creative",
    "challenge": "Advertising running a flat budget all year, so sale events were under-funded.",
    "services": "Advertising, campaign management and analytics.",
    "strategy": "Make the budget breathe with the sale-event calendar and restructure campaigns by margin band.",
    "result": "Advertising return up on similar annual spend, with most of it now deployed inside peak windows.",
    "metrics": [
      {
        "value": "3.2x",
        "label": "Ads ROAS"
      },
      {
        "value": "57%",
        "label": "Spend in peaks"
      },
      {
        "value": "+27%",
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
    <div className="tak-card-head">
      <span className="tak-tile tak-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tak-list-card">
      <div className="tak-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TakealotSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tak-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Takealot Seller Management</Pill>
              <h1>Takealot Seller Management for South Africa</h1>
              <p className="lead">Seller Portal operations, listing quality, pricing and leadtime management, fulfilment strategy, advertising and sale-event planning — managed as one channel across South Africa.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tak-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Takealot audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tak-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jumia-hero.webp"
                  alt="Traders selling fruit and vegetables at an open-air African market"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tak-hero-stats">
                {heroStats.map((s) => (
                  <div className="tak-hero-stat" key={s.label}>
                    <span className="tak-hero-stat-icon">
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
      <section className="section tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Takealot seller challenges we solve</h2>
            <p className="lead">Takealot rewards competitive offers, honest leadtimes, complete catalog data and reliable delivery. Most struggling sellers are stuck on one of those before advertising is even relevant.</p>
          </div>
          <div className="tak-prob-grid">
            {problems.map((p) => (
              <article className="tak-prob-card" key={p.title}>
                <span className="tak-tile tak-tile-orange tak-tile-lg">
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
      <section className="section section-soft tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Takealot services</h2>
            <p className="lead">Eight services covering the whole account. On Takealot, offer competitiveness and leadtime gate everything else, so that is where the work starts.</p>
          </div>
          <div className="tak-services-grid">
            {services.map((s) => (
              <article className="tak-service-card" key={s.num}>
                <p className="tak-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tak-closing">Selling beyond South Africa too? See <Link href="/jumia-seller-management/">Jumia</Link> for the wider African picture or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Pricing, leadtime and stock availability are the things that most often hold a Takealot account back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tak-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Takealot.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks until the attributes are complete and the content answers the questions shoppers compare on.</p>
          </div>
          <div className="tak-ops-grid">
            {catalogCards.map((c) => (
              <article className="tak-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tak-closing">On the last few Takealot accounts we took on, a large share of listings had incomplete attributes. Completing them is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Takealot search &amp; organic visibility</h2>
            <p className="lead">Takealot search weighs relevance, content quality, price competitiveness, leadtime and seller performance. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tak-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Takealot advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with the South African calendar. A flat annual budget under-funds Blue Dot Sale and Black Friday and over-funds the weeks that do not matter.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tak-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Built for side-by-side offer comparison, and campaign-heavy around the sale events. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="tak-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tak-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tak-bullets-card">
            <div className="tak-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tak-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion - navy */}
      <section className="section tak-page tak-navy">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Takealot the leadtime, price position and your rating do much of the selling.</p>
          </div>
          <div className="tak-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tak-journey-item">
                <h4 className="tak-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right tak-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tak-conv-grid">
            {conversionCards.map((c) => (
              <article className="tak-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tak-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tak-closing tak-closing-navy">A slow leadtime quietly caps conversion no matter how good the listing is. Fixing stock placement is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Rating, dispatch performance and stock availability affect placement and deal access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; South African peaks</h2>
            <p className="lead">The South African retail calendar is concentrated around Blue Dot Sale, Black Friday and the festive season. Planning starts months before each one.</p>
          </div>
          <div className="tak-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tak-timeline-item">
                <h4 className="tak-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right tak-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tak-ops-grid">
            {campaignCards.map((c) => (
              <article className="tak-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tak-closing">Sale events here are won on stock and pricing preparation, not on last-minute discounts. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works - Process */}
      <section className="section section-soft tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Takealot growth process</h2>
            <p className="lead">Six steps. Listing quality and leadtime performance sit at the front, because nothing else can start until the products are complete, competitive and available.</p>
          </div>
          <div className="tak-steps-grid">
            {steps.map((s) => (
              <article className="tak-step-card" key={s.num}>
                <p className="tak-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tak-closing">Advertising listings with incomplete attributes and slow leadtimes is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit - Services by Business Goal */}
      <section className="section tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Takealot services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="tak-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`tak-compare-row${i % 2 === 1 ? " tak-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Takealot</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tak-why-grid">
            {whyUs.map((w, i) => (
              <article className="tak-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof - Results / Case Studies */}
      <section className="section tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Takealot results &amp; case studies</h2>
            <p className="lead">Three sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="tak-case-grid">
            {cases.map((c) => (
              <article className="tak-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="tak-case-sub">{c.sub}</p>
                <Image
                  className="tak-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="tak-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tak-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tak-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tak-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tak-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tak-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tak-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tak-case-btns">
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
      <section className="section tak-page">
        <div className="container">
          <div className="tak-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Takealot FAQs</h2>
            <p className="lead">Eight questions that come up in most Takealot conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tak-page final-cta-blue tak-cta">
        <div className="container">
          <h2>Find out what your Takealot account is actually capable of</h2>
          <p className="lead">Book a Takealot audit. We will review account health, rating, listing quality, offer competitiveness, advertising, campaign history and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tak-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Takealot audit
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
