import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tmall Global Seller Management Agency | China Cross-Border",
  description: "Tmall Global seller management for China cross-border B2C: flagship store operations, bonded warehouse fulfilment, Chinese listings and content, Tmall advertising and Singles' Day planning.",
  alternates: { canonical: "https://dazzlecommerce.com/tmall-global-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tmall-global-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Tmall Global Seller Management Agency | China Cross-Border",
    description: "Tmall Global seller management for China cross-border B2C: flagship store operations, bonded warehouse fulfilment, Chinese listings and content, Tmall advertising and Singles' Day planning.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tmall Global Seller Management Agency | China Cross-Border",
    description: "Tmall Global seller management for China cross-border B2C: flagship store operations, bonded warehouse fulfilment, Chinese listings and content, Tmall advertising and Singles' Day planning.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Tmall Global, and who is it for?",
    "a": "Tmall Global is Alibaba's cross-border B2C platform for overseas brands selling into China without a mainland entity in the usual domestic sense. It suits brands that can support a flagship store, Chinese content and a cross-border fulfilment route — we check category eligibility and brand requirements before launch."
  },
  {
    "q": "Do listings really need Chinese content?",
    "a": "Yes, and properly rather than machine-translated. Shoppers search, compare and read reviews in Chinese, and native Chinese titles, attributes and detail pages show up in both search visibility and conversion. It is one of the clearest differentiators available on this platform."
  },
  {
    "q": "Bonded warehouse or direct shipping?",
    "a": "It depends on your margins, sell-through and how much delivery speed is worth in your category. Bonded warehouse stock usually wins on delivery time and conversion; it ties up inventory and adds handling and returns considerations. We model both routes rather than assume one, and a split is often the answer."
  },
  {
    "q": "Why are our listings rejected or not approved?",
    "a": "Usually a small number of repeated causes: missing required attributes, images that breach the guidelines, brand authorisation gaps, or category and labelling requirements not checked before submission. We diagnose the pattern, fix the standard, then resubmit in batches."
  },
  {
    "q": "What does selling on Tmall Global cost?",
    "a": "Expect marketplace commission and platform fees that vary by category, plus cross-border logistics, bonded warehouse handling and returns costs depending on your route, and advertising on top. We build a contribution model with the fees that apply to your category rather than quoting a single headline rate."
  },
  {
    "q": "How far ahead does Singles' Day need planning?",
    "a": "Months, not weeks. Bonded stock, campaign pricing, Chinese creative and advertising budget all need to be set well before the window, because stock that is not already positioned cannot be fixed during the campaign."
  },
  {
    "q": "Can you manage Tmall Global alongside other Asian marketplaces?",
    "a": "Yes. The catalog, pricing and campaign calendars benefit from being planned together, with each platform's language, fulfilment and promotion mechanics respected."
  },
  {
    "q": "Who owns the flagship store?",
    "a": "You do, always. We work under our own user permissions inside your store. If the relationship ends, we remove our access and everything — listings, creative, campaigns, documentation — stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Flagship",
    "label": "Brand store"
  },
  {
    "icon": "fa-solid fa-warehouse",
    "value": "Bonded",
    "label": "Warehouse route"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Chinese",
    "label": "Native content"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Managed",
    "label": "Ads & campaigns"
  }
];
const heroChecks = [
  "Chinese listings and detail pages written for how shoppers in China actually search and compare",
  "Bonded warehouse versus direct shipping modelled on delivery time, cost and returns before stock moves",
  "Flagship store, brand authorisation and cross-border requirements mapped before launch, not discovered after"
];

type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "Chinese content that reads as translated",
    "body": "English copy run through translation in a market where shoppers search, compare and review in Chinese."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Flagship store treated as a listing page",
    "body": "A brand store with no merchandising, so campaign traffic lands on products with no story or cross-sell."
  },
  {
    "icon": "fa-solid fa-warehouse",
    "title": "Fulfilment route decided on instinct",
    "body": "Bonded warehouse or direct shipping chosen without modelling delivery time, cost and returns."
  },
  {
    "icon": "fa-solid fa-file-circle-xmark",
    "title": "Listings stuck or rejected",
    "body": "Products held back by missing attributes, image issues or category requirements nobody has worked through."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Cross-border requirements unclear",
    "body": "Brand authorisation, entity and import setup for the category checked late, delaying launch."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Incomplete attributes",
    "body": "Specifications and required fields left blank, so products miss filtered browsing and comparison."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising without a margin view",
    "body": "Tmall ads running on revenue alone, with commission, logistics and returns outside the calculation."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Singles' Day planned too late",
    "body": "The biggest campaign window of the year entered without stock, pricing or creative ready in time."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Reviews left unattended",
    "body": "Chinese reviews and questions unanswered, quietly dragging conversion on otherwise strong listings."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as a fixed cost",
    "body": "Return reasons never read in Chinese, so specification and expectation problems repeat every month."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion pricing unmanaged",
    "body": "Campaign discounts eroding margin with no rule for depth, duration or which products take part."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person handling Tmall Global alongside other markets, so platform notices and deadlines get seen too late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Tmall Global Account Management",
    "body": "Flagship store operations, store settings, fulfilment configuration and the weekly rhythm that keeps the store healthy.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Listing Management",
    "body": "Product listing, approval management, attributes, variants and catalog hygiene in Chinese."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Tmall Search & Listing Optimization",
    "body": "Keyword and attribute research for Tmall search in Chinese.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Tmall Advertising",
    "body": "Sponsored and display advertising structure, targeting and bids, paced around the campaign calendar.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Promotion Management",
    "body": "Singles' Day, 618 and category campaign planning, pricing and post-campaign analysis."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "body": "Listing imagery to Tmall guidelines, Chinese copy, detail-page graphics and flagship store creative.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "body": "Detail-page effectiveness, store merchandising, review health and return reduction.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "body": "Performance analysis, contribution modelling and China expansion planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in Chinese",
      "Competitor listing and price-position analysis",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built to Tmall conventions in Chinese",
      "Specifications and highlights completed in full",
      "Detail pages that set expectations and reduce returns",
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
      "Approval and rejection-cause tracking",
      "Search visibility by keyword and product",
      "Conversion rate by product and traffic source",
      "Continuous updates on a documented cycle"
    ]
  }
];
const operationsLists: string[][] = [
  [
    "Flagship store management — users, settings and notifications",
    "Product listing, approval tracking and rejection resolution",
    "Pricing, promotions and competing-offer monitoring"
  ],
  [
    "Store merchandising, campaign pages and brand presentation",
    "Operational monitoring — inactive, suppressed and out-of-stock items",
    "Inventory coordination including bonded warehouse stock planning"
  ],
  [
    "Fulfilment management across bonded warehouse and direct-shipping routes",
    "Performance reporting on sales, ad spend, delivery and return rate",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];
const organicLists: string[][] = [
  [
    "Keyword research from Chinese search behaviour",
    "Title optimization within limits and for mobile truncation",
    "Chinese keyword coverage across titles, attributes and detail pages"
  ],
  [
    "Attribute completeness, which feeds relevance and filtered browsing",
    "Category and taxonomy placement",
    "Content quality — images, specifications and detail-page depth"
  ],
  [
    "Price position and delivery-route effects on placement",
    "Competitor visibility tracking by keyword and category",
    "Ongoing optimization cycles rather than a one-off listing rewrite"
  ]
];
const paidLists: string[][] = [
  [
    "Advertising campaign structure by product, margin and intent",
    "Keyword, audience and placement targeting in Chinese",
    "Bid management by placement and competitive position"
  ],
  [
    "Budget pacing built around Singles' Day, 618 and category peaks",
    "Search-term analysis and negative keyword discipline, reviewed weekly",
    "Campaign-window budget scaling rather than flat annual spend"
  ],
  [
    "Promotion and coupon interaction with advertising modelled together",
    "Bonded warehouse availability checked before budget is scaled",
    "Advertising performance measured against contribution after all costs"
  ]
];
const healthLists: string[][] = [
  [
    "Store performance metric monitoring against thresholds",
    "Catalog status — pending, rejected, inactive and out-of-stock items",
    "Bonded warehouse and direct-shipping handover performance"
  ],
  [
    "Cancellation and return rate tracking with cause analysis",
    "Inventory and availability monitoring, including campaign stock cover",
    "Pricing and promotion monitoring"
  ],
  [
    "Brand authorisation, authenticity and category compliance maintenance",
    "Cross-border, labelling and Chinese regulatory awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/alibaba-tile-main.webp",
    "alt": "Main product image creative for a Tmall Global listing",
    "title": "Main product image"
  },
  {
    "img": "/images/alibaba-tile-spec.webp",
    "alt": "Specification graphics for a Tmall Global detail page",
    "title": "Specification graphics"
  },
  {
    "img": "/images/1688-tile-banner.webp",
    "alt": "Campaign banner creative for a flagship store",
    "title": "Campaign banners"
  },
  {
    "img": "/images/aliexpress-tile-store.webp",
    "alt": "Flagship storefront creative for Tmall Global",
    "title": "Flagship store creative"
  },
  {
    "img": "/images/1688-tile-packaging.webp",
    "alt": "Packaging imagery for cross-border product presentation",
    "title": "Packaging presentation"
  },
  {
    "img": "/images/aliexpress-tile-campaign.webp",
    "alt": "Singles' Day campaign creative for Tmall Global",
    "title": "Singles' Day creative"
  },
  {
    "img": "/images/alibaba-tile-custom.webp",
    "alt": "Brand story creative for a flagship store",
    "title": "Brand story content"
  },
  {
    "img": "/images/alibaba-tile-video.webp",
    "alt": "Product video production for a Tmall Global listing",
    "title": "Product video"
  }
];
const creativeLists: string[][] = [
  [
    "Product imagery meeting Tmall size, background and text guidelines",
    "Specification graphics that answer the questions causing returns",
    "Chinese-first graphics and copy rather than translated English layouts",
    "Detail-page storytelling that carries brand and authenticity"
  ],
  [
    "Size and scale references, a leading cause of returns in apparel and homeware",
    "Singles' Day and 618 creative produced ahead of campaign deadlines",
    "Flagship store creative maintained across campaign windows",
    "Short product video and live content where the category supports it"
  ]
];

const journeyLabels = [
  "Visibility",
  "Flagship store",
  "Order placed",
  "Delivered"
];

type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price and promotion competitiveness",
      "Titles and attributes aligned to Chinese buying intent",
      "Variant and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Image sequence and thumbnail legibility",
      "Detail-page clarity and expectation setting",
      "Delivery route and promise presentation"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings, Chinese reviews and store credibility signals",
      "Authenticity, warranty and returns assurances",
      "Brand presentation in a trust-led cross-border market"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Bonded stock kept available on proven sellers",
      "Listing accuracy to reduce returns",
      "Packaging and delivery experience quality"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Campaign window",
  "Post-campaign"
];
const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign Calendar",
    "items": [
      "Singles' Day and 618 planning",
      "Category campaign nomination and deadlines",
      "Bonded stock and cash-flow planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Campaign pricing with modelled discount depth",
      "Coupons, bundles and gift-with-purchase construction",
      "Price-competitiveness monitoring against competing stores"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Advertising budget scaling for campaign windows",
      "Category and campaign placement where available",
      "Flagship store and campaign asset refresh in Chinese"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution analysis after discount, commission, logistics and returns",
      "Bonded stock reconciliation and clearance planning",
      "Learnings fed into the next campaign cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };
const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store health, catalog and approval status, Chinese listing quality, search visibility, advertising, campaign history and return economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research in Chinese, competitor and price-position analysis, plus a contribution model with commission, logistics and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around the campaign calendar, with named owners, target metrics and bonded stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Clear approval issues, complete attributes and rebuild detail pages and the flagship store in Chinese before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Advertising structured and paced to the calendar, scaled into Singles' Day and 618 and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Store metrics, returns and contribution monitored weekly, then scaling — more SKUs, bonded stock, or adjacent categories."
  }
];

const fitRows = [
  {
    "goal": "Launch on Tmall Global",
    "fit": "Flagship store setup, brand authorisation, catalog listing, fulfilment route and a launch plan."
  },
  {
    "goal": "Fix rejected listings",
    "fit": "Catalog management — rejection-cause analysis, attribute completion and resubmission."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Tmall search optimization — Chinese keyword research, attribute completion and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Detail-page optimization plus advertising plus campaign participation, in that order."
  },
  {
    "goal": "Win Singles' Day",
    "fit": "Campaign management — Singles' Day planning, pricing, bonded stock and assets."
  },
  {
    "goal": "Reduce returns",
    "fit": "Conversion work — listing accuracy, expectation setting and Chinese review analysis."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Advertising restructure — targeting, bids and calendar-aware budget pacing."
  },
  {
    "goal": "Enter China cross-border",
    "fit": "Cross-border strategy — flagship store, bonded warehouse route and Chinese content on one plan."
  }
];
const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Flagship Store Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Chinese Content as Standard",
    "items": []
  },
  {
    "icon": "fa-solid fa-warehouse",
    "title": "Bonded Route Modelled, Not Assumed",
    "items": []
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Cross-Border Setup Mapped First",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign Calendar Discipline",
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
  "Tmall Global behaves differently from Western marketplaces, and we work to how it actually approves, ranks and sells.",
  "Chinese-first copy, detail pages and creative rather than translated English, because that is how shoppers search and compare.",
  "Bonded warehouse versus direct shipping modelled on delivery time, cost and returns before stock moves.",
  "Brand authorisation, entity and cross-border requirements checked for your category before launch, not after.",
  "Singles' Day and 618 planned well ahead rather than reactively.",
  "Search terms, store data and product-level conversion drive decisions rather than category folklore.",
  "Contribution after commission, logistics, advertising and returns — less flattering, more useful.",
  "Tmall Global alongside your other Asian marketplaces and your own store, on one catalog strategy."
];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};
const cases: CaseStudy[] = [
  {
    "name": "Hanley & Co.",
    "sub": "Tmall Global China — skincare",
    "img": "/images/alibaba-case-hanley.webp",
    "alt": "Skincare product imagery for a Tmall Global case study",
    "gallery": "Hanley Chinese detail pages",
    "challenge": "Listings translated from English, with detail pages thin on authenticity and usage guidance, so shoppers compared on price alone.",
    "services": "Catalog management, Chinese content and flagship store merchandising.",
    "strategy": "Rebuild titles, attributes and detail pages in Chinese around authenticity, ingredients and routine, then merchandise the flagship store around them.",
    "result": "Listings became properly discoverable in Chinese search, and the store started converting on brand rather than discount.",
    "metrics": [
      {
        "value": "Live",
        "label": "Chinese catalog"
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
    "name": "Solmara",
    "sub": "Tmall Global China — supplements",
    "img": "/images/alibaba-case-solmara.webp",
    "alt": "Supplement product imagery for a Tmall Global case study",
    "gallery": "Solmara bonded warehouse setup",
    "challenge": "Direct shipping too slow to compete, with no model for whether bonded warehouse stock would pay on their margins.",
    "services": "Fulfilment strategy, operations and analytics.",
    "strategy": "Model bonded warehouse cost, delivery time and returns against direct shipping, then move the proven sellers first.",
    "result": "Faster, more reliable delivery on the core range, with bonded stock committed only where sell-through justified it.",
    "metrics": [
      {
        "value": "Bonded",
        "label": "Core range"
      },
      {
        "value": "Faster",
        "label": "Delivery"
      },
      {
        "value": "Modelled",
        "label": "Cost & returns"
      }
    ]
  },
  {
    "name": "Verdano",
    "sub": "Tmall Global China — home & living",
    "img": "/images/alibaba-case-verdano.webp",
    "alt": "Home product imagery for a Tmall Global case study",
    "gallery": "Verdano Singles' Day creative",
    "challenge": "Advertising running a flat budget all year, so Singles' Day was under-funded and quiet weeks over-funded.",
    "services": "Advertising, campaign management and analytics.",
    "strategy": "Make the budget follow the campaign calendar and restructure campaigns by margin band, with bonded stock planned for the peak.",
    "result": "Spend concentrated in the campaign windows that convert, with efficiency improved on the same overall budget.",
    "metrics": [
      {
        "value": "Peaks",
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
    <div className="tml-card-head">
      <span className="tml-tile tml-tile-blue"><i className={icon} aria-hidden="true" /></span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tml-list-card"><div className="tml-list-grid">
      {lists.map((items, i) => (<CheckList key={i} items={items} />))}
    </div></div>
  );
}

export default function TmallGlobalSellerManagementPage() {
  return (
    <>
      <section className="hero tml-page">
        <div className="container"><div className="hero-grid">
          <div>
            <Pill icon="fa-solid fa-store">Tmall Global Seller Management</Pill>
            <h1>Tmall Global Seller Management for China</h1>
            <p className="lead">Flagship store operations, catalog and Chinese listing quality, bonded warehouse fulfilment, Tmall advertising and campaign planning — managed as one cross-border channel into China.</p>
            <ul className="check-list">{heroChecks.map((c) => (<li key={c}>{c}</li>))}</ul>
            <div className="btn-row tml-hero-btns">
              <Link className="btn" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tmall Global audit</Link>
              <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="tml-hero-imgcol">
            <div className="hero-img"><Image src="/images/alibaba-hero.webp" alt="China cross-border commerce imagery for Tmall Global seller management" width={1920} height={1280} priority /></div>
            <div className="tml-hero-stats">
              {heroStats.map((s) => (
                <div className="tml-hero-stat" key={s.label}>
                  <span className="tml-hero-stat-icon"><i className={s.icon} aria-hidden="true" /></span>
                  <div><strong>{s.value}</strong><span>{s.label}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div></div>
      </section>

      <section className="section tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Tmall Global seller challenges we solve</h2><p className="lead">Tmall Global rewards brand presentation, complete Chinese content and reliable cross-border delivery. Most struggling sellers are held back by one of those before advertising is even relevant.</p>
        </div>
        <div className="tml-prob-grid">
          {problems.map((p) => (
            <article className="tml-prob-card" key={p.title}>
              <span className="tml-tile tml-tile-orange tml-tile-lg"><i className={p.icon} aria-hidden="true" /></span>
              <div><h3>{p.title}</h3><p>{p.body}</p></div>
            </article>
          ))}
        </div>
      </div></section>

      <section className="section section-soft tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Tmall Global services</h2><p className="lead">Eight services covering the whole flagship store. On Tmall Global, brand presentation, Chinese content and the delivery route gate everything else, so that is where the work starts.</p>
        </div>
        <div className="tml-services-grid">
          {services.map((s) => (
            <article className="tml-service-card" key={s.num}>
              <p className="tml-service-num">{s.num}</p>
              <CardHead icon={s.icon} title={s.title} href={s.href} /><p>{s.body}</p>
            </article>
          ))}
        </div>
        <p className="tml-closing">Selling cross-border into other Asian markets too? Most of our clients plan the region together. See <Link href="/platforms/">all platforms we support</Link>.</p>
      </div></section>

      <section className="section section-soft tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-globe" center>Operations</Pill>
          <h2>Marketplace account &amp; store management</h2><p className="lead">The weekly operational work. On Tmall Global, flagship store presentation, listing approval and cross-border fulfilment are the things that most often hold a store back.</p>
        </div>
        <ListCard lists={operationsLists} />
        <p className="tml-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Tmall Global.</p>
      </div></section>

      <section className="section tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
          <h2>Product listings &amp; catalog optimization</h2><p className="lead">Catalog work on Tmall Global is front-loaded, because nothing ranks until the Chinese content, attributes and detail pages are complete.</p>
        </div>
        <div className="tml-ops-grid">
          {catalogCards.map((c) => (
            <article className="tml-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>
          ))}
        </div>
        <p className="tml-closing">A listing that is live but incomplete in Chinese is only half launched. Completing attributes and detail pages is usually the fastest visibility available.</p>
      </div></section>

      <section className="section section-soft tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
          <h2>Tmall search & organic visibility</h2><p className="lead">Tmall search weighs relevance, content completeness, price competitiveness, delivery promise and store performance. Keywords alone address one of five.</p>
        </div>
        <ListCard lists={organicLists} />
        <p className="tml-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
      </div></section>

      <section className="section tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
          <h2>Tmall advertising & paid growth</h2><p className="lead">Advertising budget should breathe with the campaign calendar. A flat annual budget under-funds Singles' Day and 618 and over-funds the weeks that do not matter.</p>
        </div>
        <ListCard lists={paidLists} />
        <p className="tml-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
      </div></section>

      <section className="section section-soft tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-camera" center>Creative</Pill>
          <h2>Product content &amp; marketplace creative</h2><p className="lead">Chinese-first by default, and flagship-store led. Eight asset types below, in the order they usually matter.</p>
        </div>
        <div className="tml-tiles-grid">
          {creativeTiles.map((t) => (
            <div className="tml-tile-card" key={t.title}><Image src={t.img} alt={t.alt} width={1920} height={1280} /><h4>{t.title}</h4></div>
          ))}
        </div>
        <div className="tml-bullets-card"><div className="tml-bullets-grid">
          {creativeLists.map((items, i) => (<CheckList key={i} items={items} />))}
        </div></div>
        <p className="tml-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
      </div></section>

      <section className="section tml-page tml-navy"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
          <h2>Conversion &amp; marketplace performance optimization</h2><p className="lead">You do not control checkout, so optimization means everything upstream — and on Tmall Global the flagship store is where brand trust is won or lost.</p>
        </div>
        <div className="tml-journey" aria-label="Customer journey">
          {journeyLabels.map((label, i) => (
            <span key={label} className="tml-journey-item"><h4 className="tml-journey-chip">{label}</h4>
            {i < journeyLabels.length - 1 ? (<i className="fa-solid fa-arrow-right tml-journey-arrow" aria-hidden="true" />) : null}</span>
          ))}
        </div>
        <div className="tml-conv-grid">
          {conversionCards.map((c) => (
            <article className="tml-conv-card" key={c.title}><h3>{c.title}</h3>
              <ul className="check-list tml-check-navy">{c.items.map((item) => (<li key={item}>{item}</li>))}</ul>
            </article>
          ))}
        </div>
        <p className="tml-closing tml-closing-navy">Cross-border shoppers are buying authenticity as much as product. A flagship store that proves it converts better than a listing that merely claims it.</p>
      </div></section>

      <section className="section tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
          <h2>Marketplace operations &amp; seller performance</h2><p className="lead">The monitoring layer. On Tmall Global, store performance, fulfilment reliability and compliance affect placement and campaign access directly.</p>
        </div>
        <ListCard lists={healthLists} />
      </div></section>

      <section className="section tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
          <h2>Campaigns, promotions & shopping festivals</h2><p className="lead">China's retail peaks are concentrated around Singles' Day, 618 and category campaigns. Stock in bonded warehouses, pricing and Chinese creative have to be ready long before each window opens.</p>
        </div>
        <div className="tml-timeline" aria-label="Campaign timeline">
          {campaignTimeline.map((label, i) => (
            <span key={label} className="tml-timeline-item"><h4 className="tml-timeline-chip">{label}</h4>
            {i < campaignTimeline.length - 1 ? (<i className="fa-solid fa-arrow-right tml-timeline-arrow" aria-hidden="true" />) : null}</span>
          ))}
        </div>
        <div className="tml-ops-grid">
          {campaignCards.map((c) => (
            <article className="tml-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>
          ))}
        </div>
        <p className="tml-closing">A Singles' Day entered without bonded stock cover converts demand into slow delivery and cancellations. Planning the window as a whole is the work.</p>
      </div></section>

      <section className="section section-soft tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
          <h2>Our Tmall Global growth process</h2><p className="lead">Six steps. Brand setup, Chinese content and the fulfilment route sit at the front, because on Tmall Global nothing else can start until they are right.</p>
        </div>
        <div className="tml-steps-grid">
          {steps.map((s) => (
            <article className="tml-step-card" key={s.num}><p className="tml-step-num">{s.num}</p><h3>{s.title}</h3><p>{s.body}</p></article>
          ))}
        </div>
        <p className="tml-closing">Advertising a flagship store with incomplete Chinese content is the most common wasted spend on this platform. The store and listings come first.</p>
      </div></section>

      <section className="section tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
          <h2>Tmall Global services by business goal</h2><p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
        </div>
        <div className="tml-compare-head"><h4>Business goal</h4><h4>How we help</h4></div>
        {fitRows.map((r, i) => (
          <div className={`tml-compare-row${i % 2 === 1 ? " tml-compare-row-alt" : ""}`} key={r.goal}><h4>{r.goal}</h4><p>{r.fit}</p></div>
        ))}
      </div></section>

      <section className="section section-soft tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why choose us for Tmall Global</h2><p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
        </div>
        <div className="tml-why-grid">
          {whyUs.map((w, i) => (
            <article className="tml-why-card" key={w.title}><CardHead icon={w.icon} title={w.title} /><p>{whyUsBodies[i]}</p></article>
          ))}
        </div>
      </div></section>

      <section className="section tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
          <h2>Tmall Global results & case studies</h2><p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
        </div>
        <div className="tml-case-grid">
          {cases.map((c) => (
            <article className="tml-case-card" key={c.name}>
              <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
              <p className="tml-case-sub">{c.sub}</p>
              <Image className="tml-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
              <h4 className="tml-case-gallery">{c.gallery}</h4>
              <div><p className="tml-case-label">CHALLENGE</p><p>{c.challenge}</p></div>
              <div><p className="tml-case-label">SERVICES</p><p>{c.services}</p></div>
              <div><p className="tml-case-label">STRATEGY</p><p>{c.strategy}</p></div>
              <div><p className="tml-case-label">RESULT</p><p>{c.result}</p></div>
              <div className="tml-case-metrics">
                {c.metrics.map((m) => (<div className="tml-metric" key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>))}
              </div>
            </article>
          ))}
        </div>
        <div className="btn-row tml-case-btns">
          <Link className="btn" href="/case-studies/">Read the full case studies</Link>
          <Link className="btn btn-outline" href="/portfolio/">See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>

      <section className="section tml-page"><div className="container">
        <div className="tml-head">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Tmall Global FAQs</h2>
          <p className="lead">Eight questions that come up in most Tmall Global conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
        </div>
        <FaqAccordion faqs={faqs} rotateIcon />
      </div></section>

      <section className="section tml-page final-cta-blue tml-cta"><div className="container">
        <h2>Find out what your Tmall Global store is actually capable of</h2><p className="lead">Book a Tmall Global audit. We will review store health, catalog approval, Chinese listing quality, fulfilment economics, advertising and campaign history, and tell you which two things to fix first — whether or not you hire us.</p>
        <div className="btn-row tml-cta-btns">
          <Link className="btn btn-light" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tmall Global audit</Link>
          <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>
    </>
  );
}
