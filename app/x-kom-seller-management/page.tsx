import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "x-kom Seller Management Agency | Poland Tech Retail Growth",
  description: "x-kom seller management for technology brands in Poland: category-fit strategy, Polish specification-led catalogue content, pricing, promotions, warranty and returns operations.",
  alternates: { canonical: "https://dazzlecommerce.com/x-kom-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/x-kom-seller-management/",
    siteName: "Dazzle Commerce",
    title: "x-kom Seller Management Agency | Poland Tech Retail Growth",
    description: "x-kom seller management for technology brands in Poland: category-fit strategy, Polish specification-led catalogue content, pricing, promotions, warranty and returns operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "x-kom Seller Management Agency | Poland Tech Retail Growth",
    description: "x-kom seller management for technology brands in Poland: category-fit strategy, Polish specification-led catalogue content, pricing, promotions, warranty and returns operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on x-kom?",
    "a": "No. x-kom is primarily a technology retailer, and third-party range access is selective — category fit, brand strength and service capability decide acceptance, and x-kom makes that call. We prepare the range case and specification file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do x-kom fees and terms work?",
    "a": "Terms depend on the model agreed — trade margin, commission or service costs vary by category and brand rather than following one published tariff. We model net margin per product on the actual terms, including warranty and returns costs, before any range is committed."
  },
  {
    "q": "What do we need for Poland specifically?",
    "a": "Plan for Polish-language listings, manuals and customer support, an EU or Polish VAT setup as applicable, CE and product-safety documentation, and producer-responsibility registrations — WEEE for electronics, batteries and packaging EPR. We map them for your range before approaching x-kom."
  },
  {
    "q": "What categories fit x-kom best?",
    "a": "Computing and components, gaming gear, phones and accessories, audio, smart home and small electronics with a clear specification story. Lines outside technology rarely fit; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually specification and trust clarity: missing compatibility, dimensions or warranty detail, weak imagery, or a price position that loses against x-kom’s own range and Polish competitors. Tech buyers filter hard — incomplete attributes mean you never enter the comparison."
  },
  {
    "q": "Who handles warranty and returns?",
    "a": "That depends on the model agreed, but Polish consumer law and x-kom’s service reputation set a high bar. We coordinate warranty, repair and returns operations so the promise on the listing is the service delivered."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run x-kom alongside Allegro, Empik and Amazon.pl?",
    "a": "Yes. One catalogue and stock pool can serve several Polish channels, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Tech-first",
    "label": "Retail focus"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Selective",
    "label": "Range access"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Polish",
    "label": "Specs & support"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Spec-led",
    "label": "Comparison buying"
  }
];

const heroChecks = [
  "Honest model first: x-kom is a Polish technology retailer first, not an open self-serve marketplace — range access is selective and category fit decides whether a brand gets in at all",
  "Catalogue written in Polish around the specifications Polish tech buyers actually filter on — chipset, socket, refresh rate, warranty, compatibility",
  "Pricing modelled after trade terms or marketplace fees, delivery, warranty handling and returns, so a busy Black Week is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No category-fit strategy",
    "body": "Approaching x-kom with a generic electronics range and no case for why it belongs beside its core tech offer."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing CE documentation, WEEE registration or Polish manuals stalling range setup."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot filter",
    "body": "Marketing names instead of the model and specification terms Polish tech buyers search and filter on."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich specification content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during Black Week because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Launch stock missed",
    "body": "New models arriving late or in token quantities while competitors take the launch window."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Black Week and Christmas arriving with no stock, content or pricing plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Warranty eating margin",
    "body": "Repair, replacement and dead-on-arrival costs unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow technical support",
    "body": "Compatibility and setup questions answered late or in English only."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero models out of stock in peak while last-generation variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "End-of-life models never marked down or re-presented, cash stuck in old stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cables, cases, mounts and extended warranties never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "x-kom Account Management",
    "body": "Range-fit case, onboarding and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Polish titles, full specifications, compatibility and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "x-kom SEO & Discovery",
    "body": "Keyword and filter research for how Polish tech buyers search models and specifications.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Deal events and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Launch & Peak Management",
    "body": "Product launches, Black Week and Christmas planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery, dimension graphics and content that survives comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Specification clarity, accessory attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by model and generation, plus a route across Polish retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and filter research from Polish tech search behaviour",
      "Competitor range and price analysis in your category",
      "Category, attribute and compatibility requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Polish titles with brand, model and key specification clear",
      "Full dimensions, interfaces, compatibility and what’s-in-the-box detail",
      "Warranty, service and Polish manual information",
      "Copy written for shoppers comparing across Polish tech retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — capacity, colour, configuration",
      "Category placement matched to x-kom’s range architecture",
      "Imagery and content standards for specification comparison",
      "Generation architecture, current models versus clearance heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by model, variant and price band",
      "Returns and warranty-reason analysis feeding listing fixes",
      "End-of-life markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — range file, brand presentation and trading rhythm",
    "Catalogue maintenance, specifications and launch refreshes included",
    "Pricing and competitor monitoring across Polish tech retail"
  ],
  [
    "Customer and technical support coordination in Polish",
    "Operational monitoring — dispatch, delivery, warranty and ratings",
    "Returns and repair handling with root-cause tracking by model"
  ],
  [
    "Promotion and deal-event maintenance",
    "Performance reporting on sell-through, warranty costs and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Polish tech search behaviour",
    "Title optimization with model and specification terms up front",
    "Attribute completeness, which feeds specification filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Polish tech ranges",
    "Launch and seasonal content refreshed ahead of peak",
    "Competitor tracking across Polish marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Deal-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and extended warranties"
  ],
  [
    "Campaign timing built around launches, Black Week and Christmas",
    "Retail-grade creative and Polish copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against warranty and returns costs",
    "Channel-level budget split across x-kom and other Polish channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and technical-support monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, delivery and warranty performance tracking"
  ],
  [
    "Returns and repair tracking with cause analysis by model",
    "Stock and sell-through monitoring by generation and season",
    "Pricing monitoring across Polish tech competitors"
  ],
  [
    "CE, WEEE and product-data maintenance",
    "Launch, Black Week and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and speakers on shelves",
    "title": "Audio & headphone range"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop, phone and smartwatch",
    "title": "Computing & mobile"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse, stylus and keyboard on a desk",
    "title": "Specification-led presentation"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse packed in an organiser case",
    "title": "Cables & accessories"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed smart plugs and bulbs in an electronics store",
    "title": "Smart-home range"
  },
  {
    "img": "/images/elc-insight-seo.webp",
    "alt": "A gaming desk with a widescreen monitor, keyboard and headset",
    "title": "Gaming setup imagery"
  },
  {
    "img": "/images/elc-insight-retention.webp",
    "alt": "Four orange braided USB cables against a blue background",
    "title": "Accessory hero imagery"
  },
  {
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones against a yellow background",
    "title": "Headphone hero imagery"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension, port and compatibility graphics that prevent returns",
    "What’s-in-the-box and warranty visuals",
    "In-setup lifestyle context for gaming and desk lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Launch and Black Week campaign creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led models"
  ]
];

const journeyLabels = [
  "Search",
  "Specification check",
  "Warranty check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Polish tech ranges",
      "Range architecture, current models beside clearance heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification, compatibility and dimension clarity",
      "Stock availability kept honest at launch"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive Polish technical support",
      "Delivery and warranty promises kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Next-generation ranges shoppers return for",
      "Accessory, consumable and upgrade replenishment",
      "Reliability that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Launch",
  "Black Week peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Polish Tech Calendar",
    "items": [
      "Launches, Black Week, Christmas and back-to-school planned ahead",
      "Ranges built around product generations and seasonal demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by model, not blanket cuts",
      "Price monitoring across Polish channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-model support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, warranty and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next launch plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };
const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Category fit, specification quality, pricing, imagery, warranty handling and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Polish keyword and filter research, competitor range analysis, plus a margin model with terms, warranty and EPR costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around launches and the Polish tech calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deal events and visibility timed to launches and peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, warranty and returns monitored weekly, then scaling — more categories, or adjacent Polish channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Range-fit case, specification file and compliance documentation."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, compatibility, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "x-kom SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win launch and peak",
    "fit": "Stock, content and deal planning for launches and Black Week."
  },
  {
    "goal": "Protect ratings",
    "fit": "Polish technical support, warranty discipline and promises kept."
  },
  {
    "goal": "Clear end-of-life models",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Poland",
    "fit": "Multi-channel strategy across x-kom, Allegro and Amazon.pl on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Polish Tech Focus",
    "body": "x-kom shoppers compare on specification, compatibility and warranty, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Selectivity",
    "body": "Range access sits with x-kom; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Support, warranty and returns monitored weekly, because trust gates tech buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Launch Calendar Discipline",
    "body": "Launches, Black Week and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, warranty reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after terms, warranty and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "x-kom alongside Allegro and Amazon.pl, with catalogue and pricing kept in harmony."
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
    "name": "VoltEdge Audio",
    "sub": "x-kom — headphones & audio",
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and speakers arranged on wooden shelving",
    "gallery": "VoltEdge specification rebuild",
    "challenge": "Strong product, thin content: no compatibility or warranty detail in Polish and imagery that lost every comparison.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings in Polish with full specifications and retail-grade imagery, then plan Black Week stock a quarter out.",
    "result": "Conversion and peak sell-through up, with returns down on core models.",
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
    "name": "Kern Gaming",
    "sub": "x-kom — gaming peripherals",
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Colourful headphones displayed on a slatted wooden wall",
    "gallery": "Kern launch range edit",
    "challenge": "Slow variants tying up cash and launch moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, launch ranges planned ahead, and bundle offers on aged stock.",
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
    "name": "Domio Smart",
    "sub": "x-kom — smart home",
    "img": "/images/usa-ind-electronics.webp",
    "alt": "Dark shelving filled with headphones and cameras in an electronics store",
    "gallery": "Domio deal-event creative",
    "challenge": "Sales only on deal events, with accessories unattached and hero models unavailable at launch.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, launch availability planning, and promotion timing matched to the tech calendar.",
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
        "label": "Launch availability"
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
    <div className="xkm-card-head">
      <span className="xkm-tile xkm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="xkm-list-card">
      <div className="xkm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function XKomSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero xkm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">x-kom Seller Management</Pill>
              <h1>x-kom Seller Management for Technology Brands in Poland</h1>
              <p className="lead">x-kom is one of Poland’s best-known technology retailers, built on computing, gaming, phones and consumer electronics — and its shoppers are specification-literate. They filter by chipset and socket, compare benchmarks, and read warranty terms before they buy. Third-party access is selective rather than open, so category fit and product data quality decide who trades. We prepare tech brands for that bar and run the catalogue like a Polish tech concession.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row xkm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a x-kom audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="xkm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-acquisition.webp"
                  alt="A shopper browsing cameras and electronics in a store aisle"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="xkm-hero-stats">
                {heroStats.map((s) => (
                  <div className="xkm-hero-stat" key={s.label}>
                    <span className="xkm-hero-stat-icon">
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
      <section className="section xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>x-kom seller challenges we solve</h2>
            <p className="lead">Most stalled tech brands have a category-fit, specification or warranty problem long before price is the issue. A generic electronics feed rarely survives comparison against x-kom’s own range presentation.</p>
          </div>
          <div className="xkm-prob-grid">
            {problems.map((pr) => (
              <article className="xkm-prob-card" key={pr.title}>
                <span className="xkm-tile xkm-tile-orange xkm-tile-lg">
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
      <section className="section section-soft xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our x-kom services</h2>
            <p className="lead">Eight services covering the whole Polish tech operation. On x-kom, category fit, specification depth and after-sales capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="xkm-services-grid">
            {services.map((sv) => (
              <article className="xkm-service-card" key={sv.num}>
                <p className="xkm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="xkm-closing">Selling tech in Poland elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider Polish picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability on launch models and warranty and returns reliability are the things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="xkm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to x-kom.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is front-loaded, because selective range access and specification-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="xkm-ops-grid">
            {catalogCards.map((c) => (
              <article className="xkm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="xkm-closing">On the last few tech ranges we reviewed, most listings had no compatibility or warranty detail in Polish. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>x-kom search &amp; organic visibility</h2>
            <p className="lead">x-kom discovery mixes site search, specification filters, category browsing and deal events. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="xkm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>x-kom advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around x-kom centre on deal events such as Black Week, launch moments and sponsored visibility where eligible. Timing them to product cycles matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="xkm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in specification comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="xkm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="xkm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="xkm-bullets-card">
            <div className="xkm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="xkm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section xkm-page xkm-navy">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on x-kom, specification clarity, price position and warranty confidence do much of the selling.</p>
          </div>
          <div className="xkm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="xkm-journey-item">
                <h4 className="xkm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right xkm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="xkm-conv-grid">
            {conversionCards.map((c) => (
              <article className="xkm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list xkm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="xkm-closing xkm-closing-navy">A brand that only trades during Black Week quietly trains shoppers to wait. Building full-price visibility around launches is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch performance and warranty outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Polish tech calendar concentrates around Black Week, Christmas, back-to-school and major product launches. Planning range, stock and pricing around them decides a large share of the year.</p>
          </div>
          <div className="xkm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="xkm-timeline-item">
                <h4 className="xkm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right xkm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="xkm-ops-grid">
            {campaignCards.map((c) => (
              <article className="xkm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="xkm-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Week as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our x-kom growth process</h2>
            <p className="lead">Six steps. Category fit, specification quality and compliance sit at the front, because nothing else can start until the brand is accepted and products are shoppable.</p>
          </div>
          <div className="xkm-steps-grid">
            {steps.map((st) => (
              <article className="xkm-step-card" key={st.num}>
                <p className="xkm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="xkm-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>x-kom services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="xkm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`xkm-compare-row${i % 2 === 1 ? " xkm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for x-kom</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="xkm-why-grid">
            {whyUs.map((w) => (
              <article className="xkm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>x-kom results &amp; case studies</h2>
            <p className="lead">Three technology brands in Poland with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="xkm-case-grid">
            {cases.map((c) => (
              <article className="xkm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="xkm-case-sub">{c.sub}</p>
                <Image className="xkm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="xkm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="xkm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="xkm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="xkm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="xkm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="xkm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="xkm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row xkm-case-btns">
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
      <section className="section xkm-page">
        <div className="container">
          <div className="xkm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>x-kom FAQs</h2>
            <p className="lead">Eight questions that come up in most x-kom conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section xkm-page final-cta-blue xkm-cta">
        <div className="container">
          <h2>Find out what your brand could do on x-kom</h2>
          <p className="lead">Book an x-kom audit. We will review category fit, specification quality, pricing, imagery, warranty handling and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row xkm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a x-kom audit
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
