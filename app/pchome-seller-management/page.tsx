import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "PChome Seller Management Agency | Taiwan 24h Marketplace Growth",
  description: "PChome seller management for Taiwan brands: vendor onboarding readiness, Traditional Chinese catalogue content for 3C and general merchandise, 24-hour delivery operations, promotions and fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/pchome-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/pchome-seller-management/",
    siteName: "Dazzle Commerce",
    title: "PChome Seller Management Agency | Taiwan 24h Marketplace Growth",
    description: "PChome seller management for Taiwan brands: vendor onboarding readiness, Traditional Chinese catalogue content for 3C and general merchandise, 24-hour delivery operations, promotions and fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PChome Seller Management Agency | Taiwan 24h Marketplace Growth",
    description: "PChome seller management for Taiwan brands: vendor onboarding readiness, Traditional Chinese catalogue content for 3C and general merchandise, 24-hour delivery operations, promotions and fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on PChome?",
    "a": "No. PChome 24h is a curated, vendor-led model: category fit, brand authorisation, warehouse arrangements and a Taiwan business presence with local invoicing are normally expected. We prepare the range case and compliance file so you present credibly, but acceptance and timing sit with PChome."
  },
  {
    "q": "How do PChome fees and terms work?",
    "a": "Vendor terms vary by category and arrangement, and fulfilment, delivery and returns costs sit alongside any commission or margin structure agreed. We model net margin per product on the actual terms offered before any range is committed, rather than quoting generic rates."
  },
  {
    "q": "Do listings need Traditional Chinese?",
    "a": "Yes. Taiwan shoppers search by brand, model and specification in Traditional Chinese, and native copy is a ranking and trust factor. Simplified Chinese or English-only listings underperform visibly."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually specification and comparison: missing model numbers, incomplete compatibility or warranty detail, weak imagery, or price and availability that lose against established Taiwan brands."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the vendor and warehouse model agreed, but keeping the delivery promise and answering technical questions in Mandarin are judged either way. We coordinate stock, dispatch, returns, warranty and care monitoring so promises are kept."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect Taiwan labelling, product-safety and category approvals, brand authorisation and local invoicing to be evidenced during onboarding. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the PChome account and catalogue?",
    "a": "You do, always. The vendor account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run PChome alongside momo and Shopee Taiwan?",
    "a": "Yes. One catalogue and stock pool can serve several Taiwan channels, with pricing and promotions planned so channels do not undercut each other. See our momo and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-clock",
    "value": "24h",
    "label": "Delivery promise to keep"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "繁體中文",
    "label": "Native catalogue & care"
  },
  {
    "icon": "fa-solid fa-microchip",
    "value": "3C-led",
    "label": "Specification comparison"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & service"
  }
];

const heroChecks = [
  "Honest model first: vendor acceptance, category fit and warehouse arrangements sit with PChome — we build the case, and the platform decides who trades",
  "Traditional Chinese listings written for specification-led comparison, with model numbers, compatibility and warranty stated plainly",
  "Pricing modelled after fees, fulfilment, returns and campaign discounts, so a busy 11.11 is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No vendor strategy",
    "body": "Approaching PChome with a generic deck and no category-fit or warehouse case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Content not in Traditional Chinese",
    "body": "English or Simplified copy beside native listings, quietly losing trust and search visibility."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Model numbers missing",
    "body": "Titles without the model, capacity and specification terms Taiwan 3C shoppers search by."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Specification tables incomplete",
    "body": "Compatibility, dimensions and warranty detail missing, so shoppers buy the listing that states them."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on campaign days because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "24-hour promise broken",
    "body": "Stock or warehouse gaps turning a speed-led platform into late deliveries and refunds."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Pickup options ignored",
    "body": "Convenience-store pickup and payment preferences left unplanned in the offer."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Electronics returns and dead-on-arrival units unplanned in pricing, turning campaigns into losses."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Mandarin customer care",
    "body": "Technical questions answered late, denting ratings with shoppers who expect fast answers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero models out of stock in campaign weeks while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Campaign peaks missed",
    "body": "618, 11.11 and Lunar New Year arriving with no stock, content or promotion plan."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow models never marked down or re-presented, cash stuck in ageing stock."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "PChome Account Management",
    "body": "Vendor onboarding case, range planning and the weekly trading rhythm once you are live.",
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
    "title": "PChome SEO & Discovery",
    "body": "Keyword research for how Taiwan shoppers search in Traditional Chinese — brand, model and specification terms.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign events, coupons and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "618, 11.11, 12.12, Lunar New Year and Mother's Day planned with stock ready."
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
      "Category placement matched to 3C and general-merchandise browsing",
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
    "Operational monitoring — stock, dispatch, delivery performance and ratings",
    "Returns, warranty and repair coordination with root-cause tracking"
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
    "Title optimization with brand, model and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Taiwan ranges",
    "Seasonal content refreshed ahead of 618 and 11.11",
    "Competitor tracking across Taiwan marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Coupon and bundle mechanics that attach accessories and warranties",
    "Sponsored placements where eligible, tested by category"
  ],
  [
    "Campaign timing built around 618, 11.11, 12.12 and Lunar New Year",
    "Bank, payment and pickup offers coordinated with the promotion",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Budget split across PChome and other Taiwan channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Stock, dispatch and delivery performance tracking"
  ],
  [
    "Returns and warranty tracking with cause analysis by model",
    "Sell-through monitoring by line, variant and season",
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
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse, phone and notebook laid out on a desk for comparison",
    "title": "Specification comparison"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables and accessories organised in a black travel case",
    "title": "Accessories & compatibility"
  },
  {
    "img": "/images/elc-insight-retention.webp",
    "alt": "Three braided charging cables against a blue background",
    "title": "Cables & consumables"
  },
  {
    "img": "/images/noon-tile-main.webp",
    "alt": "A white games controller with coloured buttons",
    "title": "Gaming & peripherals"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Audio category edit"
  },
  {
    "img": "/images/marketplace-management-marketing-cadence-audio.webp",
    "alt": "Black over-ear headphones on a plain background",
    "title": "Headphone product imagery"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed electronics products in a store",
    "title": "Boxed range presentation"
  },
  {
    "img": "/images/daraz-tile-store.webp",
    "alt": "A person editing a headphone product photo on a monitor",
    "title": "Listing creative production"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification, compatibility and scale graphics in Traditional Chinese",
    "What's-in-the-box, warranty and service-network visuals",
    "Lifestyle context for home, gaming and work setups"
  ],
  [
    "Colour-accurate imagery across every variant",
    "618 and 11.11 campaign creative",
    "Brand presentation maintained to local retail standard",
    "Short demonstration clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Chinese search",
  "Specification check",
  "Delivery & pickup check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Taiwan ranges",
      "Range architecture, hero models beside campaign offers",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Model, compatibility and warranty clarity",
      "Stock availability kept honest in campaigns"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive Mandarin technical care",
      "24-hour delivery and pickup promises kept",
      "Returns and warranty process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Accessory and consumable replenishment",
      "Seasonal model drops shoppers return for",
      "Service quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & warehouse",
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
      "618, 11.11, 12.12 and Lunar New Year planned ahead",
      "Ranges built around seasonal and gifting demand",
      "Stock and warehouse planning against campaign demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer and coupon construction with modelled net margin",
      "Markdown cadence by model, not blanket cuts",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-model support inside campaign traffic"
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
    "body": "Onboarding readiness, category fit, catalogue quality, pricing, imagery, warehouse readiness and returns. You keep the document either way."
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
    "body": "Campaign events and visibility timed to 618 and 11.11, scaled into demand."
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
    "fit": "Vendor onboarding readiness — category-fit case, catalogue, warehouse and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants in the local language."
  },
  {
    "goal": "Improve site discovery",
    "fit": "PChome SEO in Traditional Chinese plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for 618, 11.11 and Lunar New Year."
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
    "fit": "Multi-channel strategy across PChome, momo and other Taiwan channels on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Taiwan Market Focus",
    "body": "PChome shoppers compare model, specification, price and delivery speed — we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Vendor acceptance and category fit sit with PChome; we prepare you properly and say so before you spend anything."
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
    "body": "618, 11.11 and Lunar New Year planned well ahead rather than reactively."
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
    "body": "PChome alongside momo and other Taiwan channels, with catalogue and pricing kept in harmony."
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
    "name": "Cadence Audio Taiwan",
    "sub": "PChome — headphones & audio",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones against a yellow background",
    "gallery": "Cadence specification rebuild",
    "challenge": "Strong product, thin content: model numbers buried and no compatibility detail beside local 3C brands.",
    "services": "Catalogue, imagery and campaign planning.",
    "strategy": "Rebuild listings in Traditional Chinese with full specifications and warranty detail, then plan 11.11 stock a quarter out.",
    "result": "Conversion and campaign sell-through up, with returns down on core models.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Northline Computing",
    "sub": "PChome — PC accessories",
    "img": "/images/lazada-tile-spec.webp",
    "alt": "A person reviewing an orange analytics dashboard on a laptop",
    "gallery": "Northline range and pricing review",
    "challenge": "Slow variants tying up warehouse space while hero accessories stocked out in campaign weeks.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, campaign stock planning, and bundle offers on ageing lines.",
    "result": "Stock age down and margin per campaign improved on the same range.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/campaign"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Brightpath Home Tech",
    "sub": "PChome — small appliances",
    "img": "/images/daraz-tile-spec.webp",
    "alt": "Two people reviewing product data on a desktop monitor",
    "gallery": "Brightpath deal-event creative",
    "challenge": "Sales only on campaign days, with accessories unattached and hero lines unavailable in peak weeks.",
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
    <div className="pch-card-head">
      <span className="pch-tile pch-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="pch-list-card">
      <div className="pch-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PchomeSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero pch-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-computer">PChome Seller Management</Pill>
              <h1>PChome Seller Management for Taiwan Brands</h1>
              <p className="lead">PChome 24h Shopping built its name on speed — a year-round promise of delivery within 24 hours across Taiwan — and on a 3C heritage that still shapes how shoppers compare specifications and prices there. It is a curated, vendor-led model rather than an open marketplace: range fit, warehouse readiness and Mandarin content decide who trades and who sells. We prepare brands for that bar and run the catalogue like a Taiwan retail concession, campaign calendar included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row pch-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a PChome audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="pch-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-insight-seo.webp"
                  alt="A desk setup with a monitor showing a mountain landscape and ambient lighting"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="pch-hero-stats">
                {heroStats.map((s) => (
                  <div className="pch-hero-stat" key={s.label}>
                    <span className="pch-hero-stat-icon">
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
      <section className="section pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>PChome seller challenges we solve</h2>
            <p className="lead">PChome rewards vendors who fit its range architecture and can keep a 24-hour delivery promise across Taiwan. Most stalled brands have an onboarding, specification or stock problem long before price is the issue.</p>
          </div>
          <div className="pch-prob-grid">
            {problems.map((pr) => (
              <article className="pch-prob-card" key={pr.title}>
                <span className="pch-tile pch-tile-orange pch-tile-lg">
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
      <section className="section section-soft pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our PChome services</h2>
            <p className="lead">Eight services covering the whole Taiwan operation. On PChome, vendor acceptance, specification quality and stock readiness gate everything else, so that is where the work starts.</p>
          </div>
          <div className="pch-services-grid">
            {services.map((sv) => (
              <article className="pch-service-card" key={sv.num}>
                <p className="pch-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="pch-closing">Selling across Taiwan and Asia too? See <Link href="/momo-seller-management/">momo</Link>, <Link href="/shopee-seller-management/">Shopee</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Stock availability behind the 24-hour promise and Mandarin technical care are the two things that most often hold a vendor back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="pch-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to PChome.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because vendor acceptance and specification-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="pch-ops-grid">
            {catalogCards.map((c) => (
              <article className="pch-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pch-closing">On the last few brands we took on, most listings had no complete specification table. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>PChome search &amp; organic visibility</h2>
            <p className="lead">PChome discovery mixes Traditional Chinese site search, category browsing, campaign pages and price comparison. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="pch-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>PChome advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on PChome centre on campaign events, coupons, bank and payment offers and sponsored visibility where eligible. Timing them to the Taiwan calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="pch-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in Taiwan specification shopping. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="pch-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="pch-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="pch-bullets-card">
            <div className="pch-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="pch-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section pch-page pch-navy">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on PChome, specification clarity, price and the delivery promise do much of the selling.</p>
          </div>
          <div className="pch-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="pch-journey-item">
                <h4 className="pch-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pch-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pch-conv-grid">
            {conversionCards.map((c) => (
              <article className="pch-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list pch-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="pch-closing pch-closing-navy">A brand that only trades on campaign days quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and warranty outcomes affect buyer trust and vendor standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Taiwan retail calendar concentrates around 618, 11.11, 12.12, Lunar New Year, Mother's Day and platform campaign events. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="pch-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="pch-timeline-item">
                <h4 className="pch-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pch-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pch-ops-grid">
            {campaignCards.map((c) => (
              <article className="pch-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pch-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating 11.11 as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our PChome growth process</h2>
            <p className="lead">Six steps. Vendor acceptance, Traditional Chinese catalogue quality and warehouse readiness sit at the front, because nothing else can start until the brand is approved and products can ship fast.</p>
          </div>
          <div className="pch-steps-grid">
            {steps.map((st) => (
              <article className="pch-step-card" key={st.num}>
                <p className="pch-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="pch-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>PChome services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="pch-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`pch-compare-row${i % 2 === 1 ? " pch-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for PChome</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="pch-why-grid">
            {whyUs.map((w) => (
              <article className="pch-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>PChome results &amp; case studies</h2>
            <p className="lead">Three Taiwan brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="pch-case-grid">
            {cases.map((c) => (
              <article className="pch-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="pch-case-sub">{c.sub}</p>
                <Image className="pch-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="pch-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="pch-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="pch-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="pch-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="pch-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="pch-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="pch-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row pch-case-btns">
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
      <section className="section pch-page">
        <div className="container">
          <div className="pch-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>PChome FAQs</h2>
            <p className="lead">Eight questions that come up in most PChome conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section pch-page final-cta-blue pch-cta">
        <div className="container">
          <h2>Find out what your brand could do on PChome</h2>
          <p className="lead">Book a PChome audit. We will review vendor readiness, category fit, Traditional Chinese catalogue quality, pricing, imagery, warehouse readiness and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row pch-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a PChome audit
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
