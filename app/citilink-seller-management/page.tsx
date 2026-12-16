import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "Citilink Seller Management Agency | Russia Electronics Marketplace Growth",
  description: "Citilink seller management for electronics and appliance brands in Russia: curated onboarding readiness, Russian-language catalogue content, EAC compliance, specification-led search, promotions and fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/citilink-seller-management/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/citilink-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Citilink Seller Management Agency | Russia Electronics Marketplace Growth",
    description: "Citilink seller management for electronics and appliance brands in Russia: curated onboarding readiness, Russian-language catalogue content, EAC compliance, specification-led search, promotions and fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Citilink Seller Management Agency | Russia Electronics Marketplace Growth",
    description: "Citilink seller management for electronics and appliance brands in Russia: curated onboarding readiness, Russian-language catalogue content, EAC compliance, specification-led search, promotions and fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Citilink?",
    "a": "No. Citilink is a curated Russian electronics retailer, and supplier or marketplace acceptance, category access and commercial terms sit with Citilink. Expect to need a Russian legal entity or an established local partner, Russian-language documentation and product compliance evidence. We prepare the case so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "Is it lawful for our company to sell into Russia?",
    "a": "That depends on your jurisdiction, your products and the current sanctions and export-control rules, which change. Some categories and technologies are restricted, and payment, insurance and shipping routes have narrowed. We flag the questions early and work only through lawful routes with your legal advisers — if the answer is no, we will say so before you spend on onboarding."
  },
  {
    "q": "What compliance do electronics need for Russia?",
    "a": "Expect EAC conformity assessment for most electronics and appliances, Russian-language labelling and manuals, and category-specific requirements such as energy labelling or radio-frequency rules. Brand authorisation matters too: grey or parallel-import stock without a clear legal basis creates takedown and warranty problems. We map the file for your range before applying."
  },
  {
    "q": "How do Citilink fees and terms work?",
    "a": "Terms depend on the route — supplier wholesale arrangements and marketplace models differ, and commission, logistics, returns and promotional contributions vary by category and agreement. We model net margin per product on the actual terms offered, in roubles and after returns, rather than quoting generic rates."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually specification and comparison: incomplete attributes that exclude you from filters, thin Russian-language content, or price and warranty terms that lose against established brands. Citilink shoppers compare tables, not slogans — listings that withhold detail get filtered out."
  },
  {
    "q": "Who handles fulfilment, delivery and returns?",
    "a": "That depends on the model agreed with Citilink, from supplier deliveries into its network to seller-fulfilled marketplace orders. Either way, delivery promises across Russian distances, installation for large appliances and warranty returns need a real local operation behind them. We coordinate the standards and monitor performance."
  },
  {
    "q": "Who owns the Citilink account and catalogue?",
    "a": "You do, always — or your Russian entity or partner where the structure requires it, with that ownership documented clearly. We operate as your partner with the access you grant, and catalogue and trading documentation stay with you if the relationship ends."
  },
  {
    "q": "Can you run Citilink alongside DNS Shop and other channels?",
    "a": "Yes, where the routes are lawful and the entity structure supports it. One Russian-language catalogue and stock pool can serve several channels, with pricing planned so they do not undercut each other. See our DNS Shop and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Supplier onboarding"
  },
  {
    "icon": "fa-solid fa-microchip",
    "value": "Spec-led",
    "label": "Comparison shoppers"
  },
  {
    "icon": "fa-solid fa-certificate",
    "value": "EAC",
    "label": "Compliance ready"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & service"
  }
];

const heroChecks = [
  "Honest model first: Citilink onboarding is curated — we build the supplier or seller case, and Citilink decides who is accepted and on what terms",
  "Russian-language catalogue written for specification-led comparison: complete attributes, EAC documentation and warranty terms stated plainly",
  "Sanctions, export-control, payment and shipping reality checked before any range is committed — no route that depends on evading restrictions"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Citilink with a generic deck and no category-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "EAC and labelling gaps",
    "body": "Missing conformity documents, Russian manuals or labels stalling supplier setup and listings."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "English brand jargon instead of the Russian product and specification terms shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Attributes left blank",
    "body": "Incomplete specification tables that drop products out of the filters shoppers actually use."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sanctions and payment risk",
    "body": "Committing stock before checking export controls, banking routes and how revenue gets home."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Dispatch and delivery times that ignore Russian distances and regional availability."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "New Year and seasonal sale peaks arriving with no stock, content or promotion plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Electronics returns and warranty cases unplanned in pricing, turning peak into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Russian-language care",
    "body": "Questions answered late or in the wrong language, denting ratings with demanding shoppers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero models out of stock in peak while slow configurations tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never marked down or re-presented, cash stuck in the wrong stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cases, cables, extended warranties and consumables never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Citilink Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Russian-language titles, full specifications, attributes and imagery to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Citilink SEO & Discovery",
    "body": "Keyword research for how Russian shoppers search products, models and specifications.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Sale events and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "New Year, back-to-school and seasonal appliance peaks planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Specification graphics and imagery that hold up beside established electronics brands.",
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
    "body": "Sell-through by model and season, plus a lawful route across Russian retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Russian shopper search behaviour",
      "Competitor range and price analysis in your category",
      "EAC, labelling and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Russian-language titles with brand, model and key specification clear",
      "Complete specification tables, compatibility and what's-in-the-box detail",
      "Warranty, service-centre and care information stated plainly",
      "Copy written for shoppers comparing across Russian electronics retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — memory, screen size, capacity, colour",
      "Category placement matched to Citilink's range architecture",
      "Imagery and content standards for specification-led comparison",
      "Seasonal range architecture, core versus promotional models"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by model, configuration and price band",
      "Returns and warranty-reason analysis feeding listing fixes",
      "Slow line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across Russian electronics retail"
  ],
  [
    "Russian-language customer service coordination",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns and warranty handling with root-cause tracking by product"
  ],
  [
    "Promotion and sale-event maintenance",
    "Performance reporting on sell-through, returns and net margin in roubles",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Russian shopper search behaviour",
    "Title optimization with product, model and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Russian retail ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Russian marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and extended warranties"
  ],
  [
    "Campaign timing built around New Year, back-to-school and seasonal peaks",
    "Russian-language creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and warranty rate",
    "Channel-level budget split across Citilink and other lawful channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and Russian-language service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and regional delivery performance tracking"
  ],
  [
    "Returns and warranty tracking with cause analysis by product",
    "Stock and sell-through monitoring by model and season",
    "Pricing monitoring across Russian retail competitors"
  ],
  [
    "EAC, labelling and product-data maintenance",
    "Sale-event and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse and stylus laid out on a desk for comparison",
    "title": "Specification comparison"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Audio category edit"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & appliances"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse packed neatly in an organiser case",
    "title": "Accessories & what's in the box"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Home & large appliances"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Regional home delivery"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Seller operations"
  },
  {
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on wooden shelving in a store",
    "title": "Electronics retail presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Russian-language feature callouts on key models"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and sale-event creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search & filters",
  "Specification table",
  "Availability check",
  "Warranty & repeat"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Russian retail ranges",
      "Range architecture, core models beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Complete specification and compatibility clarity",
      "Stock availability kept honest by region"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive Russian-language care",
      "Delivery and installation promises kept",
      "Warranty and returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal model drops shoppers return for",
      "Accessory and consumable replenishment",
      "Service quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Entity & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Russian Retail Calendar",
    "items": [
      "New Year, back-to-school and seasonal peaks planned ahead",
      "Ranges built around seasonal demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by model, not blanket cuts",
      "Price monitoring across channels during events"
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
      "Net margin after fees, logistics and returns",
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, EAC file, fulfilment and returns — plus a plain check on whether the route is lawful for you. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Russian keyword research, competitor range analysis, plus a margin model with fees, logistics and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Russian retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sale events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and warranty cases monitored weekly, then scaling — more categories, or adjacent lawful channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — category-fit case, catalogue and EAC compliance file."
  },
  {
    "goal": "Check the route is lawful",
    "fit": "Sanctions, export-control, payment and shipping questions mapped before stock moves."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, attributes, imagery and Russian-language titles."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Citilink SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for New Year and seasonal peaks."
  },
  {
    "goal": "Protect ratings",
    "fit": "Russian-language care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Expand across Russian retail",
    "fit": "Multi-channel strategy across Citilink, DNS Shop and your own store on one catalogue plan, where lawful."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Electronics Retail Focus",
    "body": "Citilink shoppers compare specification tables, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Citilink; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, not admin — attributes decide filter visibility."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and warranty cases monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "New Year and seasonal peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, logistics and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Citilink alongside DNS Shop and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Volta Audio",
    "sub": "Citilink — headphones & audio",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop, phone and smartwatch",
    "gallery": "Volta specification rebuild",
    "challenge": "Strong product, thin content: incomplete specification tables and listings dropping out of shopper filters.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings in Russian with complete attributes and retail-grade imagery, then plan New Year stock a quarter out.",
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
    "name": "DomTekhnika Living",
    "sub": "Citilink — home appliances",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "DomTekhnika seasonal range edit",
    "challenge": "Slow configurations tying up cash and seasonal appliance moments missed because drops were never ready.",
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
    "name": "NordSound Accessories",
    "sub": "Citilink — audio accessories",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones photographed against a bright yellow background",
    "gallery": "NordSound deal-event creative",
    "challenge": "Sales only on sale events, with accessories unattached and hero models out of stock in peak.",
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
    <div className="ctl-card-head">
      <span className="ctl-tile ctl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ctl-list-card">
      <div className="ctl-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CitilinkSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ctl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Citilink Seller Management</Pill>
              <h1>Citilink Seller Management for Electronics Brands in Russia</h1>
              <p className="lead">Citilink is one of Russia's best-known electronics and home-appliance retailers, and its shoppers behave like engineers: they filter by chipset, screen, capacity and warranty, compare full specification tables, and read the fine print before they buy. Routes to sell through Citilink — as a supplier or through its marketplace arrangements where available — are curated, Russian-language and compliance-heavy. We prepare brands for that bar, honestly, including whether selling into Russia is lawful and practical for your business at all.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ctl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Citilink audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ctl-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/elc-acquisition.webp" alt="A shopper comparing cameras and electronics in a brightly lit retail store" width={1920} height={1280} priority />
              </div>
              <div className="ctl-hero-stats">
                {heroStats.map((s) => (
                  <div className="ctl-hero-stat" key={s.label}>
                    <span className="ctl-hero-stat-icon">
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
      <section className="section ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Citilink seller challenges we solve</h2>
            <p className="lead">Citilink rewards brands that fit its electronics range architecture and can service Russian shoppers at retail speed. Most stalled sellers have an onboarding, compliance or specification problem long before price is the issue.</p>
          </div>
          <div className="ctl-prob-grid">
            {problems.map((pr) => (
              <article className="ctl-prob-card" key={pr.title}>
                <span className="ctl-tile ctl-tile-orange ctl-tile-lg">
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
      <section className="section section-soft ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our Citilink services</h2>
            <p className="lead">Eight services covering the whole Russian electronics operation. On Citilink, acceptance, compliance and specification quality gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ctl-services-grid">
            {services.map((sv) => (
              <article className="ctl-service-card" key={sv.num}>
                <p className="ctl-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ctl-closing">Selling through Russian retail elsewhere too? See <Link href="/dns-shop-seller-management/">DNS Shop</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and Russian-language service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ctl-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Citilink.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and specification-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="ctl-ops-grid">
            {catalogCards.map((c) => (
              <article className="ctl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ctl-closing">On the last few electronics brands we took on, most listings had incomplete specification tables. Completing them is usually free filter visibility and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>Citilink search &amp; organic visibility</h2>
            <p className="lead">Citilink discovery mixes site search, specification filters, category browsing and sale events. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ctl-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>Citilink advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Citilink centre on sale events, seasonal campaigns and sponsored visibility where eligible. Timing them to the Russian retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ctl-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in specification-led comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ctl-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ctl-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ctl-bullets-card">
            <div className="ctl-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ctl-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ctl-page ctl-navy">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Citilink, specification completeness, price, warranty and availability do much of the selling.</p>
          </div>
          <div className="ctl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ctl-journey-item">
                <h4 className="ctl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ctl-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ctl-conv-grid">
            {conversionCards.map((c) => (
              <article className="ctl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ctl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ctl-closing ctl-closing-navy">A brand that only trades on sale events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and warranty outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Russian retail calendar concentrates around New Year, back-to-school, spring home refresh and seasonal sale events. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="ctl-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ctl-timeline-item">
                <h4 className="ctl-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ctl-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ctl-ops-grid">
            {campaignCards.map((c) => (
              <article className="ctl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ctl-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating New Year as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our Citilink growth process</h2>
            <p className="lead">Six steps. Legality, acceptance, compliance and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="ctl-steps-grid">
            {steps.map((st) => (
              <article className="ctl-step-card" key={st.num}>
                <p className="ctl-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ctl-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>Citilink services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="ctl-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ctl-compare-row${i % 2 === 1 ? " ctl-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for Citilink</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ctl-why-grid">
            {whyUs.map((w) => (
              <article className="ctl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Citilink results &amp; case studies</h2>
            <p className="lead">Three electronics brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ctl-case-grid">
            {cases.map((c) => (
              <article className="ctl-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ctl-case-sub">{c.sub}</p>
                <Image className="ctl-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ctl-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ctl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ctl-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ctl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ctl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ctl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ctl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ctl-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Citilink FAQs</h2>
            <p className="lead">Eight questions that come up in most Citilink conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ctl-page final-cta-blue ctl-cta">
        <div className="container">
          <h2>Find out what your brand could do on Citilink</h2>
          <p className="lead">Book a Citilink audit. We will review onboarding readiness, range fit, catalogue quality, pricing, EAC compliance, fulfilment and returns — and whether the route is lawful and practical for your business — and tell you which two things to fix first, whether or not you hire us.</p>
          <div className="btn-row ctl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Citilink audit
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
