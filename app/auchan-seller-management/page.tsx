import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Auchan Seller Management Agency | France Retail & Marketplace Growth",
  description: "Auchan seller management for brands in France: curated marketplace and retail onboarding readiness, French catalogue content, promotions, drive and delivery operations and compliance.",
  alternates: { canonical: "https://dazzlecommerce.com/auchan-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/auchan-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Auchan Seller Management Agency | France Retail & Marketplace Growth",
    description: "Auchan seller management for brands in France: curated marketplace and retail onboarding readiness, French catalogue content, promotions, drive and delivery operations and compliance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Auchan Seller Management Agency | France Retail & Marketplace Growth",
    description: "Auchan seller management for brands in France: curated marketplace and retail onboarding readiness, French catalogue content, promotions, drive and delivery operations and compliance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Auchan?",
    "a": "No. Auchan is a curated French retailer, and marketplace or supplier acceptance, category access and range fit sit with Auchan. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Auchan fees work?",
    "a": "Expect category-dependent commission on marketplace sales and possible service or fulfilment costs under the terms offered; supplier arrangements for stores are negotiated separately. We model net margin per product on the actual terms before any range is committed, rather than quoting generic rates."
  },
  {
    "q": "What do we need for France specifically?",
    "a": "Plan for an EU or French VAT setup as applicable, French-language listings and customer care, and producer-responsibility registrations — packaging and category EPR schemes, plus food labelling and traceability rules if you sell food. We map them for your range before applying."
  },
  {
    "q": "What categories fit Auchan best?",
    "a": "Lines that match how French households already shop Auchan — food and drink, home, beauty, baby, pet, electronics and seasonal among them — with a clear pack-size and price story. If your range does not fit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually content and comparison: thin specifications, unclear pack sizes, weak imagery, or price and availability that lose against established brands and own-label. Auchan shoppers compare quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles fulfilment, drive and returns?",
    "a": "That depends on the model agreed with Auchan — marketplace delivery, drive pickup and store supply all differ — but service standards are retail-grade either way. We coordinate dispatch, availability and returns monitoring so promises made on the listing are kept."
  },
  {
    "q": "Who owns the Auchan account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Auchan alongside Amazon.fr and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several French channels, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Seller onboarding"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Hypermarket",
    "label": "French reach"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Drive + delivery",
    "label": "Omnichannel demand"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Promo sell-through"
  }
];

const heroChecks = [
  "Honest model first: routes onto Auchan are curated — marketplace and retail acceptance sit with Auchan, and we build the range-fit case rather than promise a listing",
  "Catalogue written in French for shoppers comparing price, pack size and availability, with drive and delivery promises kept honest",
  "Pricing modelled after commission, fulfilment, promotions and French EPR costs, so a busy promo week is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Auchan with a generic deck and no range-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing French labelling, EPR registration or product-data detail stalling seller setup."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product and pack-size terms French shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich retail and own-label content, quietly losing comparisons."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on promo weeks because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Availability promises broken",
    "body": "Stock and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season missed",
    "body": "Rentrée, Christmas and summer peaks arriving with no stock or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Home and electronics returns unplanned in pricing, turning peak into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Questions answered late or in English only, denting ratings with French shoppers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in promo weeks while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never marked down or re-presented, cash stuck in the wrong stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Basket builders unattached",
    "body": "Refills, accessories and multipacks never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Auchan Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "French titles, pack sizes, attributes and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Auchan SEO & Discovery",
    "body": "Keyword research for how French shoppers search products, brands and pack sizes.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Promo weeks and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Promo Management",
    "body": "Rentrée, Christmas, summer and promo calendars planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and content that holds its own beside own-label ranges.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Pack-size clarity, multipack attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across French retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from French shopper search behaviour",
      "Competitor and own-label price analysis in your category",
      "Category, labelling and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "French titles with brand, product and pack size clear",
      "Full specifications, ingredients or composition where relevant",
      "Usage, care and safety information stated plainly",
      "Copy written for shoppers comparing across French retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, flavour, count",
      "Category placement matched to Auchan's range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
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
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across French retail"
  ],
  [
    "Customer service coordination in French within retail response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and promo-week maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from French shopper search behaviour",
    "Title optimization with product and pack-size terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable French retail and own-label ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across French marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Promo-week offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Multipack pricing that builds the household basket"
  ],
  [
    "Campaign timing built around rentrée, Christmas and summer",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across Auchan and other French channels",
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
    "Pricing monitoring across French retail competitors"
  ],
  [
    "Labelling, EPR and product-data maintenance",
    "Promo-week and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-insight-cro.webp",
    "alt": "Fresh vegetables including cabbage, carrots and courgettes laid out flat",
    "title": "Fresh & grocery range"
  },
  {
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Jars and pouches of pantry goods arranged on wooden shelves",
    "title": "Pantry & packaged goods"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Home & furniture imagery"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & appliances"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Skincare bottles and jars arranged on white shelves",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and resistance bands on a wooden surface",
    "title": "Sport & outdoor lines"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Home delivery"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle imagery"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Pack-size and scale graphics that prevent returns",
    "What's-in-the-box and usage visuals",
    "Lifestyle context for home and family lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Promo-week campaign and seasonal creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Drive / delivery check",
  "Repeat household purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable French retail ranges",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Pack-size and specification clarity",
      "Stock availability kept honest in promo weeks"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive French customer care",
      "Drive and delivery promises kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges households return for",
      "Refill and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Promo peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French Retail Calendar",
    "items": [
      "Rentrée, Christmas, summer and promo weeks planned ahead",
      "Ranges built around seasonal household demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across French channels during events"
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "French keyword research, competitor and own-label analysis, plus a margin model with fees and EPR costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the French retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and pack-size detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Promo weeks and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent French channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — pack sizes, imagery, French titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Auchan SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and promo planning for rentrée and Christmas."
  },
  {
    "goal": "Protect ratings",
    "fit": "French customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and multipack offers for aged stock."
  },
  {
    "goal": "Expand across France",
    "fit": "Multi-channel strategy across Auchan, Amazon.fr and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "French Retail Focus",
    "body": "Auchan shoppers compare on price, pack size and availability, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Auchan; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Pack-Size Discipline",
    "body": "Product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat household buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Promo Calendar Discipline",
    "body": "Rentrée, Christmas and promo weeks planned well ahead rather than reactively."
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
    "body": "Auchan alongside Amazon.fr and your own store, with catalogue and pricing kept in harmony."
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
    "sub": "Auchan — pantry & packaged goods",
    "img": "/images/fdb-hero.webp",
    "alt": "Rows of packaged coffee or pantry pouches on retail shelves",
    "gallery": "Verdano promo-week range",
    "challenge": "Strong product, thin content: unclear pack sizes and imagery that lost beside own-label.",
    "services": "Catalogue, imagery and promo planning.",
    "strategy": "Rebuild listings in French with pack-size clarity and retail-grade imagery, then plan promo stock a quarter out.",
    "result": "Conversion and promo sell-through up, with returns down on core lines.",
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
    "name": "Maison Clair",
    "sub": "Auchan — home & kitchen",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "Maison Clair seasonal home edit",
    "challenge": "Slow variants tying up cash and spring home moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and bundle offers on aged stock.",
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
    "name": "Petit Panier",
    "sub": "Auchan — family & seasonal gifting",
    "img": "/images/fdb-subscription.webp",
    "alt": "A gift box of croissants, strawberries and cheese on pink linen",
    "gallery": "Petit Panier seasonal gifting",
    "challenge": "Sales only on promo weeks, with multipacks unattached and hero lines unavailable at Christmas.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Multipack attachment, peak availability planning, and promo timing matched to the retail calendar.",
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
    <div className="auc-card-head">
      <span className="auc-tile auc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="auc-list-card">
      <div className="auc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AuchanSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero auc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Auchan Seller Management</Pill>
              <h1>Auchan Seller Management for Brands in France</h1>
              <p className="lead">Auchan is a French retail institution — hypermarkets, supermarkets, drive pickup and a curated online marketplace — and third-party routes onto it are selected rather than open. Range fit, French compliance and service standards decide who trades, and presentation decides who sells. We prepare brands for that bar and run the catalogue like a French retail concession, promo calendar included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row auc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Auchan audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="auc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fdb-acquisition.webp"
                  alt="A grocery flat-lay with salmon, peppers, lemon and leafy greens"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="auc-hero-stats">
                {heroStats.map((s) => (
                  <div className="auc-hero-stat" key={s.label}>
                    <span className="auc-hero-stat-icon">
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
      <section className="section auc-page">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Auchan seller challenges we solve</h2>
            <p className="lead">Auchan rewards brands that fit its range architecture and can service French households at retail speed. Most stalled sellers have an onboarding, content or availability problem long before price is the issue.</p>
          </div>
          <div className="auc-prob-grid">
            {problems.map((pr) => (
              <article className="auc-prob-card" key={pr.title}>
                <span className="auc-tile auc-tile-orange auc-tile-lg">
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
      <section className="section section-soft auc-page">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Auchan services</h2>
            <p className="lead">Eight services covering the whole French retail operation. On Auchan, acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="auc-services-grid">
            {services.map((sv) => (
              <article className="auc-service-card" key={sv.num}>
                <p className="auc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="auc-closing">Selling in France elsewhere too? See <Link href="/amazon-agency/">Amazon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft auc-page">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in promo weeks and French-language service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="auc-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Auchan.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section auc-page">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and price-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="auc-ops-grid">
            {catalogCards.map((c) => (
              <article className="auc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="auc-closing">On the last few brands we took on, most listings had no clear pack-size information. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft auc-page">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Auchan search &amp; organic visibility</h2>
            <p className="lead">Auchan discovery mixes site search, category browsing, promo weeks and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="auc-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  auc-page">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Auchan advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Auchan centre on promo weeks, seasonal campaigns and sponsored visibility where eligible. Timing them to the French retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="auc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft auc-page">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in French retail comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="auc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="auc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="auc-bullets-card">
            <div className="auc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="auc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section auc-page auc-navy">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Auchan, pack-size clarity, price and availability do much of the selling.</p>
          </div>
          <div className="auc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="auc-journey-item">
                <h4 className="auc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right auc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="auc-conv-grid">
            {conversionCards.map((c) => (
              <article className="auc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list auc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="auc-closing auc-closing-navy">A brand that only trades on promo weeks quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  auc-page">
        <div className="container">
          <div className="auc-head">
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
      <section className="section auc-page">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The French retail calendar concentrates around rentrée, Christmas, summer and promo weeks. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="auc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="auc-timeline-item">
                <h4 className="auc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right auc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="auc-ops-grid">
            {campaignCards.map((c) => (
              <article className="auc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="auc-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating rentrée as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft auc-page">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Auchan growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="auc-steps-grid">
            {steps.map((st) => (
              <article className="auc-step-card" key={st.num}>
                <p className="auc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="auc-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section auc-page">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Auchan services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="auc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`auc-compare-row${i % 2 === 1 ? " auc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft auc-page">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Auchan</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="auc-why-grid">
            {whyUs.map((w) => (
              <article className="auc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section auc-page">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Auchan results &amp; case studies</h2>
            <p className="lead">Three brands in France with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="auc-case-grid">
            {cases.map((c) => (
              <article className="auc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="auc-case-sub">{c.sub}</p>
                <Image className="auc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="auc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="auc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="auc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="auc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="auc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="auc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="auc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row auc-case-btns">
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
      <section className="section auc-page">
        <div className="container">
          <div className="auc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Auchan FAQs</h2>
            <p className="lead">Eight questions that come up in most Auchan conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section auc-page final-cta-blue auc-cta">
        <div className="container">
          <h2>Find out what your brand could do on Auchan</h2>
          <p className="lead">Book an Auchan audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row auc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Auchan audit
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
