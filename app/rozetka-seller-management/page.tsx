import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Rozetka Seller Management Agency | Ukraine Marketplace Growth",
  description: "Rozetka seller management for brands selling in Ukraine: seller onboarding readiness, Ukrainian-language listings, local entity and tax setup, Nova Poshta delivery, promotions and ratings.",
  alternates: { canonical: "https://dazzlecommerce.com/rozetka-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/rozetka-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Rozetka Seller Management Agency | Ukraine Marketplace Growth",
    description: "Rozetka seller management for brands selling in Ukraine: seller onboarding readiness, Ukrainian-language listings, local entity and tax setup, Nova Poshta delivery, promotions and ratings.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rozetka Seller Management Agency | Ukraine Marketplace Growth",
    description: "Rozetka seller management for brands selling in Ukraine: seller onboarding readiness, Ukrainian-language listings, local entity and tax setup, Nova Poshta delivery, promotions and ratings.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Rozetka?",
    "a": "Rozetka runs a seller marketplace alongside its own retail range, but acceptance, category access and commercial terms sit with Rozetka. Expect to need a Ukrainian legal entity or registered entrepreneur status, tax registration and compliant product documentation. We prepare the onboarding case and catalogue so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "Do listings need to be in Ukrainian?",
    "a": "Yes — Ukrainian is the language of commerce in Ukraine, and product information for consumers must be provided in Ukrainian. Listings written only in Russian or English underperform and can create compliance problems. We write and maintain full Ukrainian-language titles, descriptions, specifications and service information."
  },
  {
    "q": "What entity and tax setup do we need?",
    "a": "Most sellers operate through a Ukrainian company or a registered sole proprietor (FOP), with VAT and income-tax treatment depending on turnover and structure. The right choice depends on your volumes, imports and staffing, so we map the options with local accountants and lawyers rather than guessing — and we do not build on nominee arrangements that will not stand up."
  },
  {
    "q": "How do Rozetka fees and terms work?",
    "a": "Commission, fulfilment, delivery and returns costs vary by category and by the model agreed with Rozetka. We model net margin per product on the actual terms offered, in hryvnia and after delivery and returns, rather than quoting generic rates."
  },
  {
    "q": "How does wartime disruption affect delivery?",
    "a": "Honestly: air alerts, power outages, damaged infrastructure and frontline or occupied areas all affect dispatch and delivery, and some destinations cannot be served at all. Nova Poshta and other carriers have kept much of the country moving, but ETAs must be realistic by region and updated when conditions change. We plan stock, dispatch cut-offs and customer messaging around that reality instead of promising peacetime service."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually language, specification and delivery: listings not fully in Ukrainian, incomplete attributes that drop you from filters, or delivery terms and prices that lose against established sellers. Rozetka shoppers compare carefully and read reviews — thin listings get skipped."
  },
  {
    "q": "Who handles fulfilment, delivery and returns?",
    "a": "That depends on the model agreed with Rozetka, from seller-fulfilled orders shipped via Nova Poshta or couriers to marketplace-supported fulfilment where available. Returns and warranty handling need a Ukrainian address and process behind them. We coordinate the standards and monitor performance."
  },
  {
    "q": "Who owns the Rozetka account and catalogue?",
    "a": "You do, always — through your Ukrainian entity where the structure requires it, with ownership documented clearly. We operate as your partner with the access you grant, and catalogue and trading documentation stay with you if the relationship ends."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Leading",
    "label": "Ukraine marketplace"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Ukrainian",
    "label": "Language-first listings"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Nova Poshta",
    "label": "Branch & locker delivery"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & service"
  }
];

const heroChecks = [
  "Honest model first: seller acceptance, category access and terms sit with Rozetka — we prepare the onboarding case and catalogue, and Rozetka decides",
  "Ukrainian-language listings written for how shoppers in Ukraine actually search, compare and read delivery terms",
  "Wartime logistics planned honestly: Nova Poshta and courier realities, regional delivery limits and realistic dispatch times, stated up front"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Applying without an entity, tax and category-fit plan, then stalling in document requests."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Listings not in Ukrainian",
    "body": "Russian or English copy that underperforms in search and risks compliance problems."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Attributes left blank",
    "body": "Incomplete specifications that drop products out of the filters shoppers actually use."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Entity and tax confusion",
    "body": "Wrong structure chosen early, creating VAT, import and banking problems later."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Delivery promises broken",
    "body": "Peacetime ETAs promised into wartime conditions, then ratings paid for it."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Regional blind spots",
    "body": "Stock and dispatch planned as if every region were equally reachable, when it is not."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Black Friday and New Year peaks arriving with no stock, content or promotion plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Delivery, returns and warranty costs unplanned in pricing, turning peak into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Ukrainian-language care",
    "body": "Questions answered late or in the wrong language, denting ratings and trust."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in peak while slow variants tie up cash and warehouse space."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never marked down or re-presented, cash stuck in the wrong stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cases, cables, warranties and consumables never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Rozetka Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Ukrainian-language titles, specifications, attributes and imagery to marketplace standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Rozetka SEO & Discovery",
    "body": "Keyword research for how Ukrainian shoppers search products, brands and specifications.",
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
    "body": "Black Friday, New Year and seasonal peaks planned with stock and dispatch capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and specification graphics that hold up beside established marketplace sellers.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Specification clarity, accessory attachment and honest delivery terms that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and region, plus a route across Ukrainian retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Ukrainian shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Entity, tax, labelling and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Ukrainian-language titles with brand, product and key specification clear",
      "Full specifications, compatibility and what's-in-the-box detail",
      "Warranty, service and returns information stated plainly",
      "Copy written for shoppers comparing across Ukrainian retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity, memory",
      "Category placement matched to Rozetka's range architecture",
      "Imagery and content standards for marketplace comparison",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant, region and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across Ukrainian retail"
  ],
  [
    "Ukrainian-language customer service coordination",
    "Operational monitoring — dispatch, Nova Poshta handover and ratings",
    "Returns and warranty handling with root-cause tracking by product"
  ],
  [
    "Promotion and sale-event maintenance",
    "Performance reporting on sell-through, returns and net margin in hryvnia",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Ukrainian shopper search behaviour",
    "Title optimization with product and specification terms up front, in Ukrainian",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Ukrainian retail ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Ukrainian marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around Black Friday, New Year and seasonal peaks",
    "Ukrainian-language creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against delivery and returns rate",
    "Channel-level budget split across Rozetka and other Ukrainian channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and Ukrainian-language service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and regional delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line, region and season",
    "Pricing monitoring across Ukrainian retail competitors"
  ],
  [
    "Labelling, documentation and product-data maintenance",
    "Sale-event, peak and disruption calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare and beauty products arranged neatly on a light surface",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/noon-tile-lifestyle.webp",
    "alt": "A woman in a bright kitchen opening a drawer beside shelved ceramics",
    "title": "Home & kitchen lifestyle"
  },
  {
    "img": "/images/walmart-tile-main.webp",
    "alt": "A white game controller with colourful buttons photographed close up",
    "title": "Gaming & electronics"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Shelves stacked with sealed bags of coffee or dry goods in a store",
    "title": "Grocery & everyday lines"
  },
  {
    "img": "/images/jumia-tile-lifestyle.webp",
    "alt": "A living room with wooden shelving, plants and a leather armchair",
    "title": "Furniture & home"
  },
  {
    "img": "/images/aus-journey-delivery.webp",
    "alt": "A courier handing a parcel to a customer at her front door",
    "title": "Nova Poshta & courier delivery"
  },
  {
    "img": "/images/tvv-warehouse.webp",
    "alt": "A warehouse worker stocking boxed goods in a storeroom",
    "title": "Seller warehouse operations"
  },
  {
    "img": "/images/daraz-tile-main.webp",
    "alt": "Eyeglasses arranged in a circle on a lit display stand",
    "title": "Fashion & accessories"
  }
];

const creativeLists: string[][] = [
  [
    "Marketplace-grade hero imagery, not just packshots",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Ukrainian-language feature callouts on key lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and sale-event creative",
    "Brand presentation maintained to marketplace standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search in Ukrainian",
  "Product page",
  "Delivery options",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Ukrainian retail ranges",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification and compatibility clarity, in Ukrainian",
      "Stock availability kept honest by region"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive Ukrainian-language care",
      "Delivery promises that reflect real conditions",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal range drops shoppers return for",
      "Accessory and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Entity & tax",
  "Catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Ukrainian Retail Calendar",
    "items": [
      "Black Friday, New Year and seasonal peaks planned ahead",
      "Ranges built around seasonal demand",
      "Stock and dispatch planning against peak and disruption risk"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels during events"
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
    "body": "Onboarding readiness, entity and tax structure, range fit, catalogue quality, pricing, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Ukrainian keyword research, competitor range analysis, plus a margin model with fees, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Ukrainian retail calendar, with named owners and target metrics."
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
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent Ukrainian channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — entity and tax setup, category-fit case and catalogue file."
  },
  {
    "goal": "Localise properly",
    "fit": "Full Ukrainian-language listings, specifications and service information."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Rozetka SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, dispatch capacity and deal planning for Black Friday and New Year."
  },
  {
    "goal": "Protect ratings",
    "fit": "Ukrainian-language care, honest ETAs and delivery promises kept."
  },
  {
    "goal": "Expand across Ukrainian retail",
    "fit": "Multi-channel strategy across Rozetka and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Ukraine Marketplace Focus",
    "body": "Rozetka shoppers compare in Ukrainian and read delivery terms closely, and we build listings for that."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Acceptance",
    "body": "Acceptance sits with Rozetka; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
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
    "body": "Black Friday and New Year planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and regional demand drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Rozetka alongside your own store and other Ukrainian channels, with catalogue and pricing in harmony."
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
    "name": "KyivSound Audio",
    "sub": "Rozetka — headphones & audio",
    "img": "/images/uk-case-vac.webp",
    "alt": "Black over-ear headphones photographed against a bright yellow background",
    "gallery": "KyivSound Ukrainian listing rebuild",
    "challenge": "Strong product, thin content: listings not fully in Ukrainian and specification tables incomplete.",
    "services": "Catalogue, localisation and peak planning.",
    "strategy": "Rebuild listings in Ukrainian with full specifications, then plan Black Friday stock and dispatch capacity ahead.",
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
    "name": "Dom i Sad Living",
    "sub": "Rozetka — home & garden",
    "img": "/images/mel-case-kitchenary.webp",
    "alt": "A kitchen with red cookware on open shelves above a bright window",
    "gallery": "Dom i Sad seasonal range edit",
    "challenge": "Slow variants tying up cash and spring home moments missed because drops were never ready.",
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
    "name": "Dnipro Kitchen Co.",
    "sub": "Rozetka — small appliances",
    "img": "/images/lon-case-vac.webp",
    "alt": "A modern white kitchen with red cookware on the island hob",
    "gallery": "Dnipro Kitchen deal-event creative",
    "challenge": "Sales only on sale events, with accessories unattached and hero lines out of stock in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning, and honest regional delivery terms on every listing.",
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
    <div className="roz-card-head">
      <span className="roz-tile roz-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="roz-list-card">
      <div className="roz-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function RozetkaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero roz-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Rozetka Seller Management</Pill>
              <h1>Rozetka Seller Management for Brands Selling in Ukraine</h1>
              <p className="lead">Rozetka is Ukraine's leading online marketplace and retailer — the first place many Ukrainian shoppers check for electronics, appliances, home goods and everyday categories, with delivery built around Nova Poshta branches and parcel lockers as much as doorstep couriers. Selling well here means Ukrainian-language listings, a local entity and tax setup that stands up, and delivery promises that stay honest through wartime disruption. We build and run that operation with you, plainly and without overpromising.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row roz-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Rozetka audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="roz-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/walmart-hero.webp" alt="A wide, brightly lit retail aisle stocked with packaged goods" width={1920} height={1280} priority />
              </div>
              <div className="roz-hero-stats">
                {heroStats.map((s) => (
                  <div className="roz-hero-stat" key={s.label}>
                    <span className="roz-hero-stat-icon">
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
      <section className="section roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Rozetka seller challenges we solve</h2>
            <p className="lead">Rozetka rewards sellers who localise properly and keep delivery promises under difficult conditions. Most stalled sellers have an entity, language or logistics problem long before price is the issue.</p>
          </div>
          <div className="roz-prob-grid">
            {problems.map((pr) => (
              <article className="roz-prob-card" key={pr.title}>
                <span className="roz-tile roz-tile-orange roz-tile-lg">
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
      <section className="section section-soft roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our Rozetka services</h2>
            <p className="lead">Eight services covering the whole Ukrainian marketplace operation. On Rozetka, acceptance, localisation and delivery capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="roz-services-grid">
            {services.map((sv) => (
              <article className="roz-service-card" key={sv.num}>
                <p className="roz-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="roz-closing">Selling in Ukraine through other channels too? See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/ecommerce-management/">eCommerce management</Link> service.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Dispatch reliability and Ukrainian-language service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="roz-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Rozetka.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because acceptance, Ukrainian-language requirements and filter-led comparison all judge the listing before the shopper does.</p>
          </div>
          <div className="roz-ops-grid">
            {catalogCards.map((c) => (
              <article className="roz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="roz-closing">On the last few brands we took on in Ukraine, most listings were not fully in Ukrainian. Fixing that is usually free search visibility and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>Rozetka search &amp; organic visibility</h2>
            <p className="lead">Rozetka discovery mixes site search, category browsing, sale events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="roz-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>Rozetka advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Rozetka centre on sale events, seasonal campaigns and sponsored visibility where eligible. Timing them to the Ukrainian retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="roz-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in marketplace comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="roz-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="roz-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="roz-bullets-card">
            <div className="roz-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="roz-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section roz-page roz-navy">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Rozetka, Ukrainian-language clarity, price, ratings and honest delivery terms do much of the selling.</p>
          </div>
          <div className="roz-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="roz-journey-item">
                <h4 className="roz-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right roz-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="roz-conv-grid">
            {conversionCards.map((c) => (
              <article className="roz-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list roz-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="roz-closing roz-closing-navy">A brand that only trades on sale events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Ukrainian retail calendar concentrates around Black Friday, New Year, spring home refresh and back-to-school. Planning range, stock and dispatch capacity around them — disruption included — decides a large share of the year.</p>
          </div>
          <div className="roz-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="roz-timeline-item">
                <h4 className="roz-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right roz-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="roz-ops-grid">
            {campaignCards.map((c) => (
              <article className="roz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="roz-closing">Peak moments are won on catalogue, stock and dispatch preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our Rozetka growth process</h2>
            <p className="lead">Six steps. Entity, tax, acceptance and catalogue quality sit at the front, because nothing else can start until the seller is approved and products are shoppable.</p>
          </div>
          <div className="roz-steps-grid">
            {steps.map((st) => (
              <article className="roz-step-card" key={st.num}>
                <p className="roz-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="roz-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>Rozetka services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="roz-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`roz-compare-row${i % 2 === 1 ? " roz-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for Rozetka</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="roz-why-grid">
            {whyUs.map((w) => (
              <article className="roz-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Rozetka results &amp; case studies</h2>
            <p className="lead">Three Ukrainian-market brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="roz-case-grid">
            {cases.map((c) => (
              <article className="roz-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="roz-case-sub">{c.sub}</p>
                <Image className="roz-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="roz-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="roz-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="roz-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="roz-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="roz-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="roz-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="roz-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row roz-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section roz-page">
        <div className="container">
          <div className="roz-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Rozetka FAQs</h2>
            <p className="lead">Eight questions that come up in most Rozetka conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section roz-page final-cta-blue roz-cta">
        <div className="container">
          <h2>Find out what your brand could do on Rozetka</h2>
          <p className="lead">Book a Rozetka audit. We will review onboarding readiness, entity and tax structure, catalogue quality, Ukrainian-language content, pricing, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row roz-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Rozetka audit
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
