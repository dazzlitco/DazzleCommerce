import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Showroomprivé Seller Management Agency | Private Sales France",
  description: "Showroomprivé seller management: French private-sale campaigns and marketplace formats, reference pricing law, stock commitment, French copy, fulfilment and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/showroomprive-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/showroomprive-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Showroomprivé Seller Management Agency | Private Sales France",
    description: "Showroomprivé seller management: French private-sale campaigns and marketplace formats, reference pricing law, stock commitment, French copy, fulfilment and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Showroomprivé Seller Management Agency | Private Sales France",
    description: "Showroomprivé seller management: French private-sale campaigns and marketplace formats, reference pricing law, stock commitment, French copy, fulfilment and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Event sale or marketplace — which should we choose?",
    "a": "Events suit brand stock with depth and a story; always-on formats suit steadier ranges and replenishment. The right answer depends on stock, discount credibility and operations, and Showroomprivé decides what it offers. We audit before recommending."
  },
  {
    "q": "Is acceptance guaranteed if our discounts are deep?",
    "a": "No. Curation weighs brand, category balance, stock, price credibility and reliability. Deep discounts on weak data or thin sizes still get declined, and we will tell you that before you pitch."
  },
  {
    "q": "How does French discount law affect us?",
    "a": "Price reductions must reference a genuine prior price under EU rules, France polices misleading discounts actively, and the soldes have their own periods and conditions. We keep evidence per line and plan the calendar with the law in view."
  },
  {
    "q": "Who ships, and how fast?",
    "a": "It depends on format and agreement; private-sale members often accept a wait in exchange for price, but the promised window must be real. We match campaign promises to warehouse and carrier capacity, including peak weeks."
  },
  {
    "q": "What are the costs?",
    "a": "Negotiated by format — margin or commission, logistics, returns and any media. We model campaign net after returns and freight, because gross sales in a flash event flatter everyone except finance."
  },
  {
    "q": "What compliance applies in France?",
    "a": "French-language labelling and consumer information, composition and care for textiles, EU VAT and OSS, EPR schemes including textiles and packaging, GPSR safety, and withdrawal rights. Home and electrical lines add their own standards."
  },
  {
    "q": "Will this hurt our French full-price partners?",
    "a": "It can if assortments and timing collide. We separate campaign stock, respect partner calendars and keep current lines out of deep-discount events."
  },
  {
    "q": "Can you run Showroomprivé with Veepee?",
    "a": "Yes — one calendar, one stock pool with clear allocations, and prices that never contradict each other in the same week."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-lock",
    "value": "Private sales",
    "label": "Member brand events"
  },
  {
    "icon": "fa-solid fa-flag",
    "value": "France-first",
    "label": "French copy & calendar"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Formats by invitation & fit"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Soldes law",
    "label": "Discounts with evidence"
  }
];

const heroChecks = [
  "Honest model first: Showroomprivé curates brands and formats — event, marketplace or blend is a fit decision, and acceptance is never guaranteed",
  "Reference prices evidenced under EU and French discount law, with soldes periods planned around, not stumbled into",
  "French product data, committed stock and returns capacity ready before the sale opens"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Format chosen by habit",
    "body": "Event stock forced into always-on, or the reverse."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Reference prices without evidence",
    "body": "Discount claims France is entitled to question."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Soldes collisions",
    "body": "Campaigns planned as if French sale law were weather."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Odd-size campaigns",
    "body": "Members arrive, their size does not."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Stock committed twice",
    "body": "Veepee, your sale and Showroomprivé sharing imaginary units."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Machine-translated French",
    "body": "Copy members distrust and regulators dislike."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Dimensions missing at home",
    "body": "Furniture and bedding returned by tape measure."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Delivery windows invented",
    "body": "Promises the warehouse learns about from complaints."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Returns treated as surprise",
    "body": "Fashion return rates absent from the campaign model."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Clearance-looking creative",
    "body": "Banners that cheapen the label they should protect."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Partner conflicts",
    "body": "French retailers discovering your discount before you tell them."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No post-sale evidence",
    "body": "Next slot pitched on hope instead of sell-through data."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Showroomprivé Account Management",
    "body": "Format fit, buyer presentation, slot planning and deadline ownership.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "French Catalogue & Product Data",
    "body": "Sizes, composition, care, dimensions and imagery in proper French, per campaign."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Member Discovery & Placement",
    "body": "Line-up positioning, category fit and brand-follower demand.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaign Media & Promotion",
    "body": "Storytelling and visibility where offered, judged on net sell-through.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Soldes & Season Planning",
    "body": "Winter and summer soldes, rentrée, Black Friday and Noël planned with stock."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Brand Creative & Lookbooks",
    "body": "Private-sale creative that feels like privilege, not clearance.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Basket & Size Optimization",
    "body": "Bundles, size curves and price architecture tuned per event.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Campaign net after returns, plus Veepee, outlets and your own French shop.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Member demand and competing French brand events",
      "Prior-price evidence collected line by line",
      "Compliance mapping: discount and soldes law, VAT and OSS, EPR, GPSR, French labelling"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Sale Content",
    "items": [
      "French titles and descriptions written natively",
      "Fit, composition, care and dimensions complete",
      "Delivery window stated as it will be promised",
      "Brand story that supports the original price"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Assortment Structure",
    "items": [
      "Size and colour curves members can buy",
      "Hero, core and clearance lines separated",
      "Campaign assortments distinct from full price",
      "Home sets and beauty routines bundled sensibly"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by size, colour and hour",
      "Returns reasons into data fixes",
      "Price steps corrected between events",
      "Stock-depth lessons kept per format"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Buyer, slot and deadline management",
    "Stock allocation across channels, in writing",
    "Data and creative delivered before deadlines"
  ],
  [
    "Dispatch against campaign windows",
    "Returns grading and restock decisions",
    "Member delay and complaint communication"
  ],
  [
    "Media and placement upkeep",
    "Net reporting after fees, freight and returns",
    "Post-sale review before the next pitch"
  ]
];

const organicLists: string[][] = [
  [
    "Category and line-up positioning",
    "French titles and complete attributes",
    "Brand followers and in-app search"
  ],
  [
    "Banner and thumbnail quality in the app",
    "Size availability as visibility",
    "Timing against member and payday habits"
  ],
  [
    "Price credibility beside competing events",
    "Seasonal assortments ahead of rentrée and Noël",
    "Outlet and partner price tracking"
  ]
];

const paidLists: string[][] = [
  [
    "Placement where offered, margin-checked first",
    "Hero storytelling over blanket cuts",
    "Bundles that lift basket, not discount"
  ],
  [
    "Slots around soldes, rentrée, Black Friday and Noël",
    "Creative refreshed per event",
    "Brand launches separated from clearance"
  ],
  [
    "Returns inside every discount model",
    "Budget split with Veepee and your sale",
    "Media judged on campaign net"
  ]
];

const healthLists: string[][] = [
  [
    "Member complaints and ratings by event",
    "Data rejections caught before launch",
    "Dispatch against promised windows"
  ],
  [
    "Returns rate by size, line and reason",
    "Stock accuracy during live sales",
    "Reference-price files kept audit-ready"
  ],
  [
    "Compliance: soldes, VAT, EPR, GPSR, French labelling",
    "French holiday and sale calendar awareness",
    "Live exception reporting during events"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Skincare bottles and jars on bright bathroom shelves",
    "title": "Beauty private sales"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Folded fabrics in green, pink, purple, orange and blue",
    "title": "Textiles & composition"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A pearl necklace on a black bust beside a perfume bottle",
    "title": "Jewellery & fragrance"
  },
  {
    "img": "/images/bty-conversion.webp",
    "alt": "Skincare tube, compact, dropper and jade roller laid flat",
    "title": "Routines & bundles"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Rails of patterned dresses in a busy clothing studio",
    "title": "Fashion campaigns"
  },
  {
    "img": "/images/can-ind-home.webp",
    "alt": "A grey sofa and shelving in a glass-walled living room",
    "title": "Home & living events"
  },
  {
    "img": "/images/ecommerce-creative-content-ad-banners.webp",
    "alt": "A hand with a stylus beside an illustrated open notebook",
    "title": "Campaign art direction"
  },
  {
    "img": "/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp",
    "alt": "Tall warehouse aisles stacked with cardboard cartons",
    "title": "Committed stock & dispatch"
  }
];

const creativeLists: string[][] = [
  [
    "Banners that protect the label at a discount",
    "On-model fit honesty and French size guidance",
    "Dimensions and materials for home lines",
    "Colour-true imagery across variants"
  ],
  [
    "Lookbooks and room sets that sell together",
    "Native French copy, checked by humans",
    "Beauty routines in one clear frame",
    "Hero-line clips where formats allow"
  ]
];

const journeyLabels = [
  "Sale opens",
  "Discount check",
  "Size & stock",
  "Delivery window"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Evidenced reference price on every line",
      "Discount by category and stock age",
      "Assortment kept clear of full price"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Private-sale creative, brand intact",
      "Buyable size and colour curves",
      "Fit and dimension clarity"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Real delivery windows",
      "Returns terms before purchase",
      "Authentic, documented stock"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Followers ready for the next event",
      "Seasonal rhythm without fatigue",
      "Partner relationships protected"
    ]
  }
];

const campaignTimeline = [
  "Choose format",
  "Commit stock",
  "French data",
  "Sale live",
  "Dispatch",
  "Returns & evidence"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French Calendar",
    "items": [
      "Soldes d'hiver et d'été, rentrée, Black Friday, Noël",
      "Slots, stock and capacity months ahead",
      "Partner calendars respected in the plan"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price Mechanics",
    "items": [
      "Prior prices evidenced before pitching",
      "Discount steps by line and size",
      "Full-price lines kept out of events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Event Traffic",
    "items": [
      "Placement and storytelling for the window",
      "Hero lines with sizes available",
      "Member updates if dispatch slips"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Sale",
    "items": [
      "Net after fees, freight and returns",
      "Hour-by-hour sell-through read",
      "Evidence pack for the next slot"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Format fit, stock depth, reference prices, French data, fulfilment and returns."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Competing French events and member demand, with campaign net maths included."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A calendar around soldes and seasons, stock allocations and owners named."
  },
  {
    "num": "04",
    "title": "Prepare the Sale",
    "body": "Data, creative and warehouse ready before approval deadlines."
  },
  {
    "num": "05",
    "title": "Run the Event",
    "body": "Live sell-through, stock and member-issue monitoring."
  },
  {
    "num": "06",
    "title": "Review & Repeat",
    "body": "Returns and net read plainly, next slot pitched on evidence."
  }
];

const fitRows = [
  {
    "goal": "Clear French seasonal stock",
    "fit": "Events built on buyable curves and credible discounts."
  },
  {
    "goal": "Enter France as a brand",
    "fit": "Native copy, labelling and member presentation."
  },
  {
    "goal": "Add an always-on outlet",
    "fit": "Marketplace format where stock and terms genuinely fit."
  },
  {
    "goal": "Protect retail partners",
    "fit": "Separated assortments, timing and price discipline."
  },
  {
    "goal": "Turn overstock into cash",
    "fit": "Net maths with returns and freight, before commitment."
  },
  {
    "goal": "Grow beauty baskets",
    "fit": "Routines and bundles instead of deeper cuts."
  },
  {
    "goal": "Sell home without returns",
    "fit": "Dimensions, materials and delivery honesty at source."
  },
  {
    "goal": "Run France as one plan",
    "fit": "Showroomprivé, Veepee and your shop on a single calendar."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Format Before Pitch",
    "body": "Event or marketplace chosen on stock and operations, not fashion."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance and slots are Showroomprivé's decision, always."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "French Law Fluency",
    "body": "Discount evidence and soldes timing built into the plan."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Native French",
    "body": "Copy and data members and regulators both accept."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Warehouse Realism",
    "body": "Windows promised only when capacity exists."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Returns in the Model",
    "body": "Margin calculated after the parcels come back."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Campaign net, hour by hour and size by size."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Private sales, outlets and partners kept in harmony."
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
    "name": "French beauty brand",
    "sub": "Showroomprivé — beauty event",
    "img": "/images/bty-socialproof.webp",
    "alt": "A woman applying eye make-up seen through a ring light",
    "gallery": "Routines, not random lines",
    "challenge": "Discounted singles with no story and thin baskets.",
    "services": "Bundling, French creative and slot timing.",
    "strategy": "Routine sets, evidenced prices and rentrée timing.",
    "result": "Bigger baskets at a shallower discount.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket"
      },
      {
        "value": "Steadier",
        "label": "Margin"
      },
      {
        "value": "Fewer",
        "label": "Complaints"
      }
    ]
  },
  {
    "name": "Skincare label",
    "sub": "Showroomprivé — repeat campaigns",
    "img": "/images/can-ind-beauty.webp",
    "alt": "Blue and white skincare ranges on white shelves",
    "gallery": "Evidence for the next slot",
    "challenge": "One decent sale, no data to pitch the second.",
    "services": "Campaign analytics, stock allocation and data fixes.",
    "strategy": "Hour-by-hour sell-through and returns reasons into the next assortment.",
    "result": "A repeatable French campaign rhythm.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Sell-through"
      },
      {
        "value": "Cleaner",
        "label": "Evidence"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      }
    ]
  },
  {
    "name": "Home & living brand",
    "sub": "Showroomprivé — home event",
    "img": "/images/fur-insight-retention.webp",
    "alt": "A rust-orange sofa in a room with palm-print walls",
    "gallery": "Dimensions that prevent returns",
    "challenge": "Home lines returned for size and colour surprises.",
    "services": "French product data, imagery and delivery planning.",
    "strategy": "Measured dimensions, room sets and honest dispatch windows.",
    "result": "Home sold through without the returns bill.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Clearer",
        "label": "Delivery"
      },
      {
        "value": "Healthier",
        "label": "Campaign net"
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
    <div className="srp-card-head">
      <span className="srp-tile srp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="srp-list-card">
      <div className="srp-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ShowroompriveSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero srp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Showroomprivé Seller Management</Pill>
              <h1>Showroomprivé Seller Management for Private Sales &amp; French Brand Campaigns</h1>
              <p className="lead">Showroomprivé built its name in France on the private sale: members, brand events, sharp discounts and a catalogue that changes daily across fashion, beauty, home and travel-adjacent offers. It has also grown marketplace and always-on formats alongside the event model, which makes the first question practical rather than glamorous — which format fits your stock, your prices and your warehouse? We answer that before pitching anything.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row srp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Showroomprivé audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="srp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bty-acquisition.webp"
                  alt="Hands holding an open powder compact with a mirror"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="srp-hero-stats">
                {heroStats.map((s) => (
                  <div className="srp-hero-stat" key={s.label}>
                    <span className="srp-hero-stat-icon">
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
      <section className="section srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Showroomprivé seller challenges we solve</h2>
            <p className="lead">Private sales reward credible discounts, deep-enough stock and flawless campaign operations. Brands fail here on reference prices, size curves and delivery promises far more often than on product.</p>
          </div>
          <div className="srp-prob-grid">
            {problems.map((pr) => (
              <article className="srp-prob-card" key={pr.title}>
                <span className="srp-tile srp-tile-orange srp-tile-lg">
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
      <section className="section section-soft srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Showroomprivé services</h2>
            <p className="lead">Eight services covering format choice, brand presentation, French product data, campaign operations, fulfilment and the returns that decide your real margin.</p>
          </div>
          <div className="srp-services-grid">
            {services.map((sv) => (
              <article className="srp-service-card" key={sv.num}>
                <p className="srp-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="srp-closing">Comparing Veepee, outlets and your own sale? See <Link href="/platforms/">all platforms we support</Link> before committing the same stock twice.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Account, format &amp; campaign management</h2>
            <p className="lead">Event sale, marketplace or a blend — then the buyers, slots, deadlines and stock commitments that follow from the choice.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="srp-closing">The same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to French campaign retail.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product data &amp; French catalogue</h2>
            <p className="lead">Members buy fast and return what the data got wrong. Sizes in French conventions, composition, care, dimensions and imagery are completed before a sale opens.</p>
          </div>
          <div className="srp-ops-grid">
            {catalogCards.map((c) => (
              <article className="srp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="srp-closing">Home and fashion campaigns leak money through dimensions and fit. We treat product data as returns prevention, not admin.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Showroomprivé discovery &amp; member visibility</h2>
            <p className="lead">Daily line-ups, app and email placement, category browsing and brand followers drive demand. We optimise presentation and timing for that reality, not for open search alone.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="srp-closing">Member discovery and Google are different crafts. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Campaign promotion &amp; media</h2>
            <p className="lead">Placement and storytelling where offered, measured on net sell-through after returns. A beautiful banner over a broken size curve is still a broken campaign.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="srp-closing">Our wider paid-media view is on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Brand creative &amp; sale content</h2>
            <p className="lead">Private-sale creative has to feel like a privilege, not a jumble sale — banners, lookbooks and product imagery that protect the label while the price does the work.</p>
          </div>
          <div className="srp-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="srp-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="srp-bullets-card">
            <div className="srp-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="srp-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section srp-page srp-navy">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Sell-through &amp; basket optimization</h2>
            <p className="lead">Countdown, limited stock and member habits: conversion is credible pricing, available sizes, clear delivery and baskets built with bundles rather than deeper cuts.</p>
          </div>
          <div className="srp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="srp-journey-item">
                <h4 className="srp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right srp-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="srp-conv-grid">
            {conversionCards.map((c) => (
              <article className="srp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list srp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="srp-closing srp-closing-navy">Selling out instantly can mean underpriced or understocked. We read the campaign hour by hour and size by size.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Fulfilment, returns &amp; seller performance</h2>
            <p className="lead">Dispatch against campaign promises, returns grading, member complaints and stock accuracy — the record that earns the next slot.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>French calendar &amp; campaign peaks</h2>
            <p className="lead">Soldes d'hiver and d'été, rentrée, Black Friday, Noël and end-of-season clearances. Slots, stock and warehouse capacity are planned as one project, months out.</p>
          </div>
          <div className="srp-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="srp-timeline-item">
                <h4 className="srp-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right srp-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="srp-ops-grid">
            {campaignCards.map((c) => (
              <article className="srp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="srp-closing">In France the soldes are law and culture at once. Campaigns planned without them collide with both.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Showroomprivé growth process</h2>
            <p className="lead">Six steps from format and reference-price audit to a repeatable French campaign rhythm.</p>
          </div>
          <div className="srp-steps-grid">
            {steps.map((st) => (
              <article className="srp-step-card" key={st.num}>
                <p className="srp-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="srp-closing">Pitching before the discount evidence and fulfilment maths exist is the usual waste. We reverse the order.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Showroomprivé services by business goal</h2>
            <p className="lead">Clear French stock, enter the market, protect full price or add an always-on outlet — start from the outcome.</p>
          </div>
          <div className="srp-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`srp-compare-row${i % 2 === 1 ? " srp-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Showroomprivé</h2>
            <p className="lead">Eight reasons grounded in French private-sale reality: curation, discount law, language and logistics included.</p>
          </div>
          <div className="srp-why-grid">
            {whyUs.map((w) => (
              <article className="srp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Showroomprivé results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for beauty, fashion and home campaigns in France — directional outcomes, never guaranteed acceptance, slots or sell-through.</p>
          </div>
          <div className="srp-case-grid">
            {cases.map((c) => (
              <article className="srp-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="srp-case-sub">{c.sub}</p>
                <Image className="srp-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="srp-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="srp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="srp-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="srp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="srp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="srp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="srp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row srp-case-btns">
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
      <section className="section srp-page">
        <div className="container">
          <div className="srp-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Showroomprivé FAQs</h2>
            <p className="lead">Eight questions brands ask before a first private sale. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section srp-page final-cta-blue srp-cta">
        <div className="container">
          <h2>Find out which Showroomprivé format fits your brand</h2>
          <p className="lead">Book a Showroomprivé audit. We will review format fit, stock depth, reference pricing, French data, fulfilment and returns, and name the two fixes to make before you pitch.</p>
          <div className="btn-row srp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Showroomprivé audit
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
