import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Flipkart Seller Management Agency | India",
  description: "Flipkart seller management for India: Seller Hub operations, Flipkart Assured fulfilment, listings and content, Flipkart advertising, festive sale events and value-category growth.",
  alternates: { canonical: "https://dazzlecommerce.com/flipkart-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/flipkart-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Flipkart Seller Management Agency | India",
    description: "Flipkart seller management for India: Seller Hub operations, Flipkart Assured fulfilment, listings and content, Flipkart advertising, festive sale events and value-category growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flipkart Seller Management Agency | India",
    description: "Flipkart seller management for India: Seller Hub operations, Flipkart Assured fulfilment, listings and content, Flipkart advertising, festive sale events and value-category growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Which categories work best on Flipkart?",
    "a": "Value-led categories with clear comparison shopping — electronics accessories, fashion, home, beauty and everyday essentials — tend to suit the platform. The test is whether your price architecture and offer can win comparison without destroying contribution, which we model before launch."
  },
  {
    "q": "Should we use Flipkart Assured?",
    "a": "It depends on your margins, serviceability and how much the delivery promise is worth in your category. Assured usually wins on visibility and conversion; it does not always win on contribution once fees and returns are counted. We model it rather than assume it, and a split across fulfilment routes is often the answer."
  },
  {
    "q": "Why are our listings inactive or not approved?",
    "a": "Usually a small number of repeated causes: missing required attributes, images that breach the guidelines, brand authorisation not on file, or category restrictions not checked before submission. We diagnose the pattern, fix the standard, then resubmit in batches."
  },
  {
    "q": "What does selling on Flipkart cost?",
    "a": "Expect marketplace commission that varies by category, plus fulfilment and returns costs depending on your route, offer funding during sale events, and advertising on top. We build a contribution model with the fees that apply to your category rather than quoting a single headline rate."
  },
  {
    "q": "How far ahead do festive sale events need planning?",
    "a": "Well ahead of the window. Nomination, stock cover, offer pricing, creative and advertising budget all need to be set before peak traffic arrives — adjusting during a sale event is usually too late."
  },
  {
    "q": "Can you actually reduce returns?",
    "a": "In most cases yes, meaningfully. High return rates are typically expectation gaps — vague specifications, unclear sizing or pack contents, or delivery times that overrun what was promised. Fixing those is usually worth more to margin than an equivalent gain in traffic."
  },
  {
    "q": "Can you manage Flipkart alongside Amazon India?",
    "a": "Yes, and most sellers here run both. The catalog, pricing and campaign calendars benefit from being planned together, with the platform differences respected."
  },
  {
    "q": "Who owns the Seller Hub account?",
    "a": "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns, documentation — stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-badge-check",
    "value": "Assured",
    "label": "Flipkart fulfilment"
  },
  {
    "icon": "fa-solid fa-indian-rupee-sign",
    "value": "Value",
    "label": "Price-led categories"
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "value": "Festive",
    "label": "Sale-event planning"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Managed",
    "label": "Ads & promotions"
  }
];
const heroChecks = [
  "Listings written for value-led comparison, where price, offers and delivery promise decide the click",
  "Flipkart Assured versus seller fulfilment modelled on fees, serviceability and returns before you commit stock",
  "Festive sale events planned well ahead, because that is where a large share of the year sits"
];

type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-tags",
    "title": "Price competition unmanaged",
    "body": "Competing sellers and offer pricing eroding margin with no rule for when to match and when to hold."
  },
  {
    "icon": "fa-solid fa-badge-check",
    "title": "Assured decided on instinct",
    "body": "Flipkart Assured adopted or avoided without modelling fees, serviceability and the badge effect."
  },
  {
    "icon": "fa-solid fa-file-circle-xmark",
    "title": "Listings stuck or inactive",
    "body": "Products held back by missing attributes, image issues or category requirements nobody has worked through."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Festive sale events missed",
    "body": "Big Billion Days and festive nominations left late, so peak traffic happens without your products in it."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock in the wrong place",
    "body": "Inventory committed without a regional demand view, so bestsellers stock out where demand actually is."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Incomplete attributes",
    "body": "Specifications and required fields left blank, so products miss filtered browsing and comparison."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising without a margin view",
    "body": "Flipkart ads running on revenue alone, with commission, fulfilment and returns outside the calculation."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as a fixed cost",
    "body": "Return reasons never analysed, so sizing, specification and expectation problems repeat every month."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Ratings left unattended",
    "body": "Reviews and questions unanswered, quietly dragging conversion on otherwise strong listings."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promise inconsistent",
    "body": "Serviceability and dispatch performance varying by region, with cancellations following."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of true profitability",
    "body": "Commission, fulfilment fees, offer funding, returns and taxes living outside the reporting."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person handling Flipkart alongside another job, so Seller Hub notices and deadlines get seen too late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Flipkart Account Management",
    "body": "Seller Hub operations, store settings, fulfilment configuration and the weekly rhythm that keeps the store healthy.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Listing Management",
    "body": "Product listing, approval management, attributes, variants and catalog hygiene."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Flipkart SEO & Listing Optimization",
    "body": "Keyword and attribute research for Flipkart search and filtered browsing.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Flipkart Advertising",
    "body": "Sponsored advertising structure, targeting and bids, paced around the festive calendar.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Promotion Management",
    "body": "Festive sale events, category campaigns, offer planning and post-campaign analysis."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "body": "Listing imagery to Flipkart guidelines, product copy, offer graphics and storefront creative.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "body": "Listing effectiveness, offer presentation, rating health and return reduction.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "body": "Performance analysis, contribution modelling and regional expansion planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Indian search behaviour",
      "Competitor listing and price-position analysis",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built to Flipkart conventions",
      "Specifications and highlights completed in full",
      "Descriptions that set expectations and reduce returns",
      "Attributes completed to category requirement"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Product listing and approval workflow management",
      "Category placement and product taxonomy",
      "Variants and catalog structure",
      "Image compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Approval and inactivity-cause tracking",
      "Search visibility by keyword and product",
      "Conversion rate by product and traffic source",
      "Continuous updates on a documented cycle"
    ]
  }
];
const operationsLists: string[][] = [
  [
    "Seller Hub account management — users, settings and notifications",
    "Product listing, approval tracking and rejection resolution",
    "Pricing, offers and competing-seller monitoring"
  ],
  [
    "Storefront and brand presentation where eligible",
    "Operational monitoring — inactive, suppressed and out-of-stock items",
    "Inventory coordination including festive-event stock planning"
  ],
  [
    "Fulfilment management across Flipkart Assured and seller-fulfilled routes",
    "Performance reporting on sales, ad spend, delivery and return rate",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];
const organicLists: string[][] = [
  [
    "Keyword research from Indian search behaviour",
    "Title optimization within limits and for mobile truncation",
    "Value and offer language shoppers actually search with"
  ],
  [
    "Attribute completeness, which feeds relevance and filtered browsing",
    "Category and taxonomy placement",
    "Content quality — images, highlights and specification depth"
  ],
  [
    "Price position and delivery-promise effects on placement",
    "Competitor visibility tracking by keyword and category",
    "Ongoing optimization cycles rather than a one-off listing rewrite"
  ]
];
const paidLists: string[][] = [
  [
    "Advertising campaign structure by product, margin and intent",
    "Keyword and product targeting for value-led searches",
    "Bid management by placement and competitive position"
  ],
  [
    "Budget pacing built around festive sale events and category peaks",
    "Search-term analysis and negative keyword discipline, reviewed weekly",
    "Sale-event budget scaling rather than flat annual spend"
  ],
  [
    "Offer and discount interaction with advertising modelled together",
    "Assured availability checked before budget is scaled",
    "Advertising performance measured against contribution after all costs"
  ]
];
const healthLists: string[][] = [
  [
    "Seller performance metric monitoring against thresholds",
    "Catalog status — inactive, suppressed and out-of-stock items",
    "Dispatch and fulfilment handover performance"
  ],
  [
    "Cancellation and return rate tracking with cause analysis",
    "Inventory and availability monitoring, including festive stock cover",
    "Pricing and competing-seller monitoring"
  ],
  [
    "Brand, authenticity and category compliance maintenance",
    "Tax, invoicing and labelling awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Fashion product imagery for a Flipkart listing",
    "title": "Fashion listings"
  },
  {
    "img": "/images/ind-ind-electronics.webp",
    "alt": "Electronics product imagery for a Flipkart listing",
    "title": "Electronics listings"
  },
  {
    "img": "/images/ind-ind-home.webp",
    "alt": "Home product imagery for a Flipkart listing",
    "title": "Home & living"
  },
  {
    "img": "/images/ind-ind-beauty.webp",
    "alt": "Beauty product imagery for a Flipkart listing",
    "title": "Beauty listings"
  },
  {
    "img": "/images/ind-cross-parcel.webp",
    "alt": "Parcel delivery imagery for Flipkart fulfilment",
    "title": "Delivery promise"
  },
  {
    "img": "/images/ind-insight-festive.webp",
    "alt": "Festive sale campaign imagery for Flipkart",
    "title": "Festive sale creative"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "Marketplace storefront imagery for Flipkart",
    "title": "Storefront creative"
  },
  {
    "img": "/images/ind-acq-photo.webp",
    "alt": "Product photography for a Flipkart listing",
    "title": "Product photography"
  }
];
const creativeLists: string[][] = [
  [
    "Product imagery meeting Flipkart size, background and text guidelines",
    "Specification graphics that answer the questions causing returns",
    "Offer and value graphics that make the deal legible at a glance",
    "Lifestyle imagery establishing context and use case"
  ],
  [
    "Size and scale references, a leading cause of returns in apparel and homeware",
    "Festive sale creative produced ahead of nomination deadlines",
    "Storefront creative maintained across sale events",
    "Short product video where the category supports it"
  ]
];

const journeyLabels = [
  "Visibility",
  "Listing",
  "Order placed",
  "Delivered"
];

type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price and offer competitiveness",
      "Titles and attributes aligned to buying intent",
      "Variant and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Image sequence and thumbnail legibility",
      "Specification clarity and expectation setting",
      "Delivery promise and Assured badge presentation"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings, reviews and seller credibility signals",
      "Warranty, returns and authenticity assurances",
      "Brand presentation in a price-led market"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Availability kept in stock where demand is",
      "Listing accuracy to reduce returns",
      "Packaging and delivery experience quality"
    ]
  }
];

const campaignTimeline = [
  "Nominate",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Sale event",
  "Post-campaign"
];
const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Festive Calendar",
    "items": [
      "Festive sale event planning, including Big Billion Days",
      "Category campaign nomination and deadlines",
      "Stock and cash-flow planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal and offer nomination with modelled pricing",
      "Seller-funded discounts, bank offers and bundle construction",
      "Price-competitiveness monitoring against competing sellers"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Advertising budget scaling for sale events",
      "Category and campaign placement where available",
      "Storefront and campaign asset refresh"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution analysis after discount, commission, fulfilment and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next nomination cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };
const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account health, catalog and listing status, content quality, search visibility, advertising, sale-event history and return economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor and price-position analysis, plus a contribution model with commission, fulfilment, offers and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around the festive calendar, with named owners, target metrics and stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Clear listing issues, complete attributes and rebuild content and offers before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Advertising structured and paced to the calendar, scaled into sale events and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Seller metrics, returns and contribution monitored weekly, then scaling — more SKUs, Assured, or adjacent categories."
  }
];

const fitRows = [
  {
    "goal": "Launch on Flipkart",
    "fit": "Account setup, catalog listing, fulfilment configuration and a launch plan."
  },
  {
    "goal": "Fix inactive listings",
    "fit": "Catalog management — inactivity-cause analysis, attribute completion and resubmission."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Flipkart SEO — keyword research, attribute completion and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus advertising plus sale-event participation, in that order."
  },
  {
    "goal": "Win the festive events",
    "fit": "Campaign management — sale-event nomination, pricing, stock and assets."
  },
  {
    "goal": "Reduce returns",
    "fit": "Conversion work — listing accuracy, expectation setting and review analysis."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Advertising restructure — targeting, bids and calendar-aware budget pacing."
  },
  {
    "goal": "Grow value categories",
    "fit": "Value-category strategy — price architecture, offers and bundles on one plan."
  }
];
const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplace-Focused Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-indian-rupee-sign",
    "title": "Value Categories Understood",
    "items": []
  },
  {
    "icon": "fa-solid fa-badge-check",
    "title": "Assured Modelled, Not Assumed",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Festive Calendar Discipline",
    "items": []
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer Economics First",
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
  "Flipkart behaves differently from Western marketplaces, and we work to how it actually lists, ranks and sells.",
  "Price architecture, offers and bundles built for value-led comparison rather than premium positioning by default.",
  "Fulfilment fees, serviceability, returns and the badge effect modelled before stock is committed.",
  "Festive sale events planned well ahead rather than reactively.",
  "Discounts and bank offers modelled against contribution, so a sale event does not buy revenue at a loss.",
  "Search terms, competing-seller data and product-level conversion drive decisions rather than category folklore.",
  "Contribution after commission, fulfilment, offer funding and returns — less flattering, more useful.",
  "Flipkart alongside Amazon India, your own store and other channels, on one catalog strategy."
];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};
const cases: CaseStudy[] = [
  {
    "name": "Kitchenary",
    "sub": "Flipkart India — kitchenware",
    "img": "/images/ind-case-kitchenary.webp",
    "alt": "Kitchenware product imagery for a Flipkart case study",
    "gallery": "Kitchenary listing imagery",
    "challenge": "Listings live but incomplete, with attributes and specifications missing, so products missed filtered browsing where much of the traffic sits.",
    "services": "Catalog management, listing optimization and content.",
    "strategy": "Complete attributes and specifications as a standard across the range, then rebuild titles and highlights for comparison-led browsing.",
    "result": "Products became properly discoverable in filtered browsing, and conversion improved on the completed range.",
    "metrics": [
      {
        "value": "Complete",
        "label": "Catalog"
      },
      {
        "value": "Stronger",
        "label": "Visibility"
      },
      {
        "value": "Improved",
        "label": "Conversion"
      }
    ]
  },
  {
    "name": "Nutriblend",
    "sub": "Flipkart India — health & nutrition",
    "img": "/images/ind-case-nutriblend.webp",
    "alt": "Health product imagery for a Flipkart case study",
    "gallery": "Nutriblend offer graphics",
    "challenge": "Returns treated as a fixed cost, with return reasons never read and the same expectation problems repeating.",
    "services": "Conversion optimization, listing management and operations.",
    "strategy": "Treat returns as a listing-accuracy problem: rebuild specifications, pack-size clarity and imagery around the actual return reasons.",
    "result": "Return rate came down and margin per order improved, with seller metrics strengthening as a side effect.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Returns"
      },
      {
        "value": "Better",
        "label": "Margin/order"
      },
      {
        "value": "Stronger",
        "label": "Seller metrics"
      }
    ]
  },
  {
    "name": "Vacuum & Co.",
    "sub": "Flipkart India — home appliances",
    "img": "/images/ind-case-vac.webp",
    "alt": "Home appliance imagery for a Flipkart case study",
    "gallery": "Festive sale creative",
    "challenge": "Advertising running a flat budget all year, so festive sale events were under-funded and quiet weeks over-funded.",
    "services": "Advertising, campaign management and analytics.",
    "strategy": "Make the budget follow the festive calendar and restructure campaigns by margin band.",
    "result": "Spend concentrated in the sale events that convert, with efficiency improved on the same overall budget.",
    "metrics": [
      {
        "value": "Festive",
        "label": "Funded first"
      },
      {
        "value": "Improved",
        "label": "Ad efficiency"
      },
      {
        "value": "Same",
        "label": "Annual budget"
      }
    ]
  }
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list check-list-blue">
      {items.map((item) => (<li key={item}>{item}</li>))}
    </ul>
  );
}

function CardHead({ icon, title, href }: { icon: string; title: string; href?: string }) {
  return (
    <div className="flk-card-head">
      <span className="flk-tile flk-tile-blue"><i className={icon} aria-hidden="true" /></span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="flk-list-card"><div className="flk-list-grid">
      {lists.map((items, i) => (<CheckList key={i} items={items} />))}
    </div></div>
  );
}

export default function FlipkartSellerManagementPage() {
  return (
    <>
      <section className="hero flk-page">
        <div className="container"><div className="hero-grid">
          <div>
            <Pill icon="fa-solid fa-store">Flipkart Seller Management</Pill>
            <h1>Flipkart Seller Management for India</h1>
            <p className="lead">Seller Hub operations, catalog and listing quality, Flipkart Assured fulfilment, Flipkart advertising and festive sale planning — managed as one channel for Indian shoppers.</p>
            <ul className="check-list">{heroChecks.map((c) => (<li key={c}>{c}</li>))}</ul>
            <div className="btn-row flk-hero-btns">
              <Link className="btn" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Flipkart audit</Link>
              <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="flk-hero-imgcol">
            <div className="hero-img"><Image src="/images/ind-hero.webp" alt="Indian marketplace imagery for Flipkart seller management" width={1920} height={1280} priority /></div>
            <div className="flk-hero-stats">
              {heroStats.map((s) => (
                <div className="flk-hero-stat" key={s.label}>
                  <span className="flk-hero-stat-icon"><i className={s.icon} aria-hidden="true" /></span>
                  <div><strong>{s.value}</strong><span>{s.label}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div></div>
      </section>

      <section className="section flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Flipkart seller challenges we solve</h2><p className="lead">Flipkart rewards competitive pricing, complete listings and reliable delivery across a vast, varied market. Most struggling sellers are held back by one of those before advertising is even relevant.</p>
        </div>
        <div className="flk-prob-grid">
          {problems.map((p) => (
            <article className="flk-prob-card" key={p.title}>
              <span className="flk-tile flk-tile-orange flk-tile-lg"><i className={p.icon} aria-hidden="true" /></span>
              <div><h3>{p.title}</h3><p>{p.body}</p></div>
            </article>
          ))}
        </div>
      </div></section>

      <section className="section section-soft flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Flipkart services</h2><p className="lead">Eight services covering the whole store. On Flipkart, price position, listing completeness and the delivery promise gate everything else, so that is where the work starts.</p>
        </div>
        <div className="flk-services-grid">
          {services.map((s) => (
            <article className="flk-service-card" key={s.num}>
              <p className="flk-service-num">{s.num}</p>
              <CardHead icon={s.icon} title={s.title} href={s.href} /><p>{s.body}</p>
            </article>
          ))}
        </div>
        <p className="flk-closing">Selling on Amazon India too? Most of our clients run both and plan them together. See <Link href="/platforms/">all platforms we support</Link>.</p>
      </div></section>

      <section className="section section-soft flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-globe" center>Operations</Pill>
          <h2>Marketplace account &amp; store management</h2><p className="lead">The weekly operational work. On Flipkart, listing quality, pricing and fulfilment performance are the things that most often hold a store back.</p>
        </div>
        <ListCard lists={operationsLists} />
        <p className="flk-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Flipkart.</p>
      </div></section>

      <section className="section flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
          <h2>Product listings &amp; catalog optimization</h2><p className="lead">Catalog work on Flipkart is front-loaded, because nothing ranks until the attributes, specifications and content are complete — and nothing converts until the offer is clear.</p>
        </div>
        <div className="flk-ops-grid">
          {catalogCards.map((c) => (
            <article className="flk-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>
          ))}
        </div>
        <p className="flk-closing">A listing that is live but incomplete is only half launched in a comparison-led market. Completing attributes and specifications is usually the fastest visibility available.</p>
      </div></section>

      <section className="section section-soft flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
          <h2>Flipkart search & organic visibility</h2><p className="lead">Flipkart search weighs relevance, content completeness, price competitiveness, delivery promise and seller performance. Keywords alone address one of five.</p>
        </div>
        <ListCard lists={organicLists} />
        <p className="flk-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
      </div></section>

      <section className="section flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
          <h2>Flipkart advertising & paid growth</h2><p className="lead">Advertising budget should breathe with the festive calendar. A flat annual budget under-funds the sale events that matter and over-funds the weeks that do not.</p>
        </div>
        <ListCard lists={paidLists} />
        <p className="flk-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
      </div></section>

      <section className="section section-soft flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-camera" center>Creative</Pill>
          <h2>Product content &amp; marketplace creative</h2><p className="lead">Value-led and offer-clear by default, and festive-heavy around the sale events. Eight asset types below, in the order they usually matter.</p>
        </div>
        <div className="flk-tiles-grid">
          {creativeTiles.map((t) => (
            <div className="flk-tile-card" key={t.title}><Image src={t.img} alt={t.alt} width={1920} height={1280} /><h4>{t.title}</h4></div>
          ))}
        </div>
        <div className="flk-bullets-card"><div className="flk-bullets-grid">
          {creativeLists.map((items, i) => (<CheckList key={i} items={items} />))}
        </div></div>
        <p className="flk-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
      </div></section>

      <section className="section flk-page flk-navy"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
          <h2>Conversion &amp; marketplace performance optimization</h2><p className="lead">You do not control checkout, so optimization means everything upstream — and in value categories the offer has to be understood in seconds.</p>
        </div>
        <div className="flk-journey" aria-label="Customer journey">
          {journeyLabels.map((label, i) => (
            <span key={label} className="flk-journey-item"><h4 className="flk-journey-chip">{label}</h4>
            {i < journeyLabels.length - 1 ? (<i className="fa-solid fa-arrow-right flk-journey-arrow" aria-hidden="true" />) : null}</span>
          ))}
        </div>
        <div className="flk-conv-grid">
          {conversionCards.map((c) => (
            <article className="flk-conv-card" key={c.title}><h3>{c.title}</h3>
              <ul className="check-list flk-check-navy">{c.items.map((item) => (<li key={item}>{item}</li>))}</ul>
            </article>
          ))}
        </div>
        <p className="flk-closing flk-closing-navy">In value categories a confusing offer loses to a clear one at the same price. Making the deal legible is fixable, and it is worth real money.</p>
      </div></section>

      <section className="section flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
          <h2>Marketplace operations &amp; seller performance</h2><p className="lead">The monitoring layer. On Flipkart, fulfilment performance and seller metrics affect placement and programme access directly.</p>
        </div>
        <ListCard lists={healthLists} />
      </div></section>

      <section className="section flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
          <h2>Campaigns, promotions & festive peaks</h2><p className="lead">Indian retail peaks are concentrated around festive sale events and category promotions. Stock, pricing, offers and creative have to be ready before each window opens.</p>
        </div>
        <div className="flk-timeline" aria-label="Campaign timeline">
          {campaignTimeline.map((label, i) => (
            <span key={label} className="flk-timeline-item"><h4 className="flk-timeline-chip">{label}</h4>
            {i < campaignTimeline.length - 1 ? (<i className="fa-solid fa-arrow-right flk-timeline-arrow" aria-hidden="true" />) : null}</span>
          ))}
        </div>
        <div className="flk-ops-grid">
          {campaignCards.map((c) => (
            <article className="flk-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>
          ))}
        </div>
        <p className="flk-closing">A festive event entered without stock cover converts demand into cancellations. Planning the window as a whole — stock, offer, ads, creative — is the work.</p>
      </div></section>

      <section className="section section-soft flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
          <h2>Our Flipkart growth process</h2><p className="lead">Six steps. Listing completeness and the fulfilment decision sit at the front, because on Flipkart nothing else can start until both are right.</p>
        </div>
        <div className="flk-steps-grid">
          {steps.map((s) => (
            <article className="flk-step-card" key={s.num}><p className="flk-step-num">{s.num}</p><h3>{s.title}</h3><p>{s.body}</p></article>
          ))}
        </div>
        <p className="flk-closing">Advertising a catalog with incomplete listings is the most common wasted spend on this platform. The listings come first.</p>
      </div></section>

      <section className="section flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
          <h2>Flipkart services by business goal</h2><p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
        </div>
        <div className="flk-compare-head"><h4>Business goal</h4><h4>How we help</h4></div>
        {fitRows.map((r, i) => (
          <div className={`flk-compare-row${i % 2 === 1 ? " flk-compare-row-alt" : ""}`} key={r.goal}><h4>{r.goal}</h4><p>{r.fit}</p></div>
        ))}
      </div></section>

      <section className="section section-soft flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why choose us for Flipkart</h2><p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
        </div>
        <div className="flk-why-grid">
          {whyUs.map((w, i) => (
            <article className="flk-why-card" key={w.title}><CardHead icon={w.icon} title={w.title} /><p>{whyUsBodies[i]}</p></article>
          ))}
        </div>
      </div></section>

      <section className="section flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
          <h2>Flipkart results & case studies</h2><p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
        </div>
        <div className="flk-case-grid">
          {cases.map((c) => (
            <article className="flk-case-card" key={c.name}>
              <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
              <p className="flk-case-sub">{c.sub}</p>
              <Image className="flk-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
              <h4 className="flk-case-gallery">{c.gallery}</h4>
              <div><p className="flk-case-label">CHALLENGE</p><p>{c.challenge}</p></div>
              <div><p className="flk-case-label">SERVICES</p><p>{c.services}</p></div>
              <div><p className="flk-case-label">STRATEGY</p><p>{c.strategy}</p></div>
              <div><p className="flk-case-label">RESULT</p><p>{c.result}</p></div>
              <div className="flk-case-metrics">
                {c.metrics.map((m) => (<div className="flk-metric" key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>))}
              </div>
            </article>
          ))}
        </div>
        <div className="btn-row flk-case-btns">
          <Link className="btn" href="/case-studies/">Read the full case studies</Link>
          <Link className="btn btn-outline" href="/portfolio/">See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>

      <section className="section flk-page"><div className="container">
        <div className="flk-head">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Flipkart FAQs</h2>
          <p className="lead">Eight questions that come up in most Flipkart conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
        </div>
        <FaqAccordion faqs={faqs} rotateIcon />
      </div></section>

      <section className="section flk-page final-cta-blue flk-cta"><div className="container">
        <h2>Find out what your Flipkart store is actually capable of</h2><p className="lead">Book a Flipkart audit. We will review account health, catalog and listing quality, fulfilment economics, advertising, sale-event history and return economics, and tell you which two things to fix first — whether or not you hire us.</p>
        <div className="btn-row flk-cta-btns">
          <Link className="btn btn-light" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Flipkart audit</Link>
          <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>
    </>
  );
}
