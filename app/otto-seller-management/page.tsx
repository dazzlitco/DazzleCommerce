import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "OTTO Seller Management Agency | Germany",
  description:
    "OTTO partner management for Germany: curated marketplace onboarding, German product content, home and fashion assortment, fulfilment and delivery performance, sponsored advertising and campaign planning.",
  alternates: { canonical: "https://dazzlecommerce.com/otto-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/otto-seller-management/",
    siteName: "Dazzle Commerce",
    title: "OTTO Seller Management Agency | Germany",
    description:
      "OTTO partner management for Germany: curated marketplace onboarding, German product content, home and fashion assortment, fulfilment and delivery performance, sponsored advertising and campaign planning.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "OTTO Seller Management Agency | Germany",
    description:
      "OTTO partner management for Germany: curated marketplace onboarding, German product content, home and fashion assortment, fulfilment and delivery performance, sponsored advertising and campaign planning.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Can anyone sell on OTTO?",
    a: "No \u2014 OTTO is a curated marketplace with a partner model, so assortment fit, brand presentation and operational standards all matter during onboarding. We help you assess fit honestly, prepare the assortment and data, and manage the process so the launch does not stall.",
  },
  {
    q: "Do we need German content, or is English enough?",
    a: "German, properly rather than machine-translated. OTTO shoppers research specifications, dimensions and materials carefully in German, and the difference between native copy and translated English shows up in both visibility and conversion.",
  },
  {
    q: "Should we list our whole catalog?",
    a: "Usually not. OTTO's strength is home, fashion and lifestyle, and a focused assortment matched to that shopper base outperforms a full-catalog upload on visibility, service and returns. We plan the range category by category.",
  },
  {
    q: "What do OTTO fees look like?",
    a: "Commission varies by category, and delivery, advertising and returns each add their own costs. Rather than quote a headline rate, we build the full contribution picture for your assortment before recommending price or range changes.",
  },
  {
    q: "How important is delivery performance?",
    a: "Very. Reliability is part of the purchase decision for German shoppers and part of how the platform judges partners. Dispatch discipline, honest delivery promises and fast, clear customer communication protect both conversion and standing.",
  },
  {
    q: "How far ahead do seasonal peaks need planning?",
    a: "Well ahead. Home and fashion purchases are researched in advance, so assortment, stock, content and advertising budget need to be ready before shoppers start comparing \u2014 not adjusted once the peak is under way.",
  },
  {
    q: "Can you manage OTTO alongside Amazon in Germany?",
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
    "value": "Germany",
    "label": "Home market"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Partner",
    "label": "Curated model"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "German",
    "label": "Native content"
  },
  {
    "icon": "fa-solid fa-house",
    "value": "Home",
    "label": "Category strength"
  }
];

const heroChecks = [
  "German listings written natively, with the specifications and assurances German shoppers check before ordering",
  "Assortment chosen for OTTO's curated, home-and-fashion-led shopper base — not your whole catalog uploaded",
  "Delivery, returns and service performance managed to the standard a curated platform expects"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-handshake",
    "title": "Onboarding treated as a formality",
    "body": "Partner requirements, assortment fit and data standards underestimated, so the launch stalls before the first order."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "English content in a German store",
    "body": "Titles and descriptions translated word for word, for shoppers who compare specifications carefully in German."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Whole catalog uploaded blindly",
    "body": "Every product listed regardless of fit with OTTO's home, fashion and lifestyle shopper base."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Incomplete product data",
    "body": "Missing dimensions, materials and attributes, so products never surface in the filtered browsing shoppers rely on."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Dimensions and sizing unclear",
    "body": "Furniture and fashion listed without the measurements shoppers need, generating questions, hesitation and returns."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns handled as an afterthought",
    "body": "Return reasons unread, so the same expectation problems keep sending bulky parcels back at real cost."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery performance below standard",
    "body": "Slow dispatch or unreliable delivery promises in a market where reliability is part of the purchase decision."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising without margin logic",
    "body": "Sponsored spend spread across the range regardless of margin, return rate or seasonal relevance."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing blind to total cost",
    "body": "Commission, delivery and returns sitting outside the pricing decision, so growth quietly loses money."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Service quality drifting",
    "body": "Slow answers and unresolved issues damaging ratings on a platform where trust carries unusual weight."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal moments missed",
    "body": "Home and fashion seasonal windows entered late, without stock, content or pricing ready."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person handling OTTO alongside other marketplaces, so data and service issues get noticed weeks late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "OTTO Account Management",
    "href": "/ecommerce-management/",
    "body": "Partner onboarding and account operations, assortment settings, fulfilment configuration and the weekly rhythm that keeps the store healthy."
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
    "title": "OTTO SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword and attribute research for how shoppers on this platform actually search and filter."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "OTTO Sponsored Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Sponsored product campaigns structured by margin and season, paced around German retail moments."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Promotion Management",
    "body": "Seasonal promotions and campaign planning for home, fashion and lifestyle peaks."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Listing imagery to OTTO guidelines, native German copy and campaign creative."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Product presentation, delivery promise, service signals and return-rate reduction."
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
      "Keyword research in German, from real shopper language",
      "Competitor assortment and price-position analysis",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built to OTTO conventions in native German",
      "Dimensions, materials and care information completed in full",
      "Descriptions that answer questions before they become returns",
      "Attributes completed to category requirement"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Product creation and data-feed management",
      "Category placement and product taxonomy",
      "Variants, sizes and catalog structure",
      "Image compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Data-quality and completeness tracking",
      "Search visibility by keyword and product",
      "Conversion and return rate by product",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner account management — users, settings and notifications",
    "Assortment management aligned to category fit and season",
    "Offer management — price, stock and delivery promise per product"
  ],
  [
    "Product data maintenance and error resolution",
    "Operational monitoring — offline, blocked and incomplete listings",
    "Inventory coordination, including seasonal stock planning"
  ],
  [
    "Fulfilment and delivery performance management",
    "Performance reporting on sales, ad spend, service and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from German search behaviour, not translated English terms",
    "Title optimization within platform conventions and mobile truncation",
    "Room, style and occasion terms shoppers actually browse by"
  ],
  [
    "Attribute completeness, which feeds relevance and filtered browsing",
    "Category and taxonomy placement",
    "Content quality — images, dimensions, materials and description depth"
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
    "Keyword and product targeting in German",
    "Bid management by placement and competitive position"
  ],
  [
    "Budget pacing built around seasonal home and fashion moments",
    "Search-term analysis and negative keyword discipline, reviewed weekly",
    "Campaign-window budget scaling rather than flat annual spend"
  ],
  [
    "Promotion interaction with advertising modelled together",
    "Assortment-level budget allocation based on contribution",
    "Advertising performance measured after returns, not before them"
  ]
];

const healthLists: string[][] = [
  [
    "Partner performance metric monitoring against platform thresholds",
    "Catalog status — offline, blocked and incomplete listings",
    "Dispatch and delivery performance against the promised window"
  ],
  [
    "Cancellation and return rate tracking with cause analysis",
    "Inventory and availability monitoring, including seasonal cover",
    "Pricing and promotion monitoring across the range"
  ],
  [
    "Brand, authenticity and category compliance maintenance",
    "VAT, invoicing and German consumer-law awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/lazada-tile-main.webp",
    "alt": "Product photography prepared for a main listing image",
    "title": "Main product image"
  },
  {
    "img": "/images/daraz-tile-scale.webp",
    "alt": "Measuring tape used as a size and scale reference",
    "title": "Dimensions & scale"
  },
  {
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Lifestyle photography showing a product in a home setting",
    "title": "In-room lifestyle shots"
  },
  {
    "img": "/images/daraz-tile-spec.webp",
    "alt": "Specification graphic prepared for a product page",
    "title": "Specification graphics"
  },
  {
    "img": "/images/aliexpress-tile-variation.webp",
    "alt": "Product variation image showing available options",
    "title": "Colour & variant options"
  },
  {
    "img": "/images/lazada-tile-decoration.webp",
    "alt": "Styled home decoration photography for a listing",
    "title": "Styled home scenes"
  },
  {
    "img": "/images/lazada-tile-campaign.webp",
    "alt": "Seasonal campaign creative for a marketplace promotion",
    "title": "Seasonal campaign creative"
  },
  {
    "img": "/images/shopee-tile-live.webp",
    "alt": "Live product presentation prepared for a marketplace listing",
    "title": "Product video"
  }
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting OTTO size, background and quality guidelines",
    "Dimension and scale graphics that prevent expectation-gap returns",
    "Native German graphics and copy rather than translated layouts",
    "Lifestyle imagery showing the product in a real room or outfit"
  ],
  [
    "Material and detail close-ups German shoppers look for",
    "Seasonal campaign creative produced ahead of promotional deadlines",
    "Brand presentation maintained across peak windows",
    "Short product video where the category supports it"
  ]
];

const journeyLabels = [
  "Browse & filter",
  "Product page",
  "Order placed",
  "Parcel kept"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price architecture against comparable brands",
      "Titles and attributes aligned to German buying intent",
      "Assortment fit for OTTO's shopper base"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Image sequence and thumbnail legibility",
      "Dimension, material and specification clarity",
      "Delivery promise presentation"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Partner ratings, reviews and service signals",
      "Returns and warranty assurances stated clearly",
      "Brand presentation on a curated platform"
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
  "Assortment set",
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
      "Seasonal home and fashion moments planned per category",
      "December holiday planning, including delivery cut-offs",
      "Stock planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Promotion participation with modelled pricing",
      "Seller-funded discounts and bundle construction",
      "Price architecture monitored against comparable brands"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Sponsored budget scaling for peak windows",
      "Campaign and category placement where available",
      "Content and banner refresh in native German"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution analysis after discount, commission, delivery and returns",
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
    "body": "Account health, assortment fit, product data quality, search visibility, advertising, service performance and return economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "German keyword research, competitor and price-position analysis, plus a contribution model with commission, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around the German retail calendar, with named owners, target metrics and an assortment decision per category."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Complete the product data, rebuild content in native German and fix delivery performance before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Sponsored advertising structured by margin and paced to the calendar, scaled into peak windows and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Service, returns and contribution monitored weekly, then scaling — wider assortment, new categories, or deeper seasonal ranges."
  }
];

const fitRows = [
  {
    "goal": "Launch on OTTO",
    "fit": "Partner onboarding, assortment selection, product data build and a launch plan."
  },
  {
    "goal": "Improve product visibility",
    "fit": "OTTO SEO — German keyword research, attribute completion and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus sponsored advertising plus campaign participation, in that order."
  },
  {
    "goal": "Win the seasonal windows",
    "fit": "Campaign management — seasonal planning, pricing, stock and content ready early."
  },
  {
    "goal": "Reduce returns",
    "fit": "Conversion work — dimension and material clarity, expectation setting, return-reason analysis."
  },
  {
    "goal": "Improve service performance",
    "fit": "Operations management — dispatch, delivery promise and customer communication standards."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Sponsored advertising restructure — targeting, bids and margin-aware budget pacing."
  },
  {
    "goal": "Expand the assortment",
    "fit": "Category-by-category range planning matched to OTTO's shopper base and your contribution."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-handshake",
    "title": "Curated-Platform Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Native German Content",
    "items": []
  },
  {
    "icon": "fa-solid fa-house",
    "title": "Home & Fashion Focus",
    "items": []
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Service Reliability Managed",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "German Calendar Discipline",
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
  "OTTO is not an open marketplace, and we work to how its curated assortment and shopper base actually behave.",
  "German-first copy and creative rather than translated English, because that is how shoppers here research and compare.",
  "Assortment, content and campaigns built for the categories OTTO shoppers come for.",
  "Dispatch, delivery promise and customer communication run to the standard the platform expects.",
  "Seasonal home and fashion moments planned well ahead rather than reactively.",
  "Search terms, return reasons and product-level conversion drive decisions rather than category folklore.",
  "Contribution after commission, delivery, advertising and returns — less flattering, more useful.",
  "OTTO alongside Amazon, Zalando, your own store and other European marketplaces, on one catalog strategy."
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
    "name": "Home furniture brand",
    "sub": "OTTO DE — furniture & living",
    "img": "/images/lazada-case-nutriblend.webp",
    "alt": "Home products prepared for marketplace listing photography",
    "gallery": "Furniture listing imagery",
    "challenge": "A full catalog uploaded without assortment planning, with dimensions and materials missing on the products shoppers research most.",
    "services": "Assortment planning, catalog management and content.",
    "strategy": "Cut the range to what fits OTTO's shopper base, complete dimensions and materials in native German, and add in-room imagery that shows true scale.",
    "result": "A focused assortment that surfaces in filtered browsing, fewer dimension-related questions and returns, and a range the team can maintain.",
    "metrics": [
      {
        "value": "Focused",
        "label": "Assortment"
      },
      {
        "value": "Complete",
        "label": "Product data"
      },
      {
        "value": "Fewer",
        "label": "Avoidable returns"
      }
    ]
  },
  {
    "name": "Fashion label",
    "sub": "OTTO DE — fashion",
    "img": "/images/daraz-case-nutriblend.webp",
    "alt": "Fashion products styled for marketplace campaign creative",
    "gallery": "Fashion seasonal creative",
    "challenge": "Seasonal ranges going live late with translated content, missing the weeks when shoppers actually buy the new season.",
    "services": "Seasonal planning, content and campaign management.",
    "strategy": "Plan drops a season ahead, localise content natively, and align stock, pricing and advertising to the German fashion calendar.",
    "result": "Ranges live when demand starts, content that reads as German rather than translated, and markdowns that are planned instead of panicked.",
    "metrics": [
      {
        "value": "On time",
        "label": "Season launches"
      },
      {
        "value": "Native",
        "label": "German content"
      },
      {
        "value": "Planned",
        "label": "Markdowns"
      }
    ]
  },
  {
    "name": "Home textiles seller",
    "sub": "OTTO DE — home textiles",
    "img": "/images/shopee-case-kitchenary.webp",
    "alt": "Home textiles prepared for marketplace product photography",
    "gallery": "Home textiles offer management",
    "challenge": "Sponsored spend spread across the whole range while delivery performance and service answers slipped below standard.",
    "services": "Operations, sponsored advertising and analytics.",
    "strategy": "Fix dispatch and service routines first, then concentrate advertising on margin-strong lines around seasonal home moments.",
    "result": "Steadier service performance, advertising focused where it can convert, and reporting tied to contribution after returns.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Service performance"
      },
      {
        "value": "Focused",
        "label": "Ad spend"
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
    <div className="ott-card-head">
      <span className="ott-tile ott-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ott-list-card">
      <div className="ott-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function OttoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ott-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">OTTO Seller Management</Pill>
              <h1>OTTO Seller Management for the German Market</h1>
              <p className="lead">Partner onboarding and operations, German product content, home and fashion assortment planning, fulfilment performance, sponsored advertising and campaign management — run as one German channel.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ott-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a 
                  OTTO audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ott-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-home.webp"
                  alt="Bright living room with a grey sofa, shelving and garden views"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ott-hero-stats">
                {heroStats.map((s) => (
                  <div className="ott-hero-stat" key={s.label}>
                    <span className="ott-hero-stat-icon">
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
      <section className="section ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>OTTO seller challenges we solve</h2>
            <p className="lead">OTTO is a curated marketplace: assortment fit, complete German product data and dependable service decide whether you thrive. Most struggling partners are losing on one of those before advertising is even relevant.</p>
          </div>
          <div className="ott-prob-grid">
            {problems.map((pr) => (
              <article className="ott-prob-card" key={pr.title}>
                <span className="ott-tile ott-tile-orange ott-tile-lg">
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
      <section className="section section-soft ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our OTTO services</h2>
            <p className="lead">Eight services covering the whole partner account. On OTTO, assortment fit, German product data and service reliability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ott-services-grid">
            {services.map((s) => (
              <article className="ott-service-card" key={s.num}>
                <p className="ott-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ott-closing">
            Selling on Amazon in Germany too? Most of our clients do. See <Link href="/amazon-agency/">Amazon</Link> or 
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. On OTTO, product data quality, delivery performance and service standards are what most often hold a partner back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ott-closing">
            Same operating model as our 
            <Link href="/ecommerce-management/">eCommerce management</Link> 
            service, applied to your OTTO partner account.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Product data does heavy lifting on OTTO: German shoppers read specifications, dimensions and materials before ordering, and the data drives search and filtering too.</p>
          </div>
          <div className="ott-ops-grid">
            {catalogCards.map((card) => (
              <article className="ott-ops-card" key={card.title}>
                <CardHead icon={card.icon} title={card.title} />
                <CheckList items={card.items} />
              </article>
            ))}
          </div>
          <p className="ott-closing">On most OTTO accounts we audit, a meaningful share of the range is invisible in filtered browsing simply because attributes are incomplete. Completing them is usually the cheapest traffic available.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>OTTO search & organic visibility</h2>
            <p className="lead">OTTO search and browsing weigh relevance, product data completeness, imagery, price, delivery promise and partner performance. Keywords alone address one of six.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ott-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the 
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>OTTO advertising & paid growth</h2>
            <p className="lead">Sponsored budget should follow season and margin, not sit flat across the whole range all year. Paid visibility on an incomplete product page introduces shoppers to a listing that will not convert.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ott-closing">
            Our wider paid media methodology sits on the 
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">German by default, and built to show scale, material and fit honestly. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ott-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ott-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ott-bullets-card">
            <div className="ott-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ott-closing">
            Full creative process and portfolio on our 
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link> 
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ott-page ott-navy">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and with considered home and fashion purchases, trust and clarity close the sale.</p>
          </div>
          <div className="ott-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ott-journey-item">
                <h4 className="ott-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ott-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ott-conv-grid">
            {conversionCards.map((card) => (
              <article className="ott-conv-card" key={card.title}>
                <h3>{card.title}</h3>
                <ul className="check-list ott-check-navy">
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ott-closing ott-closing-navy">On OTTO a return is often a clarity problem — dimensions, material or colour not matching expectation. It is fixable in the product data, and with bulky goods it is worth real money.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. On OTTO, delivery reliability and service quality affect visibility and partner standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions & German retail peaks</h2>
            <p className="lead">German retail has its own rhythm — seasonal home refreshes, fashion season changes, the December holidays and platform promotions. Planning has to start well before each one.</p>
          </div>
          <div className="ott-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ott-timeline-item">
                <h4 className="ott-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ott-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ott-ops-grid">
            {campaignCards.map((card) => (
              <article className="ott-ops-card" key={card.title}>
                <CardHead icon={card.icon} title={card.title} />
                <CheckList items={card.items} />
              </article>
            ))}
          </div>
          <p className="ott-closing">Home and fashion peaks are planned purchases, not impulse spikes: shoppers research, compare dimensions and wait for the right moment. Content has to be ready before they start looking.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our OTTO growth process</h2>
            <p className="lead">Six steps. Assortment fit and German product data sit at the front, because on a curated platform nothing else performs until those two are right.</p>
          </div>
          <div className="ott-steps-grid">
            {steps.map((s) => (
              <article className="ott-step-card" key={s.num}>
                <p className="ott-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ott-closing">Advertising a catalog with incomplete German product data is the most common wasted spend on this platform. The data comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>OTTO services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need
              two of these, not eight.
            </p>
          </div>
          <div className="ott-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`ott-compare-row${i % 2 === 1 ? " ott-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for OTTO</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="ott-why-grid">
            {whyUs.map((w, i) => (
              <article className="ott-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>OTTO results & case studies</h2>
            <p className="lead">Three partner accounts with the baseline, the work and the outcome, described without invented precision. Full write-ups on the case studies page.</p>
          </div>
          <div className="ott-case-grid">
            {cases.map((cs) => (
              <article className="ott-case-card" key={cs.name}>
                <h3>
                  {cs.href ? <Link href={cs.href}>{cs.name}</Link> : cs.name}
                </h3>
                <p className="ott-case-sub">{cs.sub}</p>
                <Image
                  className="ott-case-img"
                  src={cs.img}
                  alt={cs.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="ott-case-gallery">{cs.gallery}</h4>
                <div>
                  <p className="ott-case-label">CHALLENGE</p>
                  <p>{cs.challenge}</p>
                </div>
                <div>
                  <p className="ott-case-label">SERVICES</p>
                  <p>{cs.services}</p>
                </div>
                <div>
                  <p className="ott-case-label">STRATEGY</p>
                  <p>{cs.strategy}</p>
                </div>
                <div>
                  <p className="ott-case-label">RESULT</p>
                  <p>{cs.result}</p>
                </div>
                <div className="ott-case-metrics">
                  {cs.metrics.map((m) => (
                    <div className="ott-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ott-case-btns">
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
      <section className="section ott-page">
        <div className="container">
          <div className="ott-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>OTTO FAQs</h2>
            <p className="lead">
              Eight questions that come up in most OTTO conversations. More on 
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ott-page final-cta-blue ott-cta">
        <div className="container">
          <h2>Find out what your OTTO store is actually capable of</h2>
          <p className="lead">Book an OTTO audit. We will review account health, assortment fit, German product data, delivery and service performance, advertising and return economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ott-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a 
              OTTO audit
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
