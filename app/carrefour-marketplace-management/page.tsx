import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Carrefour Marketplace Management Agency | Europe & Gulf Seller Growth",
  description: "Carrefour Marketplace management for brands selling in France, Europe and the Gulf: onboarding readiness, localised catalogue content, search visibility, promotions and fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/carrefour-marketplace-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/carrefour-marketplace-management/",
    siteName: "Dazzle Commerce",
    title: "Carrefour Marketplace Management Agency | Europe & Gulf Seller Growth",
    description: "Carrefour Marketplace management for brands selling in France, Europe and the Gulf: onboarding readiness, localised catalogue content, search visibility, promotions and fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carrefour Marketplace Management Agency | Europe & Gulf Seller Growth",
    description: "Carrefour Marketplace management for brands selling in France, Europe and the Gulf: onboarding readiness, localised catalogue content, search visibility, promotions and fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Carrefour Marketplace one platform or many?",
    "a": "Many. France, other European markets and Gulf markets each run their own marketplace, language, categories and terms. We plan and report per market, not as one blended channel."
  },
  {
    "q": "How do Carrefour fees and terms work?",
    "a": "There is no single rate card to quote honestly: commission and any fulfilment, payment or campaign costs vary by market, category and agreement. We model net margin per product on the actual terms offered before any range is committed, rather than quoting generic percentages."
  },
  {
    "q": "What categories fit Carrefour best?",
    "a": "Lines that match how Carrefour shoppers in each local market already use the platform — grocery, home, electronics, beauty, baby, pet and everyday general merchandise among them — with a clear price and presentation story. If your range does not fit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and comparison: thin detail, weak imagery, or price and availability that lose against established sellers. Carrefour shoppers in each local market compare quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the model agreed, but standards are set by home delivery, drive and store collection where offered, and marketplace seller dispatch. We coordinate dispatch, delivery performance, returns and customer care monitoring so promises made on the listing are kept."
  },
  {
    "q": "What compliance matters most?",
    "a": "In Europe, product safety and GPSR traceability plus local labelling; for food, market-specific rules; in the Gulf, conformity and Arabic labelling where required. We map it before applying."
  },
  {
    "q": "Who owns the Carrefour account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can we start in one market and expand?",
    "a": "Yes, and usually should. Prove catalogue, service and margin in one Carrefour market, then reuse the operating model country by country."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Marketplace onboarding"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Multi-market",
    "label": "EU & Gulf reach"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Localised",
    "label": "Catalogue content"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & service"
  }
];

const heroChecks = [
  "Honest model first: each Carrefour market curates its marketplace — we build the case market by market, and Carrefour decides acceptance and categories",
  "Catalogue localised properly for each market, from French grocery terms to Arabic Gulf listings",
  "Pricing modelled after commission, delivery and returns per market, so campaign volume is also profitable"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "One catalogue, every market",
    "body": "The same English listings pushed into France, Spain and the Gulf unchanged."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "No market-by-market case",
    "body": "Approaching Carrefour without range, pricing and service logic per country."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Product data incomplete",
    "body": "Missing attributes, pack sizes or label detail stalling approval and search."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Local search terms missed",
    "body": "Titles that ignore how each market actually names the product."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Availability dishonest",
    "body": "Listings live without stock depth for campaign and leaflet demand."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Promotion dependence",
    "body": "Sales only on campaign weeks because everyday visibility was never earned."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Rentrée missed",
    "body": "Back-to-school and Black Friday arriving with no stock or content plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns unpriced",
    "body": "Refund and return costs left out of per-market margin models."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Questions answered late or in the wrong language."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Multipacks unbuilt",
    "body": "Weekly-shop pack architecture copied from a single-unit web store."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Compliance gaps",
    "body": "GPSR, labelling or food-rule detail discovered mid-onboarding."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No per-market view",
    "body": "Blended reporting hiding which country actually makes money."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Carrefour Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live in France, Europe and the Gulf.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes and imagery completed to platform standard, in the local language of each market — French, Spanish, Arabic and more."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Carrefour SEO & Discovery",
    "body": "Keyword and discovery research for how Carrefour shoppers in each local market actually search and browse.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Leaflet and campaign mechanics, loyalty-linked offers where eligible, and bundle pricing, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Back-to-school (rentrée), black friday, christmas, ramadan in gulf markets, and seasonal home and garden moments planned with stock, content and service ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that holds its own beside established brands and retail presentation.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Presentation clarity and weekly-shop adjacencies, multipacks and household replenishment to complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across adjacent channels in France, Europe and the Gulf.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Carrefour shoppers in each local market search behaviour",
      "Competitor range and price analysis across grocery, home, electronics, beauty, baby, pet and everyday general merchandise",
      "Category, compliance and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around product, brand, pack size and local-language need terms",
      "Full detail written in the local language of each market — French, Spanish, Arabic and more, not translated copy",
      "Warranty, care and safety information stated plainly",
      "Copy written for shoppers comparing across France, Europe and the Gulf"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter and compare",
      "Category placement matched to platform architecture",
      "Imagery and content standards for side-by-side comparison",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation for France, Europe and the Gulf",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across France, Europe and the Gulf"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — home delivery, drive and store collection where offered, and marketplace seller dispatch",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Carrefour shoppers in each local market search behaviour",
    "Title optimization around product, brand, pack size and local-language need terms",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Discovery planning across site search, category aisles, promotional leaflets and campaign pages",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in France, Europe and the Gulf",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Leaflet and campaign mechanics, loyalty-linked offers where eligible, and bundle pricing constructed by margin and stock position",
    "Sponsored or featured visibility where eligible, tested by category",
    "Offers that attach weekly-shop adjacencies, multipacks and household replenishment"
  ],
  [
    "Campaign timing built around back-to-school (rentrée), Black Friday, Christmas, Ramadan in Gulf markets, and seasonal home and garden moments",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Budget split across Carrefour and adjacent channels in France, Europe and the Gulf",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Delivery and service performance tracking: home delivery, drive and store collection where offered, and marketplace seller dispatch"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across competitors in France, Europe and the Gulf"
  ],
  [
    "Compliance maintenance: EU product safety and GPSR traceability, food and labelling rules per market, and Gulf conformity where relevant",
    "Campaign and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-freshness.webp",
    "alt": "Fresh vegetables with water droplets",
    "title": "Fresh grocery presentation"
  },
  {
    "img": "/images/fdb-acquisition.webp",
    "alt": "Fresh produce and groceries ready for delivery",
    "title": "Weekly-shop range"
  },
  {
    "img": "/images/uk-ind-food.webp",
    "alt": "Groceries and fresh food in a kitchen setting",
    "title": "Pantry & essentials"
  },
  {
    "img": "/images/dub-ind-food.webp",
    "alt": "Packaged food products on display",
    "title": "Packaged grocery edit"
  },
  {
    "img": "/images/ind-ind-food.webp",
    "alt": "Food products arranged for online sale",
    "title": "Food category range"
  },
  {
    "img": "/images/aus-ind-food.webp",
    "alt": "Fresh food ingredients laid out on a table",
    "title": "Ingredient-led merchandising"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Home & living range"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle imagery"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Detail and scale graphics that prevent returns",
    "What's-included and compatibility visuals",
    "Lifestyle context for grocery, home, electronics, beauty, baby, pet and everyday general merchandise"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and event creative",
    "Brand presentation in the local language of each market — French, Spanish, Arabic and more to platform standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search & discovery",
  "Product page",
  "Availability & delivery",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in France, Europe and the Gulf",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Detail clarity in the local language of each market — French, Spanish, Arabic and more",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Accurate product data, honest stock and delivery promises kept",
      "Delivery promises kept",
      "Returns explained before purchase: grocery quality issues, general-merchandise returns and refund speed"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Replenishment and weekly-shop adjacencies, multipacks and household replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "France, europe and the gulf Retail Calendar",
    "items": [
      "Back-to-school (rentrée), black friday, christmas, ramadan in gulf markets, and seasonal home and garden moments planned ahead",
      "Ranges built around seasonal demand",
      "Stock and fulfilment planning against peak demand"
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
      "Net margin after fees, fulfilment and returns",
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for France, Europe and the Gulf. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around back-to-school (rentrée), Black Friday, Christmas, Ramadan in Gulf markets, and seasonal home and garden moments, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to back-to-school and Black Friday, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in France, Europe and the Gulf."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file for France, Europe and the Gulf."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — detail, imagery, titles and variants."
  },
  {
    "goal": "Improve platform discovery",
    "fit": "Carrefour SEO plus category placement and attribute completeness."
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
    "fit": "Customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across France, Europe and the Gulf",
    "fit": "Multi-channel strategy across Carrefour, Kaufland and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "France, europe and the gulf Focus",
    "body": "Carrefour shoppers in each local market compare on detail, price and availability, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Marketplace acceptance, category access and seller terms sit with carrefour in each market; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Local-Language Content",
    "body": "Catalogue and service in the local language of each market — French, Spanish, Arabic and more, written natively rather than translated."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Back-to-school (rentrée), black friday, christmas, ramadan in gulf markets, and seasonal home and garden moments planned well ahead rather than reactively."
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
    "body": "Carrefour alongside Kaufland and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Provence Pantry Co.",
    "sub": "Carrefour — grocery & pantry (France)",
    "img": "/images/case-nutriblend.webp",
    "alt": "Pantry staples and packaged foods arranged together",
    "gallery": "French catalogue rebuild",
    "challenge": "English listings with incomplete pack and label data, invisible in French grocery search.",
    "services": "Catalogue localisation, search and promotions.",
    "strategy": "French titles around local product terms, complete attributes, and leaflet-timed offers.",
    "result": "Visibility and campaign sell-through up, with steadier everyday sales.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Visibility"
      },
      {
        "value": "Steadier",
        "label": "Everyday sales"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      }
    ]
  },
  {
    "name": "Al Noor Home Essentials",
    "sub": "Carrefour — home & household (Gulf)",
    "img": "/images/case-kitchenary.webp",
    "alt": "Kitchen and household essentials in a bright home",
    "gallery": "Arabic listing standard",
    "challenge": "Household lines listed without Arabic content or multipack architecture for the weekly shop.",
    "services": "Catalogue, pack strategy and campaigns.",
    "strategy": "Arabic listings, multipacks built for household replenishment, Ramadan timing planned ahead.",
    "result": "Repeat orders and basket size improved in Gulf markets.",
    "metrics": [
      {
        "value": "More",
        "label": "Repeat orders"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Higher",
        "label": "Season sales"
      }
    ]
  },
  {
    "name": "Nordhaus Living",
    "sub": "Carrefour — home & living (Europe)",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Seasonal range plan",
    "challenge": "Seasonal home ranges landing after demand, with slow variants tying up capital.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Seasonal architecture per market, markdown cadence and bundle offers on aged stock.",
    "result": "Stock age down and margin per season up on the same range.",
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
    <div className="crf-card-head">
      <span className="crf-tile crf-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="crf-list-card">
      <div className="crf-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CarrefourMarketplaceManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero crf-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Carrefour Marketplace Management</Pill>
              <h1>Carrefour Marketplace Management for Brands in Europe and the Gulf</h1>
              <p className="lead">Carrefour is one of the world's great grocery and general-merchandise retailers, and its marketplaces in France, across Europe and in the Gulf put third-party sellers beside a household name shoppers already trust for the weekly shop. That trust is the opportunity and the bar: localised content, honest availability and retail-grade service, market by market. We prepare brands for each Carrefour market on its own terms and run the catalogue like a retail concession.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row crf-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Carrefour audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="crf-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-commerce-market.webp"
                  alt="A bright supermarket aisle with well-stocked shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="crf-hero-stats">
                {heroStats.map((s) => (
                  <div className="crf-hero-stat" key={s.label}>
                    <span className="crf-hero-stat-icon">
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
      <section className="section crf-page">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Carrefour seller challenges we solve</h2>
            <p className="lead">Carrefour rewards brands that fit how Carrefour shoppers in each local market already shop and can service them at platform speed. Most stalled sellers have an onboarding, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="crf-prob-grid">
            {problems.map((pr) => (
              <article className="crf-prob-card" key={pr.title}>
                <span className="crf-tile crf-tile-orange crf-tile-lg">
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
      <section className="section section-soft crf-page">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Carrefour services</h2>
            <p className="lead">Eight services covering the whole operation in France, Europe and the Gulf. On Carrefour, acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="crf-services-grid">
            {services.map((sv) => (
              <article className="crf-service-card" key={sv.num}>
                <p className="crf-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="crf-closing">Selling in France, Europe and the Gulf elsewhere too? See <Link href="/kaufland-seller-management/">Kaufland</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft crf-page">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="crf-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Carrefour.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section crf-page">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and comparison-led shopping both judge the listing before the shopper does — in the local language of each market — French, Spanish, Arabic and more.</p>
          </div>
          <div className="crf-ops-grid">
            {catalogCards.map((c) => (
              <article className="crf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="crf-closing">On the last few brands we took on, most listings were missing the detail shoppers compare on. Completing it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft crf-page">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Carrefour search &amp; organic visibility</h2>
            <p className="lead">Carrefour discovery mixes site search, category aisles, promotional leaflets and campaign pages. Keywords alone address only part of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="crf-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  crf-page">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Carrefour advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Carrefour centre on leaflet and campaign mechanics, loyalty-linked offers where eligible, and bundle pricing. Timing them to the local calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="crf-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft crf-page">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in France, Europe and the Gulf comparison shopping. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="crf-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="crf-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="crf-bullets-card">
            <div className="crf-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="crf-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section crf-page crf-navy">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Carrefour, detail clarity, price and availability do much of the selling.</p>
          </div>
          <div className="crf-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="crf-journey-item">
                <h4 className="crf-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right crf-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="crf-conv-grid">
            {conversionCards.map((c) => (
              <article className="crf-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list crf-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="crf-closing crf-closing-navy">A brand that only trades on promotions quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  crf-page">
        <div className="container">
          <div className="crf-head">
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
      <section className="section crf-page">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar in France, Europe and the Gulf concentrates around back-to-school (rentrée), Black Friday, Christmas, Ramadan in Gulf markets, and seasonal home and garden moments. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="crf-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="crf-timeline-item">
                <h4 className="crf-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right crf-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="crf-ops-grid">
            {campaignCards.map((c) => (
              <article className="crf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="crf-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating back-to-school and Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft crf-page">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Carrefour growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="crf-steps-grid">
            {steps.map((st) => (
              <article className="crf-step-card" key={st.num}>
                <p className="crf-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="crf-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section crf-page">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Carrefour services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="crf-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`crf-compare-row${i % 2 === 1 ? " crf-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft crf-page">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Carrefour</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="crf-why-grid">
            {whyUs.map((w) => (
              <article className="crf-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section crf-page">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Carrefour results &amp; case studies</h2>
            <p className="lead">Three brands in France, Europe and the Gulf with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="crf-case-grid">
            {cases.map((c) => (
              <article className="crf-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="crf-case-sub">{c.sub}</p>
                <Image className="crf-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="crf-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="crf-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="crf-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="crf-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="crf-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="crf-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="crf-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row crf-case-btns">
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
      <section className="section crf-page">
        <div className="container">
          <div className="crf-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Carrefour FAQs</h2>
            <p className="lead">Eight questions that come up in most Carrefour conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section crf-page final-cta-blue crf-cta">
        <div className="container">
          <h2>Find out what your brand could do on Carrefour</h2>
          <p className="lead">Book a Carrefour audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for France, Europe and the Gulf, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row crf-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Carrefour audit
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
