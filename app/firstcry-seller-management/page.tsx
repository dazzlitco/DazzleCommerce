import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "FirstCry Seller Management Agency | Baby, Kids & Maternity India",
  description: "FirstCry seller management for baby, kids and maternity brands in India: curated onboarding readiness, age-stage catalogues, safety compliance, search, promotions and repeat-purchase growth.",
  alternates: { canonical: "https://dazzlecommerce.com/firstcry-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/firstcry-seller-management/",
    siteName: "Dazzle Commerce",
    title: "FirstCry Seller Management Agency | Baby, Kids & Maternity India",
    description: "FirstCry seller management for baby, kids and maternity brands in India: curated onboarding readiness, age-stage catalogues, safety compliance, search, promotions and repeat-purchase growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FirstCry Seller Management Agency | Baby, Kids & Maternity India",
    description: "FirstCry seller management for baby, kids and maternity brands in India: curated onboarding readiness, age-stage catalogues, safety compliance, search, promotions and repeat-purchase growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on FirstCry?",
    "a": "No. FirstCry curates its baby, kids and maternity assortment, and category access and range fit sit with FirstCry. We prepare the brand case, catalogue and safety file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do FirstCry fees and terms work?",
    "a": "Terms depend on category and agreement, and commission, fulfilment and returns costs vary by product type. We model net margin per product on the actual terms offered before any range is committed, rather than quoting generic rates."
  },
  {
    "q": "What categories fit FirstCry best?",
    "a": "Lines that match how Indian parents already shop there — baby and kids clothing, footwear, toys, care, feeding, maternity and school essentials among them — with clear age, size and safety information. If your range does not fit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually age and trust detail: vague size charts, thin safety information, or imagery with no scale. Parents compare carefully, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and parent support?",
    "a": "That depends on the model agreed with FirstCry, but service standards are retail-grade either way. We coordinate dispatch, delivery performance, returns, exchanges and parent-question monitoring so promises made on the listing are kept."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect Indian product safety, labelling and category-specific requirements — toys, feeding and care products especially — to be evidenced during onboarding, alongside accurate product data. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the FirstCry account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run FirstCry alongside AJIO and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several Indian channels, with pricing and promotions planned so channels do not undercut each other. See our AJIO and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-baby",
    "value": "Curated",
    "label": "Category onboarding"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "Age-led",
    "label": "Stage & size search"
  },
  {
    "icon": "fa-solid fa-rotate",
    "value": "Repeat",
    "label": "Next-size reorders"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Trust",
    "label": "Safety-first buying"
  }
];

const heroChecks = [
  "Honest model first: FirstCry assortment is curated by category — we build the brand, safety and range case, and FirstCry decides who is accepted",
  "Catalogues organised by age, stage and size, with safety, material and care detail parents check before they buy",
  "Pricing modelled after commissions, fulfilment, returns and discount events, so growth does not quietly erase margin"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No category-fit case",
    "body": "Approaching FirstCry with a general deck and no clear age-stage or category rationale."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Safety evidence gaps",
    "body": "Missing material, testing or labelling detail stalling onboarding and listings."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Age and size confusion",
    "body": "Sizes and age bands stated vaguely, driving returns and anxious parent questions."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles parents cannot search",
    "body": "Brand jargon instead of the product, age and material terms parents type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below parent bar",
    "body": "Packshots with no scale, fabric or in-use context beside richer rival content."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Discount dependence",
    "body": "Sales only during sale events because full-price listings never earned trust."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Dispatch times that miss gifting and newborn-essentials deadlines."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal moments missed",
    "body": "School reopening, winter layers and festive dressing arriving with no plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Size exchanges and comfort returns unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow parent support",
    "body": "Sizing and safety questions answered late, denting ratings quickly."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Hero sizes out of stock",
    "body": "Popular age bands unavailable while slow sizes tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Bundles unbuilt",
    "body": "Essentials, refills and next-stage products never merchandised together."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "FirstCry Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, age bands, sizes, materials and safety attributes completed properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "FirstCry SEO & Discovery",
    "body": "Keyword research for how Indian parents search by age, stage and need.",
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
    "title": "Season & Stage Management",
    "body": "School, winter, festive and growth-stage demand planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Scale, fabric and in-use imagery that reassures parents at a glance.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Size clarity, bundle building and availability that complete parent baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by age band and size, plus a route across Indian marketplaces.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from parent search behaviour by age and stage",
      "Competitor range and price analysis in your category",
      "Safety, material and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with product, age band and key material clear",
      "Size charts, fit notes and what's-included detail",
      "Safety, care and washing information stated plainly",
      "Copy written for parents comparing across Indian retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way parents filter — age, size, colour",
      "Category placement matched to FirstCry stage architecture",
      "Imagery standards for scale and material comparison",
      "Core essentials versus seasonal and gifting lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by age band, size and price point",
      "Returns-reason analysis feeding size-chart fixes",
      "Slow size markdown and bundle cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, brand and safety presentation",
    "Catalogue maintenance, age-band and seasonal refreshes included",
    "Pricing and competitor monitoring across Indian parenting retail"
  ],
  [
    "Parent-question coordination within retail response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns and size-exchange handling with root-cause tracking"
  ],
  [
    "Promotion and sale-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from parent search behaviour",
    "Title optimization with product and age terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category and age-stage placement done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Indian parenting ranges",
    "Seasonal content refreshed ahead of school and festive peaks",
    "Competitor tracking across Indian marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches essentials and refills"
  ],
  [
    "Campaign timing built around school reopening, winter and festive demand",
    "Parent-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and exchange rates",
    "Channel-level budget split across FirstCry and other Indian channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and parent-question monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns and exchanges tracking with cause analysis by size",
    "Stock and sell-through monitoring by age band and season",
    "Pricing monitoring across Indian retail competitors"
  ],
  [
    "Safety, labelling and product-data maintenance",
    "Sale-event and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ind-ind-beauty.webp",
    "alt": "Shelves of bottled care products in a bright store",
    "title": "Baby & mother care shelves"
  },
  {
    "img": "/images/ind-ind-home.webp",
    "alt": "A calm living room with a sofa, rug and large windows",
    "title": "Nursery & home context"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white care bottles arranged on white shelves",
    "title": "Care product presentation"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned garments on rails in a fashion store",
    "title": "Kids apparel edit"
  },
  {
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Care bottles and books styled on a wooden surface",
    "title": "Lifestyle product styling"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing parcels to a customer at her front door",
    "title": "Doorstep delivery"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing online orders beside a laptop",
    "title": "Seller operations"
  },
  {
    "img": "/images/ind-market-mumbai.webp",
    "alt": "Mumbai skyline at night under a full moon",
    "title": "Indian metro demand"
  }
];

const creativeLists: string[][] = [
  [
    "In-use imagery showing scale against age and stage",
    "Size-chart and measurement graphics that prevent exchanges",
    "Material, softness and safety-detail close-ups",
    "Lifestyle context for nursery, school and gifting lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal campaign and sale-event creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Age-stage search",
  "Product page",
  "Size check",
  "Next-size reorder"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Indian parenting ranges",
      "Range architecture, essentials beside seasonal heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Age, size and material clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive parent support",
      "Delivery promises kept for time-sensitive needs",
      "Returns and exchange process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Next-stage ranges parents grow into",
      "Refill and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & safety",
  "Catalogue ready",
  "Season launch",
  "Sale event",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Parenting Calendar",
    "items": [
      "School, winter and festive peaks planned ahead",
      "Ranges built around age-stage demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by size, not blanket cuts",
      "Price monitoring across Indian channels during events"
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
    "title": "Post-Season",
    "items": [
      "Net margin after fees, fulfilment and returns",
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
    "body": "Onboarding readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Parent keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the parenting calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, size charts and safety detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sale events and visibility timed to seasonal demand, scaled into it."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more age stages, or adjacent Indian channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — category-fit case, catalogue and safety file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — age bands, size charts, imagery and materials."
  },
  {
    "goal": "Improve site discovery",
    "fit": "FirstCry SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win seasonal peaks",
    "fit": "Stock, content and deal planning for school, winter and festive demand."
  },
  {
    "goal": "Protect ratings",
    "fit": "Parent support, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow sizes",
    "fit": "Markdown cadence, bundles and re-presentation for aged stock."
  },
  {
    "goal": "Expand across Indian retail",
    "fit": "Multi-channel strategy across FirstCry, AJIO and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-baby",
    "title": "Parenting-Category Focus",
    "body": "Parents shop by age and stage, and we build listings that answer that search."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with FirstCry; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Safety & Size Discipline",
    "body": "Product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Support, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar Discipline",
    "body": "School and festive peaks planned well ahead rather than reactively."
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
    "body": "FirstCry alongside AJIO and your own store, with catalogue and pricing kept in harmony."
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
    "name": "LittleNest Organics",
    "sub": "FirstCry — baby clothing",
    "img": "/images/ind-case-nutriblend.webp",
    "alt": "A customer paying at the counter of a wellness store",
    "gallery": "LittleNest size-chart rebuild",
    "challenge": "Soft fabrics, vague sizing: no usable size charts and imagery with no scale reference.",
    "services": "Catalogue, imagery and seasonal planning.",
    "strategy": "Rebuild listings with age-band size charts and in-use imagery, then plan winter stock a quarter out.",
    "result": "Conversion and seasonal sell-through up, with exchanges down on core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Exchanges"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "MamaCare Essentials",
    "sub": "FirstCry — maternity & care",
    "img": "/images/uk-case-nutriblend.webp",
    "alt": "A shop assistant helping a customer pay at a store counter",
    "gallery": "MamaCare essentials bundle edit",
    "challenge": "Slow variants tying up cash and refill moments missed because bundles were never built.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, essentials bundles, and stage-based replenishment prompts.",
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
    "name": "PlaySteps India",
    "sub": "FirstCry — kids footwear & play",
    "img": "/images/ind-ind-sports.webp",
    "alt": "People exercising with dumbbells in a bright gym",
    "gallery": "PlaySteps school-season creative",
    "challenge": "Sales only on sale events, with hero sizes out of stock at school reopening.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Size-level availability planning, bundle offers, and promotion timing matched to the school calendar.",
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
    <div className="fcr-card-head">
      <span className="fcr-tile fcr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fcr-list-card">
      <div className="fcr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FirstCrySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fcr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">FirstCry Seller Management</Pill>
              <h1>FirstCry Seller Management for Baby, Kids & Maternity Brands</h1>
              <p className="lead">FirstCry is where Indian parents shop by life stage — pregnancy, newborn, toddler, school age — and that makes it unlike a general marketplace. Assortment fit, product safety evidence and age-accurate content decide whether a brand earns a place, and trust decides whether parents come back for the next size up. We prepare baby, kids and maternity brands for that bar and run the catalogue around how parents actually search, compare and reorder.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fcr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a FirstCry audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fcr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-ind-fashion.webp"
                  alt="Rails of brightly coloured clothing in a well-lit store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fcr-hero-stats">
                {heroStats.map((s) => (
                  <div className="fcr-hero-stat" key={s.label}>
                    <span className="fcr-hero-stat-icon">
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
      <section className="section fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>FirstCry seller challenges we solve</h2>
            <p className="lead">Parents forgive very little in baby and kids categories. Most stalled FirstCry brands have a fit, safety-evidence or age-content problem long before price is the issue.</p>
          </div>
          <div className="fcr-prob-grid">
            {problems.map((pr) => (
              <article className="fcr-prob-card" key={pr.title}>
                <span className="fcr-tile fcr-tile-orange fcr-tile-lg">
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
      <section className="section section-soft fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our FirstCry services</h2>
            <p className="lead">Eight services covering the whole parenting-category operation. On FirstCry, category fit, safety evidence and age-accurate content gate everything else, so that is where the work starts.</p>
          </div>
          <div className="fcr-services-grid">
            {services.map((sv) => (
              <article className="fcr-service-card" key={sv.num}>
                <p className="fcr-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="fcr-closing">Selling to Indian parents elsewhere too? See <Link href="/ajio-seller-management/">AJIO</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Size availability and parent-question speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fcr-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to FirstCry.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and safety-conscious parents both judge the listing before purchase.</p>
          </div>
          <div className="fcr-ops-grid">
            {catalogCards.map((c) => (
              <article className="fcr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fcr-closing">On the last few parenting brands we reviewed, most listings had no usable size chart. Adding one is usually free conversion and fewer exchanges.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>FirstCry search &amp; organic visibility</h2>
            <p className="lead">FirstCry discovery mixes site search, age-stage browsing, sale events and repeat-purchase prompts. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fcr-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>FirstCry advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around FirstCry centre on sale events, seasonal campaigns and sponsored visibility where eligible. Timing them to parenting moments matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fcr-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the reassurance layer in parenting retail. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="fcr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fcr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fcr-bullets-card">
            <div className="fcr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fcr-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fcr-page fcr-navy">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on FirstCry, age clarity, safety trust and size availability do much of the selling.</p>
          </div>
          <div className="fcr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fcr-journey-item">
                <h4 className="fcr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fcr-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fcr-conv-grid">
            {conversionCards.map((c) => (
              <article className="fcr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fcr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fcr-closing fcr-closing-navy">A brand that only trades on sale events quietly trains parents to wait. Building full-price trust is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect parent trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Indian parenting calendar concentrates around school reopening, winter layers, festive dressing, monsoon essentials and gifting moments. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="fcr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fcr-timeline-item">
                <h4 className="fcr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fcr-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fcr-ops-grid">
            {campaignCards.map((c) => (
              <article className="fcr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fcr-closing">Peak moments are won on catalogue and size-stock preparation, not last-minute price cuts. Treating school reopening as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our FirstCry growth process</h2>
            <p className="lead">Six steps. Category fit, safety evidence and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="fcr-steps-grid">
            {steps.map((st) => (
              <article className="fcr-step-card" key={st.num}>
                <p className="fcr-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="fcr-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>FirstCry services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="fcr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`fcr-compare-row${i % 2 === 1 ? " fcr-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for FirstCry</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="fcr-why-grid">
            {whyUs.map((w) => (
              <article className="fcr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>FirstCry results &amp; case studies</h2>
            <p className="lead">Three parenting brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="fcr-case-grid">
            {cases.map((c) => (
              <article className="fcr-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="fcr-case-sub">{c.sub}</p>
                <Image className="fcr-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="fcr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fcr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fcr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fcr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fcr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fcr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fcr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fcr-case-btns">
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
      <section className="section fcr-page">
        <div className="container">
          <div className="fcr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>FirstCry FAQs</h2>
            <p className="lead">Eight questions that come up in most FirstCry conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fcr-page final-cta-blue fcr-cta">
        <div className="container">
          <h2>Find out what your brand could do on FirstCry</h2>
          <p className="lead">Book a FirstCry audit. We will review onboarding readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fcr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a FirstCry audit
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
