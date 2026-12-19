import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Subito Seller Management | Italian Classifieds Agency",
  description: "Subito seller management in Italy: Italian classifieds listings, local and shipped sales, professional sellers, scam prevention, VAT, GPSR and honest condition.",
  alternates: { canonical: "https://dazzlecommerce.com/subito-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/subito-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Subito Seller Management | Italian Classifieds Agency",
    description: "Subito seller management in Italy: Italian classifieds listings, local and shipped sales, professional sellers, scam prevention, VAT, GPSR and honest condition.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Subito Seller Management | Italian Classifieds Agency",
    description: "Subito seller management in Italy: Italian classifieds listings, local and shipped sales, professional sellers, scam prevention, VAT, GPSR and honest condition.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Subito a marketplace like Amazon?",
    "a": "No. Subito is Italian classifieds at heart: people and businesses advertise, message and often meet locally, with shipping and payment options on some listings. Do not assume escrow, guaranteed payment or Amazon-style buyer protection on every transaction — check what the specific listing and current rules actually offer."
  },
  {
    "q": "Can businesses sell on Subito?",
    "a": "Professional and business routes exist for many categories, with their own terms, visibility products and obligations. We verify the current professional route for your category before building volume listings."
  },
  {
    "q": "How do we avoid scams?",
    "a": "Keep communication and payment inside official flows where they exist, never follow links sent in chat to 'receive' money, never ship before verified payment, and treat overpayment, couriers sent by buyers and off-platform pressure as red flags. Train whoever answers messages."
  },
  {
    "q": "Do listings need to be in Italian?",
    "a": "Yes. Italian titles, condition notes, measurements and fast Italian replies decide whether a classifieds listing lives or sits. English listings read as distant — or worse, suspicious."
  },
  {
    "q": "How do fees generally work?",
    "a": "Basic classifieds, professional subscriptions, visibility boosts and shipping or payment costs vary by category and route. We model cost per kept sale in EUR rather than quoting a rate card that may change."
  },
  {
    "q": "What about VAT and consumer law for professionals?",
    "a": "Business sellers carry VAT, invoicing, withdrawal and guarantee duties that private sellers do not, plus GPSR and EPR where products require them. Used goods have their own VAT margin considerations; take Italian tax advice."
  },
  {
    "q": "Should we offer shipping or local pickup?",
    "a": "Both, where the item allows. Furniture, vehicles and bulky goods are local by nature; electronics and parts travel. State who pays, how it is packed and what happens on damage, in the listing."
  },
  {
    "q": "Can you run Subito beside eBay and our store?",
    "a": "Yes, with one stock truth. A unique used item sold twice is the classic classifieds failure, so delisting discipline matters more than listing speed."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bullhorn",
    "value": "Classifieds",
    "label": "Advertise, message, meet"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local first",
    "label": "City and distance decide"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Italian",
    "label": "Listings and fast replies"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "No assumptions",
    "label": "Escrow is not guaranteed"
  }
];

const heroChecks = [
  "Classifieds honesty: Subito is C2C and professional classifieds, so payment protection and escrow must never be assumed — we build scam-safe processes around official flows",
  "Italian listings with exact condition, measurements, defects photographed and local pickup or shipping terms stated before the first message",
  "Professional-route, VAT, guarantee, GPSR and category rules verified per range; unique stock delisted everywhere the moment it sells"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Treating it like Amazon",
    "body": "Escrow and buyer protection assumed where none was promised."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Scam links in chat",
    "body": "Staff clicking 'payment' links sent by supposed buyers."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Condition described as 'good'",
    "body": "Scratches, battery health and defects discovered at handover."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "English listings in Italy",
    "body": "Distant copy that shoppers skip or distrust."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Unique items sold twice",
    "body": "The same sofa live on three channels after it left."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Slow replies",
    "body": "Classifieds buyers message five sellers and buy from the first."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Price with no room or reason",
    "body": "No market check, then offence at every offer."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Bulky goods, vague logistics",
    "body": "Furniture with no dimensions, floor or lift information."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Stock photos for used goods",
    "body": "The actual item, with its actual wear, never shown."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Vehicles without paperwork",
    "body": "Ownership, mileage and service history left to chat."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Professionals acting private",
    "body": "VAT, withdrawal and guarantee duties ignored."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Boosts bought blindly",
    "body": "Visibility spend on listings with bad photos and prices."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Subito Account & Professional Management",
    "body": "Route verification, category rules, listing rhythm and message discipline.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Inventory Management",
    "body": "Condition, measurements, defects and one stock truth for unique items."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Subito SEO & Discovery",
    "body": "Italian search by item, brand, city and the words buyers type.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Visibility & Promotion",
    "body": "Boosts and professional visibility where worthwhile, measured per kept sale.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Management",
    "body": "Moving season, students, summer, Christmas and local demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "The actual item, its defects, scale and details, in honest light.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Enquiry Optimization",
    "body": "Price, trust and reply speed that turn views into handovers.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Italian Expansion",
    "body": "Cost per sale by category, plus eBay, marketplaces and your store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Italian keyword and sold-price research by item and city",
      "Local competition and distance analysis",
      "Rules mapping: professional duties, VAT, GPSR, EPR and restricted goods"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with item, brand, model and size buyers search",
      "Condition, defects, age, measurements and what is included",
      "Pickup, shipping, payment and return terms stated plainly",
      "Italian copy that sounds like a person, not a feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Unique items as unique listings, never merged",
      "Categories and locations set where buyers actually look",
      "Parts and accessories tied to exact models",
      "Sold items delisted immediately, everywhere"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, messages and sales tracked by listing",
      "Price drops timed on evidence, not impatience",
      "Photos and titles refreshed on stale listings",
      "Scam attempts logged and staff retrained"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — professional route and category compliance",
    "Listing, price and stock-truth maintenance",
    "Local competitor and sold-price monitoring"
  ],
  [
    "Italian message handling with fast, scam-safe replies",
    "Pickup, shipping and handover coordination",
    "Returns and disputes handled under professional duties"
  ],
  [
    "Visibility and seasonal maintenance",
    "Reporting on cost per kept sale in EUR",
    "Optimization queued by stale stock and risk"
  ]
];

const organicLists: string[][] = [
  [
    "Italian terms for items, brands and neighbourhoods",
    "Model, size and condition up front in titles",
    "Category and location accuracy, which classifieds filters depend on"
  ],
  [
    "First photo treated as the shop window",
    "Freshness and relisting discipline within the rules",
    "Seller profile and reviews kept credible"
  ],
  [
    "Price against local sold evidence",
    "Seasonal listings ahead of students and summer",
    "Competitor tracking by city, not just country"
  ]
];

const paidLists: string[][] = [
  [
    "Boosts only on listings already priced and photographed well",
    "Professional visibility tested by category",
    "Local targeting before national spend"
  ],
  [
    "Timing around moving, student and holiday demand",
    "Creative that shows the actual item",
    "Clearance separated from everyday stock"
  ],
  [
    "Spend modelled against margin and scam or return losses",
    "Budget split across Subito, eBay and your store",
    "Promotion measured on kept sales, not views"
  ]
];

const healthLists: string[][] = [
  [
    "Messages, scam attempts and dispute monitoring",
    "Listing status — restricted goods or rule flags",
    "Reply speed and handover performance"
  ],
  [
    "Returns and damage claims with cause analysis",
    "Unique-stock accuracy across channels",
    "Local price monitoring in EUR"
  ],
  [
    "Compliance: VAT, guarantee, GPSR and category rules",
    "Seasonal local-demand awareness",
    "Exception reporting, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-hero.webp",
    "alt": "Grey sofa and bookshelves in a bright living room with garden views",
    "title": "Furniture, local"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "Silver vintage car parked in a warehouse of shelved boxes",
    "title": "Vehicles & classics"
  },
  {
    "img": "/images/aut-hero.webp",
    "alt": "Mechanic working under the open bonnet of a car",
    "title": "Parts & motors"
  },
  {
    "img": "/images/ebay-tile-scale.webp",
    "alt": "Yellow tape measure and metal rulers on a white surface",
    "title": "Measurements matter"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "Sofa, armchairs and a framed painting in a dark living room",
    "title": "Home & antiques"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails and a staircase in a fashion store",
    "title": "Fashion & vintage"
  },
  {
    "img": "/images/uk-ind-auto.webp",
    "alt": "Mechanic in overalls inspecting a car engine",
    "title": "Condition, checked"
  },
  {
    "img": "/images/bri-delivery-promise.webp",
    "alt": "Courier loading boxes into an open van on a street",
    "title": "Pickup & shipping"
  }
];

const creativeLists: string[][] = [
  [
    "The actual item, never a stock photo",
    "Defects photographed close and captioned",
    "Scale and measurement shots for furniture",
    "Serial, label and paperwork detail where lawful"
  ],
  [
    "Daylight, plain backgrounds, no filters",
    "Seasonal and local campaign imagery",
    "Consistent seller presentation",
    "Short working clips for electronics and machines"
  ]
];

const journeyLabels = [
  "Local search",
  "Condition check",
  "Message",
  "Safe handover"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against local sold evidence",
      "Offers handled with a floor agreed in advance",
      "Boosts only where margin allows"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "First photo that earns the tap",
      "Defects and measurements in plain sight",
      "Location and pickup detail exact"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Official payment flows, no chat links",
      "Professional identity and guarantee clear",
      "Paperwork ready for vehicles and high value"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Stock buyers check again",
      "Alerts and repeat local customers",
      "Reputation built on honest condition"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Price check",
  "Listings live",
  "Season",
  "Peak",
  "Clearance"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Italian Classifieds Calendar",
    "items": [
      "Student moves, summer, Christmas, spring clear-outs and local events",
      "Furniture and bikes timed to when cities move",
      "Staffing for messages at peak, not just listings"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Boosts with cost-per-sale limits",
      "Price drops on stale stock by evidence",
      "Local price monitoring during busy weeks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled on proven listings",
      "Italian titles and photos refreshed first",
      "New stock introduced inside seasonal demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Kept sales after fees, shipping and losses",
      "Scam and dispute patterns reviewed",
      "Stock decisions for the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Route, categories, stock truth, pricing and scam exposure. You keep the document."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local sold prices and demand, plus an EUR model with boosts and losses in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Categories, cities and seasons with reply discipline named."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Photos, condition and prices fixed before boosts."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Visibility timed to local demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Messages, scams and stale stock weekly, then more categories."
  }
];

const fitRows = [
  {
    "goal": "Sell used stock in Italy",
    "fit": "Professional route, condition standards and local pricing."
  },
  {
    "goal": "Stop scam losses",
    "fit": "Official-flow processes and staff training."
  },
  {
    "goal": "Move furniture locally",
    "fit": "Dimensions, access and pickup logistics."
  },
  {
    "goal": "Sell vehicles or parts",
    "fit": "Paperwork, mileage and exact fitment."
  },
  {
    "goal": "Clear returns and overstock",
    "fit": "Honest grading and cost-per-sale discipline."
  },
  {
    "goal": "Answer faster",
    "fit": "Italian message handling that wins handovers."
  },
  {
    "goal": "Stay lawful as a business",
    "fit": "VAT, guarantee, GPSR and category rules."
  },
  {
    "goal": "Expand across Italy",
    "fit": "Subito beside eBay and your store, one stock truth."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Classifieds-First Thinking",
    "body": "Local, unique and message-led — not a feed."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Protection",
    "body": "No escrow assumptions, ever."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Discipline",
    "body": "Defects photographed before buyers ask."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Scams, disputes and reply speed weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Student and moving seasons planned early."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sold prices and stale stock drive calls."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Cost per kept sale in EUR."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Classifieds, marketplaces and your store in sync."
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
    "name": "Used furniture dealer",
    "sub": "Subito — local home",
    "img": "/images/fur-merchandising.webp",
    "alt": "White curved sofa and sculptural chairs in a pale room",
    "gallery": "Local listings",
    "challenge": "Beautiful stock with no dimensions, floor or delivery detail.",
    "services": "Italian listings, measurements and pickup logistics.",
    "strategy": "Access, lift and transport stated; defects photographed.",
    "result": "Faster local sales and fewer wasted viewings.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Local sales"
      },
      {
        "value": "Fewer",
        "label": "Wasted viewings"
      },
      {
        "value": "Clearer",
        "label": "Condition"
      }
    ]
  },
  {
    "name": "Auto parts seller",
    "sub": "Subito — motors",
    "img": "/images/ind-ind-auto.webp",
    "alt": "Mechanic leaning over an open car engine in a workshop",
    "gallery": "Fitment clarity",
    "challenge": "Parts listed by supplier code, buyers guessing compatibility.",
    "services": "Fitment data, paperwork and message discipline.",
    "strategy": "Exact models and years, scam-safe payment process.",
    "result": "Fewer wrong parts and no chat-link losses.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Wrong parts"
      },
      {
        "value": "Safer",
        "label": "Payments"
      },
      {
        "value": "Steadier",
        "label": "Enquiries"
      }
    ]
  },
  {
    "name": "Refurbished electronics",
    "sub": "Subito — tech",
    "img": "/images/ebay-tile-promo.webp",
    "alt": "Hand drawing with a stylus on a tablet beside a keyboard",
    "gallery": "Grading honesty",
    "challenge": "Grades nobody could explain and stock photos for used units.",
    "services": "Grading standards, actual-unit photos and guarantee terms.",
    "strategy": "Battery health and defects per unit, professional duties clear.",
    "result": "Better conversion and fewer disputes.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Healthier",
        "label": "Margin"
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
    <div className="sbt-card-head">
      <span className="sbt-tile sbt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sbt-list-card">
      <div className="sbt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SubitoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sbt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Subito Seller Management</Pill>
              <h1>Subito Seller Management for Italian Classifieds, Used &amp; Local Sellers</h1>
              <p className="lead">Subito is where Italy buys and sells locally: furniture, vehicles, electronics, fashion, parts and everything a city moves between homes. It is classifieds first — listings, messages and handovers — not a checkout with guaranteed escrow on every sale. Winning here means honest condition in Italian, local pricing, fast replies and scam-safe payment habits. We run professional and high-volume sellers to that standard.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sbt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Subito audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sbt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ebay-hero.webp"
                  alt="Vintage clothing rails and framed pictures inside a second-hand shop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sbt-hero-stats">
                {heroStats.map((s) => (
                  <div className="sbt-hero-stat" key={s.label}>
                    <span className="sbt-hero-stat-icon">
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
      <section className="section sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Subito seller challenges we solve</h2>
            <p className="lead">Most classifieds losses are trust and process failures: vague condition, slow replies, unique stock sold twice, or a payment link somebody should never have clicked.</p>
          </div>
          <div className="sbt-prob-grid">
            {problems.map((pr) => (
              <article className="sbt-prob-card" key={pr.title}>
                <span className="sbt-tile sbt-tile-orange sbt-tile-lg">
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
      <section className="section section-soft sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Subito services</h2>
            <p className="lead">Eight services in classifieds order: route and rules, honest listings, local discovery, then visibility, messages and safe handovers.</p>
          </div>
          <div className="sbt-services-grid">
            {services.map((sv) => (
              <article className="sbt-service-card" key={sv.num}>
                <p className="sbt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sbt-closing">Also selling on eBay or Italian marketplaces? See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Italian classifieds account management</h2>
            <p className="lead">Daily operations at message speed — Italian replies, stock truth, pickup coordination and a hard line on off-platform payment tricks.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sbt-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to classifieds.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings, condition &amp; inventory optimization</h2>
            <p className="lead">Condition, measurements, defects and location are the listing. In used goods, missing detail does not leak conversion; it creates disputes at the door.</p>
          </div>
          <div className="sbt-ops-grid">
            {catalogCards.map((c) => (
              <article className="sbt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sbt-closing">On many accounts we review, defects are known to staff and absent from listings. Photographing them is the cheapest trust available.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Subito search &amp; organic visibility</h2>
            <p className="lead">Discovery is local: item, city, distance, price and freshness. Category and location accuracy decide whether nearby buyers ever see you.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sbt-closing">Classifieds search and web search differ. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Subito visibility &amp; paid growth</h2>
            <p className="lead">Boosts amplify listings; they cannot rescue bad photos or fantasy prices. We spend only where cost per kept sale survives.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sbt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, measured in EUR here.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; honest creative</h2>
            <p className="lead">The actual item, its wear and its scale — never a stock photo. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="sbt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sbt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sbt-bullets-card">
            <div className="sbt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sbt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sbt-page sbt-navy">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Enquiry &amp; handover optimization</h2>
            <p className="lead">There is no basket to optimise; there is a message thread. Price, trust and reply speed turn views into safe handovers.</p>
          </div>
          <div className="sbt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sbt-journey-item">
                <h4 className="sbt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sbt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sbt-conv-grid">
            {conversionCards.map((c) => (
              <article className="sbt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sbt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sbt-closing sbt-closing-navy">An honest listing answered in minutes out-earns a boosted one answered tomorrow.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, safety &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Scam attempts, disputes, stale stock and reply speed matter far more than view counts.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons &amp; local peaks</h2>
            <p className="lead">Student moves, spring clear-outs, summer, Christmas and city rhythms — staffed for messages, not just listings.</p>
          </div>
          <div className="sbt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sbt-timeline-item">
                <h4 className="sbt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sbt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sbt-ops-grid">
            {campaignCards.map((c) => (
              <article className="sbt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sbt-closing">Moving season is won on stock photographed and priced before the city starts packing.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Subito growth process</h2>
            <p className="lead">Six steps, with rules and scam safety deliberately first. Boosting an unsafe process only loses money faster.</p>
          </div>
          <div className="sbt-steps-grid">
            {steps.map((st) => (
              <article className="sbt-step-card" key={st.num}>
                <p className="sbt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sbt-closing">Visibility before condition and pricing is spend in the wrong order.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Subito services by business goal</h2>
            <p className="lead">Start from the outcome: used stock moved locally, scams stopped, or returns cleared honestly.</p>
          </div>
          <div className="sbt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sbt-compare-row${i % 2 === 1 ? " sbt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Subito</h2>
            <p className="lead">Eight reasons you can check. Ask us what our team does with a payment link in chat — that answer tells you more than a portfolio.</p>
          </div>
          <div className="sbt-why-grid">
            {whyUs.map((w) => (
              <article className="sbt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Subito results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for furniture, parts and refurbished tech in Italy — directional outcomes only, never guaranteed sales or protection. Full write-ups on the case studies page.</p>
          </div>
          <div className="sbt-case-grid">
            {cases.map((c) => (
              <article className="sbt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sbt-case-sub">{c.sub}</p>
                <Image className="sbt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sbt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sbt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sbt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sbt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sbt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sbt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sbt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sbt-case-btns">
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
      <section className="section sbt-page">
        <div className="container">
          <div className="sbt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Subito FAQs</h2>
            <p className="lead">Eight questions that come up in most Subito conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sbt-page final-cta-blue sbt-cta">
        <div className="container">
          <h2>Sell locally in Italy without learning the scams first-hand</h2>
          <p className="lead">Book a Subito audit. We will review route, condition standards, local pricing, message and payment safety and stock truth, and tell you which categories belong here and which two things to fix first.</p>
          <div className="btn-row sbt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Subito audit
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
