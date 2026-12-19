import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tap.az Seller Management | Azerbaijan Classifieds",
  description: "Tap.az seller management for Azerbaijan: Azerbaijani and Russian listings, Baku-first classifieds, manat pricing, honest condition, local delivery, scam prevention and realistic scale.",
  alternates: { canonical: "https://dazzlecommerce.com/tap-az-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tap-az-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Tap.az Seller Management | Azerbaijan Classifieds",
    description: "Tap.az seller management for Azerbaijan: Azerbaijani and Russian listings, Baku-first classifieds, manat pricing, honest condition, local delivery, scam prevention and realistic scale.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tap.az Seller Management | Azerbaijan Classifieds",
    description: "Tap.az seller management for Azerbaijan: Azerbaijani and Russian listings, Baku-first classifieds, manat pricing, honest condition, local delivery, scam prevention and realistic scale.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Tap.az, exactly?",
    "a": "Azerbaijan's broad classifieds site for goods and services — electronics, home, clothing, children's items, business equipment and more — while vehicles and property have their own well-known specialised boards. Treat it as adverts plus phone calls, not as a checkout marketplace holding your money safely by default."
  },
  {
    "q": "Azerbaijani or Russian?",
    "a": "Azerbaijani first, in correct Latin script with the letters buyers actually use, plus Russian keywords in categories where Russian search remains common. Sloppy transliteration makes a business look careless before the first call, and call handling should cover both languages."
  },
  {
    "q": "How do Turkish marketplaces affect selling here?",
    "a": "Buyers compare your manat price with what a Turkish site plus delivery might cost, fairly or not. Local sellers win on stock in Baku today, inspection, clear warranty position and easy exchange. If your advert hides those advantages, you are just the more expensive screenshot."
  },
  {
    "q": "Can a business scale on Tap.az?",
    "a": "Steadily, within a Baku-centred market. Electronics accessories, furniture, appliances, equipment and services can do well; national volume outside the capital needs delivery economics that many lines cannot carry. We plan to Azerbaijan's size and route scale ambitions to your store or regional channels."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect basic posting that may be free or paid by category, with paid raising, highlighting, promotion or shop and business options under current terms. Rules change, so we verify them live and buy visibility per advert against margin and measured calls."
  },
  {
    "q": "What scams are common?",
    "a": "Fake bank or courier links, transfer screenshots, overpayment, and buyers insisting goods travel to another city before payment clears. Also sellers' photographs reused by fraudsters. We watermark where sensible, verify money in the bank, and hand valuable items over inspected and paid."
  },
  {
    "q": "How do payment and delivery work?",
    "a": "Cash or bank transfer in Azerbaijani manat, collection and couriers in Baku, and intercity delivery where cost and inspection terms are agreed first. State who pays delivery if the buyer refuses at the door; that one sentence prevents most arguments."
  },
  {
    "q": "Do we need stock in Azerbaijan?",
    "a": "For goods, effectively yes. Classifieds buyers want the item, the inspection and the person. A remote advert with long shipping competes badly with both local sellers and Turkish sites, and commercial selling needs the correct local tax position."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bullhorn",
    "value": "Classifieds",
    "label": "Goods & services"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "AZ + RU",
    "label": "Azerbaijani & Russian"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Baku-first",
    "label": "Regions priced"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Inspect & pay",
    "label": "No buyer links"
  }
];

const heroChecks = [
  "Azerbaijani listings written properly, Russian terms added where buyers search them, and Turkish-price comparisons answered in the advert",
  "Baku-first stock and handover, with Ganja, Sumqayit and the regions priced for real delivery rather than assumed",
  "Manat margin after promotion, calls, no-shows and bargaining — with scam routines that never depend on a buyer's link"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "Careless Azerbaijani",
    "body": "Missing letters and Russian-only adverts signalling carelessness."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Turkish price unanswered",
    "body": "Local advantages never stated, margin argued away."
  },
  {
    "icon": "fa-solid fa-phone-slash",
    "title": "Calls missed at peak",
    "body": "The next advert answers and makes the sale."
  },
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Faults saved for inspection",
    "body": "A trip across Baku ending without a deal."
  },
  {
    "icon": "fa-solid fa-link",
    "title": "Fake bank links",
    "body": "Card details given to a page a buyer supplied."
  },
  {
    "icon": "fa-solid fa-city",
    "title": "Regions as an afterthought",
    "body": "Ganja delivery invented during the phone call."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Catalogue photos only",
    "body": "Stock images where buyers want the actual item."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Photographs stolen",
    "body": "Fraudsters reusing your adverts to take deposits."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Sold items lingering",
    "body": "Calls and trust spent on stock that has gone."
  },
  {
    "icon": "fa-solid fa-arrow-trend-up",
    "title": "Boosting without measurement",
    "body": "Promotion renewed because it feels like marketing."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Warranty left vague",
    "body": "The local advantage hidden until a dispute."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Trendyol-sized plans",
    "body": "Volume targets a Baku board cannot carry."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Tap.az Account & Advert Management",
    "href": "/ecommerce-management/",
    "body": "Category and moderation rules verified, adverts current, sold stock removed."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Azerbaijani & Russian Listing Content",
    "body": "Correct Azerbaijani with Russian search terms, condition and warranty stated."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Tap.az Search & Category Placement",
    "href": "/ecommerce-seo/",
    "body": "Exact models, attributes and Baku or regional locations buyers filter by."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion & Manat Pricing",
    "href": "/ecommerce-ppc/",
    "body": "Visibility per margin, bargaining floors and Turkish comparisons answered."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Timing",
    "body": "Air conditioning before summer, heating, school, Novruz and New Year planned."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Classifieds Photography",
    "href": "/ecommerce-creative-content/",
    "body": "The actual item in daylight, flaws and model plates, protected where sensible."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Call & Handover Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Fast bilingual answers, inspection terms and safe payment routines."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Calls per manat, routed between Tap.az, direct and Turkish channels."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Category demand for electronics, furniture, appliances and equipment in Azerbaijan",
      "Current rules, fees and commercial terms verified live",
      "Seasonal timing around summer cooling, school start, Novruz and New Year"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact models, attributes and specifications",
      "Condition, faults and terms stated before the call",
      "Location and delivery basis clear from Baku outward",
      "Warranty or inspection position in plain words"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Advert Structure",
    "items": [
      "Correct categories, no duplicate reposting",
      "Stock located so dispatch or handover is fast",
      "Baku and regional offers separated where terms differ",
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
    "Stock accurate and located in Azerbaijan",
    "Azerbaijani manat pricing with fees and service time included",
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
    "Campaigns around summer cooling, school start, Novruz and New Year",
    "Strong lines featured honestly",
    "Slow stock repriced or removed, not promoted"
  ],
  [
    "Fees, delivery, time and losses in the Azerbaijani manat model",
    "Budget kept honest against Azerbaijan's scale",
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
    "Tax and invoicing position kept correct in Azerbaijan",
    "Fee and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Colourful headphones displayed on a slatted wooden wall",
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
    "title": "Dimensions shown"
  },
  {
    "img": "/images/trk-desk.webp",
    "alt": "A calculator, glasses and notebook on a white desk",
    "title": "Manat pricing"
  },
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and speakers on shelves in an audio store",
    "title": "Audio & accessories"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery truck being unloaded with boxed furniture on a street",
    "title": "Regional delivery"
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
  "Call",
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
      "Categories Azerbaijan buyers are actually hunting"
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
      "Fast dispatch or handover from Baku",
      "Items exactly as described",
      "Reputation protected sale by sale"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Photograph",
  "List in Azerbaijani",
  "Season peak",
  "Bargain & clear",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Calendar",
    "items": [
      "Summer cooling, school start, Novruz and New Year",
      "Stock ready before demand, not during it",
      "Photography and staffing capacity planned"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Azerbaijani manat pricing with fee and delivery floors",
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
    "body": "Category demand in Azerbaijan and a model with fees, delivery and time in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A seasonal calendar, with Tap.az, direct and other channels decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Condition, language and handover routines fixed before promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal selling at Azerbaijan's honest scale, visibility only where it pays."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Performance, disputes and net monitored weekly, then more stock only where the model works."
  }
];

const fitRows = [
  {
    "goal": "Beat the Turkish screenshot",
    "fit": "Stock today, inspection and warranty stated plainly."
  },
  {
    "goal": "Write Azerbaijani properly",
    "fit": "Correct script, Russian terms where they earn their place."
  },
  {
    "goal": "Stop failed inspections",
    "fit": "Actual item, flaws and dimensions up front."
  },
  {
    "goal": "Refuse link scams",
    "fit": "Money verified in the bank, never via a buyer."
  },
  {
    "goal": "Protect your adverts",
    "fit": "Photography and details fraudsters cannot easily reuse."
  },
  {
    "goal": "Sell to the regions",
    "fit": "Delivery and refusal terms agreed before dispatch."
  },
  {
    "goal": "Make promotion prove calls",
    "fit": "Visibility per margin, reviewed advert by advert."
  },
  {
    "goal": "Plan to Azerbaijan's size",
    "fit": "Tap.az for local demand, scale routed elsewhere."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Classifieds-First Thinking",
    "body": "We run Tap.az as local classifieds, not as a checkout marketplace."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "No big-market promises for Azerbaijan; we say the ceiling plainly."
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
    "body": "Proceeds after fees, delivery and time in Azerbaijani manat — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Tap.az, your own store and regional channels, each used for what it is good at."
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
    "name": "Baku electronics seller",
    "sub": "Tap.az — phones & accessories",
    "img": "/images/trk-team.webp",
    "alt": "Colleagues reviewing charts together in an office",
    "gallery": "Local advantage stated",
    "challenge": "Good stock losing calls to Turkish price screenshots and vague warranty.",
    "services": "Model-exact Azerbaijani adverts, warranty and same-day handover made explicit.",
    "strategy": "Promotion only on margin lines; bank-verified payment, no buyer links.",
    "result": "Firmer prices and cleaner calls.",
    "metrics": [
      {
        "value": "Firmer",
        "label": "Prices"
      },
      {
        "value": "Cleaner",
        "label": "Calls"
      },
      {
        "value": "Safer",
        "label": "Payment"
      }
    ]
  },
  {
    "name": "Furniture and appliance shop",
    "sub": "Tap.az — home goods",
    "img": "/images/aus-ind-home.webp",
    "alt": "A grey sofa and black coffee table in a sunlit living room",
    "gallery": "Inspection without drama",
    "challenge": "Stock photos, hidden wear and failed viewings across Baku.",
    "services": "Actual-item photography, dimensions and delivery terms by area.",
    "strategy": "Regional delivery priced in advance; sold items removed daily.",
    "result": "Fewer wasted journeys, steadier turnover.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Failed viewings"
      },
      {
        "value": "Steadier",
        "label": "Turnover"
      },
      {
        "value": "Clearer",
        "label": "Terms"
      }
    ]
  },
  {
    "name": "Equipment and services business",
    "sub": "Tap.az — business listings",
    "img": "/images/ecommerce-audit-marketplace.webp",
    "alt": "A warehouse worker sealing a cardboard parcel with tape",
    "gallery": "Adverts that qualify",
    "challenge": "Enquiries from everywhere, few from buyers who could actually proceed.",
    "services": "Category placement, qualifying detail and call routines.",
    "strategy": "Location, capacity and price basis stated; promotion measured in real enquiries.",
    "result": "Better enquiries per manat.",
    "metrics": [
      {
        "value": "Better",
        "label": "Enquiries"
      },
      {
        "value": "Less",
        "label": "Waste"
      },
      {
        "value": "Faster",
        "label": "Response"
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
    <div className="taz-card-head">
      <span className="taz-tile taz-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="taz-list-card">
      <div className="taz-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TapAzSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero taz-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Tap.az Seller Management</Pill>
              <h1>Tap.az Seller Management for Classifieds in Azerbaijan</h1>
              <p className="lead">Tap.az is Azerbaijan's general classifieds board — phones and laptops, furniture and appliances, clothing, services and much else, with cars and property living largely on their own specialised sites. Baku dominates demand, Azerbaijani in Latin script leads, Russian still searches, and buyers expect a call, a bargain and an inspection rather than a basket. Turkish marketplaces loom over every price conversation, so a local seller wins on immediacy, warranty honesty and handover today — not on pretending to be Trendyol. We run Tap.az on exactly those terms.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row taz-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tap.az audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="taz-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-electronics.webp"
                  alt="Headphones and small speakers on slatted wooden retail shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="taz-hero-stats">
                {heroStats.map((s) => (
                  <div className="taz-hero-stat" key={s.label}>
                    <span className="taz-hero-stat-icon">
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
      <section className="section taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Tap.az seller challenges we solve</h2>
            <p className="lead">Tap.az sellers seldom lose for lack of adverts. They lose to unanswered calls, hidden faults, Turkish price screenshots and handovers arranged on trust.</p>
          </div>
          <div className="taz-prob-grid">
            {problems.map((pr) => (
              <article className="taz-prob-card" key={pr.title}>
                <span className="taz-tile taz-tile-orange taz-tile-lg">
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
      <section className="section section-soft taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Tap.az services</h2>
            <p className="lead">Eight services for a call-led board: rules, Azerbaijani adverts and condition first, then price defence, handover and measured promotion.</p>
          </div>
          <div className="taz-services-grid">
            {services.map((sv) => (
              <article className="taz-service-card" key={sv.num}>
                <p className="taz-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="taz-closing">Weighing regional options? Compare <Link href="/trendyol-seller-management/">Trendyol</Link>, <Link href="/hepsiburada-seller-management/">Hepsiburada</Link>, <Link href="/olx-seller-management/">OLX</Link> and <Link href="/dubizzle-seller-management/">Dubizzle</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds operations, Baku first</h2>
            <p className="lead">Daily operations where the phone is the checkout: stock current in Baku, regional delivery priced, calls answered, and money verified before goods move.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="taz-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to how Azerbaijan actually buys.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Advert, condition & warranty optimization</h2>
            <p className="lead">Model, condition, warranty and location are the advert. In a market comparing you with Turkey, clarity about what is in Baku today is your price defence.</p>
          </div>
          <div className="taz-ops-grid">
            {catalogCards.map((c) => (
              <article className="taz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="taz-closing">On many accounts we review, the real standards live in one person's head. Writing them down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Tap.az search & category discovery</h2>
            <p className="lead">Discovery is categories, filters and Azerbaijani or Russian keywords. Exact model names beat reposting the same vague advert.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="taz-closing">Platform search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Tap.az promotion, manat pricing & bargaining</h2>
            <p className="lead">Promotion should follow margin and stock, not habit. Set the floor, state the local advantage, then buy visibility that can prove its calls.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="taz-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, honest local economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Actual-item photography & creative</h2>
            <p className="lead">Buyers want the item in front of you, not a catalogue. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="taz-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="taz-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="taz-bullets-card">
            <div className="taz-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="taz-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section taz-page taz-navy">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from advert to inspected handover</h2>
            <p className="lead">Conversion is answering first, describing honestly, and making Baku-today worth more than cheaper-somewhere-else.</p>
          </div>
          <div className="taz-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="taz-journey-item">
                <h4 className="taz-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right taz-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="taz-conv-grid">
            {conversionCards.map((c) => (
              <article className="taz-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list taz-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="taz-closing taz-closing-navy">In a small market, being believed is worth more than being boosted. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Scams, stolen adverts & reputation</h2>
            <p className="lead">The monitoring layer. Fake links, copied photographs and deposit fraud damage names as well as margins.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons & Azerbaijani demand peaks</h2>
            <p className="lead">Cooling before the Baku summer, heating, school, Novruz and New Year — listed and staffed before demand arrives.</p>
          </div>
          <div className="taz-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="taz-timeline-item">
                <h4 className="taz-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right taz-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="taz-ops-grid">
            {campaignCards.map((c) => (
              <article className="taz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="taz-closing">Season peaks are won on stock ready weeks earlier, not on promotion bought during the rush.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Tap.az growth process</h2>
            <p className="lead">Six steps, with rules, honesty and local maths deliberately first. Promoting listings that lose money is effort spent in the wrong order.</p>
          </div>
          <div className="taz-steps-grid">
            {steps.map((st) => (
              <article className="taz-step-card" key={st.num}>
                <p className="taz-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="taz-closing">More listings only help if each one pays. Standards and net per sale come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Tap.az services by business goal</h2>
            <p className="lead">Start from the outcome: fewer disputes, safer payment, or a channel sized honestly to Azerbaijan.</p>
          </div>
          <div className="taz-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`taz-compare-row${i % 2 === 1 ? " taz-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Tap.az</h2>
            <p className="lead">Eight reasons you can check. Ask us which stock we would refuse to list here at all, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="taz-why-grid">
            {whyUs.map((w) => (
              <article className="taz-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Tap.az results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for Azerbaijan sellers — directional outcomes only, never guaranteed sales, prices or ratings. Full write-ups on the case studies page.</p>
          </div>
          <div className="taz-case-grid">
            {cases.map((c) => (
              <article className="taz-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="taz-case-sub">{c.sub}</p>
                <Image className="taz-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="taz-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="taz-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="taz-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="taz-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="taz-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="taz-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="taz-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row taz-case-btns">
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
      <section className="section taz-page">
        <div className="container">
          <div className="taz-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Tap.az FAQs</h2>
            <p className="lead">Eight questions that come up in most Tap.az conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section taz-page final-cta-blue taz-cta">
        <div className="container">
          <h2>Win Baku on immediacy and honesty</h2>
          <p className="lead">Book a Tap.az audit. We will review rules, Azerbaijani and Russian adverts, condition and warranty, promotion spend, call handling, scam exposure and delivery, and tell you what belongs here, what belongs direct or in Turkey, and which two fixes come first — whether or not you hire us.</p>
          <div className="btn-row taz-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tap.az audit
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
