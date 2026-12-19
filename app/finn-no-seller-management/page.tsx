import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "FINN.no Seller Management | Norway Classifieds Agency",
  description: "Sell on FINN.no in Norway: Torget listings in Norwegian, NOK pricing, VOEC and customs planning, Fiks ferdig shipping, scam control and local demand.",
  alternates: { canonical: "https://dazzlecommerce.com/finn-no-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/finn-no-seller-management/",
    siteName: "Dazzle Commerce",
    title: "FINN.no Seller Management | Norway Classifieds Agency",
    description: "Sell on FINN.no in Norway: Torget listings in Norwegian, NOK pricing, VOEC and customs planning, Fiks ferdig shipping, scam control and local demand.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FINN.no Seller Management | Norway Classifieds Agency",
    description: "Sell on FINN.no in Norway: Torget listings in Norwegian, NOK pricing, VOEC and customs planning, Fiks ferdig shipping, scam control and local demand.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on FINN.no?",
    "a": "Create a FINN account, verify your identity, then publish an annonce on Torget or the relevant vertical with photos, condition, price in NOK and location. Businesses use business arrangements and feeds where available. We set up the account, templates and enquiry handling."
  },
  {
    "q": "What does FINN.no charge?",
    "a": "Many private Torget ads are free or cheap, while business listings, vehicles, property and visibility products such as highlights and front-page placement are paid, generally by category and duration. Check current FINN pricing; we budget boosts only where enquiries justify them."
  },
  {
    "q": "Can a foreign business sell on FINN?",
    "a": "In practice you need a credible Norwegian presence, payment route and delivery promise. Norwegian buyers distrust foreign sellers who cannot handle customs or returns, so a local entity, partner or VOEC registration usually comes first."
  },
  {
    "q": "Is Norway covered by EU VAT, OSS or DAC7?",
    "a": "No. Norway is EEA but outside the EU customs and VAT area. Distance sellers generally register for VOEC for low-value goods or Norwegian VAT, and customs duties can apply by product. Take Norwegian tax advice; we coordinate the operational side."
  },
  {
    "q": "What is Fiks ferdig?",
    "a": "FINN's integrated route for Torget deals combining payment and shipping labels for eligible items, which reduces the risk of bank-transfer scams. Where it fits your goods, we use it and say so in the listing."
  },
  {
    "q": "What sells well on FINN?",
    "a": "Used and new furniture, outdoor and ski gear, electronics, bikes, boats, cars, cabins and local services. Commodity new goods competing with Komplett, Elkjøp or Zalando on price alone struggle."
  },
  {
    "q": "How do we stop FINN scams?",
    "a": "Keep communication in FINN messages, refuse email payment links and courier-agent stories, verify Vipps payments in the app, and never ship before cleared funds. We train whoever answers enquiries."
  },
  {
    "q": "Do distance-selling return rights apply?",
    "a": "Business sellers to Norwegian consumers generally face the statutory right of withdrawal and consumer law, unlike private used-goods sales. Returns to an EU warehouse can mean customs paperwork both ways, so a Norwegian returns address matters."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Torget",
    "label": "Norway's classifieds habit"
  },
  {
    "icon": "fa-solid fa-passport",
    "value": "NOK",
    "label": "Krone, not euro"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Outside EU",
    "label": "Customs and VOEC"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Fiks ferdig",
    "label": "Integrated shipping route"
  }
];

const heroChecks = [
  "FINN is where Norway checks first — cars, boats, cabins, jobs and Torget goods — but it is classifieds, not a checkout marketplace, and we plan for messages, meetups and shipping accordingly",
  "Norway sits outside the EU: VOEC VAT, customs, NOK pricing and Posten or Bring delivery are settled before the first annonce, not discovered at the border",
  "Listings written in Norwegian for Oslo, Bergen, Trondheim and Tromsø buyers who search by kommune, condition and price"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Expecting a checkout",
    "body": "Waiting for orders while buyers send messages asking if the item is still available."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Euro prices and English copy",
    "body": "Oslo buyers scroll past listings that look like foreign spam."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Customs left to the buyer",
    "body": "A Posten customs bill turns a bargain into a complaint and a refused parcel."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Stock photos for used goods",
    "body": "Torget buyers want the actual sofa, scratches included, in daylight."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Location set to Oslo, goods in Poland",
    "body": "Meetup requests expose the fiction within an hour."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Vipps and payment confusion",
    "body": "No Norwegian payment route, so serious buyers walk away."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Scam messages answered naively",
    "body": "Fake shipping links and overpayment stories catch untrained staff."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Ski gear listed in April",
    "body": "Norwegian seasons are sharp; timing is most of the marketing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Condition described optimistically",
    "body": "Pent brukt that is not pent brukt destroys ratings and invites disputes."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Bulky goods, no delivery plan",
    "body": "A wardrobe in Drammen needs a van, not a parcel label."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Boosts bought blindly",
    "body": "Paid visibility on listings with bad photos and wrong kommune."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Enquiries answered next day",
    "body": "FINN deals go to whoever replies while the buyer is still in the app."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "FINN Account and Listing Management",
    "body": "Torget and vertical annoncer published, renewed and answered in Norwegian.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Actual-Item Catalogue Work",
    "body": "Condition, measurements, defects and serial details recorded item by item."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Norwegian Search Optimisation",
    "body": "The words buyers type: hytte, el-sykkel, bunad, pent brukt, gis bort.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boosts and Visibility Products",
    "body": "Highlights and placement bought only where enquiry maths supports them.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal and Local Trading",
    "body": "Ski, boat, cabin and student-moving seasons planned by region."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography of the Real Thing",
    "body": "Daylight, defects shown, scale clear — trust shots, not catalogue gloss.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry-to-Sale Conversion",
    "body": "Fast Norwegian replies, Vipps or Fiks ferdig, meetup and shipping scripts.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Norway Entry Planning",
    "body": "VOEC, customs, returns address and whether FINN or a Norwegian store comes first.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Demand Check",
    "items": [
      "What similar items fetched in your fylke",
      "New price at Komplett, Elkjøp or XXL",
      "Season and weather for the category"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "The Annonce",
    "items": [
      "Norwegian title with brand, model and size",
      "Condition stated without optimism",
      "Measurements, age and faults listed",
      "Delivery, pickup and Fiks ferdig options"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Photos",
    "items": [
      "Actual item in daylight",
      "Defects photographed close",
      "Labels, serial plates and receipts",
      "Scale shown for furniture and gear"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Renewal Rhythm",
    "items": [
      "Stale ads rewritten, not just bumped",
      "Price drops timed to weekends",
      "Sold items removed promptly",
      "Enquiry quality reviewed weekly"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Messages answered in Norwegian, fast",
    "Meetups and pickups scheduled safely",
    "Posten, Bring or Helthjem labels arranged"
  ],
  [
    "Vipps payments verified in the app",
    "Scam patterns flagged to the team",
    "Returns and withdrawal requests handled"
  ],
  [
    "VOEC and customs documents kept straight",
    "Listing renewals and boosts tracked",
    "Weekly enquiry and sale summary"
  ]
];

const organicLists: string[][] = [
  [
    "Norwegian keywords, including misspellings buyers use",
    "Kommune and neighbourhood set correctly",
    "Category and filters completed fully"
  ],
  [
    "Price in NOK, rounded the Norwegian way",
    "First photo chosen for the Torget grid",
    "Condition words matched to reality"
  ],
  [
    "Weekend and evening publication timing",
    "Seasonal terms: påske, 17. mai, studiestart",
    "Comparable ads watched daily"
  ]
];

const paidLists: string[][] = [
  [
    "Highlight and front-page products tested",
    "Boosts reserved for high-value items",
    "Business packages compared with pay-per-ad"
  ],
  [
    "Boat and cabin season visibility",
    "Student furniture before studiestart",
    "Ski gear before winterferie"
  ],
  [
    "Cost per genuine enquiry measured",
    "No boosts on badly photographed stock",
    "Budget moved to regions that respond"
  ]
];

const healthLists: string[][] = [
  [
    "Enquiry response time",
    "Scam attempts and blocked accounts",
    "Refused parcels and customs issues"
  ],
  [
    "Ratings and buyer feedback",
    "Stale listings and price age",
    "Sold-but-still-live ads removed"
  ],
  [
    "VOEC filings and VAT records",
    "Returns and withdrawal cases",
    "A plain weekly exception list"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "A beige sofa and brown chairs in a dark living room with framed art",
    "title": "The actual sofa"
  },
  {
    "img": "/images/uk-ind-auto.webp",
    "alt": "A mechanic in a cap inspecting a car engine",
    "title": "Ski gear before winter"
  },
  {
    "img": "/images/sft-hero.webp",
    "alt": "People exercising with green resistance bands in a dark gym",
    "title": "Boat and cabin season"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A phone, mouse, stylus and keyboard on a desk",
    "title": "E-bike with battery report"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Colourful clothing rails beneath a mezzanine staircase",
    "title": "Student furniture"
  },
  {
    "img": "/images/can-journey-delivery.webp",
    "alt": "A courier holding two parcels beside a delivery van",
    "title": "Bunad and 17. mai"
  },
  {
    "img": "/images/uk-ind-sports.webp",
    "alt": "A fitness class raising resistance bands overhead",
    "title": "Defects shown honestly"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Diagonally arranged fabric swatches in bright colours",
    "title": "Pickup in the kommune"
  }
];

const creativeLists: string[][] = [
  [
    "Daylight photographs of the real item",
    "Scratches and wear in close-up",
    "Receipts, labels and serial numbers",
    "Room context for furniture scale"
  ],
  [
    "Battery and service reports for e-bikes",
    "Winter gear shown in snow, not studio",
    "Measurement graphics in centimetres",
    "No stock photos pretending to be yours"
  ]
];

const journeyLabels = [
  "Search Torget",
  "Message seller",
  "Agree price",
  "Vipps or meetup"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Trust",
    "items": [
      "Verified account and real location",
      "Defects admitted before buyers ask",
      "Fiks ferdig offered where eligible"
    ]
  },
  {
    "title": "Speed",
    "items": [
      "Replies while the buyer is in the app",
      "Pickup times proposed, not negotiated endlessly",
      "Shipping price stated up front"
    ]
  },
  {
    "title": "Price",
    "items": [
      "NOK anchored against new retail",
      "Room for the expected haggle",
      "Weekend price drops on stale ads"
    ]
  },
  {
    "title": "Safety",
    "items": [
      "Public meetups for valuables",
      "Cleared Vipps before handover",
      "No email payment links, ever"
    ]
  }
];

const campaignTimeline = [
  "Season check",
  "Photos",
  "Publish",
  "Weekend peak",
  "Price review",
  "Sold and removed"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Winter Norway",
    "items": [
      "Ski, snowboards and studded tyres early",
      "Vinterferie and påske cabin demand",
      "Dark-season home and lighting"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Spring and 17. Mai",
    "items": [
      "Bunad, flags and garden furniture",
      "Boats launched and sold",
      "Bikes and e-bikes serviced and listed"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Studiestart",
    "items": [
      "Beds, desks and sofas in student towns",
      "Trondheim, Bergen and Oslo timing",
      "Delivery help as the clincher"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Cabin and Coast",
    "items": [
      "Hytte equipment before summer",
      "Boating gear by fjord and town",
      "Autumn clear-outs priced to move"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Reality check",
    "body": "Classifieds or commerce? We test whether FINN, a Norwegian store, or both fit your goods."
  },
  {
    "num": "02",
    "title": "Border planning",
    "body": "VOEC or VAT, customs, NOK pricing, payment and a returns address settled first."
  },
  {
    "num": "03",
    "title": "Account and templates",
    "body": "Verified presence, Norwegian listing templates and scam rules for the team."
  },
  {
    "num": "04",
    "title": "First annoncer",
    "body": "Real photos, honest condition, correct kommune, Fiks ferdig where it applies."
  },
  {
    "num": "05",
    "title": "Enquiry discipline",
    "body": "Fast replies, meetup and shipping routines, boosts judged on enquiries."
  },
  {
    "num": "06",
    "title": "Widen by region",
    "body": "Oslo proof extended to Bergen, Trondheim, Stavanger and the north where delivery allows."
  }
];

const fitRows = [
  {
    "goal": "Test Norway cheaply",
    "fit": "Torget demand read before a Norwegian webshop is built."
  },
  {
    "goal": "Sell used or ex-display stock",
    "fit": "Actual-item listings with condition buyers trust."
  },
  {
    "goal": "Move outdoor and ski gear",
    "fit": "Seasonal timing from vinterferie to påske."
  },
  {
    "goal": "Reach cabin and boat owners",
    "fit": "Hytte and coastal categories by region."
  },
  {
    "goal": "Clear student-town furniture",
    "fit": "Studiestart listings with delivery help."
  },
  {
    "goal": "Stop scam losses",
    "fit": "Message discipline, Vipps checks, Fiks ferdig."
  },
  {
    "goal": "Handle the border",
    "fit": "VOEC, customs and returns planned properly."
  },
  {
    "goal": "Sell vehicles or equipment",
    "fit": "Vertical listings with service history and finance questions answered."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Classifieds, Not Checkout Thinking",
    "body": "Messages, meetups and haggling are the funnel; we staff for it."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Norwegian, Properly",
    "body": "Pent brukt, hentes i, gis bort — the language of Torget, not translated English."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Border Competence",
    "body": "VOEC, customs and Posten realities planned before launch."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Scam Pattern Library",
    "body": "Courier agents and fake Vipps links recognised on sight."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Norway",
    "body": "Ski, påske, 17. mai, studiestart and hytte summer in the calendar."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Honest Condition",
    "body": "Defects photographed, because Norwegian buyers will find them anyway."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Regional Sense",
    "body": "Tromsø delivery is not Oslo delivery with a longer label."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Boost Discipline",
    "body": "Paid visibility only where enquiries repay it."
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
    "name": "Illustrative: Ex-display sofas in Bergen",
    "sub": "FINN scenario — Torget furniture",
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper in a blue jacket at a glass camera counter in an electronics store",
    "gallery": "Actual-item photography",
    "challenge": "A hypothetical furniture outlet uses catalogue photos and buyers assume a scam.",
    "services": "Photography, Norwegian ads, delivery offer.",
    "strategy": "Photograph each sofa with defects, price in NOK, offer local delivery.",
    "result": "Illustrative outcome: credible listings and faster enquiries; no client result claimed.",
    "metrics": [
      {
        "value": "Real",
        "label": "Photos"
      },
      {
        "value": "Local",
        "label": "Delivery"
      },
      {
        "value": "Honest",
        "label": "Condition"
      }
    ]
  },
  {
    "name": "Illustrative: Ski gear before vinterferie",
    "sub": "FINN scenario — winter sports",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women looking at a phone and bank card at a cafe table",
    "gallery": "Seasonal listing plan",
    "challenge": "An imagined retailer lists skis in April at February prices.",
    "services": "Calendar, pricing, boosts.",
    "strategy": "List serviced gear in autumn, boost only high-value sets, drop prices after påske.",
    "result": "Illustrative outcome: stock meets the season instead of storage.",
    "metrics": [
      {
        "value": "Timed",
        "label": "Season"
      },
      {
        "value": "Serviced",
        "label": "Gear"
      },
      {
        "value": "Measured",
        "label": "Boosts"
      }
    ]
  },
  {
    "name": "Illustrative: EU seller, Norwegian border",
    "sub": "FINN scenario — VOEC entry",
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers on wooden shelving beside a table",
    "gallery": "Customs-first launch",
    "challenge": "A sample EU brand ships to Norway and buyers refuse parcels with customs bills.",
    "services": "VOEC coordination, NOK pricing, returns.",
    "strategy": "Register properly, show landed prices, add a Norwegian returns route.",
    "result": "Illustrative outcome: buyers pay the price they saw, which is the whole point.",
    "metrics": [
      {
        "value": "Landed",
        "label": "Prices"
      },
      {
        "value": "VOEC",
        "label": "Sorted"
      },
      {
        "value": "Fewer",
        "label": "Refusals"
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
    <div className="fin-card-head">
      <span className="fin-tile fin-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fin-list-card">
      <div className="fin-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FinnNoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fin-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">FINN.no Seller Management</Pill>
              <h1>FINN.no Seller Management for Selling in Norway, Border Included</h1>
              <p className="lead">FINN.no is Norway's default noticeboard: Torget for goods, plus cars, boats, cabins, jobs and property. It is classifieds in NOK, outside the EU, run on messages, Vipps and trust. We manage listings, enquiries and the customs reality for businesses selling to Norwegian buyers.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fin-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a FINN audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fin-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-home.webp"
                  alt="A grey sofa and dark shelving beside windows overlooking a garden"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fin-hero-stats">
                {heroStats.map((s) => (
                  <div className="fin-hero-stat" key={s.label}>
                    <span className="fin-hero-stat-icon">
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
      <section className="section fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why foreign sellers fail on FINN</h2>
            <p className="lead">English copy, euro prices, stock photos and a customs surprise will sink a FINN seller faster than any competitor.</p>
          </div>
          <div className="fin-prob-grid">
            {problems.map((pr) => (
              <article className="fin-prob-card" key={pr.title}>
                <span className="fin-tile fin-tile-orange fin-tile-lg">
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
      <section className="section section-soft fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>FINN services for Torget and the verticals</h2>
            <p className="lead">Account, annoncer, Norwegian search, boosts, seasons and scam control — classifieds work, done as classifieds.</p>
          </div>
          <div className="fin-services-grid">
            {services.map((sv) => (
              <article className="fin-service-card" key={sv.num}>
                <p className="fin-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="fin-closing">Comparing Norway with other Nordic routes? See <Link href="/platforms/">all platforms we manage</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Messages, meetups and Posten parcels</h2>
            <p className="lead">Fast replies, safe meetups, Bring and Posten labels, and payments verified before anything leaves.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fin-closing">Enquiry discipline comes from our <Link href="/ecommerce-management/">eCommerce management</Link> practice.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Annoncer that Norwegian buyers trust</h2>
            <p className="lead">Brand, model, condition, defects, kommune. A Torget ad is a trust document with photos.</p>
          </div>
          <div className="fin-ops-grid">
            {catalogCards.map((c) => (
              <article className="fin-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fin-closing">One honest photograph of a scratch is worth a paragraph of reassurance.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Being found on Torget in Norwegian</h2>
            <p className="lead">Buyers search el-sykkel and pent brukt, filter by place, and judge the first photo in a second.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fin-closing">Norwegian keyword work follows our <Link href="/ecommerce-seo/">eCommerce SEO</Link> method.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Boosts worth buying, and boosts that are not</h2>
            <p className="lead">Highlights and placement can pay on boats and e-bikes; on a badly lit sofa they cannot.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fin-closing">Boost budgets are judged as we describe on <Link href="/ecommerce-ppc/">PPC and paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photograph the actual item</h2>
            <p className="lead">Daylight, scratches and all. Norwegian buyers reward honesty with enquiries.</p>
          </div>
          <div className="fin-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fin-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fin-bullets-card">
            <div className="fin-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fin-closing">Photo guidance and portfolio: <Link href="/ecommerce-creative-content/">creative and content</Link>.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fin-page fin-navy">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From first message to cleared Vipps</h2>
            <p className="lead">There is no checkout to optimise. Response speed, price anchoring and payment safety close the deal.</p>
          </div>
          <div className="fin-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fin-journey-item">
                <h4 className="fin-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fin-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fin-conv-grid">
            {conversionCards.map((c) => (
              <article className="fin-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fin-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fin-closing fin-closing-navy">The fastest credible reply usually wins the FINN deal, not the lowest price.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Scams, ratings and stale ads</h2>
            <p className="lead">Response times, scam attempts, stale ads and customs refusals watched weekly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Ski season to studiestart</h2>
            <p className="lead">Vinterferie, påske, 17. mai, hytte summer and studiestart move Norwegian demand.</p>
          </div>
          <div className="fin-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fin-timeline-item">
                <h4 className="fin-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fin-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fin-ops-grid">
            {campaignCards.map((c) => (
              <article className="fin-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fin-closing">Skis listed in October are marketing; skis listed in April are storage.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Entering Norway in the right order</h2>
            <p className="lead">Border and payment first, listings second, regions added where delivery still works.</p>
          </div>
          <div className="fin-steps-grid">
            {steps.map((st) => (
              <article className="fin-step-card" key={st.num}>
                <p className="fin-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="fin-closing">Norway rewards preparation and punishes improvisation at the border.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>What FINN is genuinely good for</h2>
            <p className="lead">Testing Norway, clearing used stock or reaching cabin owners — pick the real job.</p>
          </div>
          <div className="fin-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`fin-compare-row${i % 2 === 1 ? " fin-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why sellers use us for Norway</h2>
            <p className="lead">Norwegian language, VOEC competence and a scam pattern library.</p>
          </div>
          <div className="fin-why-grid">
            {whyUs.map((w) => (
              <article className="fin-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative FINN scenarios</h2>
            <p className="lead">Worked examples of typical FINN situations. Illustrative scenarios, not named client results.</p>
          </div>
          <div className="fin-case-grid">
            {cases.map((c) => (
              <article className="fin-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="fin-case-sub">{c.sub}</p>
                <Image className="fin-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="fin-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fin-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fin-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fin-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fin-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fin-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fin-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fin-case-btns">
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
      <section className="section fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>FINN.no seller FAQs</h2>
            <p className="lead">VOEC, Fiks ferdig, fees and scams answered. General questions on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fin-page final-cta-blue fin-cta">
        <div className="container">
          <h2>Planning Norway? Start with the border</h2>
          <p className="lead">Tell us what you sell and where it ships from. We will map the Norwegian border, payment and listing plan before you publish a single annonce.</p>
          <div className="btn-row fin-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a FINN audit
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
