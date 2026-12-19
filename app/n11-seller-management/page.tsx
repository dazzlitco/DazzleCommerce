import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "n11 Seller Management Agency | Türkiye Marketplace Growth",
  description: "n11 seller management for brands in Türkiye: Turkish catalogue content, store reputation, campaign and coupon strategy, cargo performance and 11.11 November growth.",
  alternates: { canonical: "https://dazzlecommerce.com/n11-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/n11-seller-management/",
    siteName: "Dazzle Commerce",
    title: "n11 Seller Management Agency | Türkiye Marketplace Growth",
    description: "n11 seller management for brands in Türkiye: Turkish catalogue content, store reputation, campaign and coupon strategy, cargo performance and 11.11 November growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "n11 Seller Management Agency | Türkiye Marketplace Growth",
    description: "n11 seller management for brands in Türkiye: Turkish catalogue content, store reputation, campaign and coupon strategy, cargo performance and 11.11 November growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign brand sell on n11 directly?",
    "a": "Generally you need a Turkish company with local tax registration to sell as an n11 store, so overseas brands usually enter through a local subsidiary or partner structure. We map the entity, tax and cargo route before any store is opened."
  },
  {
    "q": "How do n11 fees work?",
    "a": "Commission is category-based, and cargo, returns and campaign or coupon participation sit on top depending on the model you use. Exact rates depend on category and agreement, so we model net margin per product before committing a range."
  },
  {
    "q": "What categories fit n11 best?",
    "a": "Lines Turkish shoppers already buy online with confidence: electronics, home, fashion, beauty, sports and everyday essentials, with clear specifications and competitive cargo. If your range needs education the listing cannot carry, we will say so early."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually campaign and trust signals: no coupon or campaign presence beside promoted rivals, cargo times that lose, thin Turkish content, or a store score shoppers check and skip. On n11, the offer stack and reputation sell as much as the product."
  },
  {
    "q": "Who handles fulfilment and returns?",
    "a": "Sellers typically ship via integrated cargo partners, with dispatch speed and returns handling monitored and reflected in store performance. We coordinate dispatch, cargo and returns so promises on the listing are kept."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect Turkish consumer-law requirements, Turkish labelling and user manuals where relevant, category certifications, and correct e-invoice documentation. We map them before onboarding rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the n11 store and catalogue?",
    "a": "You do, always — through your Turkish entity. The store, catalogue, store score and trading history sit with your business. We operate as your partner with the access you grant."
  },
  {
    "q": "Can you run n11 alongside Hepsiburada and Trendyol?",
    "a": "Yes. One Turkish catalogue and stock pool can serve several channels, with pricing and campaigns planned so channels do not undercut each other. See our Hepsiburada and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Marketplace",
    "label": "Inside n11.com"
  },
  {
    "icon": "fa-solid fa-ticket",
    "value": "Campaigns",
    "label": "Coupons & offers"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Fast cargo",
    "label": "Dispatch discipline"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Store score"
  }
];

const heroChecks = [
  "Honest model first: selling on n11 generally requires a Turkish company and local tax registration — we map that route before you commit, rather than discovering it mid-onboarding",
  "Turkish listings written for how shoppers search, compare cargo options and judge store scores before buying",
  "Pricing modelled after category commission, cargo, returns and campaign costs, so November volume is profitable volume"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-building",
    "title": "No Turkish entity route",
    "body": "Trying to onboard without a Turkish company, tax registration or cargo setup."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Translated, not localised",
    "body": "Listings translated from English, missing Turkish search terms and buying habits."
  },
  {
    "icon": "fa-solid fa-ticket",
    "title": "No campaign presence",
    "body": "Listings sitting at full price beside couponed, campaign-backed rivals in every grid."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Cargo times losing",
    "body": "Dispatch and cargo options slower than competing stores, quietly killing conversion."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot search",
    "body": "Missing brand, model and specification terms Turkish shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Thin imagery and content",
    "body": "Few images and no specification detail beside established Turkish retailers."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Weak store score",
    "body": "Late dispatch and slow answers dragging the score shoppers check before buying."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "November missed",
    "body": "The campaign season arriving with no stock, content or coupon plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Electronics and fashion returns unplanned in pricing, turning campaign volume into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Questions answered late in Turkish, denting trust with service-led shoppers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No campaign margin view",
    "body": "Coupon and campaign costs never modelled, so promoted lines sell at a loss unnoticed."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "n11 Account Management",
    "body": "Onboarding readiness, range planning and the weekly trading rhythm once you are live in Türkiye.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, specifications, attributes and imagery completed to n11 standard in Turkish."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "n11 SEO & Discovery",
    "body": "Keyword research for the Turkish product, brand, model and specification terms shoppers type into n11.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign events and n11 campaign placements, coupons and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "The november campaign season, 11.11, ramadan and bayram periods planned with stock, content and offers ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and content that holds its own beside established Turkish brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Specification clarity, attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across adjacent channels in Türkiye.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Turkish shopper search behaviour",
      "Competitor range and price analysis in electronics, home, fashion, beauty, sports and everyday lines",
      "Category, compliance and attribute requirement mapping for n11"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear in Turkish",
      "Full specifications, compatibility and what's-in-the-box detail",
      "Warranty, care and safety information stated plainly",
      "Copy written for Turkish shoppers on n11.com and the n11 app comparing options"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to n11 range architecture",
      "Imagery and content standards for retail comparison",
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
    "Account management — onboarding file, range and brand presentation for n11",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across Türkiye"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — Turkish cargo integrations with fast dispatch expectations and ratings",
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
    "Keyword research from Turkish shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in Türkiye",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across n11 and adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign-event offer construction by margin and stock position",
    "Sponsored placements via n11 campaign placements, coupons and sponsored visibility where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around the November campaign season, 11.11, Ramadan and Bayram periods",
    "Retail-grade creative and copy in Turkish for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across n11 and other channels",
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
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across competitors in Türkiye"
  ],
  [
    "Compliance maintenance — Turkish consumer law, Turkish labelling and manuals, category certifications and e-invoice documentation",
    "Campaign-event and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Electronics comparison pages"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & appliances"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty shelf presentation"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Home & furniture imagery"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and a resistance band laid out on a wooden surface",
    "title": "Fitness & wellness range"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Fashion range edit"
  },
  {
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "title": "Grocery & everyday lines"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Fast cargo delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for electronics, home, fashion, beauty, sports and everyday lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and deal-event creative",
    "Brand presentation maintained to n11 standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Cargo & store score",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in Türkiye",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification and compatibility clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Delivery promises kept, in full",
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
  "Entity & onboarding",
  "Catalogue ready",
  "Campaign launch",
  "November peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Turkish Retail Calendar",
    "items": [
      "The november campaign season, 11.11, ramadan and bayram periods planned ahead",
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
      "Price monitoring across channels in Türkiye during events"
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for n11. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Turkish keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the retail calendar in Türkiye, with named owners and target metrics."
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
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in Türkiye."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file, noting that a Turkish company and local tax registration are generally required."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "n11 SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for the November campaign season, 11.11, Ramadan and Bayram periods."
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
    "goal": "Expand across Türkiye",
    "fit": "Multi-channel strategy across n11, Hepsiburada and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Türkiye Market Focus",
    "body": "Turkish shoppers compare campaign offers, cargo promise and store score, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Entry",
    "body": "We say plainly that a Turkish company and local tax registration are generally required, and prepare you properly before you spend anything."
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
    "body": "The november campaign season, 11.11, ramadan and bayram periods planned well ahead rather than reactively."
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
    "body": "n11 alongside Hepsiburada and your own store, with catalogue and pricing kept in harmony."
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
    "name": "VoltEdge Türkiye",
    "sub": "n11 — consumer electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "VoltEdge specification and campaign rebuild",
    "challenge": "Strong product, thin Turkish content and no campaign presence beside promoted rivals.",
    "services": "Catalogue, campaigns and November planning.",
    "strategy": "Rebuild listings with full specifications, coupon and campaign participation modelled by margin, and November stock planned a quarter out.",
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
    "name": "Casa Serena Living",
    "sub": "n11 — home & furniture",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Casa Serena seasonal range edit",
    "challenge": "Slow variants tying up cash and cargo losses on bulky lines shipped across Türkiye.",
    "services": "Range operations, cargo modelling and campaigns.",
    "strategy": "Variant-level markdown cadence, cargo cost modelling, and bundle offers on aged stock.",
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
    "name": "GlowLab Kozmetik",
    "sub": "n11 — beauty & skincare",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "gallery": "GlowLab routine-led content",
    "challenge": "Sales only on campaign days, with hero lines out of stock in peak and routines unexplained.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Routine-led Turkish content, peak availability planning, and campaign timing matched to the retail calendar.",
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
    <div className="n11-card-head">
      <span className="n11-tile n11-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="n11-list-card">
      <div className="n11-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function N11SellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero n11-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">n11 Seller Management</Pill>
              <h1>n11 Seller Management for Brands Selling in Türkiye</h1>
              <p className="lead">n11 is one of Türkiye's established online marketplaces, where Turkish shoppers compare sellers on price, cargo speed, store score and campaign offers in the same breath. It is a promotion-led, reputation-led market: coupons, campaign participation and fast, reliable cargo decide who wins the click. We run n11 stores end to end, from Turkish catalogue build to the November campaign season.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row n11-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your n11 audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="n11-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-acquisition.webp"
                  alt="A shopper browsing electronics in a brightly lit store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="n11-hero-stats">
                {heroStats.map((s) => (
                  <div className="n11-hero-stat" key={s.label}>
                    <span className="n11-hero-stat-icon">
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
      <section className="section n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>n11 seller challenges we solve</h2>
            <p className="lead">n11 rewards sellers who campaign smartly, ship fast and protect their store score. Most stalled sellers have a content, cargo or reputation problem long before price is the issue.</p>
          </div>
          <div className="n11-prob-grid">
            {problems.map((pr) => (
              <article className="n11-prob-card" key={pr.title}>
                <span className="n11-tile n11-tile-orange n11-tile-lg">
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
      <section className="section section-soft n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our n11 services</h2>
            <p className="lead">Eight services covering the whole n11 operation. Entity readiness, Turkish catalogue and campaign discipline gate everything else, so that is where the work starts.</p>
          </div>
          <div className="n11-services-grid">
            {services.map((sv) => (
              <article className="n11-service-card" key={sv.num}>
                <p className="n11-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="n11-closing">Selling elsewhere in Türkiye too? See <Link href="/hepsiburada-seller-management/">Hepsiburada</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Dispatch speed and cargo discipline are the two things that most often hold an n11 store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="n11-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to n11.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Turkish search, specification comparison and campaign eligibility judge the listing before the shopper does.</p>
          </div>
          <div className="n11-ops-grid">
            {catalogCards.map((c) => (
              <article className="n11-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="n11-closing">On the last few brands we took on, most listings had no proper specification table. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>n11 search &amp; organic visibility</h2>
            <p className="lead">Discovery on n11 mixes site search, category browsing, campaign pages and app placements. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="n11-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>n11 advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on campaign participation, coupons and sponsored visibility where eligible. Timing them to the Turkish retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="n11-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in Turkish retail comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="n11-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="n11-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="n11-bullets-card">
            <div className="n11-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="n11-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section n11-page n11-navy">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on n11, campaign offers, cargo promise and store score do much of the selling.</p>
          </div>
          <div className="n11-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="n11-journey-item">
                <h4 className="n11-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right n11-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="n11-conv-grid">
            {conversionCards.map((c) => (
              <article className="n11-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list n11-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="n11-closing n11-closing-navy">A brand that only trades on campaign days quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Store score, dispatch performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Turkish calendar concentrates around the November campaigns, 11.11, Ramadan and Bayram periods. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="n11-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="n11-timeline-item">
                <h4 className="n11-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right n11-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="n11-ops-grid">
            {campaignCards.map((c) => (
              <article className="n11-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="n11-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating November as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our n11 growth process</h2>
            <p className="lead">Six steps. Entity route, Turkish catalogue and cargo model sit at the front, because nothing else can start until the store can trade compliantly.</p>
          </div>
          <div className="n11-steps-grid">
            {steps.map((st) => (
              <article className="n11-step-card" key={st.num}>
                <p className="n11-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="n11-closing">Promoting a thin Turkish catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>n11 services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="n11-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`n11-compare-row${i % 2 === 1 ? " n11-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for n11</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="n11-why-grid">
            {whyUs.map((w) => (
              <article className="n11-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>n11 results &amp; case studies</h2>
            <p className="lead">Three brands selling in Türkiye with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="n11-case-grid">
            {cases.map((c) => (
              <article className="n11-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="n11-case-sub">{c.sub}</p>
                <Image className="n11-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="n11-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="n11-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="n11-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="n11-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="n11-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="n11-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="n11-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row n11-case-btns">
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
      <section className="section n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>n11 FAQs</h2>
            <p className="lead">Eight questions that come up in most n11 conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section n11-page final-cta-blue n11-cta">
        <div className="container">
          <h2>Find out what your brand could do on n11</h2>
          <p className="lead">Book an n11 audit. We will review entity readiness, catalogue quality, campaign and coupon pricing, imagery, cargo, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row n11-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your n11 audit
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
