import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "Argos Seller Management Agency | UK Retail & Marketplace Growth",
  description: "Argos seller management for UK brands: curated supplier and marketplace onboarding readiness, catalogue content, search visibility, promotions and fulfilment in the Sainsbury's group.",
  alternates: { canonical: "https://dazzlecommerce.com/argos-seller-management/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/argos-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Argos Seller Management Agency | UK Retail & Marketplace Growth",
    description: "Argos seller management for UK brands: curated supplier and marketplace onboarding readiness, catalogue content, search visibility, promotions and fulfilment in the Sainsbury's group.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Argos Seller Management Agency | UK Retail & Marketplace Growth",
    description: "Argos seller management for UK brands: curated supplier and marketplace onboarding readiness, catalogue content, search visibility, promotions and fulfilment in the Sainsbury's group.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Argos?",
    "a": "No. Argos is a curated UK retailer within the Sainsbury's group, and supplier or marketplace acceptance, category access and range fit sit with Argos. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Argos fees and terms work?",
    "a": "Terms depend on the route — supplier arrangements and marketplace models differ, and commission, fulfilment and returns costs vary by category and agreement. We model net margin per product on the actual terms offered before any range is committed, rather than quoting generic rates."
  },
  {
    "q": "What categories fit Argos best?",
    "a": "Lines that match how UK shoppers already use Argos — home, technology, appliances, toys, health and beauty among them — with a clear specification and price story. If your range does not fit the architecture, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually content and comparison: thin specifications, weak imagery, or price and availability that lose against established brands. Argos shoppers compare quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the model agreed with Argos, but service standards are retail-grade either way. We coordinate dispatch, delivery performance, returns and customer care monitoring so promises made on the listing are kept."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect UK product safety, labelling, and category-specific requirements — electrical, toys and similar — to be evidenced during onboarding, alongside accurate product data. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the Argos account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Argos alongside eBay and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several UK channels, with pricing and promotions planned so channels do not undercut each other. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Supplier onboarding"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Fast",
    "label": "Collection & delivery"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Peak sell-through"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & service"
  }
];

const heroChecks = [
  "Honest model first: routes onto Argos are curated — we build the supplier or marketplace case and range plan, and Argos decides who is accepted",
  "Catalogue written for UK shoppers comparing on specification, price and availability, with delivery and collection promises kept honest",
  "Pricing modelled after fees, fulfilment and returns, so a busy peak season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Argos with a generic deck and no range-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing safety, labelling or product-data detail stalling supplier setup and listings."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product and specification terms UK shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich retail content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on deal events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fulfilment promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Black Friday and Christmas arriving with no stock, content or promotion plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Electronics and home returns unplanned in pricing, turning peak into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Questions and issues answered late, denting ratings with shoppers used to retail service."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in peak while slow variants tie up the warehouse."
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
    "title": "Argos Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, specifications, attributes and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Argos SEO & Discovery",
    "body": "Keyword research for how UK shoppers search products, brands and specifications.",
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
    "body": "Black Friday, Christmas, January sales and seasonal home peaks planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and content that holds its own beside established brands.",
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
    "body": "Sell-through by line and season, plus a route across UK retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from UK shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, safety and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear",
      "Full specifications, compatibility and what's-in-the-box detail",
      "Warranty, care and safety information stated plainly",
      "Copy written for shoppers comparing across UK retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to Argos range architecture",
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
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across UK retail"
  ],
  [
    "Customer service coordination within retail response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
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
    "Keyword research from UK shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable UK retail ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across UK marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Deal-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around Black Friday, Christmas and January sales",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across Argos and other UK channels",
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
    "Pricing monitoring across UK retail competitors"
  ],
  [
    "Safety, labelling and product-data maintenance",
    "Deal-event and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Specification comparison"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Home & furniture imagery"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & appliances"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Tech category edit"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle imagery"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Fast home delivery"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "UK retail operations"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for home and tech lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and deal-event creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Availability check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable UK retail ranges",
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
      "Delivery and collection promises kept",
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
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "UK Retail Calendar",
    "items": [
      "Black Friday, Christmas and January sales planned ahead",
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
      "Price monitoring across UK channels during events"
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "UK keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the UK retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deal events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent UK channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Argos SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Black Friday and Christmas."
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
    "goal": "Expand across UK retail",
    "fit": "Multi-channel strategy across Argos, eBay and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "UK Retail Focus",
    "body": "Argos shoppers compare on specification, price and availability, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Argos; we prepare you properly and say so before you spend anything."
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
    "body": "Black Friday and Christmas planned well ahead rather than reactively."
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
    "body": "Argos alongside eBay and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Cadence Audio UK",
    "sub": "Argos — headphones & audio",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "Cadence specification rebuild",
    "challenge": "Strong product, thin content: no specification tables and imagery that lost every grid comparison.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings with full specifications and retail-grade imagery, then plan Black Friday stock a quarter out.",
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
    "name": "Hartfield Home Living",
    "sub": "Argos — home & furniture",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Hartfield seasonal range edit",
    "challenge": "Slow variants tying up cash and spring home-refresh moments missed because drops were never ready.",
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
    "name": "Brightpath Kitchen Co.",
    "sub": "Argos — small appliances",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "Brightpath deal-event creative",
    "challenge": "Sales only on deal events, with accessories unattached and hero lines out of stock in peak.",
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
    <div className="arg-card-head">
      <span className="arg-tile arg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="arg-list-card">
      <div className="arg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ArgosSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero arg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Argos Seller Management</Pill>
              <h1>Argos Seller Management for UK Retail Brands</h1>
              <p className="lead">Argos is a UK retail institution — part of the Sainsbury's group, built on catalogue heritage, fast collection and home delivery — and third-party routes onto it are curated rather than open. Supplier and marketplace onboarding, range fit and service standards decide who trades, and presentation decides who sells. We prepare brands for that bar and run the catalogue like a UK retail concession, peak season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row arg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Argos audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="arg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="A retail display of headphones, audio devices and a speaker"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="arg-hero-stats">
                {heroStats.map((s) => (
                  <div className="arg-hero-stat" key={s.label}>
                    <span className="arg-hero-stat-icon">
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
      <section className="section arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Argos seller challenges we solve</h2>
            <p className="lead">Argos rewards brands that fit its range architecture and can service UK shoppers at retail speed. Most stalled sellers have an onboarding, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="arg-prob-grid">
            {problems.map((pr) => (
              <article className="arg-prob-card" key={pr.title}>
                <span className="arg-tile arg-tile-orange arg-tile-lg">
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
      <section className="section section-soft arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Argos services</h2>
            <p className="lead">Eight services covering the whole UK retail operation. On Argos, acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="arg-services-grid">
            {services.map((sv) => (
              <article className="arg-service-card" key={sv.num}>
                <p className="arg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="arg-closing">Selling in UK retail elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="arg-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Argos.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and specification-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="arg-ops-grid">
            {catalogCards.map((c) => (
              <article className="arg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="arg-closing">On the last few brands we took on, most listings had no proper specification table. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Argos search &amp; organic visibility</h2>
            <p className="lead">Argos discovery mixes site search, category browsing, deal events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="arg-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Argos advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Argos centre on deal events, seasonal campaigns and sponsored visibility where eligible. Timing them to the UK retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="arg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in UK retail comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="arg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="arg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="arg-bullets-card">
            <div className="arg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="arg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section arg-page arg-navy">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Argos, specification clarity, price and availability do much of the selling.</p>
          </div>
          <div className="arg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="arg-journey-item">
                <h4 className="arg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right arg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="arg-conv-grid">
            {conversionCards.map((c) => (
              <article className="arg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list arg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="arg-closing arg-closing-navy">A brand that only trades on deal events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  arg-page">
        <div className="container">
          <div className="arg-head">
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
      <section className="section arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The UK retail calendar concentrates around Black Friday, Christmas, January sales, spring home refresh and back-to-school. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="arg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="arg-timeline-item">
                <h4 className="arg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right arg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="arg-ops-grid">
            {campaignCards.map((c) => (
              <article className="arg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="arg-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Argos growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="arg-steps-grid">
            {steps.map((st) => (
              <article className="arg-step-card" key={st.num}>
                <p className="arg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="arg-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Argos services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="arg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`arg-compare-row${i % 2 === 1 ? " arg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Argos</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="arg-why-grid">
            {whyUs.map((w) => (
              <article className="arg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Argos results &amp; case studies</h2>
            <p className="lead">Three UK brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="arg-case-grid">
            {cases.map((c) => (
              <article className="arg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="arg-case-sub">{c.sub}</p>
                <Image className="arg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="arg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="arg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="arg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="arg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="arg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="arg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="arg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row arg-case-btns">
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
      <section className="section arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Argos FAQs</h2>
            <p className="lead">Eight questions that come up in most Argos conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section arg-page final-cta-blue arg-cta">
        <div className="container">
          <h2>Find out what your brand could do on Argos</h2>
          <p className="lead">Book an Argos audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row arg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Argos audit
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
