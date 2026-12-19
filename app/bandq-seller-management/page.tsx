import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "B&Q Seller Management Agency | UK DIY Marketplace Growth",
  description: "B&Q Marketplace seller management on diy.com for UK home and garden brands: verified-seller onboarding readiness, catalogue content, delivery, returns and seasonal peaks.",
  alternates: { canonical: "https://dazzlecommerce.com/bandq-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bandq-seller-management/",
    siteName: "Dazzle Commerce",
    title: "B&Q Seller Management Agency | UK DIY Marketplace Growth",
    description: "B&Q Marketplace seller management on diy.com for UK home and garden brands: verified-seller onboarding readiness, catalogue content, delivery, returns and seasonal peaks.",
  },
  twitter: {
    card: "summary_large_image",
    title: "B&Q Seller Management Agency | UK DIY Marketplace Growth",
    description: "B&Q Marketplace seller management on diy.com for UK home and garden brands: verified-seller onboarding readiness, catalogue content, delivery, returns and seasonal peaks.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on B&Q Marketplace?",
    "a": "No. B&Q selects and verifies its marketplace sellers, checking the business, service record and range fit before onboarding onto its seller platform. We prepare the application, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do B&Q fees and terms work?",
    "a": "In general terms sellers pay a monthly subscription plus commission on sales that varies by category and is agreed when you join, rather than one published flat rate. We model net margin per product — delivery and returns included — on the actual terms offered before any range is committed."
  },
  {
    "q": "What categories fit B&Q best?",
    "a": "Lines that match how UK shoppers already use diy.com — tools, decorating, garden, bathroom, kitchen, flooring, lighting and home ranges among them — with a clear specification and price story. Restricted and age-restricted goods face extra limits, and if your range does not fit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually content and comparison: missing dimensions or compatibility detail, weak imagery, or delivered price and delivery time that lose against B&Q's own range and rival sellers. Project shoppers compare quickly, and listings that withhold detail get skipped — or returned."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "Marketplace sellers hold their own stock, ship orders and handle returns and customer queries to B&Q's service standards — the contract is with you, not B&Q. We coordinate dispatch, delivery performance, returns and care monitoring so promises on the listing are kept."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect UK VAT registration, EAN barcodes, product safety and labelling requirements and adequate product-liability cover to be part of verification, alongside accurate product data. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the B&Q account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run B&Q alongside eBay and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several UK channels, with pricing and promotions planned so channels do not undercut each other. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-circle-check",
    "value": "Verified",
    "label": "Seller onboarding"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Reliable",
    "label": "Bulky-goods delivery"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Project-season sales"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & service"
  }
];

const heroChecks = [
  "Honest model first: B&Q chooses and verifies its marketplace sellers — we build the application, range case and compliance file, and B&Q decides who is accepted",
  "Catalogue written for project shoppers comparing dimensions, compatibility, coverage and delivered price, with delivery promises kept honest",
  "Pricing modelled after subscription, category commission, delivery and returns, so a busy project season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching B&Q with a generic deck and no range-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Verification gaps",
    "body": "Missing VAT, insurance, safety or product-data detail stalling seller setup."
  },
  {
    "icon": "fa-solid fa-barcode",
    "title": "Product data incomplete",
    "body": "Missing EANs, dimensions or attributes keeping products out of filters."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich diy.com content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Specification detail missing",
    "body": "No dimensions, coverage or compatibility detail, so shoppers guess — and return."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Bulky delivery failures",
    "body": "Large or fragile lines arriving late or damaged, denting ratings fast."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on deal events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Project season missed",
    "body": "Spring garden and decorating peaks arriving with no stock or content plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Bulky returns and collection costs unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Project questions answered late while the shopper buys elsewhere to keep the job moving."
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
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "B&Q Account Management",
    "href": "/ecommerce-management/",
    "body": "Verified-seller application, range planning and the weekly trading rhythm once you are live."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, dimensions, specifications and imagery completed to diy.com standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "B&Q SEO & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how UK shoppers search products, projects and specifications."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "href": "/ecommerce-ppc/",
    "body": "Deal events and sponsored visibility where eligible, modelled against net margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Project Season Management",
    "body": "Spring garden, summer outdoor and autumn decorating planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "In-situ imagery and specification graphics that hold their own beside B&Q's own range."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Specification clarity, accessory attachment and delivery promises that complete projects."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through by line and season, plus a route across UK home channels."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from UK project-shopper search behaviour",
      "Competitor range and delivered-price analysis in your category",
      "Category, safety and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear",
      "Dimensions, coverage, compatibility and what's-in-the-box detail",
      "Guarantee, care and safety information stated plainly",
      "Copy written for shoppers planning a project, not browsing"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, finish, pack quantity",
      "Category placement matched to diy.com range architecture",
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
    "Account management — verification file, range and brand presentation",
    "Catalogue maintenance, specifications and seasonal refreshes",
    "Pricing and competitor monitoring across UK DIY retail"
  ],
  [
    "Customer service coordination within marketplace response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns and collection handling with root-cause tracking"
  ],
  [
    "Promotion and deal-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from UK project-shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Delivered-price position against B&Q's own range and rival sellers",
    "Seasonal content refreshed ahead of project peaks",
    "Competitor tracking across UK DIY marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Deal-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches fixings, consumables and accessories"
  ],
  [
    "Campaign timing built around spring, summer and Black Friday",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery cost",
    "Channel-level budget split across B&Q and other UK channels",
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
    "Pricing monitoring across UK DIY competitors"
  ],
  [
    "Safety, labelling and product-data maintenance",
    "Project-season and bank-holiday calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-hero.webp",
    "alt": "Living room with a grey sofa, bookshelves and garden-facing glass doors",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a gas hob in a bright kitchen",
    "title": "Kitchen ranges"
  },
  {
    "img": "/images/cs-kit-hero.webp",
    "alt": "Steel pans and utensils on a kitchen counter beneath storage jars",
    "title": "Kitchenware detail"
  },
  {
    "img": "/images/cs-vac-hero.webp",
    "alt": "A person vacuuming a living room beside a grey sofa",
    "title": "Floorcare in use"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle imagery"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery truck being unloaded with boxed furniture on a street",
    "title": "Bulky-goods delivery"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cardboard boxes, packaging materials and a pallet in a warehouse",
    "title": "Packaging & dispatch"
  },
  {
    "img": "/images/alibaba-tile-quality.webp",
    "alt": "A warehouse worker checking stock with a clipboard among shelving",
    "title": "Stock & quality checks"
  }
];

const creativeLists: string[][] = [
  [
    "In-situ hero imagery, not just packshots",
    "Dimension, coverage and compatibility graphics that prevent returns",
    "What's-in-the-box and installation visuals",
    "Lifestyle context for home, garden and decorating lines"
  ],
  [
    "Finish-accurate imagery across every variant",
    "Project-season campaign and deal-event creative",
    "Brand presentation maintained to diy.com standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Project search",
  "Product page",
  "Delivery check",
  "Next project"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price against comparable UK DIY ranges",
      "Range architecture, core lines beside seasonal heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Dimension and compatibility clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Delivery promises kept, bulky lines included",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal project ranges shoppers return for",
      "Consumable and accessory replenishment",
      "Quality that earns the next project"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Verification & compliance",
  "Catalogue ready",
  "Season launch",
  "Project peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "UK Project Calendar",
    "items": [
      "Spring garden, summer outdoor, autumn decorating and Black Friday planned ahead",
      "Ranges built around seasonal project demand",
      "Stock and delivery planning against peak demand"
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
      "Net margin after commission, delivery and returns",
      "Sell-through quality from project buyers",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Verified-seller readiness, range fit, catalogue quality, pricing, imagery, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "UK keyword research, competitor range analysis, plus a margin model with commission, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the home and garden calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deal events and visibility timed to project peaks, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent UK channels."
  }
];

const fitRows = [
  {
    "goal": "Get verified and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "B&Q SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win project season",
    "fit": "Stock, content and deal planning for spring and Black Friday."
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
    "goal": "Expand across UK home retail",
    "fit": "Multi-channel strategy across B&Q, eBay and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "title": "DIY Retail Focus",
    "body": "Project shoppers compare on specification, delivered price and delivery time, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Verification",
    "body": "Acceptance sits with B&Q; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Dimensions, coverage and product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates verified-seller standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Project Calendar Discipline",
    "body": "Spring and summer peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "B&Q alongside eBay and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Hartfield Kitchen Co.",
    "sub": "B&Q — kitchen & cookware",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Kitchen with red cookware on a hob and wooden shelving",
    "gallery": "Hartfield specification rebuild",
    "challenge": "Strong product, thin content: no dimension tables and imagery that lost every grid comparison.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Rebuild listings with full specifications and in-situ imagery, then plan spring stock a quarter out.",
    "result": "Conversion and project-season sell-through up, with returns down on core lines.",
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
    "name": "Meadowbrook Home Living",
    "sub": "B&Q — furniture & home",
    "img": "/images/fur-merchandising.webp",
    "alt": "White sofa and sculptural armchairs in a bright living room",
    "gallery": "Meadowbrook seasonal range edit",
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
    "name": "Northgate Floorcare",
    "sub": "B&Q — appliances",
    "img": "/images/tvv-warehouse.webp",
    "alt": "A warehouse worker checking orders with a clipboard at a desk",
    "gallery": "Northgate delivery fix",
    "challenge": "Sales only on deal events, with accessories unattached and hero lines out of stock in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability and delivery planning, and promotion timing matched to the project calendar.",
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
    <div className="bnq-card-head">
      <span className="bnq-tile bnq-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bnq-list-card">
      <div className="bnq-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BandqSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bnq-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-screwdriver-wrench">B&amp;Q Seller Management</Pill>
              <h1>B&amp;Q Seller Management for UK Home &amp; Garden Brands</h1>
              <p className="lead">B&amp;Q Marketplace puts verified third-party sellers on diy.com alongside B&amp;Q's own range, inside the Kingfisher group — and sellers are selected and checked rather than simply self-registered. Home-improvement shoppers arrive mid-project comparing specification, delivered price and delivery time, so range fit, catalogue quality and bulky-goods service decide who trades and who sells. We prepare brands for that bar and run the range like a DIY concession, spring project season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bnq-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a B&amp;Q audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bnq-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-hero.webp"
                  alt="Workers walking through a warehouse aisle stacked with paint tubs and boxes"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bnq-hero-stats">
                {heroStats.map((s) => (
                  <div className="bnq-hero-stat" key={s.label}>
                    <span className="bnq-hero-stat-icon">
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
      <section className="section bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>B&amp;Q seller challenges we solve</h2>
            <p className="lead">B&amp;Q Marketplace on diy.com is a verified-seller channel beside B&amp;Q's own range: sellers are chosen, checked and held to service standards, then judged by project shoppers comparing specification, delivered price and delivery time.</p>
          </div>
          <div className="bnq-prob-grid">
            {problems.map((pr) => (
              <article className="bnq-prob-card" key={pr.title}>
                <span className="bnq-tile bnq-tile-orange bnq-tile-lg">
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
      <section className="section section-soft bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our B&amp;Q services</h2>
            <p className="lead">Eight services covering the whole home-improvement operation. Seller verification, catalogue quality and bulky-goods fulfilment gate everything else, so that is where the work starts.</p>
          </div>
          <div className="bnq-services-grid">
            {services.map((sv) => (
              <article className="bnq-service-card" key={sv.num}>
                <p className="bnq-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bnq-closing">Selling home and garden elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Delivery performance on bulky lines and stock accuracy in project season are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bnq-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to B&amp;Q.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because verified-seller checks and specification-led project comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="bnq-ops-grid">
            {catalogCards.map((c) => (
              <article className="bnq-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bnq-closing">Most DIY listings we audit are missing the dimensions, compatibility and coverage detail project shoppers need. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>B&amp;Q search &amp; organic visibility</h2>
            <p className="lead">Discovery on diy.com mixes site search, category browsing, project content and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bnq-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>B&amp;Q advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around B&amp;Q centre on seasonal project campaigns, deal events and sponsored visibility where eligible. Timing them to the home and garden calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bnq-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the trade counter in project comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="bnq-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bnq-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bnq-bullets-card">
            <div className="bnq-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bnq-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bnq-page bnq-navy">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on diy.com, specification clarity, delivered price and delivery time do much of the selling.</p>
          </div>
          <div className="bnq-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bnq-journey-item">
                <h4 className="bnq-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bnq-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bnq-conv-grid">
            {conversionCards.map((c) => (
              <article className="bnq-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bnq-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bnq-closing bnq-closing-navy">A seller that only trades on promotion quietly trains project shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance, cancellations and returns outcomes affect buyer trust and verified-seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The home-improvement calendar concentrates around spring garden, summer outdoor living, autumn decorating and Black Friday. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="bnq-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bnq-timeline-item">
                <h4 className="bnq-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bnq-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bnq-ops-grid">
            {campaignCards.map((c) => (
              <article className="bnq-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bnq-closing">Project peaks are won on catalogue, stock and delivery preparation, not last-minute price cuts. Treating spring as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our B&amp;Q growth process</h2>
            <p className="lead">Six steps. Seller verification, range fit and catalogue quality sit at the front, because nothing else can start until the seller is approved and products are shoppable.</p>
          </div>
          <div className="bnq-steps-grid">
            {steps.map((st) => (
              <article className="bnq-step-card" key={st.num}>
                <p className="bnq-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bnq-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>B&amp;Q services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="bnq-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bnq-compare-row${i % 2 === 1 ? " bnq-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for B&amp;Q</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bnq-why-grid">
            {whyUs.map((w) => (
              <article className="bnq-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>B&amp;Q results &amp; case studies</h2>
            <p className="lead">Three UK home and garden brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="bnq-case-grid">
            {cases.map((c) => (
              <article className="bnq-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bnq-case-sub">{c.sub}</p>
                <Image className="bnq-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bnq-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bnq-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bnq-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bnq-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bnq-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bnq-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bnq-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bnq-case-btns">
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
      <section className="section bnq-page">
        <div className="container">
          <div className="bnq-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>B&amp;Q FAQs</h2>
            <p className="lead">Eight questions that come up in most B&amp;Q conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bnq-page final-cta-blue bnq-cta">
        <div className="container">
          <h2>Find out what your range could do on B&amp;Q</h2>
          <p className="lead">Book a B&amp;Q audit. We will review verified-seller readiness, range fit, catalogue quality, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bnq-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a B&amp;Q audit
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
