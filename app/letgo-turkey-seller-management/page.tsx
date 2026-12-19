import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Letgo Turkey Seller Management | Classifieds & Secondhand",
  description: "Letgo Turkey seller management for local classifieds and secondhand goods: Turkish listings, condition honesty, safe meetups and cargo, scam prevention, C2C limits and commercial rules to verify.",
  alternates: { canonical: "https://dazzlecommerce.com/letgo-turkey-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/letgo-turkey-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Letgo Turkey Seller Management | Classifieds & Secondhand",
    description: "Letgo Turkey seller management for local classifieds and secondhand goods: Turkish listings, condition honesty, safe meetups and cargo, scam prevention, C2C limits and commercial rules to verify.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Letgo Turkey Seller Management | Classifieds & Secondhand",
    description: "Letgo Turkey seller management for local classifieds and secondhand goods: Turkish listings, condition honesty, safe meetups and cargo, scam prevention, C2C limits and commercial rules to verify.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Letgo in Turkey?",
    "a": "A mobile-first classifieds and secondhand app where people list furniture, phones, electronics, clothing, home goods and much else, usually to buyers nearby. Discovery is local, negotiation happens in chat, and handover is often face to face or by cargo arranged between the parties. Current categories, features and rules should be verified in the app before planning around them."
  },
  {
    "q": "Can a business really sell on Letgo Turkey?",
    "a": "Only within limits, and they must be verified first. Classifieds apps are built for person-to-person selling; account types, listing limits, category rules and policies on commercial or repeated identical listings may restrict what a business can do. Tax, invoicing and consumer-law duties do not disappear because the listing looks informal. We check the current rules before building any volume on it."
  },
  {
    "q": "What is the realistic scale?",
    "a": "Modest and local. Every item needs its own photographs, condition description, chat, negotiation and handover, and buyers are concentrated by city and district. It can suit secondhand dealers, refurbishers, furniture and outlet or returns stock in a defined area. It will not replace Trendyol, Hepsiburada or your own store, and we budget it accordingly."
  },
  {
    "q": "Meetup or cargo — which is safer?",
    "a": "For bulky and valuable items, a daylight public meetup where the buyer inspects and payment is confirmed is usually cleanest. Cargo widens the audience but adds damage, refusal and payment risk. Whichever route, agree who pays, photograph the item and packaging, and never dispatch on the strength of a payment screenshot or a link sent in chat."
  },
  {
    "q": "What scams should sellers expect?",
    "a": "The standard classifieds set: fake cargo or payment pages that harvest card details, overpayment stories, forged transfer receipts, couriers who supposedly need a code, and pressure to move off the app and hurry. Genuine buyers rarely need your card number, SMS code or a fee paid in advance. We brief whoever runs the account and keep a written refusal script."
  },
  {
    "q": "How do fees generally work?",
    "a": "Basic classifieds listing is often free or low-cost, with paid visibility, bumping or category charges under current terms that change over time. The real costs are usually labour per item, transport, cargo, failed meetups and price negotiation. We model net per item including time, because free listings that consume an afternoon are not free."
  },
  {
    "q": "How honest must condition be?",
    "a": "Completely. Scratches, battery health, repairs, missing parts, stains, smells, faults and anything untested belong in the photographs and the Turkish text. A buyer who travels across Istanbul and finds a hidden defect does not negotiate politely — they leave, report, and tell the next buyer."
  },
  {
    "q": "What sells best locally?",
    "a": "Useful things at a clear saving: furniture that fits real flats, phones and electronics with honest specifications, baby and home goods, bikes, tools and recognisable brands. Overpriced retail stock with stock photos usually sits while a fairly priced neighbour sells the same thing by the weekend."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local",
    "label": "City and district demand"
  },
  {
    "icon": "fa-solid fa-people-arrows",
    "value": "C2C",
    "label": "Person to person"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Meetup",
    "label": "Or cargo, agreed safely"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Modest scale",
    "label": "A classifieds ceiling"
  }
];

const heroChecks = [
  "The C2C ceiling stated first: individual items, individual chats and individual handovers — useful local volume, never a catalogue marketplace",
  "Turkish listings with real condition, dimensions and district, priced for negotiation rather than copied from a retail store",
  "Scam discipline built in: no off-platform payment links, no fake cargo pages, no shipping on a screenshot, safe public meetups"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Retail catalogue copied in",
    "body": "Identical new listings pasted into a C2C app."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Commercial limits untested",
    "body": "Volume built before account and listing rules are checked."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Condition hidden",
    "body": "Faults discovered at the meetup, after the journey."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Fake cargo links accepted",
    "body": "Card details entered on a page sent in chat."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Payment screenshots trusted",
    "body": "Goods released before money actually clears."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "District never stated",
    "body": "Buyers cannot tell whether pickup is realistic."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Dimensions missing",
    "body": "Sofas that fit nobody's stairwell or lift."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Chats answered tomorrow",
    "body": "Local buyers simply message the next seller."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "No-shows unplanned",
    "body": "Afternoons lost to meetups nobody confirmed."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Prices with no floor",
    "body": "Negotiation improvised down to a loss."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Labour never counted",
    "body": "An hour of chat and travel for a small item."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Unsafe handovers",
    "body": "Valuable goods and cash exchanged in the wrong place."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Letgo Turkey Account & Rules Management",
    "href": "/ecommerce-management/",
    "body": "Account type, commercial-selling limits and category rules verified before volume."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Secondhand Listing & Condition",
    "body": "Individual items photographed, measured, tested and described in proper Turkish."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Local Search & District Discovery",
    "href": "/ecommerce-seo/",
    "body": "City, district and the exact words Turkish buyers type into the app."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing, Offers & Visibility",
    "href": "/ecommerce-ppc/",
    "body": "Lira prices with a negotiation floor; paid bumping only where the maths works."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Demand Calendar",
    "body": "Moving season, student terms, seasons and paydays planned around real stock."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Classifieds Photography",
    "href": "/ecommerce-creative-content/",
    "body": "Honest daylight photographs, flaws shown, scale made obvious on a phone."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Chat & Meetup Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Fast Turkish answers, confirmed meetups and fewer no-shows."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Net per item after time, and honest routing between Letgo, Sahibinden, marketplaces and clearance."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Local demand by city, district and category",
      "Current account, listing and commercial rules",
      "Going prices for comparable used items"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Item Content",
    "items": [
      "Brand, model, age and real dimensions",
      "Faults, repairs and missing parts stated",
      "Tested or untested, said plainly",
      "Pickup district and cargo option clear"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Listing Structure",
    "items": [
      "Items located so handover is fast",
      "Similar stock grouped without spam listings",
      "Sold items removed the same day",
      "Stale listings repriced or withdrawn"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiries and no-shows by category",
      "Prices reviewed against neighbours",
      "Slow items bundled or cleared",
      "Condition complaints traced to the listing"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Items tested, measured and photographed to a standard",
    "Stock held locally, ready for pickup or cargo",
    "Lira pricing with a negotiation floor"
  ],
  [
    "Turkish chats answered while intent is warm",
    "Meetups confirmed, public and in daylight",
    "Valuable items documented before handover"
  ],
  [
    "Fees, cargo, travel and time reconciled",
    "Reporting on net per item and sell-through",
    "Scam attempts and no-shows escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact brand, model and category terms in Turkish",
    "District and pickup details in every listing",
    "Dimensions and condition buyers filter by"
  ],
  [
    "Price positioned against nearby sellers",
    "Fresh listings when local demand peaks",
    "Titles written for search, not slogans"
  ],
  [
    "Competing local sellers tracked",
    "Moving and student-season demand watched",
    "No keyword stuffing or phantom listings"
  ]
];

const paidLists: string[][] = [
  [
    "Paid visibility or bumping only where offered and economical",
    "Price corrected before promotion, always",
    "Bulky items promoted locally, not nationally"
  ],
  [
    "Student terms, moving season and November planned",
    "Recognisable brands featured honestly",
    "Tired stock repriced, not boosted"
  ],
  [
    "Labour, travel and cargo in the margin model",
    "Budget kept honest against C2C scale",
    "Measured on completed sales, never views"
  ]
];

const healthLists: string[][] = [
  [
    "Reports, blocks and ratings monitored",
    "Condition complaints logged by category",
    "Stolen or counterfeit suspicion quarantined"
  ],
  [
    "Payment links in chat treated as hostile",
    "No SMS codes, card details or advance fees",
    "Safe-meetup rules briefed and followed"
  ],
  [
    "Tax and invoicing kept correct for commercial selling",
    "Policy and listing-limit changes reviewed",
    "Exception reporting, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse, stylus and earbuds laid out on a desk",
    "title": "Phones & electronics"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A bright living room with sculptural white sofas and armchairs",
    "title": "Furniture & home"
  },
  {
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Rails of colourful clothing in a bright fashion store",
    "title": "Clothing"
  },
  {
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open in a workshop",
    "title": "Vehicles & parts"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "A paper shopping bag, smartphone and card on a teal background",
    "title": "Mobile-first listings"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded clothing, cap, sunglasses and sneakers on a coral background",
    "title": "Shoes & accessories"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing parcels at a desk with a laptop and boxes",
    "title": "Packing for cargo"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing parcels to a customer at her front door",
    "title": "Handover & delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Front, back, label and model plate",
    "Every fault photographed in daylight",
    "Dimensions shown against something real",
    "Screens and appliances switched on"
  ],
  [
    "Battery, mileage or usage where relevant",
    "Missing parts stated, not cropped out",
    "Pickup-ready condition, honestly lit",
    "No stock photos standing in for the item"
  ]
];

const journeyLabels = [
  "Local search",
  "Chat & condition",
  "Meetup or cargo",
  "Paid & handed over"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against nearby items, with a floor",
      "District stated so pickup is plausible",
      "Useful stock, not retail leftovers at retail prices"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Faults shown before the journey",
      "Real dimensions and specifications",
      "Turkish text that answers the chat in advance"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "No payment links, no codes, no hurry",
      "Public daylight meetups for value",
      "Money confirmed before goods move"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Meetups confirmed the same day",
      "Item exactly as described",
      "Sold listings removed promptly"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Test & photograph",
  "List locally",
  "Demand peak",
  "Offers & clearance",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Calendar",
    "items": [
      "Moving season, student terms, summer and November",
      "Stock listed before people move, not after",
      "Photography capacity planned for intakes"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Lira floors that include time and transport",
      "Offer rules agreed in advance",
      "Bundles for furniture and home sets"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Traffic",
    "items": [
      "Recognisable brands and useful basics leading",
      "District relevance over national noise",
      "No spam listings or bait prices"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after time, cargo and no-shows",
      "Sell-through by district and category",
      "Learnings fed into the next intake"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account rules, commercial limits, condition standards and net per item. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local demand and going prices, plus a model with chat and travel time in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A local calendar, with Letgo, Sahibinden, marketplaces and clearance decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Testing, dimensions and photography fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal local listing, at honest classifieds scale."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Scams, no-shows and net monitored weekly; more stock only where the model works."
  }
];

const fitRows = [
  {
    "goal": "Sell furniture locally",
    "fit": "Dimensions, district and confirmed pickups that actually happen."
  },
  {
    "goal": "Move refurbished electronics",
    "fit": "Honest specifications, battery and fault disclosure."
  },
  {
    "goal": "Clear returns stock",
    "fit": "Modest local volume without pretending it is a marketplace."
  },
  {
    "goal": "Stop scam losses",
    "fit": "Fake cargo and payment tricks refused by routine."
  },
  {
    "goal": "Cut no-shows",
    "fit": "Confirmation habits and realistic pickup windows."
  },
  {
    "goal": "Price for negotiation",
    "fit": "Floors agreed before the first chat arrives."
  },
  {
    "goal": "Test a city first",
    "fit": "One district done properly before any wider claim."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Letgo for local one-offs, marketplaces for real scale."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Classifieds-First Thinking",
    "body": "We run Letgo as local C2C, not as a catalogue marketplace."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Ceiling",
    "body": "No scalable-channel promises on individual handovers."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Discipline",
    "body": "Faults treated as the product description, because they are."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Scam Routines",
    "body": "Payment and cargo tricks briefed, scripted and refused."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Moving and student seasons planned while stock can be photographed."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per item after time drives decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after travel, cargo and hours — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Letgo, Sahibinden, the big Turkish marketplaces and direct, each for what it does best."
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
    "name": "Furniture reseller",
    "sub": "Letgo Turkey — furniture, one city",
    "img": "/images/fur-acquisition.webp",
    "alt": "A styled living room with a beige sofa, armchairs and framed artwork",
    "gallery": "Dimensions that fit real flats",
    "challenge": "Good sofas listed without measurements; buyers arrived and left.",
    "services": "Dimension and condition standard, district-first listings.",
    "strategy": "Stairwell and lift notes, confirmed pickups, offer floors.",
    "result": "Fewer wasted journeys and firmer prices.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Firmer",
        "label": "Prices"
      },
      {
        "value": "Faster",
        "label": "Turnover"
      }
    ]
  },
  {
    "name": "Refurbished electronics seller",
    "sub": "Letgo Turkey — phones & audio",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones, a smartphone and a smartwatch beside a closed laptop",
    "gallery": "Faults stated up front",
    "challenge": "Battery and repair history argued in every chat.",
    "services": "Testing checklist, honest grading and scam scripts.",
    "strategy": "Screens photographed on, payment confirmed before handover.",
    "result": "Calmer chats and safer sales.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Sales"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Clearer",
        "label": "Grading"
      }
    ]
  },
  {
    "name": "Outlet and returns stock",
    "sub": "Letgo Turkey — local clearance",
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "gallery": "Labour counted",
    "challenge": "Returns listed item by item at a quiet loss.",
    "services": "Net-per-item analysis and intake rules.",
    "strategy": "Only worthwhile pieces listed locally, the rest cleared elsewhere.",
    "result": "Better net per item and less dead stock.",
    "metrics": [
      {
        "value": "Better",
        "label": "Net per item"
      },
      {
        "value": "Less",
        "label": "Dead stock"
      },
      {
        "value": "Cleaner",
        "label": "Intake"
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
    <div className="ltg-card-head">
      <span className="ltg-tile ltg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ltg-list-card">
      <div className="ltg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LetgoTurkeySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ltg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Letgo Turkey Seller Management</Pill>
              <h1>Letgo Turkey Seller Management for Local Classifieds and Secondhand Goods</h1>
              <p className="lead">Letgo in Turkey is a phone-first classifieds market: furniture, phones, electronics, clothing and home goods listed by people, found by neighbours, negotiated in chat and handed over in person or sent by cargo. That local, person-to-person reality is both the appeal and the ceiling. There is no catalogue leverage, no restocking a winner and no guarantee that commercial volume is even permitted under current account rules — something to verify before anything is built on it. Run honestly, with Turkish listings, real condition and safe handovers, it suits secondhand dealers, refurbishers and modest outlet stock in a defined city. Sold as a scalable eCommerce channel, it will waste your afternoons.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ltg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Letgo Turkey audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ltg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-marketplace-europe-shop-night.webp"
                  alt="A warmly lit shopfront on a cobbled street at dusk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ltg-hero-stats">
                {heroStats.map((s) => (
                  <div className="ltg-hero-stat" key={s.label}>
                    <span className="ltg-hero-stat-icon">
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
      <section className="section ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Letgo Turkey seller challenges we solve</h2>
            <p className="lead">Most losses here are condition, time and scam problems dressed up as marketing ones. A buyer who crosses the city for a sofa that does not fit the lift, or a seller who taps a fake cargo link, has not been failed by advertising.</p>
          </div>
          <div className="ltg-prob-grid">
            {problems.map((pr) => (
              <article className="ltg-prob-card" key={pr.title}>
                <span className="ltg-tile ltg-tile-orange ltg-tile-lg">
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
      <section className="section section-soft ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Letgo Turkey services</h2>
            <p className="lead">Eight services in the order this channel judges you: rules and commercial limits, individual item listings, then local pricing, chats and safe handover.</p>
          </div>
          <div className="ltg-services-grid">
            {services.map((sv) => (
              <article className="ltg-service-card" key={sv.num}>
                <p className="ltg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ltg-closing">Comparing Turkish channels? See <Link href="/sahibinden-seller-management/">Sahibinden</Link>, <Link href="/dolap-seller-management/">Dolap</Link>, <Link href="/trendyol-seller-management/">Trendyol</Link> and <Link href="/olx-seller-management/">OLX</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Local classifieds operations</h2>
            <p className="lead">Daily operations for one-off items — tested and measured to a standard, chats answered in Turkish, meetups confirmed, and payment never taken on trust.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ltg-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a rules, condition and scam gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Item, condition &amp; district optimization</h2>
            <p className="lead">Brand, model, dimensions, faults and district are the listing. In classifieds, a missing measurement is not a conversion leak; it is a wasted journey with an argument attached.</p>
          </div>
          <div className="ltg-ops-grid">
            {catalogCards.map((c) => (
              <article className="ltg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ltg-closing">On many accounts we review, the real condition standard lives in one person's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Letgo local search &amp; discovery</h2>
            <p className="lead">Discovery is nearby, specific and impatient. Buyers search a model, a size or a need within a few districts, so exact Turkish terms and a believable price beat volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ltg-closing">App search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Letgo pricing, offers &amp; visibility</h2>
            <p className="lead">Visibility matters less than a lira price that survives negotiation, transport and your own time, and a chat answered while the buyer is still nearby.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ltg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, honest local economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Classifieds photography &amp; creative</h2>
            <p className="lead">Photographs are the inspection before the inspection. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="ltg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ltg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ltg-bullets-card">
            <div className="ltg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ltg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ltg-page ltg-navy">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from local search to a safe handover</h2>
            <p className="lead">Conversion is being the seller whose condition is believed, dimensions are real, price is fair and meetup actually happens.</p>
          </div>
          <div className="ltg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ltg-journey-item">
                <h4 className="ltg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ltg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ltg-conv-grid">
            {conversionCards.map((c) => (
              <article className="ltg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ltg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ltg-closing ltg-closing-navy">A fault photographed honestly is worth more than a like-new claim nobody believes. Trust quietly out-earns bumping.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Scams, safety &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Fake cargo pages, forged receipts, no-shows and condition reports affect proceeds far more than listing views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Moving season, students &amp; local peaks</h2>
            <p className="lead">The calendar runs on moving season, student terms, summer, paydays and November — planned with items tested and photographed before demand arrives.</p>
          </div>
          <div className="ltg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ltg-timeline-item">
                <h4 className="ltg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ltg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ltg-ops-grid">
            {campaignCards.map((c) => (
              <article className="ltg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ltg-closing">Local peaks are won on stock listed weeks earlier, not on furniture photographed after the students have moved in.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Letgo Turkey growth process</h2>
            <p className="lead">Six steps, with rules, condition and time maths deliberately first. Boosting items that lose money per handover is effort spent in the wrong order.</p>
          </div>
          <div className="ltg-steps-grid">
            {steps.map((st) => (
              <article className="ltg-step-card" key={st.num}>
                <p className="ltg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ltg-closing">Listing more one-offs only helps if each one pays. Rules and net per item come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Letgo Turkey services by business goal</h2>
            <p className="lead">Start from the outcome: furniture sold locally, electronics sold safely, or returns cleared without illusions about scale.</p>
          </div>
          <div className="ltg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ltg-compare-row${i % 2 === 1 ? " ltg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Letgo Turkey</h2>
            <p className="lead">Eight reasons you can check. Ask us which stock we would refuse to list at all, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="ltg-why-grid">
            {whyUs.map((w) => (
              <article className="ltg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Letgo Turkey results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for furniture, refurbished electronics and local clearance — directional outcomes only, never guaranteed sales, prices or ratings. Full write-ups on the case studies page.</p>
          </div>
          <div className="ltg-case-grid">
            {cases.map((c) => (
              <article className="ltg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ltg-case-sub">{c.sub}</p>
                <Image className="ltg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ltg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ltg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ltg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ltg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ltg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ltg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ltg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ltg-case-btns">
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
      <section className="section ltg-page">
        <div className="container">
          <div className="ltg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Letgo Turkey FAQs</h2>
            <p className="lead">Eight questions that come up in most Letgo Turkey conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ltg-page final-cta-blue ltg-cta">
        <div className="container">
          <h2>Sell locally, one honest item and one safe handover at a time</h2>
          <p className="lead">Book a Letgo Turkey audit. We will review account and commercial-selling rules, condition standards, local pricing, chat and travel time, scam exposure and no-shows, and tell you which stock belongs here, which belongs on Sahibinden or a marketplace, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ltg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Letgo Turkey audit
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
