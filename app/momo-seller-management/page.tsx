import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "momo Seller Management Agency | Taiwan Marketplace & TV Shopping Growth",
  description: "momo seller management for Taiwan brands: supplier onboarding readiness, Traditional Chinese catalogue content across beauty, home and health, campaign and TV-shopping synergy, promotions and fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/momo-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/momo-seller-management/",
    siteName: "Dazzle Commerce",
    title: "momo Seller Management Agency | Taiwan Marketplace & TV Shopping Growth",
    description: "momo seller management for Taiwan brands: supplier onboarding readiness, Traditional Chinese catalogue content across beauty, home and health, campaign and TV-shopping synergy, promotions and fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "momo Seller Management Agency | Taiwan Marketplace & TV Shopping Growth",
    description: "momo seller management for Taiwan brands: supplier onboarding readiness, Traditional Chinese catalogue content across beauty, home and health, campaign and TV-shopping synergy, promotions and fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on momo?",
    "a": "No. momo is a curated supplier model: category fit, brand authorisation and a Taiwan business presence with local invoicing and service are normally expected. We prepare the range case, catalogue and compliance file so you present credibly, but acceptance and timing sit with momo."
  },
  {
    "q": "How do momo fees and terms work?",
    "a": "Supplier terms vary by category and arrangement, with fulfilment, delivery, campaign and returns costs alongside any commission or margin structure agreed. We model net margin per product on the actual terms offered before any range is committed, rather than quoting generic rates."
  },
  {
    "q": "Do listings need Traditional Chinese?",
    "a": "Yes. Taiwan shoppers search, compare and ask questions in Traditional Chinese, and native copy with correct benefit and specification terms is a ranking and trust factor, not a courtesy."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and comparison: no routine or usage guidance, unclear set contents, weak imagery, or campaign value that loses against established Taiwan brands."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the supplier model agreed, but delivery reliability and Mandarin customer care are judged either way. We coordinate dispatch, delivery performance, returns and care monitoring so promises made on the listing are kept."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect Taiwan labelling, cosmetics, food and product-safety requirements where relevant, brand authorisation and local invoicing to be evidenced during onboarding. We map them for your range before applying."
  },
  {
    "q": "Who owns the momo account and catalogue?",
    "a": "You do, always. The supplier account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run momo alongside PChome and Shopee Taiwan?",
    "a": "Yes. One catalogue and stock pool can serve several Taiwan channels, with pricing and promotions planned so channels do not undercut each other. See our PChome and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tv",
    "value": "TV + Online",
    "label": "Cross-channel presentation"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "繁體中文",
    "label": "Native catalogue & care"
  },
  {
    "icon": "fa-solid fa-gift",
    "value": "Campaign-led",
    "label": "Points & festive peaks"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & service"
  }
];

const heroChecks = [
  "Honest model first: supplier acceptance and category fit sit with momo — we build the case and range plan, and the platform decides who trades",
  "Traditional Chinese listings written for department-store comparison, with routine, usage and gifting detail stated plainly",
  "Pricing modelled after fees, fulfilment, returns and campaign discounts, so Mother's Day and 11.11 are also profitable"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No supplier strategy",
    "body": "Approaching momo with a generic deck and no category-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Content not in Traditional Chinese",
    "body": "English or Simplified copy beside native listings, quietly losing trust and search visibility."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product, benefit and specification terms Taiwan shoppers type."
  },
  {
    "icon": "fa-solid fa-gift",
    "title": "Gifting moments unplanned",
    "body": "Mother's Day, Lunar New Year and Mid-Autumn arriving with no sets, content or stock ready."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on campaign days because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-tv",
    "title": "TV and online disconnected",
    "body": "Television exposure with no matching online range, content or stock to convert the interest."
  },
  {
    "icon": "fa-solid fa-coins",
    "title": "Points and offers ignored",
    "body": "Campaign mechanics and member offers left unplanned while competitors build them into the price story."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Beauty, home and electronics returns unplanned in pricing, turning campaigns into losses."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Mandarin customer care",
    "body": "Usage and routine questions answered late, denting ratings and repeat buying."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in campaign weeks while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Campaign peaks missed",
    "body": "618, 11.11 and 12.12 arriving with no stock, content or promotion plan."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never marked down or re-presented, cash stuck in the wrong stock."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "momo Account Management",
    "body": "Supplier onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, specifications and imagery completed properly, in the local language, before anything is promoted."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "momo SEO & Discovery",
    "body": "Keyword research for how Taiwan shoppers search in Traditional Chinese — product, benefit and brand terms.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign events, coupons, points mechanics and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Mother's Day, 618, 11.11, 12.12 and Lunar New Year planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Localised imagery and content that holds its own beside established local brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Price clarity, delivery promises and trust detail that turn product views into completed baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route into adjacent channels in the same market.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from how shoppers actually search in Traditional Chinese",
      "Competitor range and price analysis in your category",
      "Category, labelling, invoice and product-compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear",
      "Full specifications, compatibility and what-is-included detail",
      "Warranty, care and safety information stated plainly",
      "Copy written natively in Traditional Chinese, not machine-translated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to department-store style browsing",
      "Imagery and content standards matched to local comparison",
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
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance in Traditional Chinese, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across Taiwan retail"
  ],
  [
    "Customer service coordination in Mandarin, within platform response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Campaign, coupon and promotion maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Taiwan shopper search behaviour",
    "Title optimization with product and benefit terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Taiwan ranges",
    "Seasonal content refreshed ahead of Mother's Day and 11.11",
    "Competitor tracking across Taiwan marketplaces and department stores"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Coupon, points and bundle mechanics that build the basket",
    "Sponsored placements where eligible, tested by category"
  ],
  [
    "Campaign timing built around Mother's Day, 618, 11.11 and 12.12",
    "Television and online ranges coordinated so exposure converts",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Budget split across momo and other Taiwan channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Taiwan competitors"
  ],
  [
    "Labelling, invoice and product-data maintenance",
    "Campaign and festive calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-conversion.webp",
    "alt": "Skincare products arranged flat on a light surface",
    "title": "Beauty routine presentation"
  },
  {
    "img": "/images/bty-insight-seo.webp",
    "alt": "Glass side tables with beauty bottles in a bright room",
    "title": "Beauty in the home"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded clothing, glasses and accessories laid out flat",
    "title": "Fashion flat-lay imagery"
  },
  {
    "img": "/images/fur-insight-seo.webp",
    "alt": "A spacious living room with large windows and a sunset view",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/hlt-acquisition-2.webp",
    "alt": "Rows of small drawers in a traditional apothecary-style cabinet",
    "title": "Health & wellness range"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A pearl necklace displayed on a black bust",
    "title": "Jewellery & gifting"
  },
  {
    "img": "/images/fdb-insight-seo.webp",
    "alt": "Coffee beans spilling from a paper bag on a table",
    "title": "Food & daily essentials"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "White shelves holding blue and white beauty bottles",
    "title": "Beauty shelf presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Routine, usage and scale graphics in Traditional Chinese",
    "Gifting, set contents and authenticity visuals",
    "Lifestyle context for beauty, home and health lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Mother's Day and 11.11 campaign creative",
    "Brand presentation maintained to department-store standard",
    "Short demonstration clips that support television exposure"
  ]
];

const journeyLabels = [
  "Chinese search",
  "Product page",
  "Campaign & delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Taiwan ranges",
      "Range architecture, hero lines beside campaign sets",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Routine, usage and set-contents clarity",
      "Stock availability kept honest in campaigns"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive Mandarin care",
      "Delivery promises kept, returns explained",
      "Authenticity and warranty stated plainly"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Replenishment rhythms shoppers return for",
      "Seasonal and gifting drops",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Campaign event",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Taiwan Retail Calendar",
    "items": [
      "Mother's Day, 618, 11.11 and Lunar New Year planned ahead",
      "Ranges built around gifting and seasonal demand",
      "Stock and fulfilment planning against campaign demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer, coupon and points construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows, television included",
      "Imagery and title refresh ahead of peak",
      "New-line support inside campaign traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Net margin after fees, fulfilment and returns",
      "Sell-through quality from campaign buyers",
      "Learnings fed into the next seasonal plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Traditional Chinese keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Taiwan retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign events and visibility timed to Mother's Day and 11.11, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in the same market."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Supplier onboarding readiness — category-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants in the local language."
  },
  {
    "goal": "Improve site discovery",
    "fit": "momo SEO in Traditional Chinese plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Mother's Day, 618 and 11.11."
  },
  {
    "goal": "Protect ratings",
    "fit": "Customer care in the local language, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand in the market",
    "fit": "Multi-channel strategy across momo, PChome and other Taiwan channels on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Taiwan Market Focus",
    "body": "momo shoppers compare presentation, campaign value and trust like department-store customers — we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Supplier acceptance and category fit sit with momo; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Native-Language Content",
    "body": "Listings and customer care written for local shoppers, not translated as an afterthought."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Taiwan Calendar Discipline",
    "body": "Mother's Day, 618 and 11.11 planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after platform fees, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "momo alongside PChome and other Taiwan channels, with catalogue and pricing kept in harmony."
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
    "name": "Lumen Atelier",
    "sub": "momo — fashion & accessories",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "A clothing rail with neutral garments in a bright studio",
    "gallery": "Lumen seasonal range edit",
    "challenge": "Slow variants tying up cash and seasonal drops missing Mother's Day because sets were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, gifting sets planned a season ahead, and bundle offers on aged stock.",
    "result": "Aged stock cleared faster and margin per season improved on the same range.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Aurelia Beauty Taiwan",
    "sub": "momo — skincare & beauty",
    "img": "/images/bty-socialproof.webp",
    "alt": "A woman applying makeup in front of a ring light",
    "gallery": "Aurelia routine and live content",
    "challenge": "Strong product, thin content: no routine guidance and imagery that lost every grid comparison.",
    "services": "Catalogue, imagery and campaign planning.",
    "strategy": "Rebuild listings in Traditional Chinese with routine order and set contents, then plan Mother's Day stock ahead.",
    "result": "Conversion and campaign sell-through up, with larger baskets on sets.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Hartfield Home Taiwan",
    "sub": "momo — home & living",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Hartfield campaign creative",
    "challenge": "Sales only on campaign days, with accessories unattached and hero lines out of stock in peak weeks.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, campaign availability planning, and promotion timing matched to the Taiwan calendar.",
    "result": "Steadier full-price sales and larger baskets through peak.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Higher",
        "label": "Peak availability"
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
    <div className="mom-card-head">
      <span className="mom-tile mom-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mom-list-card">
      <div className="mom-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MomoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mom-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-tv">momo Seller Management</Pill>
              <h1>momo Seller Management for Taiwan Brands</h1>
              <p className="lead">momo grew out of Fubon TV shopping into one of Taiwan's largest online retailers, and that heritage still shows: beauty, home, health and daily essentials presented like a department store, with campaigns, points and television working together. It is a curated supplier model rather than an open marketplace, and content is expected in Traditional Chinese with local service behind it. We prepare brands for that bar and run the catalogue like a Taiwan department-store concession, campaign calendar included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mom-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a momo audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mom-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/lazada-tile-live.webp"
                  alt="A television studio set with cameras and presenters under stage lighting"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mom-hero-stats">
                {heroStats.map((s) => (
                  <div className="mom-hero-stat" key={s.label}>
                    <span className="mom-hero-stat-icon">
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
      <section className="section mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>momo seller challenges we solve</h2>
            <p className="lead">momo rewards suppliers who fit its department-store mix and can present beauty, home and health ranges to a loyal, campaign-aware audience. Most stalled brands have an onboarding, content or campaign problem long before price is the issue.</p>
          </div>
          <div className="mom-prob-grid">
            {problems.map((pr) => (
              <article className="mom-prob-card" key={pr.title}>
                <span className="mom-tile mom-tile-orange mom-tile-lg">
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
      <section className="section section-soft mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our momo services</h2>
            <p className="lead">Eight services covering the whole Taiwan operation. On momo, supplier acceptance, Traditional Chinese presentation and campaign readiness gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mom-services-grid">
            {services.map((sv) => (
              <article className="mom-service-card" key={sv.num}>
                <p className="mom-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mom-closing">Selling across Taiwan too? See <Link href="/pchome-seller-management/">PChome</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Campaign availability and Mandarin customer care are the two things that most often hold a supplier back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mom-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to momo.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because supplier acceptance and department-store comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="mom-ops-grid">
            {catalogCards.map((c) => (
              <article className="mom-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mom-closing">On the last few brands we took on, most beauty listings never explained the routine. Adding usage order and gifting detail is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>momo search &amp; organic visibility</h2>
            <p className="lead">momo discovery mixes Traditional Chinese site search, category browsing, campaign pages and television exposure. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mom-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>momo advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on momo centre on campaign events, coupons, points, bank offers and television synergy. Timing them to the Taiwan calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mom-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in department-store comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mom-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mom-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mom-bullets-card">
            <div className="mom-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mom-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mom-page mom-navy">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on momo, presentation, gifting clarity and campaign value do much of the selling.</p>
          </div>
          <div className="mom-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mom-journey-item">
                <h4 className="mom-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mom-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mom-conv-grid">
            {conversionCards.map((c) => (
              <article className="mom-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mom-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mom-closing mom-closing-navy">A brand that only trades on campaign days quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and supplier standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Taiwan retail calendar concentrates around Mother's Day, 618, 11.11, 12.12, Lunar New Year and Mid-Autumn. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="mom-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mom-timeline-item">
                <h4 className="mom-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mom-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mom-ops-grid">
            {campaignCards.map((c) => (
              <article className="mom-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mom-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Mother's Day as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our momo growth process</h2>
            <p className="lead">Six steps. Supplier acceptance, Traditional Chinese catalogue quality and campaign readiness sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="mom-steps-grid">
            {steps.map((st) => (
              <article className="mom-step-card" key={st.num}>
                <p className="mom-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mom-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>momo services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="mom-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mom-compare-row${i % 2 === 1 ? " mom-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for momo</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mom-why-grid">
            {whyUs.map((w) => (
              <article className="mom-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>momo results &amp; case studies</h2>
            <p className="lead">Three Taiwan brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mom-case-grid">
            {cases.map((c) => (
              <article className="mom-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mom-case-sub">{c.sub}</p>
                <Image className="mom-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mom-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mom-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mom-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mom-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mom-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mom-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mom-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mom-case-btns">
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
      <section className="section mom-page">
        <div className="container">
          <div className="mom-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>momo FAQs</h2>
            <p className="lead">Eight questions that come up in most momo conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mom-page final-cta-blue mom-cta">
        <div className="container">
          <h2>Find out what your brand could do on momo</h2>
          <p className="lead">Book a momo audit. We will review supplier readiness, category fit, Traditional Chinese catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mom-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a momo audit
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
