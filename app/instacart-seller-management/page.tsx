import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Instacart Seller Management Agency | Grocery Brand Growth",
  description: "Instacart seller management for grocery retailers and CPG brands: retailer and brand onboarding support, catalog and product content, Instacart Ads, promotions and retail media operations.",
  alternates: { canonical: "https://dazzlecommerce.com/instacart-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/instacart-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Instacart Seller Management Agency | Grocery Brand Growth",
    description: "Instacart seller management for grocery retailers and CPG brands: retailer and brand onboarding support, catalog and product content, Instacart Ads, promotions and retail media operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instacart Seller Management Agency | Grocery Brand Growth",
    description: "Instacart seller management for grocery retailers and CPG brands: retailer and brand onboarding support, catalog and product content, Instacart Ads, promotions and retail media operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone open an Instacart seller account?",
    "a": "No. Instacart is not an open marketplace: shoppers buy from retailer partners, and brands participate through retailer assortment and Instacart brand programmes such as advertising and brand pages. Access depends on retailer relationships and category fit. We prepare catalog, content and operational readiness — but we cannot guarantee placement, and anyone who does is misrepresenting the model."
  },
  {
    "q": "How do Instacart fees and margins work?",
    "a": "There is generally no single marketplace referral rate, because economics run through retailer wholesale and trade terms, promotional funding and Instacart advertising. Exact terms are commercial and vary by retailer, so we model contribution per SKU with your actual terms rather than quoting a headline rate."
  },
  {
    "q": "Why are our products not selling on Instacart?",
    "a": "Usually catalog and availability: product data that does not match the shelf, unreadable imagery, missing search attributes, or items pickers cannot find. Shoppers decide in seconds, so clarity and in-stock accuracy gate everything else."
  },
  {
    "q": "What are replacements and why do they matter?",
    "a": "When a picker cannot find an item, the shopper is offered a replacement or refund. High replacement rates signal catalog or availability problems, lose the sale, and can affect visibility. We track them by SKU and retailer and fix causes at data level."
  },
  {
    "q": "Does Instacart run advertising for brands?",
    "a": "Yes, Instacart Ads offers sponsored product and display placements to brand partners, alongside coupons and promotions. We structure spend by SKU margin and repeat potential, and measure it against contribution and repeat baskets — not first-order return alone."
  },
  {
    "q": "How important are reviews on Instacart?",
    "a": "Ratings influence conversion and placement, especially for new or premium products. We monitor review themes, address recurring quality complaints at content and operations level, and keep product data accurate so expectations match delivery."
  },
  {
    "q": "Who owns the Instacart presence?",
    "a": "You do, always. Retailer relationships, catalog content, brand pages and performance history sit with your brand. We work as your operating partner with the access you grant, and if the relationship ends everything — content, creative, campaign history and documentation — stays with you."
  },
  {
    "q": "Can you manage Instacart alongside other grocery channels?",
    "a": "Yes, and most CPG brands need channel harmony: pricing, promotions and content planned together across Instacart, retailer media and DTC so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "value": "+33%",
    "label": "Basket revenue"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.8",
    "label": "Product rating held"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "3.5x",
    "label": "Ads return"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "97%",
    "label": "In-stock rate"
  }
];

const heroChecks = [
  "Honest model first: Instacart onboarding is retailer- and brand-led — there is no self-serve marketplace account or guaranteed placement",
  "Catalog accuracy and in-stock rate treated as the ranking inputs they are, store by store",
  "Advertising judged on incremental sales and repeat baskets, not first-order clicks"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Assuming open signup",
    "body": "Planning an Instacart launch like Amazon, then discovering onboarding runs through retailers and brand programmes."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalog data mismatched",
    "body": "Product names, sizes and images that do not match what is actually on the retailer’s shelf."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Availability gaps",
    "body": "Items shown in stock that pickers cannot find, driving replacements, refunds and lost baskets."
  },
  {
    "icon": "fa-solid fa-image",
    "title": "Unshoppable product imagery",
    "body": "Tiny pack shots with unreadable labels, losing the comparison at phone-screen size."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in search",
    "body": "Titles and attributes missing the terms shoppers actually type for groceries."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotions unplanned",
    "body": "Coupon and sale moments missed because funding and retailer alignment were not prepared."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Ads on first-order return",
    "body": "Killing campaigns that look average on order one and excellent once repeat baskets land."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Reviews unmanaged",
    "body": "Ratings drifting and recurring quality complaints never fed back into content or operations."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Retailer variation ignored",
    "body": "One national plan applied to retailers with different assortments, prices and shoppers."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal peaks missed",
    "body": "Holiday, game-day and summer moments arriving with no content, stock or media prepared."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No repeat-basket view",
    "body": "Reporting first orders with no cohort view of repeat purchase or household penetration."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person handling Instacart alongside everything else, so catalog and retailer deadlines slip."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Instacart Account Management",
    "href": "/ecommerce-management/",
    "body": "Retailer and brand operations, catalog settings and the weekly rhythm with Instacart and retail partners."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Product Content Management",
    "body": "Product pages with clear names, sizes, nutrition and imagery shoppers trust at speed."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Instacart SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword and attribute research for how shoppers search groceries on Instacart."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Instacart Ads Management",
    "href": "/ecommerce-ppc/",
    "body": "Sponsored product and display placements structured by margin and repeat potential."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Promotion & Coupon Management",
    "body": "Offers, coupons and seasonal moments planned with retailer alignment and stock cover."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Pack imagery, benefit graphics, brand pages and campaign assets."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Content, pricing, reviews and bundle cues that lift basket size and repeat rate."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "SKU contribution, repeat cohorts and retailer-level planning across grocery channels."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from shopper search behaviour",
      "Competitor content, price and review analysis",
      "Retailer assortment and attribute mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and size clear",
      "Nutrition, ingredients and allergen detail in full",
      "Attributes completed for filtering and search",
      "Copy written for shoppers deciding in seconds"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Structure",
    "items": [
      "Product setup and variation structure by retailer",
      "Category placement and attribute completeness",
      "Image compliance with Instacart guidelines",
      "New SKU launch readiness with retail partners"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Content quality and conversion tracking by SKU",
      "Search visibility by keyword and retailer",
      "Review themes fed back into page content",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — retailer relationships, settings and deadlines",
    "Catalog publication, content monitoring and issue resolution",
    "Pricing and promotion monitoring across retail partners"
  ],
  [
    "Brand page and presence management where eligible",
    "Operational monitoring — availability, replacements and fill rate",
    "Inventory coordination including promotion stock planning"
  ],
  [
    "Coupon and offer programme monitoring",
    "Performance reporting on sales, ads, ratings and repeat rate",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from shopper search behaviour",
    "Title optimization with brand and size up front",
    "Attribute completeness, which feeds relevance and filtering"
  ],
  [
    "Category placement and browse structure by retailer",
    "Content quality — imagery, nutrition, description depth",
    "Ratings and review volume as visibility inputs"
  ],
  [
    "Price position and promotion effects on placement",
    "Availability and replacement rate as ranking factors",
    "Competitor visibility tracking by keyword and retailer"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored product structure by SKU, margin and intent",
    "Targeting aligned to category, occasion and retailer",
    "Budget management by placement and competitive position"
  ],
  [
    "Budget pacing built around holidays and seasonal peaks",
    "Search-term and placement analysis reviewed weekly",
    "New SKU launch support separated from evergreen spend"
  ],
  [
    "Coupon and promotion interaction modelled together",
    "Channel-level budget split across Instacart and other retail media",
    "Advertising measured against contribution and repeat baskets"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and quality complaint monitoring",
    "Catalog status — mismatched, incomplete or suppressed items",
    "Availability, replacement and refund rate performance"
  ],
  [
    "Return and complaint tracking with cause analysis",
    "Inventory and promotion stock-cover monitoring",
    "Pricing and promotion monitoring across retailers"
  ],
  [
    "Label, claim and compliance maintenance",
    "Retailer and programme deadline awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-food.webp",
    "alt": "Rows of kraft coffee bags on a market table",
    "title": "Main pack image"
  },
  {
    "img": "/images/can-ind-food.webp",
    "alt": "Pastel pouches arranged in neat rows",
    "title": "Flavour variants"
  },
  {
    "img": "/images/dub-ind-food.webp",
    "alt": "Kraft pouches with colourful labels in rows",
    "title": "Size variants"
  },
  {
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Pantry shelves with jars and packaged goods",
    "title": "Pantry staples range"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "In-use kitchen shot"
  },
  {
    "img": "/images/ecommerce-creative-content-kitchenary.webp",
    "alt": "Black pans and pots on a marble surface",
    "title": "Household range"
  },
  {
    "img": "/images/jumia-case-kanto.webp",
    "alt": "Black pans and stacked pots on marble",
    "title": "Cookware variants"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Toiletries and skincare arranged as a flat lay",
    "title": "Personal care range"
  }
];

const creativeLists: string[][] = [
  [
    "Pack imagery meeting Instacart size and background guidelines",
    "Benefit and nutrition graphics that answer comparison questions",
    "Size and multipack visuals that prevent wrong-item orders",
    "Lifestyle imagery in real kitchen and home contexts"
  ],
  [
    "Label legibility checked at thumbnail size",
    "Seasonal campaign creative produced ahead of deadlines",
    "Brand page creative maintained across peak windows",
    "Short product video where the category supports it"
  ]
];

const journeyLabels = [
  "Visibility",
  "Product page",
  "First basket",
  "Repeat basket"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price competitiveness within each retailer",
      "Titles and attributes aligned to shopper intent",
      "Size and multipack presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Image sequence and thumbnail legibility",
      "Nutrition and ingredient clarity",
      "Coupon and offer framing"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings, reviews and accurate product data",
      "Brand page and story presentation",
      "Quality and sourcing assurances where true"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Repeat-purchase cues and replenishment timing",
      "Basket-building bundles and cross-sell",
      "Replacement causes fixed at catalog level"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Peak moment",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Grocery Calendar",
    "items": [
      "Holiday and seasonal moments planned ahead",
      "Retailer promotion participation aligned early",
      "Stock and funding planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Coupon and discount construction with modelled margin",
      "Basket-threshold offer design",
      "Price monitoring across retailers during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Advertising budget scaling for peak windows",
      "Brand page and campaign asset refresh",
      "New SKU launch support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution after discount, ads and refunds",
      "Repeat-basket quality from event shoppers",
      "Learnings fed into the next seasonal cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding status or readiness, catalog accuracy, search visibility, reviews, advertising, availability and replacements. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Shopper keyword research, competitor and price-position analysis by retailer, plus a contribution model with trade funding in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the grocery calendar and your replenishment cycles, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalog data, imagery and availability before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Instacart Ads structured and paced to seasons, scaled into peaks and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, availability and repeat cohorts monitored weekly, then scaling — more SKUs, new retailers, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get onboarded properly",
    "fit": "Onboarding readiness — retailer alignment, catalog data and brand programme preparation."
  },
  {
    "goal": "Fix underperforming pages",
    "fit": "Content management — imagery, nutrition, attributes and titles."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Instacart SEO — shopper keyword research and catalog quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Content optimization plus advertising plus promotions, in that order."
  },
  {
    "goal": "Grow repeat baskets",
    "fit": "Replenishment cues, bundles and repeat-cohort analysis."
  },
  {
    "goal": "Reduce replacements & refunds",
    "fit": "Catalog accuracy and availability operations by retailer."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Advertising restructure — targeting, budgets and season-aware pacing."
  },
  {
    "goal": "Expand across grocery retail",
    "fit": "Multi-channel strategy across Instacart, retailer media and DTC on one pricing plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Grocery-Category Focus",
    "body": "Instacart shoppers decide in seconds, and we build pages that answer at that speed."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Onboarding",
    "body": "Retailer-led access cannot be guaranteed, and we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Availability as the Engine",
    "body": "In-stock accuracy modelled and optimised as the main event, not a reporting footnote."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Reviews and quality complaints monitored weekly, because trust gates repeat baskets."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Discipline",
    "body": "Holiday and game-day peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Search terms, catalog quality and SKU-level repeat rate drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Contribution after trade funding, coupons and ads — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Instacart alongside retailer media, Amazon Fresh and DTC, with pricing kept in harmony."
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
    "name": "Verdano Foods",
    "sub": "Instacart — pantry staples",
    "img": "/images/bty-hero.webp",
    "alt": "Shelves of skincare tubes and bottles",
    "gallery": "Verdano product content",
    "challenge": "Strong range, weak catalog: unreadable pack shots, mismatched sizes and replacements eroding repeat baskets.",
    "services": "Catalog content, availability operations and reviews.",
    "strategy": "Rebuild product data to match retailer shelves, reshoot imagery for thumbnail legibility, and monitor availability by store.",
    "result": "Conversion and repeat-basket revenue up across the core range, with ratings held at 4.8.",
    "metrics": [
      {
        "value": "+33%",
        "label": "Basket revenue"
      },
      {
        "value": "+24%",
        "label": "Conversion"
      },
      {
        "value": "4.8",
        "label": "Avg. rating"
      }
    ]
  },
  {
    "name": "Harvest & Co.",
    "sub": "Instacart — packaged foods",
    "img": "/images/ebay-tile-lifestyle.webp",
    "alt": "Pump bottles and folded towels beside a vase",
    "gallery": "Harvest promotion creative",
    "challenge": "Promotions planned nationally while retailer assortments and prices varied, wasting trade funding.",
    "services": "Retailer operations, promotions and analytics.",
    "strategy": "Retailer-level assortment and pricing rules, coupon funding modelled per SKU, and seasonal stock planning.",
    "result": "In-stock rate near 97% and margin per basket improved on the same range.",
    "metrics": [
      {
        "value": "97%",
        "label": "In-stock rate"
      },
      {
        "value": "+17%",
        "label": "Margin/basket"
      },
      {
        "value": "-26%",
        "label": "Replacements"
      }
    ]
  },
  {
    "name": "Aurelia Home Care",
    "sub": "Instacart — household & care",
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Bathroom products arranged on a wooden surface",
    "gallery": "Aurelia campaign creative",
    "challenge": "Advertising judged on first-order return, so the best repeat-purchase SKUs were starved of budget.",
    "services": "Instacart Ads, promotions and analytics.",
    "strategy": "Rebuild campaigns by margin and repeat potential, and pace spend around seasonal peaks.",
    "result": "Advertising return up on similar spend once repeat baskets were counted properly.",
    "metrics": [
      {
        "value": "3.5x",
        "label": "Ads return"
      },
      {
        "value": "59%",
        "label": "Spend in peaks"
      },
      {
        "value": "+31%",
        "label": "Repeat revenue"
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
    <div className="icr-card-head">
      <span className="icr-tile icr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="icr-list-card">
      <div className="icr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function InstacartSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero icr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Instacart Seller Management</Pill>
              <h1>Instacart Seller Management for Grocery Brands</h1>
              <p className="lead">Instacart is a grocery delivery marketplace built on retailer partnerships: shoppers order from local stores, personal shoppers pick the items, and brands win through catalog accuracy, availability and retail media. There is no open seller signup — retailers and brands onboard through Instacart’s teams. We manage that presence end to end.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row icr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Instacart audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="icr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/cs-verdano-hero.webp"
                  alt="Shelves stocked with jars and packaged grocery products"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="icr-hero-stats">
                {heroStats.map((s) => (
                  <div className="icr-hero-stat" key={s.label}>
                    <span className="icr-hero-stat-icon">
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
      <section className="section icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Instacart seller challenges we solve</h2>
            <p className="lead">Instacart rewards accurate catalogs, reliable availability and shoppable product content. Most struggling brands are stuck on data and stock before advertising is even relevant.</p>
          </div>
          <div className="icr-prob-grid">
            {problems.map((pr) => (
              <article className="icr-prob-card" key={pr.title}>
                <span className="icr-tile icr-tile-orange icr-tile-lg">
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
      <section className="section section-soft icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Instacart services</h2>
            <p className="lead">Eight services covering the whole retailer and brand presence. Catalog accuracy and availability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="icr-services-grid">
            {services.map((sv) => (
              <article className="icr-service-card" key={sv.num}>
                <p className="icr-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="icr-closing">Selling groceries elsewhere too? See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/ecommerce-management/">eCommerce management</Link> service.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Catalog accuracy and in-stock rate are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="icr-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Instacart.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing converts until product data matches the shelf and imagery reads at thumbnail size.</p>
          </div>
          <div className="icr-ops-grid">
            {catalogCards.map((c) => (
              <article className="icr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="icr-closing">On the last few Instacart catalogs we took on, most product images were unreadable at thumbnail size. Fixing them is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Instacart search &amp; organic visibility</h2>
            <p className="lead">Instacart search weighs relevance, catalog quality, availability, price and past purchase behaviour. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="icr-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Instacart advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with grocery seasons and be judged on incremental and repeat sales. A flat budget under-funds the moments that matter.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="icr-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Shoppable at thumbnail size by default, and campaign-heavy around seasonal peaks. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="icr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="icr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="icr-bullets-card">
            <div className="icr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="icr-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section icr-page icr-navy">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout or picking, so optimization means everything upstream — and on Instacart, availability and clarity do much of the selling.</p>
          </div>
          <div className="icr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="icr-journey-item">
                <h4 className="icr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right icr-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="icr-conv-grid">
            {conversionCards.map((c) => (
              <article className="icr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list icr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="icr-closing icr-closing-navy">A weak availability record quietly caps repeat baskets no matter how good the page is. Fixing stock accuracy is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Availability, replacements and ratings affect placement and retailer confidence directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The grocery calendar concentrates around holidays, game days and seasonal eating moments. Planning funding, stock and creative months ahead decides a large share of the year.</p>
          </div>
          <div className="icr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="icr-timeline-item">
                <h4 className="icr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right icr-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="icr-ops-grid">
            {campaignCards.map((c) => (
              <article className="icr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="icr-closing">Peak moments are won on stock and retailer preparation, not last-minute coupons. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Instacart growth process</h2>
            <p className="lead">Six steps. Catalog accuracy and availability sit at the front, because nothing else can start until product data matches the shelf.</p>
          </div>
          <div className="icr-steps-grid">
            {steps.map((st) => (
              <article className="icr-step-card" key={st.num}>
                <p className="icr-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="icr-closing">Advertising inaccurate catalogs with patchy availability is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Instacart services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="icr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`icr-compare-row${i % 2 === 1 ? " icr-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Instacart</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="icr-why-grid">
            {whyUs.map((w) => (
              <article className="icr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Instacart results &amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="icr-case-grid">
            {cases.map((c) => (
              <article className="icr-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="icr-case-sub">{c.sub}</p>
                <Image className="icr-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="icr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="icr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="icr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="icr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="icr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="icr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="icr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row icr-case-btns">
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
      <section className="section icr-page">
        <div className="container">
          <div className="icr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Instacart FAQs</h2>
            <p className="lead">Eight questions that come up in most Instacart conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section icr-page final-cta-blue icr-cta">
        <div className="container">
          <h2>Find out what your Instacart presence is actually capable of</h2>
          <p className="lead">Book an Instacart audit. We will review onboarding readiness or status, catalog accuracy, search visibility, reviews, advertising, availability and replacements, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row icr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Instacart audit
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
