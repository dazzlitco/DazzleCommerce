import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Uzum Market Seller Management Agency | Uzbekistan Marketplace Growth",
  description: "Uzum Market seller management for brands in Uzbekistan: Uzbek and Russian listings, local entity readiness, instalment-led conversion, fulfilment and promotions in the Uzum ecosystem.",
  alternates: { canonical: "https://dazzlecommerce.com/uzum-market-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/uzum-market-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Uzum Market Seller Management Agency | Uzbekistan Marketplace Growth",
    description: "Uzum Market seller management for brands in Uzbekistan: Uzbek and Russian listings, local entity readiness, instalment-led conversion, fulfilment and promotions in the Uzum ecosystem.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Uzum Market Seller Management Agency | Uzbekistan Marketplace Growth",
    description: "Uzum Market seller management for brands in Uzbekistan: Uzbek and Russian listings, local entity readiness, instalment-led conversion, fulfilment and promotions in the Uzum ecosystem.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign brand sell on Uzum Market directly?",
    "a": "In practice you need a workable local setup — an Uzbek entity or a local partner/importer, so'm pricing, local payment and returns handling, and tax and customs compliance for imported goods. We map the route before building anything, and we cannot guarantee account acceptance or category access, which sit with Uzum."
  },
  {
    "q": "How do Uzum Market fees work?",
    "a": "Costs typically combine category-dependent commission with fulfilment, delivery and any paid promotion you choose, and they change over time. Rather than quote generic rates, we model net margin per product on the current terms for your category, including instalment and returns costs."
  },
  {
    "q": "Why do instalments matter so much here?",
    "a": "Uzum sits inside a fintech ecosystem, and paying in instalments is a normal way to buy higher-ticket goods in Uzbekistan. Listings and price points that present the monthly figure clearly convert differently from those that only show a full price."
  },
  {
    "q": "Do listings need Uzbek and Russian versions?",
    "a": "Both matter. Uzbek is the state language and the first language of much of the country, while Russian remains widely used in commerce and search. We write for both audiences rather than picking one and hoping."
  },
  {
    "q": "Who handles fulfilment and delivery?",
    "a": "That depends on the model agreed with Uzum, but buyer expectations on speed and pickup convenience are set by the platform. We coordinate stock placement, dispatch and returns so promises made on the listing are kept."
  },
  {
    "q": "Why are our products listed but not selling?",
    "a": "Usually discoverability and presentation: titles missing Uzbek and Russian search terms, thin attributes, weak imagery, or prices that ignore instalment framing and local competitors."
  },
  {
    "q": "Who owns the Uzum Market account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business or your local entity. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run Uzum Market alongside other regional channels?",
    "a": "Yes. One catalogue and stock pool can serve several Central Asian channels, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-language",
    "value": "Uzbek + Russian",
    "label": "Listings & search"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Instalments",
    "label": "Ecosystem-led buying"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Fast",
    "label": "Fulfilment expectations"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Catalogue sell-through"
  }
];

const heroChecks = [
  "Uzbek and Russian listings written for how buyers in Uzbekistan actually search, not translated from an English master file",
  "Instalment-aware merchandising: monthly-payment framing, price architecture and promotions built around how the ecosystem sells",
  "Local entity, tax, import and fulfilment questions mapped before launch — acceptance and category access sit with Uzum, and we say so"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-building",
    "title": "No local entity plan",
    "body": "Launching before deciding who imports, invoices, pays tax and handles returns in Uzbekistan."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "One-language listings",
    "body": "Uzbek-only or Russian-only content missing half the search demand in the country."
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Instalments ignored",
    "body": "Full-price presentation on higher-ticket goods where buyers shop by monthly payment."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in search",
    "body": "Titles missing the Uzbek and Russian terms buyers type, buried under complete listings."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without local costs",
    "body": "So'm prices converted from a foreign list, ignoring commission, delivery and returns."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the bar",
    "body": "Supplier packshots beside rich local content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fulfilment promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stock in the wrong place",
    "body": "Hero lines unavailable while slow variants tie up working capital."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow buyer responses",
    "body": "Questions answered late, denting ratings with buyers new to online shopping."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Fashion and electronics returns unplanned in pricing, turning campaigns into losses."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal peaks missed",
    "body": "Navruz, Ramadan, back-to-school and New Year arriving with no stock or content plan."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never repriced or re-presented, cash stuck in the wrong stock."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Uzum Market Account Management",
    "body": "Store setup, category placement and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Uzbek and Russian titles, attributes and specifications completed to standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Uzum Market SEO & Discovery",
    "body": "Keyword research in Uzbek and Russian for how buyers search products and brands.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Campaigns and paid placement where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-credit-card",
    "title": "Instalment Merchandising",
    "body": "Price architecture and monthly-payment presentation that fits ecosystem buying."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that builds trust with first-time online buyers.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery clarity, instalment framing and bundles that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and region, plus a route across Central Asian channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Uzbek and Russian search behaviour",
      "Competitor range and so'm price analysis in your category",
      "Category, attribute and documentation requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear in both languages",
      "Full specifications, sizing and compatibility detail",
      "Instalment, delivery and returns terms stated plainly",
      "Copy written for buyers comparing across Uzbek marketplaces"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way buyers filter — size, colour, capacity",
      "Category placement matched to how Uzum Market organises its catalogue",
      "Price architecture built around instalment thresholds",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line repricing and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — store setup, categories and brand presentation",
    "Catalogue maintenance in Uzbek and Russian, seasonal refreshes included",
    "Pricing and competitor monitoring across Uzbek marketplaces"
  ],
  [
    "Buyer service coordination within response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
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
    "Keyword research from Uzbek and Russian search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds catalogue filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price and instalment position against comparable ranges",
    "Seasonal content refreshed ahead of peak demand",
    "Competitor tracking across Uzbek marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign and sale-event offer construction by margin and stock",
    "Paid placement where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around Navruz, Ramadan and New Year demand",
    "Uzbek and Russian creative and copy for every campaign",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against instalment and returns costs",
    "Budget split across Uzum Market and other regional channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and buyer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across local marketplace competitors"
  ],
  [
    "Documentation, labelling and product-data maintenance",
    "Campaign and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare and beauty products arranged on striped fabric",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt, wallet, glasses and accessories laid out flat",
    "title": "Fashion flat-lay imagery"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and audio devices displayed on wooden shelving",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working on a piece at a bench",
    "title": "Jewellery & accessories"
  },
  {
    "img": "/images/bty-socialproof.webp",
    "alt": "Makeup being applied in front of a ring light",
    "title": "Beauty content & reviews"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing parcels to a customer at her front door",
    "title": "Home delivery"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothes packed inside an open cardboard box",
    "title": "Fashion fulfilment & returns"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells, resistance bands and a skipping rope on wood",
    "title": "Sports & fitness range"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that shows the product clearly, not just packshots",
    "Size, scale and specification graphics that prevent returns",
    "Instalment and monthly-payment presentation done clearly",
    "Lifestyle context for fashion, beauty and home lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal campaign creative in Uzbek and Russian",
    "Brand presentation maintained across the catalogue",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Instalment check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "So'm price and monthly instalment against comparable ranges",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification, sizing and compatibility clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive buyer care in both languages",
      "Delivery and pickup promises kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges buyers return for",
      "Consumable replenishment and accessory attachment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Entity & import",
  "Catalogue ready",
  "Store launch",
  "Seasonal peak",
  "Review & expand"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Uzbek Retail Calendar",
    "items": [
      "Navruz, Ramadan, back-to-school and New Year planned ahead",
      "Ranges built around seasonal and gifting demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount construction with modelled net margin",
      "Instalment-led offers on higher-ticket lines",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for campaign windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside campaign traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Peak",
    "items": [
      "Net margin after commission, delivery and returns",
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
    "body": "Entity and import readiness, catalogue quality, bilingual content, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Uzbek and Russian keyword research, competitor analysis, plus a margin model with commission and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Uzbek retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, language and instalment presentation before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to seasonal demand, scaled into it."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent regional channels."
  }
];

const fitRows = [
  {
    "goal": "Launch in Uzbekistan properly",
    "fit": "Entity, import and catalogue readiness before the store goes live."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — bilingual titles, specifications, imagery and variants."
  },
  {
    "goal": "Improve catalogue discovery",
    "fit": "Uzum Market SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Sell higher-ticket goods",
    "fit": "Instalment merchandising and price architecture built for ecosystem buying."
  },
  {
    "goal": "Win seasonal peaks",
    "fit": "Stock, content and campaign planning for Navruz, Ramadan and New Year."
  },
  {
    "goal": "Protect ratings",
    "fit": "Buyer care in Uzbek and Russian, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Repricing, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Central Asia",
    "fit": "Multi-channel strategy on one catalogue plan, pricing kept in harmony."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-language",
    "title": "Bilingual by Default",
    "body": "Uzbek and Russian content written for search, not one language and a hope."
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Instalment Fluency",
    "body": "Price architecture built around how the Uzum ecosystem actually sells."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Entity & Import Mapped First",
    "body": "Local setup questions answered before launch, not discovered mid-trading."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Acceptance",
    "body": "Category access sits with Uzum; we prepare you properly and say so up front."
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
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Uzum Market alongside other regional channels, catalogue and pricing in harmony."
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
    "name": "Tashkent Beauty Lab",
    "sub": "Uzum Market — beauty & personal care",
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact with a mirror",
    "gallery": "Bilingual listing rebuild",
    "challenge": "Good products with Russian-only listings, invisible to Uzbek-language search and thin on shade detail.",
    "services": "Catalogue, bilingual content and imagery.",
    "strategy": "Rewrite titles and attributes in Uzbek and Russian, rebuild shade imagery, and add routine-based bundles.",
    "result": "Discovery and conversion up, with shade-mismatch returns down.",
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
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Samarkand Style Co.",
    "sub": "Uzum Market — fashion",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A creator filming content with a camera on a tripod at home",
    "gallery": "Seasonal fashion content",
    "challenge": "Seasonal drops arriving late, sizing detail missing, and returns erasing campaign gains.",
    "services": "Range operations, content and campaigns.",
    "strategy": "Size-guide graphics on every listing, seasonal ranges planned ahead, and creator-style product clips.",
    "result": "Steadier full-price sales and lower sizing returns through peak.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Fewer",
        "label": "Sizing returns"
      },
      {
        "value": "Higher",
        "label": "Peak sell-through"
      }
    ]
  },
  {
    "name": "Fergana Home Appliances",
    "sub": "Uzum Market — small appliances",
    "img": "/images/case-nutriblend.webp",
    "alt": "A customer paying by card at a shop counter",
    "gallery": "Instalment-led merchandising",
    "challenge": "Higher-ticket lines stalling because listings showed only a full price buyers could not act on.",
    "services": "Instalment merchandising, catalogue and promotions.",
    "strategy": "Rebuild price architecture around monthly-payment framing, with specification clarity and campaign timing.",
    "result": "Larger baskets and steadier sales on higher-ticket lines.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "High-ticket sales"
      },
      {
        "value": "Higher",
        "label": "Conversion"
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
    <div className="uzm-card-head">
      <span className="uzm-tile uzm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="uzm-list-card">
      <div className="uzm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function UzumMarketSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero uzm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Uzum Market Seller Management</Pill>
              <h1>Uzum Market Seller Management for Brands in Uzbekistan</h1>
              <p className="lead">Uzum Market is the marketplace at the centre of Uzbekistan's Uzum digital ecosystem — shopping alongside banking, payments and instalment services that shape how people buy. That ecosystem is the point: a listing is not just competing on price, it is competing on instalment affordability, delivery speed and trust in a market where many buyers are still forming online habits. We build and run Uzum Market stores in Uzbek and Russian, priced in so'm with local costs modelled in, and honest about the local setup a foreign brand needs first.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row uzm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Uzum Market audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="uzm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Clothing rails with colourful garments inside a fashion store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="uzm-hero-stats">
                {heroStats.map((s) => (
                  <div className="uzm-hero-stat" key={s.label}>
                    <span className="uzm-hero-stat-icon">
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
      <section className="section uzm-page">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Uzum Market seller challenges we solve</h2>
            <p className="lead">Uzum Market rewards bilingual catalogues, instalment-aware pricing and fulfilment that keeps platform promises. Most stalled sellers have a language, entity or presentation problem long before price is the issue.</p>
          </div>
          <div className="uzm-prob-grid">
            {problems.map((pr) => (
              <article className="uzm-prob-card" key={pr.title}>
                <span className="uzm-tile uzm-tile-orange uzm-tile-lg">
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
      <section className="section section-soft uzm-page">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Uzum Market services</h2>
            <p className="lead">Eight services covering the whole Uzbek operation. Local setup, language and instalment presentation gate everything else, so that is where the work starts.</p>
          </div>
          <div className="uzm-services-grid">
            {services.map((sv) => (
              <article className="uzm-service-card" key={sv.num}>
                <p className="uzm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="uzm-closing">Selling elsewhere in Central Asia too? See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft uzm-page">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Buyer service in both languages and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="uzm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Uzum Market.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section uzm-page">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because bilingual search, attribute filtering and instalment presentation all judge the listing before the buyer does.</p>
          </div>
          <div className="uzm-ops-grid">
            {catalogCards.map((c) => (
              <article className="uzm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="uzm-closing">On the last few catalogues we took on, most listings existed in only one language. Adding the second is usually free discovery.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft uzm-page">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Uzum Market search &amp; organic visibility</h2>
            <p className="lead">Uzum Market discovery mixes catalogue search, category browsing, campaigns and seasonal demand. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="uzm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  uzm-page">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Uzum Market advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Uzum Market centre on campaigns, sale events and paid placement where eligible. Timing them to Uzbek seasonal demand matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="uzm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC & paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft uzm-page">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in grid comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="uzm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="uzm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="uzm-bullets-card">
            <div className="uzm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="uzm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section uzm-page uzm-navy">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Uzum Market, instalment framing, language and delivery clarity do much of the selling.</p>
          </div>
          <div className="uzm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="uzm-journey-item">
                <h4 className="uzm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right uzm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="uzm-conv-grid">
            {conversionCards.map((c) => (
              <article className="uzm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list uzm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="uzm-closing uzm-closing-navy">A store that only shows a full price on higher-ticket goods quietly trains buyers to shop elsewhere. Monthly-payment clarity converts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  uzm-page">
        <div className="container">
          <div className="uzm-head">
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
      <section className="section uzm-page">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Uzbek demand concentrates around Navruz, Ramadan, back-to-school and New Year. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="uzm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="uzm-timeline-item">
                <h4 className="uzm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right uzm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="uzm-ops-grid">
            {campaignCards.map((c) => (
              <article className="uzm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="uzm-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Navruz as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft uzm-page">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Uzum Market growth process</h2>
            <p className="lead">Six steps. Entity readiness, bilingual catalogue quality and instalment presentation sit at the front, because nothing else can start until the store is legal, readable and shoppable.</p>
          </div>
          <div className="uzm-steps-grid">
            {steps.map((st) => (
              <article className="uzm-step-card" key={st.num}>
                <p className="uzm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="uzm-closing">Promoting a thin, single-language catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section uzm-page">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Uzum Market services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="uzm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`uzm-compare-row${i % 2 === 1 ? " uzm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft uzm-page">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Uzum Market</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="uzm-why-grid">
            {whyUs.map((w) => (
              <article className="uzm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section uzm-page">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Uzum Market results &amp; case studies</h2>
            <p className="lead">Three Uzbek sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="uzm-case-grid">
            {cases.map((c) => (
              <article className="uzm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="uzm-case-sub">{c.sub}</p>
                <Image className="uzm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="uzm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="uzm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="uzm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="uzm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="uzm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="uzm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="uzm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row uzm-case-btns">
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
      <section className="section uzm-page">
        <div className="container">
          <div className="uzm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Uzum Market FAQs</h2>
            <p className="lead">Eight questions that come up in most Uzum Market conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section uzm-page final-cta-blue uzm-cta">
        <div className="container">
          <h2>Find out what your brand could do on Uzum Market</h2>
          <p className="lead">Book an Uzum Market audit. We will review entity and import readiness, catalogue quality, bilingual content, instalment presentation, pricing, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row uzm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Uzum Market audit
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
