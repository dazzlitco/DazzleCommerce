import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "PcComponentes Seller Management Agency | Spain Tech Marketplace Growth",
  description: "PcComponentes seller management for technology brands in Spain: marketplace onboarding, Spanish catalogue content, specification-led listings, promotions, EU VAT and compliance.",
  alternates: { canonical: "https://dazzlecommerce.com/pccomponentes-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/pccomponentes-seller-management/",
    siteName: "Dazzle Commerce",
    title: "PcComponentes Seller Management Agency | Spain Tech Marketplace Growth",
    description: "PcComponentes seller management for technology brands in Spain: marketplace onboarding, Spanish catalogue content, specification-led listings, promotions, EU VAT and compliance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PcComponentes Seller Management Agency | Spain Tech Marketplace Growth",
    description: "PcComponentes seller management for technology brands in Spain: marketplace onboarding, Spanish catalogue content, specification-led listings, promotions, EU VAT and compliance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on PcComponentes?",
    "a": "PcComponentes runs a marketplace alongside its own retail range, and seller acceptance, category access and range fit sit with PcComponentes. We prepare the seller case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do PcComponentes fees work?",
    "a": "Expect category-dependent commission and possible service or fulfilment costs under the terms PcComponentes offers you; rates are agreed per seller and category rather than published as one flat tariff. We model net margin per product on the actual terms before any range is committed."
  },
  {
    "q": "What do we need for Spain specifically?",
    "a": "Plan for Spanish or EU VAT arrangements as applicable, Spanish-language listings and customer care, and producer-responsibility registrations — WEEE for electrical equipment, batteries and packaging where they apply. We map them for your range before applying."
  },
  {
    "q": "What categories fit PcComponentes best?",
    "a": "Computing and components, gaming, phones, TV and audio, smart home, appliances and accessories with a clear specification story. Lines outside technology rarely fit; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually specification clarity: missing compatibility, dimensions or warranty detail, weak imagery, or delivery terms that lose against established sellers. PcComponentes shoppers are specification-literate and compare hard."
  },
  {
    "q": "Who handles delivery and after-sales?",
    "a": "That depends on the model agreed with PcComponentes, but fast dispatch and clear warranty handling set the bar. We coordinate operations so the service promised on the listing is the service delivered."
  },
  {
    "q": "Who owns the PcComponentes account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run PcComponentes alongside Amazon.es and MediaMarkt?",
    "a": "Yes. One catalogue and stock pool can serve several Spanish channels, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Seller onboarding"
  },
  {
    "icon": "fa-solid fa-microchip",
    "value": "Tech-first",
    "label": "Spain marketplace"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Spanish",
    "label": "Localised listings"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Spec-led",
    "label": "Comparison shopping"
  }
];

const heroChecks = [
  "Honest model first: PcComponentes marketplace access is selective — category fit and service standards decide acceptance, and PcComponentes makes that call",
  "Catalogue written in Spanish for shoppers comparing specification, compatibility and warranty, with delivery promises kept honest",
  "Pricing modelled after commission, fulfilment, returns and Spanish compliance costs, so a busy campaign period is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching PcComponentes with a generic deck and no category-fit or service case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing WEEE, battery or packaging registrations stalling seller setup."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product and specification terms Spanish shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich tech content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during campaign events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Back-to-school, Black Friday and Christmas arriving with no stock or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Faulty-item returns and warranty handling unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Compatibility and warranty questions answered late or in English only."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero models out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "End-of-line models never marked down or re-presented, cash stuck in old stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cables, cases, mounts and warranties never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "PcComponentes Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Spanish titles, specifications, compatibility data and imagery to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "PcComponentes SEO & Discovery",
    "body": "Keyword research for how Spanish shoppers search tech and specifications.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign events plus sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Back-to-school, Black Friday and Christmas planned with stock ready."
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
    "body": "Sell-through by model and season, plus a route across Spanish tech channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Spanish shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, compatibility and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Spanish titles with brand, model and key specification clear",
      "Full dimensions, connectivity, compatibility and warranty detail",
      "What's-in-the-box and setup information",
      "Copy written for shoppers comparing across Spanish tech retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — capacity, colour, size",
      "Category placement matched to PcComponentes' range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core models versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by model, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "End-of-line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across Spanish tech retail"
  ],
  [
    "Customer service coordination in Spanish within retail response standards",
    "Operational monitoring — dispatch, delivery, warranty and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Spanish shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Spanish tech ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Spanish marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories, cases and warranties"
  ],
  [
    "Campaign timing built around back-to-school and Black Friday",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Channel-level budget split across PcComponentes and other Spanish channels",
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
    "Stock and sell-through monitoring by style and season",
    "Pricing monitoring across comparable competitors"
  ],
  [
    "Compliance, product-data and localisation maintenance",
    "Campaign and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "Shopper browsing cameras and electronics in a store aisle",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "Smartphone, mouse, stylus and keyboard on a desk",
    "title": "Specification-led listings"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop, phone and watch",
    "title": "Audio & wearables range"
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
    "img": "/images/elc-insight-retention.webp",
    "alt": "Four orange braided USB cables against a blue background",
    "title": "Accessory hero imagery"
  },
  {
    "img": "/images/elc-insight-seo.webp",
    "alt": "Gaming desk with monitor, keyboard and purple backlighting",
    "title": "Gaming setup imagery"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Delivery truck being unloaded outside a stone building",
    "title": "Tech logistics"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and compatibility graphics that prevent returns",
    "What's-in-the-box and port-layout visuals",
    "Lifestyle context for gaming and home lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Campaign and peak-season creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led models"
  ]
];

const journeyLabels = [
  "Search",
  "Specification check",
  "Compatibility check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Spanish tech ranges",
      "Range architecture, core models beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification, dimension and compatibility clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive Spanish customer care",
      "Delivery and warranty promises kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges shoppers return for",
      "Accessory and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Campaign peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Spanish Retail Calendar",
    "items": [
      "Back-to-school, Black Friday and Christmas planned ahead",
      "Ranges built around seasonal tech demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by model, not blanket cuts",
      "Price monitoring across Spanish channels during events"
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
    "body": "Spanish keyword research, competitor range analysis, plus a margin model with fees, delivery and compliance costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Spanish retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent Spanish channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, compatibility, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "PcComponentes SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for back-to-school and Black Friday."
  },
  {
    "goal": "Protect ratings",
    "fit": "Spanish customer care, delivery discipline and warranty promises kept."
  },
  {
    "goal": "Clear end-of-line models",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Spain",
    "fit": "Multi-channel strategy across PcComponentes, Amazon.es and MediaMarkt on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-microchip",
    "title": "Spanish Tech Focus",
    "body": "PcComponentes shoppers compare on specification, compatibility and warranty, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Selection",
    "body": "Acceptance sits with PcComponentes; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates big-ticket buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign Calendar Discipline",
    "body": "Back-to-school and Black Friday planned well ahead rather than reactively."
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
    "body": "PcComponentes alongside Amazon.es and MediaMarkt, with catalogue and pricing kept in harmony."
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
    "name": "Voltia Audio",
    "sub": "PcComponentes — headphones & audio",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones against a yellow background",
    "gallery": "Voltia specification rebuild",
    "challenge": "Strong product, thin content: no compatibility or warranty detail and imagery that lost every comparison.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings in Spanish with full specifications and retail-grade imagery, then plan campaign stock a quarter out.",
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
    "name": "Nexo Gaming",
    "sub": "PcComponentes — gaming peripherals",
    "img": "/images/tsb-laptop.webp",
    "alt": "Woman working on a laptop at a desk in a bright office",
    "gallery": "Nexo seasonal range edit",
    "challenge": "Slow variants tying up cash and back-to-school moments missed because drops were never ready.",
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
    "name": "Casa Conectada",
    "sub": "PcComponentes — smart home & living",
    "img": "/images/our-technology-stack-hero.webp",
    "alt": "Monitor showing charts and graphs on a desk with a keyboard",
    "gallery": "Casa Conectada campaign creative",
    "challenge": "Sales only on campaign events, with accessories unattached and hero models unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning, and promotion timing matched to the retail calendar.",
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
    <div className="pcc-card-head">
      <span className="pcc-tile pcc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="pcc-list-card">
      <div className="pcc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PcComponentesSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero pcc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">PcComponentes Seller Management</Pill>
              <h1>PcComponentes Seller Management for Tech Brands in Spain</h1>
              <p className="lead">PcComponentes is Spain's technology-led online retailer, with a marketplace sitting alongside its own range. Category fit, specification quality and service standards decide who trades, and presentation decides who sells. We prepare brands for that bar and run the catalogue like a Spanish tech concession, campaign season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row pcc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a PcComponentes audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="pcc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="Retail display of headphones, audio devices and speakers on shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="pcc-hero-stats">
                {heroStats.map((s) => (
                  <div className="pcc-hero-stat" key={s.label}>
                    <span className="pcc-hero-stat-icon">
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
      <section className="section pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>PcComponentes seller challenges we solve</h2>
            <p className="lead">PcComponentes rewards brands that fit its technology architecture and can match its service expectations. Most stalled sellers have an onboarding, specification or delivery problem long before price is the issue.</p>
          </div>
          <div className="pcc-prob-grid">
            {problems.map((pr) => (
              <article className="pcc-prob-card" key={pr.title}>
                <span className="pcc-tile pcc-tile-orange pcc-tile-lg">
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
      <section className="section section-soft pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our PcComponentes services</h2>
            <p className="lead">Eight services covering the whole Spanish tech operation. On PcComponentes, acceptance, specification depth and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="pcc-services-grid">
            {services.map((sv) => (
              <article className="pcc-service-card" key={sv.num}>
                <p className="pcc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="pcc-closing">Selling in Spain elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider Spanish picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and warranty reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="pcc-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to PcComponentes.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because selective acceptance and specification-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="pcc-ops-grid">
            {catalogCards.map((c) => (
              <article className="pcc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pcc-closing">On the last few tech brands we took on, most listings had no compatibility or warranty information. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>PcComponentes search &amp; organic visibility</h2>
            <p className="lead">PcComponentes discovery mixes site search, category browsing, campaign events and seasonal promotions. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="pcc-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>PcComponentes advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around PcComponentes centre on campaign events, seasonal promotions and sponsored visibility where eligible. Timing them to the Spanish retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="pcc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in tech comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="pcc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="pcc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="pcc-bullets-card">
            <div className="pcc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="pcc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section pcc-page pcc-navy">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on PcComponentes, specification clarity, price and service do much of the selling.</p>
          </div>
          <div className="pcc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="pcc-journey-item">
                <h4 className="pcc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pcc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pcc-conv-grid">
            {conversionCards.map((c) => (
              <article className="pcc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list pcc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="pcc-closing pcc-closing-navy">A brand that only trades during campaign events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  pcc-page">
        <div className="container">
          <div className="pcc-head">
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
      <section className="section pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Spanish retail calendar concentrates around back-to-school, Black Friday and Christmas. Planning range, stock and delivery capacity around them decides a large share of the year.</p>
          </div>
          <div className="pcc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="pcc-timeline-item">
                <h4 className="pcc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pcc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pcc-ops-grid">
            {campaignCards.map((c) => (
              <article className="pcc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pcc-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our PcComponentes growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="pcc-steps-grid">
            {steps.map((st) => (
              <article className="pcc-step-card" key={st.num}>
                <p className="pcc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="pcc-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>PcComponentes services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="pcc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`pcc-compare-row${i % 2 === 1 ? " pcc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for PcComponentes</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="pcc-why-grid">
            {whyUs.map((w) => (
              <article className="pcc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>PcComponentes results &amp; case studies</h2>
            <p className="lead">Three technology brands in Spain with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="pcc-case-grid">
            {cases.map((c) => (
              <article className="pcc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="pcc-case-sub">{c.sub}</p>
                <Image className="pcc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="pcc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="pcc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="pcc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="pcc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="pcc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="pcc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="pcc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row pcc-case-btns">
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
      <section className="section pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>PcComponentes FAQs</h2>
            <p className="lead">Eight questions that come up in most PcComponentes conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section pcc-page final-cta-blue pcc-cta">
        <div className="container">
          <h2>Find out what your brand could do on PcComponentes</h2>
          <p className="lead">Book a PcComponentes audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row pcc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a PcComponentes audit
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
