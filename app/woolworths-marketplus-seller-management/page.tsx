import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Woolworths MarketPlus Seller Management Agency | Australia",
  description: "Woolworths MarketPlus seller management in Australia: curated application support, catalogue content, GST-ready pricing, seller fulfilment, promotions and compliance.",
  alternates: { canonical: "https://dazzlecommerce.com/woolworths-marketplus-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/woolworths-marketplus-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Woolworths MarketPlus Seller Management Agency | Australia",
    description: "Woolworths MarketPlus seller management in Australia: curated application support, catalogue content, GST-ready pricing, seller fulfilment, promotions and compliance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Woolworths MarketPlus Seller Management Agency | Australia",
    description: "Woolworths MarketPlus seller management in Australia: curated application support, catalogue content, GST-ready pricing, seller fulfilment, promotions and compliance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Woolworths MarketPlus?",
    "a": "No. MarketPlus is curated and invite-led. Woolworths assesses the seller, range, category fit and service capability, and only selected businesses trade. We can prepare a credible case, but acceptance, categories and timing sit entirely with Woolworths and are never guaranteed."
  },
  {
    "q": "What is Woolworths MarketPlus?",
    "a": "It is Woolworths' third-party marketplace in Australia, placing selected sellers' extended range — typically beyond the core grocery assortment — in front of shoppers on Woolworths' online channels. The appeal is habitual household traffic; the trade-off is a higher approval and presentation bar."
  },
  {
    "q": "What does an Australian seller usually need?",
    "a": "Expect to evidence an Australian business presence or workable local structure, ABN and GST arrangements, product compliance under Australian law, reliable tracked fulfilment, customer care and returns. Current requirements are set by Woolworths, so we check them before you commit range or stock."
  },
  {
    "q": "Who fulfils MarketPlus orders?",
    "a": "Plan on seller-led fulfilment unless your agreement says otherwise: you dispatch, provide tracking and handle returns, separately from any grocery delivery. Freight promises must survive regional and remote Australian postcodes, not just capital cities."
  },
  {
    "q": "How do MarketPlus fees work?",
    "a": "Budget for category-dependent commission under the commercial terms offered, plus fulfilment, freight, returns and any retail-media or promotion spend. There is no single rate we would quote for every seller; we model GST-inclusive net margin on your actual terms."
  },
  {
    "q": "Which categories fit best?",
    "a": "Ranges that logically extend the household shop — home, health and beauty, pet, baby, cleaning, small appliances and everyday essentials — usually make the clearest case. A range Woolworths already covers well, or one needing specialist advice, needs a much sharper reason to exist."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "You do. The seller relationship, catalogue, ratings and trading history belong to your business. We work with the access you grant and leave documentation with you."
  },
  {
    "q": "Can you run MarketPlus alongside other Australian channels?",
    "a": "Yes. One governed catalogue and stock pool can serve MarketPlus, Amazon Australia, eBay Australia and your own store, with pricing and promotions planned so channels do not quietly undercut each other."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Selected sellers only"
  },
  {
    "icon": "fa-solid fa-basket-shopping",
    "value": "Woolworths",
    "label": "Inside the weekly shop"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "Australia",
    "label": "National online audience"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Seller-led",
    "label": "Dispatch & returns"
  }
];

const heroChecks = [
  "Honest model first: MarketPlus is curated and invite-led — category fit, Australian readiness and service standards decide acceptance, and Woolworths makes that call",
  "Catalogue written for grocery shoppers adding general merchandise, with seller delivery, charges and returns unmistakably clear",
  "Pricing modelled GST-inclusive after commission, freight across Australian distances and returns, not on Sydney delivery costs alone"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Assuming open enrolment",
    "body": "Budgeting a launch date before Woolworths has selected the seller or agreed the range."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Weak category-fit case",
    "body": "Pitching products the grocery range already covers, with no incremental-basket story."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "GST and ABN gaps",
    "body": "Australian tax, invoicing or entity questions left until onboarding asks for evidence."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Titles households do not search",
    "body": "Supplier codes instead of brand, product, pack size and plain Australian terms."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Pack-size confusion",
    "body": "Single, multipack and refill formats priced so shoppers cannot compare unit value."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Delivery expectations",
    "body": "Customers assuming marketplace items arrive with their groceries."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Regional freight losses",
    "body": "Free-delivery promises modelled on Sydney and Melbourne, then lost on distant postcodes."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Imagery below supermarket standard",
    "body": "Thin packshots beside polished Woolworths range photography."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Promotion dependence",
    "body": "Movement only on deal events because full-price listings never earned discovery."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Peak stock-outs",
    "body": "Christmas and back-to-school demand met with core lines unavailable."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Slow customer care",
    "body": "Delivery and returns questions answered late, damaging trust Woolworths protects."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No replenishment plan",
    "body": "Consumables, refills and pet or household staples never merchandised for repeat purchase."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Woolworths MarketPlus Account Management",
    "body": "Readiness, range planning and the weekly trading rhythm once you are approved and live in Australia.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for home, health, beauty, pet, baby and everyday general merchandise."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "MarketPlus SEO & Discovery",
    "body": "Keyword research around plain Australian product terms, pack sizes and brands households already know.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Back to school, easter, eofy, winter, black friday and christmas planned with stock and capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in front of Australian grocery shoppers.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery clarity, attachment and availability that complete the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across Amazon Australia, eBay Australia, your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from plain Australian product terms, pack sizes and brands households already know",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance mapping: ABN and GST arrangements, Australian Consumer Law, product safety and category labelling"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key size or specification clear for Australian grocery shoppers",
      "Full dimensions, materials, compatibility and safety detail where relevant",
      "Separate seller delivery from the grocery order explained up front",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack or finish",
      "Category placement matched to MarketPlus architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — readiness file, range and brand presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Australia"
  ],
  [
    "Customer service coordination within MarketPlus response standards",
    "Operational monitoring — seller dispatch with tracked delivery across metropolitan, regional and remote postcodes",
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
    "Keyword research from plain Australian product terms, pack sizes and brands households already know",
    "Title optimization with product and size terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in Australia, delivery included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around back to school, Easter, EOFY, winter, Black Friday and Christmas",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission, tax, freight and returns",
    "Budget split across MarketPlus and adjacent channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, tracking and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Australia competitors"
  ],
  [
    "Compliance maintenance: ABN and GST arrangements, Australian Consumer Law, product safety and category labelling",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Sunlit Australian living room with a grey sofa and garden windows",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones and speakers on timber retail shelving",
    "title": "Small electricals range"
  },
  {
    "img": "/images/aus-ind-beauty.webp",
    "alt": "Blue and white skincare bottles on white bathroom shelves",
    "title": "Health & beauty presentation"
  },
  {
    "img": "/images/aus-ind-health.webp",
    "alt": "Orange, blue and white supplement bottles in a row",
    "title": "Wellness range imagery"
  },
  {
    "img": "/images/aus-ind-sports.webp",
    "alt": "People training with resistance bands in a gym class",
    "title": "Active household lifestyle"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Rails of colourful clothing in a bright studio",
    "title": "Apparel range presentation"
  },
  {
    "img": "/images/aus-ind-food.webp",
    "alt": "Rows of sealed coffee bags in a roastery",
    "title": "Pantry & specialty packs"
  },
  {
    "img": "/images/aus-journey-delivery.webp",
    "alt": "A courier handing a parcel to a customer at her front door",
    "title": "Seller delivery clarity"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and size graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "Lifestyle context for home, health, beauty, pet, baby and everyday general merchandise"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Black friday and christmas campaign creative",
    "Brand presentation maintained to MarketPlus standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Intent",
  "Discovery",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in Australia, delivery included",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, dimension and specification clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Separate seller delivery from the grocery order explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers return for",
      "Everyday rewards-context repeat buying and household replenishment",
      "Habit built on availability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Australia Retail Calendar",
    "items": [
      "Back to school, easter, eofy, winter, black friday and christmas planned ahead",
      "Ranges built around seasonal demand",
      "Stock and carrier capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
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
      "Net margin after commission, tax, freight and returns",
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
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns in Australia. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor range analysis, plus a margin model with commission, tax, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around back to school, Easter, EOFY, winter, Black Friday and Christmas, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get ready and launch",
    "fit": "Readiness case, catalogue and compliance file: ABN and GST arrangements, Australian Consumer Law, product safety and category labelling."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "MarketPlus SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Black Friday and Christmas."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged lines."
  },
  {
    "goal": "Expand across Australia",
    "fit": "Multi-channel strategy across MarketPlus, Amazon Australia, eBay Australia, your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "MarketPlus customers arrive with a specific job in mind; we build listings for Australian grocery shoppers, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Approval, local structure and standards are real gates on Woolworths MarketPlus; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because service standards decide standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Back to school, easter, eofy, winter, black friday and christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, tax, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "MarketPlus alongside Amazon Australia, eBay Australia, your own store, with catalogue and pricing kept in harmony."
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
    "name": "Household essentials brand",
    "sub": "Woolworths MarketPlus — home & cleaning",
    "img": "/images/fur-hero.webp",
    "alt": "Calm living room with a light sofa, shelving and garden windows",
    "gallery": "Catalogue and pack-size rebuild",
    "challenge": "Good products hidden behind supplier titles, unclear multipacks and delivery copy shoppers mistook for grocery delivery.",
    "services": "Catalogue, imagery and pricing.",
    "strategy": "Rewrite around household search terms, unit-value clarity and separate-delivery messaging, then plan peak stock early.",
    "result": "Clearer comparison, fewer delivery queries and steadier full-price sell-through.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Delivery queries"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Beauty and wellness range",
    "sub": "Woolworths MarketPlus — health & beauty",
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white beauty tubes, pumps and dropper bottles on shelves",
    "gallery": "Seasonal range edit",
    "challenge": "Slow variants tying up cash while gifting and winter sets were never ready in time.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal sets planned ahead and bundles on aged stock.",
    "result": "Aged stock cleared faster with better margin quality across the season.",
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
    "name": "Small appliances seller",
    "sub": "Woolworths MarketPlus — electricals",
    "img": "/images/elc-hero.webp",
    "alt": "Headphones, speakers and small devices on light wooden shelves",
    "gallery": "Deal-event and accessory plan",
    "challenge": "Sales only on promotions, accessories unattached and hero lines unavailable at Christmas.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning and freight-aware promotion depth.",
    "result": "Larger baskets and less dependence on deep discounting.",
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
    <div className="wmp-card-head">
      <span className="wmp-tile wmp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="wmp-list-card">
      <div className="wmp-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function WoolworthsMarketPlusSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wmp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Woolworths MarketPlus Seller Management</Pill>
              <h1>Woolworths MarketPlus Seller Management for Australian Brands</h1>
              <p className="lead">Woolworths MarketPlus is the curated third-party marketplace inside Woolworths' Australian online shop, extending a grocery-led basket into home, health, beauty, pet, baby, electronics and everyday general merchandise. It is not open self-service selling: Woolworths selects sellers and ranges that fit its customers and standards, and acceptance is never guaranteed. We test category fit honestly, prepare an Australian-ready application, and then run catalogue, pricing and fulfilment to the standard a supermarket shopper expects.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wmp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MarketPlus audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wmp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/syd-hero.webp"
                  alt="A seller packing boxed online orders beside a laptop in an Australian fulfilment space"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="wmp-hero-stats">
                {heroStats.map((s) => (
                  <div className="wmp-hero-stat" key={s.label}>
                    <span className="wmp-hero-stat-icon">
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
      <section className="section wmp-page">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Woolworths MarketPlus seller challenges we solve</h2>
            <p className="lead">MarketPlus rewards brands that fit its customers and can meet its service standards in Australia. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="wmp-prob-grid">
            {problems.map((pr) => (
              <article className="wmp-prob-card" key={pr.title}>
                <span className="wmp-tile wmp-tile-orange wmp-tile-lg">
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
      <section className="section section-soft wmp-page">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Woolworths MarketPlus services</h2>
            <p className="lead">Eight services covering the whole Woolworths MarketPlus operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="wmp-services-grid">
            {services.map((sv) => (
              <article className="wmp-service-card" key={sv.num}>
                <p className="wmp-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="wmp-closing">Selling elsewhere in Australia too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft wmp-page">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="wmp-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Woolworths MarketPlus.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section wmp-page">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because MarketPlus standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="wmp-ops-grid">
            {catalogCards.map((c) => (
              <article className="wmp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wmp-closing">On many ranges we review, most listings never explain separate seller delivery from the grocery order. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft wmp-page">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>MarketPlus search &amp; organic visibility</h2>
            <p className="lead">MarketPlus discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="wmp-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  wmp-page">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>MarketPlus advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Woolworths MarketPlus centre on campaigns, seasonal events and sponsored visibility where eligible. Timing them to the Australia calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="wmp-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft wmp-page">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established MarketPlus ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="wmp-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="wmp-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="wmp-bullets-card">
            <div className="wmp-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="wmp-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section wmp-page wmp-navy">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on MarketPlus, delivery clarity, price and trust do much of the selling.</p>
          </div>
          <div className="wmp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wmp-journey-item">
                <h4 className="wmp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wmp-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wmp-conv-grid">
            {conversionCards.map((c) => (
              <article className="wmp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wmp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wmp-closing wmp-closing-navy">A brand that only trades on campaigns quietly trains shoppers to wait. Building full-price visibility with Australian grocery shoppers is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  wmp-page">
        <div className="container">
          <div className="wmp-head">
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
      <section className="section wmp-page">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around back to school, Easter, EOFY, winter, Black Friday and Christmas. Planning range, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="wmp-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="wmp-timeline-item">
                <h4 className="wmp-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wmp-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wmp-ops-grid">
            {campaignCards.map((c) => (
              <article className="wmp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wmp-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday and Christmas as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft wmp-page">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Woolworths MarketPlus growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are approved, compliant and shoppable.</p>
          </div>
          <div className="wmp-steps-grid">
            {steps.map((st) => (
              <article className="wmp-step-card" key={st.num}>
                <p className="wmp-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="wmp-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section wmp-page">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Woolworths MarketPlus services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="wmp-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`wmp-compare-row${i % 2 === 1 ? " wmp-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft wmp-page">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Woolworths MarketPlus</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="wmp-why-grid">
            {whyUs.map((w) => (
              <article className="wmp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section wmp-page">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Woolworths MarketPlus results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for home, health, beauty, pet, baby and everyday general merchandise in Australia — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="wmp-case-grid">
            {cases.map((c) => (
              <article className="wmp-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="wmp-case-sub">{c.sub}</p>
                <Image className="wmp-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="wmp-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="wmp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wmp-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wmp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wmp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wmp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wmp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wmp-case-btns">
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
      <section className="section wmp-page">
        <div className="container">
          <div className="wmp-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Woolworths MarketPlus FAQs</h2>
            <p className="lead">Eight questions that come up in most Woolworths MarketPlus conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section wmp-page final-cta-blue wmp-cta">
        <div className="container">
          <h2>Find out what your brand could do on Woolworths MarketPlus</h2>
          <p className="lead">Book a MarketPlus audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row wmp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MarketPlus audit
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
