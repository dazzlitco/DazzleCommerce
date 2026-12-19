import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Douyin Seller Management Agency | China Social & Video Commerce",
  description: "Douyin seller management for China: shop operations, short-video and livestream commerce, creator partnerships, Mandarin content, campaign planning and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/douyin-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/douyin-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Douyin Seller Management Agency | China Social & Video Commerce",
    description: "Douyin seller management for China: shop operations, short-video and livestream commerce, creator partnerships, Mandarin content, campaign planning and growth.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Douyin Seller Management Agency | China Social & Video Commerce",
    description: "Douyin seller management for China: shop operations, short-video and livestream commerce, creator partnerships, Mandarin content, campaign planning and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign brand sell on Douyin directly?",
    "a": "Usually not without a China presence. Douyin commerce is built for businesses operating in China, so most overseas brands enter through a local entity, a qualified local partner or an approved cross-border route where their category allows it. We map the viable route for your category and licences before any store build, because the wrong structure is expensive to unwind."
  },
  {
    "q": "How is Douyin different from TikTok Shop?",
    "a": "Douyin is the Chinese sister app, but it is a separate platform with its own accounts, rules, payment rails and shopper behaviour. Content, creators and campaigns do not transfer across. Treat it as entering China social commerce on its own terms, in Mandarin, for mainland shoppers."
  },
  {
    "q": "How do Douyin seller fees work?",
    "a": "Costs generally combine category-based commission with payment, fulfilment, creator commission and any advertising you choose to run, and the detail varies by category and shop type. We build a contribution model per product group before pricing, including creator share and returns, so a livestream price is never set on product cost alone."
  },
  {
    "q": "Do we need livestreaming, or can we just list products?",
    "a": "Listings alone rarely carry a Douyin shop. Discovery is driven by short video, livestreams and creators, with the shop and search converting the demand that content creates. A credible plan budgets for a regular content and live cadence, not just a catalogue upload."
  },
  {
    "q": "What content works on Douyin?",
    "a": "Native Mandarin short video that demonstrates the product in the first seconds, honest before-and-after or use-case proof, and livestreams with a host who can answer questions and handle objections live. Repurposed Western ad creative, dubbed or subtitled, almost always underperforms content made for the platform."
  },
  {
    "q": "How do creator partnerships work?",
    "a": "Creators are typically engaged through the platform's creator marketplace and related tools, on a mix of flat fees and sales commission depending on the creator and category. We shortlist on audience fit and past conversion, brief tightly, and track contribution per creator rather than views alone."
  },
  {
    "q": "What fulfilment and returns should we expect?",
    "a": "Shoppers expect fast domestic dispatch and easy returns, so stock usually needs to sit in China with a local fulfilment arrangement. Delivery promises, return handling and customer service in Mandarin all feed shop ratings, which in turn affect traffic and campaign access."
  },
  {
    "q": "Who owns the Douyin shop account?",
    "a": "The account sits with the entity that registered it, which is exactly why the entry structure matters. Where we manage operations, we work under agreed permissions and document everything, so listings, creative and campaign history remain accessible to you under the structure we set up together."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-video",
    "value": "+34%",
    "label": "Live-session revenue"
  },
  {
    "icon": "fa-solid fa-play",
    "value": "2.6x",
    "label": "Video conversion"
  },
  {
    "icon": "fa-solid fa-users",
    "value": "+28%",
    "label": "Creator-driven sales"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Healthy",
    "label": "Shop rating"
  }
];

const heroChecks = [
  "Entry structure checked first — local entity, partner or cross-border route for your category",
  "Mandarin short-video and livestream cadence built around how Douyin shoppers actually buy",
  "Creator partnerships tracked on contribution after commission, not on views"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-building",
    "title": "No viable China entry structure",
    "body": "Trying to open a shop without the local entity, licences or partner the category requires, so onboarding stalls before selling starts."
  },
  {
    "icon": "fa-solid fa-clapperboard",
    "title": "Catalogue uploaded, no content engine",
    "body": "Products listed with no short-video or livestream cadence, in a feed where discovery is content-led."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Repurposed Western creative",
    "body": "Dubbed or subtitled ads that read as foreign advertising in a native Mandarin feed and get skipped."
  },
  {
    "icon": "fa-solid fa-video",
    "title": "Livestreams without a selling structure",
    "body": "Going live with no run-of-show, offer ladder or objection handling, so viewers watch and leave."
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Creators chosen on follower count",
    "body": "Big audiences with the wrong fit, paid flat fees with no conversion tracking or commission discipline."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without creator commission",
    "body": "Livestream prices set on product cost and platform commission alone, with creator share erasing the margin."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Claims and compliance gaps",
    "body": "Beauty, health and food claims, labelling and advertising rules in China are strict, and breaches risk listing or shop penalties."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Stock in the wrong country",
    "body": "Dispatch promises that domestic fulfilment cannot meet, dragging shop ratings and traffic down."
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "No Mandarin customer service",
    "body": "Questions in live chat and after-sales messages answered slowly or not at all, hurting conversion and ratings."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Shopping festivals joined too late",
    "body": "Major sale moments entered without stock, hosts, creators or creative booked ahead of deadlines."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of true profitability",
    "body": "Commission, creator share, advertising, fulfilment and returns living outside the reporting, session by session."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person running the shop alongside another job, so live slots, creator briefs and platform notices get missed."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Douyin Shop Management",
    "href": "/ecommerce-management/",
    "body": "Shop operations, settings, fulfilment configuration and the weekly rhythm that keeps the store healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-video",
    "title": "Content & Livestream Management",
    "body": "Short-video planning, livestream run-of-show, host briefing and session analysis."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Douyin Search & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword, attribute and category research for how Douyin shoppers search inside the app."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Douyin Advertising",
    "href": "/ecommerce-ppc/",
    "body": "In-feed and search advertising structured by margin, content performance and campaign calendar."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Festival Management",
    "body": "Shopping-festival and seasonal campaign planning, pricing, stock cover and post-campaign analysis."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Creator & Creative Production",
    "href": "/ecommerce-creative-content/",
    "body": "Creator shortlisting and briefing, Mandarin creative production and shopfront assets."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Product-page, offer and live-session testing that turns viewers into buyers."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Session, creator and product-level performance, contribution modelling and category expansion planning."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Category, keyword and competitor research in Mandarin",
      "Creator and content-format analysis per category",
      "Licence, labelling and claims requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around the terms shoppers search",
      "Specification, usage and after-sales information in full",
      "Compliance-checked claims and product information",
      "Attributes completed to category requirement"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Listing creation and quality management",
      "Variation structure for shades, sizes and bundles",
      "Category placement and filter matching",
      "Image and video compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Click-through and conversion by product and video",
      "Search visibility tracking inside the app",
      "Returns and complaint rate by product",
      "Continuous refresh on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Shop management — users, settings, category approvals and notifications",
    "Listing publication, quality monitoring and issue resolution",
    "Pricing, promotion and competitor position monitoring"
  ],
  [
    "Shopfront and brand presentation where the category supports it",
    "Operational monitoring — paused, out-of-stock and restricted listings",
    "Inventory coordination including stock planning for live sessions"
  ],
  [
    "Fulfilment management with domestic dispatch and returns handling",
    "Performance reporting on sales, advertising, creators and shop rating",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from how shoppers search inside Douyin",
    "Title optimization within character limits and for mobile truncation",
    "Attribute completeness, which feeds relevance and filtered browsing"
  ],
  [
    "Short-video and livestream discovery as the primary traffic source",
    "Content quality — demonstration, proof and native Mandarin presentation",
    "Sales velocity and shop rating as ranking inputs"
  ],
  [
    "Price position against comparable products",
    "Dispatch speed, returns rate and service scores as visibility factors",
    "Competitor and creator visibility tracking by category"
  ]
];

const paidLists: string[][] = [
  [
    "Advertising structure by product, margin and content performance",
    "In-feed and search targeting by category and intent",
    "Budget management by placement and competitive position"
  ],
  [
    "Budget pacing built around shopping festivals and live sessions",
    "Performance analysis reviewed weekly at product and session level",
    "Campaign-window scaling rather than flat annual spend"
  ],
  [
    "Creator commission and advertising interaction modelled together",
    "New-product launch support versus proven-product scaling",
    "Advertising measured against contribution after returns"
  ]
];

const healthLists: string[][] = [
  [
    "Shop rating and performance metric monitoring",
    "Listing status — paused, restricted and quality-flagged items",
    "Dispatch time and tracking performance"
  ],
  [
    "Cancellation, claim and return tracking with cause analysis",
    "Inventory and live-session stock availability monitoring",
    "Pricing and promotion monitoring across competing shops"
  ],
  [
    "Product compliance, labelling and advertising-claims maintenance",
    "China regulatory and category-rule awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/tiktok-tile-hook.webp",
    "alt": "A phone mounted on a tripod for filming",
    "title": "Short-video hooks"
  },
  {
    "img": "/images/tiktok-tile-live.webp",
    "alt": "A camera recording a live studio session",
    "title": "Livestream sessions"
  },
  {
    "img": "/images/tiktok-tile-demo.webp",
    "alt": "A tripod set up on a shelf",
    "title": "Product demonstrations"
  },
  {
    "img": "/images/tiktok-tile-ugc.webp",
    "alt": "A camera mounted on a tripod",
    "title": "Creator content"
  },
  {
    "img": "/images/tiktok-tile-unboxing.webp",
    "alt": "A camera and tripod ready to shoot",
    "title": "Unboxing video"
  },
  {
    "img": "/images/tiktok-tile-beforeafter.webp",
    "alt": "An artist working on a digital tablet in a studio",
    "title": "Before-and-after proof"
  },
  {
    "img": "/images/tiktok-tile-offer.webp",
    "alt": "A laptop being used for design work",
    "title": "Offer graphics"
  },
  {
    "img": "/images/tiktok-tile-card.webp",
    "alt": "A simple bowl photographed on a white background",
    "title": "Product card imagery"
  }
];

const creativeLists: string[][] = [
  [
    "Native Mandarin short video built around a first-seconds hook",
    "Demonstration and proof formats matched to the category",
    "Livestream run-of-show, offer ladder and host briefing",
    "Product-page imagery that answers the questions live chat asks"
  ],
  [
    "Creator briefs with claims guardrails and tracking links",
    "Festival and campaign creative produced ahead of deadlines",
    "Shopfront creative maintained across peak windows",
    "Repurposed winning live moments cut into short video"
  ]
];

const journeyLabels = [
  "Video discovery",
  "Livestream / product page",
  "Order placed",
  "Kept, not returned"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price competitiveness against comparable products",
      "Titles and attributes aligned to search intent",
      "Bundle and live-only offer presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Hook strength in the first seconds of video",
      "Demonstration clarity and honest proof",
      "Product-page specification and usage detail"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Reviews and buyer photos from real shoppers",
      "Brand and shopfront presentation",
      "Delivery and returns assurances stated clearly"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Domestic dispatch speed and tracking reliability",
      "Mandarin customer service responsiveness",
      "Return-cause reduction product by product"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Creators booked",
  "Content push",
  "Peak event",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar",
    "items": [
      "Shopping-festival and seasonal campaign planning",
      "New-product launch and content-moment timing",
      "Stock and cash-flow planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Campaign participation with modelled pricing",
      "Coupons, bundles and live-only offer construction",
      "Price-competitiveness monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Advertising budget scaling for peak windows",
      "Creator and livestream scheduling for campaign peaks",
      "Shopfront and campaign asset refresh"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution after discount, commission, creator share and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next content and campaign cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Entry structure, shop health, content performance, creator history, returns causes and fulfilment economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category and keyword research in Mandarin, competitor and creator analysis, plus a contribution model with commission, creator share and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around content cadence, live sessions and shopping festivals, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, compliance and shopfront, and build the content engine before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Advertising and creator activity structured and paced to content performance, scaled hard into festivals and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Shop rating, returns and contribution monitored weekly, then scaling — more products, new categories, or a deeper creator roster."
  }
];

const fitRows = [
  {
    "goal": "Enter Douyin from overseas",
    "fit": "Entry-structure mapping — local entity, partner or cross-border route — then shop setup and launch plan."
  },
  {
    "goal": "Fix a shop with no traffic",
    "fit": "Content engine first — short-video cadence, livestream structure and listing rebuilds."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Douyin search optimization — keyword, attribute and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Content plus creators plus advertising plus festival participation, in that order."
  },
  {
    "goal": "Make livestreams convert",
    "fit": "Live-session work — run-of-show, offer ladder, host briefing and session analysis."
  },
  {
    "goal": "Win the shopping festivals",
    "fit": "Campaign management — festival planning, pricing, stock, hosts and creators."
  },
  {
    "goal": "Improve creator efficiency",
    "fit": "Creator restructure — shortlisting on fit and conversion, commission discipline and tracking."
  },
  {
    "goal": "Expand categories",
    "fit": "Multi-category strategy on one content and shop plan, within licence limits."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Social-Commerce Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-building",
    "title": "Entry Structure First",
    "items": []
  },
  {
    "icon": "fa-solid fa-video",
    "title": "We Build the Content Engine",
    "items": []
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Creators on Contribution",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Festival Calendar Discipline",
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
  "Douyin is a content platform that sells, and we work to how it actually discovers and converts.",
  "Local entity, partner or cross-border route checked before build, because the wrong structure is costly to unwind.",
  "Short video and livestreams planned as a cadence, not as occasional posts.",
  "Shortlisted on audience fit and past conversion, tracked after commission rather than on views.",
  "Shopping festivals planned well ahead with stock, hosts and creators booked.",
  "Session, video and product-level conversion drive decisions rather than follower folklore.",
  "Contribution after commission, creator share, advertising and returns — less flattering, more useful.",
  "Douyin alongside TikTok Shop, Tmall, your own store and other China channels, on one strategy."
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
    "name": "Lumière Skin",
    "sub": "Douyin — beauty & skincare",
    "img": "/images/tiktok-case-aurelia.webp",
    "alt": "A studio set prepared for filming",
    "gallery": "Lumière Skin livestream creative",
    "challenge": "A compliant product range with a static shop, no live cadence and dubbed creative that shoppers skipped.",
    "services": "Content and livestream management, shop management and creators.",
    "strategy": "Build a native Mandarin short-video cadence, structure weekly livestreams with an offer ladder, and brief mid-tier beauty creators on commission.",
    "result": "Live sessions became the main revenue driver, with conversion up across the core range.",
    "metrics": [
      {
        "value": "+34%",
        "label": "Live-session revenue"
      },
      {
        "value": "2.6x",
        "label": "Video conversion"
      },
      {
        "value": "+21%",
        "label": "Shop rating score"
      }
    ]
  },
  {
    "name": "Northpeak Grooming",
    "sub": "Douyin — men's grooming",
    "img": "/images/tiktok-case-grooming.webp",
    "alt": "A grooming tool on a wooden board",
    "gallery": "Northpeak demonstration video",
    "challenge": "Creator spend paid on flat fees to large audiences with weak fit and no conversion tracking.",
    "services": "Creator management, conversion optimization and operations.",
    "strategy": "Rebuild the creator roster around fit and past conversion, move to commission-weighted deals, and tighten product pages.",
    "result": "Creator-driven sales up on lower total creator cost, with claim rate down.",
    "metrics": [
      {
        "value": "+28%",
        "label": "Creator-driven sales"
      },
      {
        "value": "-17%",
        "label": "Creator cost/sale"
      },
      {
        "value": "-12%",
        "label": "Claim rate"
      }
    ]
  },
  {
    "name": "Verdano Wellness",
    "sub": "Douyin — supplements & wellness",
    "img": "/images/tiktok-case-nutriblend.webp",
    "alt": "A bottle of capsules with a blank label",
    "gallery": "Verdano campaign creative",
    "challenge": "A flat advertising budget all year, so shopping festivals were under-funded and weak videos kept spending.",
    "services": "Advertising management, campaign management and analytics.",
    "strategy": "Make the budget follow content performance and the festival calendar, and restructure advertising by margin band.",
    "result": "Advertising return up on similar annual spend, with most of it now deployed inside peak windows.",
    "metrics": [
      {
        "value": "2.9x",
        "label": "Advertising ROAS"
      },
      {
        "value": "55%",
        "label": "Spend in peaks"
      },
      {
        "value": "+26%",
        "label": "Campaign revenue"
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
    <div className="dou-card-head">
      <span className="dou-tile dou-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dou-list-card">
      <div className="dou-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DouyinSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dou-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Douyin Seller Management</Pill>
              <h1>Douyin Seller Management for Brands Selling in China</h1>
              <p className="lead">Shop operations, Mandarin short-video and livestream commerce, creator partnerships and campaign planning — managed as one channel for mainland China's social-commerce shoppers.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dou-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Douyin audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dou-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tiktok-hero.webp"
                  alt="Smartphone mounted on a tripod for filming content"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dou-hero-stats">
                {heroStats.map((s) => (
                  <div className="dou-hero-stat" key={s.label}>
                    <span className="dou-hero-stat-icon">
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
      <section className="section dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Douyin seller challenges we solve</h2>
            <p className="lead">Douyin rewards native content, credible creators and fast domestic fulfilment. Most struggling sellers are stuck on entry structure, content or creators before advertising is even relevant.</p>
          </div>
          <div className="dou-prob-grid">
            {problems.map((p) => (
              <article className="dou-prob-card" key={p.title}>
                <span className="dou-tile dou-tile-orange dou-tile-lg">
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

      {/* 3. What We Do — Services */}
      <section className="section section-soft dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Douyin services</h2>
            <p className="lead">Eight services covering the whole shop. On Douyin, entry structure and the content engine gate everything else, so that is where the work starts.</p>
          </div>
          <div className="dou-services-grid">
            {services.map((s) => (
              <article className="dou-service-card" key={s.num}>
                <p className="dou-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dou-closing">Selling on other China or social channels too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/tiktok-shop-agency/">TikTok Shop</Link> page.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Content cadence and dispatch reliability are the two things that most often hold a Douyin shop back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dou-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Douyin.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because nothing converts until listings, claims and content match how Douyin shoppers discover and decide.</p>
          </div>
          <div className="dou-ops-grid">
            {catalogCards.map((c) => (
              <article className="dou-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dou-closing">On the last few Douyin shops we reviewed, listings were complete but the content engine behind them was missing. Fixing that is usually the unlock.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Douyin search &amp; organic visibility</h2>
            <p className="lead">Visibility on Douyin blends content discovery, relevance, price competitiveness, sales velocity and shop rating. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dou-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Douyin advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should follow content performance and the festival calendar. A flat budget over-funds weak videos and under-funds the sessions that are actually converting.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dou-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Content-led by default, and campaign-heavy around shopping festivals. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="dou-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dou-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dou-bullets-card">
            <div className="dou-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dou-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dou-page dou-navy">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Douyin the video hook, the live host and the offer do most of the selling.</p>
          </div>
          <div className="dou-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dou-journey-item">
                <h4 className="dou-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right dou-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dou-conv-grid">
            {conversionCards.map((c) => (
              <article className="dou-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dou-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dou-closing dou-closing-navy">Weak Mandarin content quietly caps conversion no matter how good the product is. Fixing the content engine is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Shop rating, dispatch performance and service scores affect traffic and campaign access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Retail on Douyin runs on content moments and shopping festivals. The calendar is concentrated, live slots are contested, and planning starts well before each peak.</p>
          </div>
          <div className="dou-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dou-timeline-item">
                <h4 className="dou-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right dou-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dou-ops-grid">
            {campaignCards.map((c) => (
              <article className="dou-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dou-closing">Festivals on Douyin are won on stock depth, booked creators and a rehearsed live run-of-show, not on last-minute discounting. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Douyin growth process</h2>
            <p className="lead">Six steps. Entry structure, listings and content sit at the front, because nothing else can start until the shop is legal, complete and visible in the feed.</p>
          </div>
          <div className="dou-steps-grid">
            {steps.map((s) => (
              <article className="dou-step-card" key={s.num}>
                <p className="dou-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dou-closing">Advertising a shop with no content engine and weak product pages is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Douyin services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="dou-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`dou-compare-row${i % 2 === 1 ? " dou-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Douyin</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="dou-why-grid">
            {whyUs.map((w, i) => (
              <article className="dou-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Douyin results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="dou-case-grid">
            {cases.map((c) => (
              <article className="dou-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="dou-case-sub">{c.sub}</p>
                <Image
                  className="dou-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="dou-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dou-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dou-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dou-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dou-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dou-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dou-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dou-case-btns">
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
      <section className="section dou-page">
        <div className="container">
          <div className="dou-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Douyin FAQs</h2>
            <p className="lead">Eight questions that come up in most Douyin conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dou-page final-cta-blue dou-cta">
        <div className="container">
          <h2>Find out what your Douyin shop is actually capable of</h2>
          <p className="lead">Book a Douyin audit. We will review entry structure, shop health, content and creator performance, and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dou-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Douyin audit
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
