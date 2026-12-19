import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "SSENSE Seller Management Agency | Designer Fashion Growth",
  description: "SSENSE seller management for designer and streetwear brands: buying-team readiness, editorial presentation, seasonal drops, sale cadence and full-price sell-through.",
  alternates: { canonical: "https://dazzlecommerce.com/ssense-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ssense-seller-management/",
    siteName: "Dazzle Commerce",
    title: "SSENSE Seller Management Agency | Designer Fashion Growth",
    description: "SSENSE seller management for designer and streetwear brands: buying-team readiness, editorial presentation, seasonal drops, sale cadence and full-price sell-through.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SSENSE Seller Management Agency | Designer Fashion Growth",
    description: "SSENSE seller management for designer and streetwear brands: buying-team readiness, editorial presentation, seasonal drops, sale cadence and full-price sell-through.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on SSENSE?",
    "a": "No. SSENSE is a curated designer retailer that buys through its own team, and brand acceptance, category access and seasonal assortment sit with SSENSE. We prepare the brand case, assortment and presentation file so you present credibly, but we cannot guarantee being stocked or a start date."
  },
  {
    "q": "How do SSENSE fees and terms work?",
    "a": "Terms depend on the wholesale partnership agreed, and margin, markdown arrangements, delivery and returns vary by brand and category. We model net margin per style on the actual terms offered before any seasonal buy is committed, rather than quoting generic rates."
  },
  {
    "q": "What brands fit SSENSE best?",
    "a": "Designer and streetwear labels with a distinct point of view and seasonal depth — the pieces its audience cannot find identically everywhere else. If your range has no clear cultural edit, we will tell you before you spend on an approach."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and comparison: thin fit detail, imagery that clashes with the grid, missing sizes, or price architecture that loses against neighbouring labels. Designer shoppers compare quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the partnership model agreed with SSENSE, but service standards are designer-retail grade either way. We coordinate deliveries, content supply, returns analysis and presentation monitoring so promises made on the listing are kept."
  },
  {
    "q": "What do we need ready before approaching?",
    "a": "Expect brand credentials, seasonal line sheets and pricing, imagery to standard, and accurate product and delivery data to be evidenced during discussions. We map them for your range before approaching rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the brand relationship and catalogue?",
    "a": "You do, always. The brand, catalogue and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run SSENSE alongside other designer channels?",
    "a": "Yes. One catalogue and stock pool can serve several designer channels, with pricing, exclusives and sale cadence planned so channels do not undercut each other. See our Grailed and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Curated",
    "label": "Buying-team selection"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Cultural",
    "label": "Designer & streetwear"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Full-price sell-through"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Brand presentation"
  }
];

const heroChecks = [
  "Honest model first: SSENSE buys through its own team — we build the brand case, seasonal assortment and margin story, and SSENSE decides who is stocked",
  "Presentation held to its editorial standard, with fit, fabric and styling detail that survives the white grid",
  "Seasonal planning around drops and sale cadence, modelled after wholesale terms and returns"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No buying-team strategy",
    "body": "Approaching SSENSE with a generic deck and no case for where the brand sits in its designer mix."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Point of view unclear",
    "body": "A range that could sit anywhere, offered to a platform whose audience buys a specific cultural edit."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Seasonal range gaps",
    "body": "Statement pieces with no depth in the sizes, colours and carryover styles shoppers reorder."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery off-grid",
    "body": "Lifestyle shots that clash with the stark product presentation shoppers compare against."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Thin product detail",
    "body": "Missing fabric, fit and sizing guidance that designer shoppers need before ordering."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Wholesale margin unmodelled",
    "body": "Terms accepted without modelling markdown cadence, returns and seasonal sell-through risk."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Drop windows missed",
    "body": "Seasonal shipments arriving after the editorial and social moment has passed."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Sale dependence",
    "body": "Sell-through only once sale deepens because full-price presentation never earned demand."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Exclusives unplanned",
    "body": "No capsules or exclusive colourways to give SSENSE shoppers something unavailable elsewhere."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Editorial moments missed",
    "body": "Features, interviews and seasonal edits passing with no brand assets ready."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow styles never re-presented, swapped or planned out of the next buy."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Brand story missing",
    "body": "No designer narrative or cultural context to justify a place beside established labels."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "SSENSE Account Management",
    "body": "Brand case, seasonal assortment planning and the trading rhythm once stocked.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, sizing and imagery completed to editorial standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "SSENSE SEO & Discovery",
    "body": "Keyword and designer-search research for how shoppers browse categories and edits.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Sale Cadence",
    "body": "Sale-period planning where eligible, modelled against net margin and brand equity.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Drop, Capsule & Exclusive Planning",
    "body": "Seasonal drops, capsules and exclusive pieces timed to the buy."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Grid-ready product imagery and editorial content that holds its own beside global labels.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Fit clarity, size availability and styling that complete designer baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by style, size and season, plus a route across designer channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Designer and category search behaviour among SSENSE shoppers",
      "Competitor label assortment and price analysis in the mix",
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
      "Copy written for shoppers comparing across designer edits"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, material",
      "Category placement matched to SSENSE edit architecture",
      "Imagery standards for white-grid comparison",
      "Seasonal architecture, carryover icons versus seasonal pieces"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by style, size and season",
      "Returns-reason analysis feeding listing fixes",
      "Slow style re-presentation and next-buy planning",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — brand file, presentation and seasonal assortment plan",
    "Catalogue maintenance, sizing data and seasonal refreshes included",
    "Pricing and competitor monitoring across designer platforms"
  ],
  [
    "Delivery-window and shipment coordination to agreed standards",
    "Operational monitoring — sell-through, returns and size availability",
    "Content and imagery supply aligned to each seasonal drop"
  ],
  [
    "Capsule, exclusive and sale-period maintenance",
    "Performance reporting on sell-through, returns and net margin by season",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from designer shopper search behaviour",
    "Title optimization with designer and style terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category and edit placement done properly",
    "Imagery quality as a click-through factor in grids",
    "Size availability as a standing visibility input"
  ],
  [
    "Price position against comparable designer platforms",
    "Seasonal content refreshed ahead of new-season drops",
    "Competitor tracking across designer marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-period offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Capsule and exclusive support separated from evergreen trading"
  ],
  [
    "Campaign timing built around drops, sale and gifting peaks",
    "Editorial-grade creative and copy for every event",
    "Launch support for new labels entering the mix"
  ],
  [
    "Discount depth modelled against returns rate and brand equity",
    "Channel-level budget split across SSENSE and other designer channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Sell-through and size-availability monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Delivery-window and shipment performance tracking"
  ],
  [
    "Returns tracking with cause analysis by style and size",
    "Stock and sell-through monitoring by season",
    "Pricing monitoring across designer competitors"
  ],
  [
    "Product-data and imagery standard maintenance",
    "Sale-period and drop calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Clothing rails of colourful garments in a bright boutique",
    "title": "Designer assortment presentation"
  },
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Clothing rails of colourful garments inside a fashion store",
    "title": "North American designer edit"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Clothing rails of colourful garments inside a fashion studio",
    "title": "Montreal studio rail"
  },
  {
    "img": "/images/ebay-tile-main.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Grid-ready product styling"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "A necklace and ring photographed in close detail",
    "title": "Fabric and detail close-ups"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Clothing store interior with rails of colourful garments",
    "title": "International shopper edit"
  },
  {
    "img": "/images/ecommerce-creative-content-aurelia-studio.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "title": "Editorial studio imagery"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Two shoppers comparing a fashion product on a phone with a payment card in hand",
    "title": "Mobile designer shopping"
  }
];

const creativeLists: string[][] = [
  [
    "Grid-ready hero imagery, not just wholesale packshots",
    "Fit, fabric and scale detail that prevents returns",
    "On-model and flat-lay sets for every key style",
    "Styling context for editorial and edit placement"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Drop and sale-period campaign creative",
    "Brand presentation maintained to editorial standard",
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
      "Price against comparable designer platforms",
      "Assortment architecture, icons beside seasonal heroes",
      "Sale depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives white-grid comparison",
      "Fit, fabric and sizing clarity",
      "Size availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Delivery promises kept season after season",
      "Returns process explained before purchase",
      "Quality and provenance stated plainly"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Exclusives and capsules that reward loyal shoppers",
      "Point of view that earns the second purchase"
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
    "title": "Designer Calendar",
    "items": [
      "Drops, sale and gifting peaks planned ahead",
      "Assortments built around seasonal demand",
      "Delivery planning against drop and peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by style, not blanket cuts",
      "Price monitoring across designer channels during sale"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-label support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after wholesale terms and returns",
      "Sell-through quality from sale-period buyers",
      "Learnings fed into the next seasonal buy"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Partnership readiness, edit fit, catalogue quality, pricing, imagery, delivery capability and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Designer keyword research, competitor mix analysis, plus a margin model with wholesale terms and returns in it."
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
    "body": "Sale cadence, capsules and visibility timed to season, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Sell-through, delivery and returns monitored weekly, then scaling — more categories, or adjacent designer channels."
  }
];

const fitRows = [
  {
    "goal": "Get stocked and launch",
    "fit": "Partnership readiness — brand case, seasonal assortment and presentation file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — fit guidance, imagery, titles and variants."
  },
  {
    "goal": "Improve platform discovery",
    "fit": "SSENSE SEO plus category placement and attribute completeness."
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
    "goal": "Protect the next buy",
    "fit": "Sell-through discipline, delivery windows and presentation kept to standard."
  },
  {
    "goal": "Clear slow styles",
    "fit": "Markdown cadence, re-presentation and next-buy planning for aged stock."
  },
  {
    "goal": "Expand across designer channels",
    "fit": "Multi-channel strategy across SSENSE, Grailed and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-gem",
    "title": "Editorial Grid Focus",
    "body": "SSENSE shoppers compare on designer, point of view and presentation, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Stocking decisions sit with the SSENSE buying team; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Seasonal Assortment Discipline",
    "body": "The buy treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Next Buy",
    "body": "Sell-through, delivery and returns monitored weekly, because buyers reorder what performs."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Fashion Calendar Discipline",
    "body": "Drops and sale periods planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after wholesale terms and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "SSENSE alongside Grailed and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Kaito Studio",
    "sub": "SSENSE — avant-garde womenswear",
    "img": "/images/fsh-hero.webp",
    "alt": "Clothing rails with colourful garments inside a fashion studio showroom",
    "gallery": "Kaito Studio seasonal edit",
    "challenge": "Distinct point of view, thin content: no fit guidance and imagery that clashed with the grid.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Rebuild listings with fit detail and grid-ready imagery, then plan drops a quarter out.",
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
    "name": "Northline Denim Co.",
    "sub": "SSENSE — denim & streetwear",
    "img": "/images/fsh-conversion.webp",
    "alt": "Clothing rails of colourful dresses and shirts in a fashion studio",
    "gallery": "Northline capsule presentation",
    "challenge": "Slow sizes tying up cash and capsule moments missed because deliveries were never ready.",
    "services": "Assortment operations, campaigns and analytics.",
    "strategy": "Size-level planning, capsules prepared ahead, and re-presentation of aged stock.",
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
    "sub": "SSENSE — bags & small leather goods",
    "img": "/images/shopee-case-aurelia.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "gallery": "Aurelia gifting edit creative",
    "challenge": "Sales only deep in sale, with hero styles unavailable in gifting peaks.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Gifting edit placement, peak availability planning, and sale timing matched to the fashion calendar.",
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
    <div className="ssn-card-head">
      <span className="ssn-tile ssn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ssn-list-card">
      <div className="ssn-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SsenseSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ssn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-gem">SSENSE Seller Management</Pill>
              <h1>SSENSE Seller Management for Designer & Streetwear Brands</h1>
              <p className="lead">SSENSE is the Montreal-born designer platform where luxury, streetwear and avant-garde labels sit in one stark editorial grid, read by a young, culture-led audience. There is no open seller sign-up: its buying team chooses every brand, and presentation on that white grid decides who sells. We prepare brands for that conversation and support the drops, content and sale cadence that keep a partnership growing.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ssn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SSENSE audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ssn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-insight-conversion.webp"
                  alt="Sneakers beside a folded hoodie on a plain background"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ssn-hero-stats">
                {heroStats.map((s) => (
                  <div className="ssn-hero-stat" key={s.label}>
                    <span className="ssn-hero-stat-icon">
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
      <section className="section ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>SSENSE brand challenges we solve</h2>
            <p className="lead">SSENSE rewards brands with a distinct point of view, clean seasonal delivery and product that reads instantly in an editorial grid. Most stalled approaches have a positioning or presentation problem long before product quality is the issue.</p>
          </div>
          <div className="ssn-prob-grid">
            {problems.map((pr) => (
              <article className="ssn-prob-card" key={pr.title}>
                <span className="ssn-tile ssn-tile-orange ssn-tile-lg">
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
      <section className="section section-soft ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our SSENSE services</h2>
            <p className="lead">Eight services covering the whole designer wholesale partnership. With SSENSE, buying-team fit, point of view and grid presentation gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ssn-services-grid">
            {services.map((sv) => (
              <article className="ssn-service-card" key={sv.num}>
                <p className="ssn-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ssn-closing">Selling designer fashion elsewhere too? See <Link href="/grailed-seller-management/">Grailed</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Seasonal delivery discipline and grid presentation quality are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ssn-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to SSENSE.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because buying-team judgement and grid comparison both assess the listing before the shopper does.</p>
          </div>
          <div className="ssn-ops-grid">
            {catalogCards.map((c) => (
              <article className="ssn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ssn-closing">On the last few designer catalogues we reviewed, most listings had no proper fit guidance. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>SSENSE search &amp; organic visibility</h2>
            <p className="lead">SSENSE discovery mixes designer search, category browsing, editorial features and sale events. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ssn-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>SSENSE advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around SSENSE centre on sale cadence, editorial features and sponsored visibility where eligible. Timing them to the fashion calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ssn-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in designer comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ssn-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ssn-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ssn-bullets-card">
            <div className="ssn-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ssn-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ssn-page ssn-navy">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on SSENSE, grid presentation, size availability and point of view do much of the selling.</p>
          </div>
          <div className="ssn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ssn-journey-item">
                <h4 className="ssn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ssn-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ssn-conv-grid">
            {conversionCards.map((c) => (
              <article className="ssn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ssn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ssn-closing ssn-closing-navy">A brand that only trades deep in sale quietly trains shoppers to wait. Building full-price demand is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Sell-through, delivery performance and returns outcomes affect buyer confidence and the next seasonal buy directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The designer calendar concentrates around seasonal drops, sale cadence, gifting peaks and exclusive capsules. Planning assortment and deliveries around them decides a large share of the year.</p>
          </div>
          <div className="ssn-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ssn-timeline-item">
                <h4 className="ssn-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ssn-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ssn-ops-grid">
            {campaignCards.map((c) => (
              <article className="ssn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ssn-closing">Peak moments are won on assortment and catalogue preparation, not last-minute price cuts. Treating sale season as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our SSENSE growth process</h2>
            <p className="lead">Six steps. Buying-team fit, point of view and catalogue quality sit at the front, because nothing else can start until the brand is stocked and products are shoppable.</p>
          </div>
          <div className="ssn-steps-grid">
            {steps.map((st) => (
              <article className="ssn-step-card" key={st.num}>
                <p className="ssn-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ssn-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>SSENSE services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="ssn-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ssn-compare-row${i % 2 === 1 ? " ssn-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for SSENSE</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ssn-why-grid">
            {whyUs.map((w) => (
              <article className="ssn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>SSENSE results &amp; case studies</h2>
            <p className="lead">Three designer brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ssn-case-grid">
            {cases.map((c) => (
              <article className="ssn-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ssn-case-sub">{c.sub}</p>
                <Image className="ssn-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ssn-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ssn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ssn-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ssn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ssn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ssn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ssn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ssn-case-btns">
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
      <section className="section ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>SSENSE FAQs</h2>
            <p className="lead">Eight questions that come up in most SSENSE conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ssn-page final-cta-blue ssn-cta">
        <div className="container">
          <h2>Find out what your brand could do on SSENSE</h2>
          <p className="lead">Book an SSENSE audit. We will review partnership readiness, edit fit, catalogue quality, pricing, imagery, delivery capability and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ssn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SSENSE audit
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
