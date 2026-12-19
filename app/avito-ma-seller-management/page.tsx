import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Avito.ma Seller Management | Morocco Classifieds",
  description: "Avito.ma seller management in Morocco — distinct from Russia's Avito: French, Arabic and Darija listings, local C2C, cash on delivery, meetup safety, scams and business rules.",
  alternates: { canonical: "https://dazzlecommerce.com/avito-ma-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/avito-ma-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Avito.ma Seller Management | Morocco Classifieds",
    description: "Avito.ma seller management in Morocco — distinct from Russia's Avito: French, Arabic and Darija listings, local C2C, cash on delivery, meetup safety, scams and business rules.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avito.ma Seller Management | Morocco Classifieds",
    description: "Avito.ma seller management in Morocco — distinct from Russia's Avito: French, Arabic and Darija listings, local C2C, cash on delivery, meetup safety, scams and business rules.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Avito.ma the same company as Russia's Avito?",
    "a": "No — and this matters before any plan is written. Avito.ma is the Moroccan classifieds site; it is distinct from Russia's Avito, with its own market, rules, language and buyers. Do not carry over Russian account assumptions, fee tables, delivery products or seller tools. We check the Moroccan site's current terms, categories and business options directly."
  },
  {
    "q": "What actually sells on Avito.ma?",
    "a": "Local, practical things: cars and parts, phones and electronics, furniture and appliances, property, clothing and services, mostly person to person or from small local traders. A buyer in Casablanca, Rabat, Marrakech, Agadir or Tangier is usually searching their own city and neighbourhood first, then phoning or messaging."
  },
  {
    "q": "Which language should listings use?",
    "a": "French carries most written listings, Arabic reaches buyers who prefer it, and Darija is how many conversations actually happen once the phone rings. We write clear French titles with the Arabic and Darija terms buyers genuinely type, and make sure whoever answers can negotiate in the language the buyer chooses."
  },
  {
    "q": "How do payment and delivery usually work?",
    "a": "Expect cash, cash on delivery where a courier is used, bank transfer between parties who trust each other, and in-person meetups. Do not assume platform escrow or a protected checkout unless the Moroccan site currently offers it for that category and you have verified it. Price, delivery area and who pays the courier should be settled before anything moves."
  },
  {
    "q": "How do fees generally work?",
    "a": "Basic classifieds posting is often free or low cost, with money typically made on visibility boosts, featured placement, extra listings or professional packages under current terms. Categories such as vehicles and property may be treated differently. We confirm the live price list and model boosts against real enquiries, never against views alone."
  },
  {
    "q": "Can a business sell at scale here?",
    "a": "Only within classifieds limits, and current professional or business rules must be verified first — account type, listing volumes, duplicate ads, category restrictions and invoicing. It can feed a car lot, phone shop, furniture trader or local retailer steady enquiries. It is not a catalogue checkout channel, and every sale still needs a conversation."
  },
  {
    "q": "How do we prevent scams?",
    "a": "Never ship against a screenshot, a cheque story, an overpayment or a payment link sent by the buyer. Meet in a public place, keep valuable goods in hand until cash is counted or a transfer is confirmed in your own account, record serial numbers, and be suspicious of urgency, remote buyers and couriers you did not book."
  },
  {
    "q": "Do I need to be in Morocco?",
    "a": "In practice, yes: local stock, a Moroccan phone number buyers will answer, dirham pricing, meetups or domestic couriers, and the tax and business position that goes with commercial selling. Remote catalogue dropshipping fits this market badly and may breach current rules."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Morocco",
    "label": "Not Russia's Avito"
  },
  {
    "icon": "fa-solid fa-people-arrows",
    "value": "C2C",
    "label": "Local classifieds"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "FR · AR",
    "label": "Plus Darija calls"
  },
  {
    "icon": "fa-solid fa-money-bill-wave",
    "value": "Cash first",
    "label": "COD and meetups"
  }
];

const heroChecks = [
  "The Moroccan site treated on its own terms — never as a copy of Russia's Avito, its tools or its fee tables",
  "French listings with Arabic and Darija search terms, city by city, and a phone answered in the buyer's language",
  "Cash, meetup and scam discipline built in, with no escrow or protected checkout assumed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Confused with Russia's Avito",
    "body": "Russian tools, fees and delivery assumed in Morocco."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "French only, Darija ignored",
    "body": "Listings buyers cannot find and calls nobody can close."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "City left vague",
    "body": "Casablanca buyers shown stock that is actually elsewhere."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Escrow assumed",
    "body": "Goods released as if a platform were holding the money."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Courier costs argued late",
    "body": "Cash-on-delivery refusals eating the margin."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price with no floor",
    "body": "Negotiation starting from panic instead of a plan."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Stock photos used",
    "body": "The real phone, sofa or car never shown."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Calls missed",
    "body": "Classifieds buyers simply ring the next advert."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Duplicate ads everywhere",
    "body": "Volume that risks the account under current rules."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Condition polished",
    "body": "Scratches and faults discovered at the meetup."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Business rules untested",
    "body": "Trader volume on an account type that may not allow it."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Boosts bought blind",
    "body": "Visibility spend never tied to enquiries or sales."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Avito.ma Account & Business Rules",
    "href": "/ecommerce-management/",
    "body": "Moroccan account type, category and professional rules verified before volume."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Classifieds Listings & Condition",
    "body": "Real items photographed and described in French, with Arabic and Darija terms."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Avito.ma Search & City Discovery",
    "href": "/ecommerce-seo/",
    "body": "City, neighbourhood, model and the words Moroccan buyers actually type."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing, Boosts & Negotiation",
    "href": "/ecommerce-ppc/",
    "body": "Dirham pricing with floors, and visibility spend judged on enquiries."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Demand Timing",
    "body": "Ramadan, Eid, rentrée, summer moves and wedding months planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Listing Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "The actual item, its faults and its serial details, legible on a phone."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry & Meetup Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Fast calls, clear delivery terms and safe handover that closes sales."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Cost per real enquiry, and honest routing between classifieds, marketplaces and your shop."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand by city and category in Morocco",
      "Current Moroccan fees, boosts and business rules",
      "Competing adverts priced in dirhams, not guessed"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Make, model, year, size and real condition",
      "French description with Arabic and Darija terms",
      "City, neighbourhood and delivery area stated",
      "Faults photographed, never airbrushed away"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Account Structure",
    "items": [
      "Cars, phones, furniture and property separated",
      "No duplicate-ad sprawl risking the account",
      "Stock located where the advert says it is",
      "Sold items removed the same day"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiries and sales by category and city",
      "Prices reviewed against live competing adverts",
      "Slow items repriced before they are boosted",
      "Refused deliveries traced to their cause"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Stock in Morocco, priced in dirhams",
    "Condition checked before the advert goes live",
    "Meetup and courier areas agreed in advance"
  ],
  [
    "Moroccan phone answered quickly, in the buyer's language",
    "Cash counted or transfer confirmed before handover",
    "Valuable items and serial numbers recorded"
  ],
  [
    "Boost spend, courier costs and refusals reconciled",
    "Reporting on enquiries that became sales",
    "Exceptions — scams, no-shows, disputes — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact model, year and neighbourhood terms",
    "French titles, Arabic and Darija variants",
    "Category and filters filled in completely"
  ],
  [
    "Price positioned against the same city",
    "Fresh, honest adverts rather than duplicates",
    "Photographs that earn the phone call"
  ],
  [
    "Competing traders tracked category by category",
    "Seasonal and city demand watched",
    "No bait prices or phantom stock"
  ]
];

const paidLists: string[][] = [
  [
    "Boosts and featured placement only where economical",
    "Price and photographs fixed before promotion",
    "Professional packages checked against current terms"
  ],
  [
    "Ramadan, Eid and rentrée demand met with real stock",
    "High-value items featured, tired stock repriced",
    "City targeting kept to where you can deliver"
  ],
  [
    "Courier, refusals and time in the margin model",
    "Budget kept honest against classifieds scale",
    "Measured on sales, never on advert views"
  ]
];

const healthLists: string[][] = [
  [
    "No-shows, refusals and disputes monitored",
    "Condition claims logged by category",
    "Counterfeit or stolen-goods risk quarantined"
  ],
  [
    "No shipment against screenshots or buyer-sent links",
    "Public meetups and cash verified in hand",
    "Scam patterns briefed to whoever answers the phone"
  ],
  [
    "Tax and invoicing kept correct for commercial selling",
    "Moroccan fee and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open in a workshop",
    "title": "Cars & parts"
  },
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
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing glass counters of phones and electronics in a store",
    "title": "Local shops"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing parcels to a customer at her front door",
    "title": "Courier & COD"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "A smartphone and paper shopping bag on a teal background",
    "title": "Phone-first buyers"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Hands packing a parcel beside a laptop and checklist",
    "title": "Packing & dispatch"
  }
];

const creativeLists: string[][] = [
  [
    "The actual item, front, back and close up",
    "Every scratch, stain and fault in honest light",
    "Model plates, labels and sizes legible",
    "No catalogue photo standing in for stock"
  ],
  [
    "Interior, mileage and engine for vehicles",
    "Screen, battery and ports for phones",
    "Scale in a real room for furniture",
    "Colour kept truthful on a phone screen"
  ]
];

const journeyLabels = [
  "City search",
  "Call or message",
  "Meetup or COD",
  "Cash in hand"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Dirham price against the same city, with a floor",
      "Negotiation handled with rules, not panic",
      "Neighbourhood and delivery stated up front"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Faults shown before the meetup",
      "Real model, year and condition",
      "French copy that answers the first questions"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "No escrow assumed, payment verified directly",
      "Public meetups for valuable goods",
      "Serial numbers and records kept"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast answers in the buyer's language",
      "Sold adverts removed promptly",
      "Buyers who return for the next item"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Check stock",
  "List by city",
  "Season peak",
  "Offers & clearance",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Moroccan Calendar",
    "items": [
      "Ramadan and Eid, rentrée, summer, wedding months",
      "Stock listed before demand, not during it",
      "Phone cover planned for busy weeks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Dirham floors after courier and refusal costs",
      "Negotiation room decided in advance",
      "Boosts only on items that can pay for them"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Traffic",
    "items": [
      "City and neighbourhood relevance first",
      "Real photographs leading every advert",
      "No bait prices or duplicate sprawl"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Sales after boosts, courier and time",
      "Enquiry quality by city and category",
      "Learnings fed into the next intake"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Moroccan rules, condition, phone handling and cost per sale. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "City demand and boost economics, checked on the Moroccan site itself."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A seasonal calendar, with classifieds, marketplaces and your shop decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Photographs, language and scam discipline fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "City listings and selective boosts, at honest classifieds scale."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Enquiries, refusals and scams monitored weekly, then more stock only where it pays."
  }
];

const fitRows = [
  {
    "goal": "Feed a local shop enquiries",
    "fit": "City adverts that make the phone ring with real buyers."
  },
  {
    "goal": "Sell cars and parts",
    "fit": "Mileage, condition and papers presented without polish."
  },
  {
    "goal": "Move phones safely",
    "fit": "Serials recorded, cash verified, no screenshot payments."
  },
  {
    "goal": "Clear furniture locally",
    "fit": "Real rooms, real dimensions, delivery area stated."
  },
  {
    "goal": "Reach Arabic and Darija buyers",
    "fit": "Terms and phone cover in the language buyers use."
  },
  {
    "goal": "Stop COD refusals",
    "fit": "Price, courier and area settled before dispatch."
  },
  {
    "goal": "Test a city before renting in it",
    "fit": "Enquiry quality measured before a lease is signed."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Classifieds for local, marketplaces for checkout scale."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Morocco-First Thinking",
    "body": "We run Avito.ma as Moroccan classifieds, not as Russia's Avito abroad."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "No checkout-channel promises on phone-and-meetup sales."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Language Discipline",
    "body": "French, Arabic and Darija treated as conversion, not decoration."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Cash",
    "body": "Scams, refusals and no-shows monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Ramadan and rentrée planned while stock can still move."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Cost per real enquiry drives decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after boosts, courier and time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Classifieds, marketplaces and direct, each used for what it is good at."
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
    "name": "Phone trader, Casablanca",
    "sub": "Avito.ma — phones & electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones, a smartphone and a smartwatch beside a closed laptop",
    "gallery": "Cash verified",
    "challenge": "Good stock, missed calls and one shipment lost to a fake payment screenshot.",
    "services": "Listing rebuild, phone cover and scam discipline.",
    "strategy": "Real devices photographed, serials logged, payment confirmed in account before handover.",
    "result": "More answered enquiries and safer sales.",
    "metrics": [
      {
        "value": "More",
        "label": "Answered calls"
      },
      {
        "value": "Fewer",
        "label": "Scam losses"
      },
      {
        "value": "Firmer",
        "label": "Prices"
      }
    ]
  },
  {
    "name": "Furniture seller, Rabat",
    "sub": "Avito.ma — furniture & home",
    "img": "/images/fur-acquisition.webp",
    "alt": "A styled living room with a beige sofa, armchairs and framed artwork",
    "gallery": "Local and honest",
    "challenge": "Catalogue photos and vague delivery causing refusals at the door.",
    "services": "Real-room photography, dimensions and delivery rules.",
    "strategy": "Neighbourhood stated, courier cost agreed first, faults shown.",
    "result": "Fewer refused deliveries and calmer negotiations.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Refusals"
      },
      {
        "value": "Better",
        "label": "Enquiries"
      },
      {
        "value": "Cleaner",
        "label": "Delivery"
      }
    ]
  },
  {
    "name": "Used-car lot",
    "sub": "Avito.ma — vehicles",
    "img": "/images/aut-catalog.webp",
    "alt": "A silver vintage car parked in a warehouse lined with shelving",
    "gallery": "Papers and condition",
    "challenge": "Polished adverts attracting viewers who walked away on inspection.",
    "services": "Condition standard, mileage and papers up front.",
    "strategy": "French and Arabic terms, price floors, public viewings.",
    "result": "Serious viewers instead of wasted Saturdays.",
    "metrics": [
      {
        "value": "Serious",
        "label": "Viewers"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Protected",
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
    <div className="avm-card-head">
      <span className="avm-tile avm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="avm-list-card">
      <div className="avm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AvitoMaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero avm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Avito.ma Seller Management</Pill>
              <h1>Avito.ma Seller Management for Local Classifieds in Morocco</h1>
              <p className="lead">Avito.ma is Morocco's classifieds marketplace — distinct from Russia's Avito, despite the name — where cars, phones, furniture, property and services change hands city by city, mostly person to person. Buyers search Casablanca or Agadir, read French, type Arabic or Darija, then phone, negotiate, and pay cash at a meetup or on delivery. There is no catalogue leverage to hide behind and no escrow to assume. Run with honest condition, a phone that gets answered and firm scam discipline, it feeds local traders real enquiries. Run as if it were a checkout marketplace, it wastes boosts and Saturdays.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row avm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Avito.ma audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="avm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-marketplace-cairo-bazaar.webp"
                  alt="A lantern-lit bazaar arcade crowded with stalls and shoppers"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="avm-hero-stats">
                {heroStats.map((s) => (
                  <div className="avm-hero-stat" key={s.label}>
                    <span className="avm-hero-stat-icon">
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
      <section className="section avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Avito.ma seller challenges we solve</h2>
            <p className="lead">Most losses here are language, location and payment problems dressed up as marketing ones. Moroccan buyers forgive a scratch they were shown; they do not forgive a wasted trip across the city, and they ring the next advert within minutes.</p>
          </div>
          <div className="avm-prob-grid">
            {problems.map((pr) => (
              <article className="avm-prob-card" key={pr.title}>
                <span className="avm-tile avm-tile-orange avm-tile-lg">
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
      <section className="section section-soft avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Avito.ma services</h2>
            <p className="lead">Eight services in the order this channel judges you: Moroccan rules and condition, city listings in the right languages, then pricing, seasons and channel mix.</p>
          </div>
          <div className="avm-services-grid">
            {services.map((sv) => (
              <article className="avm-service-card" key={sv.num}>
                <p className="avm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="avm-closing">Comparing channels? Note that <Link href="/avito-seller-management/">Russia's Avito</Link> is a different site entirely; closer comparisons are <Link href="/dubizzle-seller-management/">Dubizzle</Link>, <Link href="/leboncoin-seller-management/">Leboncoin</Link> and <Link href="/facebook-marketplace-seller-management/">Facebook Marketplace</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Local classifieds operations in Morocco</h2>
            <p className="lead">Daily operations for phone-and-meetup selling — stock where the advert says it is, calls answered in French, Arabic or Darija, and cash verified before anything changes hands.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="avm-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a Moroccan-rules and scam-safety gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listing, condition &amp; city optimization</h2>
            <p className="lead">Model, year, neighbourhood and faults are the listing. In classifieds, a small omission is not a conversion leak; it is a refused delivery or an argument on the pavement.</p>
          </div>
          <div className="avm-ops-grid">
            {catalogCards.map((c) => (
              <article className="avm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="avm-closing">On many accounts we review, the real price floor lives in one person's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Avito.ma search &amp; city discovery</h2>
            <p className="lead">Discovery is city, category and the exact model. Buyers hunt locally first, so neighbourhood, filters and Darija terms matter more than advert volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="avm-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Avito.ma pricing, boosts &amp; negotiation</h2>
            <p className="lead">Visibility matters less than a dirham price that survives negotiation, courier costs and refusals, and boosts bought only for items that can repay them.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="avm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, honest enquiry economics is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Classifieds photography &amp; creative</h2>
            <p className="lead">Photographs are the condition report. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="avm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="avm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="avm-bullets-card">
            <div className="avm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="avm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section avm-page avm-navy">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from city search to cash in hand</h2>
            <p className="lead">Conversion is being the seller whose item matches the advert, whose phone is answered, and whose price was fair before the negotiation started.</p>
          </div>
          <div className="avm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="avm-journey-item">
                <h4 className="avm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right avm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="avm-conv-grid">
            {conversionCards.map((c) => (
              <article className="avm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list avm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="avm-closing avm-closing-navy">An honest fault photographed well is worth more than a boosted advert nobody believes. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, scams &amp; seller safety</h2>
            <p className="lead">The monitoring layer. Fake payments, no-shows, COD refusals and duplicate-ad risk affect proceeds far more than advert views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Ramadan, rentrée &amp; local peaks</h2>
            <p className="lead">The calendar runs on Ramadan and Eid, the rentrée, summer moves and wedding months — planned with stock checked and photographed before demand.</p>
          </div>
          <div className="avm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="avm-timeline-item">
                <h4 className="avm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right avm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="avm-ops-grid">
            {campaignCards.map((c) => (
              <article className="avm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="avm-closing">Season peaks are won on stock listed weeks earlier, not on sofas photographed during the move.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Avito.ma growth process</h2>
            <p className="lead">Six steps, with Moroccan rules and payment safety deliberately first. Boosting adverts that lose money per sale is effort spent in the wrong order.</p>
          </div>
          <div className="avm-steps-grid">
            {steps.map((st) => (
              <article className="avm-step-card" key={st.num}>
                <p className="avm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="avm-closing">Listing more items only helps if each enquiry is answered and each payment is real. Discipline comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Avito.ma services by business goal</h2>
            <p className="lead">Start from the outcome: a ringing phone in Casablanca, safer phone sales, or a city tested before a lease is signed.</p>
          </div>
          <div className="avm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`avm-compare-row${i % 2 === 1 ? " avm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Avito.ma</h2>
            <p className="lead">Eight reasons you can check. Ask us which stock we would refuse to list here at all, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="avm-why-grid">
            {whyUs.map((w) => (
              <article className="avm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Avito.ma results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for phones, furniture and vehicles — directional outcomes only, never guaranteed sales, prices or enquiries. Full write-ups on the case studies page.</p>
          </div>
          <div className="avm-case-grid">
            {cases.map((c) => (
              <article className="avm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="avm-case-sub">{c.sub}</p>
                <Image className="avm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="avm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="avm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="avm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="avm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="avm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="avm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="avm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row avm-case-btns">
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
      <section className="section avm-page">
        <div className="container">
          <div className="avm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Avito.ma FAQs</h2>
            <p className="lead">Eight questions that come up in most Avito.ma conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section avm-page final-cta-blue avm-cta">
        <div className="container">
          <h2>Sell in Morocco one honest advert at a time</h2>
          <p className="lead">Book an Avito.ma audit. We will review Moroccan business rules, language, city listings, boosts, courier and refusal costs and scam exposure, and tell you which stock belongs here, which belongs on a checkout marketplace, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row avm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Avito.ma audit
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
