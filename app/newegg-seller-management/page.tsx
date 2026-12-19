import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Newegg Seller Management Agency | US Tech Marketplace Growth",
  description: "Newegg seller management for tech brands: marketplace application and approval readiness, specification-led catalogue content, US fulfilment options, promotions and performance operations.",
  alternates: { canonical: "https://dazzlecommerce.com/newegg-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/newegg-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Newegg Seller Management Agency | US Tech Marketplace Growth",
    description: "Newegg seller management for tech brands: marketplace application and approval readiness, specification-led catalogue content, US fulfilment options, promotions and performance operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Newegg Seller Management Agency | US Tech Marketplace Growth",
    description: "Newegg seller management for tech brands: marketplace application and approval readiness, specification-led catalogue content, US fulfilment options, promotions and performance operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};


const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Newegg?",
    "a": "Not instantly. Newegg Marketplace sellers apply and are approved, with category, brand-authorization and operational checks along the way. We prepare the application, catalogue and fulfilment plan so you present credibly, but approval and category access sit with Newegg and are never guaranteed."
  },
  {
    "q": "What do we need to sell on Newegg in the US?",
    "a": "Plan for a registered business, US tax and banking setup, brand authorization where your category requires it, and a fulfilment route that delivers to US buyers within the promise on the listing — your own US warehouse, a third-party provider, or a Newegg fulfilment option where available and suitable."
  },
  {
    "q": "How do Newegg fees work?",
    "a": "Expect category-dependent referral or commission fees, plus fulfilment, storage or shipping costs depending on the model you choose, and any advertising or promotional spend. Rates vary by category and terms, so we model net margin per SKU on the actual terms before committing range."
  },
  {
    "q": "What categories fit Newegg best?",
    "a": "PC components and peripherals, laptops and systems, gaming, networking, storage, consumer electronics, smart home and related accessories with exact specifications. General merchandise with no tech relevance converts poorly against this audience."
  },
  {
    "q": "Which fulfilment option should we use?",
    "a": "It depends on velocity, size and margin: self-fulfilment from US stock suits broad or bulky ranges, third-party fulfilment suits lean teams, and platform fulfilment where offered can help delivery speed on hero SKUs. We model landed cost and delivery promise per SKU before choosing."
  },
  {
    "q": "Why are our products visible but not converting?",
    "a": "Usually specification gaps an expert audience notices instantly: missing compatibility, dimensions or power detail, thin imagery, or delivery terms that lose against established tech sellers. Newegg buyers cross-check part numbers, and the listing has to survive that."
  },
  {
    "q": "Who owns the Newegg account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Newegg alongside Amazon, Best Buy and Walmart?",
    "a": "Yes. One catalogue and stock pool can serve several US channels, with pricing, promotions and assortment planned so channels complement rather than undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-file-circle-check",
    "value": "Application",
    "label": "Approval-led onboarding"
  },
  {
    "icon": "fa-solid fa-microchip",
    "value": "Tech-led",
    "label": "PC & electronics demand"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Spec-led",
    "label": "Expert comparison"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Peak sell-through"
  }
];

const heroChecks = [
  "Honest model first: Newegg seller access runs through application and approval — category fit, brand rights and operations are reviewed, and approval is never guaranteed",
  "Listings built for expert comparison — chipset, socket, dimensions, wattage and compatibility exact, with no marketing fog",
  "Pricing modelled after referral fees, US fulfilment, returns and promotional funding, so a deal event is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Weak application",
    "body": "Applying with no brand-authorization file, range story or fulfilment plan, then stalling in review."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing safety, labelling or brand documentation for electrical and battery products."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Marketing names instead of the part numbers and specifications builders type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the bar",
    "body": "Thin image sets with no ports, dimensions or in-build context beside detailed tech content."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on deal events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Ship times from the wrong warehouse that do not match the listing promise."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Black Friday and back-to-school arriving with no stock, content or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Compatibility-mismatch and open-box returns unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow technical support",
    "body": "Compatibility questions answered late or vaguely, costing ratings with an expert audience."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero SKUs out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Last-generation parts never marked down or re-presented as successors launch."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Build parts unattached",
    "body": "Cables, cooling, storage and peripherals never merchandised as a complete build."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Newegg Account Management",
    "body": "Application readiness, range planning and the weekly trading rhythm once approved.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Part numbers, specifications, compatibility and imagery completed to expert standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Newegg SEO & Discovery",
    "body": "Keyword research for how builders and IT buyers search components and specs.",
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
    "title": "Peak Season Management",
    "body": "Black Friday, back-to-school and launch windows planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Port, dimension and in-build imagery that survives expert comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Compatibility clarity, build attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by SKU and generation, plus a route across US tech channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from builder and IT buyer search behaviour",
      "Competitor range and price analysis by specification tier",
      "Category, attribute and brand-authorization requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, part number and key specification clear",
      "Full compatibility, dimensions, power and connector detail",
      "Warranty, driver/support and what-is-in-the-box information",
      "Copy written for buyers cross-checking across US tech retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way builders filter — capacity, speed, form factor",
      "Category placement matched to Newegg range architecture",
      "Imagery and content standards for expert comparison",
      "Generation architecture, current lines versus clearance heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by SKU, variant and price band",
      "Returns-reason analysis feeding compatibility fixes",
      "Last-generation markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — application file, range and brand presentation",
    "Catalogue maintenance, specifications and launch refreshes included",
    "Pricing and competitor monitoring across US tech retail"
  ],
  [
    "Customer service coordination with technical answers, not scripts",
    "Operational monitoring — dispatch, delivery and seller ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and deal-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from builder search behaviour",
    "Title optimization with part-number and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable specification tiers",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across US marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Deal-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that completes a build — board, memory, storage, cooling"
  ],
  [
    "Campaign timing built around Black Friday, back-to-school and launches",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and fulfilment costs",
    "Channel-level budget split across Newegg and other US channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Seller ratings, reviews and support monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch and delivery performance tracking"
  ],
  [
    "Returns tracking with compatibility cause analysis",
    "Stock and sell-through monitoring by SKU and generation",
    "Pricing monitoring across US tech competitors"
  ],
  [
    "Brand-authorization and product-data maintenance",
    "Launch and deal-event calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Specification comparison"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "A case filled with cables and electronic accessories",
    "title": "Cables & accessories"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Analytics charts for electronics conversion",
    "title": "Performance tracking"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Audio & peripherals"
  },
  {
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "title": "Gaming audio"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "title": "Laptops & systems"
  },
  {
    "img": "/images/usa-ind-electronics.webp",
    "alt": "Shelves of headphones and cameras in a dark electronics retail display",
    "title": "Electronics range"
  },
  {
    "img": "/images/elc-insight-retention.webp",
    "alt": "Four orange braided USB cables against a blue background",
    "title": "Cable detail"
  }
];

const creativeLists: string[][] = [
  [
    "Port, connector and dimension imagery, not just packshots",
    "Compatibility and form-factor graphics that prevent returns",
    "Benchmark and what-is-in-the-box visuals",
    "In-build lifestyle context for gaming and creator lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Black Friday and launch campaign creative",
    "Brand presentation maintained to tech-retail standard",
    "Short product clips for feature-led models"
  ]
];

const journeyLabels = [
  "Part search",
  "Compatibility check",
  "Delivery check",
  "Next upgrade"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable specification tiers",
      "Range architecture, current generation beside clearance heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that shows ports and scale",
      "Specification and compatibility clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and technically competent support",
      "Delivery promises kept from US stock",
      "Warranty and returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Upgrade paths buyers return for",
      "Accessory and consumable replenishment",
      "Reliability that earns the next build"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Application & range",
  "Catalogue ready",
  "Season launch",
  "Black Friday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Tech Calendar",
    "items": [
      "Black Friday, back-to-school and component launch windows planned ahead",
      "Ranges built around build and upgrade demand",
      "Stock and fulfilment capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by generation, not blanket cuts",
      "Price monitoring across US channels during events"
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
      "Net margin after fees, fulfilment and returns",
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
    "body": "Application readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "US keyword research, competitor specification analysis, plus a margin model with fees, fulfilment and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the US tech calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and compatibility detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deal events and visibility timed to peak and launches, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent US channels."
  }
];

const fitRows = [
  {
    "goal": "Get approved and launch",
    "fit": "Application readiness — brand file, catalogue and fulfilment plan."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, compatibility, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Newegg SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Black Friday and back-to-school."
  },
  {
    "goal": "Protect seller ratings",
    "fit": "Technical support, delivery discipline and returns handled well."
  },
  {
    "goal": "Clear last-generation stock",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged SKUs."
  },
  {
    "goal": "Expand across the US",
    "fit": "Multi-channel strategy across Newegg, Amazon, Best Buy and Walmart on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-microchip",
    "title": "Tech Audience Focus",
    "body": "Newegg buyers cross-check part numbers and compatibility, and we build listings that survive that check."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "Acceptance sits with Newegg; we prepare the application properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Exact product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Support, delivery and returns monitored weekly, because expert buyers punish vagueness."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Launch Calendar Discipline",
    "body": "Black Friday and launch windows planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Newegg alongside Amazon, Best Buy and Walmart, with catalogue and pricing kept in harmony."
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
    "name": "NorthPeak Components",
    "sub": "Newegg — PC components & cooling",
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "gallery": "NorthPeak compatibility rebuild",
    "challenge": "Strong parts, thin content: no socket or dimension detail and imagery that lost every comparison.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings with exact compatibility data and port-level imagery, then plan Black Friday stock a quarter out.",
    "result": "Conversion and peak sell-through up, with compatibility returns down.",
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
    "name": "VoltEdge Peripherals",
    "sub": "Newegg — gaming peripherals",
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "gallery": "VoltEdge seasonal range edit",
    "challenge": "Last-generation models tying up cash and launch moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Generation-level markdown cadence, launch ranges planned ahead, and bundle offers on aged stock.",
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
    "name": "Casa Smart Tech",
    "sub": "Newegg — smart home & networking",
    "img": "/images/aut-catalog.webp",
    "alt": "A vehicle parked beside warehouse shelves stacked with boxes",
    "gallery": "Casa deal-event creative",
    "challenge": "Sales only on deal events, with build parts unattached and hero SKUs unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Build-bundle attachment, peak availability planning, and promotion timing matched to the tech calendar.",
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
    <div className="neg-card-head">
      <span className="neg-tile neg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="neg-list-card">
      <div className="neg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function NeweggSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero neg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Newegg Seller Management</Pill>
              <h1>Newegg Seller Management for Tech & PC Brands</h1>
              <p className="lead">Newegg is where US PC builders, gamers and IT buyers go for components, systems and electronics — an audience that reads specifications before it reads marketing. Selling there runs through application and approval, category and brand checks, and fulfilment options that include shipping from US stock. We prepare tech brands for that process and run the catalogue like the spec sheet is the sales pitch, because on Newegg it is.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row neg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Newegg audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="neg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-insight-seo.webp"
                  alt="A desk with a monitor, keyboard and headphones under pink light"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="neg-hero-stats">
                {heroStats.map((s) => (
                  <div className="neg-hero-stat" key={s.label}>
                    <span className="neg-hero-stat-icon">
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
      <section className="section neg-page">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Newegg seller challenges we solve</h2>
            <p className="lead">Newegg rewards brands whose specifications are exact and whose fulfilment keeps its promises. Most stalled sellers have an application, compatibility or delivery problem long before price is the issue.</p>
          </div>
          <div className="neg-prob-grid">
            {problems.map((pr) => (
              <article className="neg-prob-card" key={pr.title}>
                <span className="neg-tile neg-tile-orange neg-tile-lg">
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
      <section className="section section-soft neg-page">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Newegg services</h2>
            <p className="lead">Eight services covering the whole US tech operation. On Newegg, approval, specification depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="neg-services-grid">
            {services.map((sv) => (
              <article className="neg-service-card" key={sv.num}>
                <p className="neg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="neg-closing">Selling in the US elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider US picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft neg-page">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and delivery and returns reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="neg-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Newegg.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section neg-page">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because approval review and expert comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="neg-ops-grid">
            {catalogCards.map((c) => (
              <article className="neg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="neg-closing">On the last few tech brands we took on, most listings had no compatibility or dimension information. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft neg-page">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Newegg search &amp; organic visibility</h2>
            <p className="lead">Newegg discovery mixes site search, category browsing, deal events and launch traffic. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="neg-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  neg-page">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Newegg advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Newegg centre on deal events, launch promotions and sponsored visibility where eligible. Timing them to the US tech calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="neg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft neg-page">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in tech comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="neg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="neg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="neg-bullets-card">
            <div className="neg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="neg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section neg-page neg-navy">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Newegg, specification clarity, price and delivery do much of the selling.</p>
          </div>
          <div className="neg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="neg-journey-item">
                <h4 className="neg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right neg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="neg-conv-grid">
            {conversionCards.map((c) => (
              <article className="neg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list neg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="neg-closing neg-closing-navy">A brand that only trades on deal events quietly trains buyers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  neg-page">
        <div className="container">
          <div className="neg-head">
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
      <section className="section neg-page">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The US tech calendar concentrates around back-to-school, Black Friday and component launch windows. Planning range, stock and fulfilment capacity around them decides a large share of the year.</p>
          </div>
          <div className="neg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="neg-timeline-item">
                <h4 className="neg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right neg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="neg-ops-grid">
            {campaignCards.map((c) => (
              <article className="neg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="neg-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft neg-page">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Newegg growth process</h2>
            <p className="lead">Six steps. Approval, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="neg-steps-grid">
            {steps.map((st) => (
              <article className="neg-step-card" key={st.num}>
                <p className="neg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="neg-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section neg-page">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Newegg services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="neg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`neg-compare-row${i % 2 === 1 ? " neg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft neg-page">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Newegg</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="neg-why-grid">
            {whyUs.map((w) => (
              <article className="neg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section neg-page">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Newegg results &amp; case studies</h2>
            <p className="lead">Three tech brands in the US with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="neg-case-grid">
            {cases.map((c) => (
              <article className="neg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="neg-case-sub">{c.sub}</p>
                <Image className="neg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="neg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="neg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="neg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="neg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="neg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="neg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="neg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row neg-case-btns">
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
      <section className="section neg-page">
        <div className="container">
          <div className="neg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Newegg FAQs</h2>
            <p className="lead">Eight questions that come up in most Newegg conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section neg-page final-cta-blue neg-cta">
        <div className="container">
          <h2>Find out what your brand could do on Newegg</h2>
          <p className="lead">Book a Newegg audit. We will review application readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row neg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Newegg audit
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
