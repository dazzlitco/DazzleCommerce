import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Yad2 Seller Management | Israel Classifieds & Secondhand",
  description: "Yad2 seller management for Israeli classifieds: Hebrew listings for vehicles, property and secondhand goods, local C2C realities, business rules, scam prevention and honest small-market limits.",
  alternates: { canonical: "https://dazzlecommerce.com/yad2-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/yad2-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Yad2 Seller Management | Israel Classifieds & Secondhand",
    description: "Yad2 seller management for Israeli classifieds: Hebrew listings for vehicles, property and secondhand goods, local C2C realities, business rules, scam prevention and honest small-market limits.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yad2 Seller Management | Israel Classifieds & Secondhand",
    description: "Yad2 seller management for Israeli classifieds: Hebrew listings for vehicles, property and secondhand goods, local C2C realities, business rules, scam prevention and honest small-market limits.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Yad2, exactly?",
    "a": "Israel's best-known classifieds board: vehicles, real estate, secondhand goods, jobs and services, listed in Hebrew and negotiated locally. It is a listings and enquiries channel first. Buyers find an advert, call or message, inspect, haggle and complete the deal themselves — a very different animal from a checkout marketplace, and we manage it that way."
  },
  {
    "q": "Is there checkout, escrow or buyer protection we can rely on?",
    "a": "Do not assume any. Treat Yad2 as classifieds unless a specific current category feature says otherwise in writing: no escrow holding the money, no platform parcel label, no automatic refund route. That means payment, inspection, handover and paperwork are your process to design safely, not a platform promise to lean on."
  },
  {
    "q": "Can a business list commercially on Yad2?",
    "a": "Often, but the route, category rules and paid listing terms must be verified before volume is built on them. Dealers, agents and traders may face different accounts, quotas, disclosure expectations and fees from private sellers. Running commercial stock through private-looking accounts is how listings get removed and accounts get restricted."
  },
  {
    "q": "Do we need Hebrew and a presence in Israel?",
    "a": "In practice yes. Listings, calls, viewings, negotiation and paperwork happen in Hebrew, in shekels, and usually in person. A local phone number that is actually answered, stock that can be inspected, and correct Israeli tax and invoicing for commercial selling matter more than any optimisation trick."
  },
  {
    "q": "How big is the opportunity, honestly?",
    "a": "Israel is a small, dense market. That density helps — a car, sofa or pram can reach most buyers within a reasonable drive — but absolute volume is capped, and many categories saturate fast. Yad2 can be an excellent local lead and clearance channel. It is rarely a growth engine on its own, and budgets should be sized accordingly."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect listing, promotion or business-package charges that vary by category and change over time, rather than a simple commission on a platform checkout. We model cost per genuine enquiry and per completed sale, including staff time answering calls, because time is usually the largest cost in classifieds."
  },
  {
    "q": "What about scams?",
    "a": "They are part of classifieds everywhere: fake payment confirmations, cheques that bounce, overpayment stories, couriers who will collect before money clears, phishing links and buyers who want the item released on a screenshot. We set rules — cleared funds in your own account, identity checks proportionate to value, public or staffed handover, no codes shared — and brief whoever answers the phone."
  },
  {
    "q": "What sells well here?",
    "a": "Things Israelis inspect before buying: cars with honest history, flats with real photographs and floor details, furniture, appliances, baby gear, tools and recognisable secondhand goods priced against the board itself. Anonymous low-value items usually lose to the time spent answering messages about them."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-car",
    "value": "Classifieds",
    "label": "Vehicles, property, goods"
  },
  {
    "icon": "fa-solid fa-phone",
    "value": "Enquiries",
    "label": "Calls, not checkout"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Hebrew",
    "label": "Local, in shekels"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Small market",
    "label": "Dense, but capped"
  }
];

const heroChecks = [
  "Business listing rules verified by category before volume — dealer, agent and trader routes used properly, never private accounts in disguise",
  "Hebrew adverts built for inspection: real photographs, faults stated, price positioned against the board, and a phone that is answered",
  "No checkout or escrow assumed: cleared-funds, handover and paperwork processes designed by us, with scam patterns briefed to your team"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Checkout assumed, none exists",
    "body": "Escrow and refunds imagined where the deal is entirely yours."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Commercial stock, private account",
    "body": "Dealer volume run through listings that get removed."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "English copy in a Hebrew market",
    "body": "Adverts buyers skim past and calls nobody can take."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photographs that hide the faults",
    "body": "Viewings wasted on cars and flats that disappoint on arrival."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Price set without the board",
    "body": "Asking shekels the identical listings beside you disprove."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Calls answered slowly",
    "body": "Enquiries lost to the seller who picked up first."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Screenshot treated as payment",
    "body": "Goods released before funds ever clear."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Stale listings left standing",
    "body": "Sold items still advertised, trust quietly draining."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Mileage, floor and size missing",
    "body": "The facts Israelis filter by, left out of the advert."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Low-value items eating the day",
    "body": "An hour of messages about something worth very little."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Promotion bought blindly",
    "body": "Visibility paid for on stock that was mispriced anyway."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No cost per sale known",
    "body": "Listing fees counted, staff time never."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Yad2 Account & Business Route",
    "href": "/ecommerce-management/",
    "body": "Category rules, business accounts and listing terms verified, then accounts run inside them."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Hebrew Classified Listings",
    "body": "Vehicles, property and goods photographed, specified and written in proper Hebrew."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Yad2 Search & Filters",
    "href": "/ecommerce-seo/",
    "body": "Make, model, area, rooms and terms Israeli buyers actually filter and search by."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Listing Promotion",
    "href": "/ecommerce-ppc/",
    "body": "Shekel pricing against the board, promotion only where the enquiry maths works."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Timing",
    "body": "Holidays, moving season, school year and model-year turns planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Inspection Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Faults shown, scale made legible, daylight instead of filters."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry & Viewing Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Fast Hebrew answers, viewing discipline and negotiation with floors."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Cost per genuine enquiry and per sale, and honest routing between Yad2, marketplaces and direct."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Category demand and asking prices on the board itself",
      "Current business rules, listing and promotion terms",
      "Areas buyers will realistically travel from"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Advert Content",
    "items": [
      "Year, mileage, hand and history for vehicles",
      "Rooms, floor, lift, parking and area for property",
      "Condition, dimensions and faults for goods",
      "Hebrew written by a person, not a translator"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Listing Structure",
    "items": [
      "Filters filled completely and correctly",
      "Stock separated by category and location",
      "Sold items removed the same day",
      "Duplicates and stale adverts cleaned out"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiries and viewings by listing, not views alone",
      "Prices moved when the board moves",
      "Silent listings rewritten or withdrawn",
      "Recurring buyer questions answered in the advert"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Business route and category rules verified first",
    "Stock in Israel, inspectable, paperwork ready",
    "Shekel prices positioned against live listings"
  ],
  [
    "Calls and messages answered fast in Hebrew",
    "Viewings booked with no-show discipline",
    "Cleared funds before anything is released"
  ],
  [
    "Listing and promotion spend reconciled to sales",
    "Staff time counted in every channel report",
    "Scam attempts and time-wasters logged weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact make, model, area and category terms",
    "Every filter a buyer uses, filled in",
    "Hebrew spellings buyers actually type"
  ],
  [
    "Fresh, accurate listings rather than many stale ones",
    "Price inside the range the board believes",
    "Photographs that survive the thumbnail"
  ],
  [
    "Competing dealers and agents tracked",
    "Asking-price movement watched by category",
    "No bait pricing or phantom stock"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion only on correctly priced, complete adverts",
    "Price fixed before visibility, always",
    "Business packages judged on completed sales"
  ],
  [
    "Peaks around holidays, moving and school terms",
    "High-value items featured with full disclosure",
    "Dead listings withdrawn, not promoted"
  ],
  [
    "Fees and staff time in the same model",
    "Budget kept honest against a small market",
    "Measured on sales, never on views"
  ]
];

const healthLists: string[][] = [
  [
    "Listings, removals and account standing monitored",
    "Sold stock taken down promptly",
    "Disclosure kept correct for commercial sellers"
  ],
  [
    "Cleared funds verified in your own account",
    "No codes, links or courier-collection tricks accepted",
    "Handover staffed and documented for valuables"
  ],
  [
    "Israeli tax and invoicing kept correct",
    "Rule and fee changes reviewed as they land",
    "Reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/dub-ind-auto.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open",
    "title": "Vehicles & inspection"
  },
  {
    "img": "/images/dub-ind-home.webp",
    "alt": "A bright living room with a light sofa and garden-facing windows",
    "title": "Property interiors"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A pale living room with sculptural white sofas and armchairs",
    "title": "Furniture listings"
  },
  {
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Colourful headphones and speakers displayed on wooden wall shelves",
    "title": "Secondhand electronics"
  },
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of orange and red clothing inside a bright boutique",
    "title": "Clothing & goods"
  },
  {
    "img": "/images/noon-tile-scale.webp",
    "alt": "A yellow measuring tape photographed close up on black",
    "title": "Dimensions & scale"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A removal truck being unloaded on a city street",
    "title": "Collection & moving"
  },
  {
    "img": "/images/dub-journey-discover.webp",
    "alt": "A woman checking her phone beside a laptop at a desk",
    "title": "Enquiries & calls"
  }
];

const creativeLists: string[][] = [
  [
    "Every side, interior and dashboard for vehicles",
    "Rooms in daylight, floor and outlook for property",
    "Faults photographed before a viewing finds them",
    "Dimensions shown, not just claimed"
  ],
  [
    "Documents and history where they build trust",
    "No wide-angle tricks that viewings punish",
    "Scale context for furniture and appliances",
    "Honest colour on a phone screen"
  ]
];

const journeyLabels = [
  "Board search",
  "Call or message",
  "Inspection",
  "Paid & handed over"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against the live board, with a floor",
      "Negotiation rules agreed before calls start",
      "Stock buyers in that area are hunting"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Faults shown before they are found",
      "Filters and specifications complete",
      "Hebrew that answers the first questions"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Commercial identity disclosed properly",
      "Cleared funds, never screenshots",
      "Paperwork ready at the viewing"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast answers and kept appointments",
      "Items exactly as advertised",
      "Sold listings removed at once"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Verify rules",
  "Photograph & list",
  "Peak enquiries",
  "Reprice",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Israeli Calendar",
    "items": [
      "Jewish holidays, summer moving season, school year, model-year turns",
      "Stock listed before demand, not during it",
      "Phone cover planned for enquiry peaks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Shekel asking prices with negotiation room decided",
      "Promotion only where enquiries justify it",
      "Silent listings repriced or withdrawn"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Enquiry Traffic",
    "items": [
      "Complete adverts leading, bait pricing refused",
      "Areas and categories matched to real demand",
      "No phantom cars or flats, ever"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Sales after fees and staff time",
      "Enquiry quality by category and area",
      "Learnings fed into the next intake"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Business rules, listings, enquiry handling and cost per sale. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Board prices and category demand, plus a model with staff time in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A seasonal calendar, with Yad2, marketplaces and direct decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Hebrew adverts, photographs and payment safety fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Complete listings and selective promotion, at honest small-market scale."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Enquiries, scams and sales monitored weekly, then more stock only where the model works."
  }
];

const fitRows = [
  {
    "goal": "Sell cars without wasted viewings",
    "fit": "History, faults and photographs that pre-qualify buyers."
  },
  {
    "goal": "Move property listings faster",
    "fit": "Real rooms, floor, area and price the board believes."
  },
  {
    "goal": "Clear secondhand stock locally",
    "fit": "Dense local reach without shipping economics."
  },
  {
    "goal": "Stop classifieds scams",
    "fit": "Cleared-funds rules and briefed phone staff."
  },
  {
    "goal": "Use the business route properly",
    "fit": "Dealer and agent rules verified before volume."
  },
  {
    "goal": "Know the true cost per sale",
    "fit": "Fees plus the staff time nobody counts."
  },
  {
    "goal": "Time moving season",
    "fit": "Furniture and flats listed before the rush."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Yad2 for local inspection, marketplaces for shipped scale."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Classifieds-First Thinking",
    "body": "We run Yad2 as enquiries and inspection, not as a checkout marketplace."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "A dense but small market, sized plainly before you budget it."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Hebrew Discipline",
    "body": "Adverts and answers in the language the deal happens in."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Account",
    "body": "Rules, removals and scam attempts monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Holidays and moving season planned while stock can be photographed."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Cost per completed sale drives decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after fees and time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Yad2, regional marketplaces and direct, each used for what it is good at."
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
    "name": "Used-car dealer",
    "sub": "Yad2 — vehicles",
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic inspecting a car engine in a dim workshop",
    "gallery": "Viewings that convert",
    "challenge": "Good cars advertised thinly, viewings wasted on undisclosed faults.",
    "services": "Business route verified, history and fault photography, board-based pricing.",
    "strategy": "Complete Hebrew adverts, fast phone cover, cleared-funds handover.",
    "result": "Better-qualified viewings and firmer prices.",
    "metrics": [
      {
        "value": "Better",
        "label": "Viewings"
      },
      {
        "value": "Firmer",
        "label": "Prices"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      }
    ]
  },
  {
    "name": "Property and furniture seller",
    "sub": "Yad2 — property & home",
    "img": "/images/fur-acquisition.webp",
    "alt": "A styled living room with a beige sofa, armchairs and framed artwork",
    "gallery": "Listed before moving season",
    "challenge": "Flats and furniture listed late, in the dark, without dimensions.",
    "services": "Daylight photography, full specifications and seasonal timing.",
    "strategy": "Stock live before the summer rush, stale listings removed daily.",
    "result": "Faster enquiries and less dead stock.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Enquiries"
      },
      {
        "value": "Less",
        "label": "Dead stock"
      },
      {
        "value": "Cleaner",
        "label": "Listings"
      }
    ]
  },
  {
    "name": "Secondhand goods trader",
    "sub": "Yad2 — goods & clearance",
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing parcels at a desk with a laptop and boxes",
    "gallery": "Time counted honestly",
    "challenge": "Low-value items eating the day in messages, scam attempts weekly.",
    "services": "Intake rules, cost-per-sale analysis and payment safety process.",
    "strategy": "Only worthwhile stock listed, screenshots never accepted as payment.",
    "result": "Safer sales and a saner working day.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Sales"
      },
      {
        "value": "Less",
        "label": "Wasted time"
      },
      {
        "value": "Clearer",
        "label": "Net"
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
    <div className="yd2-card-head">
      <span className="yd2-tile yd2-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="yd2-list-card">
      <div className="yd2-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function Yad2SellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero yd2-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Yad2 Seller Management</Pill>
              <h1>Yad2 Seller Management for Classifieds in Israel</h1>
              <p className="lead">Yad2 is where Israel lists cars, flats, furniture and secondhand goods — in Hebrew, in shekels, and overwhelmingly person to person. There is no checkout or escrow to hide behind: a buyer calls, inspects, negotiates and pays you directly, which makes advert honesty, phone cover and payment safety the whole operation. The market is dense enough that good stock finds buyers quickly, and small enough that nobody should sell you national scale. We run it as the excellent local enquiries channel it is, with business rules verified before commercial volume.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row yd2-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Yad2 audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="yd2-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aut-catalog.webp"
                  alt="A silver classic car parked in a warehouse lined with shelving"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="yd2-hero-stats">
                {heroStats.map((s) => (
                  <div className="yd2-hero-stat" key={s.label}>
                    <span className="yd2-hero-stat-icon">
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
      <section className="section yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Yad2 seller challenges we solve</h2>
            <p className="lead">Most losses here are wasted viewings, unanswered calls and payment tricks dressed up as marketing problems. Israeli buyers compare your advert with the identical ones beside it, drive to inspect, and walk away from surprises.</p>
          </div>
          <div className="yd2-prob-grid">
            {problems.map((pr) => (
              <article className="yd2-prob-card" key={pr.title}>
                <span className="yd2-tile yd2-tile-orange yd2-tile-lg">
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
      <section className="section section-soft yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Yad2 services</h2>
            <p className="lead">Eight services in the order classifieds judge you: the business route and Hebrew adverts first, then pricing, seasons and channel mix.</p>
          </div>
          <div className="yd2-services-grid">
            {services.map((sv) => (
              <article className="yd2-service-card" key={sv.num}>
                <p className="yd2-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="yd2-closing">Comparing classifieds and regional channels? See <Link href="/dubizzle-seller-management/">dubizzle</Link>, <Link href="/opensooq-seller-management/">OpenSooq</Link>, <Link href="/olx-seller-management/">OLX</Link> and <Link href="/facebook-marketplace-seller-management/">Facebook Marketplace</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds operations, calls &amp; viewings</h2>
            <p className="lead">Daily operations for enquiries — stock inspectable in Israel, calls answered in Hebrew, viewings kept, and nothing released before funds clear.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="yd2-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a payment-safety gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Advert, filter &amp; disclosure optimization</h2>
            <p className="lead">Make, mileage, rooms, floor, dimensions and faults are the advert. In classifieds, a missing fact is not a conversion leak; it is a wasted drive across town.</p>
          </div>
          <div className="yd2-ops-grid">
            {catalogCards.map((c) => (
              <article className="yd2-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="yd2-closing">On many accounts we review, the real price list lives in one person's head and the board has moved since. Writing it down against live listings is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Yad2 search &amp; local discovery</h2>
            <p className="lead">Discovery is filters and area. Buyers narrow by model, rooms and distance, so complete fields and believable prices matter more than volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="yd2-closing">Board search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Yad2 pricing, promotion &amp; enquiry costs</h2>
            <p className="lead">Visibility matters less than a shekel price the board believes and a phone that is answered while the buyer is still interested.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="yd2-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, enquiry economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Inspection photography &amp; creative</h2>
            <p className="lead">Photographs are the pre-inspection. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="yd2-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="yd2-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="yd2-bullets-card">
            <div className="yd2-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="yd2-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section yd2-page yd2-navy">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from board search to safe handover</h2>
            <p className="lead">Conversion is being the seller whose advert is believed, whose phone is answered, and whose car or flat matches the photographs.</p>
          </div>
          <div className="yd2-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="yd2-journey-item">
                <h4 className="yd2-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right yd2-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="yd2-conv-grid">
            {conversionCards.map((c) => (
              <article className="yd2-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list yd2-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="yd2-closing yd2-closing-navy">An honest fault photographed well is worth more than a perfect claim a viewing disproves. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, scams &amp; account performance</h2>
            <p className="lead">The monitoring layer. Removals, stale listings, scam attempts and account standing affect sales far more than views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Holidays, moving season &amp; local peaks</h2>
            <p className="lead">The calendar runs on Jewish holidays, summer moving season, the school year and model-year turns — planned with stock photographed before demand.</p>
          </div>
          <div className="yd2-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="yd2-timeline-item">
                <h4 className="yd2-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right yd2-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="yd2-ops-grid">
            {campaignCards.map((c) => (
              <article className="yd2-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="yd2-closing">Season peaks are won on stock listed weeks earlier, not on furniture photographed during moving week.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Yad2 growth process</h2>
            <p className="lead">Six steps, with business rules and payment safety deliberately first. Promoting listings that waste viewings is effort spent in the wrong order.</p>
          </div>
          <div className="yd2-steps-grid">
            {steps.map((st) => (
              <article className="yd2-step-card" key={st.num}>
                <p className="yd2-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="yd2-closing">Listing more items only helps if each one pays for the calls it generates. Rules and net per sale come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Yad2 services by business goal</h2>
            <p className="lead">Start from the outcome: qualified viewings, property moved, or secondhand stock cleared without illusions about scale.</p>
          </div>
          <div className="yd2-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`yd2-compare-row${i % 2 === 1 ? " yd2-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Yad2</h2>
            <p className="lead">Eight reasons you can check. Ask us which stock we would refuse to list at all, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="yd2-why-grid">
            {whyUs.map((w) => (
              <article className="yd2-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Yad2 results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for vehicles, property and secondhand goods — directional outcomes only, never guaranteed sales, prices or enquiry volumes. Full write-ups on the case studies page.</p>
          </div>
          <div className="yd2-case-grid">
            {cases.map((c) => (
              <article className="yd2-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="yd2-case-sub">{c.sub}</p>
                <Image className="yd2-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="yd2-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="yd2-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="yd2-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="yd2-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="yd2-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="yd2-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="yd2-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row yd2-case-btns">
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
      <section className="section yd2-page">
        <div className="container">
          <div className="yd2-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Yad2 FAQs</h2>
            <p className="lead">Eight questions that come up in most Yad2 conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section yd2-page final-cta-blue yd2-cta">
        <div className="container">
          <h2>Sell locally in Israel, with your eyes open</h2>
          <p className="lead">Book a Yad2 audit. We will review your business route, Hebrew adverts, board pricing, enquiry handling, scam exposure and cost per completed sale, and tell you which stock belongs here, which belongs on a shipped marketplace, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row yd2-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Yad2 audit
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
