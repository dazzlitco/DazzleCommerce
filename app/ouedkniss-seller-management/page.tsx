import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Ouedkniss Seller Management | Algeria Classifieds",
  description: "Ouedkniss seller management in Algeria: French and Arabic classifieds, cash-on-delivery culture, wilaya delivery, import and payment restrictions, scams and scale limits.",
  alternates: { canonical: "https://dazzlecommerce.com/ouedkniss-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ouedkniss-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Ouedkniss Seller Management | Algeria Classifieds",
    description: "Ouedkniss seller management in Algeria: French and Arabic classifieds, cash-on-delivery culture, wilaya delivery, import and payment restrictions, scams and scale limits.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ouedkniss Seller Management | Algeria Classifieds",
    description: "Ouedkniss seller management in Algeria: French and Arabic classifieds, cash-on-delivery culture, wilaya delivery, import and payment restrictions, scams and scale limits.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Ouedkniss, exactly?",
    "a": "Algeria's best-known classifieds and marketplace-style site: cars, property, phones, electronics, furniture, clothing and services from individuals, traders and shops across the wilayas. Features for shops and ordering have developed over time, so current seller tools should be verified — but the culture underneath remains local, phone-led and cash-based."
  },
  {
    "q": "How does payment really work in Algeria?",
    "a": "Cash on delivery is the habit, alongside cash in person and domestic transfers. Card and online payment adoption has been limited, and cross-border payment is restricted. Do not assume escrow or protected checkout unless currently offered for that category and verified. The sale is real when the cash is collected, not when the order is placed."
  },
  {
    "q": "What about imports and stock sourcing?",
    "a": "Algeria has a history of import restrictions, licensing and changing rules by category, and grey-market stock creates warranty and legal risk. We will not build a plan on stock whose import, customs or resale position is unclear. Local, documented supply first; adverts second."
  },
  {
    "q": "French or Arabic?",
    "a": "Both. French carries much written commerce, Arabic and Algerian dialect carry searches and phone calls, and product terms often mix all three. We write titles buyers actually type and staff negotiation in the language the buyer chooses."
  },
  {
    "q": "How does delivery work across wilayas?",
    "a": "Through domestic couriers, local delivery and meetups, with cost, delay and refusal risk rising with distance from Algiers, Oran or Constantine. Cash-on-delivery refusals are the silent margin killer, so delivery fees, confirmation calls and serviceable wilayas must be decided before dispatch."
  },
  {
    "q": "How do fees generally work?",
    "a": "Basic classifieds posting is often free or low cost, with visibility, shop or professional options under current terms and some categories treated differently. We confirm the live Algerian price list and judge spend against collected cash, never placed orders."
  },
  {
    "q": "Can a business scale here?",
    "a": "To a point. A phone shop, electronics trader, car lot or furniture seller can build real enquiry and COD volume, but confirmation calls, refusals, courier coverage and cash collection cap scale, and current business rules must be verified. It is not frictionless catalogue eCommerce."
  },
  {
    "q": "What scams and risks should we expect?",
    "a": "Fake transfer proof, orders placed with no intent to pay, address games, counterfeit electronics, and buyers who vanish at delivery. Confirm by phone, record serials, use couriers you booked, meet publicly for valuables, and never release high-value goods against a screenshot."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Algeria",
    "label": "Wilaya by wilaya"
  },
  {
    "icon": "fa-solid fa-money-bill-wave",
    "value": "COD",
    "label": "Cash is the culture"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "FR · AR",
    "label": "Dialect on the phone"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Local delivery",
    "label": "Refusals managed"
  }
];

const heroChecks = [
  "Cash-on-delivery economics counted properly — confirmation calls, courier fees, refusals and collected cash, not placed orders",
  "French and Arabic listings with Algerian dialect terms, wilaya by wilaya, and phones answered",
  "Import, payment and business rules verified before stock is committed, with no escrow assumed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Orders counted as sales",
    "body": "COD refusals discovered at month end."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Import position unclear",
    "body": "Grey stock, warranty and legal risk in every advert."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "One language only",
    "body": "Arabic and dialect buyers never finding you."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "All wilayas promised",
    "body": "Delivery cost and delay destroying margin."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "No confirmation calls",
    "body": "Parcels travelling to people who never meant to pay."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Escrow assumed",
    "body": "Goods released as if money were held safely."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Catalogue photographs",
    "body": "The real phone, car or sofa never shown."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Calls missed",
    "body": "Buyers ringing the next trader instead."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Counterfeit risk ignored",
    "body": "Electronics disputes and a ruined reputation."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Condition polished",
    "body": "Faults argued at the door, cash withheld."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Business rules untested",
    "body": "Shop volume before current terms are checked."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Visibility bought blind",
    "body": "Spend tied to views, not collected dinars."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Ouedkniss Account & Shop Rules",
    "href": "/ecommerce-management/",
    "body": "Current Algerian seller, shop and category rules verified first."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listings, Condition & Sourcing",
    "body": "Documented stock, real condition, French and Arabic copy."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Ouedkniss Search & Wilaya Discovery",
    "href": "/ecommerce-seo/",
    "body": "Algiers, Oran, Constantine — model and dialect terms."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "COD Pricing & Visibility",
    "href": "/ecommerce-ppc/",
    "body": "Dinar pricing after courier, refusals and collection."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Demand Timing",
    "body": "Ramadan, Eid, rentrée, summer and wedding months."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Listing Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "The actual item, faults and serials, phone-legible."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Confirmation & Delivery Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Calls that turn orders into collected cash."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Collected-cash reporting and honest scale planning."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand by wilaya and category",
      "Current fees, shop options and rules",
      "Import and sourcing position checked"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Make, model, warranty and condition",
      "French copy, Arabic and dialect terms",
      "Wilaya, delivery and COD terms stated",
      "Faults photographed plainly"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Account Structure",
    "items": [
      "Categories clean, no duplicate sprawl",
      "Stock where the advert says it is",
      "Serviceable wilayas decided honestly",
      "Sold items removed promptly"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Collected cash by category and wilaya",
      "Refusal rates traced to causes",
      "Slow stock repriced before promotion",
      "Courier performance reviewed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Documented stock in Algeria, dinar pricing",
    "Condition and serials checked",
    "Delivery areas and fees agreed"
  ],
  [
    "Confirmation call before dispatch",
    "Courier booked by you, COD tracked",
    "Public meetups for valuables"
  ],
  [
    "Collected cash reconciled, not orders",
    "Refusals and returns reported weekly",
    "Scams and counterfeit risk escalated"
  ]
];

const organicLists: string[][] = [
  [
    "Exact model and wilaya terms",
    "French, Arabic and dialect variants",
    "Filters and warranty completed"
  ],
  [
    "Price against the same wilaya",
    "Honest adverts, not duplicates",
    "Photos that earn the call"
  ],
  [
    "Traders tracked category by category",
    "Seasonal demand watched",
    "No bait prices or phantom imports"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility only where COD maths works",
    "Price and confirmation fixed first",
    "Shop options checked against current terms"
  ],
  [
    "Ramadan, Eid and rentrée with real stock",
    "High-value items featured selectively",
    "Wilayas kept to courier coverage"
  ],
  [
    "Courier, refusals and collection in the model",
    "Budget honest against scale limits",
    "Measured on collected cash"
  ]
];

const healthLists: string[][] = [
  [
    "Refusals, disputes and no-shows monitored",
    "Counterfeit suspicion quarantined",
    "Condition claims logged"
  ],
  [
    "No release against screenshots",
    "Confirmation calls and serial records",
    "Scam patterns briefed to staff"
  ],
  [
    "Tax, import and invoicing kept correct",
    "Policy changes reviewed as they land",
    "An exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing glass counters of phones and electronics in a store",
    "title": "Phones & electronics"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "A silver vintage car parked in a warehouse lined with shelving",
    "title": "Vehicles"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "A styled living room with a beige sofa, armchairs and framed artwork",
    "title": "Furniture"
  },
  {
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Rails of colourful clothing in a bright fashion store",
    "title": "Clothing"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing parcels at a desk with a laptop and boxes",
    "title": "Shop dispatch"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing parcels to a customer at her front door",
    "title": "COD delivery"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "A smartphone and paper shopping bag on a teal background",
    "title": "Phone-first buyers"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Hands packing a parcel beside a laptop and checklist",
    "title": "Packing"
  }
];

const creativeLists: string[][] = [
  [
    "Actual item, front, back and close up",
    "Faults and warranty labels shown",
    "Serials and sizes legible",
    "No imported catalogue fantasy"
  ],
  [
    "Mileage and papers for vehicles",
    "Screen, battery and ports for phones",
    "Scale in a real room",
    "Colour truthful on a phone"
  ]
];

const journeyLabels = [
  "Wilaya search",
  "Confirmation call",
  "Courier or meetup",
  "Cash collected"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Dinar price after COD costs",
      "Delivery fee stated up front",
      "Wilayas served honestly"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Condition and warranty plain",
      "Real model, real stock",
      "Copy in buyers' languages"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Confirmation before dispatch",
      "No screenshot payments",
      "Documented sourcing"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Courier tracked to cash",
      "Refusals analysed weekly",
      "Buyers who order again"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Source & check",
  "List by wilaya",
  "Season peak",
  "Offers & clearance",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Algerian Calendar",
    "items": [
      "Ramadan and Eid, rentrée, summer, weddings",
      "Stock documented before demand",
      "Call cover for confirmation peaks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "COD Mechanics",
    "items": [
      "Floors after courier and refusals",
      "Delivery fees decided in advance",
      "Promotion only where cash repays it"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Traffic",
    "items": [
      "Wilaya relevance first",
      "Real photographs leading",
      "No phantom or grey stock"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Collected cash, not orders",
      "Refusal rate by wilaya",
      "Learnings into sourcing"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Rules, sourcing, COD refusals and collected cash. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Wilaya demand and courier economics on live adverts."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Seasons, serviceable wilayas and channel mix decided."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Confirmation calls, photos and language fixed first."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Selective visibility where COD maths works."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Refusals and cash weekly; new wilayas only where proven."
  }
];

const fitRows = [
  {
    "goal": "Cut COD refusals",
    "fit": "Confirmation calls and honest delivery areas."
  },
  {
    "goal": "Sell electronics credibly",
    "fit": "Warranty, serials and documented stock."
  },
  {
    "goal": "Reach beyond Algiers",
    "fit": "Wilayas added only where couriers perform."
  },
  {
    "goal": "Move cars and furniture",
    "fit": "Condition and papers up front."
  },
  {
    "goal": "Serve Arabic-speaking buyers",
    "fit": "Terms and calls in their language."
  },
  {
    "goal": "Avoid grey-market risk",
    "fit": "Sourcing checked before adverts."
  },
  {
    "goal": "Build a shop presence",
    "fit": "Within current rules, without duplicate sprawl."
  },
  {
    "goal": "Know the ceiling",
    "fit": "Classifieds and COD, not frictionless eCommerce."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Algeria-First Thinking",
    "body": "COD, wilayas and restrictions run as realities, not footnotes."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "Collected cash promised as the measure, volume never."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Language Discipline",
    "body": "French, Arabic and dialect as conversion."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Cash",
    "body": "Refusals and scams monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Ramadan and rentrée planned early."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Cash per wilaya, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Orders separated from money received."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Classifieds, social and direct, each in its place."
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
    "name": "Electronics trader, Algiers",
    "sub": "Ouedkniss — electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones, a smartphone and a smartwatch beside a closed laptop",
    "gallery": "Cash collected",
    "challenge": "Strong orders, refusals quietly eating the month.",
    "services": "Confirmation calls, wilaya rules, serial records.",
    "strategy": "Warranty stated, delivery fees first, couriers tracked.",
    "result": "Fewer refusals and cleaner cash.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Refusals"
      },
      {
        "value": "Cleaner",
        "label": "Cash"
      },
      {
        "value": "Firmer",
        "label": "Prices"
      }
    ]
  },
  {
    "name": "Furniture seller, Oran",
    "sub": "Ouedkniss — furniture",
    "img": "/images/fur-merchandising.webp",
    "alt": "A bright living room with sculptural white sofas and armchairs",
    "gallery": "Local first",
    "challenge": "National promises, delivery losses on distant wilayas.",
    "services": "Serviceable-area and photography rebuild.",
    "strategy": "Real rooms, dimensions, local delivery focus.",
    "result": "Better margin on fewer, nearer sales.",
    "metrics": [
      {
        "value": "Better",
        "label": "Margin"
      },
      {
        "value": "Fewer",
        "label": "Losses"
      },
      {
        "value": "Calmer",
        "label": "Delivery"
      }
    ]
  },
  {
    "name": "Phone shop, Constantine",
    "sub": "Ouedkniss — phones",
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse, stylus and earbuds laid out on a desk",
    "gallery": "Documented stock",
    "challenge": "Grey-market questions and warranty disputes.",
    "services": "Sourcing check and listing standard.",
    "strategy": "Documented devices, serials, COD confirmation.",
    "result": "Trust that survives the doorstep.",
    "metrics": [
      {
        "value": "More",
        "label": "Trust"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Steadier",
        "label": "Sales"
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
    <div className="oud-card-head">
      <span className="oud-tile oud-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="oud-list-card">
      <div className="oud-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function OuedknissSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero oud-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Ouedkniss Seller Management</Pill>
              <h1>Ouedkniss Seller Management for Classifieds in Algeria</h1>
              <p className="lead">Ouedkniss is where Algeria trades: cars, phones, electronics, furniture and property across the wilayas, in French, Arabic and dialect, with cash on delivery as the national habit. That sentence contains the whole operating model. An order is not a sale until a courier collects the dinars; import and payment restrictions shape what stock can honestly be sold; and delivery beyond Algiers, Oran or Constantine must be earned wilaya by wilaya. Run with confirmation calls, documented stock and refusal discipline, it builds real local volume. Run on placed orders and catalogue fantasies, it leaks cash quietly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row oud-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ouedkniss audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="oud-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-commerce-market.webp"
                  alt="Bowls of colourful spices and goods at a covered market stall"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="oud-hero-stats">
                {heroStats.map((s) => (
                  <div className="oud-hero-stat" key={s.label}>
                    <span className="oud-hero-stat-icon">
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
      <section className="section oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Ouedkniss seller challenges we solve</h2>
            <p className="lead">Most losses here are cash-on-delivery, sourcing and distance problems dressed up as marketing ones. Refusals, grey stock and unanswered phones cost more than visibility ever returns.</p>
          </div>
          <div className="oud-prob-grid">
            {problems.map((pr) => (
              <article className="oud-prob-card" key={pr.title}>
                <span className="oud-tile oud-tile-orange oud-tile-lg">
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
      <section className="section section-soft oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Ouedkniss services</h2>
            <p className="lead">Eight services in the order this channel judges you: rules and sourcing, wilaya listings in both languages, then COD pricing, seasons and scale limits.</p>
          </div>
          <div className="oud-services-grid">
            {services.map((sv) => (
              <article className="oud-service-card" key={sv.num}>
                <p className="oud-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="oud-closing">Comparing classifieds? See <Link href="/olx-seller-management/">OLX</Link>, <Link href="/dubizzle-seller-management/">Dubizzle</Link>, <Link href="/leboncoin-seller-management/">Leboncoin</Link> and <Link href="/facebook-marketplace-seller-management/">Facebook Marketplace</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Cash-on-delivery operations in Algeria</h2>
            <p className="lead">Daily operations built around the confirmation call — documented stock, couriers you booked, and reporting on cash collected rather than orders placed.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="oud-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with an import, COD and scam-safety gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listing, condition &amp; wilaya optimization</h2>
            <p className="lead">Model, warranty, wilaya and delivery terms are the listing. An omission becomes a refusal at the door, with the courier fee still due.</p>
          </div>
          <div className="oud-ops-grid">
            {catalogCards.map((c) => (
              <article className="oud-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="oud-closing">On many accounts we review, refusal reasons live in a courier's notebook. Recording them is the cheapest margin you will ever recover.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Ouedkniss search &amp; wilaya discovery</h2>
            <p className="lead">Discovery is wilaya, category and exact model, in three languages at once. Relevance and warranty beat advert volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="oud-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Ouedkniss COD pricing &amp; visibility</h2>
            <p className="lead">Visibility matters less than a dinar price that survives courier fees, refusals and cash collection.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="oud-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, collected-cash economics is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Listing photography &amp; creative</h2>
            <p className="lead">Photographs are the condition and warranty report. Eight asset types below — illustrative pool photography, not platform screenshots.</p>
          </div>
          <div className="oud-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="oud-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="oud-bullets-card">
            <div className="oud-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="oud-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section oud-page oud-navy">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from order to collected cash</h2>
            <p className="lead">Conversion is a confirmed buyer, a courier who arrives, and dinars collected — everything before that is intention.</p>
          </div>
          <div className="oud-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="oud-journey-item">
                <h4 className="oud-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right oud-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="oud-conv-grid">
            {conversionCards.map((c) => (
              <article className="oud-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list oud-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="oud-closing oud-closing-navy">A confirmed order is worth more than five hopeful ones. The phone call is the checkout here.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, scams &amp; seller safety</h2>
            <p className="lead">The monitoring layer. Refusals, counterfeits, fake transfers and sourcing risk matter far more than views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Ramadan, rentrée &amp; wilaya peaks</h2>
            <p className="lead">The calendar runs on Ramadan and Eid, the rentrée, summer and weddings — documented stock ready before demand.</p>
          </div>
          <div className="oud-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="oud-timeline-item">
                <h4 className="oud-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right oud-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="oud-ops-grid">
            {campaignCards.map((c) => (
              <article className="oud-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="oud-closing">Peaks are won on confirmation capacity, not on adverts posted during the rush.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Ouedkniss growth process</h2>
            <p className="lead">Six steps, with sourcing and COD maths deliberately first.</p>
          </div>
          <div className="oud-steps-grid">
            {steps.map((st) => (
              <article className="oud-step-card" key={st.num}>
                <p className="oud-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="oud-closing">New wilayas only help where couriers collect. Proof before expansion.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Ouedkniss services by business goal</h2>
            <p className="lead">Start from the outcome: fewer refusals, credible electronics, or a new wilaya that actually pays.</p>
          </div>
          <div className="oud-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`oud-compare-row${i % 2 === 1 ? " oud-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Ouedkniss</h2>
            <p className="lead">Eight reasons you can check. Ask us which stock we would refuse to list, and why.</p>
          </div>
          <div className="oud-why-grid">
            {whyUs.map((w) => (
              <article className="oud-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Ouedkniss results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for electronics, furniture and phones — directional outcomes only, never guaranteed sales or cash. Full write-ups on the case studies page.</p>
          </div>
          <div className="oud-case-grid">
            {cases.map((c) => (
              <article className="oud-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="oud-case-sub">{c.sub}</p>
                <Image className="oud-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="oud-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="oud-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="oud-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="oud-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="oud-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="oud-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="oud-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row oud-case-btns">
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
      <section className="section oud-page">
        <div className="container">
          <div className="oud-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Ouedkniss FAQs</h2>
            <p className="lead">Eight questions that come up in most Ouedkniss conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section oud-page final-cta-blue oud-cta">
        <div className="container">
          <h2>Sell in Algeria on collected cash, not placed orders</h2>
          <p className="lead">Book an Ouedkniss audit. We will review rules, sourcing, language, wilaya coverage, COD refusals and scam exposure, and tell you what belongs here, what belongs elsewhere, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row oud-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ouedkniss audit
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
