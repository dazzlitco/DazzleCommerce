import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Coupang Seller Management Agency | South Korea",
  description: "Coupang seller management for South Korea: Wing account operations, Rocket Growth fulfilment, Korean listings and content, Coupang advertising, promotions and cross-border seller support.",
  alternates: { canonical: "https://dazzlecommerce.com/coupang-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/coupang-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Coupang Seller Management Agency | South Korea",
    description: "Coupang seller management for South Korea: Wing account operations, Rocket Growth fulfilment, Korean listings and content, Coupang advertising, promotions and cross-border seller support.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coupang Seller Management Agency | South Korea",
    description: "Coupang seller management for South Korea: Wing account operations, Rocket Growth fulfilment, Korean listings and content, Coupang advertising, promotions and cross-border seller support.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can overseas sellers sell on Coupang?",
    "a": "Yes, through Coupang's cross-border seller route, subject to category and product requirements. The right setup depends on what you sell, where stock sits and how returns are handled, so we map the route for your category before any account work starts."
  },
  {
    "q": "Do listings really need Korean content?",
    "a": "Yes, and properly rather than machine-translated. Shoppers search, compare options and read reviews in Korean, and native Korean copy shows up in both search visibility and conversion. It is one of the clearest differentiators available on this platform."
  },
  {
    "q": "Should we use Rocket Growth fulfilment?",
    "a": "It depends on your margins, sell-through and how much the fast delivery promise is worth in your category. Rocket Growth usually wins on visibility and conversion; it does not always win on contribution once storage, handling and returns are counted. We model it rather than assume it."
  },
  {
    "q": "Why are our listings suppressed or not approved?",
    "a": "Usually a small number of repeated causes: missing required attributes or options, images that breach the guidelines, brand or category restrictions, or labelling requirements not met. We diagnose the pattern, fix the standard, then resubmit in batches."
  },
  {
    "q": "What does selling on Coupang cost?",
    "a": "Expect marketplace commission that varies by category, plus fulfilment, storage and returns costs if you use Rocket Growth, and advertising on top. We build a contribution model with the fees that apply to your category before launch, rather than quoting a single headline rate."
  },
  {
    "q": "How far ahead do seasonal peaks need planning?",
    "a": "Well ahead of the window. Stock on the fast delivery promise, promotion nomination, pricing and Korean creative all need to be set before peak traffic arrives, not adjusted during it."
  },
  {
    "q": "Can you manage Coupang alongside other Asian marketplaces?",
    "a": "Yes. The catalog, pricing and campaign calendars benefit from being planned together, with each platform's language, fulfilment and promotion mechanics respected."
  },
  {
    "q": "Who owns the Wing account?",
    "a": "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns, documentation — stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-rocket",
    "value": "Rocket",
    "label": "Growth fulfilment"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Korean",
    "label": "Native listing content"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Fast",
    "label": "Delivery promise"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Managed",
    "label": "Ads & promotions"
  }
];
const heroChecks = [
  "Korean listings written for how shoppers in South Korea actually search, not translated and hoped over",
  "Rocket Growth versus seller fulfilment modelled on fees, delivery promise and returns before you commit stock",
  "Cross-border seller route, import paperwork and local requirements mapped before launch, not discovered after"
];

type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "Korean content that reads as translated",
    "body": "English titles run through translation in a market where shoppers search, compare and review in Korean."
  },
  {
    "icon": "fa-solid fa-rocket",
    "title": "Rocket Growth decided on instinct",
    "body": "Fulfilment adopted or avoided without modelling storage, handling, returns and the delivery-badge effect."
  },
  {
    "icon": "fa-solid fa-file-circle-xmark",
    "title": "Listings stuck or suppressed",
    "body": "Products held back by missing attributes, image issues or category requirements nobody has worked through."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Cross-border route unclear",
    "body": "Overseas sellers unsure which seller route, entity and import setup their category actually requires."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock in the wrong place",
    "body": "Inventory committed to fulfilment without a sell-through view, so storage cost grows while bestsellers stock out."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Incomplete attributes",
    "body": "Options, specifications and required fields left blank, so products miss filtered browsing and comparison."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising without a margin view",
    "body": "Coupang ads running on revenue alone, with commission, fulfilment and returns outside the calculation."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price competition unmanaged",
    "body": "Competing offers and promotion pricing eroding margin with no rule for when to match and when to hold."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Reviews left unattended",
    "body": "Korean reviews and questions unanswered, quietly dragging conversion on otherwise strong listings."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as a fixed cost",
    "body": "Return reasons never read in Korean, so sizing, specification and expectation problems repeat every month."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Promotion windows missed",
    "body": "Seasonal and category promotion nominations left late, so peak traffic happens without your products in it."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person handling Coupang alongside other markets, so Wing notices and deadlines get seen too late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Coupang Account Management",
    "body": "Wing operations, store settings, fulfilment configuration and the weekly rhythm that keeps the store healthy.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Listing Management",
    "body": "Product registration, approval management, options, attributes and catalog hygiene in Korean."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Coupang SEO & Listing Optimization",
    "body": "Keyword and attribute research for Coupang search in Korean.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Coupang Advertising",
    "body": "Sponsored advertising structure, targeting and bids, paced around the Korean retail calendar.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Promotion Management",
    "body": "Seasonal, category and promotion nomination, pricing and post-campaign analysis."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "body": "Listing imagery to Coupang guidelines, Korean copy, detail-page graphics and storefront creative.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "body": "Listing effectiveness, delivery-promise presentation, review health and return reduction.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "body": "Performance analysis, contribution modelling and cross-border expansion planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in Korean",
      "Competitor listing and price-position analysis",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built to Coupang conventions in Korean",
      "Options and specifications completed in full",
      "Detail content that sets expectations and reduces returns",
      "Attributes completed to category requirement"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Product registration and approval workflow management",
      "Category placement and product taxonomy",
      "Options, variants and catalog structure",
      "Image compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Approval and suppression-cause tracking",
      "Search visibility by keyword and product",
      "Conversion rate by product and traffic source",
      "Continuous updates on a documented cycle"
    ]
  }
];
const operationsLists: string[][] = [
  [
    "Wing account management — users, settings and notifications",
    "Product registration, approval tracking and rejection resolution",
    "Pricing, promotions and competing-offer monitoring"
  ],
  [
    "Storefront and brand presentation where eligible",
    "Operational monitoring — sold-out, suppressed and restricted items",
    "Inventory coordination including Rocket Growth stock planning"
  ],
  [
    "Fulfilment management across Rocket Growth and seller-fulfilled routes",
    "Performance reporting on sales, ad spend, delivery and return rate",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];
const organicLists: string[][] = [
  [
    "Keyword research from Korean search behaviour",
    "Title optimization within limits and for mobile truncation",
    "Korean keyword coverage across titles, options and detail content"
  ],
  [
    "Attribute and option completeness, which feeds relevance and filtering",
    "Category and taxonomy placement",
    "Content quality — images, specifications and detail-page depth"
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
    "Keyword and product targeting in Korean",
    "Bid management by placement and competitive position"
  ],
  [
    "Budget pacing built around seasonal and category peaks",
    "Search-term analysis and negative keyword discipline, reviewed weekly",
    "Promotion-window budget scaling rather than flat annual spend"
  ],
  [
    "Deal and coupon interaction with advertising modelled together",
    "Rocket Growth availability checked before budget is scaled",
    "Advertising performance measured against contribution after all costs"
  ]
];
const healthLists: string[][] = [
  [
    "Seller performance metric monitoring against thresholds",
    "Catalog status — pending, suppressed, sold-out and restricted items",
    "Dispatch and fulfilment-centre handover performance"
  ],
  [
    "Cancellation and return rate tracking with cause analysis",
    "Inventory and availability monitoring, including peak-window stock cover",
    "Pricing and competing-offer monitoring"
  ],
  [
    "Brand, authenticity and category compliance maintenance",
    "Import, labelling and Korean regulatory awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/lazada-tile-main.webp",
    "alt": "Main product image creative for a Coupang listing",
    "title": "Main product image"
  },
  {
    "img": "/images/shopee-tile-spec.webp",
    "alt": "Specification graphics for a Coupang detail page",
    "title": "Specification graphics"
  },
  {
    "img": "/images/aliexpress-tile-lifestyle.webp",
    "alt": "Lifestyle imagery showing a product in use for Korean shoppers",
    "title": "Lifestyle images"
  },
  {
    "img": "/images/lazada-tile-live.webp",
    "alt": "Live and short-video content creative for marketplace selling",
    "title": "Live & short video"
  },
  {
    "img": "/images/aliexpress-tile-scale.webp",
    "alt": "Size and scale reference imagery for a product listing",
    "title": "Size & scale reference"
  },
  {
    "img": "/images/shopee-tile-campaign.webp",
    "alt": "Seasonal campaign creative for a marketplace promotion",
    "title": "Seasonal campaign creative"
  },
  {
    "img": "/images/lazada-tile-promo.webp",
    "alt": "Promotion banner creative for a marketplace storefront",
    "title": "Promotion banners"
  },
  {
    "img": "/images/alibaba-tile-video.webp",
    "alt": "Product video production for a marketplace listing",
    "title": "Product video"
  }
];
const creativeLists: string[][] = [
  [
    "Product imagery meeting Coupang size, background and text guidelines",
    "Specification graphics that answer the questions causing returns",
    "Korean-first graphics and copy rather than translated English layouts",
    "Lifestyle imagery establishing context and use case"
  ],
  [
    "Size and scale references, a leading cause of returns in apparel and homeware",
    "Seasonal and category campaign creative produced ahead of deadlines",
    "Storefront creative maintained across promotion windows",
    "Short product video where the category supports it"
  ]
];

const journeyLabels = [
  "Visibility",
  "Listing",
  "Order placed",
  "Delivered fast"
];

type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price competitiveness against competing offers",
      "Titles and attributes aligned to Korean buying intent",
      "Option and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Image sequence and thumbnail legibility",
      "Specification clarity and expectation setting",
      "Delivery promise and fulfilment badge presentation"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings, Korean reviews and store credibility signals",
      "Warranty, returns and authenticity assurances",
      "Brand presentation in a comparison-led market"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Availability kept in stock on the fast promise",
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
  "Peak window",
  "Post-campaign"
];
const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Retail Calendar",
    "items": [
      "Seasonal and gifting-period planning",
      "Category promotion nomination and deadlines",
      "Stock and cash-flow planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal and promotion nomination with modelled pricing",
      "Seller-funded discounts, coupons and bundle construction",
      "Price-competitiveness monitoring against competing offers"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Advertising budget scaling for peak windows",
      "Category and campaign placement where available",
      "Storefront and campaign asset refresh in Korean"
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
    "body": "Account health, catalog and approval status, Korean listing quality, search visibility, advertising, promotion history and return economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research in Korean, competitor and price-position analysis, plus a contribution model with commission, fulfilment and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around the Korean retail calendar, with named owners, target metrics and stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Clear approval and suppression issues, complete attributes and rebuild content in Korean before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Advertising structured and paced to the calendar, scaled into peak windows and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Seller metrics, returns and contribution monitored weekly, then scaling — more SKUs, Rocket Growth, or adjacent categories."
  }
];

const fitRows = [
  {
    "goal": "Launch on Coupang",
    "fit": "Account setup, cross-border route, catalog registration, fulfilment configuration and a launch plan."
  },
  {
    "goal": "Fix suppressed listings",
    "fit": "Catalog management — suppression-cause analysis, attribute completion and resubmission."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Coupang SEO — Korean keyword research, attribute completion and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus advertising plus promotion participation, in that order."
  },
  {
    "goal": "Win the peak windows",
    "fit": "Campaign management — seasonal nomination, pricing, stock and assets."
  },
  {
    "goal": "Reduce returns",
    "fit": "Conversion work — listing accuracy, expectation setting and Korean review analysis."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Advertising restructure — targeting, bids and calendar-aware budget pacing."
  },
  {
    "goal": "Enter South Korea from overseas",
    "fit": "Cross-border strategy — seller route, import setup and Korean content on one plan."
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
    "title": "Korean Content as Standard",
    "items": []
  },
  {
    "icon": "fa-solid fa-rocket",
    "title": "Rocket Growth Modelled, Not Assumed",
    "items": []
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Cross-Border Route Mapped First",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Retail Calendar Discipline",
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
  "Coupang behaves differently from Western marketplaces, and we work to how it actually approves, ranks and delivers.",
  "Korean-first copy and creative rather than translated English, because that is how shoppers search and compare.",
  "Fulfilment fees, storage, returns and the delivery-badge effect modelled before stock is committed.",
  "Seller route, entity and import requirements checked for your category before launch, not after.",
  "Seasonal and category promotion windows planned ahead rather than reactively.",
  "Search terms, competing-offer data and product-level conversion drive decisions rather than category folklore.",
  "Contribution after commission, fulfilment, advertising and returns — less flattering, more useful.",
  "Coupang alongside your other Asian marketplaces and your own store, on one catalog strategy."
];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};
const cases: CaseStudy[] = [
  {
    "name": "Aurelia Studio",
    "sub": "Coupang South Korea — beauty & personal care",
    "img": "/images/shopee-case-aurelia.webp",
    "alt": "Beauty product imagery for a Coupang case study",
    "gallery": "Aurelia Korean detail pages",
    "challenge": "Listings translated from English, with options and attributes incomplete, so products were hard to find and harder to compare.",
    "services": "Catalog management, Korean content and account management.",
    "strategy": "Rebuild titles, options and detail content in Korean around how shoppers search, then complete every attribute the category allows.",
    "result": "Listings became properly discoverable in Korean search and comparison, and conversion improved on the rebuilt range.",
    "metrics": [
      {
        "value": "Live",
        "label": "Korean catalog"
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
    "name": "Kitchenary",
    "sub": "Coupang South Korea — kitchenware",
    "img": "/images/lazada-case-kitchenary.webp",
    "alt": "Kitchenware product imagery for a Coupang case study",
    "gallery": "Kitchenary fulfilment setup",
    "challenge": "Seller-fulfilled delivery too slow to compete, with no model for whether Rocket Growth would pay on their margins.",
    "services": "Fulfilment strategy, operations and analytics.",
    "strategy": "Model Rocket Growth fees, storage and returns against the delivery-badge effect, then move the proven sellers first.",
    "result": "Fast-delivery badging on the core range, with stock committed only where sell-through justified it.",
    "metrics": [
      {
        "value": "Rocket",
        "label": "Core range"
      },
      {
        "value": "Faster",
        "label": "Delivery"
      },
      {
        "value": "Modelled",
        "label": "Fees & returns"
      }
    ]
  },
  {
    "name": "Nordvelt",
    "sub": "Coupang South Korea — home & living",
    "img": "/images/aliexpress-case-nordvelt.webp",
    "alt": "Home product imagery for a Coupang case study",
    "gallery": "Nordvelt promotion creative",
    "challenge": "Advertising running a flat budget all year, so seasonal peaks were under-funded and quiet weeks over-funded.",
    "services": "Advertising, campaign management and analytics.",
    "strategy": "Make the budget follow the Korean retail calendar and restructure campaigns by margin band.",
    "result": "Spend concentrated in the windows that convert, with efficiency improved on the same overall budget.",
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
    <div className="cpn-card-head">
      <span className="cpn-tile cpn-tile-blue"><i className={icon} aria-hidden="true" /></span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cpn-list-card"><div className="cpn-list-grid">
      {lists.map((items, i) => (<CheckList key={i} items={items} />))}
    </div></div>
  );
}

export default function CoupangSellerManagementPage() {
  return (
    <>
      <section className="hero cpn-page">
        <div className="container"><div className="hero-grid">
          <div>
            <Pill icon="fa-solid fa-store">Coupang Seller Management</Pill>
            <h1>Coupang Seller Management for South Korea</h1>
            <p className="lead">Wing account operations, catalog and Korean listing quality, Rocket Growth fulfilment, Coupang advertising and promotion planning — managed as one channel for Korean shoppers.</p>
            <ul className="check-list">{heroChecks.map((c) => (<li key={c}>{c}</li>))}</ul>
            <div className="btn-row cpn-hero-btns">
              <Link className="btn" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Coupang audit</Link>
              <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="cpn-hero-imgcol">
            <div className="hero-img"><Image src="/images/international-ecommerce-expansion-market-apac.webp" alt="Asia-Pacific marketplace growth imagery for Coupang seller management in South Korea" width={1920} height={1280} priority /></div>
            <div className="cpn-hero-stats">
              {heroStats.map((s) => (
                <div className="cpn-hero-stat" key={s.label}>
                  <span className="cpn-hero-stat-icon"><i className={s.icon} aria-hidden="true" /></span>
                  <div><strong>{s.value}</strong><span>{s.label}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div></div>
      </section>

      <section className="section cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Coupang seller challenges we solve</h2><p className="lead">Coupang rewards fast delivery, complete Korean content and reliable availability. Most struggling sellers are held back by one of those before advertising is even relevant.</p>
        </div>
        <div className="cpn-prob-grid">
          {problems.map((p) => (
            <article className="cpn-prob-card" key={p.title}>
              <span className="cpn-tile cpn-tile-orange cpn-tile-lg"><i className={p.icon} aria-hidden="true" /></span>
              <div><h3>{p.title}</h3><p>{p.body}</p></div>
            </article>
          ))}
        </div>
      </div></section>

      <section className="section section-soft cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Coupang services</h2><p className="lead">Eight services covering the whole store. On Coupang, Korean content quality and the delivery promise gate everything else, so that is where the work starts.</p>
        </div>
        <div className="cpn-services-grid">
          {services.map((s) => (
            <article className="cpn-service-card" key={s.num}>
              <p className="cpn-service-num">{s.num}</p>
              <CardHead icon={s.icon} title={s.title} href={s.href} /><p>{s.body}</p>
            </article>
          ))}
        </div>
        <p className="cpn-closing">Selling into other Asian marketplaces too? Most of our clients plan the region together. See <Link href="/platforms/">all platforms we support</Link>.</p>
      </div></section>

      <section className="section section-soft cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-globe" center>Operations</Pill>
          <h2>Marketplace account &amp; store management</h2><p className="lead">The weekly operational work. On Coupang, listing approval and fulfilment performance are the two things that most often hold a store back.</p>
        </div>
        <ListCard lists={operationsLists} />
        <p className="cpn-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Coupang.</p>
      </div></section>

      <section className="section cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
          <h2>Product listings &amp; catalog optimization</h2><p className="lead">Catalog work on Coupang is front-loaded, because nothing ranks until the Korean content, options and attributes are complete.</p>
        </div>
        <div className="cpn-ops-grid">
          {catalogCards.map((c) => (
            <article className="cpn-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>
          ))}
        </div>
        <p className="cpn-closing">A listing that is live but incomplete in Korean is only half launched. Completing options, attributes and detail content is usually the fastest visibility available.</p>
      </div></section>

      <section className="section section-soft cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
          <h2>Coupang search & organic visibility</h2><p className="lead">Coupang search weighs relevance, content completeness, price, delivery promise and seller performance. Keywords alone address one of five.</p>
        </div>
        <ListCard lists={organicLists} />
        <p className="cpn-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
      </div></section>

      <section className="section cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
          <h2>Coupang advertising & paid growth</h2><p className="lead">Advertising budget should follow the Korean retail calendar and your stock position. Spending into a sold-out or slow-delivery listing is money burned.</p>
        </div>
        <ListCard lists={paidLists} />
        <p className="cpn-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
      </div></section>

      <section className="section section-soft cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-camera" center>Creative</Pill>
          <h2>Product content &amp; marketplace creative</h2><p className="lead">Korean-first by default, and detail-page led. Eight asset types below, in the order they usually matter.</p>
        </div>
        <div className="cpn-tiles-grid">
          {creativeTiles.map((t) => (
            <div className="cpn-tile-card" key={t.title}><Image src={t.img} alt={t.alt} width={1920} height={1280} /><h4>{t.title}</h4></div>
          ))}
        </div>
        <div className="cpn-bullets-card"><div className="cpn-bullets-grid">
          {creativeLists.map((items, i) => (<CheckList key={i} items={items} />))}
        </div></div>
        <p className="cpn-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
      </div></section>

      <section className="section cpn-page cpn-navy"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
          <h2>Conversion &amp; marketplace performance optimization</h2><p className="lead">You do not control checkout, so optimization means everything upstream — and on Coupang the delivery promise is part of the product.</p>
        </div>
        <div className="cpn-journey" aria-label="Customer journey">
          {journeyLabels.map((label, i) => (
            <span key={label} className="cpn-journey-item"><h4 className="cpn-journey-chip">{label}</h4>
            {i < journeyLabels.length - 1 ? (<i className="fa-solid fa-arrow-right cpn-journey-arrow" aria-hidden="true" />) : null}</span>
          ))}
        </div>
        <div className="cpn-conv-grid">
          {conversionCards.map((c) => (
            <article className="cpn-conv-card" key={c.title}><h3>{c.title}</h3>
              <ul className="check-list cpn-check-navy">{c.items.map((item) => (<li key={item}>{item}</li>))}</ul>
            </article>
          ))}
        </div>
        <p className="cpn-closing cpn-closing-navy">In a market built on fast delivery, a slow or unreliable promise is a conversion problem before it is a logistics problem. It is fixable, and it is worth real money.</p>
      </div></section>

      <section className="section cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
          <h2>Marketplace operations &amp; seller performance</h2><p className="lead">The monitoring layer. On Coupang, fulfilment performance and seller metrics affect placement and programme access directly.</p>
        </div>
        <ListCard lists={healthLists} />
      </div></section>

      <section className="section cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
          <h2>Campaigns, promotions & seasonal peaks</h2><p className="lead">Korean retail peaks are concentrated around seasonal events, category promotions and gifting periods. Stock, pricing and creative have to be ready before each window opens.</p>
        </div>
        <div className="cpn-timeline" aria-label="Campaign timeline">
          {campaignTimeline.map((label, i) => (
            <span key={label} className="cpn-timeline-item"><h4 className="cpn-timeline-chip">{label}</h4>
            {i < campaignTimeline.length - 1 ? (<i className="fa-solid fa-arrow-right cpn-timeline-arrow" aria-hidden="true" />) : null}</span>
          ))}
        </div>
        <div className="cpn-ops-grid">
          {campaignCards.map((c) => (
            <article className="cpn-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>
          ))}
        </div>
        <p className="cpn-closing">A promotion entered without stock cover on the fast delivery promise converts demand into cancellations. Planning the window as a whole is the work.</p>
      </div></section>

      <section className="section section-soft cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
          <h2>Our Coupang growth process</h2><p className="lead">Six steps. Korean content and the fulfilment decision sit at the front, because on Coupang nothing else can start until both are right.</p>
        </div>
        <div className="cpn-steps-grid">
          {steps.map((s) => (
            <article className="cpn-step-card" key={s.num}><p className="cpn-step-num">{s.num}</p><h3>{s.title}</h3><p>{s.body}</p></article>
          ))}
        </div>
        <p className="cpn-closing">Advertising a catalog with incomplete Korean content is the most common wasted spend on this platform. The listings come first.</p>
      </div></section>

      <section className="section cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
          <h2>Coupang services by business goal</h2><p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
        </div>
        <div className="cpn-compare-head"><h4>Business goal</h4><h4>How we help</h4></div>
        {fitRows.map((r, i) => (
          <div className={`cpn-compare-row${i % 2 === 1 ? " cpn-compare-row-alt" : ""}`} key={r.goal}><h4>{r.goal}</h4><p>{r.fit}</p></div>
        ))}
      </div></section>

      <section className="section section-soft cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why choose us for Coupang</h2><p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
        </div>
        <div className="cpn-why-grid">
          {whyUs.map((w, i) => (
            <article className="cpn-why-card" key={w.title}><CardHead icon={w.icon} title={w.title} /><p>{whyUsBodies[i]}</p></article>
          ))}
        </div>
      </div></section>

      <section className="section cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
          <h2>Coupang results & case studies</h2><p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
        </div>
        <div className="cpn-case-grid">
          {cases.map((c) => (
            <article className="cpn-case-card" key={c.name}>
              <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
              <p className="cpn-case-sub">{c.sub}</p>
              <Image className="cpn-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
              <h4 className="cpn-case-gallery">{c.gallery}</h4>
              <div><p className="cpn-case-label">CHALLENGE</p><p>{c.challenge}</p></div>
              <div><p className="cpn-case-label">SERVICES</p><p>{c.services}</p></div>
              <div><p className="cpn-case-label">STRATEGY</p><p>{c.strategy}</p></div>
              <div><p className="cpn-case-label">RESULT</p><p>{c.result}</p></div>
              <div className="cpn-case-metrics">
                {c.metrics.map((m) => (<div className="cpn-metric" key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>))}
              </div>
            </article>
          ))}
        </div>
        <div className="btn-row cpn-case-btns">
          <Link className="btn" href="/case-studies/">Read the full case studies</Link>
          <Link className="btn btn-outline" href="/portfolio/">See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>

      <section className="section cpn-page"><div className="container">
        <div className="cpn-head">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Coupang FAQs</h2>
          <p className="lead">Eight questions that come up in most Coupang conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
        </div>
        <FaqAccordion faqs={faqs} rotateIcon />
      </div></section>

      <section className="section cpn-page final-cta-blue cpn-cta"><div className="container">
        <h2>Find out what your Coupang store is actually capable of</h2><p className="lead">Book a Coupang audit. We will review account health, catalog approval, Korean listing quality, fulfilment economics, advertising and promotion history, and tell you which two things to fix first — whether or not you hire us.</p>
        <div className="btn-row cpn-cta-btns">
          <Link className="btn btn-light" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Coupang audit</Link>
          <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>
    </>
  );
}
