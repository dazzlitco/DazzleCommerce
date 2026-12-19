import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Xiaohongshu Seller Management Agency | China Social Commerce & RED Growth",
  description: "Xiaohongshu (RED) seller management for brands in China: content seeding, KOL and KOC collaboration, store operations, search visibility and social commerce conversion.",
  alternates: { canonical: "https://dazzlecommerce.com/xiaohongshu-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/xiaohongshu-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Xiaohongshu Seller Management Agency | China Social Commerce & RED Growth",
    description: "Xiaohongshu (RED) seller management for brands in China: content seeding, KOL and KOC collaboration, store operations, search visibility and social commerce conversion.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Xiaohongshu Seller Management Agency | China Social Commerce & RED Growth",
    description: "Xiaohongshu (RED) seller management for brands in China: content seeding, KOL and KOC collaboration, store operations, search visibility and social commerce conversion.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Xiaohongshu a marketplace or a content platform?",
    "a": "Both, in that order: content creates demand, the store converts it. Seeding, creators and search come first; listings alone rarely sell."
  },
  {
    "q": "How do Xiaohongshu fees and terms work?",
    "a": "There is no single rate card to quote honestly: commission, creator collaboration, placement and fulfilment costs vary by category and model. We model net margin per product on the actual terms offered before any range is committed, rather than quoting generic percentages."
  },
  {
    "q": "What categories fit Xiaohongshu best?",
    "a": "Lines that match how Chinese social-commerce shoppers already use the platform — beauty, skincare, fashion, food, mother and baby, home and lifestyle lines among them — with a clear price and presentation story. If your range does not fit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and comparison: thin detail, weak imagery, or price and availability that lose against established sellers. Chinese social-commerce shoppers compare quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the model agreed, but standards are set by domestic or cross-border fulfilment depending on store model, with fast dispatch expectations. We coordinate dispatch, delivery performance, returns and customer care monitoring so promises made on the listing are kept."
  },
  {
    "q": "Cross-border or domestic store?",
    "a": "It depends on your entity, category licensing and fulfilment. We model both routes — including tax, delivery time and returns — before recommending one."
  },
  {
    "q": "Who owns the Xiaohongshu account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "What content rules matter most?",
    "a": "Chinese advertising law and platform policy on claims, especially cosmetics and health, plus disclosure for paid creator content. We build compliance into the content system."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-pen-nib",
    "value": "Content-led",
    "label": "Discovery engine"
  },
  {
    "icon": "fa-solid fa-users",
    "value": "KOL & KOC",
    "label": "Creator seeding"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Search",
    "label": "In-app visibility"
  },
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "Steadier",
    "label": "Store conversion"
  }
];

const heroChecks = [
  "Honest model first: Xiaohongshu demand is created by content — we build seeding, creators and store together, and platform rules decide what runs",
  "Notes and product pages in natural Simplified Chinese, built around the benefits and scenarios users search",
  "Creator and campaign spend judged on store conversion and repeat purchase, not likes alone"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Listings without content",
    "body": "A store with no notes, no creators and no reason for the feed to surface it."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Translated copy",
    "body": "Machine-translated Chinese that users read as foreign and untrustworthy."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Claims that break rules",
    "body": "Cosmetics and health claims that violate Chinese advertising rules or platform policy."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Wrong creators",
    "body": "Big follower counts, wrong audience, no purchase intent in the comments."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Search terms missed",
    "body": "Titles without the benefit, shade and scenario words users search."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Seeding without store readiness",
    "body": "Notes creating demand the store cannot convert — stock, price or service gaps."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Festival season missed",
    "body": "618 and Double 11 arriving with no content, creator or stock plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Fake-looking reviews",
    "body": "Seeded praise users spot instantly, damaging the brand in comments."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow in-app service",
    "body": "Questions unanswered in the channel where trust is decided."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Price story unclear",
    "body": "Cross-border pricing, tax and delivery left unexplained at checkout."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Sets unbuilt",
    "body": "Routines and combinations never merchandised as creator-recommended sets."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Vanity metrics",
    "body": "Reporting likes while store conversion and repeat purchase go unmeasured."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Xiaohongshu Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live in China.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes and imagery completed to platform standard, in Simplified Chinese, written the way users actually post and search."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Xiaohongshu SEO & Discovery",
    "body": "Keyword and discovery research for how Chinese social-commerce shoppers actually search and browse.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign mechanics, creator-led offers and store coupons timed to shopping festivals, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "618, double 11, chinese new year, 38 and 520 gifting moments, and seasonal skincare and travel demand planned with stock, content and service ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that holds its own beside established brands and retail presentation.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Presentation clarity and routines, sets and creator-recommended combinations to complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across adjacent channels in China.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Chinese social-commerce shoppers search behaviour",
      "Competitor range and price analysis across beauty, skincare, fashion, food, mother and baby, home and lifestyle lines",
      "Category, compliance and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around product plus benefit, skin type, shade and scenario terms users search in Chinese",
      "Full detail written in Simplified Chinese, written the way users actually post and search, not translated copy",
      "Warranty, care and safety information stated plainly",
      "Copy written for shoppers comparing across China"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter and compare",
      "Category placement matched to platform architecture",
      "Imagery and content standards for side-by-side comparison",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation for China",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across China"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — domestic or cross-border fulfilment depending on store model, with fast dispatch expectations",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Chinese social-commerce shoppers search behaviour",
    "Title optimization around product plus benefit, skin type, shade and scenario terms users search in Chinese",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Discovery planning across the recommendation feed, in-app search, creator notes, live and store pages",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in China",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign mechanics, creator-led offers and store coupons timed to shopping festivals constructed by margin and stock position",
    "Sponsored or featured visibility where eligible, tested by category",
    "Offers that attach routines, sets and creator-recommended combinations"
  ],
  [
    "Campaign timing built around 618, Double 11, Chinese New Year, 38 and 520 gifting moments, and seasonal skincare and travel demand",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Budget split across Xiaohongshu and adjacent channels in China",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Delivery and service performance tracking: domestic or cross-border fulfilment depending on store model, with fast dispatch expectations"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across competitors in China"
  ],
  [
    "Compliance maintenance: Chinese advertising and cosmetics rules, platform content policies, and cross-border or domestic licensing per model",
    "Campaign and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-acquisition.webp",
    "alt": "Beauty products styled for a social media post",
    "title": "Beauty content presentation"
  },
  {
    "img": "/images/bty-socialproof.webp",
    "alt": "Customers sharing beauty product experiences",
    "title": "User-note social proof"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Designer clothing on rails in a boutique",
    "title": "Fashion discovery edit"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Fashion merchandised on display",
    "title": "Style-led merchandising"
  },
  {
    "img": "/images/shopee-tile-live.webp",
    "alt": "A live-stream shopping session in progress",
    "title": "Live commerce moments"
  },
  {
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Lifestyle products styled for a social marketplace",
    "title": "Lifestyle category edit"
  },
  {
    "img": "/images/dub-ind-beauty.webp",
    "alt": "Premium beauty products arranged for display",
    "title": "Beauty & skincare range"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Beauty and skincare products in a bright setting",
    "title": "Skincare presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Detail and scale graphics that prevent returns",
    "What's-included and compatibility visuals",
    "Lifestyle context for beauty, skincare, fashion, food, mother and baby, home and lifestyle lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and event creative",
    "Brand presentation in Simplified Chinese, written the way users actually post and search to platform standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search & discovery",
  "Product page",
  "Availability & delivery",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in China",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Detail clarity in Simplified Chinese, written the way users actually post and search",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authentic user notes, honest claims and responsive in-app service",
      "Delivery promises kept",
      "Returns explained before purchase: shade and size exchanges, authenticity questions and refund speed"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Replenishment and routines, sets and creator-recommended combinations",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "China Retail Calendar",
    "items": [
      "618, double 11, chinese new year, 38 and 520 gifting moments, and seasonal skincare and travel demand planned ahead",
      "Ranges built around seasonal demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, fulfilment and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for China. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around 618, Double 11, Chinese New Year, 38 and 520 gifting moments, and seasonal skincare and travel demand, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to Double 11, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in China."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file for China."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — detail, imagery, titles and variants."
  },
  {
    "goal": "Improve platform discovery",
    "fit": "Xiaohongshu SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Double 11."
  },
  {
    "goal": "Protect ratings",
    "fit": "Customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across China",
    "fit": "Multi-channel strategy across Xiaohongshu, Douyin and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "China Focus",
    "body": "Chinese social-commerce shoppers compare on detail, price and availability, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Store acceptance, category access and cross-border or domestic model eligibility sit with xiaohongshu; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Local-Language Content",
    "body": "Catalogue and service in Simplified Chinese, written the way users actually post and search, written natively rather than translated."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "618, double 11, chinese new year, 38 and 520 gifting moments, and seasonal skincare and travel demand planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Xiaohongshu alongside Douyin and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Seoul Glow Lab",
    "sub": "Xiaohongshu — skincare",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare products in warm, soft light",
    "gallery": "KOC seeding programme",
    "challenge": "Good product, zero presence: no notes, no search visibility and a store nobody reached.",
    "services": "Content seeding, creators and store operations.",
    "strategy": "KOC note programme around skin-type scenarios, search-led titles, then creator amplification into 618.",
    "result": "Search visibility and store conversion up, with repeat purchase following.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Visibility"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Maison Thé Beauty",
    "sub": "Xiaohongshu — beauty & fragrance",
    "img": "/images/bty-conversion.webp",
    "alt": "Fragrance and beauty products presented elegantly",
    "gallery": "Creator-led gifting edit",
    "challenge": "Gifting moments missed because content and sets were planned after demand peaked.",
    "services": "Campaigns, sets and analytics.",
    "strategy": "520 and Chinese New Year gifting edits seeded a month out, with sets merchandised in store.",
    "result": "Gifting-season sell-through up without heavier discounting.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Season sales"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Discount depth"
      }
    ]
  },
  {
    "name": "Atelier Lin Fashion",
    "sub": "Xiaohongshu — fashion",
    "img": "/images/fsh-conversion.webp",
    "alt": "A shopper considering a fashion purchase",
    "gallery": "Outfit-note content system",
    "challenge": "Product pages with no outfit content, so users admired and bought elsewhere.",
    "services": "Content, store merchandising and service.",
    "strategy": "Outfit-note system with sizing honesty, complete-look sets and fast in-app replies.",
    "result": "Store conversion and complete-look orders improved.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "More",
        "label": "Set orders"
      },
      {
        "value": "Fewer",
        "label": "Size exchanges"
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
    <div className="xhs-card-head">
      <span className="xhs-tile xhs-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="xhs-list-card">
      <div className="xhs-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function XiaohongshuSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero xhs-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Xiaohongshu (RED) Seller Management</Pill>
              <h1>Xiaohongshu Seller Management for Brands Selling in China</h1>
              <p className="lead">Xiaohongshu — RED — is where Chinese consumers research beauty, fashion, food and lifestyle purchases through real-user notes before they buy anywhere. Discovery is content, trust is earned in the comments, and the store converts demand the feed created. Brands that treat it as a listing channel fail; brands that seed credible content, work with the right creators and run the store properly turn notes into revenue. That is the operation we build.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row xhs-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Xiaohongshu audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="xhs-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bty-merchandising.webp"
                  alt="Beauty products displayed for social commerce content"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="xhs-hero-stats">
                {heroStats.map((s) => (
                  <div className="xhs-hero-stat" key={s.label}>
                    <span className="xhs-hero-stat-icon">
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
      <section className="section xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Xiaohongshu seller challenges we solve</h2>
            <p className="lead">Xiaohongshu rewards brands that fit how Chinese social-commerce shoppers already shop and can service them at platform speed. Most stalled sellers have an onboarding, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="xhs-prob-grid">
            {problems.map((pr) => (
              <article className="xhs-prob-card" key={pr.title}>
                <span className="xhs-tile xhs-tile-orange xhs-tile-lg">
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
      <section className="section section-soft xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Xiaohongshu services</h2>
            <p className="lead">Eight services covering the whole operation in China. On Xiaohongshu, acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="xhs-services-grid">
            {services.map((sv) => (
              <article className="xhs-service-card" key={sv.num}>
                <p className="xhs-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="xhs-closing">Selling in China elsewhere too? See <Link href="/douyin-seller-management/">Douyin</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="xhs-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Xiaohongshu.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and comparison-led shopping both judge the listing before the shopper does — in Simplified Chinese, written the way users actually post and search.</p>
          </div>
          <div className="xhs-ops-grid">
            {catalogCards.map((c) => (
              <article className="xhs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="xhs-closing">On the last few brands we took on, most listings were missing the detail shoppers compare on. Completing it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Xiaohongshu search &amp; organic visibility</h2>
            <p className="lead">Xiaohongshu discovery mixes the recommendation feed, in-app search, creator notes, live and store pages. Keywords alone address only part of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="xhs-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Xiaohongshu advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Xiaohongshu centre on campaign mechanics, creator-led offers and store coupons timed to shopping festivals. Timing them to the local calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="xhs-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in China comparison shopping. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="xhs-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="xhs-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="xhs-bullets-card">
            <div className="xhs-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="xhs-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section xhs-page xhs-navy">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Xiaohongshu, detail clarity, price and availability do much of the selling.</p>
          </div>
          <div className="xhs-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="xhs-journey-item">
                <h4 className="xhs-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right xhs-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="xhs-conv-grid">
            {conversionCards.map((c) => (
              <article className="xhs-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list xhs-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="xhs-closing xhs-closing-navy">A brand that only trades on promotions quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar in China concentrates around 618, Double 11, Chinese New Year, 38 and 520 gifting moments, and seasonal skincare and travel demand. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="xhs-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="xhs-timeline-item">
                <h4 className="xhs-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right xhs-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="xhs-ops-grid">
            {campaignCards.map((c) => (
              <article className="xhs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="xhs-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Double 11 as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Xiaohongshu growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="xhs-steps-grid">
            {steps.map((st) => (
              <article className="xhs-step-card" key={st.num}>
                <p className="xhs-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="xhs-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Xiaohongshu services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="xhs-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`xhs-compare-row${i % 2 === 1 ? " xhs-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Xiaohongshu</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="xhs-why-grid">
            {whyUs.map((w) => (
              <article className="xhs-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Xiaohongshu results &amp; case studies</h2>
            <p className="lead">Three brands in China with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="xhs-case-grid">
            {cases.map((c) => (
              <article className="xhs-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="xhs-case-sub">{c.sub}</p>
                <Image className="xhs-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="xhs-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="xhs-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="xhs-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="xhs-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="xhs-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="xhs-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="xhs-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row xhs-case-btns">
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
      <section className="section xhs-page">
        <div className="container">
          <div className="xhs-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Xiaohongshu FAQs</h2>
            <p className="lead">Eight questions that come up in most Xiaohongshu conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section xhs-page final-cta-blue xhs-cta">
        <div className="container">
          <h2>Find out what your brand could do on Xiaohongshu</h2>
          <p className="lead">Book a Xiaohongshu audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for China, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row xhs-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Xiaohongshu audit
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
