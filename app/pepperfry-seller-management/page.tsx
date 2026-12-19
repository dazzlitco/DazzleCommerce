import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Pepperfry Seller Management Agency | Furniture & Home India",
  description: "Pepperfry seller management for furniture and home brands in India: curated onboarding readiness, room-led catalogues, dimension and material content, delivery planning and festive growth.",
  alternates: { canonical: "https://dazzlecommerce.com/pepperfry-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/pepperfry-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Pepperfry Seller Management Agency | Furniture & Home India",
    description: "Pepperfry seller management for furniture and home brands in India: curated onboarding readiness, room-led catalogues, dimension and material content, delivery planning and festive growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pepperfry Seller Management Agency | Furniture & Home India",
    description: "Pepperfry seller management for furniture and home brands in India: curated onboarding readiness, room-led catalogues, dimension and material content, delivery planning and festive growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Pepperfry?",
    "a": "No. Pepperfry curates its furniture and home assortment, and category access and range fit sit with Pepperfry. We prepare the brand case, catalogue and quality file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Pepperfry fees and terms work?",
    "a": "Terms depend on category and agreement, and commission, bulky fulfilment, installation and returns costs vary by product type. We model net margin per piece on the actual terms offered before any range is committed, rather than quoting generic rates."
  },
  {
    "q": "What categories fit Pepperfry best?",
    "a": "Lines that match how Indian shoppers already use it — sofas, beds, dining, storage, decor and home essentials among them — with clear dimensions, materials and delivery capability. If your range does not fit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually dimension and trust detail: vague sizes, thin material information, or imagery with no room context. Big-ticket shoppers compare carefully, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles delivery, installation and returns?",
    "a": "That depends on the model agreed with Pepperfry, but bulky-goods standards apply either way. We coordinate dispatch, delivery slots, installation, damage claims and returns so promises made on the listing are kept."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect Indian product safety, labelling and category-specific requirements — materials, finishes and electrical home products especially — to be evidenced during onboarding, alongside accurate product data. We map them before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the Pepperfry account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Pepperfry alongside AJIO and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several Indian channels, with pricing and promotions planned so channels do not undercut each other. See our AJIO and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-couch",
    "value": "Curated",
    "label": "Category onboarding"
  },
  {
    "icon": "fa-solid fa-ruler-combined",
    "value": "Room-led",
    "label": "Dimension-first search"
  },
  {
    "icon": "fa-solid fa-truck-ramp-box",
    "value": "Bulky",
    "label": "Planned home delivery"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Considered",
    "label": "Big-ticket trust"
  }
];

const heroChecks = [
  "Honest model first: Pepperfry assortment is curated by category — we build the range, quality and delivery case, and Pepperfry decides who is accepted",
  "Catalogues written by room, dimension and material, with assembly and care detail shoppers check before a big-ticket buy",
  "Pricing modelled after commissions, bulky fulfilment, damage and returns, so a festive spike is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No category-fit case",
    "body": "Approaching Pepperfry with a general deck and no room or price-band rationale."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Dimension surprises",
    "body": "Sizes stated vaguely, so pieces do not fit rooms, doors or lifts on arrival."
  },
  {
    "icon": "fa-solid fa-tree",
    "title": "Material vagueness",
    "body": "Wood, fabric and finish described in marketing words instead of specifics."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot search",
    "body": "Brand jargon instead of the furniture, room and material terms shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below room bar",
    "body": "Isolated packshots beside styled room scenes that sell the lifestyle."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Discount dependence",
    "body": "Sales only during sale events because full-price listings never earned trust."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Bulky dispatch and installation times that miss housewarming deadlines."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Festive peak missed",
    "body": "Diwali and wedding-season home refresh arriving with no stock plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Damage and returns",
    "body": "Transit damage and fit returns unplanned in pricing and packaging."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow pre-sale answers",
    "body": "Dimension, assembly and warranty questions answered late."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Hero pieces out of stock",
    "body": "Best-selling finishes unavailable while slow variants fill the warehouse."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Room sets unbuilt",
    "body": "Matching tables, storage and decor never merchandised as a room."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Pepperfry Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, dimensions, materials, finishes and assembly attributes completed properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Pepperfry SEO & Discovery",
    "body": "Keyword research for how Indian shoppers search by room, piece and material.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Sale Events",
    "body": "Sale-event and visibility planning where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Festive & Wedding Season",
    "body": "Diwali, wedding and housewarming demand planned with stock and delivery ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Room scenes, scale and material close-ups that sell considered purchases.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Dimension clarity, room-set building and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by room and finish, plus a route across Indian home channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from shopper search by room and piece",
      "Competitor range and price analysis in your category",
      "Material, dimension and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with piece, room and key material clear",
      "Full dimensions, assembly and what's-included detail",
      "Warranty, care and finish information stated plainly",
      "Copy written for shoppers comparing across Indian home retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, finish, fabric",
      "Category placement matched to Pepperfry room architecture",
      "Imagery standards for scale and material comparison",
      "Core pieces versus festive and wedding-season lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by piece, finish and price band",
      "Returns-reason analysis feeding dimension and packaging fixes",
      "Slow finish markdown and room-set cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and quality presentation",
    "Catalogue maintenance, dimension and seasonal refreshes included",
    "Pricing and competitor monitoring across Indian furniture retail"
  ],
  [
    "Pre-sale question coordination within retail response standards",
    "Operational monitoring — dispatch, delivery, installation and ratings",
    "Damage, returns and warranty handling with root-cause tracking"
  ],
  [
    "Promotion and sale-event maintenance",
    "Performance reporting on sell-through, damage rates and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from shopper search behaviour",
    "Title optimization with piece and material terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category and room placement done properly",
    "Room-scene imagery as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Indian furniture ranges",
    "Seasonal content refreshed ahead of festive peaks",
    "Competitor tracking across Indian marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Room-set pricing that attaches matching pieces and decor"
  ],
  [
    "Campaign timing built around Diwali, weddings and housewarmings",
    "Room-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against damage and returns rates",
    "Channel-level budget split across Pepperfry and other Indian channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and pre-sale question monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, delivery and installation performance tracking"
  ],
  [
    "Damage and returns tracking with cause analysis by piece",
    "Stock and sell-through monitoring by finish and season",
    "Pricing monitoring across Indian retail competitors"
  ],
  [
    "Material, warranty and product-data maintenance",
    "Sale-event and festive calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A minimalist white living room with curved sofa and chairs",
    "title": "Styled room scene"
  },
  {
    "img": "/images/ind-ind-home.webp",
    "alt": "A calm living room with a sofa, rug and large windows",
    "title": "Living room context"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle imagery"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "A moody living room with artwork, sofa and leather chairs",
    "title": "Premium room edit"
  },
  {
    "img": "/images/aliexpress-tile-lifestyle.webp",
    "alt": "A cosy room with armchairs and a wood-burning stove",
    "title": "Cosy corner styling"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & dining"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Workers loading furniture boxes into a delivery truck",
    "title": "Bulky home delivery"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing online orders beside a laptop",
    "title": "Seller operations"
  }
];

const creativeLists: string[][] = [
  [
    "Styled room scenes, not just isolated packshots",
    "Dimension and scale graphics that prevent fit returns",
    "Material, grain and fabric close-ups",
    "Assembly and care visuals for considered buys"
  ],
  [
    "Colour-accurate finishes across every variant",
    "Festive campaign and sale-event creative",
    "Brand presentation maintained to retail standard",
    "Short room-tour clips for hero pieces"
  ]
];

const journeyLabels = [
  "Room search",
  "Product page",
  "Dimension check",
  "Room-set repeat"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Indian furniture ranges",
      "Range architecture, core pieces beside festive heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Room imagery that survives grid comparison",
      "Dimension and material clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive pre-sale support",
      "Delivery and installation promises kept",
      "Warranty and returns explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Matching ranges shoppers complete over time",
      "Decor and storage replenishment",
      "Quality that earns the second room"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & quality",
  "Catalogue ready",
  "Season launch",
  "Sale event",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Home Calendar",
    "items": [
      "Diwali and wedding peaks planned ahead",
      "Ranges built around room-refresh demand",
      "Stock and delivery planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by finish, not blanket cuts",
      "Price monitoring across Indian channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Room imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after fees, delivery and damage",
      "Sell-through quality from event buyers",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, category fit, catalogue quality, pricing, imagery, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Shopper keyword research, competitor range analysis, plus a margin model with fees and damage in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the home calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, dimensions and room imagery before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sale events and visibility timed to festive demand, scaled into it."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and damage monitored weekly, then scaling — more rooms, or adjacent Indian channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — category-fit case, catalogue and quality file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — dimensions, materials, room imagery and finishes."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Pepperfry SEO plus room placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win festive peaks",
    "fit": "Stock, content and deal planning for Diwali and wedding demand."
  },
  {
    "goal": "Protect ratings",
    "fit": "Pre-sale support, delivery discipline and installation promises kept."
  },
  {
    "goal": "Clear slow finishes",
    "fit": "Markdown cadence, room sets and re-presentation for aged stock."
  },
  {
    "goal": "Expand across Indian home retail",
    "fit": "Multi-channel strategy across Pepperfry, AJIO and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-couch",
    "title": "Furniture-Category Focus",
    "body": "Shoppers buy rooms, not SKUs, and we build listings that sell the room."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Pepperfry; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Dimension Discipline",
    "body": "Product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Support, delivery and damage monitored weekly, because trust gates big-ticket buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Festive Calendar Discipline",
    "body": "Diwali and wedding peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, damage reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Pepperfry alongside AJIO and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Teak & Thread Living",
    "sub": "Pepperfry — sofas & seating",
    "img": "/images/ind-market-mumbai.webp",
    "alt": "Mumbai skyline at night under a full moon",
    "gallery": "Teak & Thread room-scene rebuild",
    "challenge": "Good joinery, buried dimensions: no scale imagery and finishes that looked nothing like the delivered piece.",
    "services": "Catalogue, imagery and festive planning.",
    "strategy": "Rebuild listings with dimension graphics and styled room scenes, then plan Diwali stock a quarter out.",
    "result": "Conversion and festive sell-through up, with fit returns down on core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Casa Storage Co.",
    "sub": "Pepperfry — storage & wardrobes",
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing parcels to a customer at her front door",
    "gallery": "Casa room-set edit",
    "challenge": "Slow finishes tying up cash and housewarming moments missed because sets were never built.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Finish-level markdown cadence, room-set bundles, and wedding-season range planning.",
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
        "label": "Room-set orders"
      }
    ]
  },
  {
    "name": "DineWell Furniture",
    "sub": "Pepperfry — dining sets",
    "img": "/images/ind-insight-festive.webp",
    "alt": "A team reviewing performance charts around a meeting table",
    "gallery": "DineWell sale-event creative",
    "challenge": "Sales only on sale events, with matching chairs unattached and hero sets out of stock in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Room-set attachment, peak availability planning, and promotion timing matched to the festive calendar.",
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
    <div className="pep-card-head">
      <span className="pep-tile pep-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="pep-list-card">
      <div className="pep-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PepperfrySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero pep-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Pepperfry Seller Management</Pill>
              <h1>Pepperfry Seller Management for Furniture & Home Brands</h1>
              <p className="lead">Pepperfry built its name on furniture and home in India, where a purchase is bulky, considered and delivered into a real room — not a parcel dropped at a door. Category fit, dimension accuracy, material honesty and delivery capability decide whether a brand earns a place, and how the piece looks at home decides the review. We prepare furniture and home brands for that bar and run the catalogue around rooms, materials and delivery promises.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row pep-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Pepperfry audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="pep-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A bright living room with a grey sectional sofa and garden views"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="pep-hero-stats">
                {heroStats.map((s) => (
                  <div className="pep-hero-stat" key={s.label}>
                    <span className="pep-hero-stat-icon">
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
      <section className="section pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Pepperfry seller challenges we solve</h2>
            <p className="lead">Furniture forgives very little: a wrong dimension or a damaged corner becomes a return nobody wants to move twice. Most stalled Pepperfry brands have a fit, content or delivery problem long before price.</p>
          </div>
          <div className="pep-prob-grid">
            {problems.map((pr) => (
              <article className="pep-prob-card" key={pr.title}>
                <span className="pep-tile pep-tile-orange pep-tile-lg">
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
      <section className="section section-soft pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Pepperfry services</h2>
            <p className="lead">Eight services covering the whole furniture operation. On Pepperfry, category fit, dimension accuracy and delivery capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="pep-services-grid">
            {services.map((sv) => (
              <article className="pep-service-card" key={sv.num}>
                <p className="pep-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="pep-closing">Selling home products in India elsewhere too? See <Link href="/ajio-seller-management/">AJIO</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Delivery-slot reliability and pre-sale question speed are the two things that most often hold a furniture seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="pep-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Pepperfry.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and big-ticket shoppers both judge the listing before purchase.</p>
          </div>
          <div className="pep-ops-grid">
            {catalogCards.map((c) => (
              <article className="pep-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pep-closing">On the last few furniture brands we reviewed, most listings buried the dimensions. Surfacing them is usually free conversion and fewer fit returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Pepperfry search &amp; organic visibility</h2>
            <p className="lead">Pepperfry discovery mixes site search, room browsing, sale events and styled collections. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="pep-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Pepperfry advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Pepperfry centre on sale events, festive campaigns and sponsored visibility where eligible. Timing them to home-refresh moments matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="pep-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the showroom in furniture retail. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="pep-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="pep-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="pep-bullets-card">
            <div className="pep-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="pep-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section pep-page pep-navy">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Pepperfry, dimension clarity, material trust and delivery confidence do much of the selling.</p>
          </div>
          <div className="pep-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="pep-journey-item">
                <h4 className="pep-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pep-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pep-conv-grid">
            {conversionCards.map((c) => (
              <article className="pep-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list pep-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="pep-closing pep-closing-navy">A brand that only trades on sale events quietly trains shoppers to wait. Building full-price room trust is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and damage outcomes affect shopper trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Indian home calendar concentrates around Diwali refresh, wedding season, housewarmings and year-end sales. Planning range, stock and delivery capacity around them decides a large share of the year.</p>
          </div>
          <div className="pep-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="pep-timeline-item">
                <h4 className="pep-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pep-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pep-ops-grid">
            {campaignCards.map((c) => (
              <article className="pep-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pep-closing">Peak moments are won on catalogue, stock and delivery preparation, not last-minute price cuts. Treating Diwali as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Pepperfry growth process</h2>
            <p className="lead">Six steps. Category fit, quality evidence and catalogue accuracy sit at the front, because nothing else can start until the brand is approved and pieces are shoppable.</p>
          </div>
          <div className="pep-steps-grid">
            {steps.map((st) => (
              <article className="pep-step-card" key={st.num}>
                <p className="pep-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="pep-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Pepperfry services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="pep-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`pep-compare-row${i % 2 === 1 ? " pep-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Pepperfry</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="pep-why-grid">
            {whyUs.map((w) => (
              <article className="pep-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Pepperfry results &amp; case studies</h2>
            <p className="lead">Three home brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="pep-case-grid">
            {cases.map((c) => (
              <article className="pep-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="pep-case-sub">{c.sub}</p>
                <Image className="pep-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="pep-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="pep-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="pep-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="pep-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="pep-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="pep-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="pep-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row pep-case-btns">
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
      <section className="section pep-page">
        <div className="container">
          <div className="pep-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Pepperfry FAQs</h2>
            <p className="lead">Eight questions that come up in most Pepperfry conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section pep-page final-cta-blue pep-cta">
        <div className="container">
          <h2>Find out what your brand could do on Pepperfry</h2>
          <p className="lead">Book a Pepperfry audit. We will review onboarding readiness, category fit, catalogue quality, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row pep-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Pepperfry audit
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
