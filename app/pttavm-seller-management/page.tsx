import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "PttAVM Seller Management | Turkey Postal Marketplace",
  description: "PttAVM seller management in Turkey: Turkish entity, VAT and e-invoicing, Turkish listings, PTT logistics, honest scale versus Trendyol and Hepsiburada, and verified onboarding.",
  alternates: { canonical: "https://dazzlecommerce.com/pttavm-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/pttavm-seller-management/",
    siteName: "Dazzle Commerce",
    title: "PttAVM Seller Management | Turkey Postal Marketplace",
    description: "PttAVM seller management in Turkey: Turkish entity, VAT and e-invoicing, Turkish listings, PTT logistics, honest scale versus Trendyol and Hepsiburada, and verified onboarding.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PttAVM Seller Management | Turkey Postal Marketplace",
    description: "PttAVM seller management in Turkey: Turkish entity, VAT and e-invoicing, Turkish listings, PTT logistics, honest scale versus Trendyol and Hepsiburada, and verified onboarding.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is PttAVM, honestly?",
    "a": "The online marketplace of PTT, Turkey's national postal operator — a general marketplace with a trusted state-linked brand and a nationwide delivery network behind it. It is a real channel with real buyers, and it is also considerably smaller than Trendyol or Hepsiburada. We plan it as a useful additional shelf in Turkey, never as your main Turkish revenue line."
  },
  {
    "q": "Can a foreign company sell on PttAVM?",
    "a": "In practice, expect to need a Turkish presence: a Turkish entity or an authorised local partner, Turkish tax registration, local banking and the ability to invoice and handle returns inside Turkey. Seller onboarding requirements change, so we verify the current rules with the platform before you spend anything, rather than assuming a foreign account will be accepted."
  },
  {
    "q": "What about VAT and invoicing?",
    "a": "Turkish VAT (KDV), e-invoice and e-archive obligations, and local consumer law apply to domestic sales. Rates and rules differ by product category and change by regulation, so this needs a Turkish accountant in the loop. We build the operating process around their advice, not around a blog post."
  },
  {
    "q": "Does the language have to be Turkish?",
    "a": "Yes. Listings, customer service, invoices and returns communication should be in proper Turkish, written for Turkish shoppers. Machine-translated titles and English support replies are the fastest way to look like a seller nobody should trust with a parcel."
  },
  {
    "q": "How does logistics generally work?",
    "a": "PTT's own cargo and postal network is the obvious backbone, with nationwide reach including smaller towns the big private networks serve less eagerly. Current shipping terms, who pays, dispatch windows and returns handling sit in the seller agreement; we model them per category before listing, because low-value goods die on delivery cost."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect category commissions and related charges under current seller terms, settled in Turkish lira. We model net per order including commission, KDV treatment, cargo, returns, packaging and lira volatility if your costs sit in another currency."
  },
  {
    "q": "Why bother if Trendyol is bigger?",
    "a": "Because a second shelf with a trusted postal brand, less crowded categories in places, and nationwide delivery can add incremental orders — especially for regional products, value goods and sellers already operating in Turkey. If you have no Turkish operation at all, PttAVM is rarely the right first step, and we will say so."
  },
  {
    "q": "What should we verify before onboarding?",
    "a": "Current seller eligibility and documents, commission and cargo terms by category, payment and settlement timing, returns and consumer-rights obligations, and category restrictions. Onboarding on assumptions is how sellers end up listed, unprofitable and unable to invoice correctly."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-envelope",
    "value": "PTT",
    "label": "National postal operator"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Turkey",
    "label": "Turkish entity & lira"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Nationwide",
    "label": "Postal cargo reach"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Smaller shelf",
    "label": "Not Trendyol scale"
  }
];

const heroChecks = [
  "Turkish operation first: entity or authorised partner, tax registration, e-invoicing and local banking verified against current onboarding rules before a single listing",
  "Honest scale planning — PttAVM is a trusted additional shelf, considerably smaller than Trendyol or Hepsiburada, and budgeted that way",
  "Proper Turkish listings and service, cargo and returns modelled per category, and lira economics counted before volume is chased"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No Turkish entity",
    "body": "Trying to onboard from abroad and discovering the requirements late."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Expecting Trendyol scale",
    "body": "Budgets set for Turkey's biggest marketplace, spent on a smaller one."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Machine-translated Turkish",
    "body": "Titles and support replies no Turkish shopper would trust."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "KDV and e-invoicing unplanned",
    "body": "Tax and invoice obligations found after the first sales."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Cargo cost ignored",
    "body": "Low-value goods listed where delivery eats the order."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Returns handled from abroad",
    "body": "Consumer rights in Turkey met with an international address."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Lira volatility unmodelled",
    "body": "Costs in euros or dollars, proceeds in lira, margin by luck."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Catalogue copied wholesale",
    "body": "The whole Trendyol range dumped in without category logic."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow dispatch",
    "body": "Postal-brand buyers promised reliability, shipped late."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Campaigns entered blind",
    "body": "Discounts agreed before commission and cargo were counted."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Stock not in Turkey",
    "body": "Listings live while goods sit in another country."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No local service hours",
    "body": "Turkish customers answered in another timezone, in English."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "PttAVM Store & Onboarding Management",
    "href": "/ecommerce-management/",
    "body": "Eligibility and documents verified, seller setup, categories and performance under current terms."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Turkish Catalogue Management",
    "body": "Titles, attributes and descriptions written in proper Turkish for Turkish shoppers."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "PttAVM Search & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Category placement and terms Turkish buyers actually search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Campaign Management",
    "href": "/ecommerce-ppc/",
    "body": "Lira pricing, campaigns and discounts modelled after commission, KDV and cargo."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Turkish Retail Calendar Timing",
    "body": "Ramadan, Eid, back to school, November sales and New Year planned properly."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Clear, honest imagery and Turkish size, content and usage information."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Listing & Checkout Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Delivery, returns and invoice clarity that make a smaller shelf convert."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Net per order in lira, and honest routing between PttAVM, Trendyol, Hepsiburada and your own store."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Category demand and crowding versus the big Turkish marketplaces",
      "Current commission, cargo and settlement terms",
      "Onboarding documents and category restrictions, verified"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Catalogue Content",
    "items": [
      "Turkish titles, attributes and descriptions",
      "KDV and invoice information handled correctly",
      "Size, content and usage stated plainly",
      "Regional and local products presented with origin"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Range chosen for this shelf, not copied wholesale",
      "Stock held in Turkey, locations a picker can find",
      "Value and regional lines separated",
      "Dead lines retired rather than discounted forever"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, returns and claims by category",
      "Prices reviewed as lira and costs move",
      "Slow stock routed to bigger shelves or cleared",
      "Service and dispatch errors fixed at source"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Turkish entity, tax and e-invoice process in place",
    "Stock in Turkey, synced across your Turkish channels",
    "Lira pricing reviewed as costs move"
  ],
  [
    "Pick, pack and dispatch to PTT cargo standards",
    "Returns received and processed inside Turkey",
    "Turkish customer service in local hours"
  ],
  [
    "Commission, KDV, cargo and returns reconciled",
    "Reporting on net per order, in lira and your currency",
    "Exceptions — late dispatch, claims — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact categories and Turkish search terms",
    "Attributes complete: size, colour, content, origin",
    "Titles written for shoppers, not translated at them"
  ],
  [
    "Price positioned against the visible Turkish market",
    "Delivery and returns terms that win trust",
    "Fresh stock around Ramadan, Eid and November"
  ],
  [
    "Competing sellers tracked category by category",
    "Regional demand and seasonal goods watched",
    "No inflated claims a postal-brand buyer will test"
  ]
];

const paidLists: string[][] = [
  [
    "Campaigns and visibility only where offered and economical",
    "Price and cargo maths before any discount",
    "Seasonal demand met with stock, not adverts"
  ],
  [
    "Ramadan, Eid, back-to-school and November planning",
    "Regional and value lines featured where they fit",
    "Slow stock repriced or moved, not promoted"
  ],
  [
    "Commission, KDV, cargo and returns in the margin model",
    "Budget split honestly across Turkish channels",
    "Measured on net per order, never on traffic"
  ]
];

const healthLists: string[][] = [
  [
    "Late dispatch, cancellations and claims monitored",
    "Returns logged by cause and category",
    "Consumer-rights obligations met without argument"
  ],
  [
    "Refunds analysed, with process fixes",
    "Invoice and e-archive records kept clean",
    "Product compliance and category rules respected"
  ],
  [
    "KDV and tax reporting with a Turkish accountant",
    "Commission and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-management-hero.webp",
    "alt": "Warehouse aisle stacked with boxes and pallets",
    "title": "Stock in Turkey"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Hands packing a parcel beside a laptop and checklist",
    "title": "Pick & pack"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Nationwide delivery"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cardboard boxes and packaging supplies stacked in a warehouse",
    "title": "Packaging & cargo"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Electronics & home"
  },
  {
    "img": "/images/ecommerce-app-development-hero.webp",
    "alt": "Shopper browsing an online store on a smartphone at home",
    "title": "Turkish shoppers"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "title": "Returns & unboxing"
  },
  {
    "img": "/images/tba-read.webp",
    "alt": "Hands packing a small parcel beside a laptop showing charts",
    "title": "Lira pricing"
  }
];

const creativeLists: string[][] = [
  [
    "Product as it ships, in honest light",
    "Turkish size, content and usage graphics",
    "Regional origin shown where it is the point",
    "Packaging and quantity made unmistakable"
  ],
  [
    "Colour kept truthful",
    "Scale shown for home and kitchen goods",
    "Invoice and warranty information where relevant",
    "No stock image standing in for the actual product"
  ]
];

const journeyLabels = [
  "Turkish search",
  "Price & delivery",
  "Order",
  "PTT delivery"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Lira price against the Turkish market, with floors",
      "Cargo and returns terms that make sense",
      "Range chosen for this shelf's buyers"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Proper Turkish, complete attributes",
      "Honest photographs and quantities",
      "Origin and content stated plainly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Turkish entity, invoice and local returns",
      "Consumer rights honoured without argument",
      "Service in Turkish, in local hours"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Dispatch inside the promised window",
      "Parcels packed for nationwide cargo",
      "Claims answered with records, fast"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Entity & onboarding",
  "Stock in Turkey",
  "Launch",
  "Seasonal peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Turkish Calendar",
    "items": [
      "Ramadan, Eid al-Fitr and Eid al-Adha, back to school, November, New Year",
      "Stock and cargo capacity ready before peaks",
      "Regional and gift lines timed properly"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Lira pricing with commission and cargo floors",
      "Campaign discounts agreed only after the maths",
      "Clearance routes for lines that stop moving"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketplace Traffic",
    "items": [
      "Categories where the shelf is less crowded",
      "Value and regional products featured honestly",
      "No phantom stock or bait pricing"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after commission, KDV, cargo and returns",
      "Sell-through by category and region",
      "Learnings fed into the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, entity, tax, catalogue and net per order. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category demand versus the big marketplaces, plus a lira model with cargo in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A Turkish calendar, with PttAVM, Trendyol, Hepsiburada and direct decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Onboarding verified, Turkish catalogue and local operations fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal campaigns where the maths works."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Dispatch, returns and net monitored weekly, then more categories where the model works."
  }
];

const fitRows = [
  {
    "goal": "Add a Turkish shelf",
    "fit": "Incremental orders from a trusted postal brand, budgeted at its real scale."
  },
  {
    "goal": "Onboard without surprises",
    "fit": "Entity, documents, commissions and cargo verified first."
  },
  {
    "goal": "Sell in proper Turkish",
    "fit": "Listings and service written for Turkish shoppers."
  },
  {
    "goal": "Reach smaller towns",
    "fit": "Nationwide postal delivery used where it is an advantage."
  },
  {
    "goal": "Protect lira margin",
    "fit": "Commission, KDV, cargo, returns and currency in the model."
  },
  {
    "goal": "Handle returns locally",
    "fit": "Consumer rights met inside Turkey, not from abroad."
  },
  {
    "goal": "Win seasonal peaks",
    "fit": "Ramadan, Eid and November stocked and staffed in time."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Trendyol and Hepsiburada for scale, PttAVM for the additional shelf."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Turkey-First Thinking",
    "body": "We run PttAVM as a Turkish domestic operation, not as an export listing."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "No Trendyol-sized promises on a smaller marketplace; we say so plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Compliance Discipline",
    "body": "Entity, KDV and e-invoicing treated as gates, not paperwork."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Dispatch, claims and returns monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Ramadan, Eid and November planned while stock can still move."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per order in lira drives decisions, not traffic."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after commission, cargo and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "PttAVM, the big Turkish marketplaces and direct, each used for what it is good at."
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
    "name": "Regional food producer",
    "sub": "PttAVM — regional & pantry",
    "img": "/images/bigcommerce-hero.webp",
    "alt": "Online store owner checking a parcel beside a laptop and packed orders",
    "gallery": "Origin that sells",
    "challenge": "Good regional products invisible among bigger shelves.",
    "services": "Turkish catalogue, origin storytelling and cargo-safe packaging.",
    "strategy": "Range chosen for postal-brand buyers, seasonal gift packs, local returns.",
    "result": "Steadier incremental orders, especially around holidays.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Orders"
      },
      {
        "value": "Clearer",
        "label": "Origin"
      },
      {
        "value": "Fewer",
        "label": "Breakages"
      }
    ]
  },
  {
    "name": "Home and kitchen seller",
    "sub": "PttAVM — home goods",
    "img": "/images/walmart-case-harvest.webp",
    "alt": "A warehouse aisle with shelves of yellow and brown boxes",
    "gallery": "Cargo counted",
    "challenge": "Whole catalogue copied in, low-value lines losing on delivery.",
    "services": "Net-per-order analysis, range pruning and lira pricing.",
    "strategy": "Value lines bundled, dead stock moved, campaigns only after the maths.",
    "result": "Better net per order on a smaller, cleaner range.",
    "metrics": [
      {
        "value": "Better",
        "label": "Net per order"
      },
      {
        "value": "Less",
        "label": "Dead stock"
      },
      {
        "value": "Cleaner",
        "label": "Range"
      }
    ]
  },
  {
    "name": "Foreign brand entering Turkey",
    "sub": "PttAVM — market entry",
    "img": "/images/cs-kit-shipping.webp",
    "alt": "Courier checking packages ready for nationwide shipping in a warehouse",
    "gallery": "Entity before listings",
    "challenge": "Plans to sell from abroad with translated listings.",
    "services": "Onboarding verification, local partner route and tax process.",
    "strategy": "Turkish operation first, big marketplaces for scale, PttAVM as the second shelf.",
    "result": "A launch that could actually invoice, deliver and accept returns.",
    "metrics": [
      {
        "value": "Verified",
        "label": "Onboarding"
      },
      {
        "value": "Local",
        "label": "Operations"
      },
      {
        "value": "Honest",
        "label": "Scale"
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
    <div className="ptt-card-head">
      <span className="ptt-tile ptt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ptt-list-card">
      <div className="ptt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PttAVMSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ptt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">PttAVM Seller Management</Pill>
              <h1>PttAVM Seller Management for Selling in Turkey</h1>
              <p className="lead">PttAVM is the marketplace of PTT, Turkey's national postal operator: a trusted, state-linked brand with nationwide cargo reach into towns the private networks serve less eagerly. Let us be blunt about scale — it is considerably smaller than Trendyol or Hepsiburada, and anyone budgeting it as a main Turkish revenue line will be disappointed. As an additional shelf for a seller already operating in Turkey, though, it earns its place: less crowded categories, postal-brand trust and incremental orders. We manage it that way, with the Turkish entity, tax and language done properly first.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ptt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a PttAVM audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ptt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-cross-van.webp"
                  alt="A delivery van loaded with parcels, rear doors open"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ptt-hero-stats">
                {heroStats.map((s) => (
                  <div className="ptt-hero-stat" key={s.label}>
                    <span className="ptt-hero-stat-icon">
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
      <section className="section ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>PttAVM seller challenges we solve</h2>
            <p className="lead">Most losses here are onboarding, tax and scale-expectation problems dressed up as marketing ones. Turkish buyers will pay fairly for a clear listing delivered reliably; they will not forgive translated nonsense, no invoice or returns addressed to another country.</p>
          </div>
          <div className="ptt-prob-grid">
            {problems.map((pr) => (
              <article className="ptt-prob-card" key={pr.title}>
                <span className="ptt-tile ptt-tile-orange ptt-tile-lg">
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
      <section className="section section-soft ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our PttAVM services</h2>
            <p className="lead">Eight services in the order this channel judges you: verified onboarding and Turkish operations, catalogue in proper Turkish, then pricing, seasons and channel mix.</p>
          </div>
          <div className="ptt-services-grid">
            {services.map((sv) => (
              <article className="ptt-service-card" key={sv.num}>
                <p className="ptt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ptt-closing">Planning Turkey properly? Compare <Link href="/trendyol-seller-management/">Trendyol</Link>, <Link href="/hepsiburada-seller-management/">Hepsiburada</Link>, <Link href="/n11-seller-management/">n11</Link> and <Link href="/dolap-seller-management/">Dolap</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Turkish marketplace operations</h2>
            <p className="lead">Daily operations inside Turkey — stock held locally, e-invoices issued, parcels dispatched to PTT cargo standards, and Turkish service in local hours.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ptt-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a Turkish-entity gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Turkish catalogue &amp; compliance optimization</h2>
            <p className="lead">Category, attributes, KDV treatment and honest quantities are the listing. On a postal-brand shelf, clarity is the conversion strategy.</p>
          </div>
          <div className="ptt-ops-grid">
            {catalogCards.map((c) => (
              <article className="ptt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ptt-closing">On many stores we review, the catalogue was copied from a bigger marketplace and never adapted. Choosing the range for this shelf is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>PttAVM search &amp; product discovery</h2>
            <p className="lead">Discovery is Turkish search and category browsing. Terms, attributes and origin matter more than brand copy translated from English.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ptt-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>PttAVM pricing, campaigns &amp; visibility</h2>
            <p className="lead">Visibility matters less than lira price after commission and cargo, and delivery terms that complete the order. Correct maths usually beats spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ptt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, domestic economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product photography &amp; creative</h2>
            <p className="lead">Photographs matter most where quantity, content and origin decide the order. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="ptt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ptt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ptt-bullets-card">
            <div className="ptt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ptt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ptt-page ptt-navy">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from Turkish search to delivered parcel</h2>
            <p className="lead">Conversion is being the seller whose Turkish is real, invoice is proper, price is fair in lira and dispatch beats the promised window.</p>
          </div>
          <div className="ptt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ptt-journey-item">
                <h4 className="ptt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ptt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ptt-conv-grid">
            {conversionCards.map((c) => (
              <article className="ptt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ptt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ptt-closing ptt-closing-navy">A reliable parcel from a trusted shelf is worth more than a discount from a seller nobody can reach. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, tax &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Late dispatch, returns, invoice errors and consumer claims affect proceeds far more than page views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Ramadan, Eid &amp; November peaks</h2>
            <p className="lead">The calendar runs on Ramadan, both Eids, back to school, November sales and New Year — planned with stock in Turkey and cargo capacity ready.</p>
          </div>
          <div className="ptt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ptt-timeline-item">
                <h4 className="ptt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ptt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ptt-ops-grid">
            {campaignCards.map((c) => (
              <article className="ptt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ptt-closing">Holiday peaks are won on stock positioned weeks earlier, not on listings edited during Eid.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our PttAVM growth process</h2>
            <p className="lead">Six steps, with entity and onboarding deliberately first. Promoting goods you cannot invoice or deliver locally is money spent in the wrong order.</p>
          </div>
          <div className="ptt-steps-grid">
            {steps.map((st) => (
              <article className="ptt-step-card" key={st.num}>
                <p className="ptt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ptt-closing">Listing before the Turkish operation exists only creates orders you cannot serve. Compliance and stock come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>PttAVM services by business goal</h2>
            <p className="lead">Start from the outcome: a second Turkish shelf, regional products reaching the whole country, or a market entry done in the right order.</p>
          </div>
          <div className="ptt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ptt-compare-row${i % 2 === 1 ? " ptt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for PttAVM</h2>
            <p className="lead">Eight reasons you can check. Ask us which lines we would keep off this shelf entirely, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="ptt-why-grid">
            {whyUs.map((w) => (
              <article className="ptt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>PttAVM results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for regional, home and market-entry sellers — directional outcomes only, never guaranteed sales, onboarding approval or placement. Full write-ups on the case studies page.</p>
          </div>
          <div className="ptt-case-grid">
            {cases.map((c) => (
              <article className="ptt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ptt-case-sub">{c.sub}</p>
                <Image className="ptt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ptt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ptt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ptt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ptt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ptt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ptt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ptt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ptt-case-btns">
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
      <section className="section ptt-page">
        <div className="container">
          <div className="ptt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>PttAVM FAQs</h2>
            <p className="lead">Eight questions that come up in most PttAVM conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ptt-page final-cta-blue ptt-cta">
        <div className="container">
          <h2>Use Turkey's postal shelf at its real scale</h2>
          <p className="lead">Book a PttAVM audit. We will verify onboarding and entity requirements, review KDV and e-invoicing, Turkish catalogue, cargo and lira economics, and tell you which lines belong here, which belong on Trendyol or Hepsiburada, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ptt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a PttAVM audit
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
