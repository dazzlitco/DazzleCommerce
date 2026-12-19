import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Mytheresa Seller Management Agency | Luxury Brand Partnerships",
  description: "Mytheresa seller management for luxury brands: buying-team readiness, seasonal assortment and exclusives, catalogue presentation, clienteling moments and full-price trading.",
  alternates: { canonical: "https://dazzlecommerce.com/mytheresa-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/mytheresa-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Mytheresa Seller Management Agency | Luxury Brand Partnerships",
    description: "Mytheresa seller management for luxury brands: buying-team readiness, seasonal assortment and exclusives, catalogue presentation, clienteling moments and full-price trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mytheresa Seller Management Agency | Luxury Brand Partnerships",
    description: "Mytheresa seller management for luxury brands: buying-team readiness, seasonal assortment and exclusives, catalogue presentation, clienteling moments and full-price trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Mytheresa?",
    "a": "No. Mytheresa is a curated luxury retailer that buys through its own team, and brand acceptance, category access and seasonal assortment sit with Mytheresa. We prepare the brand case, assortment and presentation file so you present credibly, but we cannot guarantee being stocked or a start date."
  },
  {
    "q": "How do Mytheresa fees and terms work?",
    "a": "Terms depend on the wholesale partnership agreed, and margin, markdown support, delivery and returns arrangements vary by brand and category. We model net margin per style on the actual terms offered before any seasonal buy is committed, rather than quoting generic rates."
  },
  {
    "q": "What brands fit Mytheresa best?",
    "a": "Distinctive luxury labels with a clear designer story and seasonal depth — the pieces its clients cannot find identically everywhere else. If your range overlaps heavily with houses already stocked, we will tell you before you spend on an approach."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and comparison: thin fit detail, weak imagery, missing sizes, or price architecture that loses against neighbouring brands. Luxury clients compare quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the partnership model agreed with Mytheresa, but service standards are boutique-grade either way. We coordinate deliveries, content supply, returns analysis and presentation monitoring so promises made on the listing are kept."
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
    "q": "Can you run Mytheresa alongside other luxury channels?",
    "a": "Yes. One catalogue and stock pool can serve several luxury channels, with pricing, exclusives and sale periods planned so channels do not undercut each other. See our Farfetch and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Curated",
    "label": "Buying-team selection"
  },
  {
    "icon": "fa-solid fa-crown",
    "value": "VIP",
    "label": "Loyal client base"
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
  "Honest model first: Mytheresa buys through its own team — we build the brand case, seasonal assortment and margin story, and Mytheresa decides who is stocked",
  "Presentation held to a boutique standard, with fit, fabric and styling detail that supports full-price selling",
  "Seasonal planning around buys, capsules and exclusives, modelled after wholesale terms and returns"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No buying-team strategy",
    "body": "Approaching Mytheresa with a generic deck and no case for where the brand sits in its edit."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Edit overlap",
    "body": "Offering the same categories and price architecture as houses already stocked, with no distinction."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Seasonal range gaps",
    "body": "A collection with heroes but no depth in the sizes, colours and carryover styles clients reorder."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below boutique bar",
    "body": "Wholesale packshots beside refined editorial photography, quietly losing the comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Thin product detail",
    "body": "Missing fabric, fit and care guidance that full-price luxury shoppers expect."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Wholesale margin unmodelled",
    "body": "Terms accepted without modelling markdown support, returns and seasonal sell-through risk."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Delivery windows missed",
    "body": "Seasonal shipments arriving after the drop and clienteling moment has passed."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Markdown dependence",
    "body": "Sell-through only once sale starts because full-price presentation never earned demand."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Exclusives unplanned",
    "body": "No capsules or exclusive colourways to give Mytheresa clients something unavailable elsewhere."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Clienteling moments missed",
    "body": "Pre-orders, private previews and gifting peaks passing with no brand support ready."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow styles never re-presented, swapped or planned out of the next buy."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Brand story missing",
    "body": "No designer narrative or provenance to justify a place beside established houses."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Mytheresa Account Management",
    "body": "Brand case, seasonal assortment planning and the trading rhythm once stocked.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, sizing and imagery completed to boutique standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Mytheresa SEO & Discovery",
    "body": "Keyword and designer-search research for how luxury clients browse categories and edits.",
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
    "title": "Season, Capsule & Exclusive Planning",
    "body": "Pre-collections, main seasons, capsules and exclusive pieces timed to the buy."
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
    "body": "Fit clarity, size availability and styling that complete luxury baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by style, size and season, plus a route across luxury channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Designer and category search behaviour among luxury clients",
      "Competitor brand assortment and price analysis in the edit",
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
      "Copy written for clients comparing across luxury edits"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way clients filter — size, colour, material",
      "Category placement matched to Mytheresa edit architecture",
      "Imagery standards for boutique comparison",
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
    "Pricing and competitor monitoring across luxury retailers"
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
    "Keyword research from luxury client search behaviour",
    "Title optimization with designer and style terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category and edit placement done properly",
    "Imagery quality as a click-through factor in grids",
    "Size availability as a standing visibility input"
  ],
  [
    "Price position against comparable luxury retailers",
    "Seasonal content refreshed ahead of new-season drops",
    "Competitor tracking across luxury platforms and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-period offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Capsule and exclusive support separated from evergreen trading"
  ],
  [
    "Campaign timing built around new-season, sale and gifting peaks",
    "Editorial-grade creative and copy for every event",
    "Launch support for new brands entering the edit"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across Mytheresa and other luxury channels",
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
    "img": "/images/can-ind-fashion.webp",
    "alt": "Clothing rails of colourful garments inside a fashion studio",
    "title": "Seasonal collection rail"
  },
  {
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Rails of brightly coloured garments in a fashion store",
    "title": "Global luxury edit"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "title": "Fine jewellery presentation"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty category edit"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Clothing store interior with rails of colourful garments",
    "title": "International client edit"
  },
  {
    "img": "/images/ecommerce-creative-content-aurelia-studio-product.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Editorial product styling"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A gift box lined with white tissue paper",
    "title": "Luxury gifting presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Editorial hero imagery, not just wholesale packshots",
    "Fit, fabric and scale detail that prevents returns",
    "On-model and flat-lay sets for every key style",
    "Styling context for occasion and edit placement"
  ],
  [
    "Colour-accurate imagery across every variant",
    "New-season and sale-period campaign creative",
    "Brand presentation maintained to boutique standard",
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
      "Price against comparable luxury retailers",
      "Assortment architecture, icons beside seasonal heroes",
      "Sale depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives boutique grid comparison",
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
      "New-season drops clients return for",
      "Exclusives and capsules that reward loyal clients",
      "Service that earns the second purchase"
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
      "Delivery planning against drop and peak demand"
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
      "New-brand support inside event traffic"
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
    "body": "Luxury keyword research, competitor edit analysis, plus a margin model with wholesale terms and returns in it."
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
    "body": "Sale periods, capsules and visibility timed to season, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Sell-through, delivery and returns monitored weekly, then scaling — more categories, or adjacent luxury channels."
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
    "fit": "Mytheresa SEO plus category placement and attribute completeness."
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
    "goal": "Expand across luxury channels",
    "fit": "Multi-channel strategy across Mytheresa, Farfetch and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-gem",
    "title": "Boutique Presentation Focus",
    "body": "Mytheresa clients compare on designer, edit and presentation, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Stocking decisions sit with the Mytheresa buying team; we prepare you properly and say so before you spend anything."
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
    "body": "Net margin after wholesale terms and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Mytheresa alongside Farfetch and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Casa Lumière",
    "sub": "Mytheresa — womenswear",
    "img": "/images/fsh-hero.webp",
    "alt": "Clothing rails with colourful garments inside a fashion studio showroom",
    "gallery": "Casa Lumière seasonal edit",
    "challenge": "Strong collection, thin content: no fit guidance and imagery that lost every boutique comparison.",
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
    "name": "Studio Brandt",
    "sub": "Mytheresa — tailoring & outerwear",
    "img": "/images/cs-lumen-hero.webp",
    "alt": "Designer fashion presented in an elegant boutique setting",
    "gallery": "Studio Brandt capsule presentation",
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
    "name": "Aurelia Fine Jewellery",
    "sub": "Mytheresa — fine jewellery",
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets displayed on stands in a jewellery shop",
    "gallery": "Aurelia gifting edit creative",
    "challenge": "Sales only in sale periods, with hero pieces unavailable in gifting peaks.",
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
    <div className="myt-card-head">
      <span className="myt-tile myt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="myt-list-card">
      <div className="myt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MytheresaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero myt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-gem">Mytheresa Seller Management</Pill>
              <h1>Mytheresa Seller Management for Luxury Brands</h1>
              <p className="lead">Mytheresa is a Munich-born luxury multi-brand retailer with a tightly edited assortment, a loyal high-spending client base and a buying team that chooses every brand on the platform. There is no open seller sign-up: wholesale partnership, seasonal buys and presentation standards decide who trades. We prepare brands for that conversation and support the seasonal trading, exclusives and content that keep a partnership growing.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row myt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mytheresa audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="myt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-conversion.webp"
                  alt="Clothing rails of colourful dresses and shirts in a fashion studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="myt-hero-stats">
                {heroStats.map((s) => (
                  <div className="myt-hero-stat" key={s.label}>
                    <span className="myt-hero-stat-icon">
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
      <section className="section myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Mytheresa brand challenges we solve</h2>
            <p className="lead">Mytheresa rewards brands that fit its edit, deliver seasonal collections cleanly and give its clients a reason to buy at full price. Most stalled approaches have a positioning or seasonal-planning problem long before product quality is the issue.</p>
          </div>
          <div className="myt-prob-grid">
            {problems.map((pr) => (
              <article className="myt-prob-card" key={pr.title}>
                <span className="myt-tile myt-tile-orange myt-tile-lg">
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
      <section className="section section-soft myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Mytheresa services</h2>
            <p className="lead">Eight services covering the whole luxury wholesale partnership. With Mytheresa, buying-team fit, seasonal assortment and presentation gate everything else, so that is where the work starts.</p>
          </div>
          <div className="myt-services-grid">
            {services.map((sv) => (
              <article className="myt-service-card" key={sv.num}>
                <p className="myt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="myt-closing">Selling luxury elsewhere too? See <Link href="/farfetch-seller-management/">Farfetch</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Seasonal delivery discipline and presentation quality are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="myt-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Mytheresa.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because buying-team judgement and boutique comparison both assess the listing before the client does.</p>
          </div>
          <div className="myt-ops-grid">
            {catalogCards.map((c) => (
              <article className="myt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="myt-closing">On the last few luxury catalogues we reviewed, most listings had no proper fit guidance. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Mytheresa search &amp; organic visibility</h2>
            <p className="lead">Mytheresa discovery mixes designer search, category browsing, curated edits and clienteling. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="myt-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Mytheresa advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Mytheresa centre on seasonal sale periods, private previews and sponsored visibility where eligible. Timing them to the fashion calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="myt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in luxury comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="myt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="myt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="myt-bullets-card">
            <div className="myt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="myt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section myt-page myt-navy">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Mytheresa, presentation, size availability and brand story do much of the selling.</p>
          </div>
          <div className="myt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="myt-journey-item">
                <h4 className="myt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right myt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="myt-conv-grid">
            {conversionCards.map((c) => (
              <article className="myt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list myt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="myt-closing myt-closing-navy">A brand that only trades in sale periods quietly trains clients to wait. Building full-price demand is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  myt-page">
        <div className="container">
          <div className="myt-head">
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
      <section className="section myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The luxury calendar concentrates around new-season drops, seasonal sale periods, gifting peaks and exclusive capsules. Planning assortment and deliveries around them decides a large share of the year.</p>
          </div>
          <div className="myt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="myt-timeline-item">
                <h4 className="myt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right myt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="myt-ops-grid">
            {campaignCards.map((c) => (
              <article className="myt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="myt-closing">Peak moments are won on assortment and catalogue preparation, not last-minute price cuts. Treating sale season as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Mytheresa growth process</h2>
            <p className="lead">Six steps. Buying-team fit, seasonal assortment and catalogue quality sit at the front, because nothing else can start until the brand is stocked and products are shoppable.</p>
          </div>
          <div className="myt-steps-grid">
            {steps.map((st) => (
              <article className="myt-step-card" key={st.num}>
                <p className="myt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="myt-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Mytheresa services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="myt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`myt-compare-row${i % 2 === 1 ? " myt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Mytheresa</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="myt-why-grid">
            {whyUs.map((w) => (
              <article className="myt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Mytheresa results &amp; case studies</h2>
            <p className="lead">Three luxury brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="myt-case-grid">
            {cases.map((c) => (
              <article className="myt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="myt-case-sub">{c.sub}</p>
                <Image className="myt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="myt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="myt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="myt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="myt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="myt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="myt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="myt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row myt-case-btns">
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
      <section className="section myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Mytheresa FAQs</h2>
            <p className="lead">Eight questions that come up in most Mytheresa conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section myt-page final-cta-blue myt-cta">
        <div className="container">
          <h2>Find out what your brand could do on Mytheresa</h2>
          <p className="lead">Book a Mytheresa audit. We will review partnership readiness, edit fit, catalogue quality, pricing, imagery, delivery capability and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row myt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mytheresa audit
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
