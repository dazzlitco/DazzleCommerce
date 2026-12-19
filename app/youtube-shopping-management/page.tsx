import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "YouTube Shopping Management Agency | Store & Affiliate",
  description:
    "YouTube Shopping management for brands and creators: store linking and product tagging, eligibility checks, shoppable video and Shorts, live shopping, affiliate strategy and reporting.",
  alternates: { canonical: "https://dazzlecommerce.com/youtube-shopping-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/youtube-shopping-management/",
    siteName: "Dazzle Commerce",
    title: "YouTube Shopping Management Agency | Store & Affiliate",
    description:
      "YouTube Shopping management for brands and creators: store linking and product tagging, eligibility checks, shoppable video and Shorts, live shopping, affiliate strategy and reporting.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "YouTube Shopping Management Agency | Store & Affiliate",
    description:
      "YouTube Shopping management for brands and creators: store linking and product tagging, eligibility checks, shoppable video and Shorts, live shopping, affiliate strategy and reporting.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who is eligible for YouTube Shopping?",
    "a": "Eligibility depends on your country, your channel's standing and which shopping features you want: connecting your own store, tagging products in videos and Shorts, live shopping, or the affiliate programme each carry their own requirements, and thresholds change over time. We check your channel against the current rules first and tell you plainly what you qualify for today and what is still out of reach."
  },
  {
    "q": "What is the difference between own-store and affiliate shopping?",
    "a": "With your own store connected, you tag your own products and keep the sale, fulfilling orders through your existing store. As an affiliate, you tag other brands' products and earn a commission on resulting sales, without holding stock. Brands usually want the first; creators without products usually want the second. Some channels do both, and the economics are different enough that we model them separately."
  },
  {
    "q": "How do YouTube Shopping fees and commissions work?",
    "a": "It depends on the model. Own-store sales run through your store, so your usual store, payment and fulfilment costs apply, and YouTube's current terms govern any platform fees. Affiliate earnings are a commission set by the programme and the brand, paid on qualifying sales. Rates and terms change, so rather than quote a headline number we build the contribution model from the current rate card for your category and country."
  },
  {
    "q": "Which store platforms can connect to YouTube?",
    "a": "YouTube supports connecting eligible stores from major commerce platforms and product feeds through Google Merchant Center, subject to country and policy requirements. If your store is not on a supported platform, a Merchant Center feed is usually the route. We confirm the connection path during the audit rather than assume it."
  },
  {
    "q": "Why are our products not appearing for tagging?",
    "a": "Usually feed disapprovals, missing product identifiers, price or availability mismatches, policy restrictions on the category, or the store connection not being fully approved. We diagnose which of those is binding before producing more content, because untaggable products cannot convert however good the video is."
  },
  {
    "q": "Do Shorts or long-form videos sell better?",
    "a": "Both, differently. Shorts drive discovery and impulse product clicks; long-form reviews and demonstrations drive considered purchases and higher baskets. The mix depends on your product and price point, so we test both formats against tagged-product revenue rather than views."
  },
  {
    "q": "Can you manage YouTube Shopping alongside TikTok Shop?",
    "a": "Yes, and many brands run both. The creative can be planned once and adapted per platform, while tagging, affiliate terms and reporting are handled separately because the mechanics differ. See our platforms page for the wider picture."
  },
  {
    "q": "Who owns the channel and the store connection?",
    "a": "You do, always. We work under our own permissions inside your channel and store accounts. If the relationship ends, we remove our access and everything — content, tags, campaigns and documentation — stays with you."
  }
];

const heroStats: { icon: string; value: string; label: string }[] = [
  {
    "icon": "fa-solid fa-tag",
    "value": "Tagged",
    "label": "Products in video & Shorts"
  },
  {
    "icon": "fa-solid fa-tower-broadcast",
    "value": "Live",
    "label": "Shopping events run"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "3.4x",
    "label": "Shoppable content ROAS"
  },
  {
    "icon": "fa-solid fa-circle-check",
    "value": "Eligible",
    "label": "Store & feed approved"
  }
];

const heroChecks: string[] = [
  "Eligibility checked honestly first — own-store, affiliate, or both",
  "Product feed approved and in stock before anything is tagged",
  "Shoppable video, Shorts and live planned around tagged-product revenue, not views"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-circle-question",
    "title": "Eligibility assumed, not checked",
    "body": "Content planned around shopping features the channel does not yet qualify for in its country or category."
  },
  {
    "icon": "fa-solid fa-link-slash",
    "title": "Store connected but not approved",
    "body": "The store is linked, yet products stay disapproved in the feed, so nothing can actually be tagged."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Products tagged at random",
    "body": "Tags added to whatever is on screen, with no margin, stock or landing-page check behind them."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Tagged products out of stock",
    "body": "A video performs months later and sends buyers to products that sold out long ago."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Affiliate versus own-store muddled",
    "body": "Commission income and own-store margin reported as one number, so neither model can be judged."
  },
  {
    "icon": "fa-solid fa-clapperboard",
    "title": "Views chased, sales ignored",
    "body": "Creative briefed for watch time alone, with no product moment, pin or call to action designed in."
  },
  {
    "icon": "fa-solid fa-tower-broadcast",
    "title": "Live shopping improvised",
    "body": "Streams started without a run-of-show, pinned-product order, moderation or stock cover."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers never search for",
    "body": "Video titles written for existing subscribers, missing the terms shoppers type when ready to buy."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Paid spend behind unproven video",
    "body": "Promotion budget amplifying creative that never converted organically in the first place."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Comments left unanswered",
    "body": "Buying questions under shoppable videos ignored, exactly where undecided viewers look for reassurance."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of true profitability",
    "body": "Commissions, store costs, returns and content production living outside the reporting."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person running the channel alongside another job, so feed errors and eligibility changes get noticed too late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "YouTube Shopping Account Management",
    "body": "Eligibility, store linking, permissions and the weekly rhythm that keeps shopping features available and products taggable.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Feed & Catalog Management",
    "body": "Feed approval, identifiers, price and availability accuracy, and catalog hygiene for tagging."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "YouTube SEO & Discovery Optimization",
    "body": "Keyword research for YouTube search and suggested placement, aimed at buying intent.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "YouTube Ads Management",
    "body": "Promotion of proven shoppable content, structured around product margin and intent.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-tower-broadcast",
    "title": "Live Shopping & Launch Management",
    "body": "Live events, product launches and seasonal peaks planned, rehearsed and moderated."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Shoppable Content & Creative",
    "body": "Hooks, demonstrations, thumbnails and Shorts built around the product moment.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "body": "Pinned products, price presentation, landing-page match and comment-driven trust.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "body": "Tagged-product revenue, affiliate earnings and contribution reporting by video and format.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Category and policy eligibility mapping",
      "Competitor shoppable-content analysis",
      "Keyword research for buying-intent searches"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Data",
    "items": [
      "Titles and descriptions written for shoppers",
      "Identifiers and attributes completed in full",
      "Price and availability kept in sync with the store",
      "Images meeting feed requirements"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Store connection and feed approval management",
      "Disapproval diagnosis and resolution",
      "Product grouping for shelves and pins",
      "Variant and bundle presentation"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Tagging coverage tracked by video and product",
      "Click and conversion rate by tagged product",
      "Out-of-stock tags replaced, not left dead",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Eligibility and feature access checked against current rules",
    "Store connection, permissions and account settings managed",
    "Product tagging applied and audited across new and back-catalogue content"
  ],
  [
    "Product shelf and pinned-product curation per video",
    "Feed status monitoring — disapproved, limited and out-of-stock items",
    "Stock coordination ahead of launches and live events"
  ],
  [
    "Affiliate product selection and commission tracking where relevant",
    "Performance reporting on tagged revenue, earnings and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from YouTube search behaviour and buying intent",
    "Titles and thumbnails built to earn the click from search and suggested",
    "Descriptions, chapters and pinned comments supporting discovery"
  ],
  [
    "Product tags placed at the moment of demonstration, not bolted on",
    "Playlists and shelves organised by buying journey",
    "Back-catalogue videos re-tagged where products still sell"
  ],
  [
    "Shorts hooks and retention structure for product discovery",
    "Community posts and premieres supporting launches",
    "Competitor visibility tracking by keyword and category"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion structured around videos that already convert organically",
    "Targeting by intent, category and remarketing pools",
    "Budget management by product margin, not view volume"
  ],
  [
    "Budget pacing built around launches and seasonal peaks",
    "Placement and audience analysis reviewed weekly",
    "Creative refresh before fatigue, not after"
  ],
  [
    "Offer and discount interaction with advertising modelled together",
    "Own-store and affiliate promotion kept in separate budgets",
    "Advertising performance measured against contribution after all costs"
  ]
];

const healthLists: string[][] = [
  [
    "Eligibility and policy standing monitored against current thresholds",
    "Feed approval status — disapproved and limited products",
    "Store connection health and sync errors"
  ],
  [
    "Price and availability accuracy between feed and store",
    "Comment and community moderation for buying questions",
    "Copyright and reused-content risk on shoppable uploads"
  ],
  [
    "Category restriction and restricted-product awareness",
    "Affiliate disclosure compliance on tagged content",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

const creativeLists: string[][] = [
  [
    "Hooks that show the product problem in the first seconds",
    "Demonstrations structured around the tagged product moment",
    "Thumbnails and titles tested against click-through, not taste",
    "Shorts cut for discovery, long-form for considered purchases"
  ],
  [
    "Live shopping run-of-show, pinned order and moderation prepared",
    "Affiliate content with clear, compliant disclosure",
    "Seasonal and launch creative produced ahead of deadlines",
    "Back-catalogue re-edits where a product still has demand"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/tiktok-tile-hook.webp",
    "alt": "A blue smartphone mounted on a tripod in front of a laptop",
    "title": "Opening hook setup"
  },
  {
    "img": "/images/tiktok-tile-demo.webp",
    "alt": "A small flexible tripod and mouse on a wooden desk",
    "title": "Product demo setup"
  },
  {
    "img": "/images/tiktok-tile-live.webp",
    "alt": "A camera on a tripod filming a live studio session",
    "title": "Live shopping studio"
  },
  {
    "img": "/images/tiktok-tile-ugc.webp",
    "alt": "A smartphone on a tripod filming a styled desk scene",
    "title": "Creator-made content"
  },
  {
    "img": "/images/tiktok-tile-unboxing.webp",
    "alt": "A camera on a gimbal filming a lake at sunset",
    "title": "On-location filming"
  },
  {
    "img": "/images/tiktok-tile-beforeafter.webp",
    "alt": "A creator drawing on a tablet at a desk with bookshelves",
    "title": "Thumbnail & title creative"
  },
  {
    "img": "/images/tiktok-tile-card.webp",
    "alt": "A plain white ceramic bowl on a white background",
    "title": "Product card image"
  },
  {
    "img": "/images/tiktok-tile-offer.webp",
    "alt": "A designer reviewing campaign artwork on a laptop",
    "title": "Offer & promotion creative"
  }
];

const journeyLabels: string[] = [
  "Discovery",
  "Demonstration",
  "Product tap",
  "Checkout"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price competitiveness against the landing page",
      "Product selection matched to video intent",
      "Bundle and variant presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Pinned product and shelf ordering",
      "Thumbnail and title promise kept by the video",
      "Demonstration clarity and expectation setting"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Honest reviews and disclosure practice",
      "Comment answers under shoppable videos",
      "Returns and warranty assurances stated plainly"
    ]
  },
  {
    "title": "Fulfilment",
    "items": [
      "Stock cover behind tagged products",
      "Delivery promise accuracy on the store",
      "Claim and return cause reduction"
    ]
  }
];

const campaignTimeline: string[] = [
  "Plan",
  "Stock & tags",
  "Assets due",
  "Teaser content",
  "Launch / live",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Retail Calendar",
    "items": [
      "Product launch and seasonal peak planning",
      "Live shopping event scheduling",
      "Stock and cash-flow planning against forecast demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer and bundle construction with modelled pricing",
      "Affiliate commission and creator incentives where relevant",
      "Price-competitiveness monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Teaser Shorts and community posts ahead of launch",
      "Paid promotion scaled into peak windows",
      "Creator and affiliate outreach coordinated"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution analysis after fees, commissions and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next launch cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, store linking, feed approval, tagging coverage, content performance and affiliate economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword and competitor research, plus a contribution model covering store costs, commissions and returns."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around launches and seasonal peaks, with the own-store versus affiliate model settled first."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix the feed, re-tag the back catalogue and build the product shelf before producing new content."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Shoppable content published to a cadence, live events run to a run-of-show, paid spend behind proven videos."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Eligibility, feed health and contribution monitored weekly, then scaling — more products, more creators, more markets."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Start selling on YouTube",
    "fit": "Eligibility check, store linking, feed approval and a first tagging plan."
  },
  {
    "goal": "Fix untaggable products",
    "fit": "Feed management — disapproval resolution, identifiers and availability accuracy."
  },
  {
    "goal": "Improve product discovery",
    "fit": "YouTube SEO — buying-intent keyword research, titles and thumbnails."
  },
  {
    "goal": "Increase sales",
    "fit": "Tagging discipline plus shoppable content plus live events, in that order."
  },
  {
    "goal": "Earn as an affiliate",
    "fit": "Affiliate strategy — product selection, commission modelling and compliant content."
  },
  {
    "goal": "Win the seasonal peaks",
    "fit": "Campaign management — launch planning, stock, tags and assets prepared ahead."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "YouTube Ads restructure — promote proven converters, cut view-chasing spend."
  },
  {
    "goal": "Expand across video platforms",
    "fit": "Multi-platform strategy across YouTube, TikTok Shop and your own store."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplace-Focused Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-circle-check",
    "title": "Eligibility Honesty First",
    "items": []
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Feed Quality as Standard",
    "items": []
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Both Models Modelled",
    "items": []
  },
  {
    "icon": "fa-solid fa-tower-broadcast",
    "title": "Live Shopping Discipline",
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
    "title": "Multi-Platform Capability",
    "items": []
  }
];

const whyUsBodies: string[] = [
  "YouTube Shopping behaves differently from a marketplace listing, and we work to how it actually tags, ranks and sells.",
  "We tell you what you qualify for today — own-store, affiliate or neither yet — before selling you a content plan.",
  "Approved, in-stock, correctly priced products behind every tag, monitored weekly.",
  "Own-store margin and affiliate commission modelled separately, so the choice rests on maths.",
  "Run-of-show, pinned order, moderation and stock cover prepared before every stream.",
  "Tagged-product revenue by video and format drives decisions rather than view counts.",
  "Contribution after store costs, commissions, advertising and returns — less flattering, more useful.",
  "YouTube alongside TikTok Shop, marketplaces and your own store, on one catalog strategy."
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
    "name": "Aurelia Studio",
    "sub": "YouTube Shopping — homeware brand channel",
    "img": "/images/tiktok-case-aurelia.webp",
    "alt": "A photo studio set with a chair, backdrop and lighting stands",
    "gallery": "Aurelia shoppable set design",
    "challenge": "A growing channel with a connected store, but most products disapproved in the feed and almost nothing tagged.",
    "services": "Feed management, account management and content.",
    "strategy": "Resolve feed disapprovals, re-tag the back catalogue around in-stock best sellers, then build new videos around the product moment.",
    "result": "Tagged-product revenue established as a real channel, with the product shelf converting on videos published long before.",
    "metrics": [
      {
        "value": "+41%",
        "label": "Tagged revenue"
      },
      {
        "value": "92%",
        "label": "Feed approved"
      },
      {
        "value": "3.4x",
        "label": "Content ROAS"
      }
    ]
  },
  {
    "name": "Harbour & Co Grooming",
    "sub": "YouTube Shopping — grooming brand",
    "img": "/images/tiktok-case-grooming.webp",
    "alt": "Beard balm tins, a soap bar and grooming tools on a wooden surface",
    "gallery": "Harbour & Co product shelf",
    "challenge": "Strong review content driving comments asking where to buy, with no products tagged to answer them.",
    "services": "Conversion optimization, tagging and operations.",
    "strategy": "Tag the reviewed range at the demonstration moment, pin best sellers, and answer buying questions under each video.",
    "result": "Product taps and conversion up across the review catalogue, with fewer lost sales in the comments.",
    "metrics": [
      {
        "value": "+33%",
        "label": "Product taps"
      },
      {
        "value": "+19%",
        "label": "Conversion"
      },
      {
        "value": "-14%",
        "label": "Unanswered queries"
      }
    ]
  },
  {
    "name": "Nutriblend",
    "sub": "YouTube affiliate — supplements creator",
    "img": "/images/tiktok-case-nutriblend.webp",
    "alt": "A clear supplement jar with a plain white label",
    "gallery": "Nutriblend affiliate picks",
    "challenge": "Affiliate tags chosen on headline commission alone, with earnings concentrated in products viewers rarely bought.",
    "services": "Affiliate strategy, analytics and content.",
    "strategy": "Rebuild the affiliate selection around demonstrated products, model commission against conversion, and disclose clearly.",
    "result": "Affiliate earnings up on similar view counts, with a product mix viewers actually purchase.",
    "metrics": [
      {
        "value": "+47%",
        "label": "Affiliate earnings"
      },
      {
        "value": "2.8x",
        "label": "Earnings per video"
      },
      {
        "value": "100%",
        "label": "Disclosed tags"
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
    <div className="yts-card-head">
      <span className="yts-tile yts-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="yts-list-card">
      <div className="yts-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function YouTubeShoppingManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero yts-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-brands fa-youtube">YouTube Shopping Management</Pill>
              <h1>YouTube Shopping Management for Brands and Creators</h1>
              <p className="lead">Product tagging, shoppable video and Shorts, live shopping and affiliate strategy — managed as a sales channel, with eligibility and the own-store versus affiliate decision settled honestly before any content is planned.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row yts-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a YouTube Shopping audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="yts-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tiktok-hero.webp"
                  alt="A smartphone on a tripod filming a presenter for a shopping video"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="yts-hero-stats">
                {heroStats.map((s) => (
                  <div className="yts-hero-stat" key={s.label}>
                    <span className="yts-hero-stat-icon">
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
      <section className="section yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>YouTube Shopping challenges we solve</h2>
            <p className="lead">YouTube Shopping is not a switch you flip. Eligibility, store linking and product-feed quality gate everything, and most channels stall on one of those before a single product is tagged.</p>
          </div>
          <div className="yts-prob-grid">
            {problems.map((p) => (
              <article className="yts-prob-card" key={p.title}>
                <span className="yts-tile yts-tile-orange yts-tile-lg">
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
      <section className="section section-soft yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our YouTube Shopping services</h2>
            <p className="lead">Eight services covering the whole channel. On YouTube, eligibility and feed quality come first, because tagged products cannot sell if the store behind them is disapproved or out of stock.</p>
          </div>
          <div className="yts-services-grid">
            {services.map((s) => (
              <article className="yts-service-card" key={s.num}>
                <p className="yts-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="yts-closing">Selling through short-form video elsewhere too? See <Link href="/platforms/">all platforms we support</Link> and plan the channels together.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-video" center>
              Operations
            </Pill>
            <h2>Channel &amp;amp; store management</h2>
            <p className="lead">The weekly operational work: store connection, product availability and the tagging discipline that keeps shoppable content actually shoppable.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="yts-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to YouTube Shopping.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product feed &amp;amp; catalog optimization</h2>
            <p className="lead">Your products reach YouTube through a connected store or product feed, so catalog quality upstream decides what can be tagged, pinned and sold downstream.</p>
          </div>
          <div className="yts-ops-grid">
            {catalogCards.map((c) => (
              <article className="yts-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="yts-closing">On the last few channels we audited, a large share of the catalog was silently ineligible for tagging — disapproved, missing identifiers or out of stock. Fixing the feed is usually the fastest win.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>YouTube search &amp;amp; discovery visibility</h2>
            <p className="lead">Shoppable content still has to be found. Titles, descriptions and chapters decide search and suggested placement; product tags convert the attention afterwards.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="yts-closing">Video search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>YouTube advertising &amp;amp; paid growth</h2>
            <p className="lead">Paid promotion works best amplifying videos that already convert organically. Spending behind unproven creative is the most common way this channel loses money.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="yts-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Shoppable video content &amp;amp; creative</h2>
            <p className="lead">Built for the product shelf, not just the view. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="yts-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="yts-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="yts-bullets-card">
            <div className="yts-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="yts-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section yts-page yts-navy">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp;amp; shopping performance optimization</h2>
            <p className="lead">You do not control the checkout, so optimization means everything upstream — the hook, the demonstration, the pinned product and the price the viewer sees.</p>
          </div>
          <div className="yts-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="yts-journey-item">
                <h4 className="yts-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right yts-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="yts-conv-grid">
            {conversionCards.map((c) => (
              <article className="yts-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list yts-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="yts-closing yts-closing-navy">A tagged product that is out of stock or priced differently on the landing page quietly kills conversion. Feed accuracy is a conversion lever, not housekeeping.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Channel operations &amp;amp; eligibility performance</h2>
            <p className="lead">The monitoring layer. Eligibility, policy standing and feed approval decide whether shopping features stay available at all.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, launches &amp;amp; live shopping</h2>
            <p className="lead">Product launches, seasonal peaks and live shopping events are where YouTube Shopping earns its keep — provided stock, tags and moderation are prepared before the stream starts.</p>
          </div>
          <div className="yts-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="yts-timeline-item">
                <h4 className="yts-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right yts-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="yts-ops-grid">
            {campaignCards.map((c) => (
              <article className="yts-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="yts-closing">Live shopping is won on preparation: rehearsed run-of-show, pinned products in the right order and stock cover. Improvising it is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our YouTube Shopping growth process</h2>
            <p className="lead">Six steps. Eligibility and the own-store versus affiliate decision sit at the front, because the right content plan depends on which model you are actually in.</p>
          </div>
          <div className="yts-steps-grid">
            {steps.map((s) => (
              <article className="yts-step-card" key={s.num}>
                <p className="yts-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="yts-closing">Tagging products before eligibility and feed approval are confirmed is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>YouTube Shopping services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="yts-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`yts-compare-row${i % 2 === 1 ? " yts-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for YouTube Shopping</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="yts-why-grid">
            {whyUs.map((w, i) => (
              <article className="yts-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>YouTube Shopping results &amp;amp; case studies</h2>
            <p className="lead">Three channels with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="yts-case-grid">
            {cases.map((c) => (
              <article className="yts-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="yts-case-sub">{c.sub}</p>
                <Image
                  className="yts-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="yts-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="yts-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="yts-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="yts-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="yts-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="yts-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="yts-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row yts-case-btns">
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
      <section className="section yts-page">
        <div className="container">
          <div className="yts-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>YouTube Shopping FAQs</h2>
            <p className="lead">Eight questions that come up in most YouTube Shopping conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section yts-page final-cta-blue yts-cta">
        <div className="container">
          <h2>Find out what your YouTube channel is actually capable of selling</h2>
          <p className="lead">Book a YouTube Shopping audit. We will review eligibility, store linking, feed approval, tagging coverage, content performance and the own-store versus affiliate economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row yts-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a YouTube Shopping audit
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
