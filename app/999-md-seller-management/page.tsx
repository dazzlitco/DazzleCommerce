import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "999.md Seller Management | Moldova Classifieds",
  description: "999.md seller management for Moldova: Romanian and Russian listings, Chișinău-first classifieds, honest condition, local payment and delivery, scam prevention, and small-market economics counted plainly.",
  alternates: { canonical: "https://dazzlecommerce.com/999-md-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/999-md-seller-management/",
    siteName: "Dazzle Commerce",
    title: "999.md Seller Management | Moldova Classifieds",
    description: "999.md seller management for Moldova: Romanian and Russian listings, Chișinău-first classifieds, honest condition, local payment and delivery, scam prevention, and small-market economics counted plainly.",
  },
  twitter: {
    card: "summary_large_image",
    title: "999.md Seller Management | Moldova Classifieds",
    description: "999.md seller management for Moldova: Romanian and Russian listings, Chișinău-first classifieds, honest condition, local payment and delivery, scam prevention, and small-market economics counted plainly.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is 999.md, exactly?",
    "a": "Moldova's best-known classifieds board: consumer goods alongside cars, property, jobs and services, mostly local sellers and small businesses posting adverts that buyers answer by message or phone. It is not a checkout marketplace with a basket and platform escrow as the default assumption, so trust, inspection and handover have to be organised by the seller."
  },
  {
    "q": "Can a business sell here, or is it only private adverts?",
    "a": "Businesses do list, and in a country this size classifieds often are the shop window. Account types, advert limits and commercial rules change, so we verify the current terms first, then decide which lines deserve business listings and which belong in your own store or a Romanian channel."
  },
  {
    "q": "Romanian or Russian?",
    "a": "Both, deliberately. Romanian is the primary language and Russian remains widely searched, especially for electronics, cars and parts. We write the main listing in proper Romanian, add the Russian terms buyers genuinely type, and make sure whoever answers calls can handle both."
  },
  {
    "q": "How big is the opportunity, honestly?",
    "a": "Small, and concentrated. Chișinău carries much of the demand, and outside the capital delivery cost and inspection distance decide sales. That can be excellent for furniture, appliances, phones, parts and local services with good margins. It will not absorb container-load thinking, and budgets should be sized to Moldova, not to its neighbours."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect free or low-cost basic posting in many categories with paid options for promotion, raising or highlighting adverts and business packages, under current terms that vary by category. We model promotion per advert against margin and actual calls, because boosting everything in a small market is how classifieds budgets quietly die."
  },
  {
    "q": "What about scams?",
    "a": "Classifieds scams are predictable: fake payment confirmations, courier links asking for card details, overpayment, and buyers who want goods sent before money exists. We keep communication traceable, never enter card details into a link a buyer sent, verify transfers in the bank itself, and prefer inspected, paid handover for valuable items."
  },
  {
    "q": "How do payment and delivery work?",
    "a": "Locally and by agreement: collection, cash or bank transfer, local couriers and intercity transport where it makes sense, in Moldovan leu. State delivery areas, cost and inspection terms in the advert. Ambiguity here creates the no-shows and arguments that eat a small team's week."
  },
  {
    "q": "Should we also sell into Romania?",
    "a": "Often yes, but as a separate decision with its own customs, tax, delivery and returns maths — not by pretending a 999.md advert reaches Iași. We route lines between Moldova classifieds, your own store and Romanian marketplaces on net margin."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bullhorn",
    "value": "Classifieds",
    "label": "Goods, cars, property"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "RO + RU",
    "label": "Romanian & Russian"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Chișinău-first",
    "label": "Small national market"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Meet safely",
    "label": "Inspect, then pay"
  }
];

const heroChecks = [
  "Romanian first, Russian where buyers actually search — titles and keywords written for both, never machine-translated word salad",
  "Chișinău-first logistics with the rest of Moldova priced honestly: collection, local couriers and cash-or-transfer handover agreed before dispatch",
  "Small-market maths: listing and promotion costs, call handling and no-shows counted per sale, with no imported volume fantasy"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "One language only",
    "body": "Romanian buyers or Russian searchers quietly missed."
  },
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Condition by optimism",
    "body": "Scratches and faults discovered at the meeting, sale lost."
  },
  {
    "icon": "fa-solid fa-phone-slash",
    "title": "Calls unanswered",
    "body": "Classifieds buyers ring the next advert within minutes."
  },
  {
    "icon": "fa-solid fa-link",
    "title": "Fake courier links",
    "body": "Card details entered into a page a stranger sent."
  },
  {
    "icon": "fa-solid fa-city",
    "title": "Chișinău assumed everywhere",
    "body": "Delivery to the districts unpriced and unplanned."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price without a floor",
    "body": "Bargaining conceded advert by advert, margin gone."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Dark room photographs",
    "body": "A phone, sofa or fridge nobody can actually judge."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Duplicate adverts",
    "body": "The same item reposted until moderation objects."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Sold items still listed",
    "body": "Calls wasted on stock that left last week."
  },
  {
    "icon": "fa-solid fa-money-bill-wave",
    "title": "Payment taken on trust",
    "body": "Screenshots accepted instead of money in the bank."
  },
  {
    "icon": "fa-solid fa-arrow-trend-up",
    "title": "Everything boosted",
    "body": "Promotion spend with no calls-per-leu ever measured."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Romania-sized expectations",
    "body": "Budgets set for a market Moldova is not."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "999.md Account & Advert Management",
    "href": "/ecommerce-management/",
    "body": "Account type, category rules and moderation checked, adverts kept current and sold stock removed."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Bilingual Listing Content",
    "body": "Romanian adverts with the Russian search terms buyers use, condition and terms stated plainly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "999.md Search & Category Placement",
    "href": "/ecommerce-seo/",
    "body": "Correct categories, attributes and titles for how Moldovans actually search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion & Leu Pricing",
    "href": "/ecommerce-ppc/",
    "body": "Raising and highlighting bought per advert on margin, with bargaining floors set in advance."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Timing",
    "body": "Heating before winter, garden and renovation in spring, school and holidays planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Classifieds Photography",
    "href": "/ecommerce-creative-content/",
    "body": "Daylight, flaws shown, model plates and scale — photographs that pre-answer the phone call."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Call & Handover Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Fast bilingual answers, inspection terms and safe meeting or delivery routines."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Calls and sales per leu of promotion, routed honestly between 999.md, direct and Romania."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Category demand for phones, furniture, appliances and parts in Moldova",
      "Current rules, fees and commercial terms verified live",
      "Seasonal timing around winter heating, spring renovation, school start and the holidays"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact models, attributes and specifications",
      "Condition, faults and terms stated before the call",
      "Location and delivery basis clear from Chișinău outward",
      "Warranty or inspection position in plain words"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Advert Structure",
    "items": [
      "Correct categories, no duplicate reposting",
      "Stock located so dispatch or handover is fast",
      "Chișinău and regional offers separated where terms differ",
      "Dead listings repriced or taken down"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Calls, viewings and sales by category",
      "Prices reviewed as seasons and exchange rates move",
      "Weak listings rewritten before they are promoted",
      "Errors traced to content, stock or service and fixed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Stock accurate and located in Moldova",
    "Moldovan leu pricing with fees and service time included",
    "Listings current; sold or unavailable items removed"
  ],
  [
    "Calls and messages answered fast, in the buyer's language",
    "Inspection and handover agreed before goods move",
    "Valuable items documented before dispatch"
  ],
  [
    "Fees, promotion, delivery and losses reconciled",
    "Reporting on calls, sales and net per advert",
    "Exceptions — disputes, scams, no-shows — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact model, category and attribute terms",
    "Local-language keywords buyers genuinely type",
    "Seasonal words matched to real demand"
  ],
  [
    "Price positioned against local and imported alternatives",
    "Fresh, available stock before the season turns",
    "Honest location and delivery basis"
  ],
  [
    "Competing sellers tracked category by category",
    "Season and currency shifts watched",
    "No keyword stuffing, duplicates or bait prices"
  ]
];

const paidLists: string[][] = [
  [
    "Raising and highlighting bought per advert, on margin",
    "Price and content fixed before visibility, always",
    "Seasonal demand met with stock, not adverts alone"
  ],
  [
    "Campaigns around winter heating, spring renovation, school start and the holidays",
    "Strong lines featured honestly",
    "Slow stock repriced or removed, not promoted"
  ],
  [
    "Fees, delivery, time and losses in the Moldovan leu model",
    "Budget kept honest against Moldova's scale",
    "Measured on calls and sales, never on views"
  ]
];

const healthLists: string[][] = [
  [
    "Disputes, no-shows and moderation warnings monitored",
    "Condition or specification claims logged by category",
    "Counterfeit or undocumented stock refused, never listed"
  ],
  [
    "Payment verified in the bank; no links from buyers",
    "Scam patterns briefed to whoever answers the phone",
    "Valuable shipments and handovers documented"
  ],
  [
    "Tax and invoicing position kept correct in Moldova",
    "Fee and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones and small speakers on slatted wooden retail shelves",
    "title": "Phones & electronics"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A grey sectional sofa in a living room with large garden windows",
    "title": "Furniture in situ"
  },
  {
    "img": "/images/ebay-tile-scale.webp",
    "alt": "A yellow tape measure and metal rulers on a white surface",
    "title": "Measurements shown"
  },
  {
    "img": "/images/trk-desk.webp",
    "alt": "A calculator, glasses and notebook on a white desk",
    "title": "Leu pricing"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique with a staircase",
    "title": "Clothing & resale"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery truck being unloaded with boxed furniture on a street",
    "title": "Local delivery"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a fashion shopping app",
    "title": "Phone-first buyers"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Hands packing a parcel beside a laptop and checklist",
    "title": "Safe dispatch"
  }
];

const creativeLists: string[][] = [
  [
    "Clean main image of the actual offer",
    "Detail, labels and specifications close up",
    "Scale and dimensions shown, not implied",
    "Colour kept truthful on a phone screen"
  ],
  [
    "Every fault photographed in honest light",
    "Accessories and what is included made explicit",
    "No stock image standing in for condition",
    "Consistent set across the whole account"
  ]
];

const journeyLabels = [
  "Category search",
  "Call or message",
  "Inspection",
  "Paid handover"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against local and imported alternatives, with a floor",
      "Bargaining handled with rules, not panic",
      "Categories Moldova buyers are actually hunting"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Faults shown before they are found",
      "Real dimensions and included items",
      "Descriptions that answer the first questions"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Payment verified safely, every time",
      "Warranty or inspection terms in plain words",
      "Disputes met with records, not memory"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast dispatch or handover from Chișinău",
      "Items exactly as described",
      "Reputation protected sale by sale"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Photograph",
  "List bilingually",
  "Season peak",
  "Bargain & clear",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Calendar",
    "items": [
      "Winter heating, spring renovation, school start and the holidays",
      "Stock ready before demand, not during it",
      "Photography and staffing capacity planned"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Moldovan leu pricing with fee and delivery floors",
      "Bargaining floors and seasonal markdowns",
      "Bundles or clearance for lines that stop moving"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Demand & Traffic",
    "items": [
      "Proven categories leading",
      "Availability advertised only when real",
      "No bait prices or phantom stock"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after fees, delivery, time and losses",
      "Calls and sales by category",
      "Learnings fed into the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account rules, adverts, call handling, scams and net reviewed. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category demand in Moldova and a model with fees, delivery and time in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A seasonal calendar, with 999.md, direct and other channels decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Condition, language and handover routines fixed before promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal selling at Moldova's honest scale, visibility only where it pays."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Performance, disputes and net monitored weekly, then more stock only where the model works."
  }
];

const fitRows = [
  {
    "goal": "Stop wasted viewings",
    "fit": "Faults, dimensions and terms in the advert, in two languages."
  },
  {
    "goal": "Reach Russian searchers",
    "fit": "Real Russian keywords, not translated salad."
  },
  {
    "goal": "Make promotion pay",
    "fit": "Boosting bought per margin and measured in calls."
  },
  {
    "goal": "Avoid payment scams",
    "fit": "Bank-verified money, never a buyer's link."
  },
  {
    "goal": "Sell outside Chișinău",
    "fit": "District delivery priced before the phone rings."
  },
  {
    "goal": "Hold price while bargaining",
    "fit": "Floors set in advance, concessions traded not given."
  },
  {
    "goal": "Clear seasonal stock",
    "fit": "Heating and renovation listed before the season."
  },
  {
    "goal": "Choose the right country",
    "fit": "999.md for Moldova, Romania handled as its own channel."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Classifieds-First Thinking",
    "body": "We run 999.md as local classifieds, not as a checkout marketplace."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "No big-market promises for Moldova; we say the ceiling plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Discipline",
    "body": "Wear and terms told before the phone rings."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Reputation",
    "body": "Disputes, scams and service failures monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Seasons planned while stock can still be secured."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Calls and net per advert drive decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after fees, delivery and time in Moldovan leu — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "999.md, your own store and regional channels, each used for what it is good at."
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
    "name": "Furniture and appliance seller",
    "sub": "999.md — home goods, Chișinău",
    "img": "/images/aus-ind-home.webp",
    "alt": "A grey sofa and black coffee table in a sunlit living room",
    "gallery": "Condition before the journey",
    "challenge": "Good stock, vague adverts, and buyers travelling across the city to discover faults.",
    "services": "Bilingual adverts, flaw photography and delivery terms stated up front.",
    "strategy": "Dimensions, model plates and district delivery prices in every listing; sold items removed daily.",
    "result": "Fewer wasted viewings and firmer prices.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Wasted viewings"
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
    "name": "Phone and electronics shop",
    "sub": "999.md — electronics",
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Colourful headphones displayed on a slatted wooden wall",
    "gallery": "Calls that convert",
    "challenge": "Dozens of near-identical phone adverts, promotion bought on everything, scams weekly.",
    "services": "Model-exact titles, promotion per margin and a payment-safety routine.",
    "strategy": "Romanian and Russian search terms, battery and condition stated, bank-verified payment only.",
    "result": "Better calls per leu and calmer handovers.",
    "metrics": [
      {
        "value": "Better",
        "label": "Calls per leu"
      },
      {
        "value": "Fewer",
        "label": "Scam losses"
      },
      {
        "value": "Cleaner",
        "label": "Adverts"
      }
    ]
  },
  {
    "name": "Local retailer testing classifieds",
    "sub": "999.md — business listings",
    "img": "/images/ecommerce-audit-marketplace.webp",
    "alt": "A warehouse worker sealing a cardboard parcel with tape",
    "gallery": "Small market, right size",
    "challenge": "A Romania-sized budget pointed at Moldova with no call tracking.",
    "services": "Category audit, net-per-sale model and channel routing.",
    "strategy": "Only margin-carrying lines listed and promoted; the rest kept direct or sent to Romania properly.",
    "result": "Honest spend and sales the team can service.",
    "metrics": [
      {
        "value": "Honest",
        "label": "Spend"
      },
      {
        "value": "Clearer",
        "label": "Routing"
      },
      {
        "value": "Less",
        "label": "Waste"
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
    <div className="nmd-card-head">
      <span className="nmd-tile nmd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="nmd-list-card">
      <div className="nmd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function NineNineNineMdSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero nmd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">999.md Seller Management</Pill>
              <h1>999.md Seller Management for Classifieds in Moldova</h1>
              <p className="lead">999.md is where Moldova looks first: phones, furniture, appliances, cars, property and jobs sharing one classifieds board, written in Romanian and Russian and heavily centred on Chișinău. That mixture is the opportunity and the trap. A business listing sits beside a neighbour clearing a flat, buyers expect to call, bargain and inspect, and the whole country is a small market — so volume promises borrowed from Romania or Ukraine do not survive contact with it. We run 999.md as local classifieds: bilingual listings, condition stated before the phone rings, leu pricing, safe handover, and paid visibility only where the margin can carry it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row nmd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a 999.md audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="nmd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ebay-hero.webp"
                  alt="Rails of assorted clothing and framed pictures inside a vintage resale shop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="nmd-hero-stats">
                {heroStats.map((s) => (
                  <div className="nmd-hero-stat" key={s.label}>
                    <span className="nmd-hero-stat-icon">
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
      <section className="section nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>999.md seller challenges we solve</h2>
            <p className="lead">Most 999.md losses are not visibility problems. They are one-language adverts, optimistic condition, unanswered calls and unsafe handover — in a market small enough that a bad reputation travels by name.</p>
          </div>
          <div className="nmd-prob-grid">
            {problems.map((pr) => (
              <article className="nmd-prob-card" key={pr.title}>
                <span className="nmd-tile nmd-tile-orange nmd-tile-lg">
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
      <section className="section section-soft nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our 999.md services</h2>
            <p className="lead">Eight services in the order classifieds judge you: account and category rules, bilingual adverts, then calls, handover and promotion discipline.</p>
          </div>
          <div className="nmd-services-grid">
            {services.map((sv) => (
              <article className="nmd-service-card" key={sv.num}>
                <p className="nmd-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="nmd-closing">Selling beyond Moldova too? Compare <Link href="/olx-seller-management/">OLX</Link>, <Link href="/emag-seller-management/">eMAG</Link>, <Link href="/facebook-marketplace-seller-management/">Facebook Marketplace</Link> and <Link href="/avito-seller-management/">Avito</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds operations, Chișinău first</h2>
            <p className="lead">Daily operations for adverts that live or die by the phone: stock current, calls answered in two languages, handover safe, and sold items taken down the same day.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="nmd-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to how Moldova actually buys.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Advert, condition & attribute optimization</h2>
            <p className="lead">Category, attributes, condition and location are the advert. On a board where buyers inspect in person, an omitted fault is not a conversion leak; it is a wasted journey and a name remembered.</p>
          </div>
          <div className="nmd-ops-grid">
            {catalogCards.map((c) => (
              <article className="nmd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nmd-closing">On many accounts we review, the real standards live in one person's head. Writing them down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>999.md search & category discovery</h2>
            <p className="lead">Discovery is category browsing plus Romanian and Russian keywords, filtered by place and price. Exact model names and honest locations beat advert volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="nmd-closing">Platform search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>999.md promotion, pricing & bargaining</h2>
            <p className="lead">Paid raising helps a good advert and merely exposes a bad one. Leu price, a bargaining floor and promotion per margin come first.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="nmd-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, honest local economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Classifieds photography & creative</h2>
            <p className="lead">Photographs are the inspection before the inspection. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="nmd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="nmd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="nmd-bullets-card">
            <div className="nmd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="nmd-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section nmd-page nmd-navy">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from advert view to paid handover</h2>
            <p className="lead">Conversion is being the seller who answers, describes faults before they are found, and hands over exactly what was advertised.</p>
          </div>
          <div className="nmd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="nmd-journey-item">
                <h4 className="nmd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right nmd-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nmd-conv-grid">
            {conversionCards.map((c) => (
              <article className="nmd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list nmd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="nmd-closing nmd-closing-navy">In a small market, being believed is worth more than being boosted. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Scams, moderation & seller reputation</h2>
            <p className="lead">The monitoring layer. Fake payment links, moderation warnings and no-shows cost more than any promotion package saves.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons & Moldovan demand peaks</h2>
            <p className="lead">The calendar runs on heating and renovation, school, harvest-time budgets and the holidays — with stock photographed before the season, not during it.</p>
          </div>
          <div className="nmd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="nmd-timeline-item">
                <h4 className="nmd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right nmd-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nmd-ops-grid">
            {campaignCards.map((c) => (
              <article className="nmd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nmd-closing">Season peaks are won on stock ready weeks earlier, not on promotion bought during the rush.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our 999.md growth process</h2>
            <p className="lead">Six steps, with rules, honesty and local maths deliberately first. Promoting listings that lose money is effort spent in the wrong order.</p>
          </div>
          <div className="nmd-steps-grid">
            {steps.map((st) => (
              <article className="nmd-step-card" key={st.num}>
                <p className="nmd-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="nmd-closing">More listings only help if each one pays. Standards and net per sale come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>999.md services by business goal</h2>
            <p className="lead">Start from the outcome: fewer disputes, safer payment, or a channel sized honestly to Moldova.</p>
          </div>
          <div className="nmd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`nmd-compare-row${i % 2 === 1 ? " nmd-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for 999.md</h2>
            <p className="lead">Eight reasons you can check. Ask us which stock we would refuse to list here at all, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="nmd-why-grid">
            {whyUs.map((w) => (
              <article className="nmd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>999.md results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for Moldova sellers — directional outcomes only, never guaranteed sales, prices or ratings. Full write-ups on the case studies page.</p>
          </div>
          <div className="nmd-case-grid">
            {cases.map((c) => (
              <article className="nmd-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="nmd-case-sub">{c.sub}</p>
                <Image className="nmd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="nmd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="nmd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="nmd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="nmd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="nmd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="nmd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="nmd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row nmd-case-btns">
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
      <section className="section nmd-page">
        <div className="container">
          <div className="nmd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>999.md FAQs</h2>
            <p className="lead">Eight questions that come up in most 999.md conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section nmd-page final-cta-blue nmd-cta">
        <div className="container">
          <h2>Sell in Moldova at Moldova's real scale</h2>
          <p className="lead">Book a 999.md audit. We will review account and category rules, bilingual adverts, condition, promotion spend, call handling, scam exposure and handover, and tell you which lines belong here, which belong direct or in Romania, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row nmd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a 999.md audit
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
