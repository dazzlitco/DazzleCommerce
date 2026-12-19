import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kaspi Seller Management Agency | Kazakhstan",
  description: "Kaspi.kz seller management for Kazakhstan: Marketplace operations inside the Kaspi super-app, Russian and Kazakh listings, Kaspi Pay and instalment-led conversion, delivery and Kaspi Juma campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/kaspi-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kaspi-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kaspi Seller Management Agency | Kazakhstan",
    description: "Kaspi.kz seller management for Kazakhstan: Marketplace operations inside the Kaspi super-app, Russian and Kazakh listings, Kaspi Pay and instalment-led conversion, delivery and Kaspi Juma campaigns.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaspi Seller Management Agency | Kazakhstan",
    description: "Kaspi.kz seller management for Kazakhstan: Marketplace operations inside the Kaspi super-app, Russian and Kazakh listings, Kaspi Pay and instalment-led conversion, delivery and Kaspi Juma campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What makes Kaspi.kz different from a normal marketplace?",
    "a": "Kaspi.kz is a super-app: the Marketplace sits alongside Kaspi Pay, banking and instalment products in one app used daily across Kazakhstan. Shoppers arrive already able to pay, split purchases into instalments and collect from postomats, so conversion depends on how well a listing works with that ecosystem, not just on price."
  },
  {
    "q": "Should listings be in Russian or Kazakh?",
    "a": "Both audiences matter. Most product search behaviour runs in Russian, with Kazakh important for trust and reach, so titles, attributes and creative need planning for both rather than a single translated version. We localise per language instead of copying one listing across."
  },
  {
    "q": "How do Kaspi fees work?",
    "a": "Costs generally include category-based commission on sales, delivery charges and the cost of instalment or credit offers where you fund them. Rather than quote a headline rate, we build a per-product contribution model covering commission, delivery, instalment costs, advertising and returns."
  },
  {
    "q": "Why do instalments matter so much on Kaspi?",
    "a": "Kaspi Red and instalment purchasing are central to how higher-value goods sell in Kazakhstan. A product that looks expensive as a single payment can convert well when the monthly instalment is presented clearly, so pricing and listing content need to be built around that presentation."
  },
  {
    "q": "What is Kaspi Juma and why does it matter?",
    "a": "Kaspi Juma is Kaspi's flagship sale event, its answer to Black Friday, sitting alongside other campaign windows through the year. Traffic and instalment-driven buying concentrate heavily there, so stock, pricing and promotion need committing well ahead."
  },
  {
    "q": "Why are our products not showing in Kaspi search?",
    "a": "Usually a mix of titles that miss Russian search terms, incomplete characteristics, weak seller rating, uncompetitive delivery options, or prices that lose once instalment presentation is compared. We diagnose which factor is binding before increasing promotion spend."
  },
  {
    "q": "How does delivery work for Kaspi sellers?",
    "a": "Orders are delivered through Kaspi's delivery network to addresses, pickup points and Kaspi Postomats, with seller handover discipline driving the promised dates shoppers see. Protecting those promises protects rating and visibility, so dispatch operations are part of our weekly monitoring."
  },
  {
    "q": "Who owns the Kaspi seller account?",
    "a": "You do, always. We work under our own user permissions inside your seller cabinet. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "value": "+39%",
    "label": "Campaign revenue"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Instalments",
    "label": "Conversion modelled"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "3.3x",
    "label": "Promotion ROAS"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.9",
    "label": "Seller rating held"
  }
];

const heroChecks = [
  "Russian and Kazakh listings written for how Kazakhstan actually searches",
  "Kaspi Pay, instalments and postomat delivery built into pricing and content",
  "Kaspi Juma and campaign windows planned ahead with stock and promotion paced to match"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "One language, half the market",
    "body": "Listings in a single language, missing the Russian search terms most shoppers type or the Kazakh that builds trust."
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Instalments ignored",
    "body": "Prices presented as a single payment while competitors lead with the monthly instalment shoppers compare."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Incomplete characteristics",
    "body": "Required and recommended fields left blank, so products miss filtered browsing and category placement."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promise uncompetitive",
    "body": "Slow handover or narrow delivery options losing buyers who expect postomat collection and firm dates."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Seller rating slipping",
    "body": "Late dispatch, cancellations and unresolved complaints pulling the rating and visibility down."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Kaspi Juma missed",
    "body": "The flagship sale prepared too late to secure placement, instalment offers or stock cover."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion on a flat budget",
    "body": "The same daily spend in a quiet week and during Kaspi Juma, which is exactly backwards."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without a fee model",
    "body": "Prices set without category commission, delivery and instalment costs in the maths."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock in the wrong city",
    "body": "Inventory concentrated in one city while demand and delivery times stretch across Kazakhstan."
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Super-app behaviour ignored",
    "body": "Listings built like a standalone web store, ignoring how Kaspi shoppers pay, borrow and collect."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of true profitability",
    "body": "Commission, delivery, instalment costs, promotion and returns living outside the reporting."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person running Kaspi alongside another job, so handover deadlines and complaints get noticed too late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kaspi Account Management",
    "href": "/ecommerce-management/",
    "body": "Seller cabinet operations, delivery settings and the weekly rhythm that keeps the shop healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Listing Management",
    "body": "Product creation, characteristics, variations and catalog hygiene in Russian and Kazakh."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Kaspi SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword and characteristic research for Kaspi search behaviour in Kazakhstan."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Kaspi Promotion Management",
    "href": "/ecommerce-ppc/",
    "body": "Paid promotion structure, targeting and budgets paced around Kaspi Juma and campaign windows."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Promotion Management",
    "body": "Kaspi Juma and seasonal campaign planning, pricing, instalment offers and post-campaign analysis."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Listing imagery, bilingual copy, instalment presentation and campaign assets."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Listing quality, instalment presentation, delivery promise and rating-driven trust."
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
      "Keyword research in Russian, with Kazakh terms mapped alongside",
      "Competitor listing, instalment and price-position analysis",
      "Category and characteristic requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around local search terms",
      "Descriptions and specifications completed in full",
      "Characteristics completed to category requirement",
      "Copy localised in both languages, not machine-translated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Product creation and listing quality management",
      "Category placement and variation structure",
      "Brand presentation inside the super-app",
      "Image compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Search visibility by keyword and product",
      "Conversion rate by product and traffic source",
      "Rating and delivery-promise tracking",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller cabinet management — users, settings and notifications",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing, instalment offers and competitor position monitoring"
  ],
  [
    "Brand presence management where eligible",
    "Operational monitoring — inactive, out-of-stock and restricted listings",
    "Inventory coordination including campaign stock planning"
  ],
  [
    "Delivery management across courier, pickup and Kaspi Postomat handover",
    "Performance reporting on sales, promotion spend, rating and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Russian search behaviour, Kazakh mapped alongside",
    "Title optimization within character limits and for mobile truncation",
    "Characteristic completeness, which feeds relevance and filtered browsing"
  ],
  [
    "Category placement and variation structure",
    "Content quality — images, specifications and description depth",
    "Seller rating and sales history as visibility inputs"
  ],
  [
    "Price and instalment-presentation effects on placement",
    "Delivery speed and postomat availability as conversion inputs",
    "Competitor visibility tracking by keyword and category"
  ]
];

const paidLists: string[][] = [
  [
    "Paid promotion structure by product, margin and intent",
    "Keyword and category targeting for Kazakhstan shoppers",
    "Budget management by placement and competitive position"
  ],
  [
    "Budget pacing built around Kaspi Juma and campaign windows",
    "Search-term and placement analysis reviewed weekly",
    "Campaign-window budget scaling rather than flat monthly spend"
  ],
  [
    "Instalment and discount interaction with promotion modelled together",
    "Super-app placement opportunities planned with the calendar",
    "Promotion performance measured against contribution after all costs"
  ]
];

const healthLists: string[][] = [
  [
    "Seller rating monitoring against thresholds",
    "Listing status — inactive, restricted and quality-flagged items",
    "Dispatch time and delivery handover performance"
  ],
  [
    "Complaint, cancellation and return tracking with cause analysis",
    "Inventory and availability monitoring, including Kaspi Juma stock cover",
    "Pricing and instalment monitoring across competing shops"
  ],
  [
    "Brand and category compliance maintenance",
    "Kazakhstan tax, invoicing and regulatory awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/lazada-tile-main.webp",
    "alt": "A green-screen studio set with lights, ladder and decorated Christmas trees",
    "title": "Main product image"
  },
  {
    "img": "/images/lazada-tile-spec.webp",
    "alt": "A person working on a laptop showing an orange dashboard",
    "title": "Specification graphics"
  },
  {
    "img": "/images/lazada-tile-decoration.webp",
    "alt": "A designer reviewing brand guidelines on a desktop monitor",
    "title": "Shopfront banners"
  },
  {
    "img": "/images/lazada-tile-lifestyle.webp",
    "alt": "A woman relaxing on a sofa with a magazine and a drink",
    "title": "Lifestyle images"
  },
  {
    "img": "/images/lazada-tile-variation.webp",
    "alt": "A fanned colour swatch book open on a wooden table",
    "title": "Variation & colour reference"
  },
  {
    "img": "/images/lazada-tile-campaign.webp",
    "alt": "A desktop monitor showing a messaging and onboarding interface",
    "title": "Campaign creative"
  },
  {
    "img": "/images/lazada-tile-promo.webp",
    "alt": "Hands holding a printed performance report beside a laptop",
    "title": "Instalment & promo graphics"
  },
  {
    "img": "/images/lazada-tile-live.webp",
    "alt": "A broadcast camera filming performers on a blue-lit stage",
    "title": "Product video"
  }
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Kaspi size and background guidelines",
    "Specification graphics that answer the questions causing complaints",
    "Russian and Kazakh versions of every graphic, written locally",
    "Lifestyle imagery establishing context and use case"
  ],
  [
    "Variation and colour references, a leading cause of returns in fashion and homeware",
    "Kaspi Juma creative produced ahead of event deadlines",
    "Instalment presentation graphics shoppers can compare at a glance",
    "Short product video where the category supports it"
  ]
];

const journeyLabels = [
  "Visibility",
  "Listing",
  "Order & instalment",
  "Collected & rated"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price and instalment competitiveness against rival offers",
      "Titles and characteristics aligned to buying intent",
      "Variation and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Image sequence and thumbnail legibility on mobile",
      "Specification clarity and expectation setting",
      "Monthly instalment presentation beside the full price"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Seller rating and product reviews",
      "Brand presentation inside the super-app",
      "Warranty and returns assurances in both languages"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Dispatch speed and handover reliability",
      "Postomat and pickup options presented clearly",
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
    "title": "Kazakhstan Calendar",
    "items": [
      "Kaspi Juma and seasonal campaign planning",
      "Category and thematic event participation",
      "Stock and cash-flow planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount and instalment-offer participation with modelled pricing",
      "Bundle construction for higher-value baskets",
      "Price-competitiveness monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Promotion budget scaling for peak windows",
      "Super-app campaign placement where available",
      "Shopfront and campaign asset refresh in both languages"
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
    "body": "Shop health, rating, listing quality, search visibility, promotion, campaign history and delivery economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Russian and Kazakh keyword research, competitor and instalment analysis, plus a contribution model with commission, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around Kaspi Juma and the campaign calendar, with named owners, target metrics and stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix characteristics, rebuild content in both languages and protect the rating before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Promotion structured and paced to the calendar, scaled hard into Kaspi Juma and pulled back between events."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Rating, returns and contribution monitored weekly, then scaling — more SKUs, wider delivery options, or the next category."
  }
];

const fitRows = [
  {
    "goal": "Launch on Kaspi.kz",
    "fit": "Seller onboarding, catalog creation, delivery configuration and a Kazakhstan launch plan."
  },
  {
    "goal": "Fix invisible listings",
    "fit": "Listing management — characteristic completion, bilingual titles and quality work."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Kaspi SEO — Russian and Kazakh keyword research and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus promotion plus campaign participation, in that order."
  },
  {
    "goal": "Win Kaspi Juma",
    "fit": "Campaign management — calendar planning, pricing, instalment offers, stock and assets."
  },
  {
    "goal": "Sell higher-value goods",
    "fit": "Instalment-led pricing and presentation built for Kaspi Red behaviour."
  },
  {
    "goal": "Improve promotion efficiency",
    "fit": "Promotion restructure — targeting, budgets and calendar-aware pacing."
  },
  {
    "goal": "Expand across Kazakhstan",
    "fit": "Range and city expansion planning on one catalog and delivery strategy."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Super-App Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Bilingual Content as Standard",
    "items": []
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Instalment-Led Conversion",
    "items": []
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Rating",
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
  "Kaspi is a super-app, not a standalone marketplace, and we work to how its shoppers actually pay, borrow and collect.",
  "Russian and Kazakh copy written per audience rather than translated once, because that is how buyers search and trust.",
  "Monthly instalment presentation treated as a primary conversion lever, not a footnote.",
  "Rating, dispatch and handover performance are monitored and defended weekly, because they gate visibility.",
  "Kaspi Juma and seasonal campaigns planned well ahead rather than reactively.",
  "Search terms, listing quality and product-level conversion drive decisions rather than category folklore.",
  "Contribution after commission, delivery, instalment costs, promotion and returns — less flattering, more useful.",
  "Kaspi alongside your own store and other regional marketplaces, on one catalog strategy."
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
    "name": "Alatau Home",
    "sub": "Kaspi.kz — home & kitchen",
    "img": "/images/lazada-case-kitchenary.webp",
    "alt": "Kitchen shelves with bowls and pans above a sink and black tap",
    "gallery": "Alatau Home listing imagery",
    "challenge": "Listings in one language with incomplete characteristics, sitting low in search despite competitive pricing.",
    "services": "Catalog management, account management and content.",
    "strategy": "Rebuild titles and characteristics around Russian search terms, add Kazakh content, then widen delivery options.",
    "result": "Search visibility and conversion up across the core range, with campaign revenue up strongly at Kaspi Juma.",
    "metrics": [
      {
        "value": "+39%",
        "label": "Campaign revenue"
      },
      {
        "value": "+24%",
        "label": "Conversion"
      },
      {
        "value": "4.9",
        "label": "Seller rating"
      }
    ]
  },
  {
    "name": "Steppe Nutrition",
    "sub": "Kaspi.kz — supplements",
    "img": "/images/lazada-case-nutriblend.webp",
    "alt": "A glass jar of capsules with a blank white label",
    "gallery": "Steppe Nutrition specification graphics",
    "challenge": "Complaints and returns rising because expectations were set by thin, single-language content.",
    "services": "Conversion optimization, listing management and operations.",
    "strategy": "Rewrite the range bilingually, rebuild specification graphics, and tighten dispatch and complaint handling.",
    "result": "Complaint rate down, rating recovered, and margin per order improved on the same range.",
    "metrics": [
      {
        "value": "-20%",
        "label": "Complaint rate"
      },
      {
        "value": "+15%",
        "label": "Margin/order"
      },
      {
        "value": "4.9",
        "label": "Seller rating"
      }
    ]
  },
  {
    "name": "Aurelia Studio",
    "sub": "Kaspi.kz — fashion",
    "img": "/images/lazada-case-aurelia.webp",
    "alt": "A model in an embroidered white suit against a grey backdrop",
    "gallery": "Aurelia campaign creative",
    "challenge": "Promotion running a flat budget all year, so Kaspi Juma was under-funded and quiet weeks over-funded.",
    "services": "Promotion, campaign management and analytics.",
    "strategy": "Make the budget breathe with the campaign calendar and restructure promotion by margin band.",
    "result": "Promotion return up on similar annual spend, with most of it now deployed inside peak windows.",
    "metrics": [
      {
        "value": "3.3x",
        "label": "Promotion ROAS"
      },
      {
        "value": "59%",
        "label": "Spend in peaks"
      },
      {
        "value": "+28%",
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
    <div className="ksp-card-head">
      <span className="ksp-tile ksp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ksp-list-card">
      <div className="ksp-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KaspiSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ksp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Kaspi Seller Management</Pill>
              <h1>Kaspi Seller Management for Kazakhstan</h1>
              <p className="lead">Marketplace operations inside the Kaspi.kz super-app, listing quality in Russian and Kazakh, instalment-led conversion, delivery discipline and campaign planning — managed as one channel across Kazakhstan.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ksp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kaspi audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ksp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/lazada-hero.webp"
                  alt="Shoppers browsing stalls along a busy open-air market street"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ksp-hero-stats">
                {heroStats.map((s) => (
                  <div className="ksp-hero-stat" key={s.label}>
                    <span className="ksp-hero-stat-icon">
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
      <section className="section ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kaspi seller challenges we solve</h2>
            <p className="lead">Kaspi rewards bilingual listings, complete characteristics, instalment-led pricing and reliable delivery inside its super-app. Most struggling sellers are stuck on one of those before promotion is even relevant.</p>
          </div>
          <div className="ksp-prob-grid">
            {problems.map((p) => (
              <article className="ksp-prob-card" key={p.title}>
                <span className="ksp-tile ksp-tile-orange ksp-tile-lg">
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
      <section className="section section-soft ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kaspi services</h2>
            <p className="lead">Eight services covering the whole shop. On Kaspi, listing quality, seller rating and instalment presentation gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ksp-services-grid">
            {services.map((s) => (
              <article className="ksp-service-card" key={s.num}>
                <p className="ksp-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ksp-closing">Selling across the wider region too? See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/amazon-agency/">Amazon</Link> page for the neighbouring channels.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Listing quality, delivery handover and rating performance are the things that most often hold a Kaspi shop back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ksp-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Kaspi.kz.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks until the characteristics are complete and the copy matches how Kazakhstan buyers search.</p>
          </div>
          <div className="ksp-ops-grid">
            {catalogCards.map((c) => (
              <article className="ksp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ksp-closing">On the last few Kaspi shops we took on, a large share of listings had incomplete characteristics. Completing them is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Kaspi search &amp; organic visibility</h2>
            <p className="lead">Kaspi search weighs relevance, listing quality, price and instalment competitiveness, delivery promise and seller rating. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ksp-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Kaspi advertising &amp; paid growth</h2>
            <p className="lead">Promotion budget should breathe with the Kazakhstan calendar. A flat monthly budget under-funds Kaspi Juma and over-funds the weeks that do not matter.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ksp-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Bilingual by default, and built for instalment comparison on mobile. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ksp-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ksp-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ksp-bullets-card">
            <div className="ksp-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ksp-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion - navy */}
      <section className="section ksp-page ksp-navy">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Kaspi the instalment presentation, delivery promise and your rating do much of the selling.</p>
          </div>
          <div className="ksp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ksp-journey-item">
                <h4 className="ksp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ksp-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ksp-conv-grid">
            {conversionCards.map((c) => (
              <article className="ksp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ksp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ksp-closing ksp-closing-navy">A weak instalment presentation quietly caps conversion on higher-value goods no matter how good the listing is. Fixing it is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Seller rating, dispatch performance and delivery promises affect placement and campaign access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; Kazakhstan peaks</h2>
            <p className="lead">The Kazakhstan retail calendar is concentrated around Kaspi Juma and seasonal campaign windows. Planning starts well before each one.</p>
          </div>
          <div className="ksp-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ksp-timeline-item">
                <h4 className="ksp-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ksp-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ksp-ops-grid">
            {campaignCards.map((c) => (
              <article className="ksp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ksp-closing">Campaign windows here are won on stock, pricing and instalment preparation, not on last-minute discounts. Planning Kaspi Juma as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works - Process */}
      <section className="section section-soft ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kaspi growth process</h2>
            <p className="lead">Six steps. Listing quality and seller rating sit at the front, because nothing else can start until the products are complete, bilingual and trusted.</p>
          </div>
          <div className="ksp-steps-grid">
            {steps.map((s) => (
              <article className="ksp-step-card" key={s.num}>
                <p className="ksp-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ksp-closing">Promoting listings with incomplete characteristics and a slipping rating is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit - Services by Business Goal */}
      <section className="section ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kaspi services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most shops need two of these, not eight.</p>
          </div>
          <div className="ksp-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`ksp-compare-row${i % 2 === 1 ? " ksp-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Kaspi</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ksp-why-grid">
            {whyUs.map((w, i) => (
              <article className="ksp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof - Results / Case Studies */}
      <section className="section ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kaspi results &amp; case studies</h2>
            <p className="lead">Three shops with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ksp-case-grid">
            {cases.map((c) => (
              <article className="ksp-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="ksp-case-sub">{c.sub}</p>
                <Image
                  className="ksp-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="ksp-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ksp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ksp-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ksp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ksp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ksp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ksp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ksp-case-btns">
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
      <section className="section ksp-page">
        <div className="container">
          <div className="ksp-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kaspi FAQs</h2>
            <p className="lead">Eight questions that come up in most Kaspi conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ksp-page final-cta-blue ksp-cta">
        <div className="container">
          <h2>Find out what your Kaspi shop is actually capable of</h2>
          <p className="lead">Book a Kaspi audit. We will review shop health, rating, bilingual listing quality, promotion, campaign history, instalment presentation and delivery economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ksp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kaspi audit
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
