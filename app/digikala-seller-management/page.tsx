import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Digikala Seller Management Agency | Iran Marketplace Growth",
  description: "Digikala seller management for brands selling in Iran: Persian catalogue content, seller onboarding readiness, promotions, fulfilment and honest guidance on local entity, import and payment constraints.",
  alternates: { canonical: "https://dazzlecommerce.com/digikala-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/digikala-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Digikala Seller Management Agency | Iran Marketplace Growth",
    description: "Digikala seller management for brands selling in Iran: Persian catalogue content, seller onboarding readiness, promotions, fulfilment and honest guidance on local entity, import and payment constraints.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digikala Seller Management Agency | Iran Marketplace Growth",
    description: "Digikala seller management for brands selling in Iran: Persian catalogue content, seller onboarding readiness, promotions, fulfilment and honest guidance on local entity, import and payment constraints.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign brand sell on Digikala directly?",
    "a": "Usually not without a local structure. Expect to need an Iranian selling entity or a local partner, a lawful import route for your category, and a payment path that works in practice. Sanctions and banking restrictions can rule some brands and categories out entirely. We check eligibility first and tell you plainly if the route does not work."
  },
  {
    "q": "How do Digikala fees work?",
    "a": "Sellers generally pay category-based commission, with fulfilment, shipping and returns costs depending on the model you choose and the terms agreed. Rates and conditions change, so we model net margin per product on the actual current terms before any range is committed, rather than quoting generic figures."
  },
  {
    "q": "Do listings really need to be in Persian?",
    "a": "Yes. Shoppers search, compare and ask questions in Persian, and native-quality copy with correct specification terms is a ranking and conversion factor, not a courtesy. Machine translation is visible immediately and costs trust."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually trust and comparison: thin Persian specifications, no authenticity or warranty detail, weak imagery, or price and delivery promises that lose against established local sellers."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the model agreed — platform-supported fulfilment options exist alongside seller-shipped models — but dispatch speed and Persian customer care are judged either way. We coordinate both so promises made on the listing are kept."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect import documentation, product standards, labelling in Persian and category-specific approvals to be evidenced, alongside accurate product data. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the Digikala account and catalogue?",
    "a": "Your local business does, always. The account, catalogue, ratings and trading history sit with the selling entity. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Digikala alongside other regional channels?",
    "a": "Where eligibility and payment routes allow, yes — one catalogue plan can serve several markets, with pricing and promotions planned per country. See our noon and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-language",
    "value": "Persian",
    "label": "Native catalogue & care"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Checked",
    "label": "Eligibility before spend"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Reliable",
    "label": "Dispatch & delivery"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Seller ratings"
  }
];

const heroChecks = [
  "Eligibility first: local entity, import route, category compliance and payment mechanics checked honestly — including sanctions limits — before any catalogue spend",
  "Persian listings written for how Iranian shoppers search and compare, with specifications, warranty and authenticity detail stated plainly",
  "Pricing modelled after commission, fulfilment, returns and currency movement, so a busy campaign is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Eligibility assumed, not checked",
    "body": "Planning a launch before confirming a local entity, import route and payment path actually work for your category."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Listings not in real Persian",
    "body": "Machine-translated titles shoppers do not search for, beside native listings that read naturally."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product and specification terms Iranian shoppers type."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Authenticity left unstated",
    "body": "No warranty, origin or guarantee detail, so shoppers default to sellers who state it."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during campaign events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Dispatch promises broken",
    "body": "Shipping times that do not match the listing, denting seller score and repeat buying."
  },
  {
    "icon": "fa-solid fa-money-bill-trend-up",
    "title": "Currency movement ignored",
    "body": "Prices set once, then margin quietly erased as exchange rates and costs move."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Electronics and fashion returns unplanned in pricing, turning campaigns into losses."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Persian customer care",
    "body": "Questions answered late or in the wrong language, hurting ratings and conversion."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in campaign weeks while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Nowruz missed",
    "body": "The biggest shopping season arriving with no stock, content or promotion plan."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never marked down or re-presented, cash stuck in the wrong stock."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Digikala Account Management",
    "body": "Eligibility checks, onboarding readiness and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, specifications and imagery completed properly, in the local language, before anything is promoted."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Digikala SEO & Discovery",
    "body": "Keyword research for how Iranian shoppers search in Persian — product, brand and specification terms.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign events and sponsored visibility where eligible, modelled against net margin and currency movement.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Nowruz, Yalda, Ramadan and back-to-school planned with stock and content ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Localised imagery and content that holds its own beside established local brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Price clarity, delivery promises and trust detail that turn product views into completed baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route into adjacent channels in the same market.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from how shoppers actually search in Persian",
      "Competitor range and price analysis in your category",
      "Category, import and product-compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear",
      "Full specifications, compatibility and what-is-included detail",
      "Warranty, care and safety information stated plainly",
      "Copy written natively in Persian, not machine-translated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to how Digikala shoppers browse",
      "Imagery and content standards matched to local comparison",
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
    "Account management — eligibility file, onboarding and brand presentation",
    "Catalogue maintenance in Persian, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring as currency and costs move"
  ],
  [
    "Customer service coordination in Persian, within platform response standards",
    "Operational monitoring — dispatch time, delivery performance and seller score",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Campaign and promotion maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Persian shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Seller rating and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable local sellers",
    "Seasonal content refreshed ahead of Nowruz and Yalda",
    "Competitor tracking across Iranian marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around Nowruz, Yalda, Ramadan and back-to-school",
    "Persian creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate and currency movement",
    "Budget split across Digikala and other Iranian channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Seller rating, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring as currency and competitor prices move"
  ],
  [
    "Import, labelling and product-data maintenance",
    "Campaign and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics shelves in a brightly lit store",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Skincare bottles arranged on white bathroom shelves",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A bright living room with a sofa and large windows",
    "title": "Home & furniture imagery"
  },
  {
    "img": "/images/fdb-acquisition.webp",
    "alt": "Fresh groceries including salmon and vegetables laid out for delivery",
    "title": "Grocery & daily essentials"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "Jewellery pieces displayed in a lit glass case",
    "title": "Jewellery & gifting"
  },
  {
    "img": "/images/hlt-hero.webp",
    "alt": "Amber and white supplement bottles on a shelf",
    "title": "Health & supplements"
  },
  {
    "img": "/images/noon-tile-lifestyle.webp",
    "alt": "A woman packing an online order into a box in a kitchen",
    "title": "Order packing & dispatch"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Fast home delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification and scale graphics in Persian that prevent returns",
    "Authenticity, warranty and what's-in-the-box visuals",
    "Lifestyle context for home, beauty and tech lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Nowruz and Yalda campaign creative",
    "Brand presentation maintained to local retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Persian search",
  "Product page",
  "Seller & delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable local sellers",
      "Range architecture, core lines beside campaign heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Persian specification and compatibility clarity",
      "Stock availability kept honest in campaigns"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authenticity and warranty stated plainly",
      "Seller ratings and responsive Persian care",
      "Delivery promises kept, returns explained"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Accessory and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Eligibility & compliance",
  "Catalogue ready",
  "Season launch",
  "Campaign event",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Iranian Retail Calendar",
    "items": [
      "Nowruz, Yalda and Ramadan planned well ahead",
      "Ranges built around seasonal and gifting demand",
      "Stock and fulfilment planning against campaign demand"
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
      "Persian imagery and title refresh ahead of peak",
      "New-line support inside campaign traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Net margin after fees, fulfilment, returns and currency movement",
      "Sell-through quality from campaign buyers",
      "Learnings fed into the next seasonal plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, onboarding readiness, catalogue quality, pricing, imagery, fulfilment and returns — including sanctions and payment checks. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Persian keyword research, competitor range analysis, plus a margin model with fees, returns and currency movement in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Iranian retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign events and visibility timed to Nowruz and Yalda, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in the same market."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Eligibility and onboarding readiness — local entity, import route, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants in the local language."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Digikala SEO in Persian plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, Persian content and offer planning for Nowruz, Yalda and campaign events."
  },
  {
    "goal": "Protect ratings",
    "fit": "Customer care in the local language, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand in the market",
    "fit": "Multi-channel strategy across Digikala and other Iranian channels on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Iran Market Focus",
    "body": "Digikala shoppers compare in Persian on specification, price, authenticity and seller score — we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Eligibility",
    "body": "Local entity, import, payment and sanctions constraints are checked first, and we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Native-Language Content",
    "body": "Listings and customer care written for local shoppers, not translated as an afterthought."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Iranian Calendar Discipline",
    "body": "Nowruz, Yalda and Ramadan planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after platform fees, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Digikala alongside other Iranian and regional channels, with catalogue and pricing kept in harmony."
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
    "name": "Cadence Audio",
    "sub": "Digikala — headphones & audio",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop and phone",
    "gallery": "Cadence Persian specification rebuild",
    "challenge": "Strong product, thin Persian content: no specification tables and authenticity detail missing beside local sellers.",
    "services": "Catalogue, imagery and campaign planning.",
    "strategy": "Rebuild listings in native Persian with full specifications and warranty detail, then plan Nowruz stock a quarter out.",
    "result": "Conversion and campaign sell-through up, with returns down on core lines.",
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
    "name": "Sabaa Beauty",
    "sub": "Digikala — skincare & beauty",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare bottles and jars arranged with dried flowers",
    "gallery": "Sabaa authenticity and routine content",
    "challenge": "Shoppers doubted authenticity and could not tell which products formed a routine, so baskets stayed small.",
    "services": "Merchandising, content and promotions.",
    "strategy": "Authenticity and origin detail on every listing, routine bundles, and Yalda gifting sets planned ahead.",
    "result": "Larger baskets and steadier repeat buying through seasonal peaks.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      },
      {
        "value": "Higher",
        "label": "Trust signals"
      }
    ]
  },
  {
    "name": "Kitchenary",
    "sub": "Digikala — kitchen & appliances",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "gallery": "Kitchenary deal-event creative",
    "challenge": "Sales only on campaign events, with accessories unattached and hero lines out of stock in peak weeks.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, campaign availability planning, and promotion timing matched to the Iranian calendar.",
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
    <div className="dgk-card-head">
      <span className="dgk-tile dgk-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dgk-list-card">
      <div className="dgk-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DigikalaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dgk-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-bag-shopping">Digikala Seller Management</Pill>
              <h1>Digikala Seller Management for Brands Selling in Iran</h1>
              <p className="lead">Digikala is Iran's best-known online marketplace, and shoppers there buy in Persian, compare hard on price and specification, and lean on seller ratings and delivery promises before they commit. For outside brands the hard part is rarely demand — it is eligibility: a local selling entity, import and product-compliance rules, and payment and sanctions constraints that have to be checked before a single listing is built. We work that sequence in order, then run the Persian catalogue like a local operation.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dgk-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Digikala audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dgk-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/shopee-hero.webp"
                  alt="A crowded night market with illuminated stalls and shoppers"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dgk-hero-stats">
                {heroStats.map((s) => (
                  <div className="dgk-hero-stat" key={s.label}>
                    <span className="dgk-hero-stat-icon">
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
      <section className="section dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Digikala seller challenges we solve</h2>
            <p className="lead">Digikala rewards sellers who are properly set up locally, price transparently and dispatch reliably. Most stalled brands have an eligibility, language or fulfilment problem long before demand is the issue.</p>
          </div>
          <div className="dgk-prob-grid">
            {problems.map((pr) => (
              <article className="dgk-prob-card" key={pr.title}>
                <span className="dgk-tile dgk-tile-orange dgk-tile-lg">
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
      <section className="section section-soft dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Digikala services</h2>
            <p className="lead">Eight services covering the whole Iranian operation. On Digikala, eligibility and Persian content quality gate everything else, so that is where the work starts.</p>
          </div>
          <div className="dgk-services-grid">
            {services.map((sv) => (
              <article className="dgk-service-card" key={sv.num}>
                <p className="dgk-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="dgk-closing">Selling elsewhere in the region too? See <Link href="/noon-seller-management/">noon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Dispatch reliability and Persian customer care are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dgk-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Digikala.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Persian search behaviour and authenticity concerns both judge the listing before the shopper does.</p>
          </div>
          <div className="dgk-ops-grid">
            {catalogCards.map((c) => (
              <article className="dgk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dgk-closing">On the last few brands we took on, most listings had no proper specification table in Persian. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Digikala search &amp; organic visibility</h2>
            <p className="lead">Digikala discovery mixes Persian site search, category browsing, campaign pages and seller reputation. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dgk-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Digikala advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Digikala centre on campaign events, seasonal sales and sponsored visibility where eligible. Timing them to the Iranian calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dgk-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in Persian comparison shopping. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="dgk-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dgk-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dgk-bullets-card">
            <div className="dgk-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dgk-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dgk-page dgk-navy">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Digikala, Persian specification clarity, price and seller trust do much of the selling.</p>
          </div>
          <div className="dgk-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dgk-journey-item">
                <h4 className="dgk-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dgk-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dgk-conv-grid">
            {conversionCards.map((c) => (
              <article className="dgk-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dgk-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dgk-closing dgk-closing-navy">A brand that only trades on campaign discounts quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Seller score, dispatch performance and returns outcomes affect buyer trust and visibility directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Iranian retail calendar concentrates around Nowruz, Yalda, Ramadan, back-to-school and platform campaign events. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="dgk-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dgk-timeline-item">
                <h4 className="dgk-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dgk-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dgk-ops-grid">
            {campaignCards.map((c) => (
              <article className="dgk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dgk-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Nowruz as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Digikala growth process</h2>
            <p className="lead">Six steps. Eligibility, Persian catalogue quality and fulfilment sit at the front, because nothing else can start until the brand can legally and practically trade.</p>
          </div>
          <div className="dgk-steps-grid">
            {steps.map((st) => (
              <article className="dgk-step-card" key={st.num}>
                <p className="dgk-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="dgk-closing">Promoting a thin Persian catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Digikala services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="dgk-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dgk-compare-row${i % 2 === 1 ? " dgk-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Digikala</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="dgk-why-grid">
            {whyUs.map((w) => (
              <article className="dgk-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Digikala results &amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="dgk-case-grid">
            {cases.map((c) => (
              <article className="dgk-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dgk-case-sub">{c.sub}</p>
                <Image className="dgk-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dgk-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dgk-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dgk-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dgk-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dgk-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dgk-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dgk-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dgk-case-btns">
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
      <section className="section dgk-page">
        <div className="container">
          <div className="dgk-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Digikala FAQs</h2>
            <p className="lead">Eight questions that come up in most Digikala conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dgk-page final-cta-blue dgk-cta">
        <div className="container">
          <h2>Find out whether Digikala is viable for your brand</h2>
          <p className="lead">Book a Digikala audit. We will review eligibility, local entity and import route, Persian catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dgk-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Digikala audit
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
