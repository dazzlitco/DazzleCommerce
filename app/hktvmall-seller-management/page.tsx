import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "HKTVmall Seller Management Agency | Hong Kong Marketplace Growth",
  description: "HKTVmall seller management for Hong Kong brands: merchant onboarding readiness, Traditional Chinese catalogue content, supermarket and general-merchandise discovery, promotions, live commerce and fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/hktvmall-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/hktvmall-seller-management/",
    siteName: "Dazzle Commerce",
    title: "HKTVmall Seller Management Agency | Hong Kong Marketplace Growth",
    description: "HKTVmall seller management for Hong Kong brands: merchant onboarding readiness, Traditional Chinese catalogue content, supermarket and general-merchandise discovery, promotions, live commerce and fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "HKTVmall Seller Management Agency | Hong Kong Marketplace Growth",
    description: "HKTVmall seller management for Hong Kong brands: merchant onboarding readiness, Traditional Chinese catalogue content, supermarket and general-merchandise discovery, promotions, live commerce and fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on HKTVmall?",
    "a": "No. Merchants are onboarded and category fit is assessed by HKTVmall, and a Hong Kong business presence and local fulfilment capability are normally expected. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do HKTVmall fees work?",
    "a": "Terms generally involve commission that varies by category, with delivery, promotion and returns costs depending on the model agreed. We model net margin per product on the actual terms offered before any range is committed, rather than quoting generic rates."
  },
  {
    "q": "Do listings need Traditional Chinese?",
    "a": "Yes, for Hong Kong shoppers. Search, comparison and customer questions happen mainly in Traditional Chinese, with English as a supporting language. Native copy with correct size and specification terms is a visibility and trust factor."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually comparison detail: unclear pack size or unit price, thin specifications, weak imagery, or delivery promises that lose against established local merchants."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the merchant model agreed, but delivery speed across the city and bilingual customer care are judged either way. We coordinate dispatch, delivery performance, returns and care monitoring so promises made on the listing are kept."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect Hong Kong labelling, food and product-safety requirements where relevant, and accurate product data to be evidenced during onboarding. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the HKTVmall store and catalogue?",
    "a": "You do, always. The store, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run HKTVmall alongside other Asian channels?",
    "a": "Yes. One catalogue plan can serve several markets, with language, pricing and promotions localised per country. See our Shopee and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-language",
    "value": "繁體中文",
    "label": "Native catalogue & care"
  },
  {
    "icon": "fa-solid fa-basket-shopping",
    "value": "Weekly",
    "label": "Grocery-led baskets"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Reliable",
    "label": "City delivery promises"
  },
  {
    "icon": "fa-solid fa-video",
    "value": "Live",
    "label": "Commerce-ready content"
  }
];

const heroChecks = [
  "Honest model first: merchant onboarding and category fit sit with HKTVmall — we build the case and range plan, and the platform decides who trades",
  "Traditional Chinese listings written for how Hong Kong shoppers search, compare unit prices and build a weekly basket",
  "Pricing modelled after commission, delivery, promotions and returns, so campaign weeks are also profitable weeks"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching HKTVmall with a generic deck and no category-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Content not in Traditional Chinese",
    "body": "English or Simplified copy beside native listings, quietly losing trust and search visibility."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product, size and specification terms Hong Kong shoppers type."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Unit-price comparison lost",
    "body": "Pack sizes and per-unit value unclear beside supermarket listings that state both."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on campaign days because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised in a same-city market."
  },
  {
    "icon": "fa-solid fa-video",
    "title": "Live commerce ignored",
    "body": "No plan for live sessions and video content while competitors demonstrate products on camera."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns and refunds unplanned",
    "body": "Fresh, beauty and electronics returns unplanned in pricing, turning campaigns into losses."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Questions answered late, denting ratings with shoppers used to fast local service."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Weekly-basket staples out of stock while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Campaign peaks missed",
    "body": "11.11, 12.12 and Lunar New Year arriving with no stock, content or promotion plan."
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
    "title": "HKTVmall Account Management",
    "body": "Merchant onboarding case, range planning and the weekly trading rhythm once you are live.",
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
    "title": "HKTVmall SEO & Discovery",
    "body": "Keyword research for how Hong Kong shoppers search in Traditional Chinese — product, brand, size and specification terms.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign events, coupons and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "11.11, 12.12, Lunar New Year, Mid-Autumn and Christmas planned with stock ready."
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
      "Keyword research from how shoppers actually search in Traditional Chinese",
      "Competitor range and price analysis in your category",
      "Category, labelling and food or product-compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear",
      "Full specifications, compatibility and what-is-included detail",
      "Warranty, care and safety information stated plainly",
      "Copy written natively in Traditional Chinese, not machine-translated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to supermarket and marketplace browsing",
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
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance in Traditional Chinese, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across Hong Kong retail"
  ],
  [
    "Customer service coordination in Chinese and English, within platform standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns and refund handling with root-cause tracking by product"
  ],
  [
    "Campaign, coupon and promotion maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Hong Kong shopper search behaviour",
    "Title optimization with product, size and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price and unit-price position against comparable ranges",
    "Seasonal content refreshed ahead of Lunar New Year and Mid-Autumn",
    "Competitor tracking across Hong Kong marketplaces and supermarkets"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Coupon and bundle mechanics that build the weekly basket",
    "Sponsored placements where eligible, tested by category"
  ],
  [
    "Campaign timing built around 11.11, 12.12, Lunar New Year and Mid-Autumn",
    "Live-session planning with demonstration-led creative",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Budget split across HKTVmall and other Hong Kong channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns and refunds tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Hong Kong competitors"
  ],
  [
    "Labelling and product-data maintenance",
    "Campaign and festive calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Shelves of packaged dry goods in a grocery store",
    "title": "Supermarket range presentation"
  },
  {
    "img": "/images/fdb-freshness.webp",
    "alt": "A man holding a crate of fresh vegetables outdoors",
    "title": "Fresh food imagery"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled bathroom interior with a freestanding bath",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Beauty products arranged on a marble surface with tools",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/hlt-subscription.webp",
    "alt": "A breakfast bowl with berries beside coffee and tulips",
    "title": "Health & wellness"
  },
  {
    "img": "/images/uk-journey-discover.webp",
    "alt": "A woman looking at a shopping app on her phone",
    "title": "Mobile-first shopping"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women looking at a phone together in a cafe",
    "title": "Social & live discovery"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Pack-size, unit-price and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for home, beauty and grocery lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Campaign and live-session creative in Traditional Chinese",
    "Brand presentation maintained to local retail standard",
    "Short demonstration clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Chinese search",
  "Product page",
  "Basket & delivery check",
  "Weekly repeat"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price and unit price against comparable ranges",
      "Range architecture, weekly staples beside campaign heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Pack-size and specification clarity",
      "Stock availability kept honest in campaigns"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive bilingual care",
      "Delivery promises kept across the city",
      "Returns and refunds explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Weekly-basket replenishment that shoppers return for",
      "Seasonal and festive range drops",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Campaign event",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Hong Kong Retail Calendar",
    "items": [
      "11.11, 12.12, Lunar New Year and Mid-Autumn planned ahead",
      "Ranges built around festive and gifting demand",
      "Stock and fulfilment planning against campaign demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer and coupon construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility and live sessions scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside campaign traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Net margin after fees, delivery and returns",
      "Sell-through quality from campaign buyers",
      "Learnings fed into the next festive plan"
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
    "body": "Traditional Chinese keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Hong Kong retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign events, coupons and live sessions timed to peak, scaled into demand."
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
    "fit": "Merchant onboarding readiness — category-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants in the local language."
  },
  {
    "goal": "Improve site discovery",
    "fit": "HKTVmall SEO in Traditional Chinese plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for 11.11, 12.12 and Lunar New Year."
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
    "fit": "Multi-channel strategy across HKTVmall and other Hong Kong channels on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Hong Kong Market Focus",
    "body": "HKTVmall shoppers build a weekly basket and compare unit price, availability and delivery — we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Onboarding",
    "body": "Merchant acceptance and category fit sit with HKTVmall; we prepare you properly and say so before you spend anything."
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
    "title": "Hong Kong Calendar Discipline",
    "body": "11.11, Lunar New Year and Mid-Autumn planned well ahead rather than reactively."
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
    "body": "HKTVmall alongside other Hong Kong and Asian channels, with catalogue and pricing kept in harmony."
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
    "name": "Kitchenary Hong Kong",
    "sub": "HKTVmall — kitchen & home",
    "img": "/images/shopee-case-kitchenary.webp",
    "alt": "A well-equipped kitchen with hanging pans and plants",
    "gallery": "Kitchenary weekly-basket range edit",
    "challenge": "Good products buried under English titles, with pack sizes unclear beside supermarket listings.",
    "services": "Catalogue, imagery and campaign planning.",
    "strategy": "Rebuild listings in Traditional Chinese with unit-price clarity, then plan Lunar New Year gifting sets ahead.",
    "result": "Conversion and campaign sell-through up, with steadier full-price sales.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Nutriblend HK",
    "sub": "HKTVmall — health & supplements",
    "img": "/images/lazada-case-nutriblend.webp",
    "alt": "A jar of supplement capsules on a plain background",
    "gallery": "Nutriblend replenishment programme",
    "challenge": "One-off campaign buyers and no replenishment rhythm, despite a product shoppers should reorder monthly.",
    "services": "Merchandising, content and promotions.",
    "strategy": "Routine-based bundles, clear usage detail in Traditional Chinese, and coupon timing matched to reorder cycles.",
    "result": "More repeat buyers and a steadier weekly-basket presence.",
    "metrics": [
      {
        "value": "More",
        "label": "Repeat buyers"
      },
      {
        "value": "Steadier",
        "label": "Weekly sales"
      },
      {
        "value": "Higher",
        "label": "Basket value"
      }
    ]
  },
  {
    "name": "Harvest Table",
    "sub": "HKTVmall — grocery & gifting",
    "img": "/images/fdb-subscription.webp",
    "alt": "A gift box of pastries, fruit and cheese on pink cloth",
    "gallery": "Harvest festive gifting creative",
    "challenge": "Festive hampers assembled late every year, missing Mid-Autumn and Lunar New Year pre-orders.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Festive ranges planned a season ahead, pre-order content ready early, and live-session demonstrations booked in.",
    "result": "Festive sell-through up with less end-of-season markdown.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Festive sell-through"
      },
      {
        "value": "Lower",
        "label": "Markdown"
      },
      {
        "value": "Earlier",
        "label": "Pre-orders"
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
    <div className="hkt-card-head">
      <span className="hkt-tile hkt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="hkt-list-card">
      <div className="hkt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HktvmallSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hkt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-cart-shopping">HKTVmall Seller Management</Pill>
              <h1>HKTVmall Seller Management for Hong Kong Brands</h1>
              <p className="lead">HKTVmall is Hong Kong's home-grown online mall — part supermarket, part general marketplace, part live-commerce channel — and shoppers use it for weekly groceries as readily as for electronics and beauty. Merchants are onboarded rather than self-serve, content is expected in Traditional Chinese, and delivery reliability in a dense city is judged harshly. We prepare brands for that bar and run the store like a Hong Kong retail concession, campaign calendar included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hkt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a HKTVmall audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hkt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/lazada-hero.webp"
                  alt="A busy Hong Kong street market with colourful stalls and shoppers"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hkt-hero-stats">
                {heroStats.map((s) => (
                  <div className="hkt-hero-stat" key={s.label}>
                    <span className="hkt-hero-stat-icon">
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
      <section className="section hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>HKTVmall seller challenges we solve</h2>
            <p className="lead">HKTVmall rewards merchants who fit its supermarket-plus-marketplace mix and can service Hong Kong shoppers at city speed. Most stalled sellers have an onboarding, content or delivery problem long before price is the issue.</p>
          </div>
          <div className="hkt-prob-grid">
            {problems.map((pr) => (
              <article className="hkt-prob-card" key={pr.title}>
                <span className="hkt-tile hkt-tile-orange hkt-tile-lg">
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
      <section className="section section-soft hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our HKTVmall services</h2>
            <p className="lead">Eight services covering the whole Hong Kong operation. On HKTVmall, merchant acceptance, Traditional Chinese content and delivery reliability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="hkt-services-grid">
            {services.map((sv) => (
              <article className="hkt-service-card" key={sv.num}>
                <p className="hkt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="hkt-closing">Selling across Asia too? See <Link href="/shopee-seller-management/">Shopee</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability of weekly-basket lines and delivery speed are the two things that most often hold a merchant back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="hkt-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to HKTVmall.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because merchant acceptance and unit-price comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="hkt-ops-grid">
            {catalogCards.map((c) => (
              <article className="hkt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hkt-closing">On the last few brands we took on, most listings hid pack size and unit value. Stating both is usually free conversion in a supermarket-led mall.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>HKTVmall search &amp; organic visibility</h2>
            <p className="lead">HKTVmall discovery mixes Traditional Chinese site search, category browsing, campaign pages and live sessions. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="hkt-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>HKTVmall advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on HKTVmall centre on campaign events, coupons, live commerce and sponsored visibility where eligible. Timing them to the Hong Kong calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="hkt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in Hong Kong comparison shopping. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="hkt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="hkt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="hkt-bullets-card">
            <div className="hkt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="hkt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section hkt-page hkt-navy">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on HKTVmall, unit-price clarity, availability and delivery promises do much of the selling.</p>
          </div>
          <div className="hkt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hkt-journey-item">
                <h4 className="hkt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hkt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hkt-conv-grid">
            {conversionCards.map((c) => (
              <article className="hkt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hkt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hkt-closing hkt-closing-navy">A brand that only trades on campaign days quietly trains shoppers to wait. Building full-price, weekly-basket visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and refund outcomes affect buyer trust and merchant standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Hong Kong retail calendar concentrates around 11.11, 12.12, Lunar New Year, Mid-Autumn, Christmas and platform campaign events. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="hkt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="hkt-timeline-item">
                <h4 className="hkt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hkt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hkt-ops-grid">
            {campaignCards.map((c) => (
              <article className="hkt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hkt-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Lunar New Year as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our HKTVmall growth process</h2>
            <p className="lead">Six steps. Merchant acceptance, Traditional Chinese catalogue quality and delivery capability sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="hkt-steps-grid">
            {steps.map((st) => (
              <article className="hkt-step-card" key={st.num}>
                <p className="hkt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="hkt-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>HKTVmall services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="hkt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`hkt-compare-row${i % 2 === 1 ? " hkt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for HKTVmall</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="hkt-why-grid">
            {whyUs.map((w) => (
              <article className="hkt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>HKTVmall results &amp; case studies</h2>
            <p className="lead">Three Hong Kong brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="hkt-case-grid">
            {cases.map((c) => (
              <article className="hkt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="hkt-case-sub">{c.sub}</p>
                <Image className="hkt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="hkt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="hkt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hkt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hkt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hkt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="hkt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hkt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hkt-case-btns">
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
      <section className="section hkt-page">
        <div className="container">
          <div className="hkt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>HKTVmall FAQs</h2>
            <p className="lead">Eight questions that come up in most HKTVmall conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section hkt-page final-cta-blue hkt-cta">
        <div className="container">
          <h2>Find out what your brand could do on HKTVmall</h2>
          <p className="lead">Book an HKTVmall audit. We will review onboarding readiness, category fit, Traditional Chinese catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row hkt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a HKTVmall audit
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
