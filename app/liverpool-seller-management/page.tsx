import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "Liverpool Seller Management Agency | Mexico Department Store Growth",
  description: "Liverpool seller management for brands in Mexico: curated marketplace onboarding, Spanish catalogue content, department-store merchandising, promotions and fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/liverpool-seller-management/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/liverpool-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Liverpool Seller Management Agency | Mexico Department Store Growth",
    description: "Liverpool seller management for brands in Mexico: curated marketplace onboarding, Spanish catalogue content, department-store merchandising, promotions and fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Liverpool Seller Management Agency | Mexico Department Store Growth",
    description: "Liverpool seller management for brands in Mexico: curated marketplace onboarding, Spanish catalogue content, department-store merchandising, promotions and fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Liverpool?",
    "a": "No. Liverpool is a curated Mexican retailer, not an open marketplace: acceptance, category access and range fit sit with Liverpool, and some categories are invite-led. We prepare the range case, Spanish catalogue and compliance file so you present credibly, but acceptance is not guaranteed and neither is a start date."
  },
  {
    "q": "How do Liverpool fees work?",
    "a": "Expect category-dependent commission and possible fulfilment, returns or promotional costs under the terms offered to you; rates are agreed per seller and category rather than published as one flat tariff. We model net margin per product in pesos on the actual terms before any range is committed."
  },
  {
    "q": "What do we need for Mexico specifically?",
    "a": "Plan for a Mexican entity with an RFC tax registration, Spanish-language listings and customer care, local invoicing and consumer-law compliance, and fulfilment into Liverpool’s delivery and click-and-collect expectations, whether stock sits with you or moves through an agreed route. We map the requirements for your range before applying, including labelling and import rules where they apply."
  },
  {
    "q": "What categories fit Liverpool best?",
    "a": "Fashion, beauty, home, furniture and consumer technology with clear sizing, specification or shade information and imagery that survives comparison. Lines outside that architecture rarely fit; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and trust clarity: missing size, specification or material detail, weak imagery, or delivery and returns terms that lose against established brands. Liverpool shoppers are department-store shoppers comparing brands, sizes and seasonal edits, and thin listings lose that comparison quietly."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "That depends on the model agreed with Liverpool, but the promise on the listing has to match the experience at the door. We coordinate fulfilment into Liverpool’s delivery and click-and-collect expectations, whether stock sits with you or moves through an agreed route, and track returns by reason so listing fixes follow."
  },
  {
    "q": "Who owns the Liverpool account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Liverpool alongside other Mexico channels?",
    "a": "Yes. One catalogue and stock pool can serve several channels — Liverpool, Palacio de Hierro, Amazon Mexico and Mercado Libre — with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Seller onboarding"
  },
  {
    "icon": "fa-solid fa-shirt",
    "value": "Brand-led",
    "label": "Department-store range"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Spanish",
    "label": "Catalogue & care"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Steadier",
    "label": "Season sell-through"
  }
];

const heroChecks = [
  "Honest model first: Liverpool access is curated — category fit and presentation decide acceptance, Liverpool makes that call, and it is not guaranteed",
  "Catalogue written in Spanish for department-store shoppers comparing brands, sizes and seasonal edits, with delivery and returns promises kept honest",
  "Pricing modelled after commission, fulfilment and returns — and with the reality that department-store credit and months-without-interest offers (meses sin intereses) shape how big-ticket items are bought"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Liverpool with a generic deck and no category-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Entity & compliance gaps",
    "body": "No a Mexican entity ready, or labelling and invoicing gaps stalling seller setup."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product terms Mexico shoppers type in Spanish."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich department content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during El Buen Fin and sale events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Venta nocturna, hot sale, el buen fin and christmas arriving with no stock, content or promotion plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Size, fit and change-of-mind returns unplanned in pricing and content."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Size, delivery and warranty questions answered late or not in Spanish."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines and core sizes out of stock in peak while slow variants tie up cash."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "End-of-season lines never marked down or re-presented, cash stuck in old stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Add-ons unattached",
    "body": "Accessories, care products and complementary lines never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Liverpool Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Spanish titles, attributes, sizing and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Liverpool SEO & Discovery",
    "body": "Keyword research for how Mexico shoppers search your category in Spanish.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "El Buen Fin and seasonal events plus sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Venta nocturna, hot sale, el buen fin and christmas planned with stock and content ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and detail graphics that survive comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Presentation clarity, add-on attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across Mexico retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Mexico shopper search behaviour in Spanish",
      "Competitor range and price analysis in your category",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Spanish titles with brand, product and key detail clear",
      "Full size, material, specification and compatibility detail",
      "Delivery, returns and warranty information up front",
      "Copy written for department-store shoppers comparing brands, sizes and seasonal edits"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to Liverpool’s range architecture",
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
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Mexico retail"
  ],
  [
    "Customer service coordination in Spanish within retail response standards",
    "Operational monitoring — dispatch, delivery, returns and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Mexico shopper search behaviour",
    "Title optimization with Spanish product terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Mexico ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Liverpool, Palacio de Hierro, Amazon Mexico and Mercado Libre"
  ]
];

const paidLists: string[][] = [
  [
    "Event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and complementary lines"
  ],
  [
    "Campaign timing built around Venta Nocturna, Hot Sale, El Buen Fin and Christmas",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Channel-level budget split across Liverpool and other Mexico channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, delivery and returns performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Mexico competitors"
  ],
  [
    "Entity, tax and product-data maintenance",
    "El Buen Fin and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "title": "Fashion range presentation"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty department range"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Technology & audio range"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Furniture lifestyle imagery"
  },
  {
    "img": "/images/usa-ind-beauty.webp",
    "alt": "Pastel beauty bottles and jars on wooden shelves",
    "title": "Beauty shelf presentation"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "Smartphone used for mobile shopping",
    "title": "Mobile-first product pages"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Order packing & dispatch"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Size, fit and detail graphics that prevent returns",
    "Material, shade and what’s-included visuals",
    "Lifestyle context for seasonal lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "El Buen Fin and peak-season campaign creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Browse & search",
  "Compare & check",
  "Buy with confidence",
  "Come back next season"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Mexico ranges",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, specification and material clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive Spanish customer care",
      "Delivery and returns promises kept",
      "Payment and credit terms explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges shoppers return for",
      "Replenishment and complementary lines",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "El Buen Fin peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Mexico Retail Calendar",
    "items": [
      "Venta nocturna, hot sale, el buen fin and christmas planned ahead",
      "Ranges built around seasonal demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across Mexico channels during events"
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
      "Net margin after fees, delivery and returns",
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Spanish keyword research, competitor range analysis, plus a margin model with fees, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Mexico retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent Mexico channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, sizing, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Liverpool SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for El Buen Fin and seasonal events."
  },
  {
    "goal": "Protect ratings",
    "fit": "Spanish customer care, delivery discipline and promises kept."
  },
  {
    "goal": "Clear end-of-season lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Mexico",
    "fit": "Multi-channel strategy across Liverpool, Palacio de Hierro, Amazon Mexico and Mercado Libre on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Mexico Retail Focus",
    "body": "Liverpool shoppers are department-store shoppers comparing brands, sizes and seasonal edits, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Liverpool; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Venta nocturna, hot sale, el buen fin and christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Liverpool alongside other Mexico channels, with catalogue and pricing kept in harmony."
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
    "name": "Casa Serena",
    "sub": "Liverpool — home & living",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "gallery": "Casa Serena seasonal home edit",
    "challenge": "Strong product, thin content: missing detail and imagery that lost every comparison.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings in Spanish with full detail and retail-grade imagery, then plan El Buen Fin stock a quarter out.",
    "result": "Conversion and peak sell-through up, with returns down on core lines.",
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
    "name": "Atelier Norte",
    "sub": "Liverpool — womenswear",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "gallery": "Atelier Norte size-and-fit rebuild",
    "challenge": "Slow variants tying up cash and seasonal moments missed because drops were never ready.",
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
    "name": "Piel Clara",
    "sub": "Liverpool — beauty",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare oil bottles and a cream jar among dried leaves",
    "gallery": "Piel Clara beauty routine content",
    "challenge": "Sales only on deal events, with add-ons unattached and hero lines unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Add-on attachment, peak availability planning, and promotion timing matched to the retail calendar.",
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
    <div className="liv-card-head">
      <span className="liv-tile liv-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="liv-list-card">
      <div className="liv-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LiverpoolSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero liv-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Liverpool Seller Management</Pill>
              <h1>Liverpool Seller Management for Brands in Mexico</h1>
              <p className="lead">Liverpool is one of Mexico’s best-known department store groups, and its online marketplace extends that curated, brand-led assortment rather than opening the doors to every seller. Fashion, beauty, home and technology brands are judged on range fit, presentation and service before price enters the conversation. We prepare brands for that department-store bar and run the catalogue in Spanish, season by season.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row liv-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Liverpool audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="liv-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-commerce-mall.webp"
                  alt="Interior of a large multi-level shopping mall"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="liv-hero-stats">
                {heroStats.map((s) => (
                  <div className="liv-hero-stat" key={s.label}>
                    <span className="liv-hero-stat-icon">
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
      <section className="section liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Liverpool seller challenges we solve</h2>
            <p className="lead">Liverpool rewards brands that fit its curated range architecture and can match its service expectations in Mexico. Most stalled sellers have an onboarding, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="liv-prob-grid">
            {problems.map((pr) => (
              <article className="liv-prob-card" key={pr.title}>
                <span className="liv-tile liv-tile-orange liv-tile-lg">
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
      <section className="section section-soft liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Liverpool services</h2>
            <p className="lead">Eight services covering the whole Mexico retail operation. On Liverpool, acceptance, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="liv-services-grid">
            {services.map((sv) => (
              <article className="liv-service-card" key={sv.num}>
                <p className="liv-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="liv-closing">Selling in Mexico elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider Mexico picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and delivery and returns reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="liv-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Liverpool.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and comparison-led shopping both judge the listing before the shopper does.</p>
          </div>
          <div className="liv-ops-grid">
            {catalogCards.map((c) => (
              <article className="liv-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="liv-closing">On the last few Mexico brands we took on, most listings had no size, material or delivery detail worth the name. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Liverpool search &amp; organic visibility</h2>
            <p className="lead">Liverpool discovery mixes site search, category browsing, seasonal edits and promotional events. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="liv-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Liverpool advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Liverpool centre on Venta Nocturna, Hot Sale, El Buen Fin and Christmas and sponsored visibility where eligible. Timing them to the Mexico retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="liv-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when department-store shoppers comparing brands, sizes and seasonal edits compare. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="liv-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="liv-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="liv-bullets-card">
            <div className="liv-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="liv-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section liv-page liv-navy">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Liverpool, presentation clarity, price and service do much of the selling.</p>
          </div>
          <div className="liv-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="liv-journey-item">
                <h4 className="liv-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right liv-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="liv-conv-grid">
            {conversionCards.map((c) => (
              <article className="liv-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list liv-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="liv-closing liv-closing-navy">A brand that only trades during El Buen Fin quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  liv-page">
        <div className="container">
          <div className="liv-head">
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
      <section className="section liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Mexico retail calendar concentrates around Venta Nocturna, Hot Sale, El Buen Fin and Christmas. Planning range, stock and delivery capacity around them decides a large share of the year.</p>
          </div>
          <div className="liv-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="liv-timeline-item">
                <h4 className="liv-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right liv-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="liv-ops-grid">
            {campaignCards.map((c) => (
              <article className="liv-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="liv-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating El Buen Fin as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Liverpool growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable — and approval is never ours to promise.</p>
          </div>
          <div className="liv-steps-grid">
            {steps.map((st) => (
              <article className="liv-step-card" key={st.num}>
                <p className="liv-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="liv-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Liverpool services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="liv-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`liv-compare-row${i % 2 === 1 ? " liv-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Liverpool</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="liv-why-grid">
            {whyUs.map((w) => (
              <article className="liv-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Liverpool results &amp; case studies</h2>
            <p className="lead">Three brands in Mexico with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="liv-case-grid">
            {cases.map((c) => (
              <article className="liv-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="liv-case-sub">{c.sub}</p>
                <Image className="liv-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="liv-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="liv-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="liv-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="liv-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="liv-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="liv-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="liv-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row liv-case-btns">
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
      <section className="section liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Liverpool FAQs</h2>
            <p className="lead">Eight questions that come up in most Liverpool conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section liv-page final-cta-blue liv-cta">
        <div className="container">
          <h2>Find out what your brand could do on Liverpool</h2>
          <p className="lead">Book a Liverpool audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row liv-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Liverpool audit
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
