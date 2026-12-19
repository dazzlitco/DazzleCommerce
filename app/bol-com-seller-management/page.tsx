import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "bol.com Seller Management Agency | Netherlands & Belgium",
  description:
    "bol.com seller management for the Netherlands and Belgium: partner account operations, Dutch product content, Logistics via bol, buy-block positioning, sponsored products and campaign planning.",
  alternates: { canonical: "https://dazzlecommerce.com/bol-com-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bol-com-seller-management/",
    siteName: "Dazzle Commerce",
    title: "bol.com Seller Management Agency | Netherlands & Belgium",
    description:
      "bol.com seller management for the Netherlands and Belgium: partner account operations, Dutch product content, Logistics via bol, buy-block positioning, sponsored products and campaign planning.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "bol.com Seller Management Agency | Netherlands & Belgium",
    description:
      "bol.com seller management for the Netherlands and Belgium: partner account operations, Dutch product content, Logistics via bol, buy-block positioning, sponsored products and campaign planning.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Do we need Dutch content, or is English enough?",
    a: "Dutch, properly rather than machine-translated. Shoppers on bol.com search, filter and compare in Dutch, and the difference between native Dutch copy and translated English shows up in both visibility and conversion. It is one of the clearest differentiators available on this platform.",
  },
  {
    q: "Should we use Logistics via bol?",
    a: "It depends on your margins, your existing logistics and how much the delivery promise is worth in your category. Logistics via bol usually strengthens the promise and buy-block competitiveness; it does not always win on contribution once fees and returns are counted. We model it per product group rather than assume it, and a split across fulfilment methods is often the answer.",
  },
  {
    q: "Why do we keep losing the buy block?",
    a: "Usually a combination rather than one cause: a rival offer priced keener, delivering faster, or carrying a stronger service record. We look at all three together, set repricing and promise rules, and monitor position so losses are caught the same week, not the same quarter.",
  },
  {
    q: "Can you sell into Belgium from the same account?",
    a: "Yes, bol.com serves both markets, but Belgium should not be treated as a copy of the Netherlands. Delivery expectations, language nuance and category demand differ, so we adapt content, promise and pricing rather than simply switching the market on.",
  },
  {
    q: "What do bol.com fees look like?",
    a: "Commission varies by category, and fulfilment, advertising and returns each add their own costs. Rather than quote a headline rate, we build the full contribution picture for your range \u2014 commission, logistics, advertising and returns included \u2014 before recommending price or fulfilment changes.",
  },
  {
    q: "How far ahead does Sinterklaas need planning?",
    a: "Well ahead. Dutch shoppers buy early for Sinterklaas, delivery cut-offs arrive sooner than international sellers expect, and stock, pricing, content and advertising budget all need to be set before the peak rather than adjusted during it.",
  },
  {
    q: "Can you manage bol.com alongside Amazon in Europe?",
    a: (
      <>
        Yes, and most sellers here run both. The catalog, pricing and campaign calendars benefit from being planned together, with the platform differences respected. See <Link href="/amazon-agency/">Amazon</Link> or{" "}
        <Link href="/platforms/">all platforms we support</Link>.
      </>
    ),
  },
  {
    q: "Who owns the partner account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything \u2014 listings, creative, campaigns, documentation \u2014 stays with you.",
  },
];

const heroStats = [
  {
    "icon": "fa-solid fa-flag",
    "value": "NL + BE",
    "label": "Markets covered"
  },
  {
    "icon": "fa-solid fa-warehouse",
    "value": "LvB",
    "label": "Logistics via bol"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Dutch",
    "label": "Native content"
  },
  {
    "icon": "fa-solid fa-cart-shopping",
    "value": "Buy block",
    "label": "Offer position"
  }
];

const heroChecks = [
  "Dutch listings written natively, not translated from English and hoped over",
  "Logistics via bol versus shipping yourself modelled on fees, promise and returns",
  "Buy-block position, price and delivery promise monitored rather than discovered late"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "English content in a Dutch store",
    "body": "Titles and descriptions translated word for word, in a market where shoppers search, filter and compare in Dutch."
  },
  {
    "icon": "fa-solid fa-cart-shopping",
    "title": "Buy block lost to a rival offer",
    "body": "Another seller on the same product page taking the order, with no repricing rule and no alert when it happens."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promise that cannot compete",
    "body": "Shipping yourself on a slow promise while competitors offer faster delivery through Logistics via bol."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Incomplete product data",
    "body": "Missing specifications and attributes, so products never surface in the filtered browsing where much of the traffic sits."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Duplicate or merged product pages",
    "body": "Listings attached to the wrong product page, or split across duplicates that dilute reviews and ranking."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns handled as an afterthought",
    "body": "Return reasons unread, so the same sizing, specification and expectation problems keep generating parcels back."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Sponsored products on autopilot",
    "body": "Campaigns left running at one budget through quiet weeks and peak events alike, with no margin logic behind them."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Service score drifting down",
    "body": "Late dispatch, slow answers and cancellations pulling down the service levels shoppers and the platform both watch."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing set without the fee picture",
    "body": "Commission, logistics and return costs sitting outside the pricing decision, so growth quietly loses money."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Belgium treated as an afterthought",
    "body": "The same Dutch content and delivery setup pointed at Belgium, where expectations, language nuance and delivery differ."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Campaign moments missed",
    "body": "Seasonal and promotional windows entered late, without the stock, pricing or content ready to take part properly."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person handling bol.com alongside another job, so buy-block losses and data errors get noticed weeks late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "bol.com Account Management",
    "href": "/ecommerce-management/",
    "body": "Partner account operations, offer and fulfilment settings, and the weekly rhythm that keeps the store healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Listing Management",
    "body": "Product data, attributes, variants and catalog hygiene, kept complete as the range changes."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "bol.com SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword and attribute research for how shoppers on this platform actually search and filter."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "bol.com Sponsored Products",
    "href": "/ecommerce-ppc/",
    "body": "Sponsored product campaigns structured by margin and intent, paced around the Dutch retail calendar."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Promotion Management",
    "body": "Seasonal promotions, deal participation and campaign planning for Dutch and Belgian peak moments."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Listing imagery to bol.com guidelines, native Dutch copy and campaign creative."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Buy-block position, offer presentation, delivery promise and return-rate reduction."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Performance analysis, contribution modelling and expansion planning across markets and categories."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in Dutch, for both markets",
      "Competitor offer and price-position analysis",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built to bol.com conventions in native Dutch",
      "Specifications and highlights completed in full",
      "Descriptions that answer questions before they become returns",
      "Attributes completed to category requirement"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Product creation and matching to existing product pages",
      "Category placement and product taxonomy",
      "Variants, bundles and catalog structure",
      "Image compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Data-quality and completeness tracking",
      "Search visibility by keyword and product",
      "Conversion rate by product and traffic source",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner account management — users, settings and notifications",
    "Offer management — price, stock and delivery promise per product",
    "Buy-block position monitoring across competing offers"
  ],
  [
    "Product data maintenance and error resolution",
    "Operational monitoring — offline, blocked and incomplete listings",
    "Inventory coordination, including inbound planning for Logistics via bol"
  ],
  [
    "Fulfilment management across Logistics via bol and own shipping",
    "Performance reporting on sales, ad spend, service score and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Dutch search behaviour, not translated English terms",
    "Title optimization within platform conventions and mobile truncation",
    "Search terms shoppers actually use, including colloquial Dutch variants"
  ],
  [
    "Attribute completeness, which feeds relevance and filtered browsing",
    "Category and taxonomy placement",
    "Content quality — images, specifications and description depth"
  ],
  [
    "Price position and delivery-promise effects on placement",
    "Competitor visibility tracking by keyword and category",
    "Ongoing optimization cycles rather than a one-off listing rewrite"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored product campaign structure by product, margin and intent",
    "Keyword and product targeting in Dutch",
    "Bid management by placement and competitive position"
  ],
  [
    "Budget pacing built around seasonal peaks and promotional moments",
    "Search-term analysis and negative keyword discipline, reviewed weekly",
    "Campaign-window budget scaling rather than flat annual spend"
  ],
  [
    "Promotion and deal interaction with advertising modelled together",
    "Budget split between the Netherlands and Belgium where both are active",
    "Advertising performance measured against contribution after all costs"
  ]
];

const healthLists: string[][] = [
  [
    "Service score and performance metric monitoring against thresholds",
    "Catalog status — offline, blocked and incomplete listings",
    "Dispatch and delivery performance, own shipping and Logistics via bol"
  ],
  [
    "Cancellation and return rate tracking with cause analysis",
    "Inventory and availability monitoring, including peak stock cover",
    "Pricing and buy-block monitoring across competing offers"
  ],
  [
    "Brand, authenticity and category compliance maintenance",
    "VAT and invoicing awareness for Dutch and Belgian sales",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/daraz-tile-main.webp",
    "alt": "Product photography prepared for a main listing image",
    "title": "Main product image"
  },
  {
    "img": "/images/daraz-tile-spec.webp",
    "alt": "Specification graphic prepared for a product page",
    "title": "Specification graphics"
  },
  {
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Lifestyle photography showing a product in use",
    "title": "Lifestyle images"
  },
  {
    "img": "/images/daraz-tile-scale.webp",
    "alt": "Size and scale reference image for a product listing",
    "title": "Size & scale reference"
  },
  {
    "img": "/images/lazada-tile-variation.webp",
    "alt": "Product variation image showing available options",
    "title": "Variant & colour options"
  },
  {
    "img": "/images/daraz-tile-lifestyle.webp",
    "alt": "In-context product photography for a marketplace listing",
    "title": "In-context photography"
  },
  {
    "img": "/images/daraz-tile-banner.webp",
    "alt": "Campaign banner creative for a marketplace promotion",
    "title": "Campaign banners"
  },
  {
    "img": "/images/daraz-tile-video.webp",
    "alt": "Product video production for a marketplace listing",
    "title": "Product video"
  }
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting bol.com size, background and quality guidelines",
    "Specification graphics that answer the questions causing returns",
    "Native Dutch graphics and copy rather than translated English layouts",
    "Lifestyle imagery establishing context, scale and use case"
  ],
  [
    "Size and scale references, a leading cause of returns in home and apparel",
    "Seasonal campaign creative produced ahead of promotional deadlines",
    "Brand and shop presentation maintained across peak windows",
    "Short product video where the category supports it"
  ]
];

const journeyLabels = [
  "Search & filter",
  "Product page",
  "Buy block won",
  "Parcel kept"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Buy-block position and price competitiveness",
      "Titles and attributes aligned to Dutch buying intent",
      "Variant and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Image sequence and thumbnail legibility",
      "Specification clarity and expectation setting",
      "Delivery promise presentation"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Seller ratings, reviews and service score signals",
      "Returns and warranty assurances stated clearly",
      "Brand presentation on a shared product page"
    ]
  },
  {
    "title": "Keeping the Sale",
    "items": [
      "Listing accuracy to reduce avoidable returns",
      "Return-reason analysis fed back into content",
      "Packaging and delivery experience quality"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Content ready",
  "Traffic push",
  "Peak window",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Retail Calendar",
    "items": [
      "Sinterklaas and December holiday planning, including delivery cut-offs",
      "Seasonal category moments and platform promotion windows",
      "Stock and cash-flow planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal and promotion participation with modelled pricing",
      "Seller-funded discounts and bundle construction",
      "Price-competitiveness monitoring against the buy block"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Sponsored product budget scaling for peak windows",
      "Campaign and category placement where available",
      "Content and banner refresh in native Dutch"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution analysis after discount, commission, logistics and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next campaign cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account health, product data quality, buy-block position, search visibility, advertising, service score and return economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Dutch keyword research, competitor and price-position analysis, plus a contribution model with commission, logistics and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around the Dutch retail calendar, with named owners, target metrics and a fulfilment decision per product group."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Complete the product data, rebuild content in native Dutch and fix the delivery promise before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Sponsored products structured by margin and paced to the calendar, scaled into peak windows and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Service score, returns and contribution monitored weekly, then scaling — more range, Logistics via bol, or Belgium done properly."
  }
];

const fitRows = [
  {
    "goal": "Launch on bol.com",
    "fit": "Partner account setup, product data build, fulfilment configuration and a launch plan."
  },
  {
    "goal": "Win back the buy block",
    "fit": "Offer management — price, delivery promise and service performance worked together."
  },
  {
    "goal": "Improve product visibility",
    "fit": "bol.com SEO — Dutch keyword research, attribute completion and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus sponsored products plus campaign participation, in that order."
  },
  {
    "goal": "Win the peak windows",
    "fit": "Campaign management — Sinterklaas and seasonal planning, pricing, stock and content."
  },
  {
    "goal": "Reduce returns",
    "fit": "Conversion work — listing accuracy, expectation setting and return-reason analysis."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Sponsored products restructure — targeting, bids and calendar-aware budget pacing."
  },
  {
    "goal": "Expand into Belgium",
    "fit": "Belgian market setup on one catalog plan, with delivery and content adapted rather than copied."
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
    "title": "Native Dutch Content",
    "items": []
  },
  {
    "icon": "fa-solid fa-cart-shopping",
    "title": "We Work the Buy Block",
    "items": []
  },
  {
    "icon": "fa-solid fa-warehouse",
    "title": "Fulfilment Modelled, Not Assumed",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Dutch Calendar Discipline",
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
  "bol.com behaves differently from global marketplaces, and we work to how it actually ranks, compares offers and sells.",
  "Dutch-first copy and creative rather than translated English, because that is how shoppers here search and compare.",
  "Price, delivery promise and service score managed together, because that combination decides who gets the order.",
  "Logistics via bol versus own shipping decided per product group on fees, promise and returns — not on habit.",
  "Sinterklaas, the December holidays and seasonal moments planned well ahead rather than reactively.",
  "Search terms, buy-block data and product-level conversion drive decisions rather than category folklore.",
  "Contribution after commission, logistics, advertising and returns — less flattering, more useful.",
  "bol.com alongside Amazon, your own store and other European marketplaces, on one catalog strategy."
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
    "name": "Dutch homeware brand",
    "sub": "bol.com NL — home & kitchen",
    "img": "/images/daraz-case-kitchenary.webp",
    "alt": "Kitchenware products prepared for marketplace listing photography",
    "gallery": "Homeware listing imagery",
    "challenge": "A wide range with thin Dutch product data, invisible in filtered browsing and losing the buy block on its best sellers.",
    "services": "Catalog management, account management and content.",
    "strategy": "Complete attributes category by category, rebuild titles and specifications in native Dutch, then work price and delivery promise on the products that matter most.",
    "result": "Products surfacing in filtered browsing again, buy-block position recovered on the core range, and a catalog the team can actually maintain.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Visibility"
      },
      {
        "value": "Recovered",
        "label": "Buy block"
      },
      {
        "value": "Complete",
        "label": "Product data"
      }
    ]
  },
  {
    "name": "Consumer electronics seller",
    "sub": "bol.com NL & BE — electronics",
    "img": "/images/shopee-case-nutriblend.webp",
    "alt": "Consumer products prepared for a marketplace storefront",
    "gallery": "Electronics offer management",
    "challenge": "Shipping everything themselves on a slow promise while rival offers on the same product pages delivered faster.",
    "services": "Fulfilment strategy, operations and conversion optimization.",
    "strategy": "Model Logistics via bol against own shipping per product group, move the fast-moving lines across, and keep the rest in-house where the maths said so.",
    "result": "A delivery promise that competes on the core range, steadier service performance, and fulfilment costs understood product by product.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Delivery promise"
      },
      {
        "value": "Steadier",
        "label": "Service score"
      },
      {
        "value": "Modelled",
        "label": "Fulfilment costs"
      }
    ]
  },
  {
    "name": "Beauty & personal care brand",
    "sub": "bol.com NL — beauty",
    "img": "/images/lazada-case-aurelia.webp",
    "alt": "Beauty products styled for marketplace campaign creative",
    "gallery": "Beauty campaign creative",
    "challenge": "Sponsored products running one flat budget all year, so seasonal peaks were under-funded and quiet weeks over-funded.",
    "services": "Sponsored advertising, campaign management and analytics.",
    "strategy": "Make the budget follow the Dutch retail calendar and restructure campaigns by margin band, with Dutch search terms cleaned up weekly.",
    "result": "Advertising spend concentrated where demand actually is, cleaner search-term coverage, and reporting tied to contribution rather than clicks.",
    "metrics": [
      {
        "value": "Focused",
        "label": "Ad spend"
      },
      {
        "value": "Cleaner",
        "label": "Search terms"
      },
      {
        "value": "Clearer",
        "label": "Contribution"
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
    <div className="bol-card-head">
      <span className="bol-tile bol-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bol-list-card">
      <div className="bol-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BolComSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bol-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">bol.com Seller Management</Pill>
              <h1>bol.com Seller Management for the Netherlands and Belgium</h1>
              <p className="lead">Partner account operations, Dutch product content, Logistics via bol, buy-block positioning, sponsored products and campaign planning — managed as one channel across both markets.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bol-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a 
                  bol.com audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bol-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-market-europe.webp"
                  alt="Amsterdam canal houses with parcel deliveries stacked outside a shop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bol-hero-stats">
                {heroStats.map((s) => (
                  <div className="bol-hero-stat" key={s.label}>
                    <span className="bol-hero-stat-icon">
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
      <section className="section bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>bol.com seller challenges we solve</h2>
            <p className="lead">bol.com rewards complete Dutch product data, a sharp delivery promise and reliable service. Most struggling partners are losing on one of those three before advertising is even relevant.</p>
          </div>
          <div className="bol-prob-grid">
            {problems.map((pr) => (
              <article className="bol-prob-card" key={pr.title}>
                <span className="bol-tile bol-tile-orange bol-tile-lg">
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
      <section className="section section-soft bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our bol.com services</h2>
            <p className="lead">Eight services covering the whole partner account. On bol.com, product data quality and the delivery promise gate everything else, so that is where the work starts.</p>
          </div>
          <div className="bol-services-grid">
            {services.map((s) => (
              <article className="bol-service-card" key={s.num}>
                <p className="bol-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="bol-closing">
            Selling on Amazon in Europe too? Most of our clients do. See <Link href="/amazon-agency/">Amazon</Link> or 
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. On bol.com, offer quality, delivery performance and service levels are what most often hold a partner back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bol-closing">
            Same operating model as our 
            <Link href="/ecommerce-management/">eCommerce management</Link> 
            service, applied to your bol.com partner account.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Product data does more work on bol.com than on most platforms: it drives search, filtering, the product page and the comparison shoppers make before ordering.</p>
          </div>
          <div className="bol-ops-grid">
            {catalogCards.map((card) => (
              <article className="bol-ops-card" key={card.title}>
                <CardHead icon={card.icon} title={card.title} />
                <CheckList items={card.items} />
              </article>
            ))}
          </div>
          <p className="bol-closing">On most bol.com accounts we audit, a meaningful share of the range is invisible in filtered browsing simply because attributes are incomplete. Completing them is usually the cheapest traffic available.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>bol.com search & organic visibility</h2>
            <p className="lead">bol.com search weighs relevance, product data completeness, price, delivery promise and seller performance. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bol-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the 
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>bol.com advertising & paid growth</h2>
            <p className="lead">Sponsored budget should follow the Dutch retail calendar and your margin, not sit flat all year. Paid visibility on a weak product page is money spent introducing shoppers to a listing that will not convert.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bol-closing">
            Our wider paid media methodology sits on the 
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Dutch by default, and built to answer the questions that otherwise become returns. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="bol-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bol-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bol-bullets-card">
            <div className="bol-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bol-closing">
            Full creative process and portfolio on our 
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link> 
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bol-page bol-navy">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — the offer, the promise and the product page a shopper compares against every rival on it.</p>
          </div>
          <div className="bol-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bol-journey-item">
                <h4 className="bol-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right bol-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bol-conv-grid">
            {conversionCards.map((card) => (
              <article className="bol-conv-card" key={card.title}>
                <h3>{card.title}</h3>
                <ul className="check-list bol-check-navy">
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bol-closing bol-closing-navy">On bol.com the sale is not finished when the order lands; it is finished when the parcel is kept. Return reasons are listing feedback, and we treat them that way.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. On bol.com, service performance and delivery reliability affect visibility and buy-block competitiveness directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions & Dutch retail peaks</h2>
            <p className="lead">Dutch retail has its own rhythm — Sinterklaas, the December holidays, seasonal category moments and platform promotions. The planning has to start well before each one.</p>
          </div>
          <div className="bol-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bol-timeline-item">
                <h4 className="bol-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right bol-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bol-ops-grid">
            {campaignCards.map((card) => (
              <article className="bol-ops-card" key={card.title}>
                <CardHead icon={card.icon} title={card.title} />
                <CheckList items={card.items} />
              </article>
            ))}
          </div>
          <p className="bol-closing">Sinterklaas is not a generic December peak; Dutch shoppers buy early and delivery promises tighten fast. Planning it like a normal sale is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our bol.com growth process</h2>
            <p className="lead">Six steps. Product data and the delivery promise sit at the front, because on bol.com nothing else performs until those two are right.</p>
          </div>
          <div className="bol-steps-grid">
            {steps.map((s) => (
              <article className="bol-step-card" key={s.num}>
                <p className="bol-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="bol-closing">Advertising a catalog with incomplete Dutch product data is the most common wasted spend on this platform. The data comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>bol.com services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need
              two of these, not eight.
            </p>
          </div>
          <div className="bol-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`bol-compare-row${i % 2 === 1 ? " bol-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for bol.com</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="bol-why-grid">
            {whyUs.map((w, i) => (
              <article className="bol-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>bol.com results & case studies</h2>
            <p className="lead">Three partner accounts with the baseline, the work and the outcome, described without invented precision. Full write-ups on the case studies page.</p>
          </div>
          <div className="bol-case-grid">
            {cases.map((cs) => (
              <article className="bol-case-card" key={cs.name}>
                <h3>
                  {cs.href ? <Link href={cs.href}>{cs.name}</Link> : cs.name}
                </h3>
                <p className="bol-case-sub">{cs.sub}</p>
                <Image
                  className="bol-case-img"
                  src={cs.img}
                  alt={cs.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="bol-case-gallery">{cs.gallery}</h4>
                <div>
                  <p className="bol-case-label">CHALLENGE</p>
                  <p>{cs.challenge}</p>
                </div>
                <div>
                  <p className="bol-case-label">SERVICES</p>
                  <p>{cs.services}</p>
                </div>
                <div>
                  <p className="bol-case-label">STRATEGY</p>
                  <p>{cs.strategy}</p>
                </div>
                <div>
                  <p className="bol-case-label">RESULT</p>
                  <p>{cs.result}</p>
                </div>
                <div className="bol-case-metrics">
                  {cs.metrics.map((m) => (
                    <div className="bol-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bol-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio 
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section bol-page">
        <div className="container">
          <div className="bol-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>bol.com FAQs</h2>
            <p className="lead">
              Eight questions that come up in most bol.com conversations. More on 
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bol-page final-cta-blue bol-cta">
        <div className="container">
          <h2>Find out what your bol.com store is actually capable of</h2>
          <p className="lead">Book a bol.com audit. We will review account health, Dutch product data, buy-block position, fulfilment, advertising and return economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bol-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a 
              bol.com audit
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See pricing and packages 
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
