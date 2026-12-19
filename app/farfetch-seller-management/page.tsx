import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Farfetch Seller Management Agency | Luxury Marketplace Growth",
  description: "Farfetch seller management for luxury brands and boutiques: curated partner readiness, catalogue and imagery standards, cross-border pricing, fulfilment and seasonal trading.",
  alternates: { canonical: "https://dazzlecommerce.com/farfetch-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/farfetch-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Farfetch Seller Management Agency | Luxury Marketplace Growth",
    description: "Farfetch seller management for luxury brands and boutiques: curated partner readiness, catalogue and imagery standards, cross-border pricing, fulfilment and seasonal trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Farfetch Seller Management Agency | Luxury Marketplace Growth",
    description: "Farfetch seller management for luxury brands and boutiques: curated partner readiness, catalogue and imagery standards, cross-border pricing, fulfilment and seasonal trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Farfetch?",
    "a": "No. Farfetch is a curated luxury platform for brands and boutiques, and partner acceptance, category access and assortment fit sit with Farfetch. We prepare the assortment case, catalogue and presentation file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Farfetch fees and terms work?",
    "a": "Terms depend on the partner route and agreement, and commission, shipping, duties handling and returns costs vary by category and market. We model net margin per style on the actual terms offered before any assortment is committed, rather than quoting generic rates."
  },
  {
    "q": "What assortment fits Farfetch best?",
    "a": "Distinctive luxury pieces with a clear designer story — the styles a shopper cannot find identically everywhere else. If your assortment overlaps heavily with existing partners at the same prices, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and comparison: thin fit detail, weak imagery, missing sizes, or landed price that loses against other boutiques. Luxury shoppers compare quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the model agreed with Farfetch, but service standards are luxury-grade either way. We coordinate dispatch, delivery performance, returns and customer care monitoring so promises made on the listing are kept."
  },
  {
    "q": "What do we need ready before applying?",
    "a": "Expect brand or boutique credentials, assortment and pricing files, imagery to standard, and accurate stock and product data to be evidenced during onboarding. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the Farfetch account and catalogue?",
    "a": "You do, always. The partner account, catalogue and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Farfetch alongside other luxury channels?",
    "a": "Yes. One catalogue and stock pool can serve several luxury channels, with pricing and sale periods planned so channels do not undercut each other. See our Ounass and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Curated",
    "label": "Partner onboarding"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Global",
    "label": "Cross-border reach"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Full-price sell-through"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Service & dispatch"
  }
];

const heroChecks = [
  "Honest model first: Farfetch partner routes are curated — we build the brand or boutique case and assortment plan, and Farfetch decides who is accepted",
  "Catalogue and imagery held to luxury editorial standard, with size, fabric and fit detail that prevents cross-border returns",
  "Pricing modelled after commission, duties, shipping and returns by market, so global reach stays profitable"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No partner strategy",
    "body": "Approaching Farfetch with a generic line sheet and no case for why the assortment belongs in its edit."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Assortment overlap",
    "body": "Offering the same pieces, at the same prices, as every other boutique already on the platform."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Stock inaccuracy",
    "body": "Selling pieces the boutique floor already sold, then cancelling orders and damaging standing."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below luxury bar",
    "body": "Supplier packshots beside editorial photography, quietly losing the comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Thin product detail",
    "body": "Missing fabric, fit and sizing guidance that luxury shoppers need before a cross-border order."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Pricing without duties",
    "body": "Headline prices that ignore duties, taxes and shipping, then margin or conversion collapses by market."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Slow dispatch",
    "body": "Boutique-paced fulfilment against platform service expectations and promised delivery windows."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Sale dependence",
    "body": "Trading only in seasonal sale periods because full-price presentation never earned visibility."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Returns unplanned",
    "body": "International returns and size exchanges eating the margin on otherwise strong styles."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Seasonal drops late",
    "body": "New-season pieces listed after the editorial and clienteling moment has passed."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow sizes and colours never re-presented or marked down in a planned cadence."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Brand story missing",
    "body": "No designer narrative, provenance or styling context to justify a luxury price point."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Farfetch Account Management",
    "body": "Partner case, assortment planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, sizing and imagery completed to luxury editorial standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Farfetch SEO & Discovery",
    "body": "Keyword and designer-search research for how luxury shoppers browse edits and occasions.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Seasonal Sale",
    "body": "Sale-period and private-offer planning where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Drop Management",
    "body": "Pre-collections, main seasons and capsules listed in time for editorial moments."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Editorial-grade imagery and styling content that holds its own beside global houses.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Fit clarity, size availability and price transparency that complete luxury baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by style, size and market, plus a route across luxury channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Designer and category search behaviour on luxury platforms",
      "Competitor boutique assortment and price analysis",
      "Category, attribute and imagery requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with designer, style and key fabric detail clear",
      "Fit, sizing and model-worn guidance stated plainly",
      "Provenance, care and composition information complete",
      "Copy written for shoppers comparing across luxury edits"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, material",
      "Category placement matched to Farfetch edit architecture",
      "Imagery standards for editorial comparison",
      "Seasonal architecture, core icons versus seasonal pieces"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by style, size and market",
      "Returns-reason analysis feeding listing fixes",
      "Slow size and colour markdown cadence",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — partner file, brand presentation and assortment plan",
    "Catalogue maintenance, sizing data and seasonal refreshes included",
    "Pricing and competitor monitoring across luxury platforms"
  ],
  [
    "Order and dispatch coordination within platform service standards",
    "Operational monitoring — cancellations, delivery performance and returns",
    "Stock synchronisation between boutique floor, warehouse and platform"
  ],
  [
    "Seasonal sale and promotion maintenance",
    "Performance reporting on sell-through, returns and net margin by market",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from luxury shopper search behaviour",
    "Title optimization with designer and style terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category and edit placement done properly",
    "Imagery quality as a click-through factor in grids",
    "Size availability as a standing visibility input"
  ],
  [
    "Price position against comparable boutiques and platforms",
    "Seasonal content refreshed ahead of new-season drops",
    "Competitor tracking across luxury marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-period offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Capsule and exclusive-drop support separated from evergreen trading"
  ],
  [
    "Campaign timing built around new-season, sale and gifting peaks",
    "Editorial-grade creative and copy for every event",
    "Launch support for new designers entering the edit"
  ],
  [
    "Discount depth modelled against returns rate by market",
    "Channel-level budget split across Farfetch and other luxury channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Order cancellations and stock-accuracy monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by style and size",
    "Stock and sell-through monitoring by season and market",
    "Pricing monitoring across luxury competitors"
  ],
  [
    "Product-data and imagery standard maintenance",
    "Sale-period and new-season calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Clothing rails of colourful garments in a bright boutique",
    "title": "Boutique assortment presentation"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Rails of colourful clothing in a fashion boutique with a mezzanine staircase",
    "title": "Designer rail edit"
  },
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Clothing rails of colourful garments in a bright boutique",
    "title": "Global boutique edit"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets displayed on stands in a jewellery shop",
    "title": "Fine jewellery presentation"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves of skincare bottles and tubes in blue and white",
    "title": "Beauty category edit"
  },
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Clothing rails of colourful garments inside a fashion store",
    "title": "US luxury shopper edit"
  },
  {
    "img": "/images/ecommerce-creative-content-aurelia-studio.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "title": "Editorial studio imagery"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Two shoppers comparing a fashion product on a phone with a payment card in hand",
    "title": "Mobile luxury shopping"
  }
];

const creativeLists: string[][] = [
  [
    "Editorial hero imagery, not just supplier packshots",
    "Fit, fabric and scale detail that prevents returns",
    "On-model and flat-lay sets for every key style",
    "Styling context for occasion and edit placement"
  ],
  [
    "Colour-accurate imagery across every variant",
    "New-season and sale-period campaign creative",
    "Brand presentation maintained to luxury standard",
    "Short styling clips for feature-led pieces"
  ]
];

const journeyLabels = [
  "Discover",
  "Product page",
  "Size & delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable boutiques and luxury platforms",
      "Assortment architecture, icons beside seasonal heroes",
      "Sale depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives editorial grid comparison",
      "Fit, fabric and sizing clarity",
      "Size availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Dispatch promises kept across borders",
      "Duties and delivery costs explained before purchase",
      "Returns process stated plainly by market"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New-season drops shoppers return for",
      "Capsules and exclusives that reward loyal clients",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Assortment & case",
  "Catalogue ready",
  "Season launch",
  "Sale period",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Luxury Calendar",
    "items": [
      "New-season, sale and gifting peaks planned ahead",
      "Assortments built around seasonal demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by style, not blanket cuts",
      "Price monitoring across luxury channels during sale"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-designer support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after commission, duties and returns",
      "Sell-through quality from sale-period buyers",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Partner readiness, assortment fit, catalogue quality, pricing, imagery, stock accuracy and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Luxury keyword research, competitor boutique analysis, plus a margin model with commission, duties and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the fashion calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and fit detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sale periods and visibility timed to season, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Cancellations, dispatch and returns monitored weekly, then scaling — more categories, or adjacent luxury channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Partner readiness — assortment case, catalogue and presentation file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — fit guidance, imagery, titles and variants."
  },
  {
    "goal": "Improve platform discovery",
    "fit": "Farfetch SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win sale season",
    "fit": "Stock, content and offer planning for seasonal sale periods."
  },
  {
    "goal": "Protect partner standing",
    "fit": "Stock accuracy, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow sizes and colours",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across luxury channels",
    "fit": "Multi-channel strategy across Farfetch, Ounass and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-gem",
    "title": "Luxury Presentation Focus",
    "body": "Farfetch shoppers compare on designer, edit and presentation, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Farfetch; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Stock Accuracy Discipline",
    "body": "Inventory treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Cancellations, dispatch and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Fashion Calendar Discipline",
    "body": "New-season and sale periods planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, duties and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Farfetch alongside Ounass and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Maison Verre",
    "sub": "Farfetch — womenswear boutique",
    "img": "/images/cs-lumen-hero.webp",
    "alt": "Designer fashion presented in an elegant boutique setting",
    "gallery": "Maison Verre seasonal edit",
    "challenge": "Distinctive assortment, thin content: no fit guidance and imagery that lost every editorial comparison.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Rebuild listings with fit detail and editorial imagery, then plan new-season drops a quarter out.",
    "result": "Conversion and full-price sell-through up, with returns down on core styles.",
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
    "name": "Atelier Norr",
    "sub": "Farfetch — menswear & tailoring",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "A fashion collection on rails in a bright studio",
    "gallery": "Atelier Norr capsule presentation",
    "challenge": "Slow sizes tying up cash and capsule moments missed because drops were never ready.",
    "services": "Assortment operations, campaigns and analytics.",
    "strategy": "Size-level markdown cadence, capsules planned ahead, and re-presentation of aged stock.",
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
    "name": "Aurelia Accessories",
    "sub": "Farfetch — bags & small leather goods",
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "gallery": "Aurelia gifting edit creative",
    "challenge": "Sales only in sale periods, with hero styles out of stock in gifting peaks.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Gifting edit placement, peak availability planning, and promotion timing matched to the fashion calendar.",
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
    <div className="ffe-card-head">
      <span className="ffe-tile ffe-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ffe-list-card">
      <div className="ffe-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FarfetchSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ffe-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-gem">Farfetch Seller Management</Pill>
              <h1>Farfetch Seller Management for Luxury Brands & Boutiques</h1>
              <p className="lead">Farfetch connects luxury brands and independent boutiques with a global audience that shops by designer, edit and occasion — but it is a curated partner platform, not an open marketplace. Acceptance, assortment fit and presentation standards decide who trades, and stock accuracy decides who keeps selling. We prepare brands and boutiques for that bar and run the catalogue, pricing and fulfilment like a global luxury concession.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ffe-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Farfetch audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ffe-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Clothing rails with colourful garments inside a fashion studio showroom"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ffe-hero-stats">
                {heroStats.map((s) => (
                  <div className="ffe-hero-stat" key={s.label}>
                    <span className="ffe-hero-stat-icon">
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
      <section className="section ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Farfetch seller challenges we solve</h2>
            <p className="lead">Farfetch rewards a distinctive assortment presented impeccably and shipped reliably across borders. Most stalled partners have an acceptance, stock-accuracy or presentation problem long before demand is the issue.</p>
          </div>
          <div className="ffe-prob-grid">
            {problems.map((pr) => (
              <article className="ffe-prob-card" key={pr.title}>
                <span className="ffe-tile ffe-tile-orange ffe-tile-lg">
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
      <section className="section section-soft ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Farfetch services</h2>
            <p className="lead">Eight services covering the whole luxury partner operation. On Farfetch, acceptance, assortment distinction and stock accuracy gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ffe-services-grid">
            {services.map((sv) => (
              <article className="ffe-service-card" key={sv.num}>
                <p className="ffe-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ffe-closing">Selling luxury elsewhere too? See <Link href="/ounass-seller-management/">Ounass</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Stock accuracy across boutique and warehouse, and dispatch speed, are the two things that most often hold a partner back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ffe-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Farfetch.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and editorial comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="ffe-ops-grid">
            {catalogCards.map((c) => (
              <article className="ffe-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ffe-closing">On the last few luxury catalogues we reviewed, most listings had no proper fit guidance. Adding it is usually free conversion and fewer cross-border returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Farfetch search &amp; organic visibility</h2>
            <p className="lead">Farfetch discovery mixes designer search, category browsing, curated edits and seasonal sale events. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ffe-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Farfetch advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Farfetch centre on seasonal sale periods, private offers and sponsored visibility where eligible. Timing them to the fashion calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ffe-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in luxury comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ffe-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ffe-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ffe-bullets-card">
            <div className="ffe-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ffe-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ffe-page ffe-navy">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Farfetch, presentation, size availability and landed price do much of the selling.</p>
          </div>
          <div className="ffe-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ffe-journey-item">
                <h4 className="ffe-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ffe-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ffe-conv-grid">
            {conversionCards.map((c) => (
              <article className="ffe-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ffe-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ffe-closing ffe-closing-navy">A partner that only trades in sale periods quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Cancellations, dispatch performance and returns outcomes affect buyer trust and partner standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The luxury calendar concentrates around new-season drops, seasonal sale periods, gifting peaks and capsule launches. Planning assortment and stock around them decides a large share of the year.</p>
          </div>
          <div className="ffe-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ffe-timeline-item">
                <h4 className="ffe-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ffe-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ffe-ops-grid">
            {campaignCards.map((c) => (
              <article className="ffe-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ffe-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating sale season as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Farfetch growth process</h2>
            <p className="lead">Six steps. Acceptance, assortment distinction and catalogue quality sit at the front, because nothing else can start until the partner is approved and products are shoppable.</p>
          </div>
          <div className="ffe-steps-grid">
            {steps.map((st) => (
              <article className="ffe-step-card" key={st.num}>
                <p className="ffe-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ffe-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Farfetch services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="ffe-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ffe-compare-row${i % 2 === 1 ? " ffe-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Farfetch</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ffe-why-grid">
            {whyUs.map((w) => (
              <article className="ffe-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Farfetch results &amp; case studies</h2>
            <p className="lead">Three luxury brands and boutiques with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ffe-case-grid">
            {cases.map((c) => (
              <article className="ffe-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ffe-case-sub">{c.sub}</p>
                <Image className="ffe-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ffe-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ffe-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ffe-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ffe-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ffe-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ffe-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ffe-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ffe-case-btns">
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
      <section className="section ffe-page">
        <div className="container">
          <div className="ffe-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Farfetch FAQs</h2>
            <p className="lead">Eight questions that come up in most Farfetch conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ffe-page final-cta-blue ffe-cta">
        <div className="container">
          <h2>Find out what your brand could do on Farfetch</h2>
          <p className="lead">Book a Farfetch audit. We will review partner readiness, assortment fit, catalogue quality, pricing, imagery, stock accuracy and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ffe-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Farfetch audit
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
